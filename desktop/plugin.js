/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 8e9144b24a6d357558e24d404d070c8c3d752d26c8fc9b71c77e8d4c4a977bd1
 * body: sha256 fd45ca820ac46484ac154a0a58310edd142787718aad214a79a4a0269b87cb77
 */
var uS=Object.defineProperty;var s=(e,t)=>uS(e,"name",{value:t,configurable:!0});import{atom as be,Button as j,Codicon as D,CopyButton as Al,Dialog as xt,DialogContent as yt,DialogFooter as Ft,DialogHeader as mt,DialogTitle as ht,host as L,Input as Sl,ListRow as ch,MessageTextContent as ji,
PALETTE_AREA as dh,randomUuid as fr,ROUTES_AREA as uh,SandboxedFrame as ph,ScrollArea as YP,SegmentedControl as fh,SIDEBAR_NAV_AREA as mh,Tip as zt,ToolsetConfigPanel as hh,useQuery as we,useQueryClient as ze,
useTheme as gh,useValue as ce}from"@hermes/plugin-sdk";import{createContext as It,createElement as QP,memo as ro,useCallback as Oe,useContext as Ze,useEffect as I,useId as El,useLayoutEffect as pe,useMemo as he,
useRef as O,useState as K,useSyncExternalStore as bh}from"react";import{Fragment as _e,jsx as a,jsxs as f}from"react/jsx-runtime";var $="hermretro",Ds="/hermretro",Dt="demo",qo={id:Dt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",xh=`hermes plugins enable ${$}`,yh=`/settings?tab=plugins&agent=${$}&profi\
le=${ke}`,jo=`/capabilities?tab=plugins&plugin=${$}`,Ie="HermRetro";function oo(e="accounts",t=ke,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(oo,"providerSettings");function pS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(c){console.error(`[hermretro] a listener of "${r}" failed:`,c)}}}}s(pS,"createEv\
ents");var Wi=pS(),Os=s((e,t)=>Wi.on(e,t),"on"),mr=s((e,t)=>Wi.emit(e,t),"emit");function An(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let c=s(()=>e===i,"active");return n.onDispose?.(()=>{c()&&(e=null,t(i),r?.())}),{active:c,add(l){typeof l=="function"&&i.push(l)}}}}s(An,"createRegistration");var Ae=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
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
ugin.${$}.status`,studio_profile:`plugin.${$}.studio_profile`}),vh=Ae.asset,wh=Ae.asset_info,Cl=Ae.asset_restore,kh=Ae.assets,Ah=Ae.benchmark,Sh=Ae.benchmark_batch_delete,Eh=Ae.benchmark_compare,Ch=Ae.
benchmark_cover,Nh=Ae.benchmark_export,Kh=Ae.benchmark_keep,Rh=Ae.benchmark_lineup_delete,Bh=Ae.benchmark_lineup_save,Ph=Ae.benchmark_play,Mh=Ae.benchmark_prompt_delete,Th=Ae.benchmark_prompt_save,_h=Ae.
benchmark_rate,Ih=Ae.benchmark_run,Nl=Ae.benchmark_run_start,Dh=Ae.benchmark_run_stop,Oh=Ae.benchmark_runs,Gh=Ae.benchmark_setup_save,Lh=Ae.benchmark_timeline,Su=Ae.benchmark_transcript,Eu=Ae.build,Fh=Ae.
build_restore,zh=Ae.builds,Uh=Ae.capture_image,qh=Ae.captures,Gs=Ae.device_install,Cu=Ae.device_software,Hi=Ae.doctor,Vn=Ae.first_run,jh=Ae.game_build_status,Wh=Ae.game_check_updates,Wo=Ae.game_contributions,
$i=Ae.game_delete,Ls=Ae.game_go_back,Hh=Ae.game_image,hr=Ae.game_inspect,Ut=Ae.game_install,Nu=Ae.game_jobs,Ho=Ae.game_share,Qn=Ae.game_share_setup,$h=Ae.game_thumb,Yi=Ae.game_update,rM=Ae.game_updates,
Yh=Ae.games,Tn=Ae.install,Vh=Ae.page_art,Jn=Ae.player,Kl=Ae.plugin_setting,Rl=Ae.presentations,Qh=Ae.recorder,Jh=Ae.releases,Vi=Ae.remove_tools,Zh=Ae.reset,Ku=Ae.reset_plan,Xh=Ae.skins_folder,Ct=Ae.status,
Bl=Ae.studio_profile;var fS=An(),$o,mS=0,Pl,ct=be(0),Yo=be(0),Fs=new Map,gr=new Map;function eg(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(eg,"newDiscovery");function zs(){try{
return L.state.profile?.get?.()??null}catch{return null}}s(zs,"activeProfile");var mn=s(()=>L.activeConnectionId?.()??L.state.connectionId?.get()??null,"ambientConnection");function fe(){let e=mn(),t=zs();
if($o?.connectionId!==e||$o?.profile!==t){let n=$o,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?Fs.set(n.key,o):Fs.delete(n.key)}$o=
{connectionId:e,profile:t,key:r,id:++mS,stamp:Symbol(),discovery:eg(Fs.get(r))},n&&Pl?.(n)}return $o}s(fe,"routingVisit");var Sn={get:fe,listen(e){let t=L.state.connectionId?.listen?.(e),n=L.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function tg(e,t){Pl=t;let n=fS(e,()=>{let r=$o;$o=void 0,Pl=void 0,Fs.clear();for(let{pending:o}of gr.values())for(let i of o)i();gr.clear(),r&&t(r)});n.add(L.state.
connectionId?.listen?.(fe)),n.add(L.state.profile?.listen?.(fe))}s(tg,"watchRouting");var ft=s(()=>fe().discovery,"currentRouting");function ng({owner:e=fe(),rescan:t=!1}={}){if(e!==fe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=eg(null,t?0:r,n),Pl?.(e),e.discovery}s(ng,"forgetRoute");var Ru=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Ml=s((e,t)=>Ru(t?.connectionId??
e.connectionId,it(t)??e.profile),"targetRouteKey"),Tl=s((e,t)=>(gr.get(e)?.deletedAt??0)>t,"deletedAfter"),hn=s((e,t,n=0)=>!Tl(Ml(e,t),n),"routeStillPresent");async function Qi(e,t,n={},r,o=ct.get()){
let i=Ml(e,t),c=s(()=>!Tl(i,o),"stillPresent");if(!c())return{stillPresent:c,revision:o};let l=gr.get(i)??{deletedAt:0,pending:new Set};gr.set(i,l);let{promise:d,resolve:u}=Promise.withResolvers();l.pending.
add(u);let p;try{let m={...n,sync:!1},h=gt(t,Ct,m,r);p=await Promise.race([h,d])}catch(m){if(c())throw m}finally{l.pending.delete(u),!l.deletedAt&&!l.pending.size&&gr.get(i)===l&&gr.delete(i)}return{data:p,
stillPresent:c,revision:o}}s(Qi,"readRouteStatus");function gt(e,t,n,r,o){return e?o!==void 0?L.requestProfile(e,t,n,r,o):r===void 0?L.requestProfile(e,t,n):L.requestProfile(e,t,n,r):r===void 0?L.request(
t,n):L.request(t,n,r)}s(gt,"requestRoute");function rg(e,t){let n=fe(),r=Ru(t?.connectionId??e.connectionId,it(t)??ke),o=gr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=ct.get()+1,gr.set(r,o);let i=s(
(l,d)=>l?.route&&Ru(l.route.connectionId??d,l.profile)===r,"matches");for(let[l,d]of Fs)i(d)&&Fs.delete(l);let c=n.discovery;i(c.selection,n.connectionId)&&(c.selection=null),c.scannedAt=0;for(let l of o.
pending)l();ct.set(o.deletedAt)}s(rg,"forgetDeletedStudio");var Zn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function og(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Yo.set(Yo.get()+1))}s(og,"setAmbientStudio");function ut(){let{selection:e,ambientStudio:t}=ft();
return e?.profile===ke?e:t||zs()===ke?{route:null,profile:null}:null}s(ut,"studioTarget");var Rt=s(()=>ut()?.route?.connectionId??mn(),"studioConnection"),sg=3e4;function it(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(it,"routeProfile");async function hS(e,t){if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="function")return[];let n=await L.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(it(o)===ke)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(hS,"profileRoutes");async function*ig(e,t,n){
let r=ct.get(),o=new Set;for(;t();){let i=ct.get(),c=await hS(e,t),l=n?c.filter(d=>it(d)===ke):c.filter(d=>(d?.profile??it(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of l){if(!t())return;let u=Ml(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Qi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:it(d),stillPresent:m,revision:r})}catch{}if(n&&!Tl(u,r))return}}if(!l.some(d=>Tl(Ml(e,d),i)))return}}s(ig,"probeRoutes");async function Bu(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Bu(e),"resume")}}s(Bu,"nextCandidate");function ag(e,t){return Bu(ig(e,t,!1))}s(ag,"findRoute");function lg(e,t){return Bu(ig(e,t,!0))}s(lg,"readStudioRoute");var _l=be(0),Il=s(()=>_l.set(_l.get()+1),"toolsChanged"),Vo=15e4;function Qo(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||it(e.route)===ke))}s(Qo,"verifiedStudio");function cg(e){if(!Qo(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?ke:null,c=n?.connectionId??t.connectionId,
l=s(d=>t===fe()&&r===ct.get()&&d===ft(),"current");return{key:JSON.stringify([t.id,r,i,c,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([c,i??t.
profile]),current:l,request:s((d,u)=>gt(n,d,u),"request"),async status(d,u){if(!l(d))return null;let p=await Qi(t,n,{sync:!1},void 0,r);if(!u()||!l(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:c};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(cg,"returningStudio");var Ll=It(()=>!0);function Ke(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ke,"describeRequestError");var dg=be(
null);function pg(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:zs(),connectionId:mn()}}s(pg,"backendTarget");async function Pu(e,t,n,r,o=null,i=null){let c=pg(
o,i);return t===Ct?{...await Qi(e,o,n,r),profile:i,target:c}:{data:await gt(o,t,n,r),profile:i,target:c}}s(Pu,"requestBackend");function an(e,t={},n){let r=fe(),o=r.discovery;return fg(r,o,()=>ft()===
o,e,t,n)}s(an,"callBackend");function ug(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(ug,"keepFallbackProbe");async function gS(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<sg)return;t.scannedAt=Date.now(),ug(t,ag(e,()=>ft()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){ug(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(gS,"discoverFallback");async function fg(e,t,n,r,o,i){let c=t.selection;if(c?.profile===ke)try{return await Pu(e,r,
o,i,c.route,c.profile)}catch(d){if(!Ke(d).notLoaded||!n()||t.selection!==c)throw d;t.selection=null}let l=t.selection;try{let d=await Pu(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===l&&
(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ke(d).notLoaded||!n()||!t.selection?.route&&(await gS(e,t,n,l),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await Pu(e,r,o,i,u.route,u.profile)}catch(p){throw Ke(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(fg,"callDiscoveredBackend");async function bS(e,t,n){let{data:r,profile:o,
target:i,stillPresent:c,revision:l}=await fg(e,t,n,Ct,{});if(!n())return null;if(c()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){let u=t.adoption??=
{first:lg(e,()=>ft()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:p.route,profile:ke}),t.selection.route===p.route))return{data:{...p.data,via_profile:ke,doctorTarget:pg(p.route,ke)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:c,revision:l}}s(bS,"fetchStatus");var gn=[$,"status"],Jo=[$,"doctor"],xS=An(),Dl;
function Mu(e,t){return!t?.doctorTarget||hn(e,t.doctorTarget.route,t.routeRevision)}s(Mu,"statusTargetPresent");function Ol(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(Ol,"statusMatchesSelection");function mg(e){tg(e,n=>{Dl?.cancelQueries(
{queryKey:gn,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),xS(e,()=>{Dl=void 0}).add(ct.listen(()=>{Dl?.invalidateQueries({queryKey:gn,predicate:s(({queryKey:n,state:r})=>!Mu(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(mg,"startBackend");function Gl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(Gl,"\
cancelQuery");async function yS(e,t,n,r){let o=fe();if(o.profile!==t||o.connectionId!==n)return Gl(e),null;let i=o.discovery,c=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),l=c?.promise,
d=s(()=>ft()===i&&(!l||c.promise===l&&c.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await bS(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(yS,"fetchStatusForQuery");async function Zo(e,t,n){
if(!t())return Gl(e),null;try{let r=await n();return t()?r:null}finally{t()||Gl(e)}}s(Zo,"fetchWhileCurrent");async function vS(e,t){if(e?.route)return L.requestProfile(e.route,Hi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Zo(t,()=>e.profile===zs()&&e.connectionId===mn(),()=>L.request(Hi,{},6e4))}s(vS,"fetchDoctor");function Tu(e,t=zs()){let n=e?.doctorTarget;return{queryKey:[
...Jo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>vS(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(Tu,"doctorQueryOptions");function wS(e,t,n,r){let o=s(({state:c})=>Math.max(c.dataUpdatedAt,c.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:gn}).filter(({queryKey:c})=>c[3]===t&&c[4]===n&&c[5]===r?.key).sort((c,l)=>o(l)-o(c))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(wS,"lastStatus");function hg({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let c=ze();I(()=>{Dl=c},[c]);let l=ce(L.state.gateway);ce(L.state.connectionId??dg),ce(L.state.
profile??dg),ce(ct);let d=fe(),{connectionId:u,profile:p}=d,m=ce(L.state.focusedSessionId),h=l==="open",g=s(()=>d===fe(),"isCurrentGateway"),x=[...gn,m??null,p,u];o&&x.push(o.key);let y=we({queryKey:x,
queryFn:s(P=>yS(P,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(P=>e?4e3:o&&P.state?.data?.ok&&!P.state.error?Vo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>wS(c,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,k=!!b?.ok,v=b?.doctorTarget,S=s(()=>g()&&n&&h&&k&&!y.isError&&Mu(d,b)&&(!v||Ol(d,v)&&(b.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),A=!!(v&&Mu(d,b)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&A&&k&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,N=Tu(y.data,p),B=c.getQueryState?.(N.queryKey),C=B?.status==="erro\
r"||B?.data&&(!B.data.ok||B.data.missing_required?.length!==0),M={...we({...N,enabled:n&&r&&(!w||t||!!C)&&h&&k&&!y.isError&&A,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
z="checking";return h?i?z="checking":y.isError?z=Ke(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?z="error":k&&(!o||A&&Ol(d,v))&&(z="ok"):z="offline",{backend:z,canOpenPlayer:S,connected:h,
doctor:M,gateway:l,isCurrentGateway:g,status:y,statusKey:x}}s(hg,"useBackend");async function qt(e,t={},n){let r=ft().selection?.route;return gt(r,e,t,n)}s(qt,"callStudio");function Fl(e,t){let n=fe();
return r=>n!==fe()||!t()?(Gl(r),null):qt(Jn,{id:e},3e4)}s(Fl,"studioPlayerRequest");async function _u(e=qt,{catalog:t=!1}={}){let n=await e(Yh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(_u,"readGamesShelf");async function ve(e,t={},n,r){let o=ut();if(!o)throw new Zn;return gt(o.route,e,t,n,r)}s(
ve,"callStudioOnly");function tt(e,t){let{message:n,notLoaded:r}=Ke(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(tt,"studioEr\
ror");var Iu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Z="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var gg=`.cs-gd-review,.cs-gd-viewer{--p: var(--ui-accent);--fg: var(--ui-text-primary);--sub: var(--ui-text-secondary);--line: var(--ui-stroke-secondary);--dim: var(--ui-text-tertiary);--bg: var(--ui-\
bg-editor);
--tint: color-mix(in srgb,var(--p) 12%,transparent);--px: ${Ye};--mono: ${Z}}.cs-gd-review[hidden]{display:none}.cs-gd-review,.cs-gd-review *{box-sizing:border-box}.cs-gd-review{background:var(--bg);
border:1px solid var(--line);display:flex;flex-direction:column;gap:20px;padding:22px var(--gap) 0;width:100%;position:relative;color:var(--fg);--gap: 24px}.cs-gd-review{background:color-mix(in srgb,v\
ar(--ui-bg-secondary)
54%,var(--bg));border-top:2px solid var(--p)}.cs-gd-review header{position:relative}.cs-gd-review h2{font:400 25px/1.2 var(--px);text-transform:uppercase;letter-spacing:.02em;margin:8px 0 0}.cs-gd-rev\
iew
button:where(:not(.cs-cart,.cs-b-pm-shot,.cs-b-pm-tile,.cs-b-pm-rail button)){appearance:none;display:flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--sub);padding:0;font:in\
herit;
cursor:pointer}.cs-gd-meta,.cs-gd-rule{color:var(--p);font:700 11px/14px var(--mono);text-transform:uppercase;letter-spacing:.12em}.cs-gd-review footer{border-bottom:0;flex-wrap:wrap;border-top:1px so\
lid
var(--line);display:flex;gap:22px;align-items:center;padding:14px var(--gap);margin:auto calc(-1 * var(--gap)) 0}.cs-gd-review footer button{font:400 17px/1 var(--px);text-transform:uppercase;letter-s\
pacing:.02em}
.cs-gd-review button.go{background:var(--p);color:var(--bg);padding:10px 13px 10px 18px;gap:10px}.cs-gd-answers{display:grid;gap:7px}.cs-gd-review .cs-gd-answers button{font-size:15px;background:var(-\
-ui-bg-secondary);
padding:11px 14px;gap:14px;border:1px solid transparent}.cs-gd-review kbd{font:600 12px/1 var(--mono);min-width:23px;text-align:center;box-shadow:inset 0 0 0 1px var(--line);padding:5px 6px;color:var(\
--sub);
border-radius:0;background:var(--bg)}.cs-gd-review .cs-gd-answers button.chosen{border-color:var(--p);background:var(--tint);color:var(--fg)}.cs-gd-review .chosen kbd{background:var(--p);color:var(--b\
g)}
.cs-gd-review .chosen .codicon{margin-left:auto;color:var(--p)}.cs-gd-review{container:guided / inline-size;overflow-wrap:anywhere}.cs-gd-review button:not(:disabled):hover{color:var(--fg)}.cs-ip-asid\
e
.cs-b-pm-rows button{background:transparent;color:var(--ui-accent);cursor:pointer;border:0;padding:0;font:inherit}.cs-gd-review button.go:hover{filter:brightness(1.12);color:var(--bg)}.cs-gd-review bu\
tton:disabled:not(.cs-cart){
cursor:default;opacity:.42}.cs-gd-review textarea{resize:vertical;min-height:88px;width:100%;padding:12px;font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--line)}.cs-gd-answers \
button
i{width:18px;height:18px}.cs-gd-answers i:first-of-type{margin-left:auto}.cs-gd-answers i+i{margin-left:-14px}.cs-gd-row,.cs-gd-tabs,.cs-gd-toggle,.cs-gd-row>span,.cs-gd-meter,.cs-gd-palette,.cs-gd-wa\
ve{
display:flex;align-items:center;gap:12px}.cs-gd-row{padding:12px 0;flex-wrap:wrap;border-bottom:1px solid var(--line)}.cs-gd-row:last-child{border:0}.cs-gd-row>span{font-size:13px;color:var(--sub)}.cs\
-gd-row
img{height:48px;image-rendering:pixelated}.cs-gd-tabs,.cs-gd-toggle{gap:0;flex-wrap:wrap}.cs-gd-tabs{margin-bottom:16px;border-bottom:1px solid var(--line)}.cs-gd-tabs button,.cs-gd-toggle button,.cs-\
gd-sound
button{padding:8px 12px;font:600 12px/1.2 var(--mono)}.cs-gd-toggle button{border:1px solid var(--line)}.cs-gd-review button[aria-pressed=true]:not(.cs-b-pm-shot){background:var(--tint);color:var(--p)\
;
box-shadow:inset 0 -2px var(--p)}.cs-gd-sound .cs-gd-row button+button{flex:1}.cs-gd-wave{flex:1;height:32px;gap:2px}.cs-gd-wave i{background:currentColor}.cs-gd-review .cs-b-pm-card{padding:0;backgro\
und:none;
box-shadow:none}.cs-gd-review .cs-b-pm-brief{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:22px}.cs-gd-review .cs-b-pm-brief>:is(p,dl){grid-column:1/-1}.cs-gd-rev\
iew
.cs-b-pm-brief dl{padding-top:16px;border-top:1px solid var(--line)}.cs-gd-review .cs-b-pm-shot{position:relative;gap:12px}.cs-gd-review .cs-b-pm-shot[aria-pressed]{cursor:pointer}.cs-gd-review .cs-b-\
pm-shot>
.cs-cart{width:100%}.cs-gd-review .cs-b-pm-shot>.codicon{position:absolute;right:0;top:0;padding:4px;background:var(--p);color:var(--bg)}.cs-gd-palette{gap:0;width:100%}.cs-gd-palette i{height:8px;fle\
x:1}
.cs-gd-viewer .cs-v{width:100%;height:clamp(390px,56vh,600px);box-shadow:inset 0 0 0 1px var(--line);border-top:2px solid var(--p)}.cs-gd-compare{display:flex;gap:14px;align-items:center;justify-conte\
nt:center;
width:100%}.cs-gd-compare button{display:grid;gap:10px;justify-items:center;background:transparent;color:var(--sub);border:1px solid var(--line);padding:12px;min-width:0;cursor:pointer}.cs-gd-compare \
img{
width:100%;max-width:240px;height:140px;object-fit:contain;image-rendering:pixelated}.cs-gd-compare button:hover{border-color:var(--p);color:var(--fg)}.cs-gd-meter{gap:4px}.cs-gd-meter i{height:8px;fl\
ex:1;
background:var(--line)}.cs-gd-meter i.done{background:var(--p)}.cs-gd-meter i.now{background:color-mix(in srgb,var(--p) 55%,transparent)}.cs-gd-meter img,.cs-gd-meter canvas{max-height:38px;max-width:\
50px;
image-rendering:pixelated}.cs-gd-review .cs-b-pm-ready{flex-direction:row;gap:24px;flex-wrap:wrap}.cs-gd-review .cs-b-pm-ready>img{image-rendering:pixelated;max-width:36%;object-fit:contain}.cs-gd-rev\
iew
.cs-b-pm-ready dl{align-self:center}.cs-b-pm-head .cs-gd-sheet-toggle{display:none}.cs-b-pm-head .cs-b-pm-track li{padding-inline:5px;gap:4px;letter-spacing:.055em}.cs-gd-review.cs-gd-playing{padding-\
top:0}
.cs-gd-playing footer{border-top:none}.cs-ip.cs-gd-player{border-radius:0;border-top:2px solid var(--ui-accent)}.cs-gd-player:not(.narrow) .cs-ip-aside{order:1;contain:size;border:none;border-left:1px\

solid var(--ui-stroke-tertiary)}.cs-gd-player:not(.narrow) .cs-ip-feedback{order:2}.cs-gd-player .cs-b-pm-card{order:-1}@container (min-width: 810px){.cs-b-pm-head .cs-b-pm-track li:not(.now){display:\
flex}
.cs-b-pm-head .cs-b-pm-track li{font-size:10px;padding-inline:5px}}@media(max-width:1100px){.cs-b-pm-head .cs-gd-sheet-toggle{display:block}.cs-b-plan{position:relative}.cs-b-pm-sheet.open{display:fle\
x;
position:absolute;inset:0 0 0 auto;max-width:100%;z-index:3;background:var(--ui-bg-editor)}}@container guided (max-width: 540px){.cs-gd-review footer{gap:12px}.cs-gd-review footer button{font-size:15p\
x}
.cs-gd-review .cs-b-pm-shots{grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr))}.cs-gd-review .cs-b-pm-rows{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}}@container (max-width: 49\
0px){
.cs-b-pm-head .cs-b-pm-track{display:none}}`;function Ge(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Ge,"stored");function Me(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Me,"remember");var Ji=null;function bg(e){return Ji=e,()=>{Ji===e&&(Ji=null)}}s(bg,"lendGo");async function Ou(e,t){try{return await L.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(Ou,"insertText");
async function kS(e,t,n,r){let o=s(i=>new Promise(c=>e.setTimeout(c,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await Ou(t,n))return!0}return!1}s(kS,"insertWhenMount\
ed");var Du=s(()=>L.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function AS(e,t,{fresh:n=!1,target:r=ut(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let l=await e.os.writeClipboard(t).catch(()=>!1);L.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${l?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Ou(null,t)){Du();return}if(!o())return;let l=L.state.focusedSessionId.get();if(l&&await Ou(l,t)){Du();return}}if(!o())
return;if(typeof L.newChat=="function")try{if(await(i?L.newChat(r.chatRoute??i):L.newChat()),await kS(e,"new",t,o)){Du();return}}catch{}if(!o())return;let c=await e.os.writeClipboard(t).catch(()=>!1);
L.notify(c?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(AS,"\
sendPromptToChat");var $t=s(e=>!!e&&e.id!==Dt&&e.source!==!0,"chatless");function ln(e,t,n=null,r=()=>!0){if(r()){if(t.id===Dt)return n?AS(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!$t(t)){if(n&&mr("g\
ames.chatPromptRequested",{game:t,prompt:n}),Ji){Ji("build",t.id);return}Me(e,"page","build")&&Me(e,"buildSelected",t.id),L.navigate(Ds)}}}s(ln,"openGameChat");var br=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],xr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function yr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...br,["ultra","Ultra","Maximum reasoning"]]:br).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(yr,"effort\
Levels");var Xo=s(e=>br.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function vt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,c)=>(n.push(`${c}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,c)=>(n.push(`${c}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let c=r[r.length-1];/^\d+$/.test(i)&&c&&/\d$/.test(c)?r[r.length-
1]=`${c}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(vt,"modelName");
var Us=s(e=>{let{name:t,tags:n}=vt(e);return[t,...n].join(" ")},"modelTitle"),Gu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function so(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(so,
"providerMarks");var SS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},ES={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},CS=new Map(Object.entries(ES).flatMap(([e,t])=>t.map(n=>[n,e]))),xg=s(e=>SS[CS.get(String(e??"").toLowerCase())]??null,"providerBrand");var NS=[`${$}-session`,"page-art"];function es(e=null){let{data:t}=we({queryKey:NS,queryFn:s(()=>e(Vh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(es,"usePageArt");function yg(e){let t=es()?.logos,n=xg(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(yg,"useProvider\
Logo");function bn({slug:e,letters:t,className:n,fallback:r}){let o=yg(e),i=gh().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(bn,"ProviderMark");var ts="*starred",vr=s((e,t)=>`${e}:${t}`,"starKey");function vg(e,t,n,r){return he(()=>{let o=s((c,l)=>({model:l,provider:c.slug,providerName:c.name,caps:c.capabilities?.[l]??null}),"row");if(n)return e.
map(c=>({name:c.name,rows:c.models.filter(l=>l.toLowerCase().includes(n)||vt(l).name.toLowerCase().includes(n)).map(l=>o(c,l))})).filter(c=>c.rows.length);if(t===ts)return[{name:null,rows:e.flatMap(c=>c.
models.filter(l=>r.has(vr(c.slug,l))).map(l=>o(c,l)))}];let i=e.find(c=>c.slug===t);return i?[{name:null,rows:i.models.map(c=>o(i,c))}]:[]},[e,t,n,r])}s(vg,"useModelRows");function wg({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((c,l,d,u={})=>f("button",{"aria-label":l,"aria-pressed":n===c,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(c),"onClick"),title:l,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:l})]},c),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(ts,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(c=>i(c.slug,c.name,a(bn,{className:"cs-b-mp-pmark",letters:t.get(c.slug),slug:c.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}s(wg,"ProviderRail");function KS({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:c,onChoose:l,onStar:d}){let u=vt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>l(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(bn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),c?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}s(KS,"ModelRow");function kg({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:c,picked:l,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:x}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!l(y))&&(b.preventDefault(),m(y))},"onKeyDown"),placeholder:c,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(k=>a(KS,{closed:u&&!l(k),many:d,
mark:t.get(k.provider),on:l(k),onChoose:m,onStar:h,row:k,starred:p.has(vr(k.provider,k.model)),withProvider:x},vr(k.provider,k.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(kg,"ModelList");
var qs=s(e=>()=>{e(),L.navigate?.(oo("accounts",void 0,Rt()))},"connectProvider");function Zi(e){let[t,n]=K(()=>{let o=Ge(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Me(e,"buildModelStars",[...i])},
"toggle")]}s(Zi,"useModelStars");function Xi(e,t,n=null){let[r,o]=K(null),[i,c]=K(""),l=r===ts||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=vg(e,l,d,t);return{activeTab:l,groups:u,
needle:d,openTab:s(m=>{o(m),c("")},"openTab"),query:i,setQuery:c}}s(Xi,"useModelBrowse");function RS({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===ts)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(RS,"listHead");function BS({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===ts?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(BS,"\
listEmpty");function ea({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:c,onChoose:l,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:k,needle:v,openTab:S,query:A,setQuery:w}=e,N=t.find(B=>B.slug===b)??null;return[a(wg,{marks:n,onConnect:d,onTab:S,providers:t,tab:v?null:b},"rail"),a(kg,{empty:BS(e,p,m,h),full:y,groups:k,
head:RS(e,N,g,u),many:x,marks:n,onChoose:l,onStar:s(B=>o(vr(B.provider,B.model)),"onStar"),picked:c,placeholder:"Search models",query:A,search:i,setQuery:w,stars:r,withProvider:!v&&b===ts},"list")]}s(
ea,"ModelBrowser");var Ag=5e3,Sg="modelCatalogs",PS=4,Lu=new Map,Fu=null,ta=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),zl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),zu=s((e,t)=>zl(e).find(n=>n?.slug===
t.slug),"rowOf");function Uu(e){Fu=e??null,Lu.clear()}s(Uu,"keepCatalogs");function Eg(){let e=Ge(Fu,Sg);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Eg,"saved");var Cg=s(e=>Lu.get(e)??{providers:Eg().
find(([t])=>t===e)?.[1]},"settledOn");function Ng(e,t){let n=ta(e),r=ta(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Ng,"keepListed");function MS(e,t){let n=Cg(e),r=zl(t).map(o=>o.total_models>ta(o).length?Ng(zu(n,
o),o):o).map(({slug:o,models:i,capabilities:c})=>({slug:o,models:i,capabilities:c}));Lu.set(e,{providers:r}),Me(Fu,Sg,[...Eg().filter(([o])=>o!==e).slice(1-PS),[e,r]])}s(MS,"settle");var TS=s((e,t)=>zl(
t).length?{...t,providers:t.providers.map(n=>Ng(zu(e,n),n))}:t,"keepModels"),_S=s((e,t)=>zl(t).some(n=>ta(zu(e,n)).some(r=>!ta(n).includes(r))),"leavesOut");function na(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),c=i?.promise,l=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===l?u:{answer:Cg(l),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<Ag;return h&&!g&&!_S(p.first,m)?(i?.promise===c&&o()&&MS(l,m),{answer:m,source:l,since:null}):{answer:TS(p.answer,m),latest:m,source:l,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?Ag:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(na,"catalogRead");var Ul=new Set(["openai-codex","openai-api"]),io=s((e,t)=>Ul.has(e)&&t?.fast===!0,"hasFastMode"),js=s((e,t)=>({model:t.model,provider:t.provider,...e&&!io(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function ql(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(ql,"confirmedProvider");function qu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=ql(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(qu,"allowedDraft");function ju(e,t){if(!ut()||!e?.latest()||e.owner!==fe()||e.source!==Rt()||e.revision!==ct.get()||e.studio!==Yo.get()||!qu(e,t))throw new Error("Choose \
an available studio model.")}s(ju,"requireDraftRoute");function ra(e,t){let n=O(t);n.current=t,I(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(ra,"useModelReturn");var Wu=0,Kg=be(0);function Hu(e,t){let n=he(()=>be(++Wu),
[e,t]);return ra(!0,()=>n.set(++Wu)),pe(()=>()=>n.set(++Wu),[n]),n}s(Hu,"useDraftCatalogVisit");function ns(e,t=!0,n=Kg){let r=ce(Sn),o=ce(L.state.gateway),i=ce(ct),c=ce(Yo),l=ut(),d=Rt(),u=ze(),p=ce(
n),m=[$,"models",d,e??"profile",r.id,i,c,p],h=t&&o==="open"&&!!l,g=s(()=>n.get()===p&&Rt()===d&&fe()===r&&ct.get()===i&&Yo.get()===c,"current"),x=na(u,m,()=>d,()=>ve("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(S=>Zo(S,g,x.queryFn),"queryFn"),b=we({...x,select:e?x.select:S=>S.latest??S.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});ra(h&&
n===Kg,()=>b.refetch?.({cancelRefetch:!1}));let k=u.getQueryState?.(m)?.dataUpdateCount,v=he(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!l)return null;let S=s((w,N)=>({...w,owner:r,revision:i,
studio:c,source:d,latest:s(()=>{if(!g())return!1;let B=u.getQueryState?.(m);return!u.getQueryState||B?.status==="success"&&B.fetchStatus==="idle"&&!B.isInvalidated&&B.dataUpdateCount===N},"latest")}),
"proof"),A=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(m);return!g()||!w?.
data?null:S(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...S(b.data,k),afterInstall:A}},[e,b.data,b.isError,b.isPending,l,r,i,c,d,k,n,p]);return{...b,data:v}}s(ns,"useModel\
Options");var Bg="buildModel",$u=be({saves:0,unsaved:null});function jl(e){let t=Ge(e,Bg);return t&&typeof t=="object"?t:{}}s(jl,"savedDraftModel");function Wl(e,t){$u.set({saves:$u.get().saves+1,unsaved:Me(e,Bg,
t)?null:t})}s(Wl,"saveDraftModel");var IS=s((e,t)=>!e||!xr(e)&&yr(e).some(([n])=>n===t),"effortAllowed");function Rg({effort:e,...t},n){return e&&IS(n,e)?{...t,effort:e}:t}s(Rg,"withEffort");var rs=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),oa=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Yu=s((e,t,n)=>oa(e,t)?.capabilities?.[n]??null,"modelCaps"),sa=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Hl(e,t){let{unsaved:n}=ce($u),r=ns(null,t,e.modelVisit),o=n??jl(e),i=o.provider||o.model?o:r.data,c=qu(r.data,i)?i:null,l=rs(r.data),d=Yu(l,c?.provider,
c?.model),u=Rg({...c!==o?{}:o,model:c?.model,provider:c?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!sa(m,r)||Wl(e,Rg(m,Yu(l,m.provider,m.model)))},"update"),r]}s(Hl,"useDraftPick");
function $l(e){let[t,n,r]=Hl(e,!0),o=he(()=>rs(r.data),[r.data]),i=oa(o,t.provider)?.slug??t.provider,c=Yu(o,t.provider,t.model);return{pick:t,providers:o,connected:r.data?.providers?.filter(l=>l?.authenticated).
length,pending:r.isPending,slug:i,caps:c,fastOffered:io(i,c),effortOpen:sa(t,r),change:s(l=>n({...t,...l}),"change"),chooseModel:s((l,d)=>n({...t,...js(t.fast,{model:d,provider:l.slug,caps:l.capabilities?.[d]??
null})}),"chooseModel")}}s($l,"useNewChatModel");var Pg="buildStartWith",ao=be(!1),Vu=null,Mg=null;function Qu(e){Mg=e}s(Qu,"setStartPlanListener");function Ju(e){Vu=e??null;try{ao.set(Vu?.storage?.get(Pg,null)==="plan")}catch{}}s(Ju,"restoreStartPl\
an");function Zu(){let e=s(t=>{ao.set(t),Me(Vu,Pg,t?"plan":"build"),Mg?.(t)},"choose");return[ce(ao),e]}s(Zu,"useStartPlan");async function ia(e,t){let n=await e(jh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(ia,"readGameBuildStatus");async function wr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await qt(Uh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:tt(n,"save screenshots")}}}s(wr,"saveCapture");function DS(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(DS,"annotationText");async function aa(e,t,n,r=()=>!0){if(!t||$t(t)||!r())return;let{path:o,failure:i}=await wr(t,typeof n.image=="string"?n.image:"");r()&&(await ln(e,t,DS(t,n,o),r),i&&L.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(aa,"annotateGame");async function la(e,t,n,r=()=>!0){if(!t||$t(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:c}=await wr(
t,o);if(!r())return;let l=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await ln(e,t,l,r),c&&L.notify({kind:"warning",message:`The screenshot was not saved: ${c}`})}s(la,"askAboutGame");var Yt=be(null),Ws=new Set,ca=new Map;function Yl(e,t=()=>{}){let n=[...Ws].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Yl,"afterSaves");var jt=s((e,t=()=>{})=>{if(Yt.get()!==e&&!ca.has(e)){let n=s(o=>()=>{ca.delete(e),o()},
"settled"),r=Yl(n(()=>Yt.set(e)),n(t));r&&ca.set(e,r)}},"claimLive"),En=s(e=>{ca.get(e)?.(),ca.delete(e),Yt.get()===e&&Yt.set(null)},"releaseLive"),Hs=s((e,t)=>Yt.get()===e?Yl(t):t(),"leaveLive");var OS=be(null),Ql="emulatorGame";function Tg(e){let t=Ge(e,Ql);return typeof t=="string"&&t?t:null}s(Tg,"pickedGame");function _g({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=O(null),c=i.
current,l=c&&c.frame===e?.current&&c.target===t&&c.selection===r;return pe(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!l)&&(i.current=null)}),
o??(l&&c.profile!==n?c.game:null)}s(_g,"useMountedGame");function da(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(da,"playerBackend");var Vl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Xu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let c=ze(),l=O(null),d=O(!1),u=O(null),p=fe(),m=ft().selection,h=da(p,m),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&hn(p,h.route,g),b=x||e==="checking",k=l.current,v=k&&hn(k.owner,k.route,k.revision),
S=v&&k.key===h.key,A=S||v&&k.owner===p&&k.connection===h.connection&&!!k.route!=!!h.route,w=v&&(b&&k.owner===p||(m?.route?S:p.connectionId===k.owner.connectionId&&(k.route||p.profile===k.owner.profile))),
N=y?{...h,owner:p,revision:g,frameKey:A?k.frameKey:JSON.stringify([h.key,g]),token:S?k.token:{}}:(b||e==="failed")&&w?k:null,B=y;pe(()=>(l.current=N,d.current=B,()=>{d.current=!1}),[N,B]);let C=ce(Yt),
E=C==="page",M=O(null),z=ce(i?.mountedGame??OS),P=!B&&!!(N&&E&&M.current),R=!B&&!!(N&&o==="build"&&i&&(z||u.current===i));pe(()=>{u.current=R?i:null},[R,i]);let T=s(()=>!!(N&&p===fe()&&l.current?.token===
N.token&&hn(N.owner,N.route,N.revision)),"stillCurrent"),U=s(()=>da(p,ft().selection).key===N.key,"onServingBackend"),F=O(null);pe(()=>{F.current=()=>d.current&&T()&&t()&&U()});let _=N?.token,q=Oe(()=>!!(_&&
p===fe()&&_===l.current?.token&&F.current?.()),[p,_]),W=s(()=>{if(!T()||!Vl(N,l.current))return!1;let Y=L.state.focusedSessionId.get()??null,Q=c.getQueryData([...gn,Y,p.profile,p.connectionId,...r.slice(
5)]);return Q?.routeVisit!==p.stamp||Vl(N,da(p,Q.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:E,frameRef:M,buildFrame:z,retainingEmulator:P,retainingBuild:R,canUseBackend:q,actionsReady:B,
canMovePlayer:s(()=>W()&&Vl(N,da(p,ft().selection)),"canMovePlayer"),readMetadata:s((Y,Q)=>Zo(Y,W,()=>Q((re,oe)=>{let X=da(p,ft().selection),de=Vl(N,X)?X.route:N.route;return gt(de,re,oe)})),"readMeta\
data"),canHandoff:!!(N&&h.key===N.key),playerTarget:N?.frameKey??"null",gamesProfile:N?.viaProfile??null,metadataScope:N?.key??null}}s(Xu,"usePlayerContinuity");var kr=be({});function ep({gameId:e,...t}){kr.set({...kr.get(),[e]:t})}s(ep,"notePresented");function Ig(e=null,t=void 0){let n=be(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ve(
Rl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ke(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:kr.get(),since:n,
capture:o,startedChat:e}}s(Ig,"selectionState");async function Jl(e,t){let n=Ig(e,t);return await n.capture(),n}s(Jl,"playerSelection");function tp(){let e=be(Ig()),t=be(null),n=null,r=s(i=>Hs(`build:${t.
get()}`,i),"leave"),o=s((i,c=()=>{})=>{n=null,r(()=>{e.set(i),c()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let c=i?Jl():null;if(n=c,c){let l=await c;n===c&&o(l,i)}}}}
s(tp,"createBuildPlayerVisit");var kt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Vt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),y_=Object.freeze(["full","screen","device"]),v_=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),os=160,_n=144,Dg=850/1440,Og=.621177;var lo=Object.freeze(["fit",2,3,4]),Zl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),GS=s(e=>({width:os*e,height:_n*e}),"screenAt"),LS=s(e=>{let t=os*e/Og;return{width:t,height:t/Dg}},"deviceAt");function FS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(FS,"largestStep");function Gg(e,t,n){let r=e==="device"?LS:GS,o=FS(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:lo.filter(c=>c==="fit"||c<=o)}}s(Gg,"playerSize");var zg="inlinePlayer",Lg={view:"screen",scale:"fit",finish:"",panel:!0},np=be(null);function Ug(e){let t={...Lg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:lo.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Lg.finish,panel:t.panel===!0}}s(Ug,"clean");var Fg=s(e=>np.get()??Ug(e.storage.get(zg,null)),"current");function ua(e){
let t=ce(np)??Fg(e),n=Oe(r=>{let o=Ug({...Fg(e),...r});e.storage.set(zg,o),np.set(o)},[]);return[t,n]}s(ua,"usePlayerPrefs");var Xl=new Map,pa;function zS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return pa??=new IntersectionObserver(n=>{for(let r of n)Xl.get(r.target)?.(r.isIntersecting)}),Xl.set(e,t),pa.
observe(e),()=>{Xl.delete(e),pa.unobserve(e),Xl.size||(pa.disconnect(),pa=null)}}s(zS,"observe");function ss(e=!0){let t=O(null),[n,r]=K(!1);return I(()=>e&&t.current?zS(t.current,r):void 0,[e]),[t,n]}
s(ss,"useOnScreen");var US={get:s(()=>null,"get")};function qg(e,t){let n=ce(L.state.profile??US),r=ft().selection?.profile??n,o=e?.imageVersion,i=e?.id,c=we({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let l=await qt(
Hh,{id:i,version:o});if(l?.ok!==!0)throw Object.assign(new Error(l?.error||"Could not read the game image."),{code:l?.code});return l},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
l=>t&&l.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((l,d)=>l<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:c.data??null,pending:!c.data&&!c.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(qg,"useGameImageQuery");function xn(e,t){return qg(e,t).image}s(xn,"useGameImage");function Ar(e){let[t,n]=ss(!!e?.imageVersion),{image:r,pending:o}=qg(
e,n);return[t,r,o]}s(Ar,"useVisibleGameImage");function Sr({game:e,...t}){let[n,r,o]=Ar(e);return a(Wt,{...t,image:r,imageRef:n,pending:o})}s(Sr,"Cartridge");function Wt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:c=!1,play:l=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=O(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:c,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,l?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}s(Wt,"CartridgeButton");var rp=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function $s(e){return`Build ${rp(e)}, playtest its ROM and show me the game in the HermRetro emulator.`}s($s,"buildProm\
pt");function op({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:c,selectedId:l}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=ft(),p=s((B,C)=>t?
Zo(B,()=>t.current(u),()=>C(t.request)):c(B,C),"read"),m=JSON.stringify(d),[h,g]=K(null);h&&e&&(h.scope!==m||h.id!==l)&&g(null);let x=s(B=>({enabled:(e||!!t)&&B,refetchInterval:B?C=>t&&C.state?.data&&
!C.state.error?Vo:3e4:!1,refetchOnWindowFocus:B,staleTime:2e3,retry:!1}),"rules"),y=we({...x(n),queryKey:[...d,"catalog"],queryFn:s(B=>p(B,C=>_u(C,{catalog:!0})),"queryFn")}),b=we({...x(r&&!n),queryKey:d,
queryFn:s(B=>p(B,_u),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),k=!y.data&&b.data?{...y,data:b.data}:y,v=Array.isArray(b.data?.games)?b.data.games:[],S=(b.data??y.data)?.demo,A={...qo,
...S&&typeof S=="object"?S:{},id:Dt},w=h?.scope===m&&h.id===l?y.data?.games.find(B=>B.id===l):null;return{games:b,demo:A,gameList:v,shelf:n?k:b,catalogPick:w,seedPlay:s(B=>g({id:B,scope:m}),"seedPlay")}}
s(op,"useGamesShelf");function Nt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Nt,"formatBytes");function jg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(jg,"ago");function sp(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=O(n);i.current=n,I(()=>{if(!e)return;let c=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,l=null,d=s(()=>{l!==null&&(clearInterval(l),l=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||c?.matches){d();return}r&&i.current(),l===null&&(l=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),c?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),c?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(sp,"useVisibleInterval");function In(e,t=1e3){let[n,r]=K(()=>Date.now());return sp(e,t,()=>r(Date.now()),{immediate:!0}),n}s(In,"useNow");function Ys(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Ys,"spanWords");function fa(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(fa,"clock");function Vs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Vs,"timeOfDay");function Qs({since:e}){let t=In(!!e);return e?fa(t-e):""}s(Qs,"Elapsed");function ec(e,t,n){let r=O(n),o=O(!1);r.current=n,I(()=>{if(!e)return;let i=!1,c;function l(){clearTimeout(c),
!i&&document.visibilityState!=="hidden"&&(c=setTimeout(d,t))}s(l,"schedule");async function d(){if(clearTimeout(c),!(i||document.visibilityState==="hidden")){if(o.current){l();return}o.current=!0;try{
await r.current()}finally{o.current=!1,l()}}}return s(d,"check"),l(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(c),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(ec,"useVisibleRefresh");var tc={gbstudio:"GB Studio",gbdk:"GBDK"},Js={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function ip(e,{kind:t=!0,now:n=Date.now()}={}){return[t?tc[e.kind]??e.kind??null:null,e.rom?.size?Nt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${jg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(ip,"gameMeta");function ap(e){return`The last build of ${rp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(ap,"fixPrompt");function lp({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=ze();I(()=>Os("games.removed",c=>{let l={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...l,predicate:d}),i.invalidateQueries(l),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!c?.id||!o())&&(c.id===t?r?.():c.id===e&&n?.())}),[i,e,t,n,r,o])}
s(lp,"useRemovedGames");var Cn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ht({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(D,{name:"link-external",size:12})]})}
s(Ht,"ExternalLink");function Wg({command:e}){return f("div",{style:{...Iu.row,gap:4},children:[a("code",{className:"font-mono",style:Iu.code,children:e}),a(Al,{appearance:"icon",label:"Copy command",
text:e})]})}s(Wg,"CommandLine");async function yn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);L.notify({kind:"info",message:o?n:t})}}s(yn,
"revealOrCopy");function Hg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ht,{ctx:e,href:Cn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Hg,"Footer");function Zs({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Zs,"PageHead");function Xs({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[c,l]=K(!1);return a(zt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||c,onClick:s(async()=>{l(!0);try{await e()}finally{l(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:c?"loading":n,size:14,spinning:c}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Xs,"AsyncButton");function Dn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Dn,"Lede");function ma({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(ma,
"Small");var $g="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function rt({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:$g,pathLength:100}),a("path",{className:"run",d:$g,pathLength:100})]}),a("span",{children:e})]})}
s(rt,"Working");function nc(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(nc,"playableSha");function rc(e){return e?.web?.buildId??nc(e)}s(rc,"playableIdentity");function is(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=rc(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(is,"playableUpdate");function Vg(e,t){return t?.isError?Ke(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":tt(t.error,"run the player"):e?.
id===Dt&&t?.data?.error?String(t.data.error):null}s(Vg,"playerFailure");function On({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Vg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(On,"PlayerNotice");function Yg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(rt,{children:`Starting the player for ${e.title}…`})})}s(Yg,"Starting");
var qS=8e3;function jS(e,t){let[n,r]=K(null);return I(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),qS);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(jS,"useFrameShown");function Gn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:c,frameKey:l,onLoad:d,ctx:u,query:p="",over:m=null}){let h=jS(l??null,o),g=null;if(e){let x=n?.data;Vg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Dn,{children:x.error}),$t(e)?null:a(Xs,{icon:"comme\
nt-discussion",run:s(()=>ln(u,e,$s(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[h?null:a(Yg,{game:e},"starting"),a(ph,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},l)]:g=a(Yg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(rt,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:c,children:[g,m]})}s(Gn,"PlayerStage");function Er({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Dn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(Er,"PlayerAway");var ti=be(new Map),ei=null;function Qg(e){return ce(ti).get(e)??{}}s(Qg,"useInstallation");function Jg(e,t){pe(()=>{if(t)return ei=e,()=>{ei===e&&(ei=null)}},[e,t])}s(Jg,"usePlayingRequest");function cp(e,t){
ti.set(new Map(ti.get()).set(e,t))}s(cp,"update");function dp(e,t){return ti.get().get(e)?.pending?!1:(cp(e,{pending:t,held:null,saving:[]}),!0)}s(dp,"restoreSwap");async function up(e,t){let n=ti.get().
get(e);if(n?.pending)return"This game is already changing.";let r=ei?.id===e?ei:null,o=r?[...Ws].map(c=>c()).filter(Boolean):[];if(cp(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(c=>c.kept))).every(Boolean))return ha(e,t,!1),"Could not save the game. Try again."}s(up,"holdForSwap");function ha(e,t,n){let r=ti.get().get(e);if(r?.pending===t){if(!n&&r.held===ei)for(let o of r.
saving)o.resume();cp(e,{revision:n?t:r.revision})}}s(ha,"finishSwap");var Zg=0,ni=It(!0),Cr=It({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Xg=be(null),tb=be(null),nb=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function WS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:c}){if(r&&await r.catch(()=>{}),!c()||L.state.gateway.get()!=="open"||!t.isActive()||nb(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let l={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>gt(i.route,Jn,l,d),"queryFn")}).catch(()=>{})}s(WS,"recoverOpen");function pp(e,t,n){
let r=s(c=>c.getObserversCount()>0&&!c.state.data?.url&&(c.state.fetchStatus!=="idle"||c.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(c=>[c,{promise:c.promise,expectedCount:nb(c)+ +(c.state.fetchStatus!=="idle")}]));tb.set({target:t,isCurrent:n,attempts:i})}s(pp,"recoverPlayerOpens");function eb(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(eb,"unavailable");function as({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:c=!1,target:l=null,canRequest:d=!0}){let u=Ze(ni),{revision:p,
pending:m,held:h}=Qg(t),g=u&&d&&!m,x=ze(),y=ce(tb);ce(L.state.connectionId??Xg),ce(L.state.profile??Xg);let b=fe(),[k,v]=K(null),[S,A]=K(()=>({target:l,visit:b,id:t,reload:n,revision:p,enabled:r,empty:eb(
o,null),key:++Zg})),[w,N]=K(null),B=k?.key===S.key?k:null,C=eb(o,B),E=c&&g?is(o,B):null,M=S.visit!==b&&(!B||l===null&&S.visit.connectionId!==b.connectionId),z=S.id===t&&S.revision!==p,P=z||M||S.target!==
l||S.id!==t||S.reload!==n||S.enabled!==r||S.empty!==C||E&&E!==S.build,R=P&&!z&&r&&!!B&&w!==S.key,T=P&&!R?{target:l,visit:b,id:t,reload:n,revision:p,enabled:r,empty:C,build:E,key:++Zg}:S;T!==S&&A(T),I(
()=>{R&&Yl(()=>N(S.key))},[R,S.key,l,t,n,E]);let U=he(()=>[$,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),F=we({queryKey:U,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),_=m&&T!==h?{isPending:!0}:F,{url:q,buildId:W,romSha256:G,builtAt:ae}=_.data??{};return Jg(T,r&&!!q),I(()=>{if(!r||!g||!y)return;let Y=x.getQueryCache().find({queryKey:U,exact:!0}),Q=y.attempts.
get(Y);Q&&(y.attempts.delete(Y),WS(x,Y,T.id,Q,y))},[r,g,y,x,U,T.id]),I(()=>{r&&q&&v({key:T.key,url:q,buildId:W,romSha256:G,builtAt:ae})},[T.key,r,q,W,G,ae]),{player:_,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(as,"usePlayerQuery");function rb(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,c=!1;for(let l=4;l<i.length&&!c;l+=4)c=i[l]!==i[0]||i[l+1]!==i[1]||i[l+2]!==i[2];t(c?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(rb,"shrinkFrame");function ga({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:c}){let[l,d]=K(null),u=O(null),p=O(new Set),m=ze();return pe(()=>{if(!r||!o||!l||l.frame!==t.current||l.key!==n||p.current.
has(r))return;(u.current?.loaded!==l||u.current.gameId!==r)&&(u.current={gameId:r,loaded:l,attempts:0});let h=u.current,g=0,x,y=s(v=>v===g&&!document.hidden&&l.frame===t.current&&c(),"current"),b=s(async v=>{
if(!y(v))return;let S=await i(),A=y(v)?await rb(S):"";if(y(v)){if(!A){h.attempts+=1,k();return}p.current.add(r);try{await qt($h,{id:r,png:A}),m.invalidateQueries({queryKey:[$,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ke(w).message)}}},"capture"),k=s(()=>{let v=++g;x?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",k),k(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",k)}},[e,t,n,r,l,o,m,i,c]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(ga,"useTitleScreen");function oc(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(c=>c*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(oc,"backgroundOf");var HS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,$S=/^#[0-9a-f]{6}$/i;var co=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ba=s(e=>typeof e=="string"&&e.length<=4e6&&HS.test(e)?e:"","cleanImage"),ob=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&$S.test(t)):null,"cleanColors");function sb(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[co(t,40),Number.isFinite(n)||typeof n=="boolean"?n:co(
n,600)]))}s(sb,"cleanMetadata");function YS(e,t){let n=ob(e?.colors),r=ob(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:co(e?.id,200),name:co(e?.name,120),role:co(e?.role,40),
metadata:sb(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ba(e?.image)}}s(YS,"cleanMark");var fp=s(e=>Array.isArray(e)?e.slice(0,20).map(YS).filter(t=>t.id):[],"cleanMarks");function ib(e){
return{target:{name:co(e?.target?.name,120),role:co(e?.target?.role,40),metadata:sb(e?.target?.metadata)},note:co(e?.note,2e3),image:ba(e?.image)}}s(ib,"cleanNote");var ab={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},lb={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},cb=s(e=>Object.hasOwn(lb,e)?lb[e]:e.length===1?e.toUpperCase():e,"cap"),VS=new Set(["shift","control","alt","meta","tab","escape"]);function mp(e){
let t=new Map;for(let[r,o]of Object.entries(ab)){let i=e?.[r.toLowerCase()],c=Array.isArray(i)&&i.length?i:o;for(let l of c)typeof l=="string"&&l&&l.length<=24&&!VS.has(l.toLowerCase())&&t.set(l.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(ab).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(cb(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(c=>c!==i));return{buttons:n,owner:t}}s(mp,"bindingsFor");var db=mp(),xa=db.buttons;function ub(e,t=db){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?cb(n):null}
s(ub,"gameKey");var JS="input, textarea, select, [contenteditable]",ZS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",XS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",pb=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),eE=2500;function tE(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:oc(e.parentElement,getComputedStyle).css,ink:t.color}}s(tE,"appColours");function nE({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(nE,"themeCss");function hp(e,t){let n=e.target;return!ub(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(JS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(ZS):!e.key.startsWith("Arrow")||!n?.closest?.(XS)}s(hp,"forwardsGameKey");function Xn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[c,l]=K(!1),[
d,u]=K(pb),[p,m]=K([]),h=O(new Map),g=O(0),x=O({}),y=O(),b=O(!o),k=O(!1),v=O(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let S=Oe(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),A=Oe((T,U={})=>S({cs:"cmd",...U,type:T}),[]),w=Oe(()=>A(x.current.visible?kt.RELEASE:kt.HOLD),[]),N=O(""),B=Oe(T=>{let U=t.current?nE(tE(t.current)):"";U&&!(T&&U===N.current)&&(N.current=U,A(kt.THEME,
{css:U}))},[]),C=Oe(()=>{for(let{key:T,code:U}of v.current.values())A(kt.KEY,{key:T,code:U,down:!1});v.current.clear()},[]),E=Oe(()=>{y.current=void 0,u(pb),m([]),v.current.clear(),k.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);I(E,[i,E]),I(()=>{if(!o)return;let T=s(U=>{b.current=!!(o.current&&U.target&&o.current.contains(U.target)),b.current||C()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let M=Oe((T,U,F=eE)=>new Promise(_=>{let q=++g.
current;h.current.set(q,(W=U)=>_(W)),A(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),_(U))},F)}),[]);I(()=>{let T=s((_,q)=>{let W=h.current.get(_);W&&(h.current.delete(_),W(q))},"\
answer"),U={[Vt.LISTENING]:_=>{E(),k.current=_.saves===!0,w(),B(!1)},[Vt.FOCUS]:_=>l(!!_.value),[Vt.SNAP]:_=>T(_.id,ba(_.url)),[Vt.STATE]:_=>{B(!1),y.current=mp(_.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!_.paused,muted:!!_.muted,annotating:!!_.annotating,recording:!!_.recording})},[Vt.MARKS]:_=>m(fp(_.marks)),[Vt.TAKEN]:_=>T(_.id,{image:ba(_.image),marks:fp(_.marks)}),
[Vt.FLUSHED]:_=>T(_.id,_.kept===!0),[Vt.NOTE]:_=>{x.current.onAnnotate?.(ib(_))},[Vt.LOG]:_=>_.level==="error"&&console.warn("[Chromatic player]",String(_.text??"").slice(0,500))},F=s(_=>{let q=t.current,
W=_.data;q&&_.source===q.contentWindow&&W&&typeof W=="object"&&U[W.cs]?.(W)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),I(()=>{if(!n)return;
let T=s(U=>{let F=U.type==="keydown",_=U.code||U.key,q=v.current.get(_);if(!F&&q){v.current.delete(_),A(kt.KEY,{...q,down:!1});return}!t.current||!b.current||!hp(U,y.current)||(U.preventDefault(),U.repeat||
(F&&v.current.set(_,{key:U.key,code:U.code}),A(kt.KEY,{key:U.key,code:U.code,down:F})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",C),C()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
B(!0);let T=new MutationObserver(()=>B(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
I(w,[n,i]),I(()=>{let T=s(()=>k.current?{kept:M(kt.FLUSH,!1),resume:s(()=>A(kt.RESUME),"resume")}:null,"save");return Ws.add(T),()=>Ws.delete(T)},[]);let z=Oe(T=>A(kt.PRESS,{action:T}),[]),P=Oe(()=>M(
kt.SNAP,""),[]),R=Oe(()=>M(kt.MARKS_TAKE,null,1e4),[]);return{focused:c,frame:{...d,ready:d.ready&&d.key===i,press:z},marks:p,snap:P,send:A,press:z,takeMarks:R}}s(Xn,"usePlayerBridge");function gp({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:c,gamesProfile:l,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:k,retainingBuild:v,retainingEmulator:S,running:A}){let w=g==="emulator",[N,B]=K(()=>({id:Tg(o),reload:0})),[C,E]=K(!1),[M,z]=K(null),[P,R]=K(!1),T=!!(N.id&&N.id!==Dt),U=e&&T,F=we(
{queryKey:[$,"gameBuildStatus",l,N.id,m],queryFn:s(Ce=>b(Ce,Qe=>ia(Qe,N.id)),"queryFn"),enabled:U,refetchInterval:U&&w&&x?5e3:!1,refetchOnWindowFocus:w&&x,retry:!1}),_=F.data?.game,{games:q,shelf:W,demo:G,
gameList:ae,catalogPick:Y,seedPlay:Q}=op({enabled:e,returning:k,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:l,metadataScope:m,readMetadata:b,selectedId:N.
id});lp({emulator:S?N.id:null,inline:v?t:null,refetchBuild:F.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let re=W.isError?tt(W.error,"list your games"):null,oe=ae.find(Ce=>Ce.id===N.id),X=F.data?.
code==="NO_GAME"&&!F.isFetching&&!F.isError,de=T&&(A||S)&&X,ie=de||N.id===Dt||!N.id?G:_?{...Y??oe,..._}:Y??oe??null,H=_g({frameRef:x?i:null,target:y,profile:l,selection:N,game:ie}),V=H?null:F.isError?
tt(F.error,"read the game build"):re;I(()=>{de&&(B(Ce=>({id:null,reload:Ce.reload})),Me(o,Ql,null))},[de,N.id]),I(()=>{w&&H&&E(!0)},[w,H?.id]),I(()=>{w&&A&&p===null&&jt("page")},[w,A,p]),I(()=>()=>En(
"page"),[]);let{player:J,opened:Ne}=as({id:H?.id??null,reload:N.reload,game:_,queryFn:Fl(H?.id,()=>!!ie&&n()),enabled:(A||S)&&C&&!!H&&x,canRequest:e&&!!ie,target:y}),xe=O(null),We=is(F.isError?null:_,
J.data),ge=!!(x&&We&&M!==We),ue=A&&!c&&(C||w),ee=(ue||S)&&x&&H&&J.data?.url&&!J.isError&&!J.data.error?`${Ne}:${J.data.url}`:null,le=!!(ue||ee)&&x&&w,Ee=Xn({ctx:o,frameKey:ee,frameRef:i,onAnnotate:s(Ce=>aa(
o,H,Ce,r),"onAnnotate"),visible:le&&!h}),je=s(()=>la(o,H,Ee.snap,r),"ask"),He=F.isError?null:_,Ue=xn(He,e&&w&&x),$e=e&&w&&x&&He?.id===H?.id&&Ue&&!Ue.thumb?He?.id:null,se=le&&Ee.frame.ready&&!Ee.frame.
paused,ye=ga({ctx:o,frameKey:ee,frameRef:i,gameId:$e,playing:se,snap:Ee.snap,canUseBackend:r});return{ask:je,bridge:Ee,capturesOpen:P,currentBuild:We,frameKey:ee,game:H,gameError:V,gameList:ae,games:q,
libraryError:re,onEmulator:w,onFrameLoad:ye,play:s(Ce=>{Hs("page",()=>{Q(Ce),B(Qe=>({id:Ce,reload:Qe.reload+1})),Me(o,Ql,Ce)}),d("emulator")},"play"),player:J,playerVisible:le,rebuilt:ge,selected:ie,setCapturesOpen:R,
setDismissed:z,setEmu:B,shelf:W,showPlayerStage:ue,stageRef:xe}}s(gp,"useStudioEmulator");var fb="96px",mb=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${Ye};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Z};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${Ye};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${Ye};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${Z};font-style:normal;letter-spaci\
ng:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,hb=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,gb=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${fb}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${fb}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
font:700 18px ${Z};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:\
2px
solid var(--ui-accent);outline-offset:4px}`,bb=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-game
.dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{animation:no\
ne}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var ri=[],bp=new Set,xb=s(()=>{for(let e of bp)e()},"changed");function xp(){return ri.length?ri[ri.length-1].id:null}s(xp,"wantedBackground");function yb(e){return bp.add(e),()=>bp.delete(e)}s(yb,"on\
BackgroundChange");function uo({id:e}){return pe(()=>{let t={id:e};return ri.push(t),xb(),()=>{ri.splice(ri.indexOf(t),1),xb()}},[e]),null}s(uo,"Background");function rE(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(rE,"noProviderReady");function vb({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!rE(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${Ie} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${ke}\
.`]}),f(j,{onClick:s(()=>L.navigate?.(oo("accounts",void 0,Rt())),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(vb,"ProviderNoti\
ce");function wb(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",ke,t.installation,t.session])}s(wb,"studioWorkspace");function po(e,t){
return e.workspace?t+":"+e.workspace:t}s(po,"workspaceKey");function kb(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Ge(e,t);if(n==null)continue;let r=po(e,t);Me(e,r,n)&&Me(e,
t,null)}}s(kb,"restoreWorkspace");var ya=new Map;function Ab(e){ya.clear(),Ju(e),Qu(t=>{for(let n of ya.values())n.value.get().idea||n.edit({plan:t})})}s(Ab,"registerDrafts");function Sb(e){let t=po(e,"buildNewGame");if(!ya.has(t)){let n=Ge(
e,t),r=be({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:ao.get()}),o=s(c=>{let l={...r.get(),...c};r.set(l),Me(e,t,l.idea||l.plan!==ao.get()?l:null)},"edit"),i=s(c=>{r.
get()===c&&o({idea:"",plan:ao.get()})},"clear");ya.set(t,{value:r,starting:be(!1),edit:o,clear:i})}return ya.get(t)}s(Sb,"newGameDraft");var oE=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Guided",text:"Answer a few questions, then appro\
ve each part as it is made.",ends:"Ends with a game you can play"}];function sc({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:c=!1}){let{value:l,starting:d,edit:u,clear:p}=Sb(
e),m=ce(l),h=m.idea,g=m.plan?"plan":"build",x=s(A=>u({idea:A}),"setIdea"),y=s(A=>u({plan:A==="plan"}),"setMode"),b=ce(d),k=O(null);pe(()=>{let A=k.current;A&&(A.style.height="auto",A.style.height=`${Math.
min(Math.max(A.scrollHeight,66),220)}px`)},[h]),pe(()=>{let A=k.current;if(!(!A||!t)){if(t.current){let{start:w,end:N,direction:B}=t.current;t.current=null,A.focus(),A.setSelectionRange(w,N,B)}return()=>{
!n&&A.ownerDocument.activeElement===A&&(t.current={start:A.selectionStart,end:A.selectionEnd,direction:A.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||c)){d.set(!0);try{
await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),S=s(A=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(A.key)){A.preventDefault();let w=g==="build"?"pl\
an":"build";y(w),A.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:[
"What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(A=>x(A.target.value),"\
onChange"),onKeyDown:s(A=>{A.key==="Enter"&&!A.shiftKey&&!A.nativeEvent?.isComposing&&(A.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one s\
tormy night…",ref:k,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start Guided mode":"Start building",className:"\
cs-b-send",disabled:!n||!r||b||c||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?c?"hermretro is updating. You can start in a moment.":g==="plan"?"Start Guided mode":"Start building":"Installing gam\
e tools",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(vb,{options:o},"providers"),a("div",{"aria-l\
abel":"How to start",className:"cs-b-opts",role:"radiogroup",children:oE.map(A=>f("button",{"aria-checked":g===A.id,className:g===A.id?"cs-b-opt on":"cs-b-opt","data-mode":A.id,onClick:s(()=>y(A.id),"\
onClick"),onKeyDown:S,role:"radio",tabIndex:g===A.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:A.title}),a("span",{children:A.
text}),a("em",{children:A.ends})]})]},A.id))})]})}s(sc,"BuildNewGame");function sE(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(sE,"createSlots");var yp=sE();
function Ln({name:e,props:t={},slots:n=yp}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Ln,"Slot");var Qt=It(null),Ep=It(!1),Nr=new Map,er=new Map,ac=new Set,fo=new Set,kp=be(0),Eb=200,vp=32*1024*1024,iE=15e3,va={state:"loading"},Cb={state:"none"},ic=0,wp=0,Ap=!1,Nb=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Sp=s(e=>Nr.get(e)??er.get(e),"findAsset"),Kb=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>iE,"expired");function Cp(e){let t=er.get(e);t&&(ic-=t.bytes,er.delete(e),ac.delete(e))}s(Cp,"dropCac\
hedAsset");function aE(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=er.size<Eb&&ic+r<=vp;if(!(r>vp||!e.listeners.size&&!o))for(e.bytes=r,er.set(e.
key,e),e.listeners.size||ac.add(e.key),ic+=r;er.size>Eb||ic>vp;)Cp(ac.values().next().value??er.keys().next().value)}s(aE,"keepCachedAsset");async function lE(e){let{path:t,version:n,root:r}=e,o=Cb;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,c=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,l=await ve(vh,{path:t,root:r,...c?{version:c}:i?{at:i}:{}},2e4);o=
l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.code??null}}catch{}if(Nr.get(e.key)===e&&!(!e.listeners.size&&(Nr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state===
"ok"?0:Date.now(),aE(e);for(let i of e.listeners)i(o)}}s(lE,"loadAsset");function cE(){for(Ap=!1;wp<4&&fo.size;){let e=fo.values().next().value;if(fo.delete(e),!e.listeners.size){Nr.delete(e.key);continue}
wp+=1,lE(e).finally(()=>{wp-=1,Rb()})}}s(cE,"pumpAssets");function Rb(){!Ap&&fo.size&&(Ap=!0,queueMicrotask(cE))}s(Rb,"scheduleAssetPump");function Np(e,t,n,r){let o=Nb(e,t,n),i=Sp(o),c=Kb(i);if(i?c?(Cp(
o),i.result=va,i.failedAt=0,fo.add(i)):er.delete(o)&&(er.set(o,i),ac.delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:va,failedAt:0},fo.add(i)),Nr.set(o,i),i.listeners.add(r),Rb(),
c)for(let l of i.listeners)l(i.result);else i.result!==va&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Nr.get(o)!==i||(fo.delete(i)||i.result!==
va)&&Nr.delete(o)})}}s(Np,"subscribeAsset");function ls(...e){let t=new Set(e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of er)n(o)&&Cp(r);for(let[r,o]of Nr)
n(o)&&(Nr.delete(r),fo.delete(o));kp.set(kp.get()+1)}s(ls,"forgetAsset");function wa(){return ce(kp)}s(wa,"usePutBack");function Ot(e,t){let n=wa(),r=Ze(Qt),o=Ze(Ep),i=e?Nb(e,t,r):null,c=i&&!o?Kb(Sp(i)):
!1,l=Oe(d=>e&&!o?Np(e,t,r,d):()=>{},[e,t,r,n,c,o]);return bh(l,()=>i?Sp(i)?.result??va:Cb)}s(Ot,"useAsset");function mo(e,t){let n=Ze(Qt),r=Ot(e,t),{state:o,asset:i}=r,c=O(null);pe(()=>{o!=="loading"&&
(c.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);let l=c.current;return o==="loading"&&l?.path===e&&l.version===t&&l.root===n?{state:"ok",asset:l.asset}:r}s(mo,"useAssetPrevie\
w");function lc(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(lc,"parts");function cn(e,t){let[n,r]=[lc(e),lc(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,c)=>i!==r[c]);return o!==-1&&n[o]>r[o]}s(cn,"isNewer");function Kp(e,t,n){return lc(n)?(Array.isArray(e)?e:[]).filter(r=>cn(r.version,t)&&!cn(r.version,n)):[]}s(Kp,"releasesBetween");function Jt(e){
return lc(e)?.join(".")??null}s(Jt,"stable");async function ka(e){let n=(await gt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await gt(e.route,Ct,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(ka,"readPlugin");function Rp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=Jt(n?e.catalog_version:r);return o&&t&&!cn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(Rp,"offerFor");function oi(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(oi,"sameOffer");var cc=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function Bp(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||(Jt(r)?null:r),expected:n??e?.latest}}s(Bp,"activationTarget");function Bb({revision:e,sha:t}){return e&&!Jt(e)&&t&&e!==t}s(Bb,"conflictingCommits");function Pp(e,t){
let n=Jt(t.version);return e.source&&cc(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||Bb(e)||e.expected&&n&&e.expected!==n&&n!==Jt(e.from)}s(Pp,"differentInstall");function Pb(e,t){return!e.
sha||e.source!==cc(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&Bb(e)}s(Pb,"sameReply");function Mb(e,t){let n=Jt(t.version);if(!t.installed_sha&&!cn(n,e.from))return null;let r=Pb(e,
t);return{external:!0,replaced:!0,source:cc(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(Mb,"replacementFor");async function Tb(e,t,n,r){let o=await ka(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=Rp(o,t);if(r){
let c=Bp(r.offer,r.sha,r.expected),l=c.sha,d=cn(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(Pp({...c,from:r.from},o)&&!(r.confirmed&&Pb(c,o)))return{changed:o};if(r.confirmed||
l&&o.installed_sha===l||!l&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:cc(o),expected:Jt(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!oi(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!oi(n,i)?{changed:o}:{offer:i}}s(Tb,"checkOffer");var dc=s(e=>gt(e.route,Ct,{sync:!1,activation_only:!0},15e3),"identity");async function Mp(e,t,n){let r=await dc(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(Mp,"installedProcess");async function uc(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let c=await Mp(i,e,n);return[i.profile,c]}));return Object.fromEntries(o)}s(uc,"checkInstallation");var pc=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],ho="update",cs="updatePending",dE=3e5;function Nn(e,t,n,r){return gt(e.route,t,n,r)}s(
Nn,"requestOn");async function ds(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="function")
return null;let i=(await L.profileRoutes().catch(()=>[])??[]).find(c=>it(c)===n&&(c.connectionId??"local")===r);return i&&t===fe()?{route:i,profile:n}:null}s(ds,"installTarget");async function si(e=!1){
let t=fe(),n=ut();if(n?.route?.connectionId===(t.connectionId??"local")&&it(n.route)===ke)return{route:n.route,profile:ke,owner:t};if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await L.profileRoutes()??[]).find(i=>it(i)===ke&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==fe())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(si,"studioReloadTarget");var uE=new Set(["starting","working","waiting","streaming"]);async function Zt(e){if(!e)return[];let t=await Nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>uE.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Zt,"busyChats");function tr(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(tr,"busySentence");function Tp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(Tp,"activationProblem");async function pE(e){if(e.owner&&e.owner!==fe())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof L.profileRoutes!=
"function")return!1;let i=it(t)??e.profile??o.profile;if(t=(await L.profileRoutes())?.find(l=>l.connectionId===(o.connectionId??"local")&&it(l)===i),!t||o!==fe())return!1}let n=s(o=>L.requestProfile(t,
"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!Tp(r)}s(pE,"reloadStudio");async function _b({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:c=2e3,checkTries:l=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(m){if(u+=1,u>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(m?.message??m)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(m=>globalThis.setTimeout(m,c))}if(i(null),e&&t.profile===ke&&e.profile!==ke){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==fe())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await Nn(e,Bl,{},24e4)}catch(m){p={ok:!1,error:String(m?.message??m)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let m=await r();if(m.length)return{ok:!1,error:tr(m,"reload")}}catch(m){return{ok:!1,error:String(m.message??m)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await Mp(t,e,n):void 0;return{ok:!0,reloaded:await pE(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(_b,"loadIntoStudio");async function Aa({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:c,owner:l,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:m=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:k=5}){let v,S={...d?.processes};try{if(d?.root&&d.root!==c)throw new Error("The HermRetro installation changed.");if(v=await Tb(
e,r,o,d),c&&!v.changed&&(v.offer||v.reload)){S=await uc(e,t,c);let P=d?.processes?.[e.profile];d?.restart&&P&&(S[e.profile]=P)}}catch(P){return{kind:d?"partial":"failed",error:String(P.message??P)}}if(v.
changed)return d&&x(),{kind:"changed",row:v.changed,error:"Check for updates again on the hermretro page."};if(!v.reload&&!v.offer)return{kind:"current"};let A;try{A=await u()}catch(P){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(P?.message??P)})`}}if(A.length)return{kind:"busy",chats:A};let w=await p();if(w)return{kind:"failed",error:w};if(l&&l!==fe())return{
kind:"failed",error:"The active Hermes profile changed."};m(0);let N;if(v.reload)N={ok:!0,restart_required:v.restart};else{if(g({root:c,processes:S,offer:v.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let P=s(R=>(d||x(),R),"refuse");try{N=await Nn(e,"plugins.manage",{action:"update",name:$,...n},dE)}catch(R){let T=String(R?.message??R??"The update di\
d not finish.");return typeof R?.code=="number"?P({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(N?.scan_blocked){let R=Array.
isArray(N.scan_findings)?N.scan_findings:[];return P(N.scan_verdict==="caution"&&!n.force?{kind:"review",findings:R,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${N.scan_verdict??"blocked"}).`})}if(N?.consent_required)return P(n.accept_capabilities?{kind:"failed",error:N.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(N.delta_lines)?N.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!N?.ok)return P({kind:"failed",error:N?.error??"The update did not finish."});if(N.unchanged)return P({kind:"current"});
if(g({root:c,processes:S,offer:v.offer,expected:i,from:r,confirmed:!0,restart:Tp(N),sha:N.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(l&&l!==fe())return{kind:"partial",
error:"The active Hermes profile changed."};let C=(v.reload?v.restart:Tp(N))?[e.profile]:[];if(m(1),t&&t.profile!==e.profile){let P=await _b({install:e,studio:t,root:c,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:b,checkTries:k});if(!P.ok)return{kind:"partial",error:P.error};P.reloaded||(C.push(t.profile),S[t.profile]=P.process)}m(2);let E=v.offer??d?.offer,M=C.length>0,z=v.external??Bp(E,N.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:M,gateways:C,processes:S,at:Date.now(),...z}),{kind:"updated",restart:M}}s(Aa,"runUpdate");async function Sa({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:c,waitMs:l,checkTries:d}){let u;try{u=await r()}catch(m){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(m?.message??m)})`}}if(u.length)return{kind:"busy",chats:u};let p=await _b({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:c,waitMs:l,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??ke,process:p.process}:{kind:"failed",error:p.error}}s(Sa,"runReload");var _p="0.28.2:8e9144b24a6d357558e24d404d070c8c3d752d26c8fc9b71c77e8d4c4a977bd1";async function Ib(e,t,n){let r=fe(),o=await ds(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
ke?await ds({profile:ke},r):null;if(n&&e.profile!==ke&&!i)throw new Error("Studio unavailable.");let c=t.source||t.sha||t.expected,[l,d,u]=await Promise.all([dc(o),i&&dc(i),c&&ka(o)]);if(r!==fe())throw new Error(
"The Hermes profile changed.");let p=[[l,e.profile]];if(i&&p.push([d,ke]),c){if(!u)return{restartFor:"manager"};if(Pp(t,u)){let g=Mb(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let m=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,x]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==l.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let b=h[x]??t.process,k=b?!!(g.process&&g.process!==b):!t.gateways&&cn(y.
version,t.from);if(g.restart_needed||m.includes(x)&&!k)return h[x]??=b??g.process,{restartFor:"hermes",gateway:x,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==l.plugin.
version||g.desktop_build!==l.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==l.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==Jt(l.plugin.version)?{restartFor:"\
manager"}:l.desktop_build!==_p?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:l.plugin.version}}s(Ib,"verifyActivation");function Ip(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof L.restartGateway=="function")}s(Ip,"canRestart");async function Db(e,t,n,r){if(e!==fe()||!Ip(e,t))return!1;let o=await si(n),i=await ds({profile:t},e);if(!i||(await Zt(i)).length||o&&t!==
ke&&(await Zt(o)).length)throw new Error("Check that all chats are idle before restarting.");let c=await r();if(c)throw new Error(c);return e!==fe()?!1:await L.restartGateway()===!0}s(Db,"restartHere");function Dp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(Dp,"belongs");var fc=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function ii(e,t){let n=Ge(
e,cs);return n&&Dp(n,t)?cs:cs+fc(t)}s(ii,"pendingKey");function Kn(e,t,n){return Me(e,ho+fc(t),n?{...n,...t}:null)}s(Kn,"saveActivation");function fE(e,t){let n=Ge(e,ho+fc(t));if(n)return n;let r=Ge(e,
ho);return!r||!Dp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(Kn(e,t,r)&&Me(e,ho,null),r)}s(fE,"receipt");function Ob({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:c,
resolving:l,state:d,setState:u,offer:p,latest:m}){let h=fc(t),g=fe(),x=O(null),[y,b]=K(null),[k,v]=K(null),S=k?.key===h?k:Ge(e,"updateLater"+h)??Ge(e,"updateLater"),A=!!(p&&(S?.target===p.revision||m&&
S?.version===m)),w=JSON.stringify([h,p?.source,p?.revision]),N=d.phase==="idle"&&!d.queued,B=x.current?.key===h&&x.current.visit===g,C=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",E=N?!!(p&&(y===w||!l&&!A)):y===h,M=r?.desktop_build;I(()=>{if(!c)return;let P=Ge(e,"updateVersion"+h),R=!B;if(x.current={key:h,visit:g,connectionId:t.connectionId},!R&&!N)return;if(R){b(null);
let U=Ge(e,ii(e,t));if(U&&Dp(U,t)){u({phase:"partial",step:0,error:U.error??null});return}u({phase:"idle",step:0})}let T=fE(e,t);!T&&!i&&(cn(o,P)||M&&M!==_p)&&(T={result:"updated",from:P,external:!0,at:Date.
now(),root:r.plugin.root},Kn(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&Jt(o)&&!Jt(P)&&Me(e,"updateVersion"+h,o)},[h,g,o,M,i,c]),I(()=>{if(d.phase!=="verify"||!B)return;let P=fe(),R=d.marker,T=!0,
U=s(F=>{if(!T||P!==fe())return;let _=Ge(e,ho+h);if(_&&_.at!==R.at)return;if(F.replacement&&!d.followed&&Kn(e,t,F.replacement)){u({phase:"verify",step:2,marker:F.replacement,followed:!0});return}F.replacement&&
(F={restartFor:"manager"});let q={step:2,from:R.from,external:R.external};if(!F.version){let W={...R,restart:F.restartFor==="hermes"||R.restart};F.gateway&&Object.assign(W,{gateway:F.gateway,processes:F.
processes}),Kn(e,t,W),u({...q,...F,phase:"restart",marker:W});return}if(!Me(e,"updateVersion"+h,F.version)||!Kn(e,t,null)){u({...q,phase:"restart",restartFor:"manager",marker:R});return}if(R.replaced&&
!cn(F.version,R.from)){u({phase:"idle",step:0}),b(null);return}u({...q,phase:"done",activated:F.version,revision:R.revision??R.sha}),!R.deferred&&!_?.deferred&&b(h)},"finish");return Ib(t,R,n).then(U,
()=>U({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,B]),I(()=>{d.phase==="done"&&!E&&p&&p.revision!==d.revision&&(!m||cn(m,d.activated))&&u({phase:"idle",step:0})},[d.phase,E,p?.revision,m]);
let z=s(()=>{if(p){let P={key:h,version:m,target:p.revision};v(P),Me(e,"updateLater"+h,P)}b(null)},"later");return{open:(B||C)&&E,initializedHere:B,later:z,show:s(()=>b(h),"show"),hide:s(()=>b(null),"\
hide"),setOpen(P){if(P)b(N?w:h);else if(N)z();else{if(d.phase==="restart"&&B){let R={...d.marker,deferred:!0};Ge(e,ho+h)?.at===R.at&&(Kn(e,t,R),Me(e,"updateLater"+h,{target:R.revision??R.sha,version:R.
expected}),u({...d,marker:R}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(Ob,"useNotices");var Gb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function Op({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=Gb[n]??Gb.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Op,"UpdateChip");var ai=be(!1);function At(){return!!ai.get()}s(At,"isUpdating");function us(){return!!ce(ai)}s(us,"useUpdating");function Fn(e){ai.set(!!e)}s(Fn,"setUpdating");var vn="hermretro is updating. You can s\
tart again in a moment.";var mE=[["new","New"],["fixed","Fixed"]];function hE({release:e,dated:t}){let n=mE.map(([o,i])=>[o,i,e.notes.filter(c=>c.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,c])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:c.map((l,d)=>a("li",{children:l.text},d))})]},o))]})}s(hE,
"Release");function Gp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(hE,{dated:t.length>1,release:n},n.version))}):null}s(
Gp,"ReleaseNotes");function gE(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(gE,"ridge");var bE=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:gE(t)}));function Lb(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),bE.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(Lb,"Sunset");function Lp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(Gp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(D,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(D,{name:"chevron-down",size:16})]}),a(Gp,{releases:t})]})]})}s(Lp,"Highlights");function go({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(Lb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(D,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(D,{name:"close",size:16})}):null]})}s(go,"UpdateHead");var bo=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),ps=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function mc({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(D,
{name:"clock",size:13}),e]}):null}s(mc,"WaitLine");function Fb({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(Fb,"UpdateButton");function xE({step:e,waiting:t}){let n=t?.length?pc.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):pc;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(D,{name:"check",size:13}):o===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(xE,"Steps");function yE({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(yE,"Findings");var Ea=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function vE(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(go,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/pc.length*100}%`}})},"bar"),a(xE,{step:e.step,waiting:e.waiting},"s"),a(bo,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(go,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Ea(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(yE,{review:e.review},"f"):null]},"b"),a(bo,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(ps,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(go,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ea(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
bo,{children:[r,a(ps,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(go,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?Ea(e.error||"Hermes could not confirm the installation."):Ea(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(mc,{text:e.blocked},"w"),a(bo,{children:[r,a(ps,{},"fill"),e.uncertain&&a(j,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",c=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",l=o&&e.commands?a(j,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(j,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(go,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:Ea(c)},"b"),a(mc,{text:e.restartError||i&&e.blocked},"w"),a(bo,{children:[a(j,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(ps,{},"fill"),!o&&a(j,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),l]},"f")]}case"done":return[a(go,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(Lp,{releases:e.installedNotes},"n"),a(bo,{children:[f("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),
"Ready to use"]},"ok"),a(ps,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(go,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
Lp,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(D,{name:"link-external",size:12})]},"new"),a(mc,{text:e.
blocked},"w"),a(bo,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(ps,{},"fill"),a(Fb,{update:e},"go")]},"f")]}}s(vE,"content");var wE='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Fp({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",c=s(()=>r(!1),"close"),l=O(null),d=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...l.current?.querySelectorAll(wE)??[]],"inside");(p()[0]??l.current)?.
focus();let m=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let x=g.indexOf(document.activeElement),y=h.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.focus?.()}},[d]),I(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),c())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,children:vE(e,i?c:null)})}):
null}s(Fp,"UpdateDialog");var zp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
.cs-upd-head h2{font-size:30px;padding-right:24px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:center;color:var(--ui-text-secondary);display:flex;font:700 11px ${Z};gap:8px;
letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui-text-primary);padding:3px 7px}.cs-upd-x{appearance:none;background:non\
e;
border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-upd-notes,.cs-upd-body{border-top:1px solid var(--ui-stroke\
-secondary);
display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin\
:0}
.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top:1px dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10p\
x}
.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${Z};letter-spacing:.08em}.cs-upd-relh span{color:var(--ui-text-tertiary);font:11px ${Z}}.cs-upd-grp{display:flex;flex-direction:column;
gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${Z};letter-spacing:.14em;padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,va\
r(--ui-accent)
16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-mix(in srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:colu\
mn;
gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center\
;
border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px 24px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-it\
ems:center;
color:var(--ui-green);display:flex;font:700 11px ${Z};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{
background:var(--ui-accent);display:block;height:100%;transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:va\
r(--ui-text-primary);
display:flex;font-size:13px;gap:8px;line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px solid va\
r(--ui-stroke-secondary);
display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:flex;font-size:13.5px;gap:10px}.cs-\
upd-steps
li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text-secondary)}.cs-upd-steps li[data-state=\
done]>
:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:11.5px/1.5 ${Z};margin:0;max-height\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var hc=30*6e4,kE=5e3,AE=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function SE(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
SE,"queuedSentence");function Up({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let c=ze(),l=t.data?.plugin?.installed_in??null,d=l&&!l.linked?l.profile??null:null,
u=t.data?.plugin?.version??null,p=fe(),m={connectionId:p.connectionId??"local",profile:d},h=ii(e,m),g=[$,"plugin-update",d,m.connectionId],x=we({queryKey:g,queryFn:s(async()=>{let ge=await ds(l,p);return ge?
{target:ge,row:await ka(ge)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:hc,staleTime:hc/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=K({phase:"idle",step:0}),k=!!t.data?.restart_needed,
v=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,S=x.data?.target??null,A=x.data?.row??null,w=n&&d&&S&&!k&&!x.isError?Rp(A,u):null,N=!!(w&&!w.latest),B=we({queryKey:[$,"releases",N],queryFn:s(
async()=>(await an(Jh,{tags:N},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||y.phase==="done"),refetchInterval:hc,staleTime:hc/2,refetchOnWindowFocus:!1,retry:!1}),C=B.data?.ok?B.data.releases:[],E=w?.latest??
(N?Jt(C.find(ge=>ge.sha===w.revision)?.version):null),M=!!w&&(!E||cn(E,u)),z=Kp(C,u,E),P=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:R,setOpen:T,later:U,show:F,hide:_,initializedHere:q}=Ob(
{ctx:e,scope:m,version:u,stale:k,state:y,setState:b,settled:v,studioExists:P,status:t.data,resolving:N&&B.isFetching&&!B.data,offer:M?w:null,latest:E}),W=O(!1),G=O({tried:!1,after:-1}),ae=v&&q&&k,Y=M&&
y.phase==="idle"&&(R||!!y.queued)||y.phase==="partial"||ae,Q=we({queryKey:[$,"update-busy",m.connectionId],queryFn:s(async()=>Zt(await si(P)),"queryFn"),enabled:n&&Y,refetchInterval:kE,retry:!1}),re=y.
raced&&(Q.dataUpdatedAt??0)>y.racedAt,oe=!re&&y.raced||(Array.isArray(Q.data)?Q.data:[]);I(()=>{re&&b(ge=>({...ge,raced:void 0,racedAt:void 0}))},[re]);let X=s(ge=>r?AE(ge):o||(oe.length?tr(oe,ge):null),
"blockedFor"),de=X("update"),ie=s(async(ge={options:{},offer:w,latest:E,owner:p,profile:d})=>{if(W.current||!S)return;let ue=Ge(e,h),ee=!!ue,{options:le}=ge;if(ge.owner!==fe()||ge.profile!==d||!ee&&!oi(
ge.offer,w)){b({phase:"idle",step:0}),_();return}if(F(),de){o||b(Ue=>({...Ue,queued:ge}));return}W.current=!0,Fn(!0),b({phase:"updating",step:0});let Ee,je;try{let Ue=null;try{Ue=await si(P)}catch($e){
Ee={kind:"failed",error:`Could not reach the hermretro profile (${String($e?.message??$e)})`}}Ee??=await Aa({install:S,studio:Ue,options:le,expected:ge.offer,latest:ge.latest,root:t.data?.plugin?.root,
owner:p,pending:ue,version:u,busy:s(()=>Zt(Ue),"busy"),confirmInstallIdle:i,onStep:s($e=>b(se=>({...se,step:$e})),"onStep"),onWaiting:s($e=>b(se=>({...se,waiting:$e})),"onWaiting"),mark:s($e=>Me(e,h,{
...m,...$e,at:Date.now()}),"mark"),refused:s(()=>Me(e,h,null),"refused"),remember:s($e=>{je={...$e,from:ue?.from??u,root:t.data?.plugin?.root},Kn(e,m,je)&&Me(e,h,null)},"remember")})}finally{W.current=
!1,Fn(!1)}if(p!==fe())return;if(Ee.kind==="changed"){c.setQueryData(g,{target:S,row:Ee.row}),b({phase:"idle",step:0}),_();return}c.invalidateQueries({queryKey:[$]}),Ee.kind==="partial"||Ge(e,h)&&["fai\
led","blocked"].includes(Ee.kind)?(Me(e,h,{...Ge(e,h),at:Date.now(),error:Ee.error??null}),b({phase:"partial",step:0,error:Ee.error??null})):Ee.kind==="updated"?b({phase:"verify",step:2,marker:je}):Ee.
kind==="current"?(b({phase:"idle",step:0}),U(),L.notify({kind:"success",message:"hermretro is already up to date."})):Ee.kind==="busy"?b(Ue=>({phase:ee?"partial":"idle",step:0,error:ee?Ue.error??null:
null,queued:ee?!1:ge,raced:Ee.chats,racedAt:Q.dataUpdatedAt??0})):Ee.kind==="review"?b({phase:"review",step:0,review:Ee,attempt:ge}):b({phase:"failed",step:0,error:Ee.error,attempt:ge})},"start"),H=s(
async()=>{if(W.current)return;W.current=!0,Fn(!0),b({phase:"updating",step:1});let ge;try{let ue=null;try{let le=fe();ue=await si(P)??{...le.discovery.selection,owner:le}}catch(le){ge={kind:"failed",error:`\
Could not reach the hermretro profile (${String(le?.message??le)})`}}let ee=await ds(l,p);if(!ge&&!ee&&d&&d!==ke&&(ge={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is install\
ed`}),!ge&&ee&&t.data?.plugin?.root)try{await uc(ee,ue,t.data.plugin.root)}catch(le){ge={kind:"failed",error:String(le.message??le)}}ge??=await Sa({root:t.data?.plugin?.root,install:ee,studio:ue,busy:s(
()=>Zt(ue),"busy"),confirmInstallIdle:i})}finally{W.current=!1,Fn(!1)}if(p===fe()){if(ge.kind==="busy")G.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(ge.kind==="failed")b({phase:"\
partial",step:0,error:ge.error,reloadOnly:!0});else{let ue=ge.kind==="restart",ee={result:"updated",external:!0,restart:ue,gateways:ue?[ge.gateway]:[],processes:ue?{[ge.gateway]:ge.process}:{},from:u,
at:Date.now(),root:t.data?.plugin?.root};Kn(e,m,ee),b({phase:"verify",step:2,marker:ee})}c.invalidateQueries({queryKey:[$]})}},"reload"),V=ae&&["idle","failed"].includes(y.phase)&&Array.isArray(Q.data)&&
(Q.dataUpdatedAt??0)>G.current.after&&!X("reload");I(()=>{v&&q&&!k&&(G.current={tried:!1,after:-1})},[v,q,k]),I(()=>{V&&!G.current.tried&&!W.current&&(G.current={...G.current,tried:!0},H())},[V]),I(()=>{
let ge=y.queued||y.attempt;ge&&(!oi(ge.offer,w)||ge.owner!==p||ge.profile!==d)?(b({phase:"idle",step:0}),_()):y.queued&&y.phase==="idle"&&!de&&!W.current&&ie(y.queued)},[y.queued,y.attempt,y.phase,p,d,
de,w?.revision,w?.source,w?.latest]);let J=s(async()=>{if(!(W.current||de)){W.current=!0,Fn(!0),b({...y,restarting:!0});try{let ge=await Db(p,y.gateway,P,i);if(p!==fe())return;ge?(c.invalidateQueries(
{queryKey:[$]}),b(ue=>({phase:"verify",step:2,marker:ue.marker}))):b(ue=>({...ue,restarting:!1}))}catch(ge){p===fe()&&b(ue=>({...ue,restarting:!1,restartError:String(ge.message??ge)}))}finally{W.current=
!1,Fn(!1)}}},"restart"),Ne=s(()=>{_(),e.runAction?.("nav.commandPalette")?.ok||L.navigate(jo)},"commands"),xe=y.phase==="verify"?"updating":y.phase,We=y.activated??u;return{visible:xe!=="idle"||q&&M,ready:M,
external:y.external,from:y.from,checked:!!A,linked:!!l?.linked,phase:xe,step:y.step,blocked:y.queued&&de&&!o?SE(oe,r):de,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(
()=>{W.current||p!==fe()||!q||!v||Ge(e,h)?.confirmed||Me(e,h,null)&&(_(),b({phase:"idle",step:0}),c.invalidateQueries({queryKey:g}))},"discard"),uncertain:xe==="partial"&&!y.reloadOnly&&!Ge(e,h)?.confirmed,
review:y.review??null,version:We,latest:E,notes:z,installedNotes:y.from?Kp(C,y.from,We):C.filter(ge=>ge.version===We),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,
restart:Ip(p,y.gateway)?J:null,commands:typeof e.runAction=="function"?Ne:null,recheck:s(()=>b({phase:"verify",marker:y.marker,step:2}),"recheck"),open:R,setOpen:T,start:s(()=>{ie()},"start"),canFinish:v&&
q&&(y.reloadOnly||!!S),finish:s(()=>{y.reloadOnly?H():ie()},"finish"),agree:s(()=>{ie({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||oi(y.attempt.offer,
w)?U():_()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(Cn.releases)},"whatsNew"),openPlugins:s(()=>{_(),L.navigate(jo)},"openPlugins")}}s(Up,"usePluginUpdate");function qp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(qp,"containTab");function fs({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=O(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let c=s(d=>{d.key==="Escape"&&t(),qp(d,i.current)},"keys"),l=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:c,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,l]}):o,n?null:l]})})}s(fs,"Opt\
ionsDialog");var xo="Restart Hermes to load the updated plugin.";function EE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(EE,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===fe()&&hn(e,t,n)}s(nt,"bindingCurrent");function Kr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(Kr,"repairable");async function zb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let c=await gt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return c}s(zb,"readAt");async function st(e,t,n,r){return EE(await zb(
e,t,n,r))}s(st,"requestAt");async function li(e){return!!(await st(e,Ct,{sync:!1,restart_only:!0})).restart_needed}s(li,"restartNeeded");function CE(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ft();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Qo(t)||i.selection?.route!==o)return null;let c={owner:n,revision:r,route:o};return st(c,Vn,{},5e3).then(l=>!nt(
c)||i!==ft()||i.selection?.route!==o||r!==ct.get()||!Qo({route:o,data:l})?null:{...c,data:l}).catch(()=>null)}s(CE,"returningProbe");function Ub(e,t,n){let{owner:r,route:o}=e,i=it(o)??n.profile?.name??
r.profile,c=t.find(l=>l.connectionId===(r.connectionId??"local")&&l.targetProfile===i&&l.profile===(o?.profile??r.profile));return{...e,activationRoute:c,data:{state:"legacy",status:n}}}s(Ub,"legacy");
async function Ca(e,t){let n=await NE(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await st(n,Ct,{sync:!1}),o=typeof L.profileRoutes=="function"?await L.profileRoutes():[];return Ub(
n,o??[],r)}s(Ca,"readFirstRun");async function NE(e,t){let n=ct.get(),r={owner:e,revision:n,route:null},o=CE(r,t),i;try{if(i=await st(r,Vn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ke(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&nt(u)&&ft().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let l=((typeof L.profileRoutes=="function"?await L.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(it(p)===ke)-+(it(u)===ke)),d=!1;for(let u of l){if(i&&it(u)!==ke)continue;let p={owner:e,revision:n,route:u},m;try{m=await st(p,Vn)}catch(h){if(Ke(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&it(u)===ke};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...l.filter(p=>it(p)===ke),null,...l.filter(p=>it(p)!==ke)]){let p={owner:e,revision:n,route:u};try{let m=await st(p,Ct,{sync:!1});if(m.plugin?.id==="hermretro")return Ub(p,l,m)}catch(m){if(!Ke(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(NE,"readBinding");async function qb(e,t=!1){let n=await Ca(fe());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await zb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(qb,"studi\
oModels");function Na(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(Na,"deviceSoftware");function KE({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:c}){let[l,d]=K(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:c,disabled:o||n&&r&&!l}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Nt(n.bytes)]}),n&&a(Ht,{ctx:e,href:Cn.terms,children:"ModRetro’s terms"}),!t&&a(Ht,{ctx:e,href:Cn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:l,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(fs,{title:u,
onCancel:i,actions:m,children:h}):a(xt,{open:!0,onOpenChange:g=>{g||i()},children:f(yt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(Ft,{children:m.map(({label:g,run:x,disabled:y},b)=>a(j,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(KE,"SetupDialog");function yo(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let c=ze(),l=O(null),
[d,u]=K(null),[p,m]=K(!1),h=ce(Sn);I(()=>(u(null),m(!1),()=>{l.current=null}),[h]);let g=s(w=>{l.current===w&&(l.current=null,u(null),m(!1))},"finish");I(()=>{let w=l.current;!i&&w&&!w.submitted&&g(w)},
[i]);let x=s(w=>{if(l.current!==w||!nt(w.target)||(n?n.current!==w.target:ut()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,N)=>{l.current===w&&(g(w),w.submitted&&
c.invalidateQueries({queryKey:gn}),L.notify({kind:"error",message:tt(N,"set up your Chromatic")}))},"failed"),b=s(w=>{x(w),g(w),c.invalidateQueries({queryKey:gn}),r?.(),w.ready?.(w.target)},"done"),k=s(
async(w,N)=>{if(l.current)return;let B=n?n.current:{owner:fe(),revision:ct.get(),route:ut()?.route},C={target:B,ready:N};l.current=C,m(!0);try{if(!B||!n&&B.route===void 0)throw new Error("Check the st\
udio connection.");x(C);let E=w?await st(B,Gs,{action:"prepare",game:w.id}):await st(B,Cu,{action:"prepare"});x(C);let{download:M,hardware_enabled:z}=E;if(typeof z!="boolean"||M!==null&&M?.terms!==Cn.
terms)throw new Error("Could not verify the Chromatic setup.");let P=!o&&!z;if(!M&&!P)return b(C);m(!1),u({task:C,download:M,enable:P})}catch(E){y(C,E)}},"start"),A=d&&a(KE,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:N,enable:B}=d;if(!w.submitted){w.submitted=!0,m(!0);try{if(x(w),N){let C=await st(w.target,Cu,{action:"install",reviewed:N,acceptVendorTerms:!0},24e4);if(x(w),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(B&&(await st(w.target,Kl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(w)}catch(C){y(w,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:k,pending:p,dialog:A}}s(yo,"u\
seDeviceSetup");function jp({ctx:e,flow:t}){let n=ce(Yt),r=n==="setup",o=O(null);I(()=>{n===null&&jt("setup")},[n]),I(()=>()=>En("setup"),[]);let i=we({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Jn,{id:Dt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});I(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let c=r?i.data?.url??null:null,l=Xn({ctx:e,frameRef:o,frameKey:c,visible:r});return r?i.isError||i.data?.error?a(On,{game:qo,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Gn,{ctx:e,game:qo,visible:!0,frameKey:c,frameRef:o,player:i,ready:l.frame.ready}):a(Er,{onBring:s(()=>jt("setup"),"onBring"),where:"Playing beside the chat"})}s(jp,"SetupDemo");function Ka({binding:e}){let t=e?.route?.connectionId??mn(),n=he(()=>({profile:ke,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(hh,{toolset:"image_gen",profile:n},
t)}s(Ka,"ImageSettings");var Wp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function gc(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(c=>!c.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Wp[e.key]&&r.length?r[(o+Wp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(gc,"moveFocus");function Ra(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let c=Wp[i.key];if(!c||o)return;i.preventDefault();let l=e[(n+c+e.length)%e.length];r(l),i.currentTarget.parentElement?.querySelector(`[data-key="${l}"]`)?.focus?.()},"on\
KeyDown")}}s(Ra,"radioProps");var ci="[role^=menuitem]";function Rr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:c=!0,stopEscape:l=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=O({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},I(()=>{if(!e)return;let m=i??window,h=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(l&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),c&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),c&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,c,l,d])}s(Rr,"useDismiss");function Hp(){let[e,t]=K(!1),n=O(null),r=O(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return Rr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
I(()=>{if(!e)return;let c=n.current,l=s(d=>{d.relatedTarget&&!c.contains(d.relatedTarget)&&t(!1)},"left");return(c.querySelector("[aria-checked=true]")??c.querySelector(ci))?.focus(),c.addEventListener(
"focusout",l),()=>{r.current+=1,c.removeEventListener("focusout",l)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let c=r.current;return()=>r.current===c},"opening")}}s(Hp,
"usePop");var $p=s(e=>e.target.matches(ci)?gc(e,e.currentTarget,ci):null,"menuKeys");var ms={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},RE={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function jb(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(jb,"componentState");var Wb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Yp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),c=i("bytes"),l=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>ms[u.id]).join(" + "),detail:Nt(c)+(l?" / "+Nt(l):"")+(d?" · "+Nt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:l?Math.min(100,100*c/l):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Wb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+ms[r.id]}}s(Yp,"instal\
lActivity");function BE(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(BE,"statusLabel");function bc({flow:e,onBuild:t}){
let[n,r]=K(!1),[o,i]=K(!1),[c,l]=K(""),d=O(null),{data:u,progress:p,retry:m}=e,h=Object.keys(ms).find(N=>jb(p,N)==="failed"),g=Yp(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=BE(e,h,x,g);Rr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let k=s(async N=>{i(!0),l("");try{await N(),e.reload()}catch(B){l(B.
message)}finally{i(!1)}},"act"),v=s((N,B,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{k(B)},"onClick"),children:N},N),"action"),S=p?.state==="cancelled",A=h&&p.run.components[h].error,
w=c||e.error||m&&(A||!S&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(N=>{N.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(D,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(ms).map(([N,B])=>{let C=jb(p,N);return f(
"div",{children:[B,a("span",{"data-state":C,children:C==="running"&&Wb[p.run?.components?.[N]?.activity?.stage]||RE[C]})]},N)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?v(h&&!S?"Retry "+ms[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),Kr(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(bc,"InstallStatus");var Hb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var $b=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var yc=[$,"install"],Ba="installStartPending",Yb="start_admitted",PE=6e4,ME=new Set(["idle","running","done","failed","cancelled","interrupted"]),nr="The install status could not be confirmed.",Qb="Th\
e game tools are being installed.";function Pa(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&ME.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Pa,"confirmedInstall");function di(e){return Pa(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?Qb:null:nr}s(
di,"installBlock");function zn(e){return e.storage.get(Ba,null)}s(zn,"pendingStart");function Jb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Jb,"val\
idAdmission");function vo(e,t){return Jb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(vo,"sameAdmission");function Vp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Vp,"installBusy");async function Vb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await an(Tn,o,3e4);if(Pa(i))return i;n=i}catch(o){let{message:i,
notLoaded:c}=Ke(o);n={error:i,unsupported:c}}let r=e.getQueryData(yc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||nr}}s(
Vb,"fetchInstall");function xc(e,t){return e&&t?.ok===!0&&vo(e.admission,t.expired_admission)}s(xc,"expired");function Qp({ctx:e,enabled:t,polling:n}){let r=ze(),o=O(!1),[i,c]=K(null),l=zn(e),d=we({queryKey:yc,
queryFn:s(()=>Vb(r,zn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let S=v?.state?v.state.data:v;return zn(e)||S?.ok===!1||Vp(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Pa(d.data),p=Vp(
d.data),m=l&&!xc(l,d.data),h=i===!0||!!m&&vo(i,l.admission),g=d.isError?Ke(d.error).message:d.data?.error,x=m&&(l.error||nr)||!u&&(g||d.data&&nr)||null,y=!m&&!p&&u;return I(()=>{xc(l,d.data)&&vo(l.admission,
zn(e)?.admission)&&e.storage.set(Ba,null)},[e,l,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||zn(e)||At())return null;o.current=!0,c(!0);let v=null;try{let{data:S}=await an(
Tn,{action:"prepare_start"},3e4);if(S?.ok!==!0||!Jb(S.admission))return{ok:!1,error:S?.error||nr};if(zn(e)||At())return null;if(e.storage.set(Ba,{admission:S.admission}),!vo(S.admission,zn(e)?.admission))
return{ok:!1,error:nr};v=S.admission}catch(S){return{ok:!1,error:Ke(S).message||nr}}finally{o.current=!1,c(v)}try{let S;try{S=(await an(Tn,{action:Yb,admission:v},PE)).data}catch(N){S={error:Ke(N).message}}
let A=vo(v,S?.admission)&&Pa(S,!0),w=S?.ok===!1&&(vo(v,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAVAILABLE"||S.error===`Unknown action '${Yb}'.`);if(!vo(v,zn(e)?.admission))return null;
if(A){if(await r.cancelQueries({queryKey:yc}),!vo(v,zn(e)?.admission))return null;r.setQueryData(yc,S)}if(A||w)e.storage.set(Ba,null);else{let N=S?.error||nr;e.storage.set(Ba,{admission:v,error:N}),S=
{...S,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),S}finally{c(S=>S===v?null:S)}},"start"),starting:h,unavailable:x,confirmIdle:s(async()=>{let v=zn(e),S=await Vb(r,v),A=zn(e);return o.current||
Vp(S)?Qb:v&&!xc(v,S)||A&&!xc(A,S)?A?.error||v?.error||nr:Pa(S)?null:S.error},"confirmIdle"),updateBlock:x||(u?null:nr)}}s(Qp,"useInstall");async function TE(e){let{status:t}=e.data,n=it(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(xo);let o={profile:n,route:r,owner:e.owner},i=await Sa({install:null,studio:o,busy:s(()=>Zt(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let c=await st({...e,route:r},Tn,{action:"status"});return di(c)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
tr(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(xo)}s(TE,"activate");function Zb({binding:e,reload:t}){let[n,r]=K(!1),[o,i]=K(""),c=s(async()=>{
r(!0);try{await TE(e),nt(e)&&t()}catch(l){nt(e)&&i(l.message)}finally{r(!1)}},"load");return f("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:c,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>L.navigate(jo),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Zb,"LegacyGateway");function Ma(e,{paused:t,beforeLoad:n}={}){let[r,o]=K(null),[i,c]=K(!1),[l,d]=K(""),u=ze(),p=O(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??mn(),x=s(()=>u.invalidateQueries(
{queryKey:[$,"models",g]}),"invalidate"),y=s(()=>L.navigate(oo("accounts",void 0,g)),"manage"),b=s(async k=>{let v={again:!1};p.current=v;let S=s(()=>p.current===v,"current");c(!0),d("");try{if(n&&!await n(
S)){v.again=!1;return}if(!h&&!k)return;let A=await qb(m,k);if(!S()||!nt(e))return;v.again||o(A),k&&x()}catch(A){S()&&!v.again&&(o(null),d(A.message))}finally{S()&&(p.current=null,v.again&&nt(e)?b(!1):
c(!1))}},"load");return ra(!t&&h,()=>{p.current?p.current.again=!0:b(!1)}),pe(()=>(o(null),e&&b(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:l,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(Ma,"useProviderCatalog");function Xb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:c,saving:l,saved:d}){let[u,p]=K(d?.provider?d:null),m=ql(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],x=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],k=!y||xr(b)?[]:yr(b),v=u?.effort??"",S=y&&(!v||k.some(([N])=>N===v)),A=s(
()=>{if(!S)return;let N={provider:g.slug,model:y,...v?{effort:v}:{}};p(N),n(N)},"submit"),w=s(N=>{let B=e.find(C=>C.slug===N);p({provider:N,model:B.models[0]})},"chooseProvider");return f("fieldset",{
disabled:l,children:[e.length?f(_e,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:N=>w(N.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(N=>a("option",{value:N.slug,children:N.name||N.slug},N.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:N=>p(
{provider:g.slug,model:N.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(N=>a("option",{value:N,children:Us(N)},N))]})]}),!!y&&(!!k.length||!S)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...k].map(([N,B])=>a("button",{"ari\
a-pressed":N===v,onClick:()=>p({provider:g.slug,model:y,effort:N}),children:B},N))})]})]}):!c&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:c,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:c||!S,onClick:A,children:"Use for new games"})]})]})}s(Xb,"ProviderDefaults");function vc({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,c]=K(!1),[l,d]=K(!1),[u,p]=K(""),m=!n,h=s(async w=>n&&await li(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:k,refresh:v}=Ma(t,{paused:l,beforeLoad:h}),S=O(0);I(()=>()=>{S.current++},[t.data.session]);let A=s(async w=>{if(!nt(t))return;let N=++S.current,B=s(()=>N===S.current,"current");c(!0),p("");
try{if(r?.(w),w&&(Wl(e,w),m&&k()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!B()||!nt(t))return;o()}catch(C){B()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{B()&&c(!1)}},"save");return l?a("p",{role:"alert",children:xo}):f("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(Xb,{saved:jl(e),saving:i,options:rs(g),catalog:g,busy:x,
save:A,settings:m,refresh:()=>{p(""),v()},manage:b})]})}s(vc,"ProviderPicker");var Ta=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var _E=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],ex={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function IE({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[..._E.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Nt(e.bytes,
{approx:!0})} download · ${Nt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(IE,"Welcome");function Jp({flow:e,
ctx:t}){let[n,r]=K(!1),[o,i]=K(""),c=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:l,data:d,progress:u}=e,p=Yp(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=l==="installing";return l==="checking"?f("main",{className:"cs-fr","data-scen\
e":l,children:[a("style",{children:Ta}),a(rt,{quiet:!0,children:ex.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:Ta}),a(uo,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${$b}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Hb,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(IE,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>c(()=>e.request("begin")),"begin")}):l==="legacy"?a(Zb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(vc,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:ex[l]??(g?"Game tools":"Setup unavailable")}),(l==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),Kr(d)&&a("button",{disabled:n,onClick:s(()=>c(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),l==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>c(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&l!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(x=>ms[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>c(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>c(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Jp,
"FirstRunScreen");var wc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function kc({status:e,removeTools:t}){let n=ze(),[r,o]=K("idle"),i=us(),c=s(async()=>{if(At()){
L.notify({kind:"error",message:vn}),o("idle");return}o("working");try{let l=t?await t():(await an(Vi,{},12e4)).data;if(!l?.ok)throw new Error(l?.error||"The tools could not be removed.");L.notify({kind:"\
success",message:`Downloaded tools removed (${Nt(l.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(l){let{message:d,notLoaded:u}=Ke(l);L.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(l)}),o("idle")}finally{e.refetch?.(),Il(),n.resetQueries({queryKey:Jo})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{c()},"remove")}}s(kc,"useRemoveTools");function tx({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:c}=kc(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:wc}),a(j,{disabled:r,onClick:c,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(tx,"RemoveTools");function nx(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:c}=e.data;return st(e,Vn,{session:o,snapshot:i,operation:c,...n,action:t},r)}}s(nx,"sender");function wo({checks:e=!0}={}){let[t,n]=K(
null),[r,o]=K(""),[i,c]=K(!1),l=ce(L.state.connectionId),d=ce(L.state.profile),u=O(null),p=O(0),m=Oe(async()=>{let v=++p.current;try{let S=await Ca(fe()),A,w;e&&S.data.completed&&S.data.studio_route&&
(A=await st(S,Ct,{sync:!1}),w=await st(S,Hi)),v===p.current&&(u.current=S,n({first:S.data,data:A,report:w}),o(""))}catch(S){v===p.current&&o(S.message)}},[e]);I(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,l,d]);let h=Oe((...v)=>nx(u.current)(...v),[]),g=s(async v=>{c(!0);try{await v(),await m()}catch(S){o(S.message)}finally{c(!1)}},"act"),x=Oe(()=>li(u.current),[]),y=Oe(()=>st(u.current,
Vi,{},12e4),[]),b=Oe((v,S,A)=>st(u.current,v,S,A),[]);return{state:t,error:r,busy:i,binding:u,connection:l,profile:d,refresh:m,request:h,read:b,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:nx(
v),removeTools:s(()=>st(v,Vi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(wo,"useStudioSetup");var rx=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Ac=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${rx}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Z};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${Ye};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${Z}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${Z};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${Z};letter-spacing:.1em;padding:10px;text-align:center;text-transform:upp\
ercase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Zp({ctx:e}){let[t,n]=K(!1),[r,o]=K(!1),{state:i,error:c,busy:l,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:x}=wo({ctx:e});I(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=yo(e,{softwareOnly:!0,binding:d,refresh:m}),k=i?.data?.deps?.device_cli,v=Na(k),S={data:i?.data,refetch:m},A=(i?.report?.components??[]).filter(w=>w.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Ac+Ta}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),c&&a("p",{role:"alert",children:c}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...A.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:l,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:l,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),Kr(i?.first)&&a(j,{disabled:l,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(vc,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:l,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:l,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(Ka,{binding:y}),
a(tx,{status:S,removeTools:x}),f("details",{children:[a("summary",{children:"Chromatic"}),k?.state==="unsupported"?a(ma,{tone:"warn",children:k.detail}):a(j,{disabled:l||!v.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Ht,{ctx:e,href:Cn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Zp,"Setu\
pSettings");var DE=new Set(["failed","cancelled","interrupted"]),ox="Restart Hermes to finish.",ui=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),OE={state:"checking"},Br=null;function hs(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(hs,"canDraft");function Sc(e,t){let n=!!(hs(
e)&&e.studio_route&&e.build_ready&&!ui(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(Sc,"buildAccess");function Ec(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Ec,"sameOperation");function GE(e,t,n){if(ui(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(GE,"nextDelay");function Xp(e){let t=ce(L.state.gateway),n=ce(ct),r=ce(Sn),o=ce(_l),i=O(null),[c,l]=K(null),d=O(null),[u,p]=K(null),[m,h]=K(0),g=Oe(()=>h(P=>P+1),[]),x=Oe(async(P,R={},T)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:F,operation:_,snapshot:q}=U.data;return st(U,Vn,{session:F,operation:_,snapshot:q,...R,action:P},T)},[r]),y=Oe(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return li(i.current)},[r]),b=O(null),k=O(null),v=O(null),S=O({}),A=O(null),w=O(null);I(()=>{let P=s(()=>{A.current=
w.current},"online"),R=s(()=>{A.current=null},"offline");return window.addEventListener("online",P),window.addEventListener("offline",R),()=>{window.removeEventListener("online",P),window.removeEventListener(
"offline",R)}},[]),I(()=>{let P=!0,R,T,U=!1,F=!1,_="",q=s(oe=>{if(P){if(oe.state==="ready"){let X=JSON.stringify([r,n,oe.arrived??!1,oe.data]);if(X===_)return;_=X}else _="";p({owner:r,revision:n,tools:o,
...oe})}},"publish"),W=s(oe=>{P&&(clearTimeout(R),F=oe===3e4||oe===Vo,R=setTimeout(re,oe))},"later"),G=s(()=>{if(P){if(document.visibilityState==="hidden"){F&&(clearTimeout(R),U=!0);return}U&&(U=!1,W(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",G);function ae(oe){Br={owner:r,revision:n,route:i.current.route,data:oe,workspace:d.current};let X=!!(oe.session&&
b.current===oe.session);q({data:oe,state:"ready",returning:X?null:cg(i.current),arrived:X}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:W(Qo(i.current)?Vo:3e4)}s(ae,"ready");async function Y(oe,X){
let ie=await x(X?"verify_build":"verify");if(P){if(ie?.studio_route&&nt(oe)&&Ec(oe.data,ie)&&oe.data.snapshot===ie.snapshot&&!ui(ie)){if(!X&&ie.completed&&ie.state==="ready"){i.current={...oe,data:ie},
ae(ie);return}if(X?.state==="running"&&ie.build_ready&&ie.state==="installing"){i.current={...oe,data:ie},q({data:ie,state:ie.state,progress:X,...Sc(ie)}),W(500);return}}W(0)}}s(Y,"verify");let Q=!u&&
!w.current?Br:null;async function re(){F=!1;let oe=Q;Q=null;let X=!1,de=!1;try{let ie=T?{...T,data:await st(T,Vn)}:await Ca(r,oe);if(!P)return;i.current=ie,d.current=wb(ie),kb({storage:e.storage,workspace:d.
current});let H=ie.data;if(w.current={installation:H.installation,session:H.session,operation:H.operation},Ec(A.current,H)||(A.current=null),T){let le=T.data;if(ie.data.installation===le.installation&&
ie.data.state===le.state&&ie.data.snapshot===le.snapshot&&ie.data.studio_route===le.studio_route&&ie.data.session===le.session&&ie.data.operation===le.operation){q({state:"error",data:H,...Sc(H),error:T.
problem||"Studio verification could not be confirmed."}),W(4e3);return}T=null}let V=H.state;if((V!=="ready"||!H.studio_route)&&(Br=null),V==="ready"&&H.studio_route){ae(H);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(V)){q({data:H,state:V,shown:ie}),W(4e3);return}if(!H.completed&&H.session&&H.provider_decision!=="legacy"&&(b.current=H.session),V==="recover"||V==="installing"&&
H.profile_state==="missing"){q({data:H,state:"profile"}),await x("profile"),W(0);return}if(V==="verify"||V==="connect"){if(ie.stale){q({data:H,state:"error",error:ox}),W(1800);return}q({data:H,state:"\
connect"}),H.studio_route?(X=!0,await Y(ie)):W(1800);return}if(!["installing","repair"].includes(V))throw new Error("Reconnect to the updated HermRetro plugin.");V==="installing"&&H.profile_state==="o\
wned"&&!H.completed&&!H.build_ready&&(H.provider_decision==="pending"||hs(H))&&p(le=>le?.owner===r&&le.revision===n&&le.state===V&&Ec(le.data,H)&&le.data.snapshot===H.snapshot&&le.data.studio_route===
H.studio_route&&le.data.provider_decision===H.provider_decision&&le.data.image_decision===H.image_decision&&!le.buildReady?le:{owner:r,revision:n,state:V,data:H});let J=(await st(ie,Tn,{action:"status",
progress_only:!0})).install;if(!P)return;if(!J||typeof J.state!="string")throw new Error("The installer could not be reached.");let Ne=J.state==="running"||J.elsewhere||J.worker_left,xe=J.state==="int\
errupted"&&J.resumable,We=J.state==="failed"&&J.code==="NETWORK"&&J.retry_network&&Ec(A.current,H)&&window.navigator.onLine!==!1,ge=H.admitted&&J.run_id===H.operation&&(xe||We),ue=V==="repair"&&!["can\
celled","interrupted"].includes(J.state);if(!Ne&&(ue||ge)&&!J.cancel_requested_at&&!H.repair_paused&&k.current!==H.operation){A.current=null,k.current=H.operation;let le=await x("retry_install",{automatic:!0});
k.current=le.operation??H.operation,W(0);return}if(!Ne&&V==="installing"&&(!H.admitted||J.run_id!==H.operation)&&(J=(await x("install")).install,!P))return;let ee=!Ne&&(DE.has(J.state)||V==="repair");
if(ie.stale&&J.state==="done"&&!Ne&&!ee&&!ui(H)){q({data:H,state:"error",error:ox}),W(1500);return}if(q({data:H,state:"installing",progress:J,retry:ee,...Sc(H)}),hs(H)&&H.image_decision==="pending"){de=
!0,await x("skip_image"),W(0);return}if(hs(H)&&H.studio_route&&H.build_ready===!1&&!ui(H)&&J.state!=="done"&&J.run_id===H.operation&&!J.worker_left&&v.current!==H.operation&&["gbdk","cli"].every(le=>J.
run?.components?.[le]?.state==="done")){await Y(ie,J),P&&(v.current=H.operation);return}if(ee){W(4e3);return}J.state==="done"&&H.studio_route&&!ui(H)&&!Ne?(X=!0,await Y(ie)):W(GE(H,J,S.current))}catch(ie){
if(ie.code==="SETUP_CHANGED"||ie.code==="INSTALL_IN_PROGRESS")W(1500);else if(P){Br=null,_="";let H=i.current,V=H?.owner===r&&H.revision===n?H.data:null,J=Sc(V,ie.code),Ne=!X&&!de&&V?.state==="install\
ing"&&V.profile_state==="owned"&&V.provider_decision==="pending";q({state:Ne?"installing":"error",error:ie.message,data:V,...J}),X&&(!ie.answered||J.buildReady)&&(T={...H,problem:ie.message}),(!X||T)&&
W(4e3)}}}return s(re,"tick"),t==="open"?re():(i.current=null,p(null)),()=>{P=!1,clearTimeout(R),typeof document<"u"&&document.removeEventListener("visibilitychange",G)}},[t,r,n,o,m,x]);let N=u?.owner===
r&&u.revision===n&&(!u.returning||u.tools===o),B=!u&&Br?.owner===r&&Br.revision===n,C=N?u:B?{data:Br.data,state:"ready"}:OE,E=!N&&u?.state==="ready",M=N?i.current:null,z=B?Qo({data:Br.data}):E&&!!u.returning;
return{...C,workspace:B?Br.workspace:d.current,awaiting:z,reconciling:E,state:t==="open"||C.state==="ready"?C.state:"offline",request:x,reload:g,restartNeeded:y,binding:M,selectModel:s(P=>l({owner:r,session:C.
data.session,pick:P}),"selectModel"),setupModel:c?.owner===r&&c.session===C.data?.session?c.pick:null,read:M?(P,R,T)=>st(M,P,R,T):null,adopt:s(()=>st(C.shown,Vn,{action:"adopt",session:C.data.session,
snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let P=i.current;if(!P||C.progress?.run_id!==P.data.operation)throw new Error("This install changed.");await st(P,Tn,{action:"\
cancel",run_id:P.data.operation}),g()},"cancel")}}s(Xp,"useFirstRun");async function LE(e){if(At())throw new Error(vn);let{data:t}=await an(Bl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(LE,"createStudioProf\
ile");var ef=null;function tf(e){return ef??=LE(e).finally(()=>{ef=null}),ef}s(tf,"createStudioProfileOnce");function FE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(FE,"nodeState");var sx={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function zE(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(zE,"toolchainState");function nf({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?FE(r.node).ok?zE(r,n):"blocked":"waiting"};return Object.keys(
sx).map(i=>({id:i,title:sx[i],state:o[i],complete:o[i]==="done"}))}s(nf,"computeSteps");var ix={profile:"Studio profile",toolchain:"Game toolchain"};function rf({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${ix[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>L.navigate(yh),"onClick"),children:"Repair"})]})}s(rf,"RepairBanner");function of({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,c=!!t.data?.install?.elsewhere,l=O(c),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=O(null),m=O(!1),h=O({fetching:!1,at:0,answerAt:0});I(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let g=l.current;l.current=c,r&&g&&!c&&e.refetch?.()},[c,r]),I(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=h.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let k=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!k&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),I(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&c};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,c])}s(of,"useInstallVerification");var _a=new WeakMap;async function ax(e){if(!e)return null;let{owner:t}=e;try{if(!await sf()&&!_a.has(t))return e;let r=Symbol();_a.set(t,r);let o=await e.afterInstall();return o?.latest()&&_a.get(t)===
r&&_a.delete(t),o}catch(n){throw _a.set(t,Symbol()),n}}s(ax,"prepareBuildChat");async function sf(){let e=await ve(Eu,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(xo):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(sf,"waitForPlugins");async function rr(e){let t=await ve(Eu,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(rr,"buildRpc");var or=s(e=>e.key??e.path,"attachmentKey");function af(e,t){let n=new Set(e.map(or));return[...e,...t.filter(r=>!n.has(or(r)))]}s(af,"mergeAttachments");var UE=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine"),Cc=s((e,t)=>t.length?`${t.map(UE).join(`
`)}
${e}`:e,"messageWithAttachments");var Nc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],cf="async_delegation_complete",qE=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var at=s(e=>typeof e=="string"?e:"","text"),Un=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Pr=s((e,t=220)=>{let n=at(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ia(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(Ia,"helperStatus");var cx=s(e=>e.status!=="working","settled");function jE(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(jE,"withTail");
function WE(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(WE,"activityOf");function dx(e={},t,n=Date.now()){let r=t.payload??{},o=at(r.subagent_id);if(!o)
return e;let i=e[o],c=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!c&&t.type!=="subagent.complete"||i&&cx(i))return e;let l=t.type==="subagent.complete",d=l?Ia(at(r.status),!0):
"working",u=t.type==="subagent.tool"&&at(r.tool_name)?{name:r.tool_name,text:Pr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Pr(r.text)?{text:Pr(r.
text)}:null,m=Un(r.duration_seconds),h={id:o,parentId:at(r.parent_id)||i?.parentId||null,depth:Un(r.depth)??i?.depth??1,goal:at(r.goal)||i?.goal||"",model:at(r.model)||i?.model||null,delegationId:at(r.
delegation_id)||i?.delegationId||null,childSession:at(r.child_session_id)||i?.childSession||null,taskIndex:Un(r.task_index)??i?.taskIndex??0,taskCount:Un(r.task_count)??i?.taskCount??1,status:d,activity:WE(
i?.activity??null,t.type,u,p),tail:u?jE(i?.tail??[],u):i?.tail??[],summary:l&&Pr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:l?n:null,duration:l?m:null},g={...e,[o]:h},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(dx,"reduceHelpers");function ux(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=at(o?.subagent_id),c=r[i];
if(!i||c&&cx(c))continue;let l=Ia(at(o.status)),d=Un(o.started_at),u=at(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:l==="working"?null:n,duration:null,...c,
id:i,parentId:at(o.parent_id)||c?.parentId||null,depth:Un(o.depth)??c?.depth??1,goal:at(o.goal)||c?.goal||"",model:at(o.model)||c?.model||null,delegationId:at(o.delegation_id)||c?.delegationId||null,childSession:at(
o.child_session_id)||c?.childSession||null,taskIndex:c?.taskIndex??null,taskCount:c?.taskCount??null,status:l,startedAt:d?d*1e3:c?.startedAt??n}}}return r}s(ux,"rosterHelpers");function lx(e,t){return{
index:Un(e.task_index)??t,status:Ia(at(e.status)||(e.error?"failed":"completed"),!0),summary:Pr(e.summary||e.error,400)||null,duration:Un(e.duration_seconds),subagentId:at(e.subagent_id)||null,model:at(
e.model)||null}}s(lx,"outcomeOf");var lf=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function px(e){if(!e||typeof e!="object")return null;let t=lf(e.results),n=at(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Pr(d,400)):[],o=lf(e.refused).map(lx),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>at(d)||null):[],c=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),l=[];return i.forEach((d,u)=>{l[c[u]??u]=d}),{delegationId:n,goals:r,started:c,subagentIds:Array.from(l,d=>d??null),refused:o,units:lf(e.units).
map(d=>({delegationId:at(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Un(u)!=null):[]})),results:t.map(lx)}}s(px,"delegationOf");var HE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},$E=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,YE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function VE(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(VE,"metadataOf");function QE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(YE)];return i.map((c,l)=>{let d=i[l+1]?.index??e.length,u=e.slice(c.index+c[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(c[0])?.[1];return{index:Number(c[1])-1,status:Ia(c[2],!0),summary:Pr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ia(t,!0),summary:Pr(
r,400)||null,duration:o?Number(o):null}]:[]}s(QE,"noticeTasks");function Kc(e){return e?.display_kind?e.display_kind===cf:qE.test(at(e?.text??e?.content))}s(Kc,"isHelperNotice");function Rc(e,t=at(e?.
text)||at(e?.content)){let n=VE(e),r=at(e?.display_text)||at(n.display_text),o=$E.exec(r.trim()),i=QE(t),c=Un(n.task_count)??(i.length||1),d=(Un(n.failed_count)??i.filter(p=>p.status==="failed").length)<
c?"done":"failed",u=o?HE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:at(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Pr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:c===1?i[0]?.summary??null:null,count:c,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(Rc,"helperNotice");function Bc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(Bc,"noticesOf");function Pc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(c=>c?e.get(c)??[]:[]))o=i.tasks.find(c=>c.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(Pc,"noticedTask");var Mc=be(null),df=s(()=>Mc.get(),"buildShowing"),ko=be({});function Ao(e,t){let n=ko.get();ko.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Ao,"injectBuildDraft");var Se=be({}),gs=s(e=>e?.outbox?.rows.
find(t=>!t.uncertain),"nextReply"),Tc=s(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!gs(e)&&!e.delivering&&!e.lost?.length),"buildChatIdle"),So=be(new Set),wn=new Map,Da=s(e=>wn.has(e),"\
isBuildSession"),pi=new Map,fx=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.st\
art","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Nc],fi=be(null),uf=s((e,{key:t,id:n,origin:r})=>fi.
set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),_c=s(()=>fi.set(null),"closeHelperPanel"),Ic=s(()=>typeof fr=="function"?fr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(
16).slice(2)}`,"newId");async function pf(){let e=ut()?.route;if(!e||typeof L.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??mn(),it(e)??"default"]),n=pi.get(t);if(n){await n;return}
let r=Promise.resolve().then(()=>L.retainProfile(e,{spawnPriority:"foreground"})).catch(o=>{pi.get(t)===r&&pi.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ke(
o).message)});pi.set(t,r),await r}s(pf,"retainChatRoute");function Dc(e){return{...e,activity:null,outbox:null,delivering:null,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,
waiting:!1,failure:null}}s(Dc,"detachedChat");function mx(){for(let n of pi.values())n.then(r=>r?.()).catch(()=>{});pi.clear(),wn.clear();let e=Se.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.
opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=Dc(o);Se.set(n)}}s(mx,"releaseBuildChats");async function pt(e,t={},n){let r=ut();if(!r)throw new Zn;return gt(r.route,e,t,n,{spawnPriority:"fo\
reground"})}s(pt,"chatRequest");function hx(e=[]){let t=new Set(e);for(let[n,r]of wn)t.has(r)&&wn.delete(n);for(let n of t)Se.get()[n]&&De(n,r=>({...Dc(r),busy:!1,missing:!0,deleted:!0}))}s(hx,"forget\
DeletedChats");function De(e,t){let n=Se.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Se.set({...n,[e]:o})}s(De,"patchChat");function JE(e,t){return"buildQueue:"+JSON.stringify([Rt(),e.workspace,t])}s(JE,"keyFor");function ff(e,t){let n=JE(e,t);if(Se.get()[t]?.outbox?.key===n)return;let r=Ge(e,n),o=Array.isArray(r)?r.filter(
i=>i&&typeof i.submission=="string"&&typeof i.text=="string"&&Array.isArray(i.attachments)):[];De(t,i=>({...i,delivering:null,outbox:{key:n,storage:e.storage,connection:Rt(),rows:o}}))}s(ff,"restoreQu\
eue");function Eo(e,t,n=r=>r){let r=Se.get()[e].outbox;return Me(r,r.key,t.length?t:null)?(De(e,o=>n({...o,outbox:{...r,rows:t}})),!0):(L.notify({kind:"error",message:"Could not save the message queue\
."}),!1)}s(Eo,"saveQueue");function gx(e,t,n,r,o){ff(e,t);let{rows:i}=Se.get()[t].outbox,c={submission:Ic(),text:n,attachments:r};return Eo(t,[...i,c])?(o(),!0):!1}s(gx,"queueReply");var bx=s(e=>(e?.outbox?.
rows??[]).filter(t=>t!==e.delivering||t.uncertain),"queuedReplies");function mi(e){let t=(e?.outbox?.rows??[]).filter(r=>!r.uncertain),n=t.findIndex(r=>r.retry);return n<0?t:t.slice(0,n)}s(mi,"automat\
icReplies");function xx(e){let t=Se.get()[e],n=gs(t);if(!n||n.retry)return;let r=t.outbox.rows.map(o=>o===n?{...n,retry:!0}:o);Eo(e,r)||De(e,o=>({...o,outbox:{...o.outbox,rows:r}}))}s(xx,"pauseQueue");
function yx(e,t){let n=Se.get()[e];!t.uncertain||n?.delivering||!n?.outbox?.rows.includes(t)||Eo(e,n.outbox.rows.filter(r=>r!==t))}s(yx,"dismissUnconfirmed");function vx(e,t,n,r){let o=Se.get()[e];o?.
delivering===t&&(L.notify({kind:"error",message:r}),!(o.openId!==n.openId||o.starts!==n.starts||o.reply||o.items.at(-1)?.submission!==t.submission)&&De(e,i=>({...i,items:i.items.slice(0,-1),busy:!1,activity:null,
turnStartedAt:null})))}s(vx,"failedDelivery");var Oa="chromatic_present_game",bs="chromatic_rom_build",wx=new Set([bs,"chromatic_web_preview"]),Oc="chromatic_build_report",Co="delegate_task";var ZE=new Set(["added","changed","removed"]),XE=new Set(["passed","failed","not run","blocked","needs review"]),eC=100,tC=9,nC=160,kn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),hi=s((e,t,n)=>Array.isArray(e)?e.map(r=>kn(r,n)).filter(Boolean).slice(0,t):[],"lines");function mf(e,t,n=null){let r=kn(e,nC);return r?{reason:r,notVerified:hi(t,8,300),notCurrent:kn(n,300)}:null}
s(mf,"normalizeUnfinished");function hf(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(hf,"mergeUnfinished");function gf(e){if(!e||typeof e!="object")return null;let t=kn(e.title,60),n=kn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:kn(o?.id,tC),text:kn(o?.text,100),result:XE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,eC);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:ZE.has(o?.kind)?o.kind:"changed",text:kn(o?.text,140),asset:kn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:kn(o?.
check,80),question:kn(o?.question,140),works:kn(o?.works,32),issues:hi(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:hi(e.tested,6,100),untested:hi(e.untested,6,100),
checks:r,difficulty:kn(e.difficulty,240),notes:hi(e.notes,3,200),suggestions:hi(e.suggestions,4,60),unfinished:mf(e.unfinished,e.notVerified)}}s(gf,"normalizeReport");var xs=s(e=>`${e.id} · ${e.text}`,
"checkLine");function kx(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(xs)],failed:t.filter(r=>r.result==="failed").map(
xs),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${xs(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(kx,"reportLines");var gi=s((e,t)=>String(e??"")===Oc?gf(t):null,"rep\
ortOf");function sr(e){if(e&&typeof e=="object")return e._multimodal?sr(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(sr,"toolResultObject");function Sx(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(Sx,"toolBuildRef");function Ex(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Ex,"jsonValue");function Ax(e){let t=Ex(e);return t&&typeof t=="object"?t:null}s(Ax,"callArgs");function qn(e,t,n){let r=Ax(n);if(t==="to\
ol_call"){let o=Ex(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((c,l)=>({id:e==null||i.length===1?e:`${e}:${l}`,name:String(c?.name??"tool").
trim(),args:Ax(c?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(qn,"unwrapCalls");function Gc(e){let t=sr(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(Gc,"toolFailed");function rC(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(rC,
"engineError");var oC=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
sC=16;function ys(e){if(!e||typeof e!="object")return null;let t={};for(let n of oC){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,sC).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(ys,"stepArgs");function Lc(e,t,n=!0){let r=sr(t),o=n&&e===bs?Sx(t,r):null;if(!r&&!o)return null;let i=r??{},c=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},l=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Oc&&i.ok===!0?
gf(i.report):null,p=String(e??"")===Oa&&i.ok===!0,m=(Array.isArray(c.imported)?c.imported:[]).map(g=>l(g?.assetPath)).filter(Boolean),h=String(e??"")===Co?px(i):null;return{error:(l(i.error)??rC(i,c))?.
slice(0,400)??null,projectRoot:l(c.projectRoot),assetPath:l(c.assetPath),...m.length?{assetPaths:m}:{},outputPath:l(c.outputPath)??(l(c.path)&&/\.(png|gif)$/i.test(c.path)?c.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?l(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
mf(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(Lc,"step\
Info");function Mr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(Mr,"withInfo");function Cx(e,t){return ju(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Ul.has(e?.provider)?{fast:e.fast}:
{}}}s(Cx,"newChatChoice");var Nx=new Map;async function Fc(e,t){let n=Se.get()[e];return n?.runtime?(De(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Tr(e)):{ok:!1}}s(Fc,"pic\
kBuildModel");async function Tr(e,{confirmed:t=!1}={}){let n=Se.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};De(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let c=await pt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(c?.confirm_required)return De(e,l=>({...l,applyingPick:!1,
pickConfirm:{message:String(c.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};De(e,l=>Mr(l,{model:r.model,provider:r.provider}))}r.effort&&(await pt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),De(e,c=>Mr(c,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await pt("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),De(e,c=>Mr(c,{fast:o}))),De(e,c=>{let{heldPick:l,applyingPick:d,pickConfirm:u,...p}=c,m=l&&l!==r?l:null;return m?{...p,heldPick:m}:p});let i=Se.get()[e];return i?.
heldPick&&!i.busy&&Tr(e),{ok:!0}}catch(o){let{message:i}=Ke(o);return Nx.set(e,Date.now()),xx(e),De(e,c=>{let{heldPick:l,applyingPick:d,pickConfirm:u,...p}=c;return p}),L.notify({kind:"error",message:`\
Could not switch: ${i}`}),{ok:!1}}}s(Tr,"applyBuildPick");async function Kx(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Se.get()[e];if((Nx.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await Tr(e)}return{ok:!0}}s(Kx,"settleBuildPick");function Rx(e){De(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Rx,"cancelBuildPick");var iC=200;function aC(e){let t=Bc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===Co&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!Pc(t,
o,i)))}))}s(aC,"helpersMayRun");async function Bx(e){let t=Se.get()[e];if(!(!t?.runtime||!aC(t.items??[])))try{let n=await pt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&De(e,
r=>({...r,helpers:ux(r.helpers,n.subagents)}))}catch{}}s(Bx,"refreshHelpers");async function zc(e,t){let n=Se.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>pt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(c=>c?.found===!1?"It had already finished.":null,c=>Ke(c).message))),o=r.find(Boolean);o&&r.every(Boolean)&&L.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(zc,"stopHelpers");async function Px(e,t,n=null){let r=Se.get()[e]?.runtime;return r?pt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:iC,...n?{cursor:n}:{}}):
null}s(Px,"readHelperTranscript");var lC=new Set(["signature","projection","data","type"]);function bf(e,t){if(Array.isArray(e))e.forEach(n=>bf(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))lC.has(n)||bf(r,t)}}s(bf,"nestedReasoning");function cC(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),bf(o,r);return n.join(`

`)}s(cC,"detailsText");function Mx(e){return typeof e?.display_reasoning=="string"?e.display_reasoning.trim():[e?.reasoning,e?.reasoning_content].find(n=>typeof n=="string"&&n.trim())?.trim()??cC(e?.reasoning_details)}
s(Mx,"storedThought");function xf(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(xf,"settledThoughts");function Tx({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?
e.length-1:e.length;return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Tx,"thoughtBeforeWords");function _x(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(_x,"messageText");function dC(e,t){let n=t.role==="assistant"&&typeof e.display_content=="string"?e.display_content:_x(e);if(e===t||!n.includes("data:image/"))return n;let r=_x(t),o=Array.isArray(
t.content)?t.content:[t.content];for(let i of o){let c=i?.image_url?.url??i?.image_url;if(typeof c!="string"||!c.startsWith("data:image/")||r.includes(c)&&n.split(c).length<=r.split(c).length)continue;
let l=n.lastIndexOf(`
`+c);l>=0?n=n.slice(0,l)+n.slice(l+1+c.length):n===c&&(n="")}return n}s(dC,"bubbleText");function uC(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let l=o[n];return!i.has(l)&&(l.
name===t.name||t.name==="tool")?l:null}let c=o.filter(l=>l.name===t.name&&!i.has(l));return c.length===1?c[0]:null}s(uC,"matchingStep");function _r(e,t=!1,n=null,r=!1,o=!1){let i=[],c=Array.isArray(n)?
new Map(n.filter(b=>b?.row_id!=null).map(b=>[b.row_id,b])):null,l=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.findLast(k=>k.kind==="user"&&!k.followup)?.at??null;i.push(
{kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,l.clear()},"closeTurn"),y=s((b,k,v,S,A)=>{let w={id:`history-${p++}`,gatewayId:b.id,name:b.name,args:ys(b.args),report:gi(b.name,b.args),
state:b.name===bs?"unknown":"done",startedAt:k},N=i[i.length-1];return r&&Object.assign(w,{sent:b.args,call:`${S}:${v}`,member:A}),N?.kind==="tools"?N.tools.push(w):i.push({kind:"tools",tools:[w]}),w},
"addTool");for(let b of Array.isArray(e)?e:[]){if(!b)continue;let v=(b.role==="user"||b.role==="assistant")&&c&&b.row_id!=null?c.get(b.row_id):b;if((v??b).display_kind==="hidden"||!v&&!b.tool_calls?.length)
continue;let S=v?dC(v,b):"",A=Number.isFinite(b.timestamp)&&b.timestamp>0?b.timestamp:null,w=A===null?null:A*1e3;if(b.role==="user"){if(!S.trim())continue;if(Kc({...b,text:S})){let B=Rc(b,S);x(),i.push(
{kind:"user",text:B.title,at:w,notice:B});continue}let N=b.display_kind==="steer";N||x(),i.push({kind:"user",text:S,at:w,followup:N})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,
at:w,took:w&&h?(w-h)/1e3:null});let N=Mx(v);N&&i.push({kind:"thought",open:!1,held:!0,text:N,at:w}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:w});for(let B of Array.isArray(b.tool_calls)?b.
tool_calls:[]){let C=B?.id??null,E=B?.function?.name??B?.name,M=g?.get(C)??0,z=qn(C,E,B?.function?.arguments??B?.args).map((P,R)=>y(P,w,C,M,R));g?.set(C,M+1),C&&l.set(C,{name:E,steps:z,finished:new Set})}}else if(b.
role==="tool"){d=!0;let N=b.tool_call_id??null,B=b.name??b.tool_name,C=l.get(N),E=qn(N,B,b.args),M=S||b.content,z=sr(M),P=Gc({result:z})?Symbol():null,R=E.length===1&&(!C||C.steps.length===1),T=C?.name===
"tool_call"&&E.length===1&&["tool_call","tool"].includes(E[0].name),U;T&&(R||P)?U=C.steps.filter(F=>!C.finished.has(F)):U=E.map((F,_)=>{let q=uC(C,F,_,E.length)??y(F,w,N,(g?.get(N)??0)-1);return q.args=
q.args??ys(F.args),r&&(q.sent=q.sent??F.args),q});for(let F of U)F.finishedAt=w,w&&F.startedAt&&(F.duration=Math.max(0,(w-F.startedAt)/1e3)),R&&typeof N=="string"&&A!==null&&(F.resultCall={id:N,timestamp:A}),
M&&(r&&(F.returned=M),F.info=Lc(F.name,M,R)??F.info,P?(F.state="failed",F.failureId=P):F.state==="unknown"&&(F.info?.buildRef||z?.ok===!0||z?.structuredContent?.success===!0)&&(F.state="done")),C?.steps.
includes(F)&&C.finished.add(F);C&&(T||C.finished.size===C.steps.length)&&l.delete(N)}w&&(u=w),o&&(h=w)}if(t)for(let[b,{steps:k,finished:v}]of l)for(let S of k.filter(A=>!v.has(A)))Object.assign(S,{state:"\
running",callId:b,turn:null});else x();return i}s(_r,"historyItems");async function Uc(e,t){let n=await ve(zh,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(Uc,"requestBuildSnapshots");function qc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(l=>e.resultCall&&e.resultCall.id===l.id&&e.resultCall.
timestamp===l.timestamp).map(l=>l.ref)).filter(l=>o.includes(l)).map(l=>({id:String(r.id),buildRef:l}))});return n.length===1?n[0]:null}s(qc,"snapshotFor");var pC=400;async function Ix(e){let t=(await pt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Ix,"thoughtsShown");async function fC(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===bs&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await Uc(t,e).catch(()=>!1);return new Set(
r.filter(i=>qc(i,o)))}s(fC,"confirmedBuilds");function Dx(e,t,n,r){return[r.some(o=>o.held)?Ix(n).then(o=>({shown:o,confirmed:new Set})):null,fC(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Dx,"historyAnswers");function Ox(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Se.listen(c=>c[e]?.busy&&r()),i=setTimeout(r,pC);Promise.all(t).then(r)})}s(Ox,"answersSo\
on");function Gx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:xf(r,t)}s(
Gx,"answered");async function Lx(e,t){if(!Se.get()[e]?.items.some(r=>r.held))return;let n=await Ix(t);n!==null&&De(e,r=>({...r,items:xf(r.items,n)}))}s(Lx,"settleThoughts");var xi=s(e=>e.items[e.items.length-1],"lastItem");function jc(e){let t=xi(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(jc,"closeThought");function bt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:jc(e)}s(bt,"sealText");function mC(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...jc(
e),reply:{text:t,at:n}}}s(mC,"holdWords");function hC(e,t,n){let r=xi(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=bt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(hC,"appendThought");function yf(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let c=[...e.items];return c[o]={...i,tools:i.tools.map(l=>r(l)?n(l):l)},
{...e,items:c}}}return e}s(yf,"updateTool");function Ir(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Ir,"touched");function gC(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Co&&r.state==="running"))return!0}return!1}s(gC,"waitsOnHelpers");function bi(e,t){
return e.activity===t?e:{...e,activity:t}}s(bi,"withActivity");function yi(e,t,n=Date.now()){let r=bt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(yi,"endTurn");function Wc(e){let t=Array.isArray(e)?e:[];return{lost:t.filter(r=>r?.status==="unknown"&&typeof r.admission_id=="string").map(r=>({id:r.
admission_id})),admissions:t.map(r=>r?.input_id).filter(Boolean)}}s(Wc,"pendingState");function vf(e,t,n){if(!Array.isArray(t))return e;let{lost:r,admissions:o}=Wc(t);if(!r.length&&!e.lost?.length&&!o.
length&&!e.admissions?.length)return e;let i={...e,lost:r,admissions:o};return i.lost.length&&i.busy&&n===!1?{...bt(i),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:i}s(vf,"withPending");function Fx(e,t){
return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Kc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}s(Fx,"queuedT\
urns");var wf=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function zx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,
seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||
!e.busy&&xi(e)?.kind==="end"&&!e.reply))return e;if(Nc.includes(t.type)){let l=dx(e.helpers,t,o);return l===e.helpers?e:gC(e)?Ir({...e,helpers:l},o):{...e,helpers:l}}let i=t.type==="message.interim"||
t.type==="reasoning.available",c=t.type==="session.info"&&n.running===!1;switch(e.activity==="compacting"&&(i||c)&&(e=Ir(bi(e,"thinking"),o)),t.type){case"message.start":{let l=!e.busy||xi(e)?.kind===
"end",[d,...u]=l?e.queued??[]:[];if(n.display_kind===cf){let p=Rc(n);e={...bt(e),items:[...bt(e).items,{kind:"user",text:p.title,at:o,notice:p}],queued:d?.helperNotice?u:e.queued}}else if(d){let p=d.helperNotice?
{kind:"user",text:d.text,at:o}:{...d,at:o};e={...bt(e),items:[...bt(e).items,p],queued:u}}return{...bt(e),busy:!0,starts:(e.starts??0)+1,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",
turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return bt(e);let l=String(n.text);if(typeof n.offset=="number"){let d=`${n.turn_id??""}:${n.
segment??0}`,u=e.segments?.[d]??0;if(n.offset+l.length<=u)return e;l=n.offset<u?l.slice(u-n.offset):l,e={...e,segments:{...e.segments,[d]:n.offset+n.text.length}}}return l?Ir(bi({...mC(e,l,o),turnText:(e.
turnText??0)+l.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let l=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Ir(bi(l?hC(e,l,o):e,"thinking"),o):
e}case"reasoning.available":return e.busy&&n.text?Ir({...e,items:Tx(e,String(n.text),o)},o):e;case"status.update":{let{kind:l}=n;return e.busy?l==="compacting"||l==="compressing"?Ir(bi(e,"compacting"),
o):e.activity==="compacting"&&(l==="compacted"||l==="ready")?Ir(bi(e,"thinking"),o):e:e}case"message.interim":return n.already_streamed||!n.text?bt(e):{...bt(e),items:[...bt(e).items,{kind:"assistant",
open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Ir(bi(bt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&yf(e,n.tool_id,m=>m)!==e)return e;
let l=bt(e),d=qn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(m=>({id:m.id,callId:n.tool_id,turn:e.turn??null,name:m.name,args:ys(m.args),report:gi(m.name,m.args),preview:n.preview??n.context??null,
state:"running",startedAt:o})),u=xi(l),p=u?.kind==="tools"?[...l.items.slice(0,-1),{...u,tools:[...u.tools,...d]}]:[...l.items,{kind:"tools",tools:d}];return{...l,items:p,activity:"tool",lastEventAt:o}}case"\
tool.progress":{let l={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Ir(yf(e,n.tool_id,d=>({...d,progress:l})),o)}case"tool.complete":{let l=qn(n.tool_id||`t${o}`,String(
n.name??""),n.args),d=Gc(n)?Symbol():null,u=s(h=>({...h,args:h.args??ys(n.args),report:h.report??gi(h.name,l[0]?.args),state:d?"failed":"done",failureId:d,summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:h.startedAt?(o-h.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Lc(h.name,n.result,(h.gatewayId??h.id)===n.tool_id||!n.tool_id&&l.length===
1),progress:null}),"done"),p=yf(e,n.tool_id,u);return{...p!==e?p:{...bt(e),items:[...bt(e).items,{kind:"tools",tools:l.map(h=>u({id:h.id,name:h.name,args:ys(h.args),report:gi(h.name,h.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&xi(e)?.kind==="end"&&!e.reply)return e;let l=bt(e),d=typeof n.text=="string"?n.text:"";d&&!n.response_reused&&!(e.turnText>
0)&&(l={...l,items:[...l.items,{kind:"assistant",open:!1,text:d,at:o}]});let u=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return u&&(l={...l,items:[...l.items,{kind:"error",
text:String(u)}]}),yi(l,n.status==="interrupted"?"interrupted":u?"error":"complete",o)}case"approval.request":case"clarify.request":{let l=n.request_id??n.prompt_id??null;return l&&e.items.some(d=>d.requestId===
l)?e:{...bt(e),waiting:!0,lastEventAt:o,items:[...bt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:l}]}}case"approval.settled":case"clarify.settled":{let l=n.request_id??
n.prompt_id??null,d=e.items.map(u=>l&&u.requestId===l&&!u.answered?{...u,answered:"answered"}:u);return{...e,items:d,waiting:d.some(u=>u.requestId&&!u.answered)}}case"session.info":return vf(Mr(e,n),n.
pending,n.running);case"error":{let l={...bt(e),items:[...bt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?yi(l,"error",o):{...l,busy:!1,waiting:!1}}default:return e}}
s(zx,"reduceChat");var Dr=null;function Ux(){Dr??=new Map}s(Ux,"startPromptChecks");function qx(){for(let e of Dr.values())clearTimeout(e);Dr=null}s(qx,"stopPromptChecks");function bC(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(bC,"toolRunning");function xC(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),o=t.filter(l=>!r.
has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}})),i=o.length?bt(e):e,c=i.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"\
answered elsewhere"}:l);return o.length||c.some((l,d)=>l!==e.items[d])?{...i,items:[...c,...o],waiting:o.length>0||c.some(l=>l.requestId&&!l.answered)}:e}s(xC,"mergeOpenRequests");async function yC(e,t){
if(Dr!==t)return;t.delete(e);let n=Se.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await pt("session.resume",{session_id:e,omit_messages:!0});if(Dr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));De(e,i=>{if(!i.busy||i.openId!==n.openId||i.starts!==n.starts||i.turnStartedAt!==n.turnStartedAt)
return i;let c=r?.pending??r?.info?.pending_submissions,l=vf(i,c,r?.running),d=xC(l.unreachable?{...l,unreachable:0}:l,o);return r?.running===!1&&!o.length&&d.busy?yi(d,"complete"):d}),Dr===t&&!Se.get()[e]?.
busy&&Se.get()[e]?.heldPick&&Tr(e)}catch{if(Dr!==t)return;De(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Dr===t&&Se.get()[e]?.busy&&vi(e,bC(Se.get()[e])?2500:4e3)}}s(yC,"checkOpenRequests");function vi(e,t=1200){
let n=Dr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{yC(e,n)},t))}s(vi,"schedulePromptCheck");var Ga={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function Hc(e,t){let n=Se.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=fe(),o=Rt(),i=s(()=>fe()===r&&Rt()===o,"sameRoute"),c=!1,l=Symbol(),d=s(()=>Se.get()[e]?.openId===l,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),De(e,p=>({...p,game:t,openId:l,opening:!0,failure:null}));try{if(await pf(),!u()||(await sf(),
!u()))return;c=!0;let p=await pt("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let m=p?.session_id;m&&wn.set(m,e);let h=typeof p?.running=="boolean"?p.running:!!Se.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,x=Date.now(),y=_r(p?.messages,h,p?.display_messages),b=!h&&!n?.items?.length;if(De(e,v=>({...Mr(v,p?.info),runtime:m,opening:b,unsettled:b,items:v.failedTurn?
[...y,...v.failedTurn]:y,reply:null,queued:Fx(g,x),...Wc(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?v.activity??"thinking":null,turnStartedAt:h?v.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;m&&h&&vi(e),Bx(e);let k=Dx(e,t,m,y);for(let v of k)v.then(S=>{d()&&De(e,A=>({...A,items:Gx(A.items,S)}))});if(b){if(await Ox(e,k),!d())return;De(e,v=>({...v,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:m}=Ke(p),h=c&&i()&&(p?.code===4007||/^session not found$/i.test(m.trim()));De(e,g=>({...g,opening:!1,unsettled:!1,failure:m,missing:h}))}}s(Hc,"ope\
nBuildChat");async function La(e){if(!Se.get()[e]?.opening){for(let[t,n]of wn)n===e&&wn.delete(t);De(e,t=>({...Dc(t),outbox:t.outbox,delivering:t.delivering})),await Hc(e)}}s(La,"reopenBuildChat");async function kf(e,t,n){
await pf();let r=await ax(n);if(At())throw new Error(vn);let o=Cx(t,r),i=await pt("session.create",{hidden:!0,source:"gui",...o},6e4),c=i?.stored_session_id??i?.session_id,l=i?.session_id,d=i?.info;if(!c||
!l)throw new Error("Hermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.
model!==o.model||d?.provider!==o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return wn.set(l,c),De(c,u=>({...Mr(
u,d),runtime:l,title:e,items:[]})),c}s(kf,"createBuildChat");async function Or(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:c=!1,queuedReply:l=null,onAccepted:d}={}){if(At())return L.notify(
{kind:"warning",message:vn}),!1;if(!Se.get()[e]?.runtime&&(await Hc(e),At()))return L.notify({kind:"warning",message:vn}),!1;let u=Se.get()[e],p=u?.runtime&&!u.busy&&u.heldPick?await Kx(e):{ok:!0},m=Se.
get()[e];if(i&&(m?.assetChange!==i||!Tc(m)))return!1;let h=Date.now(),g=!!m?.runtime,x=!!m?.lost?.length,y=!!m?.busy||x,b={kind:"user",text:n,at:h,submission:l?.submission??Ic(),followup:!!m?.busy,...i?
{assetChange:i}:{},...m?.info?.model?{model:m.info.model,effort:m.info.effort??""}:{},...r.length?{attachments:r}:{}};De(e,v=>({...v,busy:g&&!x,activity:g&&!x?"thinking":v.activity,turnStartedAt:g&&!x?
v.busy&&v.turnStartedAt?v.turnStartedAt:h:v.turnStartedAt,lastEventAt:h,failedTurn:null,items:[...jc(v).items,b]})),d?.();function k(v){if(l)return vx(e,l,m,v);let S={kind:"error",text:v};c||(S.resend=
{text:t,shown:n,attachments:r}),De(e,A=>{let w=yi({...A,items:[...A.items,S]},"error");return{...w,failedTurn:[{...b,followup:!1},S,w.items.at(-1)]}})}if(s(k,"failed"),!m?.runtime)return k("This conve\
rsation could not be opened, so the message was not sent."),!o;if(!p.ok)return k("The model change did not go through, so the message was not sent."),!o;vi(e);try{let v=Cc(t,r),S=await pt("prompt.subm\
it",{session_id:m.runtime,submission_id:b.submission,text:v});y&&(S?.status==="queued"||S?.status==="streaming")&&De(e,A=>{let w=A.items.findIndex(M=>M.submission===b.submission);if(w===-1)return A;let N={
...A.items[w],followup:!1},B=A.items.filter(M=>M.submission!==b.submission);if(S.status==="queued")return{...A,items:B,queued:[...A.queued??[],N]};let C=B.findIndex((M,z)=>z>=w&&M.kind==="end"),E=C===
-1?w:C+1;return{...A,items:[...B.slice(0,E),N,...B.slice(E)]}})}catch(v){let{message:S}=Ke(v);return k(S),/not.?found|4007|unknown session/i.test(S)&&La(e),!o}return!0}s(Or,"sendBuildChat");async function $c(e){
let t=Se.get()[e];t?.runtime&&await pt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s($c,"stopBuildChat");async function jx(e){let t=Se.get()[e];if(!(!t?.runtime||t.resuming)){if(At()){L.
notify({kind:"warning",message:vn});return}De(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await pt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[],{lost:i,admissions:c}=Wc(o);De(e,u=>({...u,admissions:c}));for(let u of i){if(At()){De(e,p=>({...p,resuming:!1})),L.notify({kind:"warning",message:vn});return}await pt(
"prompt.resolve_unknown",{session_id:r,admission_id:u.id})}let l=Array.isArray(o)&&o.some(u=>u?.status==="queued"),d=mi(Se.get()[e]);De(e,u=>({...u,lost:[],resuming:!1})),!l&&!d.length&&await Or(e,"Yo\
ur last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){De(e,r=>({...r,resuming:!1,lostFailure:Ke(n).message}))}}}s(jx,"resumeBuildChat");async function Af(e,t,n){
let r=Se.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[c,l]of Object.entries(n??{}))await pt("clarify.lock",{request_id:t.requestId,question_id:c,
answer:l??""})}catch(c){if(!Ke(c).notLoaded)throw c;if((await pt("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=pt("approval.respond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let c=o.prompt_id??o.request_id,l=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=pt("clarify.respond",{session_id:r.runtime,answer:l,...c?{request_id:c}:{}})}try{await i;let c=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),l=typeof n=="string"?[Ga[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));De(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:c,answers:l}:u)}))}catch(c){L.notify({kind:"error",message:`Could not answer Hermes: ${Ke(c).message}`})}}s(Af,"answerBuildPrompt");function ir(e){let t=ut();t&&typeof L.openSession=="functio\
n"&&L.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>L.notify({kind:"error",message:`Could not open the chat: ${Ke(n).message}`}))}s(ir,"openInFullChat");var Sf=s(e=>Tc(e)&&!e.assetChange,"canSendAssetChange");async function Wx(e,t,n,r){if(!Sf(Se.get()[e]))return!1;let o={path:r[0].path,text:n};De(e,p=>({...p,assetChange:o}));let i=!1,c=!1,l=null,d=s(()=>{
let p=Se.get()[e];i||=p.items.at(-1)?.assetChange===o,c||=i&&!p.busy&&!p.opening,!(l===null||l&&!c)&&(u(),l&&ls(o.path),De(e,m=>({...m,assetChange:null,...l?{lastAssetChange:o}:{}})))},"finish"),u=Se.
listen(d);try{return l=await Or(e,t,n,r,{assetChange:o,mustLand:!0}),l}finally{l??=!1,d()}}s(Wx,"sendAssetChange");async function Hx(e,t,n,r,o,i){let c=n[0].toUpperCase()+n.slice(1),l;try{l=await ve(Fh,{game:e,...t},6e4)}catch(d){return i(),L.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ke(d).
message}`}),!0}if(l?.code==="PARTIAL"||l?.problems?.length){i();let d=l.problems?.[0],u=l.backup?` (snapshot ${l.backup})`:"";return L.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!l||l.code==="ERROR")return i(),L.notify({kind:"error",message:`Could not confirm restore of ${n}: ${l?.error??"No restore result was returned."}`}),
!0;if(!l.ok)return L.notify({kind:"error",message:`Could not restore ${n}: ${l.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return L.notify(
{kind:"error",message:`${c} was restored, but the rebuild request failed: ${Ke(d).message}`}),!0}return L.notify({kind:"error",message:`${c} was restored. The rebuild request could not be confirmed.`}),
!0}s(Hx,"restoreProjectBuild");function $x({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(l=>l.state==="built")??null,i="quiet",c;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Qs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",c=`Build #${r.n} didn’t finish`):r?.state==="unknown"?c=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",c=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",c=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",c="Built · up to date"):n.state==="failed"?
(i="bad",c="The last build failed"):c="No builds yet":c="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),c]}))}s($x,"BuildPill");var vC=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Yx({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[c,l]=K(!1),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),x=O(null);Rr(c,
x,()=>l(!1),{event:"mousedown",capture:!1}),I(()=>{if(!c){m(null);return}let A=!0;return u(null),Uc(n.id,r).then(w=>A&&u(w)).catch(()=>A&&u(!1)),()=>{A=!1}},[c,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(A=>({build:A,snapshot:qc(A,d),key:A.key})),k=b.find(({build:A,snapshot:w})=>A.state==="built"||A.state==="unknown"&&w)?.build??null,v=new Set(b.map(A=>A.snapshot?.id)),S=[];for(let A of Array.
isArray(d)?d:[]){let w=String(A.id),N=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,B=A.reason==="before-restore"||Number.isFinite(A.backup?.at),C=Number.isFinite(A.backup?.at)?A.backup.at:
A.at,E=new Date(C);(B||N&&!v.has(w))&&Number.isFinite(C)&&Number.isFinite(E.getTime())&&S.push({key:`snapshot:${w}`,snapshot:{id:w},at:C,savedAt:vC.format(E),backup:B})}return b.push(...S.sort((A,w)=>w.
at-A.at)),f("div",{className:"cs-b-swwrap",ref:x,children:[f(j,{"aria-expanded":c,"aria-haspopup":"menu",onClick:s(()=>l(!c),"onClick"),size:"sm",variant:c?"secondary":"ghost",children:[a(D,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),c?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:A,snapshot:w,key:N,savedAt:B,backup:C})=>{let E=A===
y,M=A===k,z=!A||A.state!=="failed"&&!(M&&E&&n.state!=="changed"),P=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,R=A?.title??(C?"Before-restore backup":"Saved snapshot"),T=A?`build #${A.n}`:
`${R.toLowerCase()} from ${B}`,U=A?[A.endAt?Vs(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!w?"outcome unknown":M?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${B} · ${w.id}`:B;return f("div",{className:E?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`cs-b-bn${A.state===
"failed"?" bad":E?"":" old"}`,children:`#${A.n}`}):a(D,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:R}),a("small",{children:U})]}),p?.key===N?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!P||!z,onClick:s(async()=>{g(!0);try{await i(w,T,A?.title)&&l(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
A?a(j,{onClick:s(()=>{l(!1),o(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,z?a(zt,{label:t?`Wait until ${Ie} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!w,onClick:s(()=>m({key:N,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Yx,"BuildsMenu");function Bt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Bt,"watchSize");function Vx({game:e}){let[t,n]=Ar(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}s(Vx,"SwitcherThumb");function Qx(e,t,n,r){let o=s((i,c)=>i?.waiting?"Needs your answer":i?.busy?`${Ie} is working…`:i?.unread?"New reply":c,"s\
ub");return[...t.map(i=>{let c=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(c,"Setting up…"),state:c,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let c=i.buildSession?n[i.buildSession]??null:null,l=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(c,(Js[i.state]??Js.
unbuilt)[1]):"New editing chat",state:c,game:i,stored:l?i.buildSession:null}})]}s(Qx,"switcherEntries");var Ef=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ie} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),wC=s(e=>(Js[e.state]??Js.unbuilt)[1],"libraryWhen");function Jx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:c,onDiscard:l,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=K(!1),[h,g]=K("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[x,y]=K(""),[b,k]=K(null),v=O(null),S=O(null),A=e.filter(G=>G.key!==n),w=A.filter(G=>G.state?.waiting).length,N=A.filter(G=>G.state?.busy&&!G.
state?.waiting).length,B=A.some(G=>G.state?.unread),C=x.trim().toLowerCase(),E=C?t.filter(G=>G.title.toLowerCase().includes(C)):t,M=s(()=>{m(!1),g("menu"),y(""),k(null)},"close");I(()=>{if(!p)return;let G=s(
()=>[...v.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=s(Q=>{v.current&&!v.current.contains(Q.target)?M():b&&!Q.target.closest?.(".cs-b-ctx")&&
k(null)},"away"),Y=s(Q=>{if(Q.key==="Escape")Q.preventDefault(),b?k(null):h==="library"?(g("menu"),y("")):(M(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let re=G(),oe=re.indexOf(document.activeElement);Q.preventDefault(),re[(oe+(Q.key==="ArrowDown"?1:-1)+re.length)%re.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",Y)}},[p,h,!!b]),I(()=>{if(p)if(b)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let G=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(G.find(ae=>ae.
getAttribute("aria-current")==="true")??G[0])?.focus?.()}},[p,h,b?.key]);let z=s(G=>{M(),o(G)},"pick"),P=s((G,ae,Y)=>{if(!G.stored)return;let Q=S.current?.getBoundingClientRect?.();k({key:G.key,x:Q?ae-
Q.left:16,y:Q?Y-Q.top:16})},"openMenuAt"),R=b?e.find(G=>G.key===b.key):null,T=R?f("div",{"aria-label":`${R.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[
f("button",{onClick:s(()=>{M(),i(R.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!R.
state?.busy,onClick:s(()=>{M(),R.pending?l(R.pending):c(R.game)},"onClick"),role:"menuitem",title:R.state?.busy?`Wait for ${Ie} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),
R.pending?"Discard":"Stop editing"]})]}):null,F=e.filter(G=>G.game).map(G=>G.title),_=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>z("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((G,ae)=>f("button",{"aria-current":n===G.key?"true":void 0,className:`cs-b-game${G.
state?.waiting?" wait":""}`,onClick:s(()=>z(G.key),"onClick"),onContextMenu:s(Y=>{G.stored&&(Y.preventDefault(),P(G,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(G.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let Q=Y.currentTarget.getBoundingClientRect();P(G,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Vx,{game:G.game}),
f("span",{className:"nm",children:[a("b",{children:G.title}),a("small",{children:G.sub})]}),Ef(G.state),ae<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},G.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],W=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(G=>y(G.target.value),"onChange"),onKeyDown:s(G=>{G.key==="Enter"&&E[0]&&(G.preventDefault(),z(E[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:E.map(G=>f("button",{className:"cs-b-game",onClick:s(()=>z(G.id),"onClick"),role:"menuitem",type:"button",children:[a(Vx,{game:G}),f("span",{className:"nm",children:[a("b",{children:G.
title}),a("small",{children:wC(G)})]}),a("span",{className:"go",children:"Start editing"})]},G.id))},"shelf"),E.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),_?a("p",{className:"cs-b-sw-foot",children:_},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?M():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:A.filter(G=>G.state?.waiting).map(G=>G.title).join(", "),type:"button",children:`${w} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):B?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:S,role:"menu",children:[...h==="library"?W:q,T]}):null]})}s(Jx,"BuildSwitcher");var Cf=126,Zx=560;function kC(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(kC,"shelfOrder");function AC(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(AC,"labelNote");function SC(e,t,n){let r=Math.max(1,Math.floor((e+26)/Cf));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(SC,"shelfFit");function Xx({entries:e,others:t,onSelect:n,onAll:r}){let o=O(
null),[i,c]=K({width:5*Cf,height:Zx});I(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>c({width:Math.min(p.clientWidth-48,8*Cf),height:p.clientHeight}),
"measure");return m(),Bt(m,p)},[]);let l=kC(e);if(!l.length||i.height<Zx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=l.slice(0,SC(i.width,l.length,t.length>0)),u=l.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Sr,{game:p.game,label:`${p.title}, ${p.sub}`,note:AC(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Ef(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(l.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Xx,"CartShelf");var Nf=It(new Set),Rn=s(e=>Ze(Nf).has(e),"useFlag");function Kf({game:e}){let t=xn(e,!0),n=es();return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?`url("${n.cart}")`:void 0},children:n?a(Wt,{disabled:!0,image:t,title:e.displayTitle||e.title}):a(
D,{name:"game",size:36})})}s(Kf,"ShareCartridge");function EC({github:e}){return f("div",{className:"cs-share-target",children:[f("svg",{viewBox:"0 0 50 36",shapeRendering:"crispEdges",children:[a("pa\
th",{fill:"var(--share-fill)",stroke:"currentColor",strokeWidth:"1.5",d:e?"M6 32V30H3V27H1V17H3V14H6V12H11V8H14V5H17V3H21V1H30V3H34V5H37V8H39V13H44V15H47V18H49V27H47V30H44V32Z":"M2 32V4H20V6H23V9H48V3\
2Z"}),a("path",{fill:"currentColor",opacity:".35",d:"M7 26H43V29H7Z"})]}),a(D,{name:e?"github":"desktop-download",size:36})]})}s(EC,"Destination");function CC({step:e}){return f("div",{className:"cs-s\
hare-route",children:[e==="creating"&&a("svg",{className:"cs-share-gear",viewBox:"0 0 16 16",fill:"currentColor",children:a("path",{fillRule:"evenodd",d:"M6 0H10V2H12V1H14V3H15V5H14V6H16V10H14V11H15V1\
3H14V15H12V14H10V16H6V14H4V15H2V13H1V11H2V10H0V6H2V5H1V3H2V1H4V2H6ZM6 5V6H5V10H6V11H10V5Z"})}),["publishing","saving"].includes(e)&&["accent","yellow","green"].map(t=>f("svg",{className:"cs-share-file",
viewBox:"0 0 14 16",shapeRendering:"crispEdges",children:[a("path",{d:"M1 1H9L13 5V15H1Z",fill:`var(--ui-${t})`}),a("path",{d:"M8 1V6H13V5H9V1ZM3 8H11V9H3ZM3 11H9V12H3Z",fill:"var(--ui-bg-editor)"})]},
t))]})}s(CC,"Route");var NC={checking:["Check files","Checking files…","Files checked"],creating:["Create repository","Creating repository…","Repository created"],publishing:["Publish game","Publi\
shing…","Published"],saving:["Save files","Saving…","Exported"],submitting:["Submit listing","Submitting…"]};function KC({github:e,progress:t,step:n}){let r=["checking"];(n==="creating"||t?.create)&&
r.push("creating"),r.push(e?"publishing":"saving"),(n==="submitting"||t?.submit&&n!=="done")&&r.push("submitting");let o=n==="done"?r.length:Math.max(0,r.indexOf(n));return a("ol",{className:"cs-share\
-stages","aria-live":"polite","aria-atomic":"true",children:r.map((i,c)=>{let l=c<o?"complete":c===o?"current":"next",[d,u,p]=NC[i],m=n==="starting"?"Starting…":n===i?u:"Connecting…";return f("li",
{"data-phase":l,"aria-current":c===o?"step":void 0,children:[a("span",{"aria-hidden":"true",children:c<o?a(D,{name:"check",size:16}):c>o?c+1:null}),c<o?p:c===o?m:d]},i)})})}s(KC,"Stages");function ey({
game:e,github:t,job:n,progress:r,error:o,cancel:i,children:c}){let l=n?.result?"done":n?.step,d=n?.result?.format||r?.format,u=t?"GitHub":d==="zip"?"ZIP":d==="folder"?"Folder":"Export";return f("div",
{className:"cs-share-transfer","data-step":l,children:[f("div",{className:"cs-share-scene",children:[f("div",{className:"cs-share-flight","aria-hidden":"true",children:[a(Kf,{game:e}),a(CC,{step:l}),a(
EC,{github:t})]}),f("h3",{children:[e.displayTitle||e.title," ",a("span",{children:"→"})," ",u]})]}),a(KC,{github:t,progress:r,step:l}),l!=="done"&&o&&a("div",{role:"alert",children:o}),["starting",
"checking"].includes(l)&&a("div",{className:"cs-share-actions",children:a(j,{variant:"outline",onClick:()=>{i()},children:"Cancel"})}),c]})}s(ey,"ShareTransfer");var Yc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function ty(e,t,n){try{let r=await ve(Ho,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:tt(r,"reach Discover")}}}s(ty,"discover");function RC(e,t,n,r){let[o,i]=K(null),[c,l]=K(0);I(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,c,r]);function d(){
i(null),l(u=>u+1)}return s(d,"retry"),pe(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(RC,"useGallery");function ny(e,t,n,r,o,i){let c=Rn("discover_hosting"),[l,d]=K(!1),u=t?.github?.login,
p=t?.published?.commit,m=o&&l&&!!u,h=t?.card||e.card,g=m&&t.hasGallery,{gallery:x,loading:y,retry:b}=RC(e.id,u,g?p:null,n.verify),k=x?.listing||(n.commit&&n.commit!==p?null:n.listing),[v,S]=K(!1),[A,w]=K(
{}),[N,B]=K(null),C=e.rom?.sha256,E=N?.build===C?N?.answer:null,[M,z]=K(0),P=O(null);pe(()=>{u&&(P.current?.account!==u||P.current.commit!==p)&&(w({}),S(!1),P.current={account:u,commit:p})},[u,p]),pe(
()=>{o||(l&&r(),d(!1),w({}),B(null),S(!1))},[o]),I(()=>{if(!m)return;let G=!0;return ty("discoverCheck",e.id).then(ae=>{G&&B({build:C,answer:ae})}),()=>{G=!1}},[m,M,e.id,C]);function R(G){r(),w(ae=>({
...ae,...G}))}s(R,"edit"),pe(()=>{o&&!c&&(A.mirror||i?.mirror)&&R({mirror:!1})},[o,c,A.mirror,i?.mirror]);function T(G){d(G),B(null),R({rights:!1,mirror:!1})}s(T,"toggle");function U(){r(),B(null),z(G=>G+
1)}s(U,"recheck");let F=[...new Set([...x?.screenshots||[],...E?.screenshots||[]])],_=p?x?.screenshots||[]:F.slice(0,1),q={title:A.title??(k?.title||h?.title||e.displayTitle||e.title||E?.title||""),description:A.
description??(k?.description||h?.description||E?.description||h?.tagline||""),genre:A.genre??(k?.genre||h?.genres?.find(G=>Yc.includes(G))||"Other"),screenshots:A.screenshots??_,rights:A.rights||!1,...c&&
A.mirror===!0?{mirror:!0}:{}},W=!y&&!v&&E?.ok&&!E.checks.some(G=>G.status==="failed")&&q.title.trim()&&q.title.length<=64&&q.description.trim()&&q.description.length<=500&&Yc.includes(q.genre)&&q.screenshots.
length&&q.screenshots.length<=3&&q.rights;return{enabled:m,hosting:c,toggle:T,reading:v,setReading:S,edit:R,captured:F,local:E,recheck:U,listing:q,ready:W,loading:y,galleryError:!A.screenshots&&x?.error,
retry:b}}s(ny,"useListing");function Vc(e,t,n,r){let[o,i]=K(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),c=!!r,l=O(0),d=O(null),u=O(null);pe(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,c]);let p=Oe(async(x,y)=>{let b=u.current,k=++b.started,v=b.renamed,S=await ty(x,e,y);return b!==u.current||(S.code==="REPO_RENAMED"&&k>b.
verified&&(b.renamed=k,d.current=null,i(A=>({error:S.error,busy:A.busy}))),(S.ok||S.code==="REPO_RENAMED")&&(b.verified=Math.max(b.verified,k)),k<b.renamed||!S.ok&&b.renamed!==v)?null:S},[e]);function m(){
if(d.current)return d.current;let x=h("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.current=x,x}s(m,"checkStatus");async function h(x,y,b=!1){let k=++l.current;b||i(S=>x===
"discoverSubmit"?{busy:x,listing:y.commit===n?S.listing:null}:{...S,busy:x,error:null,backoff:0});let v=await p(x,{account:t,...y});if(k===l.current){if(!v||v.code==="REPO_RENAMED"){b||i(S=>({...S,busy:null}));
return}if(b&&(v.error||v.status===o.status&&v.number===o.number)){i(S=>({...v.error?S:{...v,listing:v.listing||S.listing},backoff:Math.min(3,(S.backoff||0)+1)}));return}i(S=>v.error?{...S,busy:null,error:v.
error,failed:x}:{...v,listing:v.listing||S.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return I(()=>(c||(i({}),t&&n&&g()),()=>{l.current+=1,d.current=null}),[e,t,n,c]),{...o,refresh:g,
checkStatus:m,verify:p,submit:s(x=>h("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(Vc,"useSubmission");var BC={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Rf({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Rf,"Rights");function Qc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:c}){let[l,d]=K(null),[u,p]=K(!1),{status:m,error:h,busy:g,number:x,feedback:y,url:b,listing:k,failed:v}=t,S=["checking","inReview","publishing","awaitingApproval"].includes(m),A=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),w=A&&l===x;ec(S&&!g&&!w&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let B=v===
"discoverSubmit",C=!r&&m==="changesRequested",E=!r&&(k||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),M=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",z={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function P(R){p(!1),d(R)}return s(P,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!k)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",z[g]||BC[m]||(B?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?f(Ht,{ctx:e,href:b,children:["#",x]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{P(null),t.refresh()},children:[
a(D,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&w?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>P(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{P(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&E&&l==="submit"?f(_e,{children:[f("strong",{children:[k?.title&&k.title+" · ","v",n]}),a(Rf,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>P(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{P(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(C||B||E||A)?f("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:c,children:"Edit listing"}):B?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):E?f("button",{type:"button",onClick:()=>P(
"submit"),children:[M," v",n]}):null,A?a("button",{type:"button",onClick:()=>P(x),children:"Withdraw"}):null]}):null]})}s(Qc,"DiscoverStatus");function PC({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Vc(t,n.account,n.commit,n.submission);return Rn("discover")?a(Qc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(PC,"SubmissionResult");function ry({ctx:e,result:t,close:n,game:r,onEdit:o,transfer:i}){let c=t.settled||t;return f("div",{className:"cs-share-result",children:[!i&&a("h3",{children:c.result===
"dropped"?"Upload interrupted":c.url?"Published":"Exported"}),f("code",{children:[c.path||c.repo," · v",c.version]}),t.submission?a(PC,{ctx:e,game:r,result:t,record:c,onEdit:o}):null,f("div",{className:"\
cs-share-actions",children:[c.url?a(Ht,{ctx:e,href:c.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{yn(e,c.path,"Export path copied.")},children:"Show in folder"}),c.url?a(j,{variant:"\
outline",onClick:()=>{e.os.writeClipboard(c.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(ry,"ShareResult");var Pf="gameJobs",Fa=be(null),Zc=new Set,No=be({}),Jc=new Map,Bf=0,vs=be(0),MC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},Bo=s(e=>MC[e?.kind]??"Working…","jobLabel"),ot=s(e=>e?.state==="running","running");function oy(e){for(let[n,r]of Object.entries(e.storage.get(Pf,{})??{})){let o=No.get()[n];if(o&&!ot(o))continue;
let i=sy(r?.method,r?.params??{});i&&dp(i,n)&&iy(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Xc(e,n.
payload)}),t("plugin.hermretro.updates",()=>vs.set(vs.get()+1)))}s(oy,"watchJobs");function Xc(e,t){let n=No.get()[t.id];n&&!ot(n)||(No.set({...No.get(),[t.id]:t}),!ot(t)&&n?.state!==t.state&&(vs.set(
vs.get()+1),Tf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),TC(t),_C(e,t)))}s(Xc,"record");function TC(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";mr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&mr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(TC,"removed");function _C(e,t){Ko(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&L.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&L.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&Ro(e,t.id))}s(_C,"settle");function Ko(e){return Fa.get()===null&&Fa.set(e.storage.get(Pf,{})??{}),Fa.get()}s(Ko,"started");function Mf(e,t){e.storage.set(Pf,t),Fa.set(
t)}s(Mf,"keep");function Ro(e,t){let{[t]:n,...r}=Ko(e);Tf(t,!1),Mf(e,r)}s(Ro,"forget");function Bn(e){return Ko(e),ce(Fa)}s(Bn,"useStarted");function sy(e,t){if(e===Yi)return t.updateId;if(e===Ls)return t.
id;if(e===Ut)return t.holder}s(sy,"swapTarget");function iy(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(Bf||r||Zc.has(n))){r=!0;try{let i=await ve(Nu,{ids:[n]});if(!Jc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let c=i.jobs.find(l=>l.id===n);c?Xc(e,c):ay(e,n)}catch{}finally{r=!1}}},2e3);Jc.set(n,{id:t,stop:o})}s(iy,"followSwap");function Tf(e,t){let n=Jc.get(e);n&&(Jc.delete(e),n.stop(),ha(n.id,
e,t))}s(Tf,"endSwap");function ay(e,t){Tf(t,!0),Ro(e,t)}s(ay,"lostSwap");async function Xt(e,t,n,r){let o=fr(),i=sy(t,n);if(i){let l=fe(),d=await up(i,o);if(d)return{error:d};if(l!==fe())return ha(i,o,
!1),{error:"The connection changed. Try again."};iy(e,i,o)}Mf(e,{...Ko(e),[o]:{method:t,params:n,...r&&{progress:r}}}),Zc.add(o);let c;try{c=await ve(t,{...n,requestId:o})}catch(l){return l instanceof
Zn||Ke(l).notLoaded?(Ro(e,o),{error:tt(l,"install games")}):{requestId:o}}finally{IC(e,o)}return c?.ok===!0&&c.job?(Xc(e,c.job),{job:c.job}):(Ro(e,o),{error:c?.error||"The change could not start."})}s(
Xt,"startJob");function IC(e,t){Zc.delete(t);let n=Ko(e)[t];n&&Mf(e,{...Ko(e),[t]:{...n,sentAt:Date.now()}})}s(IC,"sent");function DC(e,t,n){return!Zc.has(t)&&(Ko(e)[t]?.sentAt??0)<n}s(DC,"couldSee");
function Gr(e,t,n){let r=ze(),o=ce(No),i=ce(vs),c=Bn(e),d=Object.keys(c??{}).some(p=>!o[p])||Object.values(o).some(ot)||(n??[]).some(p=>ot(p.job));I(()=>(Bf++,()=>{Bf--}),[]);let u=we({queryKey:[$,"ga\
meJobs",t],queryFn:s(async()=>{let p=Date.now();return{...await ve(Nu,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(u.
data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.jobs.map(x=>x.id)),m=u.data.askedAt??0,h=s(x=>!p.has(x)&&DC(e,x,m),"gone");for(let x of u.data.jobs)Xc(e,x);for(let x of Object.keys(
Ko(e)))h(x)&&ay(e,x);let g=Object.values(No.get()).filter(x=>ot(x)&&h(x.id));g.length&&(No.set(Object.fromEntries(Object.entries(No.get()).filter(([x])=>!g.some(y=>y.id===x)))),vs.set(vs.get()+1))},[u.
data]),I(()=>{i&&(r.invalidateQueries({queryKey:[$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Gr,"useJobs");function Po(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.
values(e).find(r=>r.game===t.id&&ot(r))??n}s(Po,"jobFor");var ed=s(e=>"data:image/png;base64,"+e,"png");async function OC(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let c=0;c<t.length;c+=8192)
r+=String.fromCharCode(...t.subarray(c,c+8192));let o=btoa(r),i=document.createElement("img");return i.src=ed(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(OC,"readScr\
eenshot");function GC({editor:e}){let t=O(null),[n,r]=K(""),{captured:o,listing:{screenshots:i},edit:c,reading:l}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(OC));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");c({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),c({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:l,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:l||i.length===3,onClick:()=>t.
current.click(),children:[a(D,{name:"add",size:13}),l?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:l||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:ed(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(GC,"Screenshots");function LC({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(c=>c.status==="failed").length,o=n.filter(c=>c.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:c,status:l,message:d},u)=>f("div",{"data-status":l,children:[a(D,{name:l==="passed"?"che\
ck":l==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:c}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(D,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(LC,"Checks");function ly({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:c}=e,l=O(null);return I(()=>{t&&(l.current?.scrollIntoView?.({block:"start"}),l.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:l,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Yc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(GC,{editor:e}),a(LC,{local:i,recheck:c}),a(Rf,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&f("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(ly,"DiscoverListing");function cy({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=O(null);return I(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),f("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:ed(n)}),f("div",{children:[a("h3",{children:e.
title}),f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,c)=>a("img",{alt:"Screenshot "+(c+1),src:ed(i)},c))})]})}s(cy,"DiscoverPreview");function za({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(_e,{children:[a("cod\
e",{children:o}),a(Al,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(_e,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ht,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(_e,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ht,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(za,"GithubSetup");function td({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=K(!1),c=O(null);if(!t||t.install||t.imported)return null;function l(u){c.current=u.currentTarget,i(!0)}s(l,"show");let d=f(_e,{children:[a(D,{name:"\
link-external",size:r?14:13}),"Share"]});return f(_e,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:l,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:l,
children:d}),o&&a(xt,{open:o,onOpenChange:i,children:a(UC,{opener:c,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(td,"ShareButton");function dy(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(dy,"size");function _f({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,c])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[c?a(D,{name:c,size:14}):null,i]},o))})}s(_f,"Choices");function Lr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Lr,"Row");function FC({game:e,report:t,github:n}){let r=t?.manifest,o=e.displayTitle||e.title,i=[t?.version&&"v"+t.version,r&&r.length+(r.length===1?" file":" files"),r&&
dy(r.reduce((c,l)=>c+l.size,0))];return f("div",{className:"cs-share-game",children:[a(Kf,{game:e}),f("div",{className:"cs-share-title",children:[a("h3",{children:o}),a("code",{children:i.filter(Boolean).
join(" · ")})]}),n?f("strong",{children:[a(D,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),"No GitHub access"]})]})}s(FC,"G\
ameSummary");function If(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}s(If,"setupProblem");function zC({files:e,changed:t,warnings:n}){let[r,o]=K(null),i=O(null),c=r==="files"&&t?new Set(
t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function l(d){o(u=>u===d?null:d)}return s(l,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-\
share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>l("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"\
button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>l("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?
e?.map(d=>a(Lr,{name:d.path,children:f("code",{children:[c?.has(d.path)?"Changed · ":"",dy(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},
u)):null]})}s(zC,"ReviewDetails");function UC({ctx:e,game:t,close:n,opener:r}){let o=Gr(e,"share",[t]),i=Bn(e),[c,l]=K(()=>Object.keys(i||{}).find(te=>i[te].params.id===t.id&&[Ho,Qn].includes(i[te].method))),
d=o[c],[u,p]=K(()=>i?.[c]?.progress),[m,h]=K(()=>i?.[c]?.params.kind||(i?.[c]?.method===Qn?"publish":"export")),g=m==="publish",[x,y]=K(()=>["ready","unchecked"].includes(t.state)),[b,k]=K(()=>({mode:t.
source===!1?"game":"source",format:x?"zip":"folder"})),[v,S]=K(null),[A,w]=K(!1),[N,B]=K(null),[C,E]=K(!1),[M,z]=K(""),[P,R]=K(null),T=P!==null,[U,F]=K(0),[_,q]=K(null),W=O(0),G=s(()=>F(te=>te+1),"ref\
resh"),ae=!!(c&&(!d||ot(d))),Y=i?.[c]?.method===Qn||["installCli","installGit"].includes(d?.kind),Q=d?.result&&!Y?d.result:v?.settled?v:null,re=g&&v?.github?.signedIn?v.github.login:null,oe=Rn("discov\
er"),X=Vc(t.id,oe&&!Q?re:null,v?.published?.commit),de=ny(t,v,X,V,oe,_),ie=re&&de.enabled?de.listing:null;I(()=>{d?.state==="failed"?(q(null),z(d.error?.error||"Try again."),l(null),w(!1),S(te=>_&&te?
{...te,review:null}:null)):Y&&d?.state==="succeeded"?(l(null),G()):c&&!d&&!i?.[c]&&(q(null),l(null),w(!1),S(null),z("Connection lost. Check the destination before retrying."))},[c,d,i,Y]);async function H(te){
let Le=++W.current;R("review"),z("");try{if(g&&!te){let me=await ve(Qn,{action:"status"});if(Le!==W.current)return;if(!me?.ok)throw new Error(me?.error||"Could not check GitHub setup.");if(B(me),!me.git||
!me.gh){S(null);return}}let Je=te&&ie?{...ie,title:ie.title.trim(),description:ie.description.trim()}:null,Xe=await ve(Ho,{...b,id:t.id,kind:m,action:"review",...Je?{account:re,discover:Je}:{}},Je?12e4:
void 0);if(Le!==W.current)return;if(!Xe||Xe.error){z(Xe?.error||"Could not review the game."),S(me=>me&&{...me,review:null});return}let wt=Xe.warnings?.some(me=>me.code==="ROM_OMITTED"),fn=Xe.blocking?.
some(me=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(me.code));if(Xe.rom?y(!0):(wt||fn)&&y(!1),!g&&!U&&!te&&b.mode==="source"){let me=Xe.blocking?.some(et=>et.code==="NO_SOURCE");if(me||
b.format==="zip"&&wt){k(me?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),G();return}}g&&Xe.blocking?.some(If)?E(!0):g&&Xe.github?.signedIn&&E(!1),S(Xe),q(te&&Xe.review?Je:null),w(!!(te&&
Xe.review&&(!de.enabled||Je)))}catch(Je){Le===W.current&&z(tt(Je,"review the game"))}finally{Le===W.current&&R(null)}}s(H,"review"),I(()=>(c||H(!1),()=>{W.current+=1}),[m,U]);function V(){W.current+=1,
q(null),R(te=>te==="review"?null:te),z(""),w(!1),S(te=>te&&{...te,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}s(V,"invalidate");function J(te,Le){te==="account"?(de.toggle(!1),S(null)):
V(),k(Je=>({...Je,[te]:Le,...te==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(te)&&G()}s(J,"change");function Ne(){E(!1),S(te=>te&&{...te,blocking:te.blocking?.
filter(Le=>!If(Le))}),G()}s(Ne,"signedIn");function xe(te){te!==m&&(de.enabled&&de.toggle(!1),q(null),S(null),B(null),E(!1),w(!1),h(te))}s(xe,"tab");async function We(te){if(_&&!oe)return;R(te),z("");
let Le=te!=="confirm",Je=Le?null:g?{create:v.repo?.state==="missing",submit:!!_}:{format:v.format};p(Je);let Xe=await Xt(e,Le?Qn:Ho,Le?{action:te,id:t.id}:{action:te,id:t.id,kind:m,review:v.review,..._?
{submit:!0}:{}},Je);R(null),Xe.error?(q(null),z(Xe.error),w(!1),S(wt=>_&&wt?{...wt,review:null}:null)):l(Xe.job?.id||Xe.requestId)}s(We,"begin");function ge(){de.toggle(!0),l(null),S(null),k({account:Q.
account,mode:Q.mode||b.mode,format:b.format,destination:b.destination,name:b.name}),G()}s(ge,"editPublished");async function ue(){try{let te=await ve(Ho,{action:"cancel",id:t.id,requestId:c});te?.ok||
z(te?.error)}catch(te){z(tt(te,"cancel sharing"))}}s(ue,"cancel");async function ee(){let te=await e.os.pickOpenPath({directories:!0,title:"Export destination"});te&&J("destination",te)}s(ee,"browse");
function le(te,Le,Je,Xe){let wt=(A&&Le!=="bump"?Je:b[Le])??Je??"",fn=Le==="changes"&&qe;return a(Lr,{name:fn?te+" *":te,children:Le==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":te,value:wt,onChange:me=>J(Le,me.target.value)}),f("button",{type:"button",onClick:()=>{ee()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):A?a("strong",{children:wt}):
Xe?a("select",{"aria-label":te,value:wt,onChange:me=>J(Le,me.target.value),children:Xe.map(me=>a("option",{value:me,children:me},me))}):a("input",{"aria-label":te,value:wt,required:fn,maxLength:Le==="\
changes"?300:void 0,onChange:me=>J(Le,me.target.value)})})}s(le,"field");let Ee=v?.manifest,je=x?"Game + Source":"Source only",He=[...new Set([v?.github?.login,...N?.accounts||[]].filter(Boolean))],Ue=v?.
blocking||[],$e=g&&N&&(!N.gh||!N.git||C),se=$e?Ue.filter(te=>!If(te)):Ue,ye=v?.warnings?.find(te=>te.code==="PUBLIC_HISTORY"),Re=(v?.warnings||[]).filter(te=>te.code!=="PUBLIC_HISTORY"),Ce=v?.repo?.state===
"missing"?"Create & publish":v?.published?"Publish update":"Publish",Qe=b.format==="zip"?"Export ZIP":"Export folder",lt=v?.review&&(!g||A)&&(!_||oe),Be=g&&re&&!A,qe=!!Be&&(!ie||!!v.published),Pe=T||qe&&
!b.changes?.trim()||Be&&ie&&!de.ready||g&&oe&&["discoverSubmit","discoverWithdraw"].includes(X.busy),Tt=ae||P==="confirm",_t=!Y&&(Tt||Q&&!Q.settled),Kt=Q&&a(ry,{transfer:_t,onEdit:ge,ctx:e,result:Q,close:n,
game:t.id});function Et(te){r.current?.isConnected&&(te.preventDefault(),r.current.focus({preventScroll:!0}))}return s(Et,"restoreFocus"),f(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-sh\
are-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Et,children:[f(mt,{className:"cs-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!Q&&!Tt?
f(_e,{children:[a(_f,{label:"Destination",value:m,change:xe,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:g?"Publish your files to a public reposi\
tory using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),_t?a(ey,{game:t,github:g,job:d,progress:u,cancel:ue,error:M,children:Kt}):Q?Kt:Tt?a("div",{className:"\
cs-share-result",role:"status",children:d?d.step==="starting"?"Starting…":"Installing…":"Connecting…"}):f(_e,{children:[f("div",{className:"cs-share-body",children:[a(FC,{game:t,report:v,github:g}),
a(Lr,{name:"Contents",children:A?a("strong",{children:b.mode==="source"?je:"Game only"}):a(_f,{label:"Contents",value:b.mode,change:te=>J("mode",te),choices:[["source",je],["game","Game only"]]})}),Ee?
a(Lr,{name:"ROM",children:a("code",{children:v.rom||"Not included"})}):null,g?$e?f(_e,{children:[N.git&&N.gh&&He.length?a(Lr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:te=>J(
"account",te.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),He.map(te=>a("option",{value:te,children:te},te))]})}):null,a(za,{ctx:e,setup:N,install:We,refresh:Ne})]}):
v?.github?.signedIn?f(_e,{children:[He.length>1&&!A?le("Account","account",v.github.login,He):f(Lr,{name:"Account",children:["@",v.github.login]}),v.published||A?a(Lr,{name:"Repository",children:a("co\
de",{children:v.repo.name})}):le("Repository","repo",v.repo.name),le("License","license",v.licence,v.licenses),le("Copyright","copyright",v.copyright),v.published?le("Version bump","bump","patch",["pa\
tch","minor","major"]):null,le("Changelog","changes",v.changes||b.changes),oe&&!A&&v.published?a(Qc,{ctx:e,submission:X,version:v.published.version,commit:v.published.commit,editing:de.enabled,onEdit:()=>de.
toggle(!0)},re):null,oe&&(A?_&&a(cy,{listing:_,report:v}):a(ly,{editor:de})),v.published?f("details",{children:[a("summary",{children:"Publish history"}),[v.published,...v.published.history||[]].map(te=>a(
Lr,{name:"v"+te.version,children:f("code",{children:[te.commit.slice(0,8)," · ",te.source?"Source":"Game only"]})},te.commit))]}):null]}):null:f(_e,{children:[a(Lr,{name:"Format",children:a(_f,{label:"\
Format",value:b.format,change:te=>J("format",te),choices:[["folder","Folder"],["zip","ZIP"]]})}),le("Destination","destination",v?.destination),le("Name","name",v?.name)]}),M?a("div",{role:"alert",children:M}):
null,se.map((te,Le)=>a("div",{role:"alert",children:te.message},Le)),ye?a("div",{className:"cs-share-warn",children:ye.message}):null,v?.removed?.length?f("details",{open:!0,children:[f("summary",{children:[
"Removed from this version (",v.removed.length,")"]}),v.removed.map(te=>a("div",{children:te},te))]}):null,Ee||Re.length?a(zC,{files:Ee,changed:g&&v.changed,warnings:Re}):null]},m+A),f("div",{className:"\
cs-share-actions",children:[a("button",{type:"button",onClick:A?()=>w(!1):n,children:A?"Back":"Cancel"}),$e?a("button",{type:"button",disabled:T,onClick:G,children:"Check again"}):f("button",{type:"bu\
tton",className:"cs-share-primary",disabled:!!Pe,onClick:()=>lt?void We("confirm"):void H(!0),children:[a(D,{name:g?"cloud-upload":"desktop-download",size:15}),T?"Checking…":lt?_?"Publish & submit":
g?Ce:Qe:ie?"Preview listing":g?"Review upload":"Review export"]})]})]})]})}s(UC,"SharePanel");var uy=`.cs-share-inner:has(.cs-share-transfer){--share-glow: color-mix(in srgb, var(--ui-accent) 70%, var(--ui-text-primary));--share-complete: color-mix(in srgb, var(--ui-green) 70%, var(--ui-text-p\
rimary));
--share-fill: color-mix(in srgb, var(--ui-accent) 50%, var(--ui-bg-editor));--share-sky: color-mix(in srgb, var(--ui-accent) 6%, var(--ui-bg-editor));--share-dots: radial-gradient(color-mix(in srgb, v\
ar(--ui-accent)
20%, transparent) 1px, transparent 1px) center top / 14px 14px}.cs-share .cs-share-inner:has(.cs-share-transfer) .cs-share-header{background:var(--share-dots),var(--share-sky);border:0;padding:20px 0 \
14px;
--share-heading: 29px}.cs-share-transfer{overflow:auto;overflow-wrap:anywhere}.cs-share-scene{background:radial-gradient(ellipse at bottom,color-mix(in srgb,var(--ui-accent) 22%,transparent),transpare\
nt
80%),var(--share-dots),var(--share-sky);padding:4px 16px 16px;text-align:center}.cs-share .cs-share-scene h3{font-size:20px;line-height:1.25;margin:14px 0 0}.cs-share-scene h3 span{color:var(--share-g\
low);
font:bold 19px/1 system-ui;margin:0 6px}.cs-share-flight{align-items:center;display:flex;gap:16px;justify-content:center;margin:auto;max-width:422px;width:85%;position:relative;pointer-events:none}.cs\
-share-flight::before,
.cs-share-flight::after{color:var(--share-glow);content:"+";position:absolute;font:bold 15px/1 ${Z};left:-10%;top:55%;text-shadow:106px -62px,182px 36px}.cs-share-flight::after{left:auto;right:-9%;
top:23%;text-shadow:-134px 65px,-180px -19px}.cs-share-flight>:first-child{display:grid;place-items:center;position:relative;width:80px;aspect-ratio:299/340;transform:rotate(-7deg);filter:drop-shadow(\
0
6px 4px color-mix(in srgb,black 35%,transparent))}.cs-share-flight .cs-cart{width:100%}.cs-share-flight .nocover{display:none}.cs-share-target{display:grid;place-items:center;position:relative;width:1\
00px;
color:var(--share-glow)}.cs-share-target>*{grid-area:1/1}.cs-share-target>svg:first-child{width:100%;filter:drop-shadow(0 0 12px color-mix(in srgb,var(--ui-accent) 35%,transparent))}.cs-share-target>:\
last-child{
position:relative;color:var(--ui-text-primary)}.cs-share-route{flex:1;position:relative;display:grid;place-items:center;height:46px;overflow:hidden}.cs-share-route::before{content:"";width:100%;height\
:3px;
background:repeating-linear-gradient(to right,var(--share-fill) 0 5px,transparent 5px 11px)}.cs-share-gear{position:absolute;color:var(--ui-yellow);width:26px;background:var(--share-sky)}.cs-share-fil\
e{
width:26px;position:absolute;left:50%;transform:translateX(-50%)}.cs-share-file:not(:first-child){opacity:0}.cs-share-transfer[data-step=done] .cs-share-route::before{background:var(--share-complete)}\

.cs-share-transfer[data-step=done] .cs-share-target{color:var(--share-complete)}.cs-share-transfer .cs-share-stages{display:flex;list-style:none;text-align:center;padding:20px 10px;margin:0;border-top\
:1px
solid var(--ui-stroke-secondary);color:var(--ui-text-secondary)}.cs-share-stages li{flex:1;min-width:0;position:relative;font-weight:500}.cs-share-stages li+li::before{content:"";position:absolute;top\
:10px;
right:50%;width:100%;height:2px;background:var(--ui-stroke-secondary)}.cs-share-stages li+li:not([data-phase=next])::before{background:var(--share-complete)}.cs-share-stages li>span{display:grid;place\
-items:center;
position:relative;z-index:1;width:21px;height:21px;margin:0 auto 8px;font:bold 12px/1 ${Z};border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);box-shadow:0 0 0 7px var(--ui-b\
g-editor)}
.cs-share-stages [data-phase=complete]>span{background:var(--share-complete);color:var(--ui-bg-editor)}.cs-share-stages [data-phase=current]{color:var(--share-glow);font-weight:700}.cs-share-stages [d\
ata-phase=current]>
span{background:var(--share-sky);border-color:currentColor}.cs-share-stages [data-phase=current]>span::after{content:"";width:9px;height:9px;background:currentColor}.cs-share-transfer .cs-share-result\
{
padding-top:0}.cs-share-transfer .cs-share-result>code{text-align:center}.cs-share-transfer>.cs-share-actions{justify-content:flex-end}.cs-share .cs-share-transfer>[role=alert]{padding-inline:var(--sh\
are-pad)}
@media(prefers-reduced-motion:no-preference){.cs-share-transfer[data-step=checking] .cs-share-flight>:first-child::after,.cs-share-transfer[data-step=creating] .cs-share-target::after{content:"";posit\
ion:absolute;
width:94%;height:3px;background:var(--share-glow);box-shadow:0 0 10px var(--ui-accent);animation:cs-share-scan 1.55s steps(19) infinite alternate}.cs-share-gear{animation:cs-share-spin 5s steps(24) in\
finite}
.cs-share-file{animation:cs-share-send 3.9s linear infinite}.cs-share-file:nth-child(2){animation-delay:-1.3s}.cs-share-file:nth-child(3){animation-delay:-2.6s}.cs-share-stages [data-phase=current]>sp\
an::after{
animation:cs-share-pulse 1s ease-in-out infinite alternate}}@keyframes cs-share-pulse{to{opacity:.4;scale:.7}}@keyframes cs-share-spin{to{transform:rotate(360deg)}}@keyframes cs-share-scan{from{top:15\
%}to{
top:82%}}@keyframes cs-share-send{0%{left:0;opacity:0}16%,84%{opacity:1}100%{left:100%;opacity:0}}@media(max-width:530px),(max-height:520px){.cs-share-flight{width:93%;gap:9px}.cs-share-flight>:first-\
child{
width:64px}.cs-share-target{width:78px}.cs-share-flight::before,.cs-share-flight::after{display:none}.cs-share .cs-share-scene h3{font-size:17px}.cs-share-transfer .cs-share-stages{padding:14px 4px;fo\
nt-size:11px}
.cs-share-stages li{padding-inline:3px}}`;var py=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${Ye};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
m,
.cs-share-preview,.cs-share-status{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:12px;padding:14px;background:var(--ui-bg-secondary);border-left:3px solid var(--ui-accent);margin-bl\
ock:0
14px}.cs-share-status{margin:8px 0;padding-block:10px;gap:7px}.cs-share-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.cs-share-form label:not(.cs-share-check),.cs-share-bar>st\
rong,
.cs-share-checks summary{font:700 12px/1.4 ${Z};color:var(--ui-text-secondary)}.cs-share-form :is(input:not([type]),select,textarea){display:block;width:100%;min-width:0;margin-top:5px;padding:7px
9px;box-sizing:border-box;font:400 13px/1.4 ${Z};color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-form textarea{resize:\
vertical;
min-height:56px}.cs-share-form textarea:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-bar{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap}.cs-share-bar>:fir\
st-child{
margin-right:auto}.cs-share-bar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;min-height:30px;cursor:pointer;font:700 11px/1.3 ${Z};background:var(--ui-b\
g-editor);
color:var(--ui-accent);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-bar button:enabled:hover,.cs-share-shots button:enabled:hover{border-color:var(--ui-accent)}.cs-share-bar b\
utton:disabled,
.cs-share-shots button:disabled{opacity:.5;cursor:default}.cs-share-shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.cs-share-form .cs-share-shots{margin-top:8px}.cs-share-sho\
ts
button{position:relative;padding:2px;background:var(--ui-bg-editor);border-radius:0;border:2px solid var(--ui-stroke-secondary);cursor:pointer}.cs-share-shots button[aria-pressed=true]{border-color:va\
r(--ui-accent)}
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${Ye};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var fy=py+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
kground:color-mix(in
srgb,black 58%,transparent)}:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto 50%;transla\
te:-50%
-50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-\
bg-editor)
70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0}.cs-share .cs-share-head\
er{
align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share .cs-share-header .cs-share-heading,.cs-\
share
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${Ye};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${Z};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${Ye};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Z};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${Z};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ye};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
ontent:flex-end;
gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-s\
econdary);
border:1px solid var(--ui-stroke-secondary);border-radius:0;font:12px/1.4 ${Z};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);\

padding:12px 0}.cs-share-review{position:sticky;top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review butto\
n{
padding:8px 0;background:transparent;color:var(--ui-accent)}.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-de\
tails
.cs-share-row{min-height:32px;font:12px/1.4 ${Z}}.cs-share-actions{justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,\

.cs-share-path button{color:var(--ui-text-secondary);border:1px solid var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-s\
hare-actions
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${Ye};letter-spacing:.015em;padding:0 19px;\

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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var my=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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

.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;font:700 5cqw/1.3 ${Z};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:c\
enter;
text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart .hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opa\
city
.15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(--ui-accent);border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-item\
s:center;
width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-secondary)}.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard \
h3{
font:700 20px/1 ${Ye};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
t:1.4;
margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternary);font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:v\
ar(--ui-text-tertiary);
display:flex;flex-wrap:wrap;font:11px ${Z};gap:4px 12px;min-height:18px}.cs-gst{align-items:center;display:inline-flex;font:700 10px/1 ${Z};gap:6px;letter-spacing:.08em;text-transform:uppercase;
white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-g\
st.quiet{
color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,black 72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1\

${Z};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform:uppercase}.cs-split{display:flex;align-self:end;gap:7px;position:relative}.cs-gprimary{display:fle\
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
border-radius:999px;color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${Z};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip\
{
cursor:pointer}button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchi\
p.on
i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1f\
r)}
.cs-empty>.cs-col{gap:16px}.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflo\
w:hidden;
text-overflow:ellipsis;white-space:nowrap}`;var hy=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Z};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var qa=new Map,qC=An();function Ua(e){clearTimeout(qa.get(e)?.timer),qa.delete(e)}s(Ua,"forget");function gy(e){let t=qC(e,()=>qa.forEach((r,o)=>Ua(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of qa)
hn(o.owner,null,o.revision)?fe().key===o.owner.key&&(Ua(r),ar("cancel",{session:r},o)):Ua(r)},"resume");t.add(Sn.listen(n)),t.add(ct.listen(n))}s(gy,"watchDeviceCleanup");async function ar(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ve(Gs,o,r);if(!hn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await L.requestProfile(n.route,Gs,o,r);
if(e==="cancel"&&fe().key!==n.owner.key){let{session:i}=t;return Ua(i),qa.set(i,{target:n,timer:setTimeout(()=>Ua(i),12e4)}),{ok:!1}}return await L.request(Gs,o,r)}catch(o){return{ok:!1,error:tt(o,"in\
stall on your Chromatic")}}}s(ar,"askDevice");var Df=be(0),Of=be(0),ja=new Map,jC=["scanning","dispatching","flashing"],WC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},HC=s(
()=>Df.set(Df.get()+1),"followFlashes"),by=s(()=>Of.set(Of.get()+1),"forgetDeviceStatus");function xy(e){e?.requestId&&ja.set(e.requestId,jn(e)?"following":"told"),HC()}s(xy,"followFlash");var jn=s(e=>!!e&&
e.phase!=="settled","writing");function nd(e){return jn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":WC[e?.outcome]??null}s(nd,"flashLabel");function yy(e){e.outcome===
"succeeded"?L.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&L.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(yy,"tell");function $C(e){for(let t of e){let n=ja.get(t.requestId);jn(t)?n!=="told"&&ja.set(t.requestId,"following"):n==="following"&&(ja.set(t.requestId,"told"),yy(t))}}s($C,
"observe");function Gf(e){let t=ze(),n=ce(Df),r=ce(Of),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=we({queryKey:[$,"deviceInstall",r],queryFn:s(()=>ar("status"),"queryFn"),enabled:n>
0||o.some(jn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(jn)||jC.includes(p?.session?.state)||o.some(jn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
c=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],l=Object.fromEntries([...o,...c].map(u=>[u.game,u]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{$C(c),c.some(u=>u.phase==="\
settled"&&ja.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:l,check:s(async u=>{let p=await ar("check",{game:u.id});p.ok!==!0?L.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?L.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&yy(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(Gf,"useDeviceOps");function vy(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(vy,"Art");function wy({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{yn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(wy,"GamesFolder");var Fr=be(null);function ky(){let e=ce(Fr),t=ce(Sn),n=ce(ct);return I(()=>{e&&e===Fr.get()&&!nt(e.target)&&Ha()},[e,t,n]),e&&nt(e.target)?e:null}s(ky,"useFlash");var YC={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function od(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?YC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(od,"installBlocked");var rd=s(e=>Fr.get()===e&&nt(e.target),"current");function wi(e,t){let n={...e,...t};return Fr.set(n),
n}s(wi,"show");async function Wa(e,t,n){if(!nt(n))return;let r=wi({surface:t,game:e,target:n},{step:"finding"}),o=await ar("devices",{game:e.id},n,12e4);if(!rd(r)){o.session&&ar("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?wi(r,{step:"none",diagnostics:o.diagnostics??[]}):(Fr.set(null),L.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let c=wi(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await Lf(c,i[0].choice)}s(Wa,"startFlash");
async function Lf(e,t){if(!rd(e))return;let n=wi(e,{step:"reading"}),r=await ar("confirm",{session:e.session,choice:t},e.target);if(rd(n)){if(r.ok!==!0){Ha(),L.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}wi(n,{step:"confirm",facts:r})}}s(Lf,"chooseDevice");async function Ay(e){if(!rd(e))return;let t=wi(e,{step:"sending"}),n=await ar("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Fr.get()===t&&Fr.set(null),nt(e.target)&&(xy(n.record),n.ok!==!0&&L.notify({kind:"error",message:n.error||"Install failed."}))}s(Ay,"confirmFlash");function Ha(){let e=Fr.get();
!e||e.step==="sending"||(Fr.set(null),e.session&&ar("cancel",{session:e.session},e.target))}s(Ha,"closeFlash");var VC=36e5,sd=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),id=s(e=>!e?.local&&sd(e?.origin),"fromDiscover");function Sy(e){let t=Rn("discover"),n=ze();we({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ve(Wh,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:VC,refetchOnWindowFocus:!1,retry:!1})}s(
Sy,"useUpdateCheck");function Ey(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(Ey,"updateLabel");var Ny="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Cy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function QC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:$t(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>ln(e,t,ap(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>ln(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>ln(e,t,$s(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ie}\
 shows it beside the chat when it is built.`,run:s(()=>ln(e,t,$s(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(QC,"prim\
aryAction");function JC(e,t,n,r,o){let i=t.install,c=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&c)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let l=i.
previous,d=l?.mode&&l.mode!==i.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,u=[l?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&c?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(JC,"changeRows");function ZC({title:e,children:t}){let n=O(
null);return pe(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),c=i?.querySelector(".cs-top"),l=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,c?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");l();let d=typeof ResizeObserver=="function"?new ResizeObserver(l):null;return i&&d?.observe(i),c&&d?.observe(c),d?.observe(o),window.addEventListener("resize",l),window.addEventListener(
"scroll",l,!0),()=>{d?.disconnect(),window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(ZC,"GameMenu");function XC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:c,hardwareOn:l,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,x]=K(!1),[y,b]=K(!1),k=O(null),v=O(
null),S=t.displayTitle||t.title,A=QC(e,t,m),w=!["failed","unbuilt","romChanged"].includes(t.state),N=t.card??null,B=n?.cover??t.cover,C=N?.complete&&(t.imageVersion?B:!0),E=!$t(t),M=E&&t.section!=="do\
wnloaded",z=od(t,{busy:r});I(()=>{if(!g)return;if(r){x(!1);return}let _=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(G=>{v.current&&!v.current.contains(
G.target)&&x(!1)},"onDown"),W=s(G=>{if(G.key==="Escape")x(!1),k.current?.focus();else if(G.key==="ArrowDown"||G.key==="ArrowUp"){let ae=_(),Y=ae.indexOf(document.activeElement);G.preventDefault(),ae[(Y+
(G.key==="ArrowDown"?1:ae.length-1))%ae.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",W),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",W)}},[g,r]);let P=s(async _=>{x(!1),b(!0);try{await _()}finally{b(!1)}},"run"),R=s((_,q,W,{disabled:G=!1,why:ae,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:G,onClick:s(()=>{P(W)},"onClick"),role:"menuitem",title:ae,type:"button",children:[a(D,{name:_,size:13}),a("span",{children:q}),ae&&G?a("em",{children:ae}):null]},q),"item"),T=s(
()=>(k.current?.focus({preventScroll:!0}),yn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...JC(e,t,i,R,o),t.state==="changed"&&t.webExport?
R("play","Play last build",()=>m(t.id)):null,w?R("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!z,why:z??void 0}):null,c?.outcome==="unknown"&&u?R("question","Check",()=>u(t)):null,E&&
!M?R("comment-discussion","Open its chat",()=>ln(e,t)):null,E&&!C&&h?R("sparkle",B?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?R("folder-opened","Show in folder",T):null,p?R("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Ln,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:R}},"more")].filter(Boolean),F=A.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:v,onBlur:s(_=>{_.relatedTarget&&!_.currentTarget.contains(_.relatedTarget)&&x(!1)},"onBlur"),children:[a(zt,{label:A.title,children:f("button",
{className:`main ${F}`,disabled:r||y||A.disabled===!0,onClick:s(()=>{P(A.run)},"onClick"),type:"button",children:[!M||w?a(D,{name:A.icon,size:14}):null,A.label]})}),a("button",{ref:k,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${S}`,className:`caret ${F}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(D,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
ZC,{title:S,children:U})]}),M&&!A.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>ln(e,t),"onClick"),type:"button",children:[a(D,{name:"edit",size:14}),"Edit"]}),a(td,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(XC,"GameActions");function eN({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(eN,"LayoutTag");function tN({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(tN,"DuplicateTag");var nN={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function rN({game:e,job:t,deviceOp:n,canUpdate:r}){if(ot(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),Bo(t)]});let o=nd(n),i=s((c,l)=>f("span",{className:`cs-gst change ${c}`,children:[a("i",{}),l]}),"tag");return jn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",Ey(e.install.update)):o?i(nN[n.outcome]??"bad",o):null}s(rN,"ChangeTag");function Ky({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:c,onCheck:l,onDelete:d,onPlay:u,onMakeCover:p}){let m=Rn("discover")||!id(t.install),[h,g,x]=Ar(t),y=t.displayTitle||t.title,b=t.card??null,k=b?.tagline||b?.description,v=ot(n)||
jn(o),S=!["unbuilt","failed","romChanged"].includes(t.state),A=S&&!v,[w,N]=Cy[t.state]??(t.state==="unchecked"?[]:Cy.unbuilt),B=N?ip(t,{kind:!1}):[],C=B[B.length-1];return f("article",{className:"cs-g\
card",children:[a(Wt,{disabled:!A,image:g,imageRef:h,pending:x,label:A?`Play ${y}`:y,note:S?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:A,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):k?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:k}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:B.join(" · "),children:[N?f("span",{className:`cs-gst ${w}`,children:[a("i",{}),N]}):
null,a("span",{children:C}),a(rN,{deviceOp:o,game:t,job:n,canUpdate:m}),a(eN,{layout:t.layout}),a(tN,{folders:t.duplicateId})]})]}),a(XC,{ctx:e,game:t,image:g,busy:v,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:l,onDelete:d,onInstall:c,onMakeCover:p,onPlay:u})]})}s(Ky,"GameCard");var Mo=be(null),oN={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function By(e){let t={
game:e,plan:null};Mo.set(t);let n;try{n=await ve($i,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:tt(r,"delete games")}}if(Mo.get()===t){if(n?.ok!==!0){Mo.set(null),L.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Mo.set({game:e,plan:n})}}s(By,"askDelete");var Ry=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function sN(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:oN[e.code]??"Not now"}s(sN,"why");function Py({ctx:e}){let t=ce(Mo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async c=>{Mo.
set(null);let l=await Xt(e,$i,{action:"delete",id:t.game.id,part:c,revision:n.revision});l.error&&L.notify({kind:"error",message:l.error})},"choose"),i=n?n.choices.map(c=>{let l=sN(c,n);return a(j,{disabled:!!l,
onClick:s(()=>{o(c.part)},"onClick"),size:"sm",title:l??void 0,variant:"destructive",children:l?f("span",{children:[Ry(c.part,n.choices.length===1),a("em",{className:"cs-why",children:l})]}):Ry(c.part,
n.choices.length===1)},c.part)}):[];return a(xt,{open:!!t,onOpenChange:s(c=>{c||Mo.set(null)},"onOpenChange"),children:t?f(yt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(rt,{quiet:!0,children:"Reading the game…"}),a(Ft,{children:[...i,a(j,{onClick:s(()=>Mo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Py,
"DeleteDialog");var My=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function iN(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(iN,"lastFlashedLine");function ad({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(ad,"Fact");function ld({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(ld,"Notes");function aN(e){if(e.step==="finding")return a(rt,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(ld,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{Lf(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:My(t)},t.choice))}),a(ld,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(ad,{label:"Version",value:t.version??"—"}),a(ad,{label:"Device",value:My(t.device)}),
a(ad,{label:"ROM size",value:Nt(t.sizeBytes,{unit:"KB"})}),a(ad,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:iN(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(ld,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(rt,{children:"Re\
ading the game…"}),a(ld,{diagnostics:e.diagnostics})]})}s(aN,"body");function lN(e){let t=a(j,{disabled:e.step==="sending",onClick:Ha,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{Wa(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{Ay(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(lN,"actions");function Ff({surface:e}){let t=ky(),n=!!(t&&t.surface===e);return a(xt,{open:n,
onOpenChange:s(r=>{r||Ha()},"onOpenChange"),children:n?f(yt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),aN(t),a(Ft,{children:lN(
t)})]}):null})}s(Ff,"FlashDialog");var cN=64*1024*1024,zf=192*1024;function Ty(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Ty,"selected");function Uf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>dN(t);let n=Ty(e.files);return()=>n}s(Uf,"gameDrop");async function dN(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let l=await new Promise((d,u)=>r.file(d,u));if(t.push({file:l,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let c=r.createReader();for(;;){let l=await new Promise(
(d,u)=>c.readEntries(d,u));if(!l.length)return;for(let d of l)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(dN,"folderFiles");async function uN(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(uN,"encode");async function _y(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let c=o.reduce((h,{file:g})=>h+g.size,0);if(c>cN||o.length>5e3)throw new Error("Choose a smaller\
 game.");let l=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await ve(hr,{action:"chunk",requestId:t,sequence:l++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(c||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let x=0;x<h.size||x===0;x+=zf){if(!n())return null;let y=h.slice(x,x+zf);(u+y.size>zf||
d.length>=64)&&await m(),d.push({path:g,offset:x,data:await uN(y)}),u+=y.size}return d.length&&await m(),n()?await ve(hr,{action:"files",directory:i,requestId:t,sequence:l},12e4):null}finally{(!n()||d.
length)&&ve(hr,{action:"discard",requestId:t}).catch(()=>{})}}s(_y,"transferFiles");function Iy({select:e,compact:t=!1}){let n=O(null),r=O(null),o=s(i=>{i.target.files.length&&e(Ty(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(Uf(i.dataTransfer)())},children:[!t&&a(D,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(_e,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(D,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(D,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Iy,"Import");function pN(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(pN,"blocker");var fN=60,Dy=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function mN(e,t){return[...e].length>fN?"Too long":t.some(n=>Dy(n)===Dy(e))?"Taken":null}s(mN,"titleBlocker");var hN=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function qf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(qf,"List");function gN({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(qf,{items:[...e.deleted,...n?[hN(n,"chat")]:[]],title:"Deleted"}),a(qf,{items:e.replaced,title:"Replaced"}),a(qf,{items:e.added,title:"Added"})]})}
s(gN,"Changes");function Oy({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=K(null),{holder:c,rename:l}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=K(()=>new Set);I(()=>m(new Set),[e]),I(()=>Os("game\
s.removed",S=>{S?.left&&m(A=>new Set(A).add(S.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(S=>{i(null),n(S)},"choose"),x=s(async()=>{let S={plan:null};i(S);let A;try{A=await ve($i,{action:"plan",
id:c.id})}catch(w){A={ok:!1,error:tt(w,"overwrite games")}}if(A?.ok!==!0){h(),L.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(w=>w===S?{plan:A}:w)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${c.title}`})},"head"),a(Ft,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:l.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let S=u?pN(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${c.title}?`})},"head"),u?a(gN,{changes:d,plan:u},"changes"):a(rt,{quiet:!0,children:"Reading the game…"},"reading"),a(Ft,{children:[a(j,{disabled:!u||
!!S,onClick:s(()=>g({choice:"overwrite",holder:c.id,revision:u.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),k=s(()=>{let S=o.title.trim(),A=mN(S,l.taken.filter(B=>!p.
has(B.id)).map(B=>B.title)),w=!!S&&!A,N=s(()=>{w&&g({choice:"rename",holder:c.id,title:S})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(Sl,{"aria-label":"Title",autoFocus:!0,onChange:s(
B=>i({title:B.target.value}),"onChange"),onFocus:s(B=>B.target.select(),"onFocus"),onKeyDown:s(B=>{B.key==="Enter"&&!B.nativeEvent?.isComposing&&(B.preventDefault(),N())},"onKeyDown"),value:o.title},"\
title"),a(Ft,{children:[a(j,{disabled:!w,onClick:N,size:"sm",title:A??void 0,variant:"default",children:A?f("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:s(S=>{S||h()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?k():b(),"shown")()}):null})}s(Oy,"ConflictDialog");var zr="game+source",Gy=s(e=>e.version&&"v"+e.version,"version"),Wf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Ly=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),jf=s(e=>e.filter(Boolean).join(" · "),"join"),cd=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Fy({game:e,library:t}){let n=es(),
r=xn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Wt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Fy,"Cart");function ws({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(ws,"Row");function zy({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Fy,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:jf([e.author,Gy(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:jf([Ly(e),Wf(e),e.licence])})]})]})}s(zy,"Hero");function bN({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(_e,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:cd(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:cd(o.size)})]},o.path))}):
null]})}s(bN,"Files");function Uy({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:c,modes:l,rom:d,local:u}=e,p=l[t],m=[zr,"game"].filter(y=>l[y]?.ok),h=[...e.warnings??[],...Object.values(
l).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&l[zr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],x=c.url.startsWith("https://github.com/");return f(_e,{children:[f("div",{className:"\
dl-origin",children:[a(D,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?c.ref:c.url.replace(/^https:\/\//,"")+(c.subdir?"/"+c.subdir:"")}),u?null:f("code",{children:[c.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(zy,{game:e}),m.length?a(ws,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(ws,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",cd(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===zr&&e.project?a(ws,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(ws,{name:x?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(D,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===zr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(bN,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(Uy,"PackageDetails");function qy({answer:e,mode:t,
result:n}){let r=t===zr;return f("div",{className:"dl-hero",children:[a(Fy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:jf([Gy(e),r?Wf(e):Ly(e),cd(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(qy,"Ready");function jy({game:e,approval:t}){return f(_e,
{children:[a(zy,{game:{...e,...t},library:e}),a(ws,{name:"Imported from",children:a("code",{children:t.origin})}),a(ws,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(ws,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Wf(t)})}),f("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(jy,"BuildDetails");function xN(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(xN,"origin");var Wy=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Hy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function $a({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}s($a,"Primary");function $y({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:c}){let[l,d]=K(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=l==="local",[p,m]=K(()=>xN(t.game)),[h,g]=K(null),[x,y]=K(null),[b,k]=K(null),[v,S]=K(
"game"),[A,w]=K(!1),[N,B]=K(null),[C,E]=K(null),[M,z]=K(!1),[P,R]=K(!1),[T,U]=K(null),[F,_]=K(t.build?t.game:null),[q,W]=K(null),G=O(0),ae=Bn(e),Y=r[T],Q=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,re=Wy(b),oe=o.find(Be=>Be.id===(re?.id??b?.conflict?.holder.id)),X=Object.values(r).find(Be=>Be.kind==="install"&&Be.game===b?.id&&ot(Be)),de=P||ot(Y)||!!(T&&!Y&&ae[T]),ie=de||!!X||oe&&ot(Po(r,oe)),
H=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),V=re&&re.commit===b.commit&&(b.local||re.ref===b.source.ref)&&re.mode===v,J=V&&(re.repair??oe?.install?.repair),Ne=V&&!J,xe=u?"Import":"Do\
wnload",We=v==="game"?"game":b?.rom?"game + source":"source",ge=J?"Restore ROM":Ne?"Installed":re?.mode===v?"Update":xe+" "+We,ue=Q&&!F,ee=Q?.playable===!0,le=F?"Allow build?":ue?(ee?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function Ee(){G.current++,w(!1),B(null),k(null),g(null),y(null),E(null),U(null),c(null)}s(Ee,"reset");async function je({selection:Be,access:qe=null,
build:Pe,chooseAccount:Tt=!1}={}){Ee();let _t=G.current,Kt=s(()=>_t===G.current,"active");w(!0),g(qe);try{if(Tt){let Le=await ve(hr,{action:"accounts"});if(!Kt())return;Le?.accounts?.length?y(Le.accounts):
E({message:Le?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Et=Pe?{action:"buildPreview",id:Pe.id}:{previewLink:p.trim(),...qe?{account:qe}:{}},te=Be?await _y(Be,fr(),
Kt,B):await ve(hr,Et,66e4);if(!Kt())return;if(te?.ok)if(Pe)W(te.approval);else{let Le=Wy(te),Xe=t.source&&Le&&Le.id===t.game.id&&!te.local?zr:Le?.mode??zr;S(te.modes[Xe]?.ok?Xe:te.modes.game?.ok?"game":
zr),k(te),c(te.id)}else{let Le=Et.previewLink&&Et.previewLink.length<=2048&&te?.code==="BAD_PARAMS";E({message:Le?"Reload HermRetro to preview this game.":Hy(te),code:te?.code})}}catch(Et){Kt()&&E({message:Be?
Et.message:tt(Et,"read game links")})}finally{Kt()&&w(!1)}}s(je,"preview"),I(()=>(t.build?je({build:t.game}):t.drop?je({selection:t.drop()}):p&&je(),()=>{G.current++}),[]),I(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!Q||F))&&n()},[Y?.state]);async function He(Be){if(de)return;if(!F&&b.conflict&&!Be){z(!0);return}z(!1),R(!0),E(null);let qe=F?{action:"build",id:F.id,approval:q}:{reviewedSource:b.
source,commit:b.commit,mode:v,title:b.title,identity:b.id,...re?{holder:re.id,reviewedMode:!0}:{},...Be?{conflict:Be}:{}},Pe=await Xt(e,Ut,qe);R(!1),Pe.error?E({message:Pe.error}):U(Pe.job?.id??Pe.requestId)}
s(He,"start");async function Ue(){if(!de||F)return n();if(ot(Y))try{let Be=await ve(Ut,{action:"cancel",requestId:Y.id,game:Y.game});Be?.ok?n():E({message:Hy(Be)})}catch(Be){E({message:tt(Be,"cancel d\
ownload")})}}s(Ue,"cancel");function $e(Be){Ee(),d(Be)}s($e,"tab");function se(Be){Ee(),m(Be)}s(se,"change");function ye(){n(),ee?i(Q.id):ln(e,{id:Q.id,source:!0})}s(ye,"finish");function Re(){let Be=o.
find(qe=>qe.id===Q.id)??{...b,id:Q.id};_(Be),je({build:Be})}s(Re,"build");let Ce=C?.message||Y?.error?.error,Qe=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),lt=A&&N!==null&&N<100?"Importing "+N+"%":"Reading…";
return a(xt,{open:!0,onOpenChange:Be=>{Be||n()},children:f(yt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Be=>{
t.opener?.isConnected&&(Be.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:le})}),f("div",{className:"cs-share-body",
children:[!ue&&!F&&f("div",{className:"dl-sources",children:[f("button",{disabled:de,"aria-pressed":u,onClick:()=>$e("local"),children:[a(D,{name:"folder-opened",size:16}),"Import from computer"]}),f(
"button",{disabled:de,"aria-pressed":l==="github",onClick:()=>$e("github"),children:[a(D,{name:"github",size:16}),"Download from GitHub"]})]}),F?q?a(jy,{game:F,approval:q}):null:ue?a(qy,{answer:b,mode:v,
result:Q}):b?a(Uy,{answer:b,mode:v,setMode:S,edit:Ee,account:h,busy:de}):l!=="github"?A?null:a(Iy,{compact:!l,select:Be=>{d("local"),je({selection:Be})}}):f("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(D,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:Be=>se(Be.target.value),onKeyDown:Be=>{Be.key==="Enter"&&p.trim()&&!A&&je()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>se(""),children:a(D,{name:"close",size:15})}):null]}),f("div",
{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),Qe?"SSH":h?"@"+h:"No GitHub account access"]}),x?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:x.map(Be=>f("button",{className:"dl-browse",onClick:()=>je({access:Be}),children:["@",Be]},Be))})]}):null]}),A&&(u||F)?a("p",{role:"status",children:lt}):null,
X&&!de?a("p",{role:"status",children:Bo(X)}):null,Ce?a("p",{role:"alert",children:Ce}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:de&&!ot(Y),onClick:Ue,children:ue?"D\
one":F?de?"Close":"Not now":"Cancel"}),de&&!F?a("button",{onClick:n,children:"Hide"}):null,F?a($a,{icon:"tools",disabled:!q||de,onClick:()=>He(),children:de?"Building…":"Allow build"}):ue?f("div",{className:"\
dl-buttons",children:[ee?null:f("button",{onClick:Re,children:[a(D,{name:"tools",size:15}),"Build ROM"]}),a($a,{icon:ee?"play":"folder-opened",onClick:ye,children:ee?"Play":"Open project"})]}):H?a($a,
{icon:"refresh",onClick:()=>u?Ee():je(),children:u?"Choose again":"Preview again"}):b?a($a,{icon:"cloud-download",disabled:ie||Ne||!b.modes[v]?.ok,onClick:()=>He(),children:de?Bo(Y):ge}):l==="github"?
f("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>je({chooseAccount:!0}),children:"Use GitHub account"}):null,a($a,{icon:"arrow-right",disabled:A||!p.trim(),onClick:()=>je(),
children:A?lt:"Preview"})]}):null]}),b?.conflict?a(Oy,{conflict:b.conflict,mode:M?v:null,onChoose:He,onClose:()=>z(!1)}):null]})})}s($y,"DownloadDialog");var yN=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function vN(e,t,n){let r=t.expect?.baseline??{},o=e?Po(n,e):null;return!e||ot(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(vN,"changedSince");var wN={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function kN(e){if(!e?.saveWarning)return yN;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(kN,"choices");function AN(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${wN[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(AN,"choiceTitle");function Ya({ctx:e,jobs:t,games:n}){let r=Bn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,c=Rn("discover"),l=o&&r[o.id],d=!c&&l&&l.method!==Ls&&(id(i?.install)||sd(o.expect?.source?.url)||sd(l.params?.reviewedSource?.url)),u=o?d||vN(i,o,t):!1;I(()=>{o&&u&&Ro(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(Ro(e,o.id),m==="keep_mine"||!l))return;let h=await Xt(e,l.method,{...l.params,choice:m,expect:o.expect});h.error&&L.notify({kind:"error",message:h.error})},"choose");return a(xt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&Ro(e,o.id)},"onOpenChange"),children:f(yt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:AN(o?.expect,i)})}),a(Ft,{children:kN(o?.expect).map(([m,h])=>a(
j,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ya,"ChoiceDialog");async function dd(e,t,n){let r=await Xt(e,t,n);r.error&&L.notify({kind:"error",message:r.error})}s(dd,"changeGame");var Yy=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>dd(e,Ut,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return dd(e,Yi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>dd(e,Ls,{id:n.id}),"goBack"),reinstall:s(n=>dd(e,Yi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function SN({job:e}){return f("article",{className:"cs-gcard",children:[
a(Sr,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),Bo(e)]})})]})]})}s(SN,"Installing");function EN({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>Po(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(ot).map(o=>`${n[o.game]??o.title}: ${Bo(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(EN,"Announcer");function Vy({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(c=>c.kind==="install"&&ot(c)&&c.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(c=>a(SN,{job:c},c.id))]}):null,a(Ya,{ctx:e,games:n,jobs:r}),
a(EN,{games:n,jobs:r})]})}s(Vy,"Downloaded");function CN({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(CN,"DeviceStrip");function Qy({ctx:e,game:t,label:n="Install"}){let r=yo(e),{ops:o}=Gf([t]),i=od(t,{busy:ot(t.job)||jn(o[t.id]??t.deviceOp)});return[a(Xs,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,c=>Wa(t,"bar",c)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Ff,{surface:"bar"},"dialog"),r.dialog]}s(Qy,"InstallButton");function NN({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(NN,"DeviceChip");function KN({games:e,ops:t}){let n=e.map(r=>[r,nd(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(KN,"FlashAnnouncer");function RN({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(RN,"NewGameCard");function BN({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:c,onNewGame:l,onMakeCover:d}){let u=yo(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(wy,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=K(null),[y,b]=K(null),k=Yy(e,x),v=f(j,{onClick:s(E=>x({opener:E.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(D,{name:"cloud-download",size:14}),"Add game"]},"add"),S=f(j,{onClick:l,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),A=[g?a($y,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:c,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(Ff,{surface:"shelf"},"flash"),u.dialog,a(Py,{ctx:e},"delete"),a(KN,{games:m??[],ops:r.ops},"\
announce")],w=s(E=>a(Ky,{ctx:e,game:E,job:Po(n,E),changes:k,deviceOp:r.ops[E.id]??E.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:By,onInstall:s(M=>u.start(M,z=>Wa(M,"shelf",z)),"onInstall"),onMakeCover:d,
onPlay:c},E.id),"card"),N=a(Vy,{ctx:e,reviewing:y,cards:(m??[]).filter(E=>E.section==="downloaded").map(w),games:m??[],jobs:n},"downloaded"),B=o?a(Dn,{children:o}):null;if(o&&!m?.length)return[a(Zs,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:B}),a("div",{children:S})]},"err")];if(!m)return[a(Zs,{title:"Your games"},"hea\
d"),a(rt,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(E=>a("div",{className:"cs-library",onDragOver:s(M=>{M.dataTransfer.types.includes("Files")&&M.preventDefault()},"onDragOver"),onDrop:s(
M=>{M.dataTransfer.types.includes("Files")&&(M.preventDefault(),!g&&M.currentTarget.contains(M.target)&&x({drop:Uf(M.dataTransfer),opener:M.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:E}),
"library");return m.length?C([a(Zs,{title:"Your games",children:[a(NN,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:S},"new")]},"head"),B?a("div",{role:"alert",children:B},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(E=>E.section!==
"downloaded").map(w),a(RN,{onNewGame:l},"new")]})]},"mine"),N,h,...A]):C([a(CN,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Dn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(j,{onClick:l,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(vy,{})]},"empty"),N,...A])}s(BN,"GamesPage");function Jy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Gr(
e.ctx,e.viaProfile,e.games.data?.games),o=Gf(e.games.data?.games);return Sy(e.viaProfile),a(BN,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{mr("games.coverRequested",{game:i,prompt:Ny}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Jy,"Games");var Zy=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Z};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
condary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${Z};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${Z};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${Z};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width:\
0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${Z}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgrou\
nd:none;
border:0;padding:0;font:600 12px/1 ${Z}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-re\
view
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${Z};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${Z};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:1\
6px}
.cs-download .dl-sources{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.cs-download .dl-sources button{display:flex;align-items:center;justify-content:center;flex:1 1 185px;gap:7px;min-height:4\
2px;
border-radius:6px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;cursor:pointer}.cs-download .dl-sources button[aria-pressed=tru\
e],
.cs-download .dl-sources button:hover{border-color:var(--ui-accent)}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-ac\
cent)
5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-\
download
.dl-browse{font:600 12px/1.2 ${Z};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-i\
tems:center;
justify-content:center;gap:8px;font:600 12px/1.4 ${Z};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);\

margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;\

display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .\
dl-label{
font:12px/1.5 ${Z}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}
.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin\

input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-do\
wnload
.dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-w\
rap:anywhere}
.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-gam\
e{
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Xy={id:"games",label:"Games",Page:Jy,css:[my,Zy,hy,fy,uy],register(e){oy(e),gy(e)},listens:{"games.removed":by},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a gam\
e: { game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player'\
s Ask Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds t\
he conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part (\
'everything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Buil\
d lets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{
"games.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a \
Codicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[td],"emulator.barActions":[Qy]}};var PN=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),tv=s(e=>new Date(e).toLocaleString(),"date"),Hf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),MN={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function nv({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?Hf(t,"commit")+" · ":"",Hf(e.length,"file"),e.some(r=>r.added||r.removed)?f(_e,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(nv,"Files");function TN({ctx:e,game:t,pull:n}){let r=xn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(D,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ht,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:tv(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(nv,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(_e,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(TN,"PullCard");function _N({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(_e,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((c,l)=>c.startsWith("## ")?a("h4",{children:c.slice(3)},l):c?a("div",{children:c},l):null)}):null,a(nv,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",Hf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((c,l)=>a("strong",{children:c.message},l)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:MN[r.kind]})]})]})}s(_N,"Review");function IN({ctx:e,act:t}){let n=we(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>ve(Qn,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(za,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(IN,"Connect");function DN({game:e,local:t}){let[n,r]=K([]),[o,i]=K(null),[c,l]=K(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
l(!0);try{if(m)i(await ve(Wo,{id:e.id,local:!0,account:m}));else{let h=await ve(hr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:tt(h,"compare game files")})}finally{l(!1)}}return s(p,"compare"),u?f(_e,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:c,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:c,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(DN,"Comparison");function ev({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:c=!1,local:l}){let d=Gr(e,"contributions",[t]),u=Bn(e),[p,m]=K(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Wo,Qn].includes(u[C].method))),[h,g]=K(""),
[x,y]=K(!1),b=d[p],k=x||!!(p&&(!b||ot(b)));I(()=>{!p||ot(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),m(null),r())},[p,
b,u]);async function v(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let E=C==="installCli",M=await Xt(e,E?Qn:Wo,E?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
M.error?g(M.error):m(M.job?.id||M.requestId)}else{let E=await ve(Wo,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});E?.ok||g(E?.error||"Try again."),r()}}catch(E){g(tt(E,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let S=n.pulls.filter(C=>C.state==="open"),A=n.pulls.filter(C=>C.state==="merged").sort((C,E)=>String(E.mergedAt).localeCompare(String(C.mergedAt))),w=n.pulls.filter(
C=>C.state==="closed"),N=s(C=>a(TN,{ctx:e,game:t,pull:C},C.number),"card"),B=f(_e,{children:[k?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!c){let C=o.filter(R=>S.some(T=>T.number===R.number)&&(R.kind!=="offline"||n.error)),E=C.filter(R=>["opened","updated"].includes(R.kind)).at(-1),M=C.filter(R=>!["opened","updated","retired",
"adopted"].includes(R.kind)),z=o.filter(R=>["synced","patch","build","retired","adopted"].includes(R.kind)),P=E&&S.find(R=>R.number===E.number);return!k&&!h&&!n.draft&&!n.setup&&!n.pending&&!P&&!M.length&&
!z.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[B,P?N(P):null,M.slice(-4).map(R=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",R.number]})," ",R.text]},
R.id)),z.map(R=>R.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{yn(e,R.text,"Patch path copied.")},children:"Show patch in folder"},R.id):a("span",{children:R.text},R.id)),o.length&&(C.length||
z.length)?a(j,{size:"inline",variant:"link",disabled:k,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!k&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!k?a(IN,{ctx:e,act:v}):null,n.draft?a(_N,{draft:n.draft,act:v,waiting:k||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!l.data?.files?.length?a("h3",{children:"No pull requests"}):null,B,!S.length&&w.length?a(j,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,S.length?f(_e,{children:[f("div",{className:"cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+tv(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:k,onClick:()=>{v("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",S.length,")"]}),S.map(N)]}):null,a(DN,{game:t,local:l},l.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
yn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,A.length?f("details",{children:[f("summary",{children:["History (",A.length,")"]}),A.map(N)]},"merged"):null,w.length?f(
"details",{children:[f("summary",{children:["Closed (",w.length,")"]}),w.map(N)]},"closed"):null]})}s(ev,"Contributions");function rv(e,t,n,r){let o=ze(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),c=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[l,d]=K(null),u=c&&l===t.id,p=we({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>ve(Wo,{id:t.id}),"queryFn"),enabled:c,refetchOnMount:"always",refetchInterval:c?5e3:!1}),m=we({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>ve(Wo,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});I(()=>{c&&!r&&i()},[t?.id,n,r,c]);let h=p.data;if(!c||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),x=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=x.some(v=>v.kind==="comment"&&g.some(S=>S.number===v.number)),b={game:t,ctx:e,data:h,unread:x,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},k=t.id+":"+n;return{header:t.install?f(_e,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(PN)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(xt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?f(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(ev,{...b,modal:!0,local:m},k)]}):null})]}):null,inline:a(ev,{...b},k)}}s(rv,"useContributions");var ov="buildDrafts",ki=new Map;function $f(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s($f,"key");function sv(e){let t=Ge(e,ov);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(sv,"history");function iv(e,t,n){if(!e.workspace||!t.persistent)return;let r=sv(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Me(e,ov,r.slice(0,20))}s(iv,"save");function av(e,t,n,r){let o=$f(e,t,n),i=ki.get(o);i&&(ki.delete(o),i.key=$f(e,r),i.persistent=!0,ki.set(
i.key,i),iv(e,i,o))}s(av,"bindDraft");function ON(e,t,n){let r=$f(e,t,n);if(!ki.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&sv(e).find(c=>c.key===r);ki.set(r,{key:r,persistent:o,value:be({text:i?.
text??"",attachments:[]})})}return ki.get(r)}s(ON,"messageDraft");function GN(e,t,n){let r=s(i=>{let c=t.value.get();t.value.set({...c,...i}),i.text!==void 0&&iv(e,t)},"change"),o=s(i=>c=>r({[i]:typeof c==
"function"?c(t.value.get()[i]):c}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let c=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:c})}finally{t.pending===n&&(t.pending=null)}}}}s(GN,"editMessage");
function lv(e,t,n){let r=ON(e,t,n);return GN(e,r,ce(r.value))}s(lv,"useMessageDraft");var Pt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Ai=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Si=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Ei({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Pt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}s(Ei,"AttachmentCh\
ip");var Ci=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var cv=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),dv=new WeakMap;function To(e,t){let n=t?t.join(","):"plain",r=dv.get(e);if(r||(r=new Map,dv.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let c=i.getImageData(0,0,o.width,o.height),l=c.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<l.length;u+=4){let p=l[u]<<16|l[u+1]<<8|l[u+2];if(p===6684416||l[u]<130&&l[u+1]>215&&l[u+2]<80)l[u+3]=0;else if(d&&cv.has(p)){let m=d[cv.get(p)];l[u]=m>>16&
255,l[u+1]=m>>8&255,l[u+2]=m&255}}i.putImageData(c,0,0)}catch{}return r.set(n,o),o}s(To,"paintSheet");function Yf(e){return e<16?0:e/2-8}s(Yf,"spriteOriginX");function Ur(e,t,n,{width:r,height:o,left:i,
top:c,scale:l,flip:d=!1}){let u=Yf(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(x+(g?8:0))*l,c+(y+(p.flipY?16:0))*l),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*l,16*l),e.restore()}}s(Ur,"drawSpriteFrame");function ud(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,c=>c==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(ud,"spriteAnimations");function Ni(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(Ni,"spriteFrameMs");function Va({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=mo(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(c=>{c.stopPropagation(),t?.(e,c.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(_o,{animate:n==="lg",loaded:i})})}s(Va,"AssetThumb");function Qf(e,t){let[n,r]=K(0);return sp(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Qf,"useSpriteTick");function LN({loaded:e,
animate:t=!1}){let n=O(null),r=ks(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,c=t&&i?i.frames:null,l=Qf(!!c,Ni(o.animSpeed)),d=c?c[l%c.length]:o.standing?.tiles,u=c?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return pe(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=m*x;h.width!==y&&(h.width=y),
h.height!==b&&(h.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let k=To(r,o.palette??null);d?.length?Ur(g,k,d,{flip:u,height:m,left:0,scale:x,top:0,width:p}):g.drawImage(k,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*x,m*x)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(LN,"SpriteImage");function _o({
loaded:e,animate:t=!1}){return e.sprite?a(LN,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(_o,"SheetFrame");function Io({asset:e}){let{state:t,asset:n}=Ot(e.path,e.version);return t===
"ok"?a(_o,{loaded:n}):null}s(Io,"AssetImage");function uv({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Va,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
uv,"AssetStrip");var Vf=new WeakMap;function ks(e,t=null){let[n,r]=K(()=>(t&&Vf.get(t))??null);return I(()=>{let o=(t&&Vf.get(t))??null;if(r(o),!e||o)return;let i=!0,c=document.createElement("img");return c.
onload=()=>{i&&(t&&Vf.set(t,c),r(c))},c.src=e,()=>{i=!1}},[e]),n}s(ks,"useImage");function pv({image:e,frame:t,scale:n}){let r=O(null);return pe(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let c=t.w*n,l=t.h*n;o.width!==c&&(o.width=c),o.height!==l&&(o.height=l),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(pv,"FrameCanvas");var pd={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var fv=/(^|\s)@([^\s@]{0,40})$/;function mv({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,c)=>f("b\
utton",{"aria-selected":c===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(l=>l.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(c),"onMouseEnter"),role:"option",type:"\
button",children:[a(FN,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:pd[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ie} draws them.`}):null]})}s(mv,"MentionPicker");function Do(e,t){let[n,r]=K(null);return I(()=>{if(!e){r(!1);
return}let o=!0;return ve(kh,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(Do,"useProjectAssets");function FN({asset:e}){let{state:t,
asset:n}=Ot(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(_o,{loaded:n}):null})}s(FN,"AssetTile");function fd(e,t,n=""){let r=ko.get(),o=r[e];ko.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(fd,"attachToBuild");function hv({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:c,stored:l=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:k,setAttachments:v,submit:S}=lv(g,x,p),[A,w]=K(
null),[N,B]=K(0),C=ce(ko)[l??""]??null,E=O(null),M=Do(A&&p?p.id:null,A?"open":"closed"),z=(A?.query??"").toLowerCase(),P=Array.isArray(M)?M.filter(_=>!z||String(_.name).toLowerCase().includes(z)||String(
_.file??"").toLowerCase().includes(z)).slice(0,8):M===!1?[]:null;I(()=>{C&&!C.used&&(ko.set({...ko.get(),[l??""]:{...C,used:!0}}),C.attach?.length&&v(_=>af(_,C.attach)),C.text&&b(_=>_.trim()?`${_.trimEnd()}\

${C.text}`:C.text),Ci(()=>E.current?.focus?.()))},[C?.seq,l]),pe(()=>{let _=E.current;_&&(_.style.height="auto",_.style.height=`${Math.min(_.scrollHeight,200)}px`)},[y]),pe(()=>{n&&w(null)},[n]);let R=s(
(_,q)=>{let W=p?fv.exec(_.slice(0,q??_.length)):null;W?(w({start:(q??_.length)-W[2].length-1,query:W[2]}),B(0)):w(null)},"track"),T=s(_=>{if(!_||!A||t)return;let q=E.current,W=q?.selectionStart??y.length,
G=`${y.slice(0,A.start)}${y.slice(W)}`.replace(/^\s+$/,"");b(G),v(ae=>af(ae,[{path:_.path,name:_.name}])),w(null),Ci(()=>{q?.focus?.(),q?.setSelectionRange?.(A.start,A.start)})},"choose"),U=s(()=>{let _=E.
current,q=_?.selectionStart??y.length,W=y.slice(0,q),G=W&&!/\s$/.test(W)?" @":"@",ae=`${W}${G}${y.slice(q)}`;b(ae),w({start:q+G.length-1,query:""}),B(0),Ci(()=>{_?.focus?.(),_?.setSelectionRange?.(q+G.
length,q+G.length)})},"openPicker"),F=s(async()=>{!y.trim()&&!k.length||t||r||(w(null),await S(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(zt,{label:`Stop ${Ie}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:c,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,A&&p&&!t?a(mv,{index:N,items:P,onHover:B,onPick:T,query:A.query}):null,k.length?a("div",{className:"cs-b-ch\
ips",children:k.map(_=>a(Ei,{item:_,disabled:t,onRemove:s(q=>v(W=>W.filter(G=>or(G)!==or(q))),"onRemove")},or(_)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(_=>{b(_.target.value),t||R(_.target.value,_.target.selectionStart)},"onChange"),onKeyDown:s(_=>{if(!t&&A&&p){let q=P?.length??0;if(_.key==="Escape"){_.preventDefault(),w(null);return}
if(q&&(_.key==="ArrowDown"||_.key==="ArrowUp")){_.preventDefault(),B(W=>(W+(_.key==="ArrowDown"?1:q-1))%q);return}if(q&&(_.key==="Enter"||_.key==="Tab")&&!_.shiftKey){_.preventDefault(),T(P[Math.min(N,
q-1)]);return}}_.key==="Enter"&&!_.shiftKey&&!_.nativeEvent?.isComposing&&(_.preventDefault(),F())},"onKeyDown"),placeholder:o,ref:E,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(zt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(zt,{label:`Stop ${Ie}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:c,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!k.length,onClick:F,type:"button",children:[
a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(hv,"BuildComposer");var zN="Quicker replies. Uses more of your plan";function gv({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=xr(e),c=yr(e),l=c.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:vt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:c.map(([d,u,p],m)=>f("button",{...Ra(c.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:l?[a("b",{children:l[1]},"b"),l[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(gv,"EffortColumn");function bv({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:c}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],zN]].map(([l,d,u,p],m)=>a("button",{...Ra(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},l))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ie} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:c,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}s(bv,"SpeedBar");var UN=560,qN=500,jN=440;function WN(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(WN,"panelArea");function xv({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:c,onEffort:l,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:x=!1}){let[y,b]=K(!1),[k,v]=Zi(e),S=O(null),A=O(null),w=i?.data,N=he(()=>rs(w),[w]),B=x?null:w,
C={model:n?.model??t?.model??B?.model??null,provider:n?.provider??t?.provider??B?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},E=he(()=>so(N),[N]),M=oa(N,C.provider),z=M?.
slug??C.provider,P=!!(w&&C.provider&&!M&&Array.isArray(w.providers)),R=x&&!i?.isError&&!i?.isPending&&!C.model&&N.length>0,T=M?.capabilities?.[C.model]??null,U=Xi(N,k,M?.slug),F=!U.needle&&U.activeTab===
z&&io(z,T),_=C.model?vt(C.model).name:"Default model",[q,W]=K(null),G=!!(q&&q.width<qN),ae=!!(q&&q.width<jN);pe(()=>{if(!y||!S.current?.getBoundingClientRect){W(null);return}let re=s(()=>{if(!S.current)
return null;let de=S.current.getBoundingClientRect().left,{start:ie,end:H,clip:V}=WN(S.current),J=Math.min(UN,H-ie-24),Ne=Math.max(ie+12-de,Math.min(0,H-12-de-J));return W(xe=>xe&&xe.left===Ne&&xe.width===
J?xe:{left:Ne,width:J}),V},"measure"),oe=re(),X=oe?Bt(re,oe):null;return window.addEventListener("resize",re),()=>{X?.(),window.removeEventListener("resize",re)}},[y]),Rr(y,S,()=>b(!1),{event:"mousedo\
wn",capture:!1,target:document,preventEscape:!0}),I(()=>{y&&(U.openTab(null),Ci(()=>A.current?.focus?.()))},[y]),I(()=>{o&&b(!0)},[o?.message]);let Y=s(re=>{b(!1),!m&&(x||re.model!==C.model||re.provider!==
z)&&c(js(C.fast,re),re)},"choose"),Q=s(()=>b(!1),"close");return f("div",{className:R?"cs-b-mp recover":"cs-b-mp",ref:S,children:[R&&f("span",{className:"cs-b-model-warning",children:[a(D,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:C.model?`${C.model} · ${M?.name??C.provider??""}`:"Model and effort",type:"button",children:R?["Choose model"]:[P?a(D,{name:"war\
ning",size:12}):a(bn,{className:"cs-b-mp-mark",letters:E.get(M?.slug)??Gu(z),slug:z}),a("span",{className:"cs-b-mp-name",children:P?`${C.provider} is signed out`:_}),P?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Xo(C.effort)}),!P&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
D,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ie} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${G?" narrow":""}${ae?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(ea,{browse:U,failed:i?.isError,known:!!w,marks:E,narrow:G,onChoose:Y,onConnect:qs(Q),onStar:v,picked:s(re=>re.model===C.model&&re.provider===z,"picked"),providers:N,search:A,stars:k,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(gv,{caps:T,disabled:m||h,narrow:G,onEffort:l,shown:C})]}),a(bv,{disabled:m||!!o,fast:C.fast,held:r,narrow:G,
onFast:s(re=>d(re,{model:C.model,provider:C.provider}),"onFast"),onManage:qs(Q),speed:F})]}):null]})}s(xv,"ModelPicker");function yv({ctx:e,stored:t,chat:n,disabled:r}){let o=ns(n?.runtime??null,!!n?.
runtime);return a(xv,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Rx(t),"onCancelConfirm"),onConfirm:s(
()=>{Tr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{Fc(t,{effort:i})},"onEffort"),onFast:s(i=>{Fc(t,{fast:i})},"onFast"),onPick:s((i,c)=>{Fc(t,{...i,fastOk:io(c.provider,c.caps)})},"onPick"),options:o,
value:n?.info??null})}s(yv,"ChatModelPicker");function Jf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(xv,{ctx:e,draft:!0,disabled:i,effortLocked:!sa(t,r),up:o,onEffort:s(c=>n({...t,
effort:c}),"onEffort"),onFast:s(c=>n({...t,fast:c}),"onFast"),onPick:s(c=>n({...t,...c}),"onPick"),options:r,value:t})}s(Jf,"DraftModelPicker");var Zf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var vv=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Xf=s((e,t,n="a file")=>r=>{let o=Pt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
HN={music:"music",sound:"sound","music sound":"music and sound"},$N=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?HN[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),YN={...Zf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:$N,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${vv(e)} guide`,`Read the ${vv(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Xf("Writing","Wro\
te"),patch:Xf("Editing","Edited"),read_file:Xf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Pt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},wv=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Zf))t===null&&wv.add(e);var em=new Set(["rom_build","web_build","web_preview","present_game"]),tm=/\.(png|gif|jpe?g|webp)$/i,
Gt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function md(e=!1){let t=new Set;return n=>{let r=Gt(n.name);return wv.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(md,"stepFilter");function en(e){let t=Gt(e.name),n=YN[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(en,"stepWords");function kv(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(Gt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(kv,"stepDetail");function Av(e,t){return typeof e!="string"||!tm.test(e)?null:Ai(e)?e.replace(/^file:\/\//,""):Si(t,e)}s(Av,"image\
Path");function Sv(e,t){return e.state!=="done"||!Gt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Av(n,t)).filter(n=>n&&qr(n)==="Playtest frame")}s(Sv,"capturedFrames");function Ev(e,t){
let n=[],r=s(o=>{let i=Av(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Ev,"stepImages");function qr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(qr,"assetKind");var VN=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Cv(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(VN)){let i=o[2].trim().replace(/^file:\/\//,""),c=Ai(i)?
i:Si(t,i);c&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:c,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Cv,"replySegments");function Qa(e,t){return e.flatMap(n=>Cv(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:qr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Qa,"replyAssets");function QN({asset:e,line:t,onOpen:n,featured:r}){let o=El(),{state:i,code:c,asset:l}=mo(e.path,e.version);if(i==="none")return ji?a(ji,c==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=l.kind==="sprite"?"Sprite":l.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${l.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${l.name} · ${l.width}×${l.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(_o,{loaded:l})}),f("span",{className:"cs-col",children:[a(
"b",{children:l.sprite?.name||l.name}),a("span",{children:`${d} · ${l.width}×${l.height}`})]})]})}s(QN,"ReplyImage");var Pn=ro(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Cv(e.text,t),i=Qa(
[e],t),c=[];return o.forEach((l,d)=>{if(l.type==="image"){let u=i.find(h=>h.path===l.path),p=a(QN,{asset:u,featured:r.includes(u.path),line:l.line,onOpen:n},`m${d}`),m=c[c.length-1];m?.images?m.images.
push(p):c.push({images:[p],key:`r${d}`})}else c.push(ji?a(ji,{text:l.text},`t${d}`):a("span",{children:l.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:c.map(l=>l?.images?a("div",{className:"\
cs-b-rimgs",children:l.images},l.key):l)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var hd=It(!1),Ki=It({aside:null,tail:null}),nm=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Mn={...Object.fromEntries(nm),presentation:"Presentation"},Ri=["style","title","cover"],gd="Approved: ",JN=new RegExp(`^${gd}(presentation|${nm.slice(1,-1).map(([,e])=>e.toLowerCase()).
join("|")})( \\(.*\\))?\\.( Skip the rest of the reviews and build the game\\.)?$`),Nv=s(e=>JN.test(e),"isApproval");function ZN(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(
n)&&!e.delegated?.includes(n));return t==="brief"&&e.shown!=="brief"?"questions":t}s(ZN,"planStep");var Ja=s((e,t)=>e.picked?.presentation?.[t]!=null?e.cards.presentation?.[t]?.[e.picked.presentation[t]]:
e.cards[t]?.options?.[e.picked?.[t]]??null,"selectedOption");function Kv({plan:e,work:t,onWork:n,decisions:r,onDecisions:o,onSheet:i}){let c=e.guided?["questions",...e.all,"build"].filter(d=>!e.delegated.
includes(d)&&!(d==="levels"&&e.approved.includes(d)&&!e.cards.levels?.options.length)).map(d=>[d,d==="level"?"Playtest":Mn[d]]):nm,l=c.findIndex(([d])=>d===ZN(e));return f("div",{className:"cs-b-pm-he\
ad",children:[a("span",{className:"cs-b-pm-tag",children:"Guided"}),a("ol",{"aria-label":"Guided steps",className:"cs-b-pm-track",children:c.map(([d,u],p)=>f("li",{"aria-current":p===l?"step":void 0,className:p<
l?"done":p===l?"now":"",children:[p<l?a(D,{name:"check",size:10}):a("i",{}),u]},d))}),o?a("button",{className:"cs-b-pm-quiet",onClick:o,"aria-pressed":r,children:"Decisions"}):null,a("button",{className:"\
cs-b-pm-quiet cs-gd-sheet-toggle",onClick:i,children:"The plan"}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}s(Kv,"PlanTrack");
function XN(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(XN,"sections");function Rv({plan:e,open:t}){let n=Ri.map(r=>[r,Ja(e,r)]).filter(([,r])=>r?.image);
return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet"+(t?" open":""),children:[a("h3",{children:"The plan"}),...XN(e.sheet).map(([r,o])=>f("div",{className:"cs-b-pm-sec",children:[a("spa\
n",{className:"cs-b-pm-eyebrow",children:r}),...o.map((i,c)=>a("p",{className:i.by,children:i.text},c))]},r)),...n.map(([r,o])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-\
eyebrow",children:Mn[r]}),a("img",{alt:o.name,src:o.image}),a("p",{className:"user",children:o.name})]},r)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Ie}`})]})]})}s(Rv,"PlanSheet");function jr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(jr,"deriveTurns");function Za(e,t){let n=[],r=[],o=[],i=null,
c=null,l=null,d=null,u=0,p=[],m=md(e.items.some(E=>E.kind==="clarify"));for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thou\
ght":"text",item:E});else if(E.kind==="tools")for(let M of E.tools){let z=Gt(M.name);z==="build_report"&&(d??=n.length);let P=z==="build_report"&&M.state!=="failed"?M.info?.report??M.report:null;P&&(u=
n.length,c=P,l=M.info?.reportedAt??M.finishedAt??M.startedAt??null),em.has(z)&&p.push(M),m(M)&&n.push({type:"step",tool:M})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",
item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&(i=E);let h=n.length;for(;i&&h>0&&n[h-1].type==="thought";)h--;let g=n.findIndex(E=>E.type!=="text"),x=c&&n.slice(u,h).some(E=>E.type==="t\
ext"),y=Math.min(g===-1?h:g,x?d:h),b=Math.max(x?u:y,n.slice(0,h).findLastIndex(E=>E.type!=="text")+1),k=n.slice(0,y),v=n.slice(b,h),S=[...n.slice(y,b),...n.slice(h)].map(E=>E.type==="text"?{type:"note",
item:E.item}:E),A=S.filter(E=>E.type==="step").map(E=>E.tool),w=[],N=[];for(let E of A){let M=Sv(E,t),z=new Map;for(let P of Ev(E,t)){let R=w.findIndex(F=>F.path===P),T=tK.test(Gt(E.name))&&(R===-1||w[R].
looked);R!==-1&&w.splice(R,1);let U={path:P,version:E.id,kind:qr(P),step:en(E)[1],at:E.startedAt??null,looked:T};w.push(U),z.set(P,U),!M.length&&!T&&U.kind==="Playtest frame"&&N.push(U)}for(let P of M)
N.push(z.get(P))}let B=p[p.length-1]??null,C=[...A].reverse().find(E=>Gt(E.name)==="present_game"&&E.state==="done")??null;return{intro:k.map(E=>E.item),outro:v.map(E=>E.item),replies:n.filter(E=>E.type===
"text").map(E=>E.item),entries:S,steps:A,prompts:r,errors:o,end:i,assets:w,frames:N,built:p.some(E=>E.state==="done"),buildFailed:B?.state==="failed"?B.info?.error??"The build failed.":null,buildState:om(
rm(e)),report:c,reportAt:l,note:C?.info?.note??null,delivery:C?.args?.unfinished?null:C?.info?.delivery??null,unfinished:hf(c?.unfinished,C?.info?.unfinished),running:A.find(E=>E.state==="running")??null}}
s(Za,"turnParts");var eK=new Set(["rom_build","web_build"]);function rm(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)eK.has(Gt(r.name))&&["done","failed","unknown"].includes(
r.state)&&(t=r);return t}s(rm,"lastCompile");function om(e){return e?e.state==="done"?"built":e.state:null}s(om,"compileState");function Bv(e){return Gt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.
sourcePath}s(Bv,"isGameBuild");function bd(e){let t=[];return e.forEach((n,r)=>{let o=rm(n),i=om(o);if(!i)return;let c=null,l=null,d=null,u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.
kind==="tools")for(let g of h.tools){Gt(g.name)==="build_report"&&g.state!=="failed"?c=g.info?.report??g.report??c:Gt(g.name)==="present_game"&&g.state==="done"&&(l=g.info?.unfinished??null);for(let x of g.
state==="failed"?[]:g.info?.images??[])qr(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),m=Nv(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:c?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!hf(c?.unfinished,l),buildRef:Bv(o)?o.info?.buildRef??
null:null,resultCall:Bv(o)?o.resultCall??null:null,thumb:u})}),t}s(bd,"buildHistory");function Pv(e){let t=om(rm(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&em.has(Gt(r.name))))}s(Pv,"turnBuilt");var tK=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function xd(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Qa(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(xd,"madeAssets");var nK={failed:"error",stopped:"debug-stop",unknown:"question"},rK=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),As=ro(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[c,l]=en(t),d=t.state==="running",u=kv(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:nK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?c:t.state==="failed"?`${c} failed`:l}),i?a("code",{className:"cs-b-tool-id",children:Gt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(uv,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Ys(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),rK);var oK=[];function Mv(e,t){let n=[],r=md(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(c=>a(As,{assets:oK,tool:c},c.id))},`s${n.length}`)),o=[])},"endRun");for(let c of e)
c.kind==="assistant"?(i(),n.push(a(Pn,{featuredPaths:[],item:c,onOpenAsset:null,root:t},`a${n.length}`))):c.kind==="tools"&&o.push(...c.tools.filter(r));return i(),n}s(Mv,"workBlocks");var sK=s(e=>e.name===Co&&(!e.args?.action||e.args.action==="spawn"),"spawns"),_v=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(sK):[]),"spawnSteps"),yd=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Tv=s((e,t)=>!!yd(e)&&yd(e).slice(0,400)===yd(t).slice(0,400),"sameGoal");function Iv(e,t,n,{found:r=null,task:o=null,result:i=null,id:c=null,origin:l=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:l,id:r?.id??c,title:yd(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Iv,"helperOf");function iK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,c=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),l=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(l.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let x=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,k=l[g]??"",v=s(N=>b?N.id===b:!r.has(N.id)&&(c.size?c.has(N.delegationId)&&(N.taskIndex==null?Tv(N.goal,k):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Tv(N.goal,k)),"matc\
hes"),S=x?null:t.find(N=>!n.has(N.id)&&v(N))??null;S&&n.add(S.id);let A=i?Pc(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:k};m.push(Iv(`${e.id}:${g}`,g,k,{found:S,task:A,result:y,id:b,origin:w,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:c,delegation:i,helpers:m}:null}s(iK,"spawnHelpers");function aK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(aK,"noticedHelper");function lK(e){let t=e.flatMap(_v).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(lK,"namedIds");function vd(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:lK(e),notices:Bc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=_v(d).reverse().map(p=>iK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),c=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Iv(`stray:${d.id}`,u,d.goal,{found:d})),l=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?c:[]],m=d.user?.notice?{...d.user.notice,helper:aK(i,d.user.notice)}:null;(p.length||m)&&l.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return l}s(
vd,"helperGroups");var cK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function wd(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&cK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(wd,"findHelper");function Dv(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Dv,
"withoutHelperSteps");var dK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function uK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(c=>c?.authenticated!==!1&&Array.isArray(
c?.models)&&c.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return dK.find(([c])=>c.test(i))?.[1]??null}s(uK,"helperProvider");var pK=s(()=>null,"NO\
NE"),Xa=It(pK);function kd(e){let n=ns(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return he(()=>{let i={model:r,provider:o};return c=>uK(c,i,Array.
isArray(n)?n:[])},[r,o,n])}s(kd,"useHelperProviders");var Ov=s(e=>Ze(Xa)(e),"useHelperProvider");var Ad={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Gv({name:e,text:t},n){let r=en({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Pt(t))?`${r} · ${t}`:r}s(Gv,"toolLine");function Lv(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Gv(t,!t.done):t?.text??""}s(Lv,"helperLine");function Fv(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Gv(n,t&&r===e.tail.length-1))}s(Fv,"helperTail");function Oo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(Oo,"helperElapsed");function zv(e,t){let n=e.map(c=>c.startedAt).filter(Boolean),r=e.map(c=>Oo(c,t)).filter(
c=>c!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(c=>c.startedAt&&Oo(c,t)!=null?c.startedAt+Oo(c,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(zv,"groupElapsed");var Bi=s(e=>e==null?"":Ys(e),"elapsedWords");function el({status:e,model:t=null}){let n=Ov(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(bn,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(el,"HelperAvatar");function fK({helper:e,now:t}){let n=Oo(e,t),r=Fv(e),o=[e.model?["Model",vt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",Bi(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,c])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:c},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(fK,"HelperCard");function Uv({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:c=Lv(e),time:l=null}){let[d,u]=K(!1),p=Ad[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(el,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),c?a("s\
pan",{className:"cs-b-hp-line",children:c}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:l??Bi(Oo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(D,{name:"chevron-right",size:12})})]}),d&&o?a(fK,{helper:e,now:t}):null]})}s(Uv,"HelperRow");function mK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(mK,"Summary");function qv({helpers:e,stored:t,picked:n=null}){let[r,o]=K(!1),i=e.some(d=>d.status==="working"),c=In(i),l=e.
map(d=>a(Uv,{helper:d,now:c,onOpen:s(()=>uf(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?l:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(el,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(mK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:Bi(zv(e,c))}),a("span",{className:"\
cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?l:[]]})}s(qv,"HelperGroup");function jv({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Uv,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>uf(n,e.helper):null,time:Vs(t),title:o})})}s(jv,"HelperNotice");function Wv({helpers:e,stored:t}){let[n,r]=K(!1),o=e.map(c=>c.id).filter(Boolean),i=s(async()=>{r(!0);try{
await zc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(Wv,"HelperWaiting");var Hv="buildHelperWidth",Sd=320,Qv=420,$v=16,Yv=s(e=>Number.isInteger(e)&&e>=Sd?e:null,"saved"),Vv=s((e,t)=>Math.round(Math.max(Sd,Math.min(e,t-Qv))),"fitWidth");function Jv(e){let[t,n]=K(()=>Yv(Ge(e,
Hv))),r=Oe((o,i=!0)=>{let c=Yv(o);n(c),i&&Me(e,Hv,c)},[]);return[t,r]}s(Jv,"useHelperWidth");var Zv=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function hK(e){let[t,n]=K({now:null,max:null});return pe(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let c=s(()=>{let l=Math.round(o.getBoundingClientRect().width),d=Math.max(Sd,i.clientWidth-Qv);n(u=>u.now===l&&u.max===d?
u:{now:l,max:d})},"read");return c(),Bt(c,o,i)},[]),t}s(hK,"useBounds");function Xv({width:e,onWidth:t}){let n=O(null),r=O(null),[o,i]=K(!1),c=hK(n),l=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":c.max??void 0,"aria-valuemin":Sd,"aria-valuenow":c.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?$v:u.key==="ArrowRight"?-$v:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=Vv(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=Vv(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:l,onPointerCancel:l})}s(Xv,"PanelEdge");var gK=2500,bK=10;function xK(e,t,n,r){let[o,i]=K([]);return I(()=>{if(!n)return;let c=!1,l=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<bK;h++){let g=await Px(e,n,d);if(c)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Ke(h).notLoaded}!c&&r&&m&&(l=setTimeout(p,
gK))},"pull");return p(),()=>{c=!0,clearTimeout(l)}},[e,t,n,r]),o}s(xK,"useHelperTranscript");function e0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Ze(Qt),c=e?.items,l=e?.helpers,d=he(()=>jr(
c??[]),[c]),u=he(()=>wd(vd(d,l),n),[d,l,n]),p=u?.status==="working",m=In(p),h=kd(e),g=xK(t,e?.runtime??null,u?.id??null,p),x=he(()=>_r(g,p).filter(S=>S.kind!=="user"),[g,p]),y=O(null),b=O(!0);if(pe(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),I(()=>{u||_c()},[u]),!u)return null;let k=Ad[u.status],v=Bi(Oo(u,m));return a(Xa.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(Xv,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(el,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${vt(u.model).name}`:"Helper"})]}),k?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:k}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:_c,type:"button",children:a(D,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
S=>{let A=S.currentTarget;b.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Mv(x,i),!p&&u.summary&&!x.some(S=>S.kind==="assistant")?a(Pn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(el,{model:u.model,status:u.status}),a("span",{children:[k,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{zc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:_c,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(e0,"HelperPanel");function t0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(t0,"Screen");function tn(e,t=!1){return!!(e?.webExport&&nc(e)||t&&e?.rom)}s(tn,"canPlayInBuild");function yK({game:e}){let[t,n]=Ar(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(t0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(yK,"PlayScreen");function Ss({game:e,state:t,onPlay:n,compact:r=!1}){let o=t==="ready",i=o?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"p\
lay",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"});return r?a("div",{className:`cs-b-pc compact ${t}`,children:i}):f("div",{className:`cs-b-pc ${t}`,
children:[a("button",{"aria-label":o?`Play ${e?.title??"the game"}`:void 0,className:"cs-b-pc-screen",disabled:!o,onClick:n,tabIndex:-1,type:"button",children:a(yK,{game:e})}),i]})}s(Ss,"PlayCard");var sm=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],vK=["Right","Left","Up","Down"],wK=/^(.*?)\s*\b(right|left|up|down)$/i,Pi=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function n0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),c=(n||[]).filter(d=>sm.some(([u])=>u===d.kind)).map(d=>i(Pi(d)));return[["This turn",[...o.keys()].filter(d=>!c.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...sm.
map(([d,u])=>[u,c.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(n0,"pieceSections");function Ed(e){let t=[];for(let n of e){let r=n.name.match(wK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",c=t.find(l=>l.name===o);c||(c={name:o,byDirection:{}},t.push(c)),c.byDirection[i]=n}return t}s(Ed,"spriteStates");var Cd=s(e=>vK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Mi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function r0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(r0,"livelyState");var o0=s(e=>sm.find(([t])=>t===e)?.[1]??null,"sectionName");function s0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(s0,"isCurrent");function Nd(e,t){let n=Ze(Qt),[r,o]=K(null);return I(()=>{if(!e){o(null);return}let i=!0;return ve(wh,{path:e,root:n},2e4).then(c=>i&&o(c?.ok?{path:e,root:n,refresh:t,answer:c}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Nd,"useAssetInfo");function i0(e,t){let n=Ze(Qt),r=wa(),[o,i]=K({}),c=e.join(`
`);return I(()=>{let l=!0;i({});let d=e.map(u=>Np(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>l&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{l=!1;for(let u of d)
u()}},[c,t,n,r]),o}s(i0,"useImages");var Wr=It(()=>{}),a0=[1,2,3,4,6,8,12,16],Kd=s(e=>a0.find(t=>t>e)??16,"zoomIn"),Rd=s(e=>[...a0].reverse().find(t=>t<e)??1,"zoomOut");function l0(e){let[t,n]=K({width:0,height:0});return pe(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Bt(o,r)},[]),t}s(l0,"useBoxSize");function c0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(c0,"fitScale");function d0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(pv,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(d0,"ImageStage");function Ti({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:c=null}){let l=O(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return pe(()=>{let p=l.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let x=To(e,i);c&&(m.globalAlpha=.28,Ur(m,x,c,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Ur(m,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,c,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:l})}s(Ti,"SpriteFrameCanvas");function kK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(Rd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(Kd(e)),"onClick"),type:"button",children:"+"})]})}s(kK,
"ZoomControl");function u0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:c,working:l,zoomable:d}){let u=O(null);return I(()=>{let p=c.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?Kd(o):Rd(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=c.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=c.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:c,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(kK,{scale:o,setZoom:i}):null,l?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ie} is working on it`})]}):null]})}s(u0,"StageViewport");function Es(e=t=>t.parentElement){let t=O(null),[n,r]=K(typeof IntersectionObserver!="function");return I(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([c])=>r(c.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(Es,"useInList");function AK({piece:e}){let{asset:t}=Ot(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Pt(e.path)})}s(AK,"PieceName");function im({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Io,{asset:e}):null})}s(im,"PieceThumb");function SK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,c]=Es();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(im,{near:c||
t,piece:e}),c||t?a(AK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Pt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(SK,"P\
ieceRow");function EK({sprite:e,state:t,position:n}){let r=Mi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,c=n===e.stateIndex;return f("button",{"aria-pressed":c,className:`cs-v-row sub${c?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Ti,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(EK,"StateRow");function p0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,c])=>[a("small",{children:i},`h:${i}`),...c.flatMap(l=>{let d=l===t,u=d&&r?.states.length>1;return[a(
SK,{noted:!!n?.[l.path],on:d&&!u,onPick:o,piece:l,sprite:d?r:null},l.key),...u?r.states.map((p,m)=>a(EK,{position:m,sprite:r,state:p},`${l.key}:${m}`)):[]]})])})}s(p0,"PieceList");var am=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],CK=["all","new","noted"],NK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],Bd=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),f0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function KK(e,t,n){let r=(e||[]).filter(o=>am.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(am.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(KK,"artFilters");function m0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(m0,"artMarks");function RK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:NK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,c]=r,l=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!l,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[c,a("i",
{children:l})]},i)})})}s(RK,"ArtRail");function h0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=Es(),c=Ze(Wr),l=Pi(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>c({assets:[l],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(Io,{asset:l}):null,...m0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(h0,"ArtTile");function BK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let c=Mi(e,Cd(e)[0]),l=c?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&l.length?a(Ti,{colors:r,
flip:c.flip,image:n,scale:d,sprite:t,tiles:l[o%l.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(BK,"StateTile");function PK({asset:e,awake:t}){let n=Ze(Wr),r=Pi(e),
[o,i]=K(t);t&&!o&&i(!0);let c=Nd(o?e.path:null,e.modifiedAt),{asset:l}=Ot(t?r.path:null,r.version),d=ks(l?.dataUrl,l),u=c?.sprite??null,p=he(()=>Ed(ud(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),h=Qf(m,Ni(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(BK,{colors:c?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},x)):a(h0,{asset:e,awake:t})})}s(PK,"SpriteSet");function MK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=Es();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...m0({fresh:n,noted:r})]},"name"),i?a(PK,{asset:e,awake:t},"states"):null]})}s(MK,"SpriteRow");function Pd({game:e,notes:t,
since:n}){let r=Do(e?.id,e?.sourceDigest),[o,i]=K("all"),[c,l]=Es(()=>null),d=O(null),u=KK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:l,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:c,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(RK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:am.
flatMap(([h,g])=>{let x=u[o].filter(y=>y.kind===h);return x.length?[CK.includes(o)?a("small",{children:g},`h:${h}`):null,...x.map(y=>a(h==="sprite"?MK:h0,m(y),y.path))]:[]})})]}):null]})}s(Pd,"ArtCard");var TK={...xa,"D-pad":["←","↑","↓","→"]},_K="ABCDEFGHIJKL",g0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),b0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function IK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:g0(TK[t.button]??[])}),a("td",{children:g0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(IK,"Controls");function lm({brief:e,inline:t}){
return f("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[t?null:a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),t?null:a("h3",{children:e.title}),a("p",{children:e.summary}),b0("How i\
t plays",a("ul",{children:e.plays.map((n,r)=>a("li",{children:n},r))})),e.controls.length?b0("Controls",a(IK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.
flatMap((n,r)=>[a("dt",{children:n.name},`n${r}`),a("dd",{children:n.text},`t${r}`)])}):null]})}s(lm,"BriefCard");function DK({image:e}){let[t,n]=K([]);return I(()=>{if(!e)return;let r=document.createElement(
"img");return r.onload=()=>{let o=document.createElement("canvas");o.width=160,o.height=144;let i=o.getContext("2d");if(!i)return;i.imageSmoothingEnabled=!1,i.drawImage(r,0,0,160,144);let c=i.getImageData(
0,0,160,144).data,l=new Map;for(let d=0;d<c.length;d+=4){let u="rgb("+c[d]+","+c[d+1]+","+c[d+2]+")";l.set(u,(l.get(u)??0)+1)}n([...l].sort((d,u)=>u[1]-d[1]).slice(0,8).map(([d])=>d))},r.src=e,()=>{r.
onload=null}},[e]),a("span",{className:"cs-gd-palette",children:t.map(r=>a("i",{style:{background:r}},r))})}s(DK,"Palette");function OK({stage:e,option:t}){return t.image?e==="cover"?a(Wt,{disabled:!0,
image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image,style:e==="levels"?void 0:{aspectRatio:"160 / 144",objectFit:"contain"}}):a("span",{children:"Preview un\
available"})}s(OK,"Picture");function cm({stage:e,options:t,pick:n,onPick:r,inline:o}){let i=!!r;return f("div",{className:"cs-b-pm-card",children:[o?null:a("span",{className:"cs-b-pm-eyebrow",children:Mn[e]}),
a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((c,l)=>f(i&&e!=="cover"?"button":"div",{role:i&&e==="cover"?"button":void 0,tabIndex:i&&e==="cover"?0:void 0,onKeyDown:i&&e===
"cover"?d=>{["Enter"," "].includes(d.key)&&(d.preventDefault(),r(l))}:void 0,"aria-pressed":i?n===l:void 0,className:`cs-b-pm-shot${i&&n===l?" pick":""}`,onClick:i?()=>r(l):void 0,type:i?"button":void 0,
children:[a(OK,{option:c,stage:e}),f("b",{children:[i?a("span",{className:"cs-b-pm-letter",children:_K[l]}):null,c.name]}),o&&e==="style"?a(DK,{image:c.image}):null,o&&n===l?a(D,{name:"check",size:15}):
null,c.note?a("span",{children:c.note}):null]},l))})]})}s(cm,"OptionsCard");function GK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria\
-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Mn[e].toLowerCase()} and skip the re\
st?`}),a("ul",{children:t.map(o=>f("li",{children:[a("i",{}),Mn[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,
type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(GK,"SkipDialog");function x0({plan:e,ready:t,notes:n,
onApprove:r,onNotes:o}){let[i,c]=K(!1),l=e.shown,d=e.all.slice(e.all.indexOf(l)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Mn[l]}),a("span",{className:"cs-grow"}),d.length?
a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>c(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===
1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(GK,{onCancel:s(()=>c(!1),"onCancel"),onSkip:s(
()=>{c(!1),r(!0)},"onSkip"),rest:d,stage:l}):null]})}s(x0,"ReviewBar");function tl({tuning:e,onEdit:t}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"\
Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((n,r)=>[a("dt",{children:n.name},`n${r}`),a("dd",{children:t?a("button",{type:"button",onClick:s(()=>t(n),"onClick"),children:n.value}):n.
value},`v${r}`)])})]})}s(tl,"LevelCard");function y0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let c=e.shown,l=e.cards[c]??{};return c==="brief"?l.title?a(lm,{brief:l}):null:c==="art"?a(Pd,{game:t,
notes:o,since:i}):c==="level"?l.tuning?.length?a(tl,{tuning:l.tuning}):null:l.options?.length?a(cm,{onPick:Ri.includes(c)?r:null,options:l.options,pick:n,stage:c}):null}s(y0,"StageCard");function v0({
children:e,follow:t}){let n=O(null);return I(()=>{let r=n.current,o=r?.closest(".cs-b-tx");if(!t||!o||typeof ResizeObserver!="function"){r?.scrollIntoView?.({block:"end"});return}let i=r.offsetHeight;
o.scrollTop=o.scrollHeight;let c=new ResizeObserver(()=>{let l=r.getBoundingClientRect().top+i;i=r.offsetHeight,l<=o.getBoundingClientRect().bottom+2&&(o.scrollTop=o.scrollHeight)});return c.observe(r),
()=>c.disconnect()},[t]),a("div",{className:"cs-b-pm-tail",ref:n,children:e})}s(v0,"PlanTail");var LK={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function FK(e){return e.notes.split(" ").map(t=>{let[n,r]=t.split(":"),o=12*(1+Number(n.at(-1)))+LK[n[0]]+Number(n.includes("#"));return{hz:n==="-"?0:440*2**((o-69)/
12),duration:Number(r)*e.ticksPerRow/60}})}s(FK,"sequence");function w0({kind:e,options:t,pick:n,choose:r}){let o=O(null),[i,c]=K(null);function l(){let u=o.current;u&&(o.current=null,clearTimeout(u.timer),
u.context.close())}s(l,"stop"),I(()=>l,[]);function d(u,p){if(l(),c(null),u!==i)try{let m=new AudioContext;o.current={context:m};let h=m.currentTime,g=h;for(let{hz:x,duration:y}of p){if(x){let b=m.createOscillator(),
k=m.createGain();b.type="square",b.frequency.value=x,k.gain.setValueAtTime(0,g),k.gain.linearRampToValueAtTime(.06,g+.003),k.gain.linearRampToValueAtTime(0,g+y),b.connect(k).connect(m.destination),b.start(
g),b.stop(g+y)}g+=y}c(u),o.current.timer=setTimeout(()=>{l(),c(null)},(g-h)*1e3)}catch{l(),L.notify({kind:"error",message:"Audio preview unavailable."})}}return s(d,"play"),f("div",{className:"cs-gd-s\
ound",children:[t.map((u,p)=>{let m=FK(u),h=i===p,g=m.reduce((x,y)=>x+y.duration,0);return f("div",{className:"cs-gd-row",children:[a("button",{"aria-label":(h?"Stop ":"Play ")+u.name,onClick:()=>d(p,
m),children:a(D,{name:h?"debug-stop":"play"})}),f("button",{"aria-pressed":n===p,onClick:()=>r(p),children:[u.name,a("span",{className:"cs-gd-wave",children:m.map(({hz:x,duration:y},b)=>a("i",{style:{
flex:y,height:x?Math.min(32,Math.sqrt(x)):2}},b))}),g.toFixed(1),"s ",n===p&&a(D,{name:"check"})]})]},p)}),a("button",{"aria-pressed":n==="off",onClick:()=>{l(),c(null),r("off")},children:e==="music"?
"No music":"No sound effects"})]})}s(w0,"Sound");function k0({path:e,previous:t,current:n,game:r,review:o,onStale:i,onClose:c}){let l=Ze(Qt),{asset:d,state:u}=Ot(e,"kept:"+t.id),[p,m]=K(!1);async function h(){m(!0);try{let g={game:r.id,stored:r.session?.
storedId,review:o,current:n.versionId,digest:n.digest},x=await ve(Cl,{path:e,root:l,version:t.id,guided:g},2e4);if((x?.code==="CONFLICT"||x?.code==="MISSING")&&(ls(e,n.path),await i()),!x?.ok)throw new Error(
x?.error??"Could not restore this image.");ls(e,x.path),c()}catch(g){L.notify({kind:"error",message:g.message}),m(!1)}}return s(h,"restore"),f("div",{className:"cs-gd-compare cs-grow",children:[f("but\
ton",{type:"button",disabled:!d||p,onClick:h,children:[d?a("img",{alt:"Original",src:d.dataUrl}):u==="none"?"Original unavailable":"Loading…","Keep original"]}),f("button",{type:"button",disabled:p,
onClick:c,children:[a("img",{alt:"Revision",src:n.dataUrl}),"Keep revision"]})]})}s(k0,"CompareVersions");function A0({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=i0(o,`scene:${r}`),c=O(null),l=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return pe(()=>{let u=c.current,p=u?.getContext?.("2d");if(!p)return;u.width=l*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let x=(Number(h.x)||0)*8-Yf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Ur(p,To(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:x*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,l,d]),a("canvas",{className:"cs-v-px",ref:c})}s(A0,"SceneCanvas");function S0({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(S0,"CoverInGame");var zK=[["½×",.5],["1×",1],["2×",2]];function E0({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(E0,"HintBar");function dm({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[c,l]=K(n),d=s(async()=>{!t&&await i(c.trim())&&l("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>l(u.target.value),"onChange"),placeholder:o,ref:r,value:c}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(dm,"NoteBar");function UK({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),c=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(c*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(UK,"Scrubber");function C0({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:c,onStep:l}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>l(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>l(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(UK,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:zK.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>c(u),"onClick"),type:"button",children:d},d))})]})}s(C0,"PlaybackBar");var Wn={width:160,height:144};function N0({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:c}){let l=O(null),{asset:d}=Ot(e.path,e.version),u=ks(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return pe(()=>{let h=l.current,g=h?.getContext?.("2d");if(g&&(h.width=Wn.width*c,h.height=Wn.height*c,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Wn.width,Wn.height,
0,0,Wn.width*c,Wn.height*c),n&&i)){let x=Math.floor((Wn.width-p)/2),y=Math.floor((Wn.height-m)/2);Ur(g,To(n,r),i,{flip:o?.flip,height:m,left:x*c,scale:c,top:y*c,width:p})}},[u,n,i,o,c,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:l})})}s(N0,"OnBackground");function qK({background:e,on:t,onPick:n}){let[r,o]=Es();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(im,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(qK,"BackgroundChoice");function K0({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(qK,{background:r,on:r===t,onPick:n},r.key))]})}s(K0,"BackgroundStrip");var jK={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function R0(e,t,n){let r=O(e);r.current=e,I(()=>{let o=s(i=>{let c=i.target;if(n&&!n.current?.contains(c)||i.ctrlKey||i.metaKey||i.altKey)return;if(i.key==="Escape"){i.preventDefault(),c===t.
current?c.blur():r.current.close();return}let[l,d]=jK[i.key]??[],u=l?r.current[l]:null;!u||/^(TEXTAREA|INPUT|SELECT)$/.test(c?.tagName??"")||i.key===" "&&c?.closest?.("button")||(i.preventDefault(),u(
d))},"onKey");return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[n])}s(R0,"usePopupKeys");var lr="On a background";function Md({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Md,"Segment");function Td({inline:e=!1,review:t,onStale:n,assets:r,index:o,state:i=null,opener:c,chat:l,game:d,notes:u,onNotes:p,
onSend:m,onClose:h}){let g=Do(d?.id,d?.sourceDigest),x=l?.lastAssetChange,[y,b]=K(()=>({last:x,paths:new Set}));x&&y.last!==x&&b({last:x,paths:new Set(y.paths).add(x.path)});let k=he(()=>n0(r,r[o],g,y.
paths),[r,o,g,y.paths]),v=k.flatMap(([,Te])=>Te),[S,A]=K(()=>({key:`turn:${r[o].path}`,path:r[o].path,version:r[o].version,state:i})),w=v.find(Te=>Te.key===S.key)??v.find(Te=>Te.path===S.path)??null,N=S.
path,{state:B,asset:C}=Ot(N,y.paths.has(N)?null:S.version),E=ks(C?.dataUrl,C),M=[l?.lastCompleteAt??0,wa()].join(":"),z=Nd(N,M),P=z?.kind??(C?.sprite?"sprite":C?.kind)??"image",R=P==="sprite"?z?.sprite??
null:null,T=he(()=>Ed(ud(R)),[R]),U=z?.scenes??[],F=v.filter(Te=>Te.kind==="background"),_=P==="sprite"?["Alone",...R&&F.length?[lr]:[],...U.length?["In game"]:[]]:P==="cover"?["Image","In game"]:P===
"background"?["Image",...U.length?["In game"]:[]]:[],[q,W]=K(null),G=_.includes(q)?q:_[0]??"Image",[ae,Y]=K(null),[Q,re]=K(null),[oe,X]=K(0),[de,ie]=K(!0),[H,V]=K(1),[J,Ne]=K("fit"),[xe,We]=K(null),[ge,
ue]=K(0),ee=O(null),le=O(null),Ee=O(null),je=l0(Ee),He=T[ae]??T.find(Te=>Te.name===S.state)??T[r0(T)]??null,Ue=Cd(He),$e=Ue.includes(Q)?Q:Ue[0]??"",se=Mi(He,$e),ye=se?.frames??[],Re=ye.length?oe%ye.length:
0,Ce=(G==="Alone"||G===lr)&&ye.length>1,Qe=G==="Alone"&&ye.length>1,lt=z?.palette?.colors??null,Be=F.find(Te=>Te.key===xe)??F[0]??null,qe=U[ge]??U[0]??null,Pe=l?.assetChange?.path===N,Tt=!!p,_t=s0(C,z),
[Kt,Et]=K(null),te=e&&_t?z.versions[z.versions.findIndex(Te=>Te.current)-1]:null,Le=te&&Kt===N,Je=_t&&(Tt||!!(m&&Sf(l))),Xe=w?.name??C?.name??Pt(N),wt=R?.name||Xe,fn=P==="sprite"?[wt,T.length>1?He?.name:
""].filter(Boolean).join(" "):Xe;I(()=>{W(null),Ne("fit"),X(0),Y(null),ue(0),ie(!0)},[N,S.version]),I(()=>X(0),[ae,$e]),I(()=>{if(!Ce||!de)return;let Te=setInterval(()=>X(Ui=>(Ui+1)%ye.length),Ni(R?.animSpeed)/
H);return()=>clearInterval(Te)},[Ce,de,ye.length,R?.animSpeed,H]),pe(()=>{let Te=c??document.activeElement,Ui=ee.current;return Ui?.focus({preventScroll:!0}),()=>{let qi=document.activeElement;Te?.isConnected&&
(Ui?.contains(qi)||qi===document.body)&&Te.focus({preventScroll:!0})}},[c]);let me=[E?.naturalWidth??0,E?.naturalHeight??0,48];G===lr?me=[Wn.width,Wn.height,48]:G==="In game"&&qe?me=[(Number(qe.width)||
20)*8,(Number(qe.height)||18)*8,48]:se&&(me=[R.canvasWidth,R.canvasHeight,140]);let et=J==="fit"?c0(je,...me):J,pr=G!=="In game"||P!=="cover",Yn=s(Te=>{W(Te),Ne("fit")},"showView"),dt=s(Te=>A({key:Te.
key,path:Te.path,version:Te.version}),"pick"),sn=s(Te=>dt(v[(v.indexOf(w)+Te+v.length)%v.length]),"stepPiece"),ah=s(Te=>{ie(!1),X((Re+Te+ye.length)%ye.length)},"stepFrame"),zi=v.length>1&&w;R0({background:_.
includes(lr)?()=>Yn(G===lr?"Alone":lr):null,close:h,note:Je?()=>le.current?.focus():null,piece:zi?sn:null,play:Ce?()=>ie(Te=>!Te):null,side:Qe?ah:zi?sn:null,zoom:pr?Te=>Ne(Te>0?Kd(et):Rd(et)):null},le,
e?ee:null);let no;B==="loading"||!E&&B!=="none"?no=a("span",{className:"cs-b-th lg loading"}):E?G===lr?no=a(N0,{animation:se,background:Be,colors:lt,image:E,scale:et,sprite:R,tiles:ye[Re]}):G==="In ga\
me"&&P==="cover"?no=a(S0,{game:d,image:E}):G==="In game"&&qe?no=a(A0,{highlight:R?.id??null,refresh:M,scale:et,scene:qe}):se?no=a(Ti,{colors:lt,flip:se.flip,image:E,scale:et,sprite:R,tiles:ye[Re]}):no=
a(d0,{image:E,scale:et}):no=a("p",{className:"cs-small",children:"This picture could not be loaded."});let kl=null;G==="In game"&&P!=="cover"&&U.length>1?kl=a(Md,{labels:U.map(Te=>Te.name),onPick:ue,value:U.
indexOf(qe)}):G!=="In game"&&Ue.length>1&&(kl=a(Md,{labels:Ue,onPick:s(Te=>re(Ue[Te]),"onPick"),value:Ue.indexOf($e)}));let lh=G!=="In game"&&T.length>1?a(Md,{className:"cs-v-states",labels:T.map(Te=>Te.
name||wt),onPick:Y,value:T.indexOf(He)}):null,dS=s(Te=>{let{[N]:Ui,...qi}=u;return p(Te?{...qi,[N]:{name:Xe,text:Te}}:qi),e&&h(),!1},"saveNote");return a("div",{className:e?"cs-gd-viewer":"cs-b-dim",onClick:e?
void 0:h,children:f("div",{"aria-label":fn,"aria-modal":e?void 0:"true",className:"cs-v",onClick:s(Te=>Te.stopPropagation(),"onClick"),ref:ee,role:e?"region":"dialog",tabIndex:-1,children:[f("div",{className:"\
cs-v-top",children:[a("span",{className:"cs-v-crumb",children:P==="sprite"?`Sprites / ${wt}`:o0(P)??pd[P]??"Image"}),a("h2",{className:"cs-v-name",title:N,children:fn}),a("span",{className:"cs-grow"}),
te?a("button",{type:"button",className:"cs-v-b",onClick:s(()=>Et(Le?null:N),"onClick"),children:Le?"Back":"Compare"}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:h,type:"button",children:a(
D,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(p0,{notes:u,onPick:dt,sections:k,selected:w,sprite:R&&T.length?{colors:lt,direction:$e,image:E,info:R,onState:Y,stateIndex:T.indexOf(
He),states:T}:null}),f("div",{className:"cs-v-main",children:[_.length>1||kl||lh?f("div",{className:"cs-v-views",children:[_.length>1?a(Md,{labels:_,onPick:s(Te=>Yn(_[Te]),"onPick"),value:_.indexOf(G)}):
null,lh,a("span",{className:"cs-grow"}),kl]}):null,Le?a(k0,{path:N,previous:te,current:C,game:d,review:t,onStale:n,onClose:h},`compare:${N}`):a(u0,{dark:G===lr,frameTag:Qe?`Frame ${Re+1} / ${ye.length}`:
null,onStep:zi?sn:null,scale:et,setZoom:Ne,stageRef:Ee,working:Pe,zoomable:pr,children:no}),G===lr?a(K0,{backgrounds:F,onPick:s(Te=>We(Te.key),"onPick"),picked:Be}):null,Qe?a(C0,{frame:Re,frames:ye.length,
onFrame:s(Te=>{ie(!1),X(Te)},"onFrame"),onPlaying:ie,onSpeed:V,onStep:ah,playing:de,speed:H}):null,Tt?a(dm,{action:"Save note",disabled:!Je,initial:u[N]?.text??"",inputRef:le,onSubmit:dS,placeholder:"\
Note on this piece"},N):a(dm,{action:"Send",disabled:!Je,inputRef:le,onSubmit:s(Te=>!!Te&&m(Te,Te,[{path:N,name:C?.name??Pt(N)}]),"onSubmit"),placeholder:"Ask for a change"},N),a(E0,{hints:[zi?["↑ ↓",
"Pieces"]:null,Qe?["← →","Frames"]:zi?["← →","Pieces"]:null,Ce?["Space","Play"]:null,pr?["+ −","Zoom"]:null,_.includes(lr)?["B","Background"]:null,Je?["N",Tt?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(Td,"AssetPopup");function cr({label:e,title:t,children:n,actions:r,compact:o=!1,hidden:i=!1}){return f("section",{hidden:i,"aria-label":o?t:void 0,className:"cs-gd-review"+(o?" cs-gd-playing":""),children:[!o&&f("head\
er",{children:[a("div",{className:"cs-gd-meta",children:e}),a("h2",{children:t})]}),n,r&&a("footer",{className:"cs-b-pm-review",children:r})]})}s(cr,"Card");function Hn({disabled:e,onClick:t,children:n}){
return f("button",{type:"button",className:"go",disabled:e,onClick:t,children:[n,a(D,{name:"triangle-right",size:15})]})}s(Hn,"Primary");function B0({items:e,current:t,onPick:n}){return a("div",{className:"\
cs-gd-tabs",children:Object.entries(e).map(([r,o])=>a("button",{type:"button","aria-pressed":r===t,onClick:()=>n(r),children:o},r))})}s(B0,"Tabs");var Go=s(e=>e==="level"?"Playtest":Mn[e],"name"),_d={
music:"Music",effects:"Sound effects"};function WK({plan:e,change:t,back:n,onRevisit:r}){let[o,i]=K(null),c=e.all.slice(e.all.indexOf(o)+1).filter(d=>e.cards[d]||e.delegated.includes(d)),l=e.approved.
filter(d=>d!=="levels"||e.cards.levels?.options?.length);return a(cr,{label:"Guided",title:o?"Revisit "+Go(o)+"?":"Your decisions",actions:f(_e,{children:[a("button",{onClick:o?()=>i(null):n,children:o?
"Cancel":"Back"}),a("span",{className:"cs-grow"}),o&&a(Hn,{onClick:()=>r(o),children:"Reopen review"})]}),children:o?f("div",{children:[a("div",{className:"cs-gd-meta",children:"Review again"}),[o,...c].
map(d=>a("div",{className:"cs-gd-row",children:Go(d)},d))]}):a("div",{children:l.map(d=>{let u=e.cards[d],p=d==="presentation"?["title","cover"]:[d];return f("div",{className:"cs-gd-row",children:[Go(
d),a("span",{className:"cs-grow"}),p.map(m=>{let h=Ja(e,m);return h?f("span",{children:[h.image&&a("img",{alt:"",src:h.image}),h.name]},m):null}),d==="brief"&&u.title,d==="art"&&Object.entries(e.audio).
map(([m,h])=>a("span",{children:h==="off"?"No "+_d[m].toLowerCase():u.sounds[m][h].name},m)),d==="level"&&u.tuning?.map(m=>m.value).join(" · "),t&&a("button",{onClick:()=>i(d),children:"Revisit"})]},
d)})})})}s(WK,"Decisions");function HK({later:e,skip:t,save:n,back:r}){let[o,i]=K(t);return a(cr,{label:"Game brief",title:"Choose your reviews",actions:f(_e,{children:[a("button",{onClick:()=>i([]),children:"\
Review all"}),a("span",{className:"cs-grow"}),a("button",{onClick:r,children:"Cancel"}),a(Hn,{onClick:()=>n(o),children:"Save choices"})]}),children:a("div",{children:e.map(c=>f("div",{className:"cs-g\
d-row",children:[Go(c),a("span",{className:"cs-grow"}),a("div",{className:"cs-gd-toggle",children:["Review","HermRetro"].map((l,d)=>a("button",{"aria-pressed":o.includes(c)===!!d,onClick:()=>i([...o.filter(
u=>u!==c),...d?[c]:[]]),children:l},l))})]},c))})})}s(HK,"Preferences");function P0({plan:e,game:t,chat:n,since:r,notes:o,setNotes:i,onSave:c,onStale:l,onApprove:d,onRevisit:u,decisions:p,closeDecisions:m,
send:h,playing:g,onPlay:x}){let y=e.shown,[b,k]=K(""),[v,S]=K({}),A=e.delegated,[w,N]=K(null),[B,C]=K({}),[E,M]=K(y==="presentation"?"title":"art"),[z,P]=K(""),R=s(()=>k(""),"back"),T=e.all.slice(e.all.
indexOf(y)+1),U=T.filter(ue=>!A.includes(ue)),F=y==="brief",_=y==="presentation",q=y==="art",W=y==="level",G=e.cards[y],ae=Object.keys(_d).filter(ue=>G.sounds?.[ue]?.length),Y=_?["title","cover"]:y===
"style"?["style"]:[],Q=_?v:v.style??null,re=Y.every(ue=>v[ue]!=null)&&ae.every(ue=>B[ue]!=null),oe=Object.keys(o).length,X=s((ue=!1,ee=!1)=>d({pick:Q,rest:ue,delegate:ee,audio:B}),"approve");if(p)return a(
WK,{plan:e,change:!oe,back:m,onRevisit:u});if(b==="preferences")return a(HK,{later:T,skip:A,back:R,save:c});if(b==="finish")return a(cr,{label:Go(y),title:"Approve and finish the game?",actions:f(_e,{
children:[a("button",{onClick:R,children:"Cancel"}),a("span",{className:"cs-grow"}),a(Hn,{onClick:()=>X(!0),children:"Approve and build"})]}),children:f("div",{children:[a("div",{className:"cs-gd-meta",
children:"Approve now"}),f("div",{className:"cs-gd-row",children:[Go(y)," ",a(D,{name:"check"})]}),a("div",{className:"cs-gd-meta",children:"HermRetro decides"}),T.map(ue=>a("div",{className:"cs-gd-ro\
w",children:Go(ue)},ue))]})});if(b==="change")return a(cr,{label:Go(y),title:"Request changes",actions:f(_e,{children:[a("button",{onClick:R,children:"Cancel"}),a("span",{className:"cs-grow"}),a(Hn,{disabled:!z.
trim(),onClick:()=>h(z.trim()),children:"Send"})]}),children:a("textarea",{"aria-label":"Requested changes",autoFocus:!0,value:z,onChange:ue=>P(ue.target.value)})});let de=s(()=>k("change"),"change"),
ie=_?Y.find(ue=>ue!==E&&v[ue]==null):q?ae.find(ue=>ue!==E&&B[ue]==null):null,H=_?v[E]!=null:E==="art"||B[E]!=null,V=E==="art"?y:E,J=F?a(lm,{brief:G,inline:!0}):q?f(Wr.Provider,{value:N,children:[ae.length>
0&&a(B0,{items:{art:"Game art",...Object.fromEntries(ae.map(ue=>[ue,_d[ue]]))},current:E,onPick:M}),E==="art"?a(Pd,{game:t,notes:o,since:r}):a(w0,{kind:E,options:G.sounds[E],pick:B[E],choose:ue=>C({...B,
[E]:ue})},E)]}):W?!g&&f("div",{children:[tn(t)&&a("button",{onClick:x,children:"Play"}),a(tl,{tuning:G.tuning,onEdit:ue=>{P("Change "+ue.name+" from "+ue.value+" to "),de()}})]}):f("div",{children:[_&&
a(B0,{items:{title:"Title screen",cover:"Cartridge"},current:E,onPick:M}),a(cm,{stage:V,options:_?G[E]:G.options,pick:v[V],inline:!0,onPick:Y.length?ue=>S({...v,[V]:ue}):null})]}),Ne=F?"Game brief":_?
"Presentation":W?"Playtest":t?.title??e.cards.brief?.title,xe=F?G.title:_?t?.title??e.cards.brief?.title:W?"First level":{art:"Game art",style:"Art style",levels:"Level layouts"}[y],We=ie?"Choose "+(_d[ie]?.
toLowerCase()??ie):_?"Approve both":F?"Approve brief":y==="style"&&Q!=null?"Use "+G.options[Q].name:"Approve",ge=a(cr,{hidden:!!w,label:Ne,compact:W&&g,title:xe,actions:oe?f(_e,{children:[a("button",{
onClick:()=>{let[ue,ee]=Object.entries(o)[0];N({assets:[{path:ue,name:ee.name}],index:0})},children:"View note"}),a("span",{className:"cs-grow"}),f(Hn,{onClick:()=>h(Bd(o)),children:["Send ",oe," ",oe===
1?"note":"notes"]})]}):f(_e,{children:[Y.length||q&&E!=="art"?a("button",{onClick:()=>h("Show new "+(_||q?E:y)+" options for this review."),children:"New options"}):a("button",{onClick:de,children:F?"\
Edit brief":"Request changes"}),a("span",{className:"cs-grow"}),F&&a("button",{onClick:()=>k("preferences"),children:"Reviews"}),!F&&a("button",{onClick:()=>X(!1,!0),children:"Decide for me"}),U.length>
0&&a("button",{disabled:!re,onClick:()=>k("finish"),children:"Finish for me"}),a(Hn,{disabled:ie?!H:!re,onClick:()=>ie?M(ie):X(),children:We})]}),children:J});return f(_e,{children:[ge,w&&a(Td,{...w,chat:n,
game:t,notes:o,onStale:l,review:e.review,onNotes:i,inline:!0,onClose:()=>N(null)})]})}s(P0,"GuidedReview");var $K={done:"Done",now:"Building",next:"Next"};function um(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?en(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(um,"doing");function YK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Sr,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[tn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Ln,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(YK,"Ready");function M0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:c}){let l=e.tasks,
d=l.filter(u=>u.state==="done").length;return!n&&o&&l.length&&d===l.length?a(YK,{ctx:r,game:o,hardwareOn:i,onPlay:c}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),l.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${l.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${l.length?Math.max(6,Math.round(100*(d+.5)/l.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:l.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:um(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:$K[u.state]})]},p))})]})}s(M0,"BuildProgress");function VK({ctx:e,game:t,hardwareOn:n,onPlay:r,onShowGames:o,plan:i}){let c=Ja(i,"title"),l=Object.entries(t.card?.controls??{}).filter(([,d])=>typeof d=="string"&&d.trim());return a(cr,{label:"Ready\
 to play",title:t.title,actions:f(_e,{children:[a("button",{onClick:o,children:"Show in Games"}),a(Ln,{name:"build.gameActions",props:{ctx:e,game:t,busy:!1}}),a("span",{className:"cs-grow"}),a(Ln,{name:"\
emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}}),tn(t)&&a(Hn,{onClick:r,children:"Play"})]}),children:f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Sr,{disabled:!0,game:t,label:t.
title,title:t.title}),c?.image&&a("img",{alt:c.name,src:c.image}),a("dl",{className:"cs-b-pm-rows",children:l.flatMap(([d,u])=>[a("dt",{children:a("kbd",{children:d})},d),a("dd",{children:u},d+"-actio\
n")])})]})})}s(VK,"Ready");function QK({game:e,tasks:t}){let n=Do(e?.id,e?.sourceDigest),r=n&&n.find(o=>o.kind==="sprite");return f("div",{className:"cs-gd-meter",children:[r&&a(Io,{asset:Pi(r)}),t.length?
t.map((o,i)=>a("i",{className:o.state},i)):a("i",{className:"now"})]})}s(QK,"Meter");function T0(e){let{game:t,plan:n,chat:r,busy:o,builds:i,work:c,onWork:l,onPlay:d,send:u,stop:p}=e,{tasks:m}=n,h=m.filter(
y=>y.state==="done").length,g=t?.state==="failed"||i.at(-1)?.state==="failed"||m.some(y=>y.state==="failed");if(!o&&n.delivered&&t?.state==="ready")return a(VK,{...e});let x=o?"Building "+(t?.title??n.
cards.brief?.title??"the game"):g?"Build failed":"Build paused";return f(cr,{label:m.length?"Build · "+h+" of "+m.length:"Build",title:x,actions:f(_e,{children:[a("button",{onClick:l,children:c?"Hide\
 details":g?"Show log":"Show details"}),a("span",{className:"cs-grow"}),!o&&tn(t)&&a("button",{onClick:d,children:"Play last build"}),o?a("button",{onClick:p,children:"Stop"}):a(Hn,{onClick:()=>u(g?"F\
ix the failed build and retry.":"Continue building my game."),children:g?"Fix and retry":"Continue"})]}),children:[a(QK,{game:t,tasks:m}),a("ul",{className:"cs-b-pm-jobs",children:m.map((y,b)=>f("li",
{className:y.state,children:[a("div",{children:y.name}),y.state==="done"&&a(D,{name:"check",size:14}),a("em",{children:y.state==="now"?o?um(r):g?"Failed":"Paused":y.state})]},b))})]})}s(T0,"GuidedBuil\
d");var pm=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function _0({questions:e,onSend:t}){let[n,r]=K(0),[o,i]=K(()=>e.map(()=>"")),c=O(null),l=n===e.length-1;I(()=>{c.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),l?t(pm(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:c,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:l?"Send":"Next"})]})]})}s(_0,"QuestionForm");function I0({plan:e,send:t}){let[n,r]=K(0),[o,i]=K([]),[c,l]=K([]),d=O(null),u=e.choices?.[n]??[],p=u.length,m=c[n],h=n===e.questions.length-1,g=o[n]??"";function x(b,k){let v=o.slice();v[n]=k,i(v);let S=c.
slice();S[n]=b,l(S)}s(x,"choose");function y(b){let k=o.slice();k[n]=b,i(k),h?t(pm(e.questions,k)):r(n+1)}return s(y,"next"),I(()=>{d.current?.querySelector("textarea, button")?.focus({preventScroll:!0})},
[n]),a(cr,{label:"Question "+(n+1)+" of "+e.questions.length,title:e.questions[n],actions:f(_e,{children:[n>0&&a("button",{onClick:()=>r(n-1),children:"Back"}),a("span",{className:"cs-grow"}),a("butto\
n",{onClick:()=>{x(null,""),y("")},children:"Decide for me"}),a(Hn,{disabled:!g.trim(),onClick:()=>y(g),children:h?"Send":"Next"})]}),children:f("div",{className:"cs-gd-answers",ref:d,onKeyDown:b=>{if(b.
target.tagName==="TEXTAREA"||b.altKey||b.ctrlKey||b.metaKey)return;let k=Number(b.key)-1;k>=0&&k<=p&&p&&(b.preventDefault(),x(k,u[k]?.name??""))},children:[p>0&&[...u,{name:"Something else"}].map((b,k)=>f(
"button",{"aria-pressed":m===k,className:m===k?"chosen":"",onClick:()=>x(k,k<p?b.name:m===k?g:""),children:[a("kbd",{children:k+1}),b.name,b.palette?.map((v,S)=>a("i",{style:{background:v}},S)),m===k&&
a(D,{name:"check"})]},k)),(!p||m===p)&&a("textarea",{autoFocus:!0,"aria-label":"Your answer",value:g,placeholder:"Your answer…",onChange:b=>x(p,b.target.value),onKeyDown:b=>{b.key==="Enter"&&!b.shiftKey&&
!b.nativeEvent.isComposing&&(b.preventDefault(),g.trim()&&y(g))}})]})})}s(I0,"GuidedQuestions");function JK(e,t,n){let r=Ri.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${Mn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${gd}${o}. Skip the rest of the reviews and build the\
 game.`:`${gd}${o}.`}s(JK,"approvalMessage");var ZK=150;function XK(e,t,n){let[r,o]=K(null),i=e?JSON.stringify(e):null,c=he(()=>({key:i,seq:0}),[i]),l=O(null);pe(()=>(l.current=c,()=>{l.current=null}),
[c]);let d=O(""),u=O({key:null,busy:!1}),p=s(()=>{if(l.current!==c)return Promise.resolve();let m=++c.seq;return i?rr({action:"plan",...JSON.parse(i)}).then(h=>{if(l.current!==c||m!==c.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return I(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},ZK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(XK,"usePlan");function D0({builds:e=[],onShowGames:t,
stop:n,ctx:r,game:o,pending:i,chat:c,send:l,onPlay:d,playing:u,onLibraryChanged:p,hardwareOn:m}){let h=o?o.stages?{game:o.id,...o.stages.guided?{stored:o.session?.storedId}:{}}:null:i?.stages?{stored:i.
storedId}:null,g=!!c?.busy,[x,y]=XK(h,g,h&&g?c?.items?.length??0:0),[b,k]=K(!1),[v,S]=K(null),[A,w]=K({}),[N,B]=K(!1),[C,E]=K(!1),M=O(new Set),z=x?.shown??null,P=JSON.stringify([x?.key,x?.review,z]);pe(
()=>{S(null),w({}),B(!1),E(!1)},[P]),I(()=>{h&&!g&&p()},[g]);let R=x;if(!R)return null;let{guided:T}=R,U=!!z&&!g&&(z==="brief"||!!o),F=U&&z==="art",_=o?.session?.storedId??i?.storedId,q=s(async(X,de)=>{
if(!M.current.has(P)){M.current.add(P);try{let ie=await rr({action:X,...h,...T?{stored:_}:{},stage:z,review:R.review,...de});if(!ie?.ok)throw new Error(ie?.error??"Review unavailable.");if(X==="approv\
e"){let H=JK(R,de.pick,de.rest);if(de.delegate&&(H="Decide the "+Mn[z].toLowerCase()+" for me and continue."),z==="presentation"&&!de.delegate){let V=R.cards.presentation,{title:J,cover:Ne}=de.pick;H=
`Approved: title #${J+1} (${V.title[J].name}), cover #${Ne+1} (${V.cover[Ne].name}).`}await l(H)===!1&&L.notify({kind:"error",message:"Decision saved. Send a message to continue."})}}catch(ie){L.notify(
{kind:"error",message:ie.message})}finally{await y(),M.current.delete(P)}}},"mutate"),W=Ri.includes(z)?R.cards[z]?.options??[]:[],G=U&&z==="level"?R.cards.level?.tuning:null,ae=G?.length?a(tl,{tuning:G,
onEdit:T?X=>Ao(_,"Change "+X.name+" from "+X.value+" to "):null}):null,Y=U?f0(c?.items):null,Q=!g&&R.questions.length>0,re=null;R.building?re=a(T?T0:M0,{builds:e,stop:n,onShowGames:t,busy:g,chat:c,ctx:r,
game:o,hardwareOn:m,onPlay:d,plan:R,send:l,stored:_,work:b,onWork:s(()=>k(!b),"onWork")}):T&&Q?re=a(I0,{plan:R,send:l}):T&&U?re=a(P0,{plan:R,game:o,chat:c,notes:A,setNotes:w,since:Y,playing:u,onPlay:d,
send:l,decisions:N,closeDecisions:s(()=>B(!1),"closeDecisions"),onStale:y,onSave:s(X=>{q("preferences",{skip:X})},"onSave"),onApprove:s(X=>{q("approve",X)},"onApprove"),onRevisit:s(X=>{q("revisit",{stage:X})},
"onRevisit")}):U&&!(u&&ae)&&(re=a(y0,{game:o,notes:A,onPick:S,pick:v,plan:R,since:Y}));let oe=Object.keys(A).length;return{ask:!T&&Q?a(_0,{onSend:l,questions:R.questions},P):null,notes:F?A:null,onNotes:F?
w:null,placeholder:U?"Or say what to change…":null,review:!T&&U?a(x0,{notes:oe,onApprove:s(X=>{q("approve",{pick:v,rest:X})},"onApprove"),onNotes:s(()=>{l(Bd(A))},"onNotes"),plan:R,ready:!W.length||
v!=null}):null,sheet:a(Rv,{plan:R,open:C}),track:a(Kv,{onWork:s(()=>k(!b),"onWork"),work:b,plan:R,decisions:N,onSheet:s(()=>E(!C),"onSheet"),onDecisions:T&&U&&R.approved.length?()=>B(!N):null}),quiet:!b,
view:{aside:ae,guided:T&&U&&z==="level",tail:re?a(v0,{children:re,follow:T},R.delivered?P+":ready":P):null}}}s(D0,"usePlanSession");var e2={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function fm(e){return String(e??"").replace(/^game-/,"")||"frame"}s(fm,"targetKind");function Id(e,t){let n=fm(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":e2[n]??"Part of the screen"}s(Id,"targetLabel");function O0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(O0,"targetRect");function G0(e){let[t,n]=K({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Oe((o,i)=>n(c=>({...c,[o]:i})),[]),start:s(()=>e.send(kt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(kt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,c)=>e.send(kt.MARK_COLOR,{id:o,index:i,value:c}),"setColor"),remove:s(o=>e.send(kt.MARK_REMOVE,{id:o}),"remove")}}s(G0,"useA\
nnotate");function L0(e){let t=O0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(L0,"markPosition");function t2(e,t,n){let r=(e.colors??[]).some((i,c)=>i!==e.original?.[c]);return[`Marked ${e.
n}: ${e.name} (${fm(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(t2,"markDetail");async function F0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:c,defer:l}){if(!i())return;let d=await e.takeMarks();if(!c())return;if(!d){L.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(c()&&(i()&&(u??=await wr(t,d.image)),!!c())){if(!i()){l(p);return}n2({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(F0,"sendMarks");function n2({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:c}=o,l=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${l}:${p.n}`,path:i??"",name:`${p.n} · ${Id(p.
name,p.role)}`,image:p.image,detail:t2(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);fd(e,d,u),c&&L.notify({kind:"warning",message:`The frame was not saved: ${c}`})}s(n2,"attachMarks");function mm({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[c,l]=K(!1),d=O(null),u=O(null),p=s((m=!0)=>{l(!1),m&&u.current?.focus()},"close");return Rr(c,d,()=>l(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),I(()=>{c&&d.current?.querySelector(ci)?.focus()},[c]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":c,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>l(!c),"onClick"),ref:u,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),c?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):gc(m,m.currentTarget,ci),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(D,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(D,{name:"check",size:12}):null]},m.id))}):null]})}s(mm,"BarMenu");function Hr({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:c=!1,local:l=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":l||void 0,className:`cs-ip-bt\
n${c?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Hr,"BarButton");function z0({onShowKeys:e,prefs:t,
setPrefs:n,skins:r,finish:o,fits:i,frame:c,ready:l,onAsk:d,onAnnotate:u,onShot:p,onMore:m,onFull:h,onClose:g}){let x=r.find(y=>y.id===o);return f("div",{className:"cs-ip-bar",children:[e?a(Hr,{icon:"r\
ecord-keys",label:"Show controls",onClick:e}):null,t.view==="device"&&x?a(mm,{icon:"symbol-color",items:r.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",
onPick:s(y=>n({finish:y}),"onPick"),text:x.name}):null,a(Hr,{disabled:!l,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press("sound"),"onClick")}),a(Hr,
{disabled:!l,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),c.recording?a(Hr,{icon:"debug-stop",label:"Stop recording",onClick:s(
()=>m("record"),"onClick")}):null,a(mm,{disabled:!l,icon:"ellipsis",items:[{id:"view",icon:"device-mobile",label:t.view==="screen"?"Show the Chromatic around the game":"Screen only"},...t.view==="devi\
ce"?[]:lo.map(y=>({id:y,checked:t.scale===y,disabled:!i.includes(y),label:Zl(y)})),{id:"annotate",icon:"inspect",label:"Annotate"},{id:"shot",icon:"device-camera",label:"Screenshot"},{id:"ask",icon:"c\
omment-discussion",label:`Ask ${Ie}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record a vide\
o"}],label:"More",onPick:s(y=>{lo.includes(y)?n({scale:y}):y==="view"?n({view:t.view==="device"?"screen":"device"}):y==="annotate"?u():y==="shot"?p():y==="ask"?d():m(y)},"onPick")}),a(Hr,{disabled:!l,
icon:"screen-full",label:"Full screen",local:!0,onClick:h}),a(Hr,{icon:"close",label:"Close the game",local:!0,onClick:g})]})}s(z0,"ControlBar");function U0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Hr,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Hr,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(U0,"AnnotateBar");function r2({mark:e,onColor:t}){let n=O(null),r=s((i,c)=>{let l=n.current===null;n.current={index:i,value:c},l&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,c)=>i!==e.original?.[c]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,c)=>f("label",{className:i!==
e.original?.[c]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${c+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${c+1}`,onChange:s(l=>r(c,l.target.value),
"onChange"),type:"color",value:i})]},c)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,c)=>i!==e.original[c]&&t(e.id,c,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(r2,"Colors");function o2({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Id(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:L0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(r2,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(c=>n(e.id,c.target.value),"onChange"),onKeyDown:s(c=>{c.stopPropagation(),
c.key==="Escape"&&!c.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(o2,"MarkCard");function q0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(o2,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ie}. Change its colours here to try them on the frozen frame.`})]})}s(
q0,"AnnotatePanel");var s2=12,j0=s(e=>String(e).trim().toLowerCase(),"keyOf"),i2={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},W0={failed:0,untested:1,review:1,todo:2};function a2(e){
let t=s((o,i)=>(o??[]).map(c=>({key:j0(c),text:c,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${j0(o.id)}`,text:xs(o),state:i2[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>W0[o.state]-W0[i.state])}s(a2,"reportChecks");var hm=s(()=>({ticks:{},reported:{}}),"emptyBuild");function H0(e,t,n={}){
let r=n[t]??hm(),o=[],i=new Set;for(let[c,l]of Object.entries(n))if(!(Number(c)>=t))for(let[d,u]of Object.entries(l.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(c)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(c)}));for(let c of a2(e)){if(i.has(c.key))continue;i.add(c.key);let l=r.ticks[c.
key]?"done":r.reported[c.key]?"reported":c.state;o.push({key:c.key,text:c.text,state:l})}return o}s(H0,"checklist");function $0(e,t,n,r){let o=e[t]??hm(),i={...o.ticks};return r?i[n]=!0:delete i[n],V0(
{...e,[t]:{...o,ticks:i}})}s($0,"withTick");function Y0(e,t,n,r){let o=e[t]??hm(),i={...o.ticks};return delete i[n],V0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(Y0,"withReport");function V0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,s2).map(n=>[n,e[n]]))}s(V0,"trim");function Q0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(Q0,"promptFor");function J0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:c,pin:l},d)=>{let u=l?" (pin at x="+l.x+", y="+l.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+c.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(J0,"messageFor");var Z0="playtest",l2=40,X0=s(e=>{let t=e.storage.get(Z0,null);return t&&typeof t=="object"?t:{}},"readAll"),$r=new Map,gm=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function ew(e,t,n){for(let[
r,o]of[...$r]){let[i,c,l,d,u]=JSON.parse(r);i!==e||c!==t||l!==null||($r.delete(r),$r.set(gm(e,t,n,d,u),o))}}s(ew,"bindPlaytest");function c2(e){let t=$r.get(e)??be({entries:[],sending:!1});return $r.delete(
e),$r.set(e,t),$r.size>6&&$r.delete($r.keys().next().value),t}s(c2,"sessionFor");function d2(e,t,n,r){let o=X0(e),i=o[t]??{};for(let{item:l,outcome:d}of r)!l||!d||(i=d==="works"?$0(i,n,l.key,!0):Y0(i,
n,l.key,l.text));let c=Object.entries(o).filter(([l])=>l!==t);e.storage.set(Z0,Object.fromEntries([...c.slice(-(l2-1)),[t,i]]))}s(d2,"remember");function tw({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:c,frameRef:l}){let[d]=K(()=>c2(o)),{entries:u,sending:p}=ce(d),m=O(!1);I(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=X0(e)[t.id],
x=he(()=>H0(r,n,n?g:{}),[r,n,g]),y=x.filter(v=>["fixed","failed","untested","review"].includes(v.state)),b=s((v,S)=>{let A=d.get();if(A.sending)return;let w=new Map(A.entries);S?w.set(v,S):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),k=s(async()=>{if(!c()||d.get().sending||!h.length)return!1;let v=l.current,S=s(()=>m.current&&v&&l.current===v&&c(),"current"),A=[];d.set({entries:u,sending:!0});
try{for(let[B,C]of h.entries()){if(!C.image)continue;if(!S())return!1;let{path:E,failure:M}=await wr(t,C.image);if(!E)return L.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let z="F\
rame "+(B+1);A.push({path:E,name:z,image:C.image,detail:z+" for item "+(B+1)+": "+E})}if(!S())return!1;let w=J0(t,n,h);return await i(w,w,A,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&d2(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:k}}s(tw,"usePlaytest");var nl=s((e,t)=>({x:Math.max(0,Math.min(os-1,Math.floor(e))),y:Math.max(0,Math.min(_n-1,Math.floor(t)))}),"position");function bm({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
os*100+"%",top:(e.y+.5)/_n*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(bm,"Pin");function nw({capture:e,cancel:t}){let[n,r]=K(e.pin),o=O(null);return I(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(l=>{if(l.key==="Escape"&&t(),!l.key.startsWith("Arrow"))return;l.preventDefault();let{x:d,y:u}=n??nl(80,72);r(nl(d+(l.key==="ArrowRight")-(l.key==="Ar\
rowLeft"),u+(l.key==="ArrowDown")-(l.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(l=>{let d=l.currentTarget.getBoundingClientRect();
r(l.detail===0?n??nl(80,72):nl(os*(l.clientX-d.left)/d.width,_n*(l.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(bm,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:nl(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(nw,"PinEditor");var dr={key:null,text:"Report issue"},rw={text:"",image:"",pin:null},u2=s(e=>e.state!=="done"&&e.state!=="reported","available");function ow({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(bm,{point:e.pin})]}):null}s(ow,"Thumbnail");function p2({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(_e,{children:[a("div",{className:"\
cs-pt-list",children:e.map(c=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(ow,{answer:c}),f("div",{className:"cs-grow",children:[a("b",{children:c.question}),a("div",{children:c.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+c.question,onClick:()=>t(c.item??dr),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+c.question,onClick:()=>n(c),children:a(D,{name:"trash",size:14})})]},c.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}s(p2,"Review");function f2({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(u2(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(f2,"CheckList");function sw(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:c,open:l,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:x,update:y,send:b,sending:k}=tw(e),[v,S]=K("question"),[A,w]=K(null),[N,B]=K(!1),C=O(null),[E,M]=K(!1),z=O(null),P=O(null),R=x.filter(ee=>!h.get(ee.key)?.text.trim()),T=A??R[0]??
x[0]??dr,U=T===dr,F=h.get(T.key)??rw,_=U?{text:dr.text,replies:[]}:Q0(T,o),q=v==="review"&&m.length>0,W=v==="list"||!q&&!A&&!x.length&&g.length>0,G=x.findIndex(ee=>ee.key===T.key),ae=!N&&!U&&x.slice(G+
1).find(ee=>!h.get(ee.key)?.text.trim()),Y=m.length,Q=k||E,re=l&&U&&!W&&!q;pe(()=>{re&&(C.current=h.get(null))},[re]);let oe=s((ee,le=!1)=>{w(ee),B(le),S("question"),d(!0)},"select"),X=s(()=>{S("revie\
w"),d(!0)},"showReview"),de=s(ee=>{w(T);let le={item:U?null:T,question:_.text,...F,...ee},Ee=le.choice==="Other"?"":le.choice;le.text=[Ee,le.note?.trim()].filter(Boolean).join(" · "),y(T.key,le)},"ch\
ange"),ie=s(()=>{ae?oe(ae):Y?X():(w(null),d(!1))},"next"),H=s(async(ee,le=T)=>{let Ee=u.current,je=h.get(le.key);M(!0);try{let He=ee&&je?.image||await t.snap();if(!Ee||u.current!==Ee)return;if(!He){L.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Ue=s($e=>y(le.key,{...rw,item:le===dr?null:le,question:le===dr?dr.text:_.text,...je,image:He,pin:$e}),"apply");w(le),
ee?c({image:He,pin:je?.pin,apply:Ue}):Ue(null)}finally{M(!1)}},"capture"),V=s(()=>{oe(dr),n&&(e.guided||!h.get(null)?.image)&&H(!!e.guided,dr)},"reportIssue"),J=s(()=>{y(null,C.current),w(null),N?X():
d(!1)},"cancelIssue"),Ne=s(async()=>{await b()&&(w(null),S("question"),d(!1))},"submit");I(()=>{if(!l||!P.current)return;let ee=P.current,le=ee.closest(".cs-ip"),Ee=ee.closest(".cs-b-tx"),je=le.offsetHeight;
return Bt(He=>{let Ue=le.offsetHeight-je;if(je=le.offsetHeight,!He.some($e=>$e.target===ee)){if(Ue<=0)return;let $e=ee.getBoundingClientRect(),se=Ee.getBoundingClientRect();if($e.top-Ue>=se.bottom||$e.
bottom-Ue<=se.top)return}ee.scrollIntoView?.({block:"nearest"})},ee,le)},[l]);let xe=U||F.choice==="Other"||F.addNote||F.image||N;I(()=>{l&&xe&&!Q&&!q&&!W&&z.current?.focus()},[l,xe,Q,q,W,T.key]);let We=Y?
f("button",{type:"button",className:"cs-b-link",onClick:X,children:[a(D,{name:"note",size:14})," Review (",Y,")"]}):null;if(!l)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"butt\
on",className:"cs-b-pm-btn","aria-label":"Playtest",onClick:()=>oe(null),children:[a(D,{name:"checklist",size:14}),"Playtest",R.length?a("span",{className:"cs-pt-badge",children:R.length}):null]}),i?a(
"span",{className:"cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),We,e.guided&&a("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>t.press("restart"),children:"\
Restart"}),f("button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:V,children:[a(D,{name:"flag",size:14}),e.guided?"Pin feedback":"Report issue"]})]});let ge=s(()=>{R.length?oe(R[0]):g.length?
S("list"):d(!1)},"back"),ue=s(ee=>{y(ee.item?.key??null,null),Y===1&&oe(ee.item??dr)},"remove");return f("fieldset",{ref:P,className:"cs-pt-panel",disabled:Q,"aria-label":"Playtest",children:[f("div",
{className:"cs-pc-heading",children:[a(D,{name:"checklist",size:15}),a("b",{children:q?"Review feedback":W?"All checks":U?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:["Buil\
d #",r]}):null,!W&&!q&&G>=0?f("span",{className:"cs-pt-progress",children:[G+1," / ",x.length]}):null,a("span",{className:"cs-grow"}),a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back\
 to free play",onClick:()=>d(!1),children:a(D,{name:"chevron-right",size:14})})]}),q?a(p2,{answers:m,edit:ee=>oe(ee,!0),remove:ue,send:Ne,enabled:p,back:ge}):W?a(f2,{items:g,choose:ee=>oe(ee)}):f(_e,{
children:[U?null:f(_e,{children:[a("div",{className:"cs-pt-question",children:_.text}),a("div",{className:"cs-pt-options",children:[..._.replies,"Other"].map((ee,le)=>a("button",{type:"button",className:"\
cs-b-sugg-chip","aria-pressed":F.choice===ee,onClick:()=>de({choice:ee,outcome:ee==="Other"?null:le===0?"works":"issue"}),children:ee},ee))})]}),xe?f("div",{className:"cs-pt-entry",children:[a(ow,{answer:F}),
a("textarea",{ref:z,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:F.note??"",onChange:ee=>de({note:ee.target.value,addNote:!0})}),F.image?a("button",{type:"b\
utton",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>de({image:"",pin:null}),children:a(D,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[U?a("button",{
type:"button",className:"cs-ip-btn",onClick:J,children:"Cancel"}):F.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Clear"}):a("button",{type:"button",className:"\
cs-ip-btn",onClick:ie,children:"Skip"}),a("span",{className:"cs-grow"}),!U||F.text.trim()?a("button",{type:"button",className:"cs-b-pm-btn go",disabled:!F.text.trim(),onClick:ie,children:ae||!F.text.trim()?
"Next":"Review"}):null]}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{H(!0)},children:[a(D,{name:"location",size:14}),F.pin?"Edit \
pin":"Pinpoint"]}),F.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{H(!1)},children:a(D,{name:"device-camera",size:14})}),!xe&&F.choice?
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>de({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null]})]}),!q&&!U&&!W?f("div",{className:"cs-pt-row",children:[f("button",
{type:"button",className:"cs-b-link",onClick:()=>S("list"),children:["All checks (",g.length,")"]}),We]}):null,W&&We,!q&&(!U||W)?f("button",{type:"button",className:"cs-ip-btn cs-pt-issue",onClick:V,children:[
a(D,{name:"flag",size:14}),"Report issue"]}):null]})}s(sw,"PlaytestPanel");var m2=["Left","Up","Down","Right"],h2=["A","B","Start","Select"];function g2(e,t){let n=new Map(Object.entries(e??{}).filter(([,c])=>typeof c=="string"&&c.trim()).map(([c,l])=>[c.toLowerCase().trim(),
l.trim().charAt(0).toUpperCase()+l.trim().slice(1)])),r=s(c=>n.get(c.toLowerCase()),"action"),o=new Map;for(let c of m2){if(!t[c].length)continue;let l=r(c)||r("D-pad");o.has(l)||o.set(l,[]),o.get(l).
push(c)}return[...[...o].flatMap(([c,l])=>l.every(u=>t[u].join()===xa[u].join())?{label:c,button:l.length===4?"D-pad":l.join(" / "),keys:[0,1].map(u=>l.map(p=>t[p][u])),pad:l.length===4}:l.map(u=>({label:c,
button:u,keys:[t[u]]}))),...h2.filter(c=>t[c].length).map(c=>({button:c.length===1?c+" button":c,label:r(c),keys:[t[c]]}))]}s(g2,"rows");function iw({controls:e,bindings:t=xa,frameRef:n,active:r,onHide:o}){
let[i,c]=K(!1),[l,d]=K([]);I(()=>{if(!r){d([]);return}let h=s(g=>{if(!n.current||g.source!==n.current.contentWindow)return;let x=g.data;x?.cs===Vt.KEYS&&Array.isArray(x.keys)&&d(x.keys.slice(0,12)),x?.
cs===Vt.LISTENING&&d([])},"listen");return window.addEventListener("message",h),()=>window.removeEventListener("message",h)},[r,n]);let u=g2(e,t),p=u.filter(h=>h.label),m=p.length>0&&!i;return f("asid\
e",{className:"cs-pc","aria-label":"PC controls",children:[f("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"Controls",a("span",{className:"cs-grow"}),a("button",{type:"b\
utton",className:"cs-ip-btn","aria-label":"Hide controls",onClick:o,children:a(D,{name:"chevron-left",size:14})})]}),(m?p:u).map(({label:h,button:g,keys:x,pad:y})=>f("div",{className:"cs-pc-row",children:[
f("div",{className:"cs-pc-name",title:g,children:[h||g,!m&&h&&h!==g?a("span",{children:g}):null]}),a("div",{className:"cs-pc-caps",children:x.map(b=>a("div",{className:y?"cs-pc-pad":"",children:b.map(
k=>a("kbd",{className:r&&l.includes(k)?"held":"",children:k},k))},b[0]))})]},g)),p.length?f("button",{type:"button",className:"cs-b-link","aria-expanded":i,onClick:()=>c(!i),children:[i?"Game controls":
"All keys",a(D,{name:i?"chevron-up":"chevron-right",size:12})]}):null]})}s(iw,"PcControls");async function b2({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:c}=await wr(e,n);o()&&(i?fd(t,[{key:i,path:i,name:"this frame"}],r):(Ao(t,r),L.notify({kind:"w\
arning",message:`The screenshot was not saved: ${c}`})))}s(b2,"attachFrame");async function aw({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await b2({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(aw,"askAboutMoment");var x2=300,y2=220,v2=168,w2=216,Dd=16,lw=40,cw=40,k2=.74;function A2(e,t,n){let[r,o]=K({width:0,height:_n,viewport:0});return pe(()=>{let i=e.current,c=i?.parentElement,l=i?.closest(".cs-b-tx"),d=i?.querySelector(
".cs-ip-game");if(!c||!l||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:k2));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,c.getBoundingClientRect().bottom-i.
getBoundingClientRect().bottom),x=l.clientHeight-g-h-2*Dd-cw-lw,y=Math.min(m,2*_n);m=Math.max(y,Math.min(x,4*_n))}o({width:i.clientWidth,height:m,viewport:l.clientHeight})},"measure"),p=Bt(u,i,d,c,l);
return window.addEventListener("resize",u),u(),()=>{p?.(),window.removeEventListener("resize",u)}},[t,n]),r}s(A2,"useRoom");function S2(e){let[t,n]=K(!1);return I(()=>{let r=s(()=>n(!!e.current&&document.
fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(S2,"useFullScreen");function _i({ctx:e,game:t,
stored:n,note:r,report:o,build:i,delivery:c,onSend:l,onClose:d,onFrame:u}){let p=`build:${t.id}`,m=ce(Yt),h=m===p,g=Ze(Ll);I(()=>{(m===null||m==="page")&&jt(p)},[m,p]),I(()=>()=>En(p),[p]);let[x,y]=K(
0),[b,k]=ua(e),v=g(),S=Ze(ni)&&v,{key:A,actionsReady:w,canUseBackend:N}=Ze(Cr),{player:B,opened:C}=as({scope:"build",id:t.id,reload:x,game:t,queryFn:Fl(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:A}),
E=O(null),M=O(null),z=Oe(dt=>{M.current=dt,u(dt)},[u]),P=O(null),R=`${C}:${B.data?.buildId??B.data?.romSha256}`,T=h&&B.data?.url?`${R}:${B.data.url}`:null,U=O([]);I(()=>{let dt=U.current.filter(sn=>sn.
frame===M.current);if(U.current=S?[]:dt,S)for(let sn of dt)sn.submit()},[T,S]);let[F,_]=K(null),q=F&&F.frame===T&&h?F:null,W=Xn({ctx:e,frameKey:T,frameRef:M,scopeRef:E,visible:h&&!q}),G=G0(W),{aside:ae,
guided:Y}=Ze(Ki),Q=!!(o?.checks?.length||o?.untested?.length||o?.tested?.length),[re,oe]=K(()=>!ae&&b.panel&&Q),[X,de]=K(!0),[ie,H]=K(!1),V=!!(B.data?.url&&h&&re&&!q&&!G.active),J=A2(E,V,b.view),Ne=S2(
P),xe=!!ae&&!G.active&&!re,We=Math.max(v2,Math.min(w2,Math.floor(J.width*.2))),ge=G.active?0:xe?y2:X?We:0,ue=G.active?x2:V?We:0,ee=J.width<ge+ue+320+2*Dd,le=gm(A,t.id,n,i?.n,B.data?.buildId??B.data?.romSha256),
Ee=O(b.panel);I(()=>{Ee.current!==b.panel&&(Ee.current=b.panel,oe(b.panel))},[b.panel]),I(()=>_(null),[T,le]),I(()=>{if(!G.active)return;let dt=s(sn=>{sn.key==="Escape"&&!sn.target?.closest?.("textare\
a, input")&&G.cancel()},"escape");return window.addEventListener("keydown",dt),()=>window.removeEventListener("keydown",dt)},[G.active]);let je=B.data?.skins??[],He=O(null),Ue=s(dt=>je.some(sn=>sn.id===
dt),"has"),$e=He.current?.frame===T?He.current.id:null,se=Ue(b.finish)?b.finish:$e??B.data?.skin??"";Ue(se)&&(He.current={frame:T,id:se});let ye=he(()=>`view=${b.view}&color=${se}`,[T]),Re=!!B.data?.url&&
W.frame.ready,Ce=t.state==="ready"&&t.rom?.sha256&&t.rom.sha256===B.data?.romSha256&&rc(t)===(B.data.buildId??B.data.romSha256),Qe=h&&Re&&w&&S&&!W.frame.paused&&!q&&!G.active,lt=ce(kr)[t.id],qe=c?.gameId===
t.id&&c.at===t.presentedAt&&(!lt||lt.t===c.at)&&Ce&&t.imageVersion!==void 0?t:null,Pe=xn(qe,Qe),Tt=ga({ctx:e,frameKey:T,frameRef:M,snap:W.snap,canUseBackend:N,gameId:Pe&&!Pe.thumb?qe.id:null,playing:Qe}),
_t=s(()=>{W.send(kt.VIEW,{view:b.view}),W.send(kt.FINISH,{id:se})},"sync");I(()=>{Re&&_t()},[Re,b.view,se]);let Kt=ee?0:ge+ue,Et=J.viewport-lw-2*Dd-cw,te=Y&&!V?Math.min(J.height,Et-136):J.height,Le=Ne?
{width:screen.width,height:screen.height}:{width:Math.max(160,J.width-Kt-2*Dd),height:Math.max(_n,te)},Je=Gg(b.view,b.scale,Le);I(()=>{if(Y&&!V&&Re){let dt=E.current?.closest(".cs-b-tx");dt&&(dt.scrollTop=
dt.scrollHeight)}else xe&&!Y&&E.current?.scrollIntoView?.({block:"end"})},[xe,Y,Re,V,Je.height]);let Xe={onAsk:s(()=>{aw({bridge:W,game:t,stored:n,canUseBackend:N})},"onAsk"),onAnnotate:G.start,onShot:s(
()=>W.press("screenshot"),"onShot")},wt=s(async()=>{let dt=M.current;if(dt){H(!0);try{await F0({bridge:W,build:i?.n??null,game:t,notes:G.notes,stored:n,canUseBackend:N,sameFrame:s(()=>M.current===dt,"\
sameFrame"),defer:s(sn=>U.current.push({frame:dt,submit:sn}),"defer")})}finally{H(!1)}}},"done"),fn=X&&!G.active?a(iw,{controls:t.card?.controls,bindings:W.frame.buttons,frameRef:M,active:Re&&!q&&!W.frame.
paused,onHide:s(()=>de(!1),"onHide")},R):null,me=xe?f("div",{className:"cs-ip-aside",children:[fn,ae]}):fn,et=B.data?.url&&a(sw,{bridge:W,guided:Y,build:i?.n,canUseBackend:N,ctx:e,enabled:S&&Re,frameRef:M,
game:t,note:r,onSend:l,open:re,ready:Re,report:o,sessionKey:le,setOpen:oe,onPin:s(dt=>_({...dt,frame:T}),"onPin")},le),pr=G.active?a(U0,{busy:ie,count:G.marks.length,onCancel:G.cancel,onDone:s(()=>{wt()},
"onDone"),title:t.title}):a(z0,{...Xe,fits:Je.fits,finish:se,frame:W.frame,onShowKeys:X?null:()=>de(!0),onClose:d,onFull:s(()=>{P.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(dt=>dt===
"restart"?W.press("restart"):W.press("record-video"),"onMore"),prefs:b,ready:Re,setPrefs:k,skins:je}),Yn=h?f("div",{className:q?"cs-ip-stage marking":"cs-ip-stage",children:[a(On,{game:t,onRefresh:s(()=>y(
dt=>dt+1),"onRefresh"),player:B,refreshing:B.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:q?!0:void 0,ref:P,children:a("div",{className:"cs-ip-fit",style:{width:`${Je.width}\
px`,height:`${Je.height}px`},children:a(Gn,{ctx:e,frameKey:R,frameRef:z,game:t,onLoad:Tt,player:B,query:ye,ready:Re,visible:!0})})}),q?a(nw,{capture:q,cancel:s(()=>_(null),"cancel")}):null]}):a(Er,{onBring:s(
()=>jt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Y?" cs-gd-player":""}${ee?" narrow":""}${V?" testing":""}`,ref:E,children:[G.active?
pr:null,f("div",{className:"cs-ip-body",style:{"--cs-ip-rail":`${We}px`,"--cs-ip-height":`${Je.height}px`,"--cs-ip-below":`${Math.max(180,Et-Je.height)}px`},children:[me,f("div",{className:"cs-ip-game",
children:[Yn,q||G.active?null:pr]}),G.active?a(q0,{annotate:G,layout:ee?"tabs":"side"}):null,a("div",{className:"cs-ip-feedback",hidden:!!(q||G.active||!h||!et),children:et})]})]})}s(_i,"InlinePlayer");var E2=new Set(["project_create","project_create_blank","project_select"]);function dw(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(E2.has(Gt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(dw,"rootOf");var Od=/\s*\((recommended|suggested)\)\s*$/i;function C2({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=K({}),[c,l]=K({}),[d,u]=K(!1),p=r.every(x=>o[x.qid]),m=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),h=O(null);I(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let k=Number(y.key),v=r.find(A=>!o[A.qid])??r[r.length-1],S=Array.isArray(v?.choices)?v.choices:[];k>=1&&k<=S.length&&(y.preventDefault(),m(v.qid,S[k-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await Af(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((x,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,k)=>{let v=Od.test(b),S=b.replace(Od,"");return f("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>m(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:k+1}),a("span",{className:"cs-grow",children:S}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let k=b.target.value;l(v=>({...v,[x.qid]:k})),m(x.qid,k.trim()?k:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:c[x.qid]??""})]},x.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ie} is waiting for you`}),a(j,{onClick:s(()=>ir(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(C2,"BuildQuestions");function uw({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ga[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ie} needs your OK`:`${Ie} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Af(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ga[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>ir(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(C2,{item:t,stored:e})]})}s(uw,"BuildPromptCard");function pw({chat:e,onStop:t}){let n=In(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,c=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),l=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return c?(d="wait",u=`${Ie} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ie} is ${en(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Ie} is writing`:e.activity==="preparing"?`${Ie} is getting the next step ready`:`${Ie} is thinking`,
r>=(l?6e5:18e4)?(d="stuck",u=`${Ie} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop it."):r>=45e3?p=l?`Nothing new for ${Math.round(r/1e3)}s. That i\
s normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s ago`),!d&&(e.activity==="compacting"||r<45e3&&e.items.length)?null:
f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-pulse off":"cs-b-pulse"}),a("b",{children:u}),
p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:fa(n-e.turnStartedAt)}):null,d==="stuck"&&e.stored?a(j,{onClick:s(
()=>ir(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):null]})}s(pw,"BuildStatus");function fw(e,t,n){return I(()=>{t&&n&&ff(e,t)},[t,n,e.workspace]),(r,o,i,c)=>{let l=Se.get()[t];return At()?!1:c?.onAccepted&&l?.runtime&&(gs(l)||l.busy&&!l.lost?.length)?gx(e,t,r,i,c.onAccepted):t?Or(
t,r,o,i,c):!1}}s(fw,"useReplyQueue");function mw(e){return e?.runtime&&ut()&&!e.opening&&!e.lost?.length&&!e.resuming&&!e.delivering&&e.outbox?.connection===Rt()&&!At()}s(mw,"ready");function xm(e,t){
return!e?.outbox?.rows.includes(t)||e.lost?.length?!1:e.busy?!t.retry:e.heldPick||e.queued?.length?!1:t.uncertain||t.retry&&gs(e)===t}s(xm,"canSendNow");async function hw(e,t){let n=Se.get()[e];if(!mw(
n)||!xm(n,t))return;if(!n.busy)return gw(e,t);let r={...t,uncertain:!0},o=n.outbox.rows.map(u=>u===t?r:u),i=n.items.length;if(!Eo(e,o,u=>({...u,delivering:r})))return;let c;try{c=await pt("session.ste\
er",{session_id:n.runtime,text:Cc(t.text,t.attachments)})}catch(u){["session_idle","stale_generation","execution_not_ready","unsupported_control"].includes(u?.data?.reason)&&(c={delivered:!1})}let l=Se.
get()[e];if(l?.delivering!==r)return;let d=l.outbox.rows;if(c?.status==="queued"){if(l.openId!==n.openId)return Gd(e,r,l.items);let u={...t,kind:"user",followup:!0,at:Date.now()},p=l.items.findIndex((h,g)=>g>=
i&&h.kind==="end"),m=[...l.items];m.splice(p<0?m.length:p,0,u),Gd(e,r,m);return}else c?.delivered===!1?(Eo(e,d.map(u=>u===r?{...t,uncertain:!1}:u)),L.notify({kind:"warning",message:"Could not send now\
. Message still queued."})):L.notify({kind:"warning",message:"Delivery unconfirmed. Check the conversation before retrying."});De(e,u=>({...u,delivering:null}))}s(hw,"sendQueued");function Gd(e,t,n){let{
outbox:r}=Se.get()[e],o=r.rows.filter(c=>c!==t),i=s(c=>({...c,items:n,delivering:c.delivering===t?null:c.delivering}),"finish");Eo(e,o,i)||De(e,c=>i({...c,outbox:{...r,rows:o}}))}s(Gd,"finishDelivery");
async function gw(e,t){let n=Se.get()[e];if(n.heldPick||n.queued?.length)return;let r={...t,retry:!0,uncertain:!1},o=n.outbox.rows.map(l=>l===t?r:l);if(!Eo(e,o,l=>({...l,delivering:r})))return;let i=await Or(
e,t.text,t.text,t.attachments,{mustLand:!0,queuedReply:r}),c=Se.get()[e];c?.delivering===r&&(i?Gd(e,r,c.items):De(e,l=>({...l,delivering:null})))}s(gw,"deliver");function bw(){let e=s(()=>{for(let r of Object.
keys(Se.get())){let o=Se.get()[r];if(!o.outbox?.rows.length||o.outbox.connection!==Rt())continue;let i=gs(o);if(i?.retry&&o.admissions?.includes(i.submission)){Gd(r,i,o.items);continue}if(!mw(o)||o.busy||
o.queued?.length||o.heldPick)continue;let[c]=mi(o);c&&gw(r,c)}},"drain"),t=Se.listen(e),n=ai.listen(e);return()=>{t(),n()}}s(bw,"watchQueue");function N2(e,t){return t.uncertain&&e.delivering!==t?"Delivery unconfirmed":t.retry?"Waiting for retry":e.lost?.length?"Waiting · sent when you continue":`Queued · ${Ie} reads this when it finishes`}
s(N2,"label");function xw({chat:e,stored:t,item:n}){let r=us(),o=e.delivering===n,i=!!(r||e.delivering||!e.runtime||e.opening);return f("div",{className:"cs-b-user queued",children:[f("div",{className:"\
cs-b-qlabel",children:[a("span",{children:N2(e,n)}),xm(e,n)&&a("button",{type:"button",disabled:i,onClick:()=>{hw(t,n)},children:o?"Sending…":n.uncertain||n.retry?"Try again":"Send now"}),n.uncertain&&
!o&&a("button",{type:"button",disabled:i,onClick:()=>yx(t,n),children:"Dismiss"})]}),n.attachments?.length>0&&a("div",{className:"cs-b-chips",children:n.attachments.map(c=>a(Ei,{item:c},or(c)))}),a("s\
pan",{children:n.text})]})}s(xw,"QueuedReply");var K2=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function yw(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(yw,"firstVisibleTurn");function vw(e,t,n,r){if(!t)return null;
let o=null,i=0,c=null,l=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(K2)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(c=u,l=p.top)}return o?{node:o,offset:i-n}:c?{node:c,offset:l-n}:{node:t.node,offset:t.box.top-n}}s(vw,"placeFromTurns");function ww(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return vw(r,yw(r,t),t,n)}s(ww,"readingPlace");var rl=new Map;function kw(e,t,n){if(n)return rl.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),c=yw(i,r);return e&&c?rl.set(e,{turn:c.node.dataset.turn,into:r-c.box.top}):rl.delete(e),vw(i,c,r,o)}s(kw,"trackScrollPlace");function ym(e,t,n){let r=t.findIndex(o=>o.key===rl.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(ym,"placeLimit");function Aw(e,t){let n=rl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(Aw,"returnToPlace");function Sw(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(Sw,"firstSend");function Ew(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(Ew,"settleEntries");var R2={added:"+",changed:"~",removed:"−"};function Cw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(Ai(r)?r:Si(t,r));return o?{path:o,version:n,kind:qr(o),step:e.text}:null}s(Cw,"changeImage");
function Nw(e,t){let n=xd(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Cw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&tm.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,c=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),l=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Pt(p),unlisted:!0,image:Cw({asset:p,text:Pt(p)},t,l)}))],edited:c,primary:i}}s(Nw,"buildCardArt");function B2({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:c}){let l=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=mo(t?e:null,l),p=mo(e,d),m=Ze(Qt),[h,g]=K(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=o&&!x&&/cover\.png$/i.test(e),k=s(async()=>{g("busy");try{let A=await ve(Cl,{path:e,root:m,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");ls(e,A.path),
g("undone")}catch(A){g(null),L.notify({kind:"error",message:`Could not undo ${y}: ${Ke(A).message}`})}},"undo"),v=s((A,w,N)=>a("button",{"aria-label":x?`Look closer at ${w.toLowerCase()} version of ${y}`:
`Look closer at ${y}`,className:b?"cs-b-ba-side now cover":N?"cs-b-ba-side now":"cs-b-ba-side",onClick:s(B=>i?.({path:e,version:N?d:l,kind:qr(e),step:w},B.currentTarget),"onClick"),type:"button",children:a(
_o,{loaded:A})}),"side"),S=x&&r&&h!=="kept";return f("div",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[x?v(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"\
cs-b-ba-arrow",children:"→"}):null,v(p.asset,x?"After":y,!0),x||b?null:a("span",{className:"cs-b-ba-cap",children:y}),S&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"\
sm",variant:"outline",children:"Keep"}):null,S&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>{k()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),S&&h===
"undone"?f("div",{className:"cs-row",children:[a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>c?.(`I put back the earl\
ier version of ${Pt(e)}. Please build the game again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(B2,"BeforeAfter");function Kw({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[
a("span",{"aria-hidden":!0,className:"cs-b-bc-mark",children:R2[e.kind]??"~"}),e.image?a(Va,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(Kw,"ChangeRow");function P2({change:e,
onOpen:t}){let{state:n}=mo(e.image.path,e.image.version);return n==="none"?null:a(Kw,{change:e,onOpen:t})}s(P2,"UnlistedRow");function M2({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-change\
s",children:e.map((n,r)=>a(n.unlisted?P2:Kw,{change:n,onOpen:t},r))})}s(M2,"ChangeList");function Rw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,
size:13})})}s(Rw,"Mark");function Ld({icon:e,tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(Rw,{icon:e,tone:t}),a("s\
pan",{children:o})]},i))})}s(Ld,"Lines");function Ii({heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(
Ii,"Section");function Bw({art:e,primary:t,replay:n,play:r,nextSteps:o,build:i,parts:c,report:l,at:d,isLast:u,line:p=!1,chatBusy:m,onOpenAsset:h,onSend:g,playLabel:x}){let[y,b]=K(!1),k=i?.state==="fai\
led",{changes:v,edited:S}=e,{tested:A,failed:w,untested:N}=kx(l),B=l?.notes??[],C=l?.difficulty,E=c.unfinished,M=k?`Build #${i.n} didn’t finish`:l?.title??i?.title??(t?Pt(t):"Done"),z=l?.summary,P=[
...new Set([t,...S])].filter(Boolean),R=[[A.length,"check","ok","play-tested"],[w.length,"close","bad","failed"],[N.length,"circle-large",null,"not tested"],[B.length,"warning","warn",B.length===1?"no\
te":"notes"]].filter(([G])=>G),T=i?.state==="unknown",U=i||l||v.length||E||n,F=[i?`Build #${i.n}`:null,d?Vs(d):null].filter(Boolean).join(" · "),_=(l?.checks??[]).filter(G=>["failed","blocked"].includes(
G.result)).map(G=>`${xs(G)} (${G.result})`),q=P.map(G=>a(B2,{actions:u&&!m,alone:!i&&G===t,from:c.startedAt,onOpen:h,onSend:g,path:G,to:c.endedAt},G)),W=p&&!k;return f("div",{className:k?"cs-b-bc bad":
W?"cs-b-bc line":"cs-b-bc","data-build":i?.n??void 0,children:[k?null:r,...W?q:[],f("div",{className:"cs-b-bc-info",children:[k?a("b",{className:"cs-b-bc-title",children:M}):null,k&&c.buildFailed?a("p\
re",{className:"cs-b-cmd",children:c.buildFailed}):null,!k&&!c.outro.length&&z?a("p",{className:"cs-b-bc-note",children:z}):null,T||E||x?f("div",{className:"cs-b-bc-meta",children:[T?a("span",{children:`\
Build #${i.n} · Outcome unknown`}):null,E?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,x]}):null,_.length?a(Ld,{icon:"close",tone:"bad",one:!0,lines:_}):null,...W?[]:q,k&&u&&
!m?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>g?.("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ie} to fix it`})}):null,U?f("b\
utton",{"aria-expanded":y,className:"cs-b-link cs-b-bc-more",onClick:s(()=>b(!y),"onClick"),type:"button",children:["Details",a(D,{name:y?"chevron-down":"chevron-right",size:11})]}):null]}),y?f("div",
{className:"cs-b-bc-details",children:[!k&&(l?.title||i?.title)?a("b",{className:"cs-b-bc-title cs-b-bc-wide",children:M}):null,F?a("div",{className:"cs-b-bc-meta cs-b-bc-wide",children:F}):null,c.note?
a("p",{className:"cs-b-bc-note cs-b-bc-wide",children:c.note}):null,R.length?a("ul",{className:"cs-b-bc-counts cs-b-bc-wide",children:R.map(([G,ae,Y,Q])=>f("li",{children:[a(Rw,{icon:ae,tone:Y}),a("b",
{children:G}),a("span",{children:Q})]},Q))}):null,z&&(k||c.outro.length)?a("p",{className:"cs-b-bc-sum cs-b-bc-wide",children:z}):null,E?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[
a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].filter(Boolean).map((G,ae)=>a("p",{children:G},ae))]}):null,v.length?a(Ii,{heading:v.every(G=>G.kind===
"added")?"Made":"Changed",wide:!0,children:a(M2,{changes:v,onOpen:h})}):null,n?a("div",{className:"cs-b-bc-wide",children:n}):null,A.length?a(Ii,{heading:"Play-tested",wide:!0,children:a(Ld,{icon:"che\
ck",lines:A,tone:"ok"})}):null,w.length?a(Ii,{heading:"Failed",wide:!0,children:a(Ld,{icon:"close",lines:w,tone:"bad"})}):null,N.length?a(Ii,{heading:"Not tested",children:a(Ld,{icon:"circle-large",lines:N,
one:!0})}):null,B.length?a(Ii,{heading:"You might notice",children:B.map((G,ae)=>a("p",{children:G},ae))}):null,C?a(Ii,{heading:"Difficulty",children:a("p",{children:C})}):null,o]}):null]})}s(Bw,"Buil\
dCard");function Pw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-steps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Ao(e,n),"onClick"),type:"\
button",children:n},n))})}s(Pw,"NextSteps");function Mw({frames:e,onOpen:t}){let[n,r]=K(0),[o,i]=K(!1),c=Math.min(n,e.length-1),l=e[c],{state:d}=Ot(l.path,l.version),u=c===e.length-1;return I(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{c+1<e.length?r(c+1):i(!1)},350);return()=>clearTimeout(p)},[o,c,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Va,{asset:l,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${c+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:c+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(D,{name:o?"debug-pause":"play",size:12}),o?"Pause":c>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Mw,"FrameReplay");var T2="800px 0px",Tw=new WeakMap;function _2(e,t){let n=e.closest(".cs-b-tx"),r=Tw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let c of i)c.isIntersecting&&o.get(
c.target)?.()},{root:n,rootMargin:T2})},Tw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(_2,"whenNear");function _w(){let e=O(null),[t,n]=K(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:_2(e.current,()=>n(!0)),[t]),[e,t]}s(_w,"useNearView");var vm=new Map;function Iw(e,t){let[n,r]=K(()=>e!=null&&vm.has(e)?vm.get(e):t);return[n,s(i=>r(c=>{let l=typeof i=="function"?i(c):i;return e!=null&&vm.set(e,l),l}),"set")]}s(Iw,"useKeptState");var I2=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Dw(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
I2()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(Dw,"useFoldBody");var Fd="cs-b-fold";function D2({text:e}){let t=O(null),[n,r]=K(!1),[o,i]=K(!1),c=O(""),l=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");pe(()=>{
(!o||!e.startsWith(c.current))&&l(),c.current=e},[e]),pe(()=>Bt(l,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(Fd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(D2,"Thought");function zd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(D2,{text:e.text.trim()}):
a(Pn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(zd,"Said");function O2({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Od,"")},r))}):null]})}s(O2,"Answered");function Cs({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?fa(e-t):""}),n]})}s(Cs,
"TraceRow");function G2({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Io,{asset:n})},`${n.path}\
#${n.version}`))})}s(G2,"AssetStack");function ol({parts:e,live:t,compacting:n=!1,startedAt:r,endedAt:o,status:i,root:c,onOpenAsset:l,foldKey:d=null,folded:u=!1}){let p=El(),[m,h]=Iw(d&&`fold:${d}`,null),
g=m?.live===t?m.shown:t&&!u,x=Dw(g&&e.entries.length>0),y=O(null),b=O(!1);pe(()=>{let P=y.current?.parentElement.nextElementSibling;!g&&b.current&&(b.current=!1,y.current.focus()),P&&(P.inert=!g)},[g]);
let k=!t&&e.report&&i==="complete",v=k&&!g,S=e.steps.length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(D,{name:i==="interrupted"?"debug-stop":i==="error"?"error":"check",size:12}),N=r&&
o?Ys(o-r):null,B=t?n?"Compacting context…":e.running?en(e.running)[0]:"Working…":i==="interrupted"?"Stopped":null,C=S?`${S} ${S===1?"step":"steps"}`:t?null:e.entries.every(P=>P.type==="thought")?"\
Thought":"Activity",E=new Map;for(let P of e.assets){let R=E.get(P.version)??[];R.push(P),E.set(P.version,R)}let M=xd(e,c),z=x.drawn?e.entries.map((P,R)=>P.type==="step"?a(Cs,{at:P.tool.startedAt,since:r,
children:a(As,{assets:E.get(P.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,tool:P.tool})},P.tool.id??`step${R}`):a(Cs,{at:P.item.at,since:r,children:P.type==="asked"?a(O2,{item:P.item}):a(zd,{item:P.
item,onOpenAsset:l,root:c,thought:P.type==="thought"})},`${P.type}${R}`)):null;return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":g?"true":"false",children:[f("div",{className:"cs-b-wk-row",
children:[f("button",{"aria-expanded":g,title:g?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:y,onClick:s(()=>h({live:t,shown:!g}),"onClick"),type:"button",children:[a("span",{className:`cs-b\
-ico ${i??""}`,children:w}),B?a("b",{children:B}):null,v?a("span",{children:"Activity"}):C?a("span",{children:C}):null,t?a("span",{className:"cs-b-dur",children:a(Qs,{since:r})}):N&&!v?a("span",{className:"\
cs-b-dur",children:N}):null,a(D,{name:g?"chevron-down":"chevron-right",size:12})]}),M.length&&(k?g:!g)?f("button",{"aria-label":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"\
cs-b-wk-assets",id:p,onClick:s(P=>l?.(M[0],P.currentTarget),"onClick"),type:"button",children:[a(G2,{assets:M}),a("span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),x.drawn?a(
"div",{className:x.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":g?"true":"false",onBlur:s(()=>b.current=!1,"onBlur"),onFocus:s(()=>b.current=!0,"onFocus"),onTransitionEnd:x.onTransitionEnd,children:a(
"div",{children:a("div",{className:"cs-b-wk-body",children:z})})}):null]})}s(ol,"Worked");function Ow({user:e,notice:t=null,stored:n}){return e.notice?a(jv,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Ei,{item:r},or(r)))}):null,a("span",{children:e.text})]})}s(Ow,"UserMessage");function L2({turn:e,live:t,compacting:n,turnStartedAt:r=null,previousModel:o=null,chatBusy:i,
latestBuild:c,build:l=null,game:d,root:u,ctx:p,stored:m,playerOpen:h,onPlay:g,onClosePlayer:x,onFrame:y,onOpenAsset:b,onSend:k,isLast:v,helpers:S=null,pickedHelper:A=null}){let w=S?.helpers??[],N=Dv(Za(
e,u),S?.stepIds??[]),B=w.filter(ee=>ee.status==="working"&&(ee.waited||!t)),C=e.user,E=N.end,M=E?.at??null,z=t||e.items.length>0,P=C?.at??E?.startedAt??null,R=Ze(hd),T=t||!R&&N.entries.length>0,U=E?.status===
"complete"&&l?.state==="failed"?"error":E?.status??null,F=N.report,_=!t&&(l||F),q=t?null:Nw(N,u),W=l?.state==="failed"?null:q?.primary,G=N.frames,ae=G.at(-1)??null,Y=[...N.assets];for(let ee of[...G,...Qa(
N.replies,u),...q?.changes.map(le=>le.image)??[]])ee&&!Y.some(le=>le.path===ee.path&&le.version===ee.version)&&Y.push(ee);let Q=O(null);Q.current=Y;let re=Oe((ee,le)=>{let Ee=Q.current,je=Ee.findIndex(
He=>He.path===ee.path&&He.version===ee.version);je===-1?b([...Ee,ee],Ee.length,le):b(Ee,je,le)},[b]),oe=h&&!i,[X,de]=_w(),ie=!t&&l?.state!=="failed"&&!W&&ae?a(Mw,{frames:G,onOpen:re}):null,H=W?l?[]:[W]:
ie?G.map(ee=>ee.path):[],V=null,J=null;c&&d&&(i?J=_?a("span",{children:`Playable again when ${Ie} finishes`}):null:oe?V=a(_i,{onSend:k,build:l,ctx:p,game:d,note:N.note,onClose:x,onFrame:y,report:F,stored:m,
delivery:N.unfinished?null:N.delivery},`player:${d.id}`):tn(d)?V=a(Ss,{compact:!0,game:d,onPlay:g,state:"ready"}):V=a(Ss,{compact:!0,game:d,state:"unplayable"}));let Ne=v&&!i&&!t?a(Pw,{stored:m,suggestions:F?.
suggestions}):null,xe=oe||_||W?null:V,We=_||W?a(Bw,{art:q,primary:W,replay:ie,play:oe?null:V,nextSteps:oe?Ne:null,at:M,build:l,chatBusy:i,isLast:v,line:!!l&&!c,onOpenAsset:re,onSend:k,parts:{...N,startedAt:P??
null,endedAt:E?.at??null},playLabel:J,report:F}):ie,ge=N.outro.map((ee,le)=>a(Pn,{item:ee,featuredPaths:H,onOpenAsset:re,root:u},`o${le}`)),ue=f("section",{className:"cs-b-turn","data-live":t||void 0,
"data-turn":e.key,ref:X,children:[C?a(Ow,{notice:S?.notice,stored:m,user:C}):null,...e.items.filter(ee=>ee.kind==="user"&&ee.followup).map((ee,le)=>a(Ow,{user:ee},ee.submission??`followup${le}`)),z?f(
"div",{className:"cs-b-her",children:[C?.model&&o&&(C.model!==o.model||(C.effort??"")!==(o.effort??""))?a("div",{className:"cs-b-who",children:`${vt(C.model).name}${C.effort?` · ${Xo(C.effort)}`:""}`}):
null,...N.intro.map((ee,le)=>a(Pn,{item:ee,featuredPaths:H,onOpenAsset:re,root:u},`i${le}`)),T?a(ol,{compacting:n,endedAt:E?.at??null,folded:R,foldKey:m&&`${m}:${e.key}`,live:t,onOpenAsset:re,parts:N,
root:u,startedAt:P??r??(t?Date.now():null),status:U},"worked"):null,w.length?a(qv,{helpers:w,picked:A,stored:m},"helpers"):null,B.length?a(Wv,{helpers:B,stored:m},"waiting"):null,...ge,We,oe?V:null,xe&&
N.note?f("div",{className:"cs-b-bc",children:[xe,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:N.note})})]}):xe,...N.errors.map((ee,le)=>f("div",{className:"cs-b-\
card bad",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ee.text}),v&&!i&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.
test(ee.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>L.navigate(oo(/api key/i.test(ee.text)?"keys":"accounts",void 0,mn())),"onClick"),children:"Reconnect provider"}),v&&!i&&ee.resend?a("div",
{className:"cs-row",children:a(j,{onClick:s(()=>k(ee.resend.text,ee.resend.shown,ee.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${le}`)),N.buildFailed&&
!t&&!_?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:N.buildFailed}),
v&&!i?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>k("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ie} to fix it`})}):null]}):null,
E?.status==="interrupted"&&v&&!i?f("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>k("Please c\
arry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,oe?null:Ne]}):null]});return a(Ep.Provider,{value:!de,children:ue})}s(L2,"TurnView");var F2=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Gw=ro(L2,(e,t)=>F2(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.compacting===t.compacting&&e.turnStartedAt===t.turnStartedAt&&
e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===
t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Di=40,Lw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Fw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:c,onClosePlayer:l,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=Ze(Ki),x=t?.items??[],y=!!t?.busy,b=he(()=>jr(x,y),[x,y]),k=O(new Map),v=he(()=>{let H=new Map;for(let V of bd(b)){let J=JSON.stringify(V),Ne=k.current.get(V.key),xe=Ne&&Ne.sig===
J?Ne.build:V;k.current.set(V.key,{sig:J,build:xe}),H.set(V.index,xe)}return H},[b]),S=O(new Map),A=he(()=>{let H=new Map;for(let[V,J]of vd(b,t?.helpers)){let Ne=JSON.stringify(J),xe=S.current.get(V);S.
current.set(V,xe&&xe.sig===Ne?xe:{sig:Ne,bundle:J}),H.set(V,S.current.get(V).bundle)}return H},[b,t?.helpers]),w=ce(fi),N=he(()=>w?.stored===r?wd(A,w):null,[A,w,r]),B=Ze(Qt),C=O(null),E=O(!0),[M,z]=K(
!1),[P,R]=K(()=>ym(r,b,Di)??Di),T=O(!1);pe(()=>{let H=ym(r,b,Di);T.current=H!==null,E.current=H===null,R(H??Di),z(H!==null)},[r]),pe(()=>{Sw(x)||Ew(C.current)},[r,P]);let U=O(null);pe(()=>{let H=C.current;
H&&(T.current?(T.current=!1,Aw(r,H),_()):U.current!=null?(H.scrollTop=H.scrollHeight-U.current,U.current=null):E.current?H.scrollTop=H.scrollHeight:z(!0))},[x,t?.queued,t?.outbox,P]);let F=O(null),_=s(
()=>{F.current=ww(C.current)},"noteReading");I(()=>{let H=C.current,V=H?.firstElementChild;if(!V||typeof ResizeObserver!="function")return;let J=new ResizeObserver(()=>{let xe=F.current;U.current==null&&
(E.current?H.scrollTop=H.scrollHeight:xe?.node.isConnected&&(H.scrollTop+=xe.node.getBoundingClientRect().top-H.getBoundingClientRect().top-xe.offset,E.current=!!xe.closing&&Lw(H),z(We=>We&&!E.current)))}),
Ne=s(xe=>{E.current=!1,F.current={...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-H.getBoundingClientRect().top}},"hold");return J.observe(V),H.addEventListener(Fd,Ne),()=>{J.
disconnect(),H.removeEventListener(Fd,Ne)}},[r]);let q=s(()=>{let H=C.current;H&&(E.current=Lw(H),F.current=kw(r,H,E.current),E.current&&M&&z(!1))},"onScroll"),W=s(()=>{let H=C.current;E.current=!0,z(
!1),H?.scrollTo?.({behavior:"smooth",top:H.scrollHeight})},"jump"),[G,ae]=K(null);I(()=>{if(!m)return;let H=b.findIndex(J=>J.key===m.key);if(H===-1)return;if(H<b.length-P){R(b.length-H);return}let V=C.
current?.querySelector?.(`[data-turn="${m.key}"]`);V&&(h(null),E.current=!1,V.scrollIntoView?.({block:"start"}),_(),ae({node:V}))},[m,P,b,h]),I(()=>{if(!G)return;let{node:H}=G;H.setAttribute("data-fla\
sh","true");let V=setTimeout(()=>H.removeAttribute("data-flash"),1600);return()=>{clearTimeout(V),H.removeAttribute("data-flash")}},[G]);let Y=Ze(Wr),Q=Oe((H,V,J)=>Y({assets:H,index:V,opener:J}),[Y]),
re=he(()=>{for(let H=b.length-1;H>=0;H-=1)if(Pv(b[H]))return H;return-1},[b]),oe=Math.max(0,b.length-P),X=b.length-1,de=he(()=>{let H=[],V=null;return b.forEach((J,Ne)=>{H[Ne]=V,J.user?.model&&(V={model:J.
user.model,effort:J.user.effort??""})}),H},[b]),ie=kd(t);return a(Xa.Provider,{value:ie,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:C,children:f("di\
v",{className:"cs-b-col",children:[oe>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let H=C.current;U.current=H?H.scrollHeight-H.scrollTop:null,R(V=>V+Di)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(oe,Di)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(oe).map((H,V)=>{let J=oe+V;return a(Gw,{build:v.get(J)??null,chatBusy:y,compacting:y&&J===X&&t.
activity==="compacting",ctx:e,game:J===re?o:null,isLast:J===X,helpers:A.get(H.key)??null,pickedHelper:A.get(H.key)?.helpers.includes(N)?N:null,latestBuild:J===re,live:y&&J===X,turnStartedAt:y&&J===X?t?.
turnStartedAt??null:null,previousModel:de[J]??null,onClosePlayer:l,onFrame:d,onOpenAsset:Q,onPlay:c,onSend:u,playerOpen:J===re&&i,root:B,stored:r,turn:H},H.key)}),n,...[...wf(t),...bx(t)].map((H,V)=>a(
xw,{chat:t,stored:r,item:H},H.submission??`q${V}`)),t?.lost?.length&&!y?a(z2,{chat:t,stored:r},"lost"):null,re===-1&&(i||tn(o))&&b.length&&!y?a("div",{className:"cs-b-her",children:i?a(_i,{delivery:null,
onSend:u,ctx:e,game:o,note:null,onClose:l,onFrame:d,stored:r},`player:${o.id}`):a(Ss,{game:o,onPlay:c,state:"ready"})}):null,g.tail]})}),M?f("button",{className:"cs-b-jump",onClick:W,type:"button",children:[
a(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(Fw,"Transcript");function z2({chat:e,stored:t}){let n=wf(e).length+mi(e).length,r=us();return f("div",{className:"cs-b-card warn",children:[f("\
div",{className:"cs-row",children:[a(D,{name:"debug-pause",size:14}),a("b",{children:`${Ie} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Ie} was working\
, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${Ie} pick up where it stopped.`}`}),
e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:s(()=>{jx(t)},"onClick"),size:"sm",children:e.resuming?
"Continuing…":"Continue"})})]})}s(z2,"LostTurnCard");function zw({state:e,mountedGame:t,leave:n},r,o,i,c){let l=r?.id,{key:d}=Ze(Cr),u=ce(t),p=Oe(w=>t.set(w?l:null),[t,l]),{openFor:m,since:h,capture:g}=ce(e),x=ce(h),y=ce(kr),b=y[l],k=b?.fromHistory?b:null;
I(()=>{g()},[g,k]),I(()=>{if(!l||o?.busy||o?.opening)return;let w=e.get(),N=b&&b.seq>(w.seen[l]?.seq??0),B=w.startedChat&&[b?.sessionId,b?.conversationId].some(E=>E===w.startedChat||wn.get(E)===w.startedChat),
C=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!k&&x!==void 0;w.since===h&&N&&(B||C)&&(e.set({...w,openFor:l,seen:y}),c())},[e,l,y,b,k,h,x,o?.busy,o?.opening,c]);let v=x!==void 0,S=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&S&&l&&m===l&&tn(r,u===l)),onBound:s(w=>ew(d,l,w),"onBound"),onFrame:p,onPlay:Oe(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:kr.get()})),"onClosePlayer")}}s(zw,"useInlinePlayer");function Uw(e,t,n){let[r]=K(()=>t!==null?t:Ge(e,po(e,"buildSelected"),"new")||"new"),o=t??r;return I(()=>{if(t===null){n(o);return}Me(e,po(e,"buildSelected"),t)},[e,n,o,t]),o}s(Uw,"useBuildSelection");function qw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:c,onSelect:l,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=ce(Se),g=ce(So),[x,y]=K({
bound:{},released:{}}),b=Uw(n,p,l),k=he(()=>r.map(se=>{let ye=se.session&&x.released[se.id]!==se.session.storedId?se.session:null,Re=x.bound[se.id],Ce=ye?.storedId,Qe=(!Ce||Ce===Re?.replaces?Re?.stored:
null)??Ce??null;return{...se,session:ye,title:se.displayTitle||se.title,buildSession:Qe}}),[r,x.bound,x.released]),v=he(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(ye=>ye.storedId===se.
storedId))].filter(se=>!k.some(ye=>ye.buildSession===se.storedId)),[d,i,k]),S=b.startsWith("pending:")?b.slice(8):null,A=S?k.find(se=>se.buildSession===S):null;I(()=>{A&&l(A.id)},[A?.id]),I(()=>{v.some(
se=>h[se.storedId]?.busy===!1)&&c()},[v.map(se=>h[se.storedId]?.busy).join(",")]);let w=A??k.find(se=>se.id===b)??null,N=v.find(se=>se.storedId===S)??null,B=b!=="new"&&!w&&!N,C=o&&B&&!S&&m.includes(b),
E=o&&B&&(S?!h[S]?.busy:!C),M=B&&(!o||!S),z=s(se=>{e&&u.choose(se===b?null:()=>l(se))},"select");I(()=>{E&&z("new")},[E,b]),I(()=>(Mc.set(w?.id??null),()=>Mc.set(null)),[w?.id]);let P=!!(w?.session&&w.
session.thisProfile===!1),R=P?null:w?.buildSession??N?.storedId??null,T=R?h[R]:null,[U,F]=K({}),_=w&&R&&U[w.id]===R?R:null,q=!!(w&&!P&&(!R||_));I(()=>{F(se=>{let ye=Object.entries(se).filter(([Re,Ce])=>k.
some(Qe=>Qe.id===Re&&Qe.buildSession===Ce));return ye.length===Object.keys(se).length?se:Object.fromEntries(ye)})},[k]);let[W,G,ae]=Hl(n,b==="new"||q),Y=g.has(w?.id),Q=!!(T?.opening||R&&!q&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted),re=fw(n,R,T?.runtime);I(()=>{R&&T?.runtime&&Lx(R,T.runtime)},[R]),I(()=>{!R||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===R&&w.session.
exists===!1?De(R,se=>se.missing?se:{...se,missing:!0}):Hc(R,w?.id))},[R,T?.runtime]),I(()=>{R&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&De(R,se=>({...se,seenAt:Date.now()}))},[R,T?.lastCompleteAt,
T?.busy]);let oe=zw(u,w,T,!M&&!P,c),X=s(()=>At()?(L.notify({kind:"warning",message:vn}),!0):!1,"refuseWhileUpdating"),de=s(async({idea:se,name:ye,plan:Re})=>{if(X())return!1;let Ce=null;try{Ce=await kf(
ye.trim()||"New game",W,ae.data);let Qe=await rr({action:"start",stored:Ce,name:ye.trim()||null,plan:Re}),lt=await Jl(Ce,Qe?.pending?.createdAt);if(!await Or(Ce,se.trim(),se.trim(),[],{mustLand:!0}))return rr(
{action:"cancel",stored:Ce}).catch(()=>{}),At()||L.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Be={storedId:Ce,name:ye.trim()||null,
createdAt:Date.now()/1e3};return t(qe=>[...qe,Be]),u.accept(lt,()=>l(`pending:${Ce}`)),c(),!0}catch(Qe){return L.notify({kind:"error",message:`Could not start the conversation: ${Ke(Qe).message}`}),Ce&&
rr({action:"cancel",stored:Ce}).catch(()=>{}),!1}},"startGame"),ie=s(async se=>{try{await rr({action:"cancel",stored:se.storedId})}catch(ye){L.notify({kind:"error",message:`Could not discard it: ${Ke(
ye).message}`});return}t(ye=>ye.filter(Re=>Re.storedId!==se.storedId)),z("new"),c()},"discard"),H=q?null:R,V=H?T:null,J=V?.unsettled?null:V?.items??null,Ne=x.bound[w?.id],xe=Ne&&Ne.stored===R?Ne.replaces??
w.id:R??w?.id??"",We=O(null);(!V?.busy||We.current===null)&&(We.current=J);let ge=he(()=>bd(jr(We.current??[])),[We.current]),ue=s(async(se,ye=[],Re=se,Ce)=>{if(X())return!1;let Qe=u.state.get().capture();
if(!q)return Qe&&await Qe,re(se,Re,ye,Ce);let{id:lt,title:Be}=w;if(So.get().has(lt))return!1;So.set(new Set([...So.get(),lt]));try{let qe=await kf(Be,W,ae.data);return X()?!1:(await Promise.all([rr({action:"\
bind",game:lt,stored:qe,..._?{replace:_}:{}}),Qe]),oe.onBound(qe),av(n,R,w,qe),y(Pe=>({...Pe,bound:{...Pe.bound,[lt]:{stored:qe,replaces:R}}})),c(),await Or(qe,se,Re,ye,Ce))}catch(qe){return L.notify(
{kind:"error",message:`Could not start the conversation: ${Ke(qe).message}`}),!1}finally{So.set(new Set([...So.get()].filter(qe=>qe!==lt)))}},"send"),ee=s(()=>{w&&R&&T?.missing&&!So.get().has(w.id)&&F(
se=>({...se,[w.id]:R}))},"startOver"),le=s(async se=>{let ye=se?.buildSession;if(ye){try{await rr({action:"unbind",game:se.id,stored:ye})}catch(Re){L.notify({kind:"error",message:`Could not stop editi\
ng ${se.title}: ${Ke(Re).message}`});return}pt("session.set_hidden",{session_id:ye,hidden:!1}).catch(Re=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ke(Re).message)),
y(Re=>{let Ce={...Re.bound};return delete Ce[se.id],{...Re,bound:Ce,released:{...Re.released,[se.id]:ye}}}),b===se.id&&z("new"),c()}},"stopEditing"),Ee=O({key:"",value:{}}),je=he(()=>{let se={};for(let[
Re,Ce]of Object.entries(h))se[Re]={busy:!!Ce?.busy,waiting:!!Ce?.items?.some(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered),unread:Re!==R&&(Ce?.lastCompleteAt??0)>(Ce?.seenAt??0)};let ye=JSON.
stringify(se);return ye!==Ee.current.key&&(Ee.current={key:ye,value:se}),Ee.current.value},[h,R]),He=w?.title??N?.name??(M?"Build":"New game"),Ue=he(()=>Qx(k,v,je,b),[k,v,je,b]),$e=he(()=>k.filter(se=>!se.
buildSession&&se.id!==b),[k,b]);return I(()=>{if(!e)return;let se=s(ye=>{if(!(ye.ctrlKey||ye.metaKey)||ye.altKey||ye.shiftKey||!/^[1-9]$/.test(ye.key))return;let Re=Ue[Number(ye.key)-1];Re&&(ye.preventDefault(),
z(Re.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Ue,e]),{builds:ge,composerKey:xe,discard:ie,draftOptions:ae,draftPick:W,elsewhere:P,entries:Ue,
fresh:q,game:w,inlinePlayer:oe,library:$e,opening:Q,pendingItem:N,refuseWhileUpdating:X,select:z,selected:b,send:ue,setDraftPick:G,shownChat:V,shownStored:H,startGame:de,startingGame:Y,startOver:ee,stopEditing:le,
stored:R,title:He,unreadable:C,waitingForSelection:M}}s(qw,"useBuildConversation");function jw({ctx:e,onShowGames:t,draftFocus:n,games:r,selection:o,onSelect:i,pendingGames:c,localPending:l,changePending:d,loaded:u,libraryError:p,unavailable:m=[],onLibraryChanged:h,playerVisit:g,hardwareOn:x=!1,
backendReady:y=!0,updating:b=!1}){let k=ce(fi),[v,S]=Jv(e),[A,w]=K(null),[N,B]=K(null),C=qw({backendReady:y,changePending:d,ctx:e,games:r,loaded:u,localPending:l,onLibraryChanged:h,onSelect:i,pendingGames:c,
playerVisit:g,selection:o,unavailable:m}),{builds:E,composerKey:M,discard:z,draftOptions:P,draftPick:R,elsewhere:T,entries:U,fresh:F,game:_,inlinePlayer:{onClosePlayer:q,onFrame:W,onPlay:G,playerOpen:ae},
library:Y,opening:Q,pendingItem:re,refuseWhileUpdating:oe,select:X,selected:de,send:ie,setDraftPick:H,shownChat:V,shownStored:J,startGame:Ne,startingGame:xe,startOver:We,stopEditing:ge,stored:ue,title:ee,
unreadable:le,waitingForSelection:Ee}=C,[je,He]=K(null);I(()=>He(null),[J,_?.id]);let Ue=s((te,Le,Je,Xe)=>ie(te,Je??[],Le??te,Xe),"sendFromTurn"),$e=a(Jx,{entries:U,library:Y,onRequestSeen:s(()=>B(null),
"onRequestSeen"),request:N,onDiscard:s(te=>z(te),"onDiscard"),onOpenChat:ir,onSelect:X,onStop:ge,selected:de,title:ee}),se=D0({builds:E,onShowGames:t,stop:s(()=>{$c(J)},"stop"),chat:V,ctx:e,game:_,hardwareOn:x,
onLibraryChanged:h,onPlay:G,pending:re,playing:ae,send:s(te=>ie(te),"send")}),ye=rv(e,!T&&y&&!b?_:null,J,V?.busy),Re=de==="new"?a("header",{className:"cs-b-head",children:$e}):f("header",{className:"c\
s-b-head",children:[$e,ye.header,se?se.track:a($x,{builds:E,chat:V,game:_}),se?null:a("span",{className:"cs-grow"}),_&&!T?a(Ln,{name:"build.gameActions",props:{ctx:e,game:_,busy:!!(b||V?.busy)}}):null,
_&&!T?a(Yx,{builds:E,busy:!!(V?.busy||V?.opening||V?.missing||V?.failure||xe||b),game:_,stored:J,onRestore:s((te,Le,Je)=>!oe()&&Hx(_.id,te,Le,Je,(Xe,wt)=>ie(Xe,[],wt,{mustLand:!0}),h),"onRestore"),onShow:s(
te=>w({key:te,stored:J}),"onShow")},_.id):null,re&&!V?.busy?a(j,{onClick:s(()=>{z(re)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Ce=V?.runtime&&V.busy?V.items?.find(te=>(te.kind===
"clarify"||te.kind==="approval")&&!te.answered):null,Qe=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Q?"Opening the conversation…":
`Tell ${Ie} what to make or change in ${ee}.`}),Q?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),lt=p||(le?"Could not read the selected game.":null),Be=lt?
a("p",{className:"cs-error cs-b-library-error",role:"alert",children:lt},"library-error"):null,qe;Ee?qe=lt?null:a("div",{className:"cs-b-empty",children:a(rt,{quiet:!0,children:"Reading your games…"})}):
T?qe=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${_.session.profileName?`“${_.session.profileName}”`:"other"} Hermes profil\
e. Switch to that profile to keep working on it here.`})}):V?.missing?qe=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Herme\
s. The game itself is fine."}),_?a(j,{disabled:xe,onClick:We,size:"sm",children:"Start a new conversation"}):null]}):V?.failure?qe=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",
children:`Could not open this conversation: ${V.failure}`}),a(j,{onClick:s(()=>{La(J)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!V?.items?.length||V.unsettled)&&!V?.busy?qe=a(
"div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Qe,ye.inline,(ae||tn(_))&&!Q?a("div",{className:"cs-b-her",children:ae?a(_i,{delivery:null,ctx:e,game:_,onSend:Ue,note:null,
onClose:q,onFrame:W,stored:J},`player:${_.id}`):a(Ss,{game:_,onPlay:G,state:"ready"})}):null]})}):qe=a(Fw,{chat:V,contributions:ye.inline,ctx:e,empty:Qe,game:_,onClosePlayer:q,onFrame:W,onPlay:G,onSend:Ue,
focusTurn:A?.stored===J?A:null,onFocusHandled:w,playerOpen:ae,stored:J},J??"none");let Pe=!!(R.model&&!P.isFetching),Tt=!y||b||xe||T||V?.missing||V?.failure||V?.deleted,_t=!Ee&&a(hv,{busy:!!V?.busy,game:_,
disabled:!!(Tt||V?.opening||!F&&!V?.runtime),awaitingModel:F&&!Pe,draftOnly:!!(!Tt&&J&&Q&&_?.session?.exists!==!1),onSend:ie,onStop:s(()=>{$c(J)},"onStop"),picker:T||V?.missing?null:F?a(Jf,{ctx:e,disabled:xe||
b,onPick:H,options:P,pick:R}):J?a(yv,{chat:V,ctx:e,disabled:!V?.runtime,stored:J}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":xe?"Starting the conversation…":V?.busy?
`Reply to ${Ie}…`:se?.placeholder??`Tell ${Ie} what to change in ${ee}…`,status:V?a(pw,{chat:{...V,stored:J},onStop:s(()=>{$c(J)},"onStop")}):null,ask:Ce&&J?a(uw,{item:Ce,stored:J},Ce.requestId??"\
prompt"):se?.ask??null,review:se?.review??null,stored:J,ctx:e,conversation:ue},`composer:${M}`),Kt=de==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(uo,{id:"platformer"},"level"),Re,Be,
a(sc,{ctx:e,draftFocus:n,onStart:Ne,modelReady:Pe,options:P,updating:b,picker:a(Jf,{ctx:e,onPick:H,options:P,pick:R,up:!1})},"new"),a(Xx,{entries:U,onAll:s(te=>B(Le=>({view:te,seq:(Le?.seq??0)+1})),"o\
nAll"),onSelect:X,others:Y},"shelf")]}):f("div",{className:"cs-b-chat",children:[Re,Be,f("div",{className:"cs-b-body",children:[...se?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b\
-plan-main",children:[a(Ki.Provider,{value:se.view,children:a(hd.Provider,{value:se.quiet,children:qe})},"body"),_t]},"main"),se.sheet]},"plan")]:[qe,_t],je?a(Td,{...je,chat:V,game:_,notes:se?.notes,onClose:s(
()=>He(null),"onClose"),onNotes:se?.onNotes,onSend:J?(...te)=>Wx(J,...te):null},"popup"):null]})]}),Et=de!=="new"&&V&&k?.stored===J?a(e0,{chat:V,onWidth:S,picked:k,stored:J,width:v},`helper:${J}:${k.key}`):
null;return a(Qt.Provider,{value:dw(_,V?.items??[]),children:a(Wr.Provider,{value:He,children:f("div",{className:"cs-b","data-helper":Et?"true":void 0,style:Et?Zv(v):void 0,children:[Kt,Et]})})})}s(jw,
"BuildPage");function Ww({status:e}){let t=e.data?.profile,[n,r]=K(!1),[o,i]=K(null),c=!!t?.studio?.exists,l=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await tf(t),L.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:c?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Dn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(c?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(rt,{children:c?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
l?a(rt,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:l?"ghost":"default",children:c?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Ww,"StudioNeeded");function Hw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Hw,"blockRetainedControls");function U2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&hp(e)||Hw(e)}s(U2,"blockRetainedKeys");function $w({shell:e}){if(!e.preparing)return a(q2,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(uo,{id:"platformer"}),a(sc,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s($w,"Build");function q2({shell:e}){let t=he(()=>e.gameList.filter(o=>!$t(o)),[e.gameList]);if(!e.retainingBuild&&!ut()&&!e.ambientStudio)return a(
Ww,{status:e.status},"studio-needed");let n=a(jw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,onShowGames:s(()=>e.
go("games"),"onShowGames"),pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.
phase==="updating"},"build"),r=e.retainingBuild?Hw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?U2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(q2,"C\
onnectedBuild");var sl=new Map,Lo=null,j2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function wm(){Lo=null;let e=[...sl];sl.clear();
for(let[t,n]of e){De(t,o=>n.reduce(zx,o));let r=Se.get()[t];r&&!r.busy&&r.heldPick&&Tr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&vi(t)}}s(wm,"flushChat\
Events");function W2(e,t){let n=sl.get(e);if(n?n.push(t):sl.set(e,[t]),!j2.has(t.type)){Lo&&Lo.cancel(),wm();return}if(!Lo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(wm);Lo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(wm,50);Lo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(W2,"queueChatEvent");var H2=An();
function Yw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;Ux();let n=H2(e,()=>{qx(),Lo?.cancel(),Lo=null,sl.clear(),mx()});if(n.add(bw()),!!t)for(let r of fx)
n.add(t(r,o=>{if(!n.active())return;let i=wn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){La(i);return}W2(i,o)}}))}s(Yw,"watchBuildChats");var Vw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var $2="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Jw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${Z};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${Z};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${Z};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${Ye};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${Z};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${Z};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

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
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${Z};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${Z};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{
padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${$2};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${Z};font-style:normal\
;
letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5p\
x;
width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);display:grid;gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-p\
m-set,
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Ye}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Zw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
:0;border-radius:8px;
cursor:pointer;display:block;overflow:hidden;padding:0;width:100%}.cs-b-pc-screen:disabled{cursor:default;opacity:.62}.cs-b-pc-img{aspect-ratio:160 / 144;display:block;image-rendering:pixelated;object\
-fit:cover;
width:100%}.cs-b-pc-go{align-items:center;appearance:none;backdrop-filter:blur(6px);background:color-mix(in srgb,black 62%,transparent);border:0;border-radius:999px;bottom:8px;color:white;cursor:point\
er;
display:inline-flex;font:inherit;font-size:12.5px;font-weight:600;gap:6px;left:8px;padding:6px 13px 6px 10px;position:absolute;transition:background .12s ease}.cs-b-pc-go:hover{background:color-mix(in\

srgb,black 78%,transparent)}.cs-b-pc-wait{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pc.compact{width:auto}.cs-b-pc.compact .cs-b-pc-go{background:var(--ui-accent);border-radius:8px;color:var(\
--ui-bg-editor);
font-size:13px;padding:9px 16px;position:static}.cs-b-pc.compact .cs-b-pc-go:hover{filter:brightness(1.1)}.cs-ip{animation:cs-b-in .22s ease-out;background:color-mix(in srgb,var(--ui-bg-editor) 70%,bl\
ack);
border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-tertiary);container-type:inline-size;display:flex;flex-direction:column;overflow:hidden}.cs-ip-bar{align-items:center;background:var(--ui-bg-sec\
ondary);
border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:4px;min-height:40px;padding:5px 8px 5px 12px;white-space:nowrap}.cs-ip-game .cs-ip-bar{background:none;border:0;flex-wrap:wrap;justif\
y-content:center;
padding:0 4px 8px}.cs-ip-game .cs-ip-pop{bottom:calc(100% + 6px);left:50%;max-height:min(var(--cs-ip-height),65vh);max-width:95cqi;right:auto;top:auto;transform:translateX(-50%)}.cs-ip-game .cs-ip-men\
u:first-child
.cs-ip-pop{left:0;transform:none}.cs-ip-game .cs-ip-lbl{max-width:90px;overflow:hidden;text-overflow:ellipsis}.cs-ip-bar.annotating{background:color-mix(in srgb,var(--ui-accent) 14%,var(--ui-bg-second\
ary))}
.cs-ip-title{font-size:12.5px;margin-left:4px;overflow:hidden;text-overflow:ellipsis}.cs-ip-hint{font-size:12px;margin-left:6px;overflow:hidden;text-overflow:ellipsis}.cs-ip-hint.marked{color:var(--ui\
-accent);
font-weight:600}.cs-ip-ann-ic{color:var(--ui-accent);display:inline-flex}.cs-ip-btn{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:\
inline-flex;
flex:none;font:inherit;font-size:12px;gap:5px;height:28px;padding:0 7px}.cs-ip-btn:hover:not(:disabled){background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-btn:disabled{cursor:default\
;
opacity:.45}.cs-ip-btn[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 18%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 55%,transparent);color:var(--ui-t\
ext-primary)}
.cs-ip-btn.primary{background:var(--ui-accent);color:white}.cs-ip-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--ui-accent) 85%,white);color:white}.cs-ip-menu{flex:none;position:r\
elative}
.cs-ip-pop{background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:9px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb\
,black
35%,transparent);display:flex;flex-direction:column;max-height:300px;min-width:170px;overflow-y:auto;padding:4px;position:absolute;right:0;top:calc(100% + 6px);z-index:20}.cs-ip-pop-row{align-items:ce\
nter;
background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:8px;padding:6px 8px;text-align:left}.cs-ip-pop-row:hover{backgro\
und:var(--ui-bg-tertiary);
color:var(--ui-text-primary)}.cs-ip-pop-row>span{flex:1}.cs-ip-swatch{border-radius:4px;box-shadow:inset 0 0 0 1px color-mix(in srgb,white 25%,transparent);display:block;height:14px;width:14px}.cs-ip-\
body{
display:flex;flex-wrap:wrap;min-height:0}.cs-ip-game{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip.narrow .cs-ip-game{flex:1 0 100%;order:-1}.cs-ip-feedback:not([hidden]){display:flex;f\
lex:1
0 100%;min-width:0}.cs-ip.testing .cs-ip-feedback{border-left:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;flex:0 0 var(--cs-ip-rail)}.cs-ip.testing:not(.narrow) .cs-ip-game{min-height:44\
0px}
.cs-ip.testing:not(.narrow) .cs-ip-feedback{contain:size;overflow-y:auto}.cs-ip.narrow.testing .cs-ip-feedback,.cs-ip.narrow .cs-pc{border-top:1px solid var(--ui-stroke-tertiary);flex:1 1 145px;max-he\
ight:var(--cs-ip-below);
overflow-y:auto}.cs-ip.narrow .cs-ip-aside{width:100%}.cs-ip-aside{border-right:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;flex-direction:column;gap:12px;overflow\
-y:auto;
padding:12px;width:220px}.cs-ip-stage{align-items:center;background:radial-gradient(ellipse at center,color-mix(in srgb,var(--ui-bg-editor) 85%,black),color-mix(in srgb,var(--ui-bg-editor) 55%,black) \
75%);
display:flex;flex:1;flex-direction:column;justify-content:center;min-width:0;padding:16px}.cs-ip-screen{flex:none;max-width:100%;position:relative}.cs-ip-screen[data-view=screen]{border-radius:4px;box\
-shadow:0
0 0 1px color-mix(in srgb,white 8%,transparent),0 20px 50px color-mix(in srgb,black 55%,transparent);overflow:hidden}.cs-ip-screen:fullscreen{align-items:center;background:black;border-radius:0;displa\
y:flex;
height:100%;justify-content:center;width:100%}.cs-ip-fit{flex:none;max-width:100%}.cs-ip-fit>.cs-rp-stage{height:100%;width:100%}.cs-ip-panel{background:var(--ui-bg-secondary);border-left:1px solid va\
r(--ui-stroke-tertiary);
display:flex;flex:none;flex-direction:column;gap:4px;font-size:12.5px;overflow-y:auto;padding:12px 14px;width:300px}.cs-ip-panel.tabs{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);box-s\
izing:border-box;
min-width:0;padding-top:0;width:100%}.cs-ip-sh{align-items:center;color:var(--ui-text-quaternary);display:flex;font:700 10px ${Z};justify-content:space-between;letter-spacing:.08em;margin-top:10px;
text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;li\
st-style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${Z};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc{animation:none}}`,Xw=`.cs-pc{background:var(--ui-bg-secondary);border-right:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;flex:0 0 var(--cs-ip-rail);min-width:0;overflow-y:\
auto;padding:10px 12px}.cs-ip:not(.narrow)
.cs-ip-body>.cs-pc{contain:size}.cs-ip-aside .cs-pc{border:0;flex:none;padding:0}.cs-pc-heading{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;font-si\
ze:13px;
font-weight:600;gap:5px;padding-bottom:9px}.cs-pc-heading b{font-weight:inherit}.cs-pc-heading .cs-ip-btn{padding:0 3px}.cs-pc-heading>.codicon,.cs-pc .cs-b-link{color:var(--ui-text-secondary)}.cs-pc \
.cs-b-link{
align-items:center;display:inline-flex;font-size:12px;gap:4px;margin-top:8px}.cs-pc-row{align-items:center;display:flex;flex-wrap:wrap;font-size:12.5px;gap:6px;justify-content:space-between;padding:11\
px
0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-name{flex:1 1 52px;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);displ\
ay:block;
font-size:11.5px}.cs-pc-caps{display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--u\
i-stroke-secondary);
border-bottom-width:2px;border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${Z};max-width:100%;min-height:23px;min-width:21px;overflow-wrap:anywhere;padding:0 4px;place\
-items:center}
.cs-pc-caps kbd.held{background:var(--ui-accent);border-color:var(--ui-accent);color:white;transform:translateY(1px)}.cs-pc-row:has(.cs-pc-pad) .cs-pc-name{flex-basis:100%}.cs-pc-caps:has(.cs-pc-pad){\

display:flex;flex-wrap:wrap;gap:5px}.cs-pc-caps .cs-pc-pad{display:grid;gap:2px;grid-template-columns:repeat(3,21px)}.cs-pc-pad kbd:nth-child(2){grid-area:1 / 2}.cs-pc-pad kbd:first-child{grid-area:2 \
/
1}.cs-pc-pad kbd:nth-child(3){grid-area:2 / 2}.cs-pc-pad kbd:last-child{grid-area:2 / 3}.cs-pt-footer,.cs-pt-row,.cs-pt-entry{align-items:center;display:flex;gap:8px}.cs-pt-footer,.cs-pt-row{flex-wrap\
:wrap}
.cs-pt-footer,.cs-pt-panel{background:var(--ui-bg-secondary);border:0;border-top:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;margin:0;min-width:0;padding:10px 14px;width:100%}.cs-pt-foot\
er
.cs-b-pm-btn,.cs-pt-panel .cs-b-pm-btn,.cs-pt-editor .cs-b-pm-btn,.cs-pt-panel .cs-b-link,.cs-pt-footer .cs-b-link{align-items:center;display:inline-flex;gap:6px}.cs-pt-note{color:var(--ui-text-second\
ary);
flex:1 1 110px;font-size:12px;overflow-wrap:anywhere}.cs-pt-note+.cs-grow{display:none}.cs-pt-badge{background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${Z};\

padding:2px 5px}.cs-pt-panel{border:0;display:flex;flex-direction:column;gap:10px;padding:10px 12px;scroll-margin-block:12px}.cs-pt-panel>*{flex-shrink:0}.cs-pt-panel .cs-b-link{color:var(--ui-text-se\
condary);
font-size:12px}.cs-pt-panel .cs-ip-btn{padding:0 3px}.cs-pt-options{display:grid;gap:7px;grid-template-columns:minmax(0,1fr)}.cs-pt-issue{align-self:flex-start;margin-top:auto}.cs-ip.narrow .cs-pt-pan\
el{
gap:6px}.cs-ip.narrow .cs-pt-options{gap:5px;grid-template-columns:repeat(auto-fit,minmax(min(108px,100%),1fr))}.cs-ip.narrow .cs-pt-options button{padding:5px 8px}.cs-pt-progress{color:var(--ui-text-\
tertiary);
font:11px ${Z}}.cs-pt-question{font-size:13px;font-weight:500;line-height:1.4;overflow-wrap:anywhere}.cs-pt-panel .cs-b-sugg-chip{border-radius:8px;border-style:solid;font-size:12.5px;overflow-wrap:an\
ywhere;
padding:6px 12px}.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);border:1px solid var(--ui-accent);color:var(--ui-text-primary)}.cs-pt-en\
try{
flex-wrap:wrap;background:var(--ui-bg-editor);border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);padding:8px 10px}.cs-pt-entry:focus-within{box-shadow:inset 0 0 0 1px var(--ui-acc\
ent)}
.cs-pt-entry textarea{background:none;border:0;color:inherit;flex:1 1 90px;font:inherit;min-width:0;outline:none;padding:0;resize:vertical}.cs-pt-thumb{flex:none;position:relative;width:50px}.cs-pt-th\
umb
img,.cs-pt-image img{border-radius:5px;display:block;image-rendering:pixelated;width:100%}.cs-pt-answer{border-bottom:1px solid var(--ui-stroke-tertiary);padding:10px 0}.cs-pt-answer .cs-grow{min-widt\
h:80px;
overflow-wrap:anywhere;white-space:pre-wrap}.cs-pt-list{max-height:260px;overflow-y:auto}.cs-pt-list .cs-b-pm-eyebrow{display:block;margin:10px 0 5px}.cs-pt-check{align-items:center;background:none;bo\
rder:0;
border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;justify-content:space-between;overflow-wrap:anywhere;padding:7px;text-align:left;width:100%}.cs-pt-che\
ck:hover{
background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-stage.marking{position:relative}.cs-ip-stage.marking .cs-ip-screen{visibility:hidden}.cs-pt-editor{align-items:center;container-typ\
e:size;
background:var(--ui-bg-editor);display:flex;flex-direction:column;gap:12px;inset:0;justify-content:center;padding:12px;position:absolute}.cs-pt-image{aspect-ratio:10 / 9;background:transparent;border:\
0;
cursor:crosshair;display:block;padding:0;position:relative;width:min(100cqw,calc((100cqh - 48px) * 10 / 9))}.cs-pt-pin{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);border:2px solid w\
hite;
border-radius:4px;box-shadow:0 0 0 2px var(--ui-accent);height:8%;left:50%;pointer-events:none;position:absolute;top:50%;transform:translate(-50%,-50%);width:7.2%}.cs-pt-pin .cs-ip-n{box-shadow:0 0 0 \
1px
white;position:absolute;right:-10px;top:-10px}.cs-pt-thumb .cs-pt-pin{background:var(--ui-accent);border-radius:50%;height:8px;width:8px}.cs-pt-thumb .cs-ip-n{display:none}@container (max-width: 460px\
){
.cs-ip-bar{gap:1px;padding-left:8px}.cs-ip-bar .cs-ip-btn{padding:0 5px}.cs-pt-panel,.cs-pt-footer{padding:10px}.cs-pt-row,.cs-pt-footer{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5\
px
8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var e1=50,t1=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${e1}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
font:10.5px/20px ${Z};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-d\
irection:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${Z}}.cs-b-said\
{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${Z}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:\
normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${Z};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,n1=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${Z};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${Z};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,r1=`.cs-b-bc{align-items:center;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;\
gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);padding-left:12px}
.cs-b-bc-info{align-items:center;display:flex;flex:1 1 auto;flex-wrap:wrap;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:600;line-height:1.35;min-width:0\
;
overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size:12px;gap:4px 10px}.cs-b-bn{b\
order-radius:5px;
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${Z};padding:4px 6px}.cs-b-bn.old{color:var(--ui-text-tertiary)}.cs-b-bn.bad{box-shadow\
:inset
0 0 0 1px color-mix(in srgb,var(--ui-red) 55%,transparent);color:var(--ui-red)}.cs-b-bc-unfinished{border-radius:5px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 45%,transparent);colo\
r:var(--ui-yellow);
flex:none;font-size:11px;font-weight:600;padding:2px 6px}.cs-b-bc-unfinished-why .cs-eyebrow{color:var(--ui-yellow)}.cs-b-bc-note{color:var(--ui-text-secondary);font-size:12.5px;line-height:1.45;margi\
n:0}
.cs-b-bc .cs-b-cmd{align-self:stretch}.cs-b-bc-counts,.cs-b-bc-lines{color:var(--ui-text-tertiary);display:grid;gap:6px 20px;list-style:none;margin:0;padding:0}.cs-b-bc-counts{display:flex;flex-wrap:w\
rap;
font-size:13px}.cs-b-bc-counts li,.cs-b-bc-lines li{align-items:flex-start;display:flex;gap:8px;min-width:0}.cs-b-bc-counts b{color:var(--ui-text-primary);font-weight:600;margin-right:-3px}.cs-b-bc-li\
nes{
color:var(--ui-text-secondary);grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));line-height:20px;margin-top:6px}.cs-b-bc-lines.one{grid-template-columns:1fr}.cs-b-bc-ico{align-items\
:center;
color:var(--ui-text-tertiary);display:inline-flex;flex:none;height:20px;justify-content:center;width:14px}.cs-b-bc-ico.ok{color:var(--ui-green)}.cs-b-bc-ico.bad{color:var(--ui-red)}.cs-b-bc-ico.warn{c\
olor:var(--ui-yellow)}
.cs-b-bc .cs-b-bc-more{color:var(--ui-text-secondary);align-items:center;display:inline-flex;font-size:13px;gap:3px}.cs-b-bc-details{align-self:stretch;border-left:2px solid var(--ui-stroke-tertiary);\

display:grid;flex:1 1 100%;font-size:12.5px;gap:14px 20px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));margin-left:2px;padding:2px 0 2px 14px}.cs-b-bc-wide,.cs-b-bc-details .cs-b\
-next-steps{
grid-column:1 / -1}.cs-b-bc-details p{color:var(--ui-text-secondary);line-height:1.5;margin:6px 0 0}.cs-b-bc-details .cs-b-bc-sum{margin:0}.cs-b-bc-changes{display:flex;flex-wrap:wrap;font-size:12.5px\
;
gap:8px 20px;list-style:none;margin:6px 0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:n\
one;
font:700 12px ${Z};text-align:center;width:10px}.cs-b-bc-changes li[data-kind=added] .cs-b-bc-mark{color:var(--ui-green)}.cs-b-bc-changes li[data-kind=removed] .cs-b-bc-mark{color:var(--ui-red)}.cs-b-\
ba{
display:flex;flex-direction:column;gap:8px}.cs-b-ba-pair{align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px}.cs-b-ba-side{align-items:center;appearance:none;background:repeating-conic-gradien\
t(var(--ui-bg-quaternary)
0 25%,var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);box-sizing:border-box;cursor:zoom-in;display:flex;flex:none;height:52px\
;
justify-content:center;padding:4px;width:52px}.cs-b-ba-side.cover{aspect-ratio:10 / 9;height:auto;max-width:100%;overflow:hidden;padding:0;width:160px}.cs-b-ba-side:not(.now){opacity:.72}.cs-b-ba-side\

img,.cs-b-ba-side .cs-b-spr{height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:auto}.cs-b-ba-cap{color:var(--ui-text-secondary);font-size:12px}.cs-b-ba-arrow\
{
color:var(--ui-text-quaternary);flex:none;font-size:15px}.cs-b-ba-side.now+button{margin-left:8px}.cs-b-replay{align-items:center;display:flex;flex-wrap:wrap;gap:16px;max-width:565px}.cs-b-replay .cs-\
b-th{
aspect-ratio:160 / 144;height:auto;max-width:100%;padding:0;width:160px}.cs-b-replay .cs-b-th img{image-rendering:pixelated;object-fit:contain}.cs-b-replay .cs-b-link{align-items:center;align-self:fle\
x-start;
display:inline-flex;gap:4px}.cs-b-replay input{accent-color:var(--ui-accent);max-width:120px}.cs-b-bc.bad .cs-b-bc-info{align-items:flex-start;flex-direction:column}.cs-b-bc.line{gap:10px}.cs-b-next-s\
teps{
display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.cs-b-sugg-chip{appearance:none;background:transparent;border:1px dashed var(--ui-stroke-secondary);border-radius:14px;color:var(--ui-text-\
secondary);
cursor:pointer;font:inherit;font-size:13px;line-height:1.4;padding:6px 13px;text-align:left;transition:border-color .12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui\
-accent);
color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,o1=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;tr\
ansition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[data-settled]:hover,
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${e1}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var s1="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",i1=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Z};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ye};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${Z};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${Z};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${s1} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${Z};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ye};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${s1}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${Z};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${Z};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${Z};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function a1({game:e,prompt:t}){if($t(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Ao(n?e.session.storedId:"",t)}s(a1,"coverRequested");var l1={id:"build",label:"Build",
Page:$w,pad:"build",css:[mb,t1,i1,Zw,n1,Vw,r1,hb,Qw,gb,o1,Jw,gg,Xw,bb],register:s(e=>{Yw(e),Ab(e),Uu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props:\
 { ctx, game, busy }."},listens:{"games.coverRequested":a1,"games.chatPromptRequested":a1,"emulator.presented":s(e=>ep(e),"emulator.presented"),"games.removed":s(e=>hx(e?.deleted),"games.removed")}};var km=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function c1(e,t){let[n,r]=K(()=>({base:3e4,delay:km(3e4)})),o=ze(),i=we({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await ve(Ut,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),c=t&&i.data?.cards&&i.data.games.length>0,l=O(
null),{refetch:d,isFetching:u,data:p}=i;I(()=>{c?!u&&l.current!==p&&(l.current=p,d({cancelRefetch:!1})):l.current=null},[c,u,p,d]);async function m(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:km(y)}),x}s(m,"refetch"),ec(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:c}}s(c1,"useCatalogue");function il(e,t,n,r=!0,o){let i=ze();return we({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:c})=>{if(o&&!i.getQueryState(c)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let l=await ve(Ut,{action:"discoverAsset",id:t,sha256:n},3e4);if(!l?.ok||!l.
base64)throw new Error(l?.error||"Could not load image.");return"data:image/png;base64,"+l.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(c=>km(2e3*2**c),"retryDelay")})}s(il,"useImag\
e");function d1(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),c=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),l=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?c.sort((d,u)=>d.repository.localeCompare(u.repository)||l(d,u)):r==="genre"?c.sort((d,u)=>d.
genre.localeCompare(u.genre)||l(d,u)):c.sort(r==="reverse"?(d,u)=>l(u,d):l)}s(d1,"results");function u1(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)Y2(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(u1,"coverLoader");async function Y2(e){let t=e.map(r=>r.file),n;try{let r=await ve(Ut,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(Y2,"read");function V2({viaProfile:e,game:t,shot:n,index:r}){let o=il(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(V2,"Screenshot");function Q2({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,c=o.find(B=>B.install?.origin===i),l=c?.install,d=l&&(l.
commit===e.commit||l.version===e.version&&(l.romSha256??c.rom?.sha256)===e.rom.sha256),[u,p]=K(!1),[m,h]=K(null),[g,x]=K(null),y=O(!1),b=Bn(r),k=n[g],v=u||ot(k)||!!(g&&!k&&b[g]),S=!!(d&&!l.repair||k?.
state==="succeeded"),A=S?"View in Games":d?"Restore ROM":c?"Update":"Add to Games";I(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(S)return t.go("games");p(!0),x(null),h(null);
try{let B=await ve(Ut,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!B?.ok||!B.modes?.game?.ok)throw new Error(B?.error||B?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(B.source?.url!==i||B.commit!==e.commit||B.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(B.conflict)throw new Error(
"Another game in Games has this identity.");let C=B.alreadyInstalled?.find(M=>M.sameSource),E=await Xt(r,Ut,{reviewedSource:B.source,identity:B.id,title:B.title,commit:B.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(E.error)throw new Error(E.error);x(E.job?.id??E.requestId)}catch(B){h(B.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let N=m||k?.error?.error;return f(_e,
{children:[f(j,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(D,{name:v?"loading":S?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":A]}),N?a("p",{className:"cs-err\
or",role:"alert",children:N}):null]})}s(Q2,"AddGame");function p1({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,c=we({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ve(Ut,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[l,d]=K(null),u=c.isSuccess?c.data:null,p=t.cards?u:e,m=t.cards&&(c.isPending||c.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?l:p;return pe(()=>{m||d(p)},[m,p]),h?a(J2,{game:h,shell:n,jobs:r,back:o},h.commit):f(_e,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(D,{name:"arr\
ow-left",size:16}),"Discover"]}),c.isError?a("p",{role:"alert",className:"cs-error",children:c.error.message}):a(rt,{quiet:!0,children:"Loading game…"})]})}s(p1,"ListingDetail");function J2({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=il(o,e.id,e.cover.sha256),c=O(null);return I(()=>{c.current?.focus(),c.current?.scrollIntoView?.({block:"start"})},[]),f(_e,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:c,onClick:r,children:[a(D,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(Wt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(Q2,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((l,d)=>a(V2,{viaProfile:o,game:e,shot:l,index:d},l.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(J2,"GameDetail");var al=20;function Z2({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=ss(),c=il(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[c.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:c.data}):a("span",{className:"cs-screen ph",children:c.isError?a(D,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(Z2,"Cover");function f1({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Gr(t,n,r),[i,c]=K(""),l=c1(n,!!i.trim()),d=l.data?.games??[],u=he(u1,[]),[p,m]=K(""),[h,g]=K("title"),[x,y]=K(al),[b,k]=K(null),[v,S]=K(!1),A=O(null),w=O(null),N=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),B=he(()=>d1(d,i,p,h),[d,i,p,h]),C=l.isPending||l.needsDescriptions&&!l.isError,E=d.find(T=>T.id===b);pe(()=>{if(E||!A.current)return;let T=B.findIndex(_=>_.id===
A.current);if(T>=x){y(Math.ceil((T+1)/al)*al);return}let F=[...w.current?.querySelectorAll("button")||[]].find(_=>_.dataset.game===A.current);F?.focus(),F?.scrollIntoView?.({block:"nearest"}),A.current=
null},[E,x,B]),pe(()=>{l.isError||S(!1)},[l.isError]);async function M(){l.retryImages();let T=await l.refetch({cancelRefetch:!1});S(T.isError)}s(M,"refresh");function z(T){A.current=T.id,k(T.id)}s(z,
"open");function P(){A.current=B[x].id,y(x+al)}s(P,"more");function R(T){return U=>{T(U.target.value),y(al)}}return s(R,"filter"),f("section",{className:"cs-dis",children:[E?a(p1,{entry:E,snapshot:l.data,
shell:e,jobs:o,back:()=>k(null)},JSON.stringify([n,E.id])):f(_e,{children:[a(Zs,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:l.isFetching,onClick:()=>{M()},children:[a(D,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(D,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:R(c)})]}),f("select",{"aria-label":"Genre",value:p,onChange:R(m),children:[a("option",{value:"",children:"All genres"}),N.map(T=>a("option",{children:T},T))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:R(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),l.isError&&(!l.data||v||l.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:l.error?.message||"Could not load Discover."}):null,
l.isError&&!l.data?null:C?a(rt,{quiet:!0,children:"Loading games…"}):!B.length&&l.needsDescriptions?null:B.length?a("div",{ref:w,className:"cs-dis-grid",children:B.slice(0,x).map(T=>a(Z2,{game:T,viaProfile:n,
open:z,batch:l.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&x<B.length?a(j,{size:"sm",variant:"outline",onClick:P,children:"Show \
more"}):null]}),e.games.data?a(Ya,{ctx:t,jobs:o,games:r}):null]})}s(f1,"DiscoverPage");var m1=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
-dis-tools
label,.cs-dis-tools select{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);color:var(--ui-text-primary);font:12px/1.4 ${Z};min-width:0;padding:0 12px;height:38px}.cs-dis-too\
ls
label{align-items:center;display:flex;gap:9px;color:var(--ui-text-tertiary)}.cs-dis-tools input{background:transparent;border:none;color:var(--ui-text-primary);flex:1;font:inherit;min-width:0;outline:\
none}
.cs-dis-tools select{cursor:pointer}.cs-dis-tools label:focus-within,.cs-dis-tools select:focus-visible{border-color:var(--ui-accent);outline:1px solid var(--ui-accent)}.cs-dis-grid{display:grid;grid-\
template-columns:repeat(auto-fill,minmax(min(100%,clamp(178px,16cqi,280px)),1fr));
gap:28px clamp(14px,1.7cqi,26px)}.cs-dis-cover{all:unset;cursor:pointer;min-width:0;display:grid;align-content:start;gap:7px;grid-template-columns:minmax(0,1fr)}.cs-dis-cover .cs-screen,.cs-dis-shots \
img{
outline:1px solid var(--ui-stroke-secondary);outline-offset:-1px}.cs-dis-cover .cs-screen{margin-bottom:5px}.cs-dis-cover:hover .cs-screen,.cs-dis-cover:focus-visible .cs-screen{outline:2px solid var(\
--ui-accent);
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${Ye};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
hidden}
.cs-dis-meta{display:flex;justify-content:space-between;gap:8px;font:11px/1.4 ${Z};color:var(--ui-text-secondary)}.cs-dis-meta span+span{flex:none;color:var(--ui-accent)}.cs-dis-back{all:unset;align-i\
tems:center;
display:inline-flex;gap:8px;cursor:pointer;color:var(--ui-text-secondary);font:700 12px/1.4 ${Z};justify-self:start;scroll-margin-top:85px}.cs-dis-back:hover{color:var(--ui-accent)}.cs-dis-back:focus-\
visible{
outline:2px solid var(--ui-accent);outline-offset:4px}.cs-dis-game{display:grid;align-items:center;grid-template-columns:minmax(160px,min(28%,270px)) minmax(0,1fr);gap:clamp(24px,4cqi,64px)}.cs-dis-ga\
me
.cs-cart{pointer-events:none}.cs-dis-info{display:flex;flex-direction:column;gap:14px;overflow-wrap:anywhere;align-items:start}.cs-dis-author{color:var(--ui-accent);font:13px/1.4 ${Z}}.cs-dis .cs-lede\
{
white-space:pre-wrap;overflow-wrap:anywhere}.cs-dis .cs-error{flex-basis:100%}.cs-dis-shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:clamp(12px,2cqi,24px);ma\
x-width:1020px}
.cs-dis-shots .cs-screen{max-width:320px}@container (max-width: 620px){.cs-dis-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-dis-tools label{grid-column:1 / -1}.cs-dis-grid{grid-template-col\
umns:repeat(2,minmax(0,1fr))}
.cs-dis-cover strong{font-size:16px}.cs-dis-meta{flex-wrap:wrap;gap:3px 8px}.cs-dis-game{grid-template-columns:minmax(0,1fr)}.cs-dis-game .cs-cart{width:min(52%,184px);justify-self:center}.cs-dis-shot\
s{
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var h1={id:"discover",label:"Discover",Page:f1,flag:"discover",css:[m1]};function X2({game:e,open:t}){let n=we({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>qt(qh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(ma,{children:tt(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(ma,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(X2,"Captures");function Ud({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:c,onToggleCaptures:l,onFull:d,backendReady:u=!0}){let p=t?.id===Dt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(zt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Ln,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,$t(t)?null:a(Xs,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:c,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(zt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:l,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(zt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(X2,{game:t,
open:u&&i},"caps")]}s(Ud,"EmulatorBar");function qd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(qd,"OverPlayer");var jd="",Am=new WeakMap,g1="hermretro-page-style";function b1(e){jd=e}s(b1,"installPageStyles");function Wd(){return pe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Am.get(e);
if(!t){let n=e.getElementById(g1);n||(n=e.createElement("style"),n.id=g1,e.head.appendChild(n)),t={count:0,node:n},Am.set(e,t)}return t.node.textContent!==jd&&(t.node.textContent=jd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),Am.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:jd}):null}s(Wd,"PageStyle");var x1=be(!0),Yr=be(0),ll=be({}),Hd=be({}),Oi=new Map,$d=new Set,Sm=s(e=>`side:${e}`,"sideSurface"),y1=s(e=>`${$}.emulator.${e}`,"sideKey");var Yd=s((e,t)=>Hd.set({...Hd.get(),[e]:t}),"wait");function Vd(e,t){if(!t||typeof L.openWorkspace!="function")return!1;let n=y1(t.id),r=Sm(t.id),o=document.documentElement.dataset.shell==="portal";o?
Yd(t.id,!0):jt(r);try{let i=L.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(tR,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{Oi.delete(t.id),Yd(t.id,!1),En(r)},"onClose")});return Oi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Yd(t.id,!1),En(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Vd,"openSideEmulator");function eR(e){let[t,n]=K(typeof ResizeObserver!=
"function");return I(()=>Bt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(eR,"useOnScreen");function tR({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Dt,i=Sm(r),c=ce(Yt),l=ce(Yr),[d]=K(()=>typeof L.
paneVisibility=="function"?L.paneVisibility(n):x1),u=O(null),p=eR(u),m=ce(d)!==!1&&p,h=!!ce(Hd)[r],g=c===i,x=g&&m&&!o;I(()=>{m&&(h||c===null)&&(Yd(r,!1),jt(i))},[c,m,h]),I(()=>()=>En(i),[]);let y=we({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>ia(qt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=O({checking:x,tick:l}),k=y.data?.code==="NO_GAME";I(()=>Os("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),I(()=>{k&&!y.isError&&!y.isFetching&&Oi.get(r)?.()},[k,y.isError,y.isFetching]),I(()=>{let Q=b.current;b.current={checking:x,tick:l},x&&(!Q.checking||
l!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[x,l]);let v=o?qo:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,A]=K(0),[w,N]=K(null),[B,C]=K(!1),E=ce(ll)[r]??null,M=O(E?.seq??
0),[z,P]=K(null);I(()=>{let Q=E?.seq??0;Q!==M.current&&(M.current=Q,N(null),A(re=>re+1))},[E?.seq]);let R=E?.note&&z!==E.seq?E.note:null,{player:T,opened:U}=as({scope:"side",id:r,reload:S,game:y.data?.
game,queryFn:s(async()=>(await an(Jn,{id:r},3e4)).data,"queryFn"),enabled:g}),F=O(null),_=O(null),q=y.isError?null:is(y.data?.game,T.data),W=!!(g&&q&&w!==q),G=g&&T.data?.url?`${U}:${T.data.url}`:null,
ae=Xn({ctx:e,frameKey:G,frameRef:F,onAnnotate:s(Q=>aa(e,v,Q),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(Wd,{},"style"),...g?[a(Ud,{capturesOpen:B,ctx:e,focused:ae.focused,game:v,hardwareOn:Y,onAsk:s(()=>la(e,v,ae.snap),"onAsk"),onFull:s(()=>{_.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(Q=>!Q),"onToggleCaptures"),player:T},"bar"),R?f("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:R}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>P(E.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},
"note"):null,a(On,{game:v,onRefresh:s(()=>A(Q=>Q+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Gn,{ctx:e,frameKey:G,frameRef:F,game:v,player:T,ready:ae.frame.ready,stageRef:_,visible:!0,
over:a(qd,{game:v,onLater:s(()=>N(q),"onLater"),onReload:s(()=>A(Q=>Q+1),"onReload"),rebuilt:W},"over")},"player")]:[a(Er,{onBring:s(()=>jt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(tR,
"SideEmulator");function v1({ctx:e,game:t,canMovePlayer:n}){let r=typeof L.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&Vd(e,t)&&document.documentElement.dataset.shell==="portal"&&Hs("page",()=>L.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(v1,"SideEmulatorRow");function nR(e){let t=e?.name==="tool_call"?qn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Oa||e.error)return null;let n=sr(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(nR,"presentedGame");function w1(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:c=!1,sessionId:l,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
$d.has(u))return!1;$d.add(u);let p=ll.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return ll.set(
{...p,[t]:h}),mr("emulator.presented",{gameId:t,...h,fromHistory:c,sessionId:l,conversationId:d}),Yr.set(Yr.get()+1),i||df()===t?!1:Vd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(w1,"presentGame");
var rR=An();function k1(e){let t=rR(e,()=>{$d.clear();for(let c of[...Oi.values()])try{c()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",c=>{let l=c?.payload;if(!t.active()||!l||c.replayed)return;let u=(l.name==="tool_call"?qn(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??
l.name;if(wx.has(u))Yr.set(Yr.get()+1);else if(u===Oa){let p=nR(l);p&&w1(e,p,{fromBuild:p.buildConversation===!0||Da(c.session_id),sessionId:c.session_id})}})),t.add(n("message.complete",c=>{if(!t.active()||
c?.replayed)return;i?.();let l=s(async()=>{if(!t.active())return;Yr.set(Yr.get()+1);let u,p=o;try{u=(await an(Rl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of h)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>m&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||Da(x.sessionId)||Da(x.conversationId);w1(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{l()},600);i=typeof d=="function"?d:null}))}s(k1,"watchBuilds");function A1({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Ze(Cr);return[a(Ud,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(On,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(A1,"Emulator");function S1({shell:e}){let{player:t}=e;return a(qd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(S1,"EmulatorOverPlayer");var E1=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${Z};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${Z};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function oR({shell:e,canMovePlayer:t}){return a(v1,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(oR,"BelowPlayer");function sR({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(sR,"EmulatorBadge");var C1={id:"emulator",label:"Emulator",Page:A1,Badge:sR,pad:"flush",BelowPlayer:oR,OverPlayer:S1,css:[E1],register:k1,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var dl={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Fo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Ns(e){if(!Fo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(Ns,"d\
uration");var ul=s(e=>Fo(e)?`$${e.toFixed(2)}`:"—","usd"),Lt=s(e=>Fo(e)?e.toLocaleString("en-US"):"—","count");function Qd(e){return Fo(e)?e<1e4?Lt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Qd,"compact");function un(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(un,"batchTitle");var Cm={gbdk:"GBDK",gbstudio:"GB Studio"},Vr=s(e=>Fo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),dn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:Ns},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:ul},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Lt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Lt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Lt}],cl=s((e,t)=>Fo(e.of(t))?e.of(t):null,"reported"),Em=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Jd=s(e=>Em(e)===0,"isRanked");
function Nm(e,t){let n=t.filter(r=>Jd(r)&&cl(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Nm,"best");function N1(e,t,n){let r=Math.max(0,...n.map(i=>cl(e,i)??0)),o=cl(e,t);
return o===null||r===0?0:o/r}s(N1,"share");function K1(e,t,n){let r=s(o=>cl(t,o),"value");return[...e].sort((o,i)=>Em(o)-Em(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(K1,"boardOrder");
var R1=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Fo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function B1(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>cl(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(dn[0]),usd:n(dn[1])}}s(B1,"totals");var iR=[{label:"\
Fastest",metric:dn[0]},{label:"Cheapest to finish",metric:dn[1]},{label:"Fewest mistakes",metric:dn[3]}],P1=s(e=>iR.map(({label:t,metric:n})=>({label:t,run:Nm(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function M1(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Fo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(M1,"toolRows");function pn({call:e,store:t,reread:n}){let[r,o]=K(!1),[i,c]=K(null);return{busy:r,problem:i,forget:s(()=>c(null),"forget"),ask:s(async(d,u)=>{o(!0),c(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;c(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){c(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(pn,"useStoreChange");function Km({target:e,store:t,batch:n,folder:r,enabled:o}){let i=we({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Ch,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Km,"useCover");function Zd(e,t){let n=s(l=>t.providers.find(d=>d.slug===l.provider)?.name??l.provider,"provider"),r=[l=>vt(l.model).name,l=>l.
model,l=>`${l.model} · ${n(l)}`,l=>`${l.model} · ${l.provider}`,l=>`${l.model} · ${l.provider} · ${l.place}`],o=new Map(e.map(l=>[l.folder,0])),i=s(l=>r[o.get(l.folder)](l),"label"),c=s(()=>e.filter(
l=>o.get(l.folder)<r.length-1&&e.some(d=>d!==l&&i(d)===i(l))),"shared");for(let l=c();l.length;l=c())l.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(l=>[l.folder,i(l)]))}s(Zd,"run\
Labels");function Gi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let c=!!r.game?.made,l=Km({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&c)}),d=r.state==="running"||r.state===
"waiting";return a(Wt,{className:c||r.state==="running"?"":"ghost",image:c&&l?{thumb:l,cover:!0}:null,label:o,onClick:i,title:c?r.game.title??o:d?dl[r.state]:"No game"})}s(Gi,"RunCart");function Li({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(bn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(Li,"RunName");var Xd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:dl[e.state]??e.state}),"RunState");var aR=5,T1=212,lR=40,cR=6,dR=s(e=>Math.max(0,Math.min(cR,Math.floor((e+lR)/T1)-1)),"stacksThatFit");function _1(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?dl.stopped:`${t} of ${e.runs.length} finished`}}s(_1,"batchState");function I1({batch:e}){let{state:t,told:n}=_1(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(I1,"BatchState");function D1({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
c=Km({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:l}=vt(r.model);return a(Wt,{className:c?"":"ghost",disabled:!0,image:c?{thumb:c,cover:!0}:null,label:l,title:l})}s(D1,"StripCart");function O1({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[c,l]=ss(),d=un(n),u=Vr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:c,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(D1,{batch:n.id,onScreen:l,run:p,store:t,target:e},p.folder))}),a(I1,{batch:n})]})}s(O1,"BatchRow");function uR({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=ss(),c=un(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,aR).map(l=>a(D1,{batch:n.id,
onScreen:i,run:l,store:t,target:e},l.folder))}),f("button",{"aria-label":`${c}, ${Vr(n)}, ${_1(n).told}`,className:"cs-bm-open",onClick:r,title:c,type:"button",children:[a("b",{children:c}),a(I1,{batch:n})]})]})}
s(uR,"BatchStack");function G1({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=O(null),[c,l]=K(5*T1);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>l(d.clientWidth),"measure");return u(),Bt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,dR(c)).map(d=>a(uR,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(G1,"BatchShelf");var pR=8;function Rm({target:e,store:t,reread:n,onDeleted:r}){let o=pn({call:e.call,store:t,reread:n}),[i,c]=K(null),l=s(async()=>{let{ids:u}=i;c(null);let p=await o.ask(Sh,{batches:u});p&&r(p.deleted)},
"remove"),d=a(xt,{open:!!i,onOpenChange:s(u=>{u||c(null)},"onOpenChange"),children:i?f(yt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(Ft,{children:[a(j,{onClick:s(()=>{l()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>c({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Rm,"useDeleteBatches");function L1({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:c,onDeleted:l}){let[d,u]=K(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),h=Rm({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(k=>!y.includes(k))??null),
l(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;h.ask(p,y?un(y):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>pR,onClick:s(()=>c(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(O1,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(L1,"AllBatches");var Bm="benchmark",fR=2e4,mR=3e3,F1=s(e=>jt(Bm,e),"takePlayer"),pl=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function z1({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:c}){let l=ce(Yt)===Bm,[d,u]=K(0),[p,m]=K(null),h=O(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};I(()=>()=>En(Bm),[]);
let x=O(l);I(()=>{l?x.current=!0:x.current&&c()},[l]);let[y,b]=K({attempt:-1}),k=y.attempt===d?y:{isFetching:!0};I(()=>{let C=l;return C&&t.call(Ph,{store:n,batch:r.id,run:o.folder}).then(E=>({data:E?.
ok?E:{error:E?.error||"This game could not be played."}}),E=>({isError:!0,error:E})).then(E=>C&&b({attempt:d,...E})),()=>{C=!1}},[d,l]);let v=l&&k.data?.url?`${d}:${k.data.url}`:null,A=Xn({ctx:e,frameKey:v,
frameRef:h,visible:l}).frame.ready,w=s(()=>u(C=>C+1),"again"),N=O({heard:!1,wait:null});I(()=>{let C=N.current={heard:!1,wait:null},E=s(M=>{h.current&&M.source===h.current.contentWindow&&M.data?.cs===
Vt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",E),()=>{window.removeEventListener("message",E),clearTimeout(C.wait)}},[v]);let B=s(()=>{let C=N.current,E=s(()=>{C.heard||
m(v),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?E():C.wait=setTimeout(E,mR)},"onLoad");return I(()=>{if(!v||A)return;let C=setTimeout(()=>m(v),fR);return()=>clearTimeout(C)},[v,A]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(On,{game:g,onRefresh:w,
player:k,refreshing:k.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(pl,{onClick:w})]})}):a(Gn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:B,player:k,ready:A,visible:!0})]})}s(z1,"PlayView");var hR=[1,2,3,4,5];function eu({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:c}){let l=pn({call:e.call,store:t,reread:c}),d=s(async u=>{await l.ask(_h,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:hR.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:l.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),l.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:l.problem}):null]})}s(eu,"Stars");var U1=s(e=>e.stopPropagation(),"keep"),gR={key:"time",down:!1};function bR({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(N1(e,t,n)*100)}%`}})})]})}s(bR,"Measure");function xR({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...dn.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(xR,"Head");function yR({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:c,reread:l,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:U1,role:"cell",children:!i&&r.result?a(eu,{batch:n.id,label:o,refresh:c,reread:l,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:U1,role:"cell",children:r.game?.playable?a(pl,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(yR,"After");function q1({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:c,running:l,sort:d=gR,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let x=dn.
find(v=>v.key===d.key),y=l?r:K1(r,x,d.down),b=new Map(dn.map(v=>[v.key,l?null:Nm(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(xR,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:l,sort:d}),...y.map((v,S)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!l&&Jd(v)?S+1:""}),a("span",{role:"cell",children:a(Gi,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Li,{catalog:i,label:o.
get(v.folder),marks:c,run:v}),a(Xd,{run:v})]}),...dn.map(A=>a(bR,{metric:A,off:!l&&!Jd(v),run:v,runs:r,top:b.get(A.key)===v},A.key)),a(yR,{batch:n,label:o.get(v.folder),onPlay:m,refresh:h,reread:g,run:v,
running:l,store:t,target:e})]},v.folder))]})}s(q1,"Board");var j1="Other",W1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],vR=s(e=>W1.find(([,t])=>t.test(e))?.[0]??j1,"kindOf"),wR=s(e=>e.reduce((t,n)=>t+n,0),"total");function H1(e){let t=M1(e);return[...W1.map(([n])=>n),j1].map(n=>({name:n,tools:t.
filter(r=>vR(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>wR(n.tools.map(i=>i.counts[o])))}))}s(H1,"toolKinds");var kR=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function AR({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,c)=>a(
"td",{children:a("span",{style:kR(i,n),children:i||""})},t[c].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((c,l)=>a("td",{children:a("span",{children:c||""})},t[l].folder))]},i.name)):[]]}s(AR,"kindRows");function $1({runs:e,labels:t,open:n=[],onOpen:r}){let o=H1(
e),i=Math.max(...o.flatMap(l=>l.counts)),c=s(l=>r(n.includes(l)?n.filter(d=>d!==l):[...n,l]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(l=>a("th",{scope:"col",title:t.get(l.folder),children:t.get(l.folder)},l.folder))]})}),
a("tbody",{children:o.flatMap(l=>AR({kind:l,runs:e,most:i,open:n.includes(l.name),onToggle:s(()=>c(l.name),"onToggle")}))})]})}):null}s($1,"ToolTable");function SR({target:e,store:t,batch:n,labels:r,onRun:o}){let i=P1(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(c=>f("div",{children:[a(Gi,{batch:n.id,label:r.get(c.run.folder),
onClick:s(()=>o(c.run.folder),"onClick"),run:c.run,store:t,target:e}),a("small",{children:c.label}),a("b",{children:r.get(c.run.folder)}),a("span",{children:c.value})]},c.label))}):null}s(SR,"Verdicts");
function ER({batch:e,runs:t}){let n=B1(t),r=e.effort?br.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Ns(n.seconds)],["Cost",
ul(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,c])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:c})]},
i))})]})}s(ER,"Asked");function Y1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:c,arranged:l,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:x,reread:y,again:b}){let k=pn(
{call:t.call,store:n,reread:y}),v=Rm({target:t,store:n,reread:y,onDeleted:m}),S=k.busy||v.busy,A=k.problem||v.problem,w=r.state==="running",N=In(w),{runs:B}=r,C=B.filter(R=>!["waiting","running"].includes(
R.state)).length,E=w?B.map(R=>R1(R,N)):B,M=s(async()=>{await k.ask(Dh,{batch:r.id}),x()},"stop"),z=s(async()=>{let R=await k.ask(Nh,{batch:r.id});R&&await yn(e,R.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=s(async()=>{let R=await k.ask(Nl,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:B.
map(({provider:T,model:U})=>({provider:T,model:U})),effort:r.effort,turns:r.turns});R?b.started(R.batch):x()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:un(
r)}),a("span",{className:"cs-bm-note",children:Vr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(C+1,B.length)}\
 of ${B.length}`:r.state}),w?a(j,{disabled:S,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(j,{disabled:S,onClick:z,size:"sm",variant:"outline",children:"Export"}),w?null:a(j,{disabled:S,
onClick:s(()=>v.ask([r.id],un(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(j,{disabled:S||b.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(ER,{batch:r,
runs:E})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,w?null:a(SR,{batch:r,labels:o,onRun:g,store:n,target:t}),a(q1,{batch:r,catalog:i,labels:o,marks:c,onPlay:h,onRun:g,onSort:s(R=>u(
{sort:R}),"onSort"),refresh:x,reread:y,running:w,runs:E,sort:l.sort,store:n,target:t}),w?null:a($1,{labels:o,onOpen:s(R=>u({open:R}),"onOpen"),open:l.open,runs:B}),v.dialog]})}s(Y1,"BatchView");var CR="custom";function tu(e){let t=we({...na(ze(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return he(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==CR&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let c=o.find(
l=>l.slug===i.provider);return!r||!!(c&&(c.models.includes(i.model)||c.partial||(c.total_models??0)>c.models.length))},"available")}},[n,t.isError])}s(tu,"useCatalog");var Q1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),J1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function NR(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),c=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};c.all.push(r),t.set(i,c)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let c=i.filter(l=>l.state==="finished"&&l.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(l=>l.state==="finished").length,values:Object.fromEntries(dn.map(l=>[l.key,
Q1(c.map(l.of).filter(J1))])),rating:Q1(i.map(l=>l.rating).filter(J1))}})}s(NR,"modelRows");var KR=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Z1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let c=we({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Eh,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),l=he(()=>c.data?.ok?c.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[c.data]),d=he(()=>NR(l??[]),[l]),u=he(()=>Zd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=c.data?.error||c.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return l?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:l.map(h=>f("li",{children:[a("b",{children:un(h)}),a("span",{className:"cs-bm-note",children:Vr(h)}),a("span",{className:"cs-bm-note",children:Cm[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...dn.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Li,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Cm[h.kind]},"kind")]})}),a("td",{children:`${Lt(h.finished)} of ${Lt(
h.runs)}`}),...dn.map(g=>a("td",{className:KR(d.filter(x=>x.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(rt,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Z1,"CompareVie\
w");var X1=s((e,t)=>e.map((n,r)=>a(Pn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function ek({items:e,running:t}){let n=jr(e);return n.flatMap((r,o)=>{let i=Za(r,null),c=t&&
o===n.length-1;return[...X1(i.intro,`i${r.key}`),i.entries.length||c?a(ol,{endedAt:i.end?.at??null,live:c,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...X1(i.outro,`o${r.key}`)]})}s(ek,"SimpleChat");var RR=6,BR=600,PR=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Pm=s(e=>e<10?`${e.toFixed(1)} s`:Ns(e),"stepSeconds");function MR(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(MR,"sentCode");function TR(e){let t=sr(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(TR,"returnedCode");function _R(e){let t=e.split(PR);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(_R,"colored");function tk({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,c]=K(!1),l=e.split(`
`,RR).join(`
`).slice(0,BR),d=!i&&l.length<e.length,u=d?`${l}…`:e,p=s(async()=>c(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?_R(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(tk,"Clamped");var nk=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),rk=ro(
({name:e,args:t,result:n,size:r,load:o,held:i,state:c,startedAt:l,took:d})=>{let[u,p]=K(null),m=u??{args:t,returned:n},h=MR(e,m.args),g=he(()=>typeof m.returned=="string"&&m.returned?TR(m.returned):null,
[m.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":c,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
c==="running"?f("span",{children:["running ",a(Qs,{since:l})]}):typeof d=="number"?a("span",{children:`took ${Pm(d)}`}):null,g?a("span",{children:`returned ${Qd(r??n.length)} characters`}):null]}),a(nk,
{label:"Sent",children:h?a(tk,{code:h,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(nk,{label:"Returned",children:a(tk,{bad:c==="failed",code:g,more:x})}):null]})});var IR=[];function DR(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Cs,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(As,{assets:IR,named:!0,tool:e}),a(rk,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(DR,"stepView");function OR(e){return a(Cs,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Pm(e.took)}`}):null]})},`call${e.number}`)}s(OR,"callView");function GR(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>DR(o,n,r)):e.kind==="call"?OR(e):e.kind==="thought"||e.
kind==="assistant"?a(Cs,{at:e.at,since:n,children:a(zd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(GR,"itemView");function ok({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>GR(o,i,n,r))})})}s(ok,"TechnicalChat");var LR=2e3,FR=200,zR=32e3,UR=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function qR(e){let{message:t,notLoaded:n}=Ke(e);return n||e?.code===4007||UR.test(t.trim())}s(qR,"ref\
used");function jR(e,t,n){let[r,o]=K([]),[i,c]=K(!1),l=O(e.call),d=O({key:null,session:null,cursor:null,rows:[]});return l.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),c(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await l.current("session.transcript",{session_id:t,order:"\
oldest",limit:FR,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(qR(y)){c(!0);return}h+=1}!p&&(n||!x)&&(m=setTimeout(g,Math.min(LR*2**h,zR)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(jR,"useChatRows");var sk=[["s\
imple","Simple"],["technical","Technical"]],WR=sk.map(([e])=>e);function ik({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:c,gone:l}=jR(e,t,n),d=he(()=>_r(c,n,null,!0),[c,n]),u=d.
find(x=>x.kind==="user")?.at,[p,m]=K("simple"),h=O(null),g=O(!0);return pe(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),l&&!c.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:sk.map(([x,y],b)=>a("button",{...Ra(WR,p,b,m,!1),"aria-checked":x===p,onClick:s(
()=>m(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(ek,{items:d,running:n}):a(ok,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(ik,"LiveChat");async function HR(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(Su,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[c,l]of Object.entries(i.cut))n.cut[c]={...n.cut[c],...l};r=i.next}return n}s(HR,"readStored");function ak({target:e,store:t,batch:n,run:r}){
let o=O(e.call);o.current=e.call;let i=he(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),l=we({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>HR(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=he(()=>l?_r(l.messages,!1,null,!0,!0):null,[l]),u=Oe(async p=>{let m=await o.current(Su,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:qn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return l&&{items:d,partial:l.partial,
cut:l.cut,seconds:l.seconds,whole:u}}s(ak,"useStoredChat");function $R(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s($R,"clockAt");var YR=s(e=>en({name:e})[1],"words");function lk({target:e,store:t,batch:n,run:r}){let o=we({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Lh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(lk,"useTimeline");function ck({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:$R(t.at)}),a("span",{children:YR(t.tool)}),t.calls>1?a("small",{children:`×${Lt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Lt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Lt(e.more)} more`}):null]}):null}s(ck,"Timeline");var VR=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],dk=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Lt(n)]),"byUse"),Ks=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Mm({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(Mm,"List");function QR({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Ks,{label:"Time",value:Ns(t)}),a(Ks,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ul(e.cost?.usd)}),a(Ks,{label:"Model calls",value:Lt(e.calls)}),a(Ks,{label:"Tool calls",value:Lt(e.tool_calls)}),a(Ks,{bad:e.tool_errors>0,label:"Mistakes",value:Lt(e.tool_errors)}),a(Ks,
{label:"Builds",value:Lt(e.builds)}),e.kind?a(Ks,{label:"Made with",value:tc[e.kind]}):null]})}s(QR,"Facts");function uk({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:c,onBack:l,onPlay:d,refresh:u,
reread:p}){let m=ze(),h=pn({call:e.call,store:t,reread:p}),g=lk({target:e,store:t,batch:n.id,run:r}),x=ak({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",k=y??r.live,v=In(b),S=s(
async()=>{await h.ask(Kh,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),A=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=dk(k?.tools),
N=dk(g?.errors),B=a(ck,{data:g}),C=[r.game?.playable?a(pl,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>ir(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${un(n)} · ${Vr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Gi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Li,{catalog:i,label:o,marks:c,run:r}),f("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Xd,{run:r}),y?a(eu,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),k?a(QR,{numbers:k,seconds:A}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(ik,{
fallback:B,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):B,f("aside",{className:"cs-bm-side",children:[k?a(Mm,{label:"Tokens",rows:VR.map(([E,M])=>[E,Qd(k.tokens?.[M])])}):
null,w.length?a(Mm,{label:"Tools",rows:w}):null,N.length?a(Mm,{label:"Mistakes",rows:N}):null]})]})]})}s(uk,"RunView");var JR=600,ZR=new Set(["STORE_CHANGED","FLAG_OFF"]),fl={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},pk=s(e=>Object.keys(fl).find(t=>fl[t].fields.includes(e)),"groupOf"),XR={prompt:null,text:"",models:[],
effort:"high"},Tm=new Map;function eB(e,t){let n=new Set,r=new Set,o={...XR,...t},i=null,c={...o,problem:i,taken:0,alone:0},l=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,x=0,y=0,b=null,k=s(()=>{c=
{...o,problem:i,taken:g,alone:x},n.forEach(w=>w())},"show"),v=s(w=>{let N=JSON.stringify(o.models);for(let[B,{fields:C}]of Object.entries(fl))r.has(B)||(o={...o,...Object.fromEntries(C.filter(E=>E in w).
map(E=>[E,w[E]]))});g+=JSON.stringify(o.models)===N?0:1},"refresh");async function S(){if(p){m=!0;return}if(u||!l||!r.size)return;let w=[...r],N=Object.fromEntries(w.flatMap(E=>fl[E].fields.map(M=>[M,
o[M]]))),B=[];r.clear(),p=!0,m=!1;try{let E=await l(Gh,{store:e,...N});if(E?.ok){i=null,B=w.filter(z=>!fl[z].kept(E.setup,N));let M=g;v(Object.fromEntries(Object.entries(E.setup).filter(([z])=>!w.includes(
pk(z))))),x=g===M?x:Date.now()}else B=w,ZR.has(E?.code)?(u=!0,d()):i=E?.error||"The benchmark could not be saved.";k()}catch{B=w}finally{p=!1,y=Date.now()}let C=r.size>0||m;B.forEach(E=>r.add(E)),C&&S()}
s(S,"send");let A=s(()=>{clearTimeout(b),b=setTimeout(()=>{S()},JR)},"later");return{get:s(()=>c,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(N=>r.add(pk(N))),o={...o,...w},k(),A()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(b),S()},"flush"),reach:s((w,N)=>{l=w,d=N},"reach"),answered:s((w,N)=>{u=!1,!p&&N>y&&(v(w),
k()),r.size&&A()},"answered")}}s(eB,"makeDraft");function fk(e,t){let n=JSON.stringify([e,t.store]);return Tm.has(n)||Tm.set(n,eB(t.store,t.setup)),Tm.get(n)}s(fk,"draftFor");var tB=80;function _m({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(D,{name:"check",size:13}):null},"tick"),r]})}s(_m,"MenuChoice");function mk({effort:e,onChange:t}){let n=Hp(),r=br.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:$p,role:"menu",children:br.map(([i,c])=>a(_m,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:c},i))}):null]})}s(mk,"EffortMenu");function nu({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:c,off:l=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=Hp(),[g,x]=K(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,k=i||l;I(()=>{h.open||(x(null),m())},[h.open]);let v=s(async B=>{let C=h.opening(),E=await B;C()?E&&h.close():m()},"answered"),S=s((B,C)=>{
v(u(B,C))},"save"),A=s(B=>{h.close(),d(B)},"choose"),w=s((B,C,E)=>f("button",{disabled:C,onClick:E,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),B]},B),"action"),N=g===
null?[n?w("Save changes",k||!r||!o,()=>S(n.name,n.id)):null,w("Save as new",k||!r,()=>x("")),n?w("Delete",k,()=>{v(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:tB,onChange:s(B=>x(B.target.value),"onChange"),onKeyDown:s(B=>{B.key==="Enter"&&g.trim()&&!k&&S(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:k||!g.
trim(),onClick:s(()=>S(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:l,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(D,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:$p,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(B=>a(_m,{disabled:k,on:B.id===n?.id,onClick:s(()=>A(B.id),"onClick"),children:B.name},B.
id)),a(_m,{disabled:k,on:!n,onClick:s(()=>A(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),N,c?a("p",{className:"cs-bm-note",role:"alert",children:c},"problem"):null]}):null]})}s(
nu,"SavedMenu");var hk=24,nB=6,bk=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),gk=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function rB({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[c,l]=Zi(e),d=O(null),{providers:u}=t,
p=he(()=>so(u),[u]),m=he(()=>new Set(n.map(g=>vr(g.provider,g.model))),[n]),h=Xi(u,c);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(ea,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?qs(()=>{}):null,onStar:l,picked:s(g=>m.has(vr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:c,starredEmpty:"No starred models."})})}s(rB,"ModelPanel");function oB({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=vt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(bk,{}):a(bn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}s(oB,"ModelChip");function xk({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:c,
reread:l,show:d}){let u=n.lineups??[],{models:p}=o,m=pn({call:c,store:n.store,reread:l}),[h,g]=K(!1),x=O(null),[y,b]=K(null),k=n.lineups!==null&&n.asked>=o.alone,v=k?u.find(M=>y?M.id===y.id:gk(M.models,
p))??null:null;I(()=>{b(null),n.asked<o.alone&&l()},[o.taken]);let S=he(()=>so(i.providers),[i.providers]),A=s(M=>{let z=p.filter(P=>P.provider!==M.provider||P.model!==M.model);(z.length<p.length||p.length<
hk)&&(b({id:v?.id??null}),r.change({models:z.length<p.length?z:[...p,M]}))},"toggle"),w=s(async(M,z)=>{let P=await m.ask(Bh,{id:z,name:M,models:p});return P&&(d({lineups:P.lineups}),b({id:P.lineup})),
!!P},"save"),N=s(async()=>{let M=await m.ask(Rh,{id:v.id});return M&&(d({lineups:M.lineups}),b({id:null})),!!M},"remove"),B=s(M=>{let z=u.find(P=>P.id===M);b({id:z?.id??null}),z&&r.change({models:z.models})},
"choose"),C=s(M=>S.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),E=s(M=>`${M.provider}:${M.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,nB).map(M=>a("i",{children:a(bn,{className:"cs-bm-chip-mark",letters:C(M),slug:M.
provider})},E(M)))},"marks"):null,p.every(i.available)?null:a(bk,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:h,onOpenChange:g,children:h?f(yt,{className:"cs-bm-sheet",onCloseAutoFocus:s(M=>{M.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(nu,{busy:m.busy,changed:v?!gk(v.models,p):!0,chosen:v,items:u,off:!k,onChoose:B,onClosed:m.forget,onDelete:N,onSave:w,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(oB,{mark:C(M),missing:!i.available(M),onRemove:s(()=>A(M),"onRemove"),pair:M,provider:i.providers.find(z=>z.slug===M.provider)},E(M)))}),a(
rB,{catalog:i,ctx:e,full:p.length>=hk,models:p,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}s(xk,"ModelsBox");var sB=8e3;function yk({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:c}=e,l=pn({call:r,store:e.store,reread:o}),d=c.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let x=t.choices(),y=await l.
ask(Th,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await l.ask(Mh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=c.find(x=>x.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(nu,{busy:l.busy,changed:d?.text!==n.text,chosen:d,items:c,onChoose:m,onClosed:l.forget,onDelete:p,onSave:u,problem:l.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:sB,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(yk,"PromptBox");function iB({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(c=>c.id===t.prompt&&c.text===t.text),i=s(async()=>{let c={text:t.text,models:t.models,effort:t.effort},l=await n.ask(Nl,{request:r.requestFor(
JSON.stringify(c)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});l?r.started(l.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}s(iB,"RunBox");function vk({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let c=fk(t.key,n),l=ce(c),d=tu(t),u=pn({call:t.call,
reread:r,store:n.store});return I(()=>c.reach(t.call,r)),I(()=>c.answered(n.setup,n.asked),[c,n.setup,n.asked]),I(()=>()=>c.flush(),[c]),[f("div",{className:"cs-bm-box",children:[a(yk,{call:t.call,draft:l,
kept:c,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(xk,{call:t.call,catalog:d,ctx:e,draft:l,kept:c,reread:r,show:o,state:n,target:t},"models"),a(mk,{effort:l.effort,onChange:s(
p=>c.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(iB,{change:u,draft:l,runs:i,state:n},"run")]},"foot")]},"box"),l.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:l.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(vk,"Setup");function wk(){let e=fe(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Zn;if(fe()!==e)throw new Error(
"The connection changed.");return gt(n,o,i)},"call")}}s(wk,"benchmarkTarget");var kk=2e3,ru="plugin.hermretro.benchmark";function Ak({target:e,store:t,open:n}){let r=we({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Oh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?kk:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=we({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(Ih,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?kk:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,c=o.refetch,l=s(()=>{i(),n&&c()},"refresh");I(()=>typeof L.
onEvent=="function"?L.onEvent(ru,l):void 0,[i,c,n]);let d=o.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:l}}s(Ak,"useWatch");var aB=s(()=>fr().replaceAll("-","").slice(0,16),"requestId");function lB({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[c,l]=K(void 0),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),[x,y]=K({}),b=O(
null),[k]=K(()=>Date.now()),v=tu(t),S=he(()=>so(v.providers),[v.providers]),{history:A,batch:w,refresh:N}=Ak({target:t,store:n.store,open:c?.batch??null}),B=A.data?.ok?A.data.batches:null,C=B?.find(Y=>Y.
state==="running")??null,E=!!B&&A.dataUpdatedAt>=k;I(()=>{c===void 0&&E&&l(C?{batch:C.id}:null)},[c,E,C]);let M=c&&w.data?.ok&&w.data.batch.id===c.batch?w.data.batch:null,z=M&&c.run?M.runs.find(Y=>Y.folder===
c.run):null,P={catalog:v,marks:S,store:n.store,target:t},R=s(Y=>(b.current?.asked!==Y&&(b.current={asked:Y,request:aB()}),b.current.request),"requestFor"),T=s(Y=>{b.current=null,N(),l({batch:Y.id})},"\
started"),U=s(Y=>{l(null),m(Y)},"compare"),F=s(Y=>{l(Q=>Q&&Y.includes(Q.batch)?null:Q),u(Q=>Q&&Y.includes(Q.batch)?null:Q),m(Q=>Q?.some(re=>Y.includes(re))?null:Q)},"close"),_=s(Y=>{N(),F(Y)},"left");
I(()=>typeof L.onEvent=="function"?L.onEvent(ru,Y=>Y?.payload?.deleted&&F(Y.payload.batches??[Y.payload.batch])):void 0,[]),I(()=>{B&&!B.length&&g(!1)},[B]);let q=he(()=>Zd(M?.runs??[],v),[M,v]),W=h?"\
All batches":"Benchmark",G=d&&M?.id===d.batch?M.runs.find(Y=>Y.folder===d.run):null,ae=s(Y=>{F1(()=>u(null)),u({batch:M.id,run:Y})},"onPlay");if(G)return a(z1,{...P,back:z?q.get(z.folder):un(M),batch:M,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:G},`play ${G.folder}`);if(z)return a(uk,{...P,batch:M,label:q.get(z.folder),onBack:s(()=>l({batch:M.id}),"onBack"),onPlay:ae,refresh:N,reread:r,run:z},"run");
if(M)return a(Y1,{...P,again:{off:!!C,requestFor:R,started:T},arranged:x.batch===M.id?x:{},back:W,batch:M,ctx:e.ctx,labels:q,onArrange:s(Y=>y(Q=>({...Q.batch===M.id?Q:{},...Y,batch:M.id})),"onArrange"),
onBack:s(()=>l(null),"onBack"),onDeleted:_,onPlay:ae,onRun:s(Y=>l({batch:M.id,run:Y}),"onRun"),refresh:N,reread:r},"batch");if(p&&!c)return a(Z1,{...P,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(c){let Y=w.data?.error||w.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${W}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(rt,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&B?.length?a(L1,{batches:B,onBack:s(()=>g(!1),"onBack"),onCompare:U,onDeleted:_,onOpen:s(
Y=>l({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(uo,{id:"platformer"},"level"),i,a(vk,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:E,
running:!!C,requestFor:R,started:T,refresh:N}},"setup"),B?.length?a(G1,{batches:B,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>l({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(lB,"Views");var Im=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function Sk({shell:e}){let t=ze(),n=wk(),r=[$,"benchmark",n.key],o=we({queryKey:r,queryFn:s(async()=>{let l=Date.now();return{...await n.call(Ah),asked:l}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),c=o.refetch;if(I(()=>typeof L.onEvent=="function"?L.onEvent(ru,l=>l?.payload?.
reset&&void c()):void 0,[c]),o.data?.ok){let l=o.data.store;return Im(a(lB,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===l?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?Im([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):Im([i,a(rt,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(Sk,"Benchmark");var Ek=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${Z};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${Z};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${Z}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${Z};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${Z};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${Z}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Ck=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${Z};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${Z};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${Z}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${Z};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${Z};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Nk=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${Z};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${Z};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${Z};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${Z};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${Z};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var cB="96px",dB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",uB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Kk=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${dB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${uB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${cB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${Z};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var Rk={id:"benchmark",label:"Benchmark",Page:Sk,pad:"flush",css:[Ek,Kk,Ck,Nk],flag:"benchmark"};var Dm=[l1,Xy,h1,C1,Rk];var Bk=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Pk=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var Mk=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function ou(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(ou,"rngOf");var St=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),nn=32;function Tk(e){let t=Math.ceil(e.W/nn)+1,n=Math.ceil((e.H+64)/nn)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,c)=>{let l=Math.max(0,Math.
floor(c.x/nn)),d=Math.min(t-1,Math.floor((c.x+c.w)/nn)),u=Math.max(0,Math.floor((c.y+64)/nn)),p=Math.min(n-1,Math.floor((c.y+c.h+64)/nn));for(let m=u;m<=p;m++)for(let h=l;h<=d;h++)i[m*t+h].push(c)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(Tk,"indexColliders");function Rs(e,t,n,r){let o=[],i=++e.stamp,c=Math.
max(0,Math.floor((n.x-8)/nn)),l=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/nn)),d=Math.max(0,Math.floor((n.y-8+64)/nn)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/nn));for(let p=d;p<=u;p++)for(let m=c;m<=
l;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(Rs,"near");function rn(e,t,n,r=.25){let o=null,i=null,c=!1;t.vy=Math.min(t.vy+r,5);let l=e.sGrid?
Rs(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Rs(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of l)St(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,c=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,c=!0));t.x<0&&(t.x=0,c=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,c=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of l)St(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:c}}s(rn,"physStep");function _k(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of Rs(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of Rs(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(_k,"solidAt");var Bs=2,Ik=1e3/60,pB=150,fB=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function mB(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Bs),Math.ceil((i.right-n.left)/Bs)])}return r}s(mB,"flatSpans");function Dk({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:c,setTimer:l,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,k="",v="",
S="",A=null,w=null,N=null,B=0,C=null,E=null,M=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Bs}px`);let z=s(()=>{A!==null&&c(A),A=null,N=null},"pause"),P=s(W=>{if(A=null,g()||
M()){z();return}B+=Math.min(100,W-(N??W)),N=W;let G=0;for(;B>=Ik&&G<4;)b.step(),B-=Ik,G++;G&&b.render(),A=i(P)},"frame"),R=s(()=>{if(w=null,g())return;let W={width:e.offsetWidth,height:e.offsetHeight};
if(W.width<40||W.height<40){z();return}let G=Math.ceil(W.width/Bs),ae=Math.ceil(W.height/Bs),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=mB(e,t),re=JSON.stringify(Q),oe=oc(e,p),X=fB(oe.rgb);if(oe.
css!==S&&e.style.setProperty("--cs-at-bg",oe.css),S=oe.css,!b||b.W!==G||b.H!==ae||k!==re){let de=b;if(b=n(o),b.build(G,ae,{flat:Q}),k=re,t.style.width=`${G*Bs}px`,t.style.height=`${ae*Bs}px`,b.attach(
t,X),M())for(let ie=0;ie<90;ie++)b.step();de&&Object.assign(b,{score:de.score,coinsGot:de.coinsGot}),(Y||de?.arriving)&&(b.arrive(),b.arriving=Y),b.render()}else v!==X&&(b.setPalette(X),b.render());!!b.
arriving!==Y&&(Y&&b.arrive(),b.arriving=Y,b.render()),v=X,!M()&&A===null&&(A=i(P))},"sync"),T=s((W,G=!b)=>{g()||w!==null||C||(G?C=u(()=>{C=null,R()}):w=l(R,W))},"schedule"),U=s(()=>{C?.(),C=null,w!==null&&
d(w),w=null},"cancelSync"),F=s(()=>{(g()||M())&&z(),!C&&(U(),T(0))},"motionChanged"),_=s(()=>{if(g())z(),e.style.removeProperty("--cs-at-bg"),S="",E?.(),E=null;else if(!E){let W=m("data-at-flat",()=>T(
pB)),G=y(()=>T(0));E=s(()=>{W(),G()},"unwatchPage")}U(),T(0,!0)},"visibilityChanged"),q=x(_);return h?.addEventListener("change",F),_(),()=>{z(),U(),E?.(),q(),e.style.removeProperty("--cs-at-bg"),e.style.
removeProperty("--cs-at-ground"),h?.removeEventListener("change",F)}}s(Dk,"runAttract");function Gk(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let c=0;for(;c<e.cols;){let l=e.at(c,i);if(n(l)&&!n(e.at(c,i-1))){let d=c;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:c*24,x1:(d+1)*24,y:e.oy+i*24}),c=d+1}else c++}}let r=[];for(let i of t){let c=Math.max(0,i.x0),l=Math.min(e.W,i.x1);l-c>=12&&r.push({...i,x0:c,x1:l})}let o=[];for(let i of r)for(let c of hB(
e,i))c.id=o.length,o.push(c);e.surfaces=o}s(Gk,"buildSurfaces");function hB(e,t){let n=s(l=>{let d={x:l-10/2,y:t.y-28,w:10,h:28-.5};for(let u of Rs(e,e.sGrid,d))if(St(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],c=null;for(let l=Math.ceil(r);l<=o+1;l++){let d=l<=o&&n(l);d&&c===null&&(c=l),!d&&c!==null&&(l-1-c>=2&&i.push({...t,x0:Math.max(t.x0,c-
4),x1:Math.min(t.x1,l-1+4),l:c,r:l-1}),c=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(hB,"standRuns");function gB(e,t){let n=s((i,c)=>{let l={x:i-10/
2,y:c-28,w:10,h:28-.5};for(let d of Rs(e,e.sGrid,l))if(St(l,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;
for(;o>=r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(gB,"trimSpan");function Ms(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(Ms,"surfaceAt");function Qr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},c=r!=="walk",l=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=rn(e,i,l>0||!1,.25);if(l>0&&l--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!c){if(h===0)return null;continue}if(p===0)continue;return{s:Ms(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}c=!0}return null}s(Qr,"simulate");function Lk(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let c=0;c<200;c++){let l=o.x+10/2;o.vx=Math.abs(r-l)>1.2?Math.sign(r-l)*1.4:0;let d=rn(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
c>0)return d.ground.mover?null:i}return null}s(Lk,"trail");function Gm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let c=rn(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(c.ground)return c.ground.mover?null:Ms(e,r.x+10/2,r.y+28)}return null}s(Gm,"landsFrom");var Ok=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Fk(e,t){let n=new Map,r=s((l,d,u,p)=>{if(!l||!l.s||l.s===t)return;let m=l.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(l.s.id);(!h||m<h.cost)&&n.set(l.s.id,{to:l.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let l=t.l+i;l<t.r-6;l+=i)o.add(Math.round(l));let c=e.oneways.some(l=>!l.mover&&Math.abs(l.y-t.y)<.5&&l.x<=t.x0+1&&l.
x+l.w>=t.x1-1);for(let l of o){for(let d of Ok)r(Qr(e,l,t.y,"jump",l+d),l,l+d,"jump");for(let d of Ok)r(Qr(e,l,t.y,"djump",l+d),l,l+d,"djump");if(c)for(let d of[-21,0,21])r(Qr(e,l,t.y,"through",l+d),l,
l+d,"through")}for(let[l,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Qr(e,l,t.y,"walk",l+d*u),l,l+d*u,"walk");return[...n.values()]}s(Fk,"edgesFor");function iu(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(iu,"withoutMovers");function zk(e){iu(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Fk(e,t))})}s(zk,"buildEdges");function Uk(e,t){let n=e.surfaces.filter(l=>Math.abs(l.y-e.groundY)<1),r=s(()=>{let l=new Set;for(let d of n)if(!l.has(d.id))for(let u of Ts(e,d.id).dist.keys())l.add(
u);return l},"reach"),o=s(l=>Math.round((l-e.oy)/24),"rowOf"),i=new Set,c=0;for(let l=0;l<90;l++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,N)=>N.y-w.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((w,N)=>{if(w>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let B=N;B<N+3;B++)if(!t(B,w)||e.at(B,w)!==0||e.at(B,w-1)!==0||e.at(B,w-2)!==0||e.
at(B,w+1)!==0||B>0&&e.at(B-1,w)!==0&&B===N||e.at(B+1,w)!==0&&B===N+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let N of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+w,N)){x={r:m+w,c:N};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:k}=x;for(let w=k;w<k+3;w++)e.grid[b*e.cols+w]=5;let v={x:k*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let S=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/nn));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/nn));w++)for(let N=Math.max(0,Math.floor(v.x/nn));N<=Math.min(S-1,Math.floor((v.x+v.w)/nn));N++)e.oGrid[w*S+N].push(v);let A={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!gB(e,A)){i.add(p.id);continue}e.surfaces.push(A),iu(e,()=>{for(let w of e.surfaces)(w===A||Math.abs(w.y-A.y)<160&&w.x1>A.x0-160&&w.x0<A.x1+160)&&e.edges.
set(w.id,Fk(e,w))}),c++}return c}s(Uk,"connect");function Ts(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,c=1/0;for(let[l,d]of n)!o.has(l)&&d<c&&(c=d,i=l);if(i===null)break;o.add(
i);for(let l of e.edges.get(i)||[]){let d=c+l.cost;d<(n.get(l.to)??1/0)&&(n.set(l.to,d),r.set(l.to,{from:i,e:l}))}}return{dist:n,prev:r}}s(Ts,"shortest");function qk(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let c=e.prev.get(r);if(!c)return null;o=c.e,r=c.from}return o}s(qk,"firstEdge");function jk(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(St({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&St({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),c=n*r>38e4?56:42,l=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<c),"crowded"),d=s((x,y)=>{let b=[];for(let k of x){
let v={x:k.x,y:k.y,w:12,h:16};if(i(v)||l(v))return null;b.push(k)}for(let k of b)y&&(k.arc=y),e.coinSpots.push(k);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));iu(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(k=>k.mode==="jump"&&Math.abs(k.lx-k.tx)>=40&&e.surfaces[k.to].y<=y.y+4).sort(()=>t()-.5);for(let k of b){
let v=Lk(e,k.tx,y.y,k.lx);if(!v)continue;let S=[],A=null;for(let E of v)(!A||Math.hypot(E.x-A.x,E.y-A.y)>=30)&&(S.push({x:Math.round(E.x)-6,y:Math.round(E.y)-8}),A=E);let w=S.slice(1,-1).filter(E=>!i(
{x:E.x,y:E.y,w:12,h:16}));if(w.length<3)continue;let N=Math.floor((w.length-Math.min(4,w.length))/2),B={from:x,to:k.to,tx:k.tx,lx:k.lx,coins:[]},C=d(w.slice(N,N+Math.min(4,w.length)),B);if(C){B.coins=
C,e.arcs.push(B);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&h[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of h)x.sort(()=>t()-
.5);let g=[];for(let x=0;h.some(y=>y.length);x++){let y=h[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(k=>k.from===x.id||k.to===x.id)&&t()<(c<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let k=0;k<y&&e.coinSpots.length<m;k++){let v=x.l+k*b,S=v+b,A=S-v>=90&&t()<.6?3:2,w=30,N=t()<.25?52:0,B=(A-1)*w,C=v+B/2+t()*Math.max(
0,S-v-B);d(Array.from({length:A},(E,M)=>({x:Math.round(C+(M-(A-1)/2)*w)-6,y:x.y-22-N})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let S of e.surfaces)
x.x+6>=S.l-1&&x.x+6<=S.r+1&&S.y>=x.y+16&&(!b||S.y<b.y)&&(b=S);if(!b)return!1;let k={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(St(k,y))return!0;let v={...k,vy:-6.6};for(let S=0;S<90;S++){if(rn(e,v,
!1),St(v,y))return!0;if(v.vy===0&&S>2)break}return!1})}s(jk,"placeCoins");function Wk(e,t,n,{flat:r=[]}={}){let o=ou(n),i=Math.ceil(e/24),c=Math.max(4,Math.floor(t/24)),l=t-c*24,d=new Uint8Array(i*c),u=s((P,R)=>P<0||P>=i||R<0||R>=c?0:d[R*i+P],"at"),p=s((P,R,T)=>{P>=0&&P<i&&
R>=0&&R<c&&(d[R*i+P]=T)},"set"),m=s(P=>l+P*24,"cellY"),h=s((P,R)=>R>=1,"free"),g=c-2;for(let P=0;P<i;P++)p(P,g,1),p(P,g+1,2);let x=new Uint8Array(i),y=s((P,R)=>{for(let T=Math.max(0,P);T<=Math.min(i-1,
R);T++)x[T]=1},"claim"),b=s((P,R)=>{for(let T=P;T<=R;T++)if(T<2||T>i-3||x[T])return!1;return!0},"open"),k=[],v=s((P,R,T)=>{for(let U=1;U<=T;U++)p(P,g-U,6),p(P+1,g-U,6);k.push({c:P,dir:R,h:T,x:P*24,y:m(
g-T),timer:60+Math.floor(o()*300)}),y(P-1,P+2)},"pipe");for(let[P,R]of r)y(Math.floor(P/24)-1,Math.ceil(R/24));if(i>=10&&c>=6){!x[1]&&!x[2]&&(v(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let R=0;R<P*3&&k.length<2+P;R++){let T=4+Math.floor(o()*(i-8));b(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let S=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let R=0;R<P*6&&S.length<
P;R++){let U=3+Math.floor(o()*(i-6-2));if(b(U-2,U+2+1)){for(let F=U;F<U+2;F++)p(F,g,0),p(F,g+1,0);S.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(c>=9){let P=Math.floor(i/22);for(let R=0,T=0;R<P*6&&T<P;R++){
let U=2+Math.floor(o()*2),F=3+Math.floor(o()*(i-6-2*U));if(b(F-1,F+2*U)){for(let _=0;_<U;_++)for(let q=0;q<=_;q++)p(F+_,g-1-q,8),p(F+2*U-1-_,g-1-q,8);y(F-1,F+2*U),T++}}}if(c>=18){let P=Math.floor(i/30);
for(let R=0,T=0;R<P*8&&T<P;R++){let U=4+Math.floor(o()*Math.min(6,c/4)),F=4+Math.floor(o()*(i-9)),_=b(F-1,F+2);for(let q=1;q<=U+2&&_;q++)for(let W=F-1;W<=F+2;W++)(!h(W,g-q)||u(W,g-q)!==0)&&(_=!1);if(_){
for(let q=1;q<=U;q++)p(F,g-q,8),p(F+1,g-q,8);p(F-1,g-U,5),p(F+2,g-U,5),y(F-1,F+2),T++}}}let A=[],w=s((P,R,T=3)=>{for(let U=0;U<=T;U++)if(u(P,R+U)!==0&&U>0)return!1;return u(P,R)===0},"clear");{let P=[];
for(let R=g-3;R>=1;R-=3)P.push(R);P[P.length-1]>1&&P.push(1),P.forEach((R,T)=>{let U=T===P.length-1,F=(T%2?0:3)+Math.floor(o()*2),_="";for(;F<i;){let q=U?3+Math.floor(o()*3):3+Math.floor(o()*2),W=[];for(let X=F;X<
Math.min(i,F+q);X++)W.push(X);let G=s(X=>u(X,R-1)===0&&(R<2||u(X,R-2)===0),"head"),ae=W.filter(X=>h(X,R)&&u(X,R)===0&&G(X)&&w(X,R,2)),Y=W.filter(X=>h(X,R)&&u(X,R)===0&&G(X)&&w(X,R,2)),Q=o();(U||T===0)&&
(Q=0);let re=Q<.52?"ledge":Q<.84?"brick":"qline";re===_&&re!=="ledge"&&(re="ledge"),re==="island"&&(R>g-4||Y.length<3||Y.some(X=>!h(X,R+1)||u(X,R+1)!==0))&&(re="ledge"),(re==="brick"||re==="qline")&&Y.
length<3&&(re="ledge");let oe=!1;if(re==="ledge")for(let X of ae)p(X,R,5),oe=!0;else if(re==="brick"){for(let de of Y)p(de,R,3);let X=Y[1+Math.floor(o()*(Y.length-2))];p(X,R,4),oe=!0}else if(re==="isl\
and"){for(let X of Y)p(X,R,1),p(X,R+1,2);oe=!0}else{for(let X=0;X<Y.length;X+=2)p(Y[X],R,4);oe=!0}oe&&(_=re),F+=q+(oe?2+Math.floor(o()*2):1)}})}let N=[];if(e>=300&&c>=8)for(let P of[1,-1]){let R=Math.
max(4,Math.floor(i/4)),T=[];for(let _=3;_<g-3;_++)for(let q=0;q<R;q++){let W=P>0?i-1-q:q;(u(W,_)===5||u(W,_)===3)&&u(W,_-1)===0&&u(W-P,_-1)===0&&h(W,_-1)&&T.push([W,_])}if(!T.length)continue;let[U,F]=T[Math.
floor(o()*T.length)];p(U,F-1,7),N.push({c:U,r:F-1,x:U*24,y:m(F-1),timer:100+Math.floor(o()*200),dir:-P})}let B=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(u(P,g)===1&&u(P,g-1)===0&&u(P+1,g-1)===0){B={x:P*
24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let P of S){let R=g-3,T=P.c0*24-40,U=(P.c1+1)*24-8+48;for(let F=Math.floor(T/24)-1;F<=Math.ceil(U/24);F++)for(let _ of[R,R-1])u(F,_)===5&&p(F,_,0);for(let F=Math.
floor(T/24)-2;F<=Math.ceil(U/24)+1;F++)for(let _ of[R-2,R-3])(u(F,_)===3||u(F,_)===4)&&p(F,_,5)}let C=[],E=[];for(let P=0;P<c;P++){let R=0;for(;R<i;){let T=u(R,P);if(T===1||T===2||T===3||T===6||T===7||
T===8){let U=R;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,P));)U++;C.push({x:R*24,y:m(P),w:(U-R+1)*24,h:24,kind:"tile"}),R=U+1}else if(T===4){let U={c:R,r:P,x:R*24,y:m(P),active:!0,bump:0,reset:0};A.push(
U),C.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),R++}else if(T===5){let U=R;for(;U+1<i&&u(U+1,P)===5;)U++;E.push({x:R*24,y:m(P),w:(U-R+1)*24,h:8,kind:"ledge"}),R=U+1}else R++}}let M=[];for(let P of S){
let R=m(g-3);if(R<48)continue;let T=P.c0*24-40,U=(P.c1+1)*24-8,F={x:T,y:R,w:48,h:8,x0:T,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(F),E.push(F)}let z={W:e,H:t,cols:i,rows:c,oy:l,gTop:g,grid:d,
at:u,solids:C,oneways:E,surfaces:[],edges:new Map,blocks:A,pipes:k,pits:S,movers:M,cannons:N,flag:B,rng:o,groundY:m(g)};Tk(z),Gk(z),zk(z),z.steps=Uk(z,h),jk(z,o),z.decos=[];for(let P=0;P<i;P++){if(u(P,
g)!==1||u(P,g-1)!==0)continue;let R=o();R<.22?z.decos.push({type:"bush",x:P*24,y:z.groundY}):R<.36?z.decos.push({type:"flower",x:P*24+4,y:z.groundY,ph:Math.floor(o()*60)}):R<.42&&z.decos.push({type:"t\
ree",x:P*24,y:z.groundY})}return z}s(Wk,"buildLevel");var Hk={pickGoal(e){let t=this.L,n=this.girl,r=Ts(t,e.id),o=[],i=s((m,h,g)=>{let x=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),c=this.coinsLeft(),
l=c.all?1-c.n/c.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*l),cost:g,far:l>.5})}for(let m of t.arcs){let h=m.live.filter(x=>x.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*l),cost:g,far:l>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let x=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(x?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,c={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},l=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!l&&p>0&&c.vy>=-.5&&(c.vy=-5.2,l=!0);let m=c.x+10/2;c.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=c.y+28,g=rn(i,c,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&St(c,u)){if(!(r.stompable&&c.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,y=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!St(c,y))&&!!Ms(i,c.x+10/2,c.y+28)}if(c.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let c=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),l=c(0);if(Math.abs(l.x+10-r)<160&&l.y>o-170&&l.y<o+20&&!this.safeJump(r,o,e,{...l,w:20,h:12,path:c,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Gm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Gm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),c=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||c&&Math.abs(o-t)<32){let l=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+l,alt:[o+l,o+r.vx*22,o+l*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let l=e.ground.mover?null:Ms(this.L,t,n),d=e.
ground.mover?"mover":l?l.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?Ms(this.L,t,n):null;if(!o){for(let l of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Qr(this.L,t,n,l,t+d);if(u&&u.s){this.startExec(l,t+d);return}}return}let i=Ts(this.L,o.id),c=this.L.surfaces.filter(l=>i.dist.has(l.id)&&Math.hypot((l.l+l.r)/2-t,l.
y-n)>160);if(c.length){let l=c[Math.floor(this.rng()*c.length)];e.goal={kind:"wander",s:l,x:(l.l+l.r)/2,jump:!1,w:1,cost:i.dist.get(l.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let l=e.exec;l.t++,!l.dj&&!e.ground&&e.vy>=-.5&&(l.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(l.target-r)>1.2?Math.sign(l.target-r):0,e.ground||(l.left=!0),(e.ground&&l.left&&l.t>1||l.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let l=e.ground.mover?null:Ms(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Qr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(l?l.l:r,Math.min(l?l.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(l){
e.seen.set(l.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(l);let p=e.goal;if(p)if(p.s.id===l.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==l.id&&(e.paths=Ts(t,l.id),e.pathsFrom=l.id);let m=qk(
e.paths,l.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let x of h){let y=Qr(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
m*40,-m*40,m*70,-m*70]){let y=Qr(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=rn(t,e,e.through>0);e.through>0&&e.
through--;let c=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&c&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(c||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&c&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let l of this.coins)l.on&&St(e,l)&&(l.on=!1,this.coinsGot++,this.score+=100,this.sparkle(l.x,l.y),this.lastCoin=this.frame);if(!this.coins.some(l=>l.pending)){let{n:l,
all:d}=this.coinsLeft();d&&l<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let l of this.items)St(e,l)&&(l.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,l.x,l.y-6),this.sparkle(l.x+4,l.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var bB=[-1,1],xB=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],yB={bug:[20,15],spiny:[20,14],blob:[18,13]},$k={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let c=0;c<80;c++){let l=rn(t,o,!1);if(l.wall)break;if(l.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=rn(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(c=>Math.abs(c.x-i.x-14)<40&&Math.abs(c.y-i.y)<28))){let c=n(),l=c<.5?
"bug":c<.75?"spiny":"blob",d=yB[l];this.enemies.push({kind:l,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(l==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:l==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(c=>c.x1-c.x0>=72&&c.y<e.groundY-1);if(i.length){let c=i[Math.
floor(n()*i.length)],l={x:c.x0,w:c.x1-c.x0};this.enemies.push({kind:"bug",x:l.x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let c=i.
kind==="blob"?i.res:rn(e,i,!1);if(c.wall&&i.t>500&&e.pipes.some(l=>i.y+i.h>l.y&&i.y<l.y+l.h*24&&(i.vx>0?Math.abs(i.x+i.w-l.x)<3:Math.abs(i.x-l.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(c.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&c.ground&&Math.abs(i.y+i.h-e.groundY)<1){let l=i.vx>0?i.x+i.w:i.x;l>e.tunnel.x0&&l<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(c.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let l=i.vx>0?i.x+i.w+1:i.x-1;_k(e,l,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),St(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let c=i+1;c<this.enemies.length;c++){let l=this.enemies[i],d=this.enemies[c];
if(l.state!=="walk"||d.state!=="walk"||!St(l,d)||Math.abs(l.y-d.y)>3)continue;let u=Math.sign(l.x-d.x)||1;l.vx=Math.abs(l.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let c={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};St(t,c)&&(t.vy>0&&t.y+28-c.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,c.x,c.y),this.sparkle(c.x+4,c.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,c.x,c.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,St(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of bB)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of xB)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Yk={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},au={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Yk,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Yk,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var vB=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Lm=vB.map(e=>[...e].reverse().join("")),wB=22,lu=12,cu=15,Fm=s(([e,t])=>[wB-1-e,t],"ngM"),zm={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Fm),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Fm),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Fm)},Vk=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],kB={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Zk(){return Array.from({length:40},()=>Array(30).fill("."))}s(Zk,"ngGrid");function Jr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Jr,"ngPut");function hl(e,t,n,r){t.forEach((o,i)=>{for(let c=0;c<o.length;c++)o[c]!=="."&&Jr(e,n+c,r+i,o[c])})}s(hl,"ngStamp");function Um(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let c=Math.abs(r-t),l=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=c+l;for(;Jr(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=l&&(p+=l,t+=d),m<=c&&(p+=c,n+=u)}}s(Um,"ngLine");function gl(e,t,n,r,o,i){
Um(e,t,n,r,o,i),Um(e,t+1,n,r+1,o,i)}s(gl,"ngThick");var du=s(e=>e*Math.PI/180,"ngRad");function Qk(e,t,n,r,o,i){let c=e+Math.sin(du(n))*o,l=t+Math.cos(du(n))*o,d=n+r;return{kx:c,ky:l,ex:c+Math.sin(du(
d))*i,ey:l+Math.cos(du(d))*i}}s(Qk,"ngLimb");function Xk(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Xk,"ngOutline");function uu(e,t,n=()=>!0){let r=Zk();t(r),Xk(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(uu,"n\
gLayer");var _s={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Jk(e){let t=Zk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),c=["b","f"].map(C=>{let[E,M]=e.legs[C];return{k:C,...Qk(n+(C==="f"?1:-2),i,E,-M,
r,o)}}),l=e.lift==null?38-Math.max(...c.map(C=>C.ey)):-e.lift;i+=l;for(let C of c)C.ky+=l,C.ey+=l;let d=e.lean||0,u=i-2,p=u-Vk.length,m=p+1,h=n-lu+d,g=p-Lm.length+1+(e.lag||0),x=s(C=>{let E=n+d+(C==="\
f"?_s.dx:-_s.dx),[M,z]=e.arms[C];return{sx:E,...Qk(E,m+1,M,z,_s.upper,_s.fore)}},"arm"),y=s((C,E)=>{let M=_s.thick?gl:Um,z=_s.ink||"W";M(C,E.sx,m+1,E.kx,E.ky,z),M(C,E.kx,E.ky,E.ex,E.ey,z),_s.hand&&Jr(
C,E.ex,E.ey+1,"W")},"drawArm"),b=s((C,E,M)=>{let z=Math.round(E.ex),P=Math.round(E.ey)+1;for(let R=-1;R<=(M?2:1);R++)Jr(C,z+R,P,"K");Jr(C,z,P-1,"K"),Jr(C,z+1,P-1,"K")},"shoe"),k=Lm.slice(cu),v=k.map(C=>C.
slice(0,lu-1)),S=k.map(C=>".".repeat(lu-1)+C.slice(lu-1));hl(t,v,h,g+cu);let A=x("b");uu(t,C=>y(C,A));let w=c[0];uu(t,C=>{gl(C,n-2,i,w.kx,w.ky,"W"),gl(C,w.kx,w.ky,w.ex,w.ey,"W")}),b(t,w,!1),hl(t,kB[e.
skirt||"still"],n-6,u),hl(t,Vk,n-5+d,p);let N=c[1];if(uu(t,C=>{gl(C,n+1,i+1,N.kx,N.ky,"W"),gl(C,N.kx,N.ky,N.ex,N.ey,"W")},(C,E,M)=>!(M==="K"&&E<i+1)),b(t,N,!0),hl(t,Lm.slice(0,cu),h,g),hl(t,S,h,g+cu),
e.blink)for(let[C,E]of zm.open)Jr(t,h+C,g+E,"W");if(e.eyes==="x"){for(let[C,E]of zm.hurtW)Jr(t,h+C,g+E,"W");for(let[C,E]of zm.hurtK)Jr(t,h+C,g+E,"K")}let B=x("f");return uu(t,C=>y(C,B)),Xk(t),t.map(C=>C.
join(""))}s(Jk,"ngDraw");var AB=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function eA(){let e={};for(let[t,n]of Object.entries(AB))e[t]=Array.isArray(n)?n.
map(Jk):Jk(n);return e}s(eA,"ngFrames");var tA=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],nA=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],rA=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],qm=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],oA=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],sA=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],jm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],iA=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var aA=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],lA=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],cA=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],dA=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],uA=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],pA=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function eo(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(eo,"canvas");function Xr(e,t){let n=eo(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let c=0;c<
o.length;c++){let l=o[c];l!=="."&&t[l]&&(r.fillStyle=t[l],r.fillRect(c,i,1,1))}}),n}s(Xr,"sprite");function SB(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
c=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),l=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!c(u,d)&&(c(u-1,d)||c(u+1,d)||c(u,d-1)||c(u,d+1))&&l.push([u,d]);n.fillStyle=t;for(let[d,u]of l)
n.fillRect(d,u,1,1);return e}s(SB,"outlined");function Zr(e,t){let n=Xr(e,t);return[n,fA(n)]}s(Zr,"pair");function fA(e){let t=eo(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(fA,"flipped");var EB=eA();function mA(e){let t=au[e],n=s((i,c)=>{let l=i[0].length+2,d=Xr([".".repeat(l),...i.map(u=>"."+u+"."),".".repeat(l)],c);return t.girlLine&&
SB(d,t.girlLine),[d,fA(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(EB).map(([c,l])=>[c,Array.isArray(l[0])?l.map(d=>n(d,i)):n(l,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:aA.map(i=>Zr(i,t.bug)),bugFlat:Zr(lA,t.bug),spiny:cA.map(i=>Zr(i,t.spiny)),blob:dA.map(i=>Zr(i,t.blob)),blobFlat:Zr(uA,t.blob),bat:pA.map(i=>Zr(i,t.bat)),bullet:Zr(nA,t.bullet),cannon:Zr(
oA,t.cannon),coin:tA.map(i=>Xr(i,t.coin)),coinHud:Xr(sA,t.coin),wing:Zr(rA,t.wing),heart:Xr(jm,{K:t.hud[0],R:t.hud[2]}),heartOff:Xr(jm,{K:t.hud[0],R:t.hud[4]}),spark:iA.map(i=>Xr(i,{W:t.spark})),q:Xr(
qm,{K:t.block[3]}),qHi:Xr(qm,{K:t.block[2]})}}s(mA,"makeSprites");var CB={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},NB={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},bl=new Map;function hA(e,t){return bl.has(e)||(bl.size>300&&bl.clear(),bl.set(e,t())),
bl.get(e)}s(hA,"remember");function pu(e,t){return hA(`t|${e}|${t}`,()=>{let n=eo(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(CB[o]?.split(" ")||[]).forEach((l,d)=>{
for(let u=0;u<5;u++)l[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(pu,"pixelText");function gA(e,t){return hA(`s|${e}|${t}`,()=>{let n=eo(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=NB[e[o]];if(i)for(let c=0;c<15;c++){if(i[c]!=="1")continue;let l=o*4+c%3+1,d=Math.floor(c/3)+1;r.fillStyle="#000",r.fillRect(l+1,d+1,1,1),r.fillStyle=t,r.fillRect(l,d,1,1)}}return n})}s(gA,"smal\
lText");function bA(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let c=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,c,o+2),c+=9;c+=6,t.drawImage(i.coinHud,c,o+1),c+=10;let l=pu("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(l,c,o+2),c+=l.width+6;let d=pu("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=pu("DEMO PLAY",n.hud[3]),p=pu("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>c+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
c+14+p.width<h-12&&t.drawImage(p,c+14,o+2)}s(bA,"drawHud");var KB=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),RB=[[3,3],[20,3],[3,20],[20,20]],BB=[[4,4],[19,4],[4,19],[19,19]],PB=[0,0,1,2,3],MB=[-6,-2,2,6],TB=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],xA={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=au[e],this.spr=mA(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=eo(t,n+2),i=o.getContext("2d");for(let c=0;c<n+2;c++)for(let l=0;l<t;l++){if(!(r.some(p=>(l-p.cx)**2+(c-
p.cy)**2<=p.r*p.r)&&c<=n))continue;let u=!r.some(p=>(l-p.cx)**2+(c-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||c>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(l,c,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=eo(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(KB);for(let y=0;y<r;y++){let b=y/r*h,k=Math.min(
h-1,Math.floor(b)),v=b-k;for(let S=0;S<n;S++){let A=k;k<h-1&&v>.78&&(A=(S+y)%2===0?k+1:k),k<h-1&&v>.9&&(A=k+1-((S+y*3)%4===0?1:0));let w=(y*n+S)*4,N=x[A];g.data[w]=N[0],g.data[w+1]=N[1],g.data[w+2]=N[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let k=-9;k<=9;k++)for(let v=-9;v<=9;v++)v*v+k*k<=81&&(v+4)**2+(k-2)**2>40&&i.fillRect(y+v,b+k,1,1)}}this.stars=[];let c=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):c.push(y)}}let l=e.groundY,d=s((h,g,x,y,b,k)=>{i.fillStyle=k;for(let v=0;v<n;v++){let S=Math.round(g+h*(.5+.5*Math.sin(v*x+b))+h*.35*Math.sin(v*y+b*2));i.fillRect(v,l-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),c.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of c)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=eo(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let x=e.at(g,h),y=g*24,b=e.oy+h*24;x===1?this.drawGround(p,y,b,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,h)!==5,e.at(g+1,h)!==5):x===8&&this.drawStone(p,y,b)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let l of this.stars){let d=(o+l.ph)%l.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
l.lvl?n.cloud[1]:i,e.fillRect(l.x,l.y,1,1),u&&l.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.
clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),
t.flag){let l=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],l+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
l+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],l+u,d+p-1,1,1)}e.drawImage(this.spr.q,l+5,d+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let d=l.
x0;d<l.x1+l.w;d+=6)e.fillRect(Math.round(d),l.y+12,2,1)}for(let l of t.blocks){let d=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,d,24,24),this.px(
e,n.block[0],l.x+1,d+1,22,22),this.px(e,n.block[2],l.x+1,d+1,22,1),this.px(e,n.block[2],l.x+1,d+1,1,22),this.px(e,n.block[1],l.x+1,d+24-2,22,1),this.px(e,n.block[1],l.x+24-2,d+1,1,22);for(let[p,m]of RB)
this.px(e,n.block[3],l.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,l.x+7,d+5)}else{this.px(e,n.used[1],l.x,d,24,24),this.px(e,n.used[0],l.x+1,d+1,22,22);for(let[u,p]of BB)this.px(e,n.used[1],
l.x+u,d+p,2,2)}}for(let l of t.pits){let d=l.c0*24,u=(l.c1-l.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let d=o+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.
px(e,n.deco[2],l.x+2+d,l.y-10,5,4),this.px(e,n.deco[2],l.x+3+d,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+d,l.y-9,1,2)}for(let l of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(
l.y)-d)}for(let l of this.coins){if(!l.on||l.loose&&l.life<120&&o&4)continue;let d=PB[(o+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state===
"emerge"||l.state==="leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let d=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(d))}
for(let l of this.bullets)e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let c=this.girl;if(this.arriving){let l=c.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(l+42*Math.cos(u)-6),Math.round(c.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(c.y+28+2),36,2)}if(!(c.inv>0&&o&4&&c.power<=
0)){let d=c.stun>0||c.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:c.stun>0?u=d.hurt:c.ground?c.cheerT>0?u=d.cheer[c.cheerT>>3&1]:c.landT>0?u=d.land:c.skidT>0&&c.vx!==0?u=d.skid:
c.vx!==0?u=d.run[Math.floor((c.dist||0)/3)%8]:u=c.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=c.vy<-1.6?d.jumpUp:c.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=c.spin>0&&!c.ground&&(c.spin>>2)%2?-c.face:c.face;c.spin>
0&&!c.stun&&!c.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(c.x+10/2-m.width/2),Math.round(c.y+28-m.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(gA(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];
let d=l.t<7?2:1;e.fillRect(Math.round(l.x),Math.round(l.y)-d,d,d)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];
for(let d of MB)e.fillRect(Math.round(l.x+d*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||bA(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let c=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,c.grass[0],t,n,24,1),this.px(e,c.grass[1],t,n+1,24,3);for(let l=0;l<24;l++){let d=(l*7+t)%5<2?1:0;this.px(e,c.grass[1],
t+l,n+4,1,d+1),this.px(e,c.grass[2],t+l,n+5+d,1,1)}for(let l=1;l<24;l+=4)this.px(e,c.grass[0],t+l,n+2,1,1);o&&this.px(e,c.grass[2],t,n,1,6),i&&this.px(e,c.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let c=this.p;if(this.px(e,c.dirt[0],t,n,24,24),i){this.px(e,c.dirt[2],t,n+24-2,24,2);for(let l=1;l<24;l+=3)this.px(e,c.dirt[2],t+l,n+24,1,1+l%2)}for(let[l,d]of TB)this.px(e,c.dirt[1],t+l,n+d,2,1),this.
px(e,c.dirt[2],t+l,n+d+1,1,1);r&&this.px(e,c.dirt[2],t,n,1,24),o&&this.px(e,c.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.
px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),
this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+18,n+12,5,1)},drawLedge(e,t,n,r,o){let i=this.p;this.px(e,i.ledge[0],t,n,24,
1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let c=3;c<24;c+=8)this.px(e,i.ledge[2],t+c,n+4,2,2),this.px(e,i.ledge[0],t+c,n+4,1,1);r&&(this.
px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),o&&(this.px(e,i.ledge[2],t+24-1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+
12,1,2))},drawPipe(e,t,n,r=2){let o=this.p,i=48,c=12,l=r*24-c;this.px(e,o.pipe[3],t,n,i,c),this.px(e,o.pipe[0],t+1,n+1,i-2,c-2),this.px(e,o.pipe[2],t+5,n+1,4,c-2),this.px(e,o.pipe[1],t+i-9,n+1,7,c-2),
this.px(e,o.pipe[3],t+3,n+c,i-6,l),this.px(e,o.pipe[0],t+4,n+c,i-8,l),this.px(e,o.pipe[2],t+8,n+c,4,l),this.px(e,o.pipe[1],t+i-13,n+c,7,l)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],
r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],
t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,
n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(
e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLLDD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,c)=>{for(let l=0;l<24;l++){let d=i[l];d!=="."&&this.px(e,d==="L"?r.deco[0]:r.deco[1],t+l,n-7+c,1,1)}})},drawTree(e,t,n){let r=this.p;this.
px(e,r.dirt[2],t+6,n-22,4,22);for(let o=-40;o<-16;o++)for(let i=-6;i<22;i++){let c=i-8,l=o+28;c*c/160+l*l/120<=1&&this.px(e,l>4||c>6?r.deco[1]:r.deco[0],t+i,n+o)}},drawEnemy(e,t){let n=this.spr,r=t.kind||
"bug",o=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),c=Math.round(t.y+t.h),l;if(r==="bug"?l=t.state==="squish"?n.bugFlat[o]:n.bug[t.state==="flip"?0:(t.t>>3)%4][o]:r==="spiny"?l=n.spiny[t.state===
"flip"?0:t.t>>3&1][o]:l=t.state==="squish"?n.blobFlat[o]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][o],t.state==="flip"){e.save(),e.translate(i,c),e.scale(1,-1),e.drawImage(l,0,0),
e.restore();return}e.drawImage(l,i,c-l.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let o=this.p;this.px(e,o.ledge[0],t,n,r,1),this.px(e,o.ledge[1],t,n+1,r,6),this.px(e,o.ledge[0],
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var xl=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=ou(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Wk(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let c=Math.max(3,Math.round(t/90));for(let u=0;u<c;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let l=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
l;let d=Ts(o,l.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),c=10+Math.floor(o()*6),l=[];for(let d=0;d<4;d++)l.push({cx:6+o()*(i-12),cy:c-4-o()*(c-8),r:4+o()*(c*.55)});return l.push({cx:i/2,cy:c-5,r:c*.5}),{x:t,y:n,vx:r,circles:l,w:i,
h:c,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(rn(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(xl.prototype,Hk,$k,xA);var yA={id:"platformer",css:[Mk],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=Dk({host:e,canvasEl:r,
makeWorld:s(i=>new xl(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var fu=[yA];var vA=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var wA=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var kA=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Z};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:22px
34px 18px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 34px/1 ${Ye};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-subhead{align-it\
ems:center;
display:grid;grid-template-columns:1fr minmax(0,4fr) 1fr;margin-bottom:18px}.cs-opt-subhead h2{margin:0;overflow-wrap:anywhere}.cs-opt-subhead button{appearance:none;background:none;border:0;color:var\
(--ui-accent);
cursor:pointer;font:700 16px/1 ${Z};justify-self:start;padding:6px;text-transform:uppercase}.cs-opt-subhead button:hover{color:var(--ui-text-primary)}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:24px;\

justify-content:center;margin:20px 0 26px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;font:700 16px/1 ${Ye};padding:0;text-transform:upper\
case}
.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-underline-offset:6px}.cs-opt-tabs.at button[aria-se\
lected=true]{
background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(\
0,1fr)}
.cs-opt-body.aside{align-items:center;grid-template-columns:minmax(0,1fr) 190px}.cs-opt-heading{align-items:center;color:var(--ui-accent);display:flex;font:700 11px/1.3 ${Z};gap:12px;letter-spacing:.0\
95em;
margin:20px 9px 6px;text-transform:uppercase}.cs-opt-heading:first-child{margin-top:0}.cs-opt-heading::after{background:var(--ui-stroke-secondary);content:"";flex:1;height:1px}.cs-opt-list:has(.cs-opt\
-heading){
max-height:max(205px,100cqh - 320px);scroll-snap-type:none}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:auto;overscroll-behavior:contain;position:relative\
;
scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 16px;align-items:center;cursor:pointer;display:grid;font:700 18px/1 ${Ye};grid-template-columns\
:var(--cs-opt-mark)
minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.preview{grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) max-content 190px;h\
eight:auto;
padding-block:4px}.cs-opt-row.pick{grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-se\
condary);
font-weight:700;overflow:hidden;text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 \
10.5px/1.3
${Z};letter-spacing:.12em;margin-top:4px;white-space:normal}.cs-opt-row>span{align-items:center;color:var(--ui-text-primary);display:inline-flex;gap:14px;padding-left:14px}.cs-opt-row>span:has(button+\

button){justify-content:space-between;min-width:170px}.cs-opt-row>span:empty{padding:0}.cs-opt-row button{appearance:none;background:none;border:0;color:var(--ui-text-quaternary, var(--ui-text-tertiar\
y));
cursor:pointer;font:inherit;padding:0}.cs-opt-row>span.cs-opt-dim,.cs-opt-row>span.cs-opt-picked{display:block;overflow:hidden;text-overflow:ellipsis}.cs-opt-row>span.cs-opt-dim{color:var(--ui-text-te\
rtiary)}
.cs-opt-row>span.cs-opt-picked,.cs-opt-row>span.cs-opt-good{color:var(--ui-green)}.cs-opt-row>span.cs-opt-warn{color:var(--ui-yellow)}.cs-opt-row.on{background:color-mix(in srgb,var(--ui-accent) 14%,t\
ransparent)}
.cs-opt-row.on>i,.cs-opt-row.on button{color:var(--ui-accent)}.cs-opt-row.on>b{color:var(--ui-text-primary)}.cs-opt-row>span.cs-opt-danger,.cs-opt-row>span.cs-opt-danger button,.cs-opt-row:has(>span.c\
s-opt-danger)>
b,.cs-opt-row.on:has(>span.cs-opt-danger)>i{color:var(--ui-red)}.cs-opt-row.on:has(>span.cs-opt-danger){background:color-mix(in srgb,var(--ui-red) 14%,transparent)}.cs-opt-main{display:contents}.cs-op\
t-dlg{
align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 55%,transparent);display:flex;inset:0;justify-content:center;position:absolute;z-index:1}.cs-opt-dlg-box{background:var(--ui-bg-edit\
or);
box-shadow:inset 0 0 0 3px var(--ui-red),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);display:grid;gap:22px;padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.\
cs-opt-dlg
h3{color:var(--ui-text-primary);font:700 26px/1 ${Ye};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${Z};margin:0}.cs-opt-dlg form{display:grid;gap:14px}\

.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${Ye};letter-spacing:.12em;outline:none;
padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${Z};letter-spacing:\
normal;
text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:pointer;font:700 19px/\
1
${Ye};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}.cs-opt-dlg butto\
n.danger{
color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{border-top:1px solid var(--ui-stroke-secondary);padding-top:18px;color:var(--ui-text-tertiary);display:flex;flex\
-wrap:wrap;
font:700 10.5px/1 ${Z};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
ui-stroke-secondary);
color:var(--ui-text-primary);font:inherit;margin-right:6px;padding:3px 6px}.cs-opt-aside{align-items:center;display:flex;justify-content:center}.cs-opt-game{aspect-ratio:10 / 9;image-rendering:pixelat\
ed;
object-fit:contain;width:160px}.cs-opt-game[data-scale="2"]{width:108px}.cs-opt-game[data-scale="3"]{width:132px}.cs-opt-device{aspect-ratio:850 / 1440;filter:drop-shadow(0 6px 0 color-mix(in srgb,bla\
ck
35%,transparent));overflow:hidden;position:relative;width:166px}.cs-opt-shell{left:-44.7059%;max-width:none;position:absolute;top:-5.20833%;width:188.235%}.cs-opt-screen{aspect-ratio:10 / 9;image-rend\
ering:pixelated;
left:18.3529%;object-fit:contain;position:absolute;top:11.5278%;width:62.1177%}.cs-opt-device[data-skin^=transparent-] .cs-opt-screen{top:10.75%}.cs-opt-device[data-skin=supply-co] .cs-opt-shell{heigh\
t:135.02%;
left:-66.3%;top:-16.37%;width:230.55%}.cs-opt-preview{aspect-ratio:1230 / 776;box-shadow:0 0 0 3px var(--ui-accent);overflow:hidden;width:168px;justify-self:end}.cs-opt-preview.blank{background:var(--\
ui-bg-editor)}
.cs-bg-frame{height:100%;overflow:hidden;width:100%}.cs-bg-preview{height:776px;isolation:isolate;overflow:hidden;position:relative;transform-origin:0 0;width:1230px}@media(max-height:820px){.cs-opt-l\
ist{
max-height:calc(41px * 8)}}@media(max-height:640px){.cs-opt-list{max-height:calc(41px * 6)}}@container (max-width: 730px){.cs-opt-body.aside{gap:12px;grid-template-columns:minmax(0,1fr) 144px}.cs-opt-\
device,
.cs-opt-game{max-width:140px}.cs-opt-row{font-size:16px}.cs-opt-row.preview{grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) max-content 150px}.cs-opt-preview{width:132px}}@container (max-width:\

600px){.cs-opt-gear{padding:0 7px}.cs-opt-gear-label{display:none}.cs-opt-box{padding:24px 16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-subhead h2{font-size:22px}.cs-opt-subhead \
button{
font-size:11px;padding-inline:0}.cs-opt-body.aside{align-items:center;grid-template-columns:minmax(0,1fr)}.cs-opt-tabs{gap:8px;justify-content:space-between;margin:14px 0 20px}.cs-opt-tabs button{font\
-size:clamp(11px,3.4cqi,15px)}
.cs-opt-row{--cs-opt-mark: 12px;font-size:clamp(13px,4cqi,15px);padding-inline:3px}.cs-opt-row.preview{grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) max-content;min-height:41px;padding-block:\
10px}
.cs-opt-preview{grid-column:1 / -1;justify-self:center;margin-top:14px;width:160px}.cs-opt-device{width:100px}.cs-opt-heading{font-size:10px;margin-inline:4px}.cs-opt-foot{font-size:10px;gap:10px}.cs-\
opt-row>
span:has(button+button){min-width:100px}.cs-opt-row>span{gap:8px;padding-left:6px}}`;var AA=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
cursor:pointer;font:700 18px/.9 ${Ye};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${Z};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${Z};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${Z};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${Z};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function SA(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Ac,AA,zp,kA,wA,...fu.flatMap(n=>n.css??[]),...e.flatMap(t),vA].join("")}s(SA,"composeStyles");var _B=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),IB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),EA=/^[a-z][a-z0-9-]*$/,DB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Fi=s(e=>typeof e=="function","isFunction");function OB(e,t=Bk){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((c,l)=>{let d=`page/pages/${c?.id??`<#${l}>`}/index.js`;if(!c||typeof c!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${l+
1}`);return}(!EA.test(c.id??"")||r.has(c.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(c.id)}`);let u=Array.isArray(c.tabs)?c.tabs:[],p=c.flag!=null||!Fi(c.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);l===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(c.id),i.push(...CA(c,d,
_B,n,t,p).map(h=>({...h,owner:c.id}))),!Fi(c.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!EA.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Fi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...CA(h??{},g,IB,n,t,p||h?.flag!=null).
map(x=>({...x,owner:c.id})))}});for(let{kind:c,name:l,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!DB.test(l)||!l.startsWith(`${u}.`)?n.push(`${d}: ${c} "${l}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[c].has(l)&&n.push(`${d}: ${c} "${l}" is declared twice; one page owns each name`),o[c].add(l);for(let{kind:c,name:l,where:d,value:u}of i)c===
"listens"&&!o.events.has(l)?n.push(`${d}: listens to "${l}", which no page declares in events`):c==="listens"&&!Fi(u)?n.push(`${d}: listens["${l}"] must be a function (payload, ctx) => ...`):c==="cont\
ributes"&&!o.slots.has(l)?n.push(`${d}: contributes to "${l}", which no page declares in slots`):c==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Fi))&&n.push(`${d}: contributes["${l}"] must b\
e a list of components`);return n}s(OB,"pageProblems");function CA(e,t,n,r,o,i){for(let l of Object.keys(e))n.has(l)||r.push(`${t}: unknown field "${l}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let l of["Badge","BelowPlayer","OverPlayer","register"])e[l]!=null&&!Fi(e[l])&&r.push(`${t}: ${l} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let l of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${l}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(l=>typeof l=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let c=[];for(let l of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[l]??{}))(l==="events"||l==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${l}["${d}"] needs a one-line description (what it is, the payload or props)`),c.push({kind:l,
name:d,value:u,where:t});return c}s(CA,"describe");function GB(e,{events:t,slots:n}){let r=OB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(c=>({owner:i.id,item:c}))]);for(let{owner:i,item:c}of o)
Object.entries(c.events??{}).forEach(([l,d])=>t.declare(l,i,d)),Object.entries(c.slots??{}).forEach(([l,d])=>n.declare(l,i,d));for(let{owner:i,item:c}of o)Object.entries(c.contributes??{}).forEach(([l,
d])=>d.forEach(u=>n.fill(l,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:c})=>Object.entries(c.listens??{}).map(([l,d])=>({name:l,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(GB,"wirePages");var Wm=GB(Dm,{events:Wi,slots:yp});b1(SA(Dm));var NA=Wm.pages,Hm=s(e=>NA.find(t=>t.id===e)??null,"pageById");function KA(e,t=NA){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(KA,"visiblePages");var LB=An();function RA(e){let t=LB(e);for(let n of Wm.
registers)n(e);for(let{name:n,fn:r}of Wm.listeners)t.add(Wi.on(n,o=>{t.active()&&r(o,e)}))}s(RA,"startPages");var mu=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Is=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],FB=["games","benchmark"],hu=Object.fromEntries(Is.map(e=>[e.id,FB.includes(e.id)?"keep":"delete"])),Qm=s(
e=>Is.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function vl(e){return e?.route?.connectionId||L.activeConnectionId?.()||"local"}s(vl,"connectionOf");function Jm(){try{return L.
state.profile?.get?.()??null}catch{return null}}s(Jm,"appProfile");var yl="resetDone",Ym=["history","logs","games","benchmark","chats","settings","toolchain"],zB=6e5,Vm=s(e=>Is.find(t=>t.id===e)?.label??
e,"label");function BA(e,t={},n=Is){let r={...e},o={};for(let{id:l}of Is)n.some(d=>d.id===l)||(r[l]="keep");for(let[l,d]of Object.entries(t))d&&(r[l]="keep",o[l]=d);let i=s((l,d,u)=>{r[l]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let c={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(c.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(c.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:c}}s(BA,"settleChoices");function Zm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Ym.filter(t).map(n=>({id:n,label:Vm(n)})),...t("profile")?[{id:"profile",label:Vm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Zm,"resetSteps");
async function UB(e,t){if(typeof L.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await L.deleteProfile(e.route??ke),rg(
t,e.route)}s(UB,"deleteStudioProfile");async function $m(e,t,n={}){let r=await Nn(e,Zh,{part:t,...n},zB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Vm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s($m,"backendPart");function PA(e){let t=Ge(e,yl);return t&&typeof t=="object"?t:null}s(PA,"pendingReset");function Xm(e){Me(
e,yl,null)}s(Xm,"forgetReset");function qB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===vl(t)}s(qB,"sameInstall");async function eh(e){try{return di(await Nn(e,Tn,{action:"status"},15e3))}catch{
return di(null)}}s(eh,"installIdle");async function MA({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:c,root:l,version:d,parts:u,owner:p,onStep:m=s(()=>{},"onStep")}){let h=p,g=Zm(t),x=new Set,
y=s(()=>Qm(u).filter(v=>!x.has(v.id)).map(v=>v.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:c},k=t.profile==="delete";for(let[v,S]of g.entries()){m(v);try{
if(S.id!=="update"&&!x.has("profile")){let A=await Zt(i);if(A.length)throw new Error(tr(A,"reset hermretro"))}if(S.id==="stop")await $m(o,"stop",{parts:g.map(A=>A.id).filter(A=>Ym.includes(A))});else if(Ym.
includes(S.id))b.deleted+=await $m(o,S.id);else if(S.id==="profile"){let A=fe();await UB(i,p);let w=fe();A===p&&p.profile===ke&&w.profile==="default"&&w.connectionId===p.connectionId&&w.id===p.id+1&&(h=
w),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===ke&&(b.ambient="default"),c&&await $m(c,"links")}else if(c){let A={profile:c.profile,connectionId:n},w=ii(e,A),N=Ge(
e,w),B=Ge(e,cs);if(B&&!qB(B,c))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let C=s(E=>Me(e,w,{at:Date.now(),...E,connectionId:vl(c),profile:c.profile}),
"mark");Me(e,yl,b),b.update=await Aa({install:c,pending:N,version:d,root:l,owner:h,studio:!k&&i?{...i,owner:h}:null,busy:s(()=>Zt(k?null:i),"busy"),confirmInstallIdle:s(()=>eh(k?c:i??c),"confirmInstal\
lIdle"),mark:C,refused:s(()=>Me(e,w,null),"refused"),remember:s(E=>{Kn(e,A,{...E,root:l,from:d})&&Me(e,w,null),Me(e,yl,{...b,update:{kind:"updated",restart:E.restart}})},"remember")}),b.update.kind===
"partial"&&C({...Ge(e,w),error:b.update.error??null})}}catch(A){b.failed={step:S.label,error:String(A?.message??A)},b.deleted+=A?.removed??0,A?.partly&&(x.add(S.id),b.kept=y());break}S.id!=="stop"&&S.
id!=="update"&&(x.add(S.id),b.kept=y())}return b.update&&Me(e,yl,b),b}s(MA,"runReset");var th=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],_A="reset",gu=s(e=>e.typed.trim().toLowerCase()===_A,"typedReset");function jB(e,t){let n=t[e]??{},r=n.bytes>0?Nt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(jB,"detail");function WB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[jB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(fh,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:th,sizing:"equal",value:e.choices[n]})})]},n))})}s(WB,"Choose");function TA({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Is.find(c=>c.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Nt(r[i].bytes):
"")})]},i))})]})}s(TA,"Column");function HB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(TA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(TA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:_A})]}),a(Sl,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(HB,"Confirm");function $B({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s($B,"Steps");function YB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(YB,"versionLine");function VB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Nt(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",YB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(VB,"Done");function QB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(WB,{reset:e});case"confirm":return a(HB,{reset:e});case"running":return a($B,{
reset:e});default:return a(VB,{reset:e})}}s(QB,"body");function JB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!gu(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(JB,"footer");var ZB={running:"Resetting hermretro",done:"hermretro is reset"};function bu({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":ZB[e.phase]??"Factory reset hermretro"})}),QB(e),a(Ft,{className:"cs-rst-foot",children:JB(e)})]})})}s(bu,"ResetDialog");var XB="No studio profile",eP="Not made by hermretro";async function xu(e,t){let r=(typeof L.profileRoutes=="function"?await L.profileRoutes()??[]:[]).find(o=>it(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(xu,"profileOn");async function IA(e,t,n=[]){let o=(typeof L.profileRoutes=="function"?await L.profileRoutes()??[]:[]).filter(c=>(c.connectionId||"local")===e).map(it),
i=[...new Set([ke,t,...o].filter(c=>c&&!n.includes(c)))];for(let c of i){let l=await xu(c,e);if(l)try{let d=await Nn(l,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:l}}catch{}}return null}s(IA,"\
statusOn");async function DA(e){let t;try{t=await Nn(e,Ku,{},12e4)}catch(n){throw Ke(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(DA,"readPlan");async function tP(){let e=fe(),t=vl({route:null}),n=Jm(),r=await IA(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,c=o.profile?.studio??{},l=!!(o.profile?.is_studio||c.exists&&c.ours&&c.installed),d=l?i.profile===ke?i:await xu(ke,t):null;if(l&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await DA(u),m=!l&&!!c.exists;if(d&&!p.parts.profile?.ours){let v=await IA(t,n,[ke]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,m=!0,{status:o,answered:i}=v,u=i,p=await DA(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,x=g?await xu(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await Nn(x,Ku,{},12e4).then(v=>!!v?.ok,()=>!1):!1,b=d?null:m?eP:XB,k=!!h?.linked||h?.profile===
ke;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(k?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof L.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(tP,"readContext");function yu(e){let t=ze(),[n,r]=K(()=>{let k=PA(e);return k?{phase:"done",summary:k}:{phase:"closed"}}),[o,i]=K(hu),[c,l]=K(!1),[d,u]=K(""),p=n.context??null,m=Qm(p?.parts),h=BA(o,
p?.locked,m);I(()=>{if(n.phase!=="loading")return;let k=!0;return tP().then(v=>k&&r({phase:"choose",context:v}),v=>k&&r({phase:"failed",error:String(v?.message??v)})),()=>{k=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";I(()=>{if(!g||n.version)return;let k=n.summary?.install;k&&Nn(k,Ct,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(S=>({...S,version:v.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let k=Zm(h.choices);r(S=>({...S,phase:"running",steps:k,step:0})),Fn(!0);let v;try{v=await MA({ctx:e,choices:h.choices,...p,onStep:s(S=>r(A=>({...A,step:S})),"onStep")})}finally{
Fn(!1),h.choices.toolchain==="delete"&&(Il(),t.resetQueries({queryKey:Jo}))}r(S=>({...S,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Xm(e),i(hu),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{l(!0);try{let k=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(k&&vl({route:null})!==k||v&&Jm()!==v)throw new Error("Hermes is on another connection now.");
let S=fe(),A=await xu(v,k);if(!A)throw new Error("The gateway is unavailable.");let w=await Zt(A);if(w.length)throw new Error(tr(w,"restart"));let N=await eh(A);if(N)throw new Error(N);if(S!==fe())throw new Error(
"The active Hermes profile changed.");await L.restartGateway()===!0&&Xm(e)}catch(k){L.notify({kind:"error",message:`The gateway did not restart: ${String(k?.message??k)}`})}finally{l(!1)}},"restart");
return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((k,v)=>{u(""),i(S=>({...S,[k]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(hu).
map(k=>[k,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(k=>({...k,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(k=>({...k,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof L.restartGateway=="function",restarting:c,restart:s(()=>{b()},"restart")}}s(yu,"useReset");function OA({ctx:e}){let t=yu(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:mu}),a(Zp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(ch,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(bu,{reset:t})]})}s(OA,"SettingsPage");var GA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var LA={hermes:GA};var zA="background",vu=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],FA=be(null);function nP(e){let t=Ge(e,zA);return vu.some(n=>n.id===t)?t:vu[0].id}s(nP,"storedLook");function wu(e){
let t=ce(FA)??nP(e),n=Oe(r=>{e.storage.set(zA,r),FA.set(r)},[]);return[t,n]}s(wu,"useLook");var ku=new Map(fu.map(e=>[e.id,e]));function rP(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,c=new n.ResizeObserver(()=>{c.disconnect(),i=n.setTimeout(o,0)});return c.observe(r),()=>{
c.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),c=n.matchMedia?.("(prefers-color-scheme: dark)"),l=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",l),c?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",l),c?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let c=`[${o}]`,l=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(c));for(let g of d)h.has(g)||(l?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(l?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(c)||h.querySelector?.(c)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return l?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),l?.disconnect()}},
"observeLayout")}}s(rP,"browserEnv");function UA({background:e,shown:t}){let n=O(null);return pe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:rP(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(UA,"BackgroundSlot");var oP=1230;function qA({id:e}){let t=O(null),[n,r]=K(0);return pe(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
c=s(()=>r(o.clientWidth/oP),"measure"),l=typeof i=="function"?new i(c):null;return c(),l?.observe(o),()=>l?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(UA,{background:ku.get(e),shown:!0})})})}s(qA,"BackgroundPreview");function jA({ctx:e}){let[t]=wu(e),[n,r]=K(xp),o=t==="blank"?null:n,[i,c]=K([]);pe(
()=>{let d=s(()=>r(xp()),"update");return d(),yb(d)},[]),o&&!ku.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let l=o&&ku.has(o)&&!i.includes(o)?[...i,
o]:i;return pe(()=>{l!==i&&c(l)},[l,i]),l.map(d=>a(UA,{background:ku.get(d),shown:d===o},d))}s(jA,"BackgroundLayer");var sP=[{id:!0,label:"On"},{id:!1,label:"Off"}];function wl({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i,heading:c,preview:l}){return{id:e,label:t,value:n,gap:r,tone:o,note:i,heading:c,preview:l}}s(
wl,"row");function on({choices:e,current:t,choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(l=>l.id===t)),c=s(l=>n(e[(i+l+e.length)%e.length].id),"step");return{...wl({...o,value:e[i]?.label}),
change:r||e.length<2?null:c}}s(on,"choiceRow");function Au({on:e,set:t,...n}){return on({...n,choices:sP,current:e,choose:t})}s(Au,"toggleRow");function Mt({run:e,...t}){return{...wl(t),open:e??null}}
s(Mt,"actionRow");function ur({screen:e,...t}){return{...wl(t),screen:e}}s(ur,"screenRow");function $n(e){return wl(e)}s($n,"infoRow");function WA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,
current:i,switchTo:c,...l}){let{change:d}=o?on({...l,choices:o,current:i,choose:c}):{};return{...wl(l),title:n,picked:e,pick:t,verb:r,change:d}}s(WA,"itemRow");function to({studio:e,setting:t,label:n,heading:r,forcedOn:o=!1,choices:i}){let{status:c,statusKey:l}=e,d=ze(),u=c?.[t],p=s(async g=>{let x=await ve(Kl,{key:t,value:g}).catch(y=>({ok:!1,error:tt(y,"ch\
ange this setting")}));if(!x?.ok){L.notify({kind:"error",message:x?.error||"The setting could not be changed."});return}d.setQueryData(l,y=>y&&{...y,...x.settings}),d.invalidateQueries({queryKey:gn})},
"set"),m={id:t,label:n,heading:r,locked:o};if(!o&&typeof u!="boolean")return $n(m);let h=o||u;return i?on({...m,choices:i,current:h,choose:p}):Au({...m,on:h,set:p})}s(to,"useHermesSetting");var iP=[{id:!1,label:"Build now"},{id:!0,label:"Guided"}];function aP(e){let t=yr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Xo("")},...t]}s(aP,"efforts");function lP({ctx:e,back:t}){let{pick:n,
providers:r,pending:o,slug:i,chooseModel:c}=$l(e),l=r.flatMap(d=>d.models.map(u=>WA({id:`${d.slug}:${u}`,label:Us(u),title:u,value:d.name,picked:d.slug===i&&u===n.model,choose:s(()=>{c(d,u),t()},"choo\
se")})));return!o&&!l.length&&l.push(ur({id:"providers",label:"Model providers",screen:HA})),{rows:l,start:Math.max(0,l.findIndex(d=>d.picked))}}s(lP,"useModelRows");var cP={title:"Model",useRows:lP};
function dP(){let e=wo({checks:!1}),t=e.binding.current,n=t?.data.completed&&t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:c,manage:l}=Ma(n?t:null),d=e.error||i;I(()=>{d&&L.notify({kind:"\
error",message:d})},[d]);let p=(n?r?.providers??[]:[]).filter(m=>m?.authenticated).map(m=>$n({id:`provider:${m.slug}`,label:m.name||m.slug,value:"Connected",tone:"good"}));if(!p.length){let h=i||e.error||
t&&!n?"Unavailable":o||!n?"…":"None";p.push($n({id:"providers",label:"Connected providers",value:h}))}return{start:p.length,rows:[...p,Mt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?l:null}),
Mt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?c:null})]}}s(dP,"useProvidersRows");var HA={title:"Providers",useRows:dP};function uP({ctx:e,studio:t}){let[n,r]=Zu(),o=$l(e),i=to({studio:t,
setting:"live_player",heading:"After each successful build",label:"Refresh playable copy"}),c=o.pick.effort??"";return{rows:[on({id:"start",heading:"New games",label:"First step",choices:iP,current:n,
choose:r}),ur({id:"model",heading:"AI models",label:"New chat model",value:o.pick.model?Us(o.pick.model):"Choose model",screen:cP}),o.effortOpen&&!xr(o.caps)&&on({id:"effort",label:"Reasoning effort",
choices:aP(o.caps),current:c,choose:s(l=>o.change({effort:l}),"choose")}),o.fastOffered&&Au({id:"fast",label:"Fast mode",on:o.pick.fast===!0,set:s(l=>o.change({fast:l}),"set")}),ur({id:"providers",label:"\
Model providers",value:o.connected==null?"":`${o.connected} connected`,screen:HA}),i]}}s(uP,"useBuildRows");var $A={id:"build",label:"Build",useRows:uP};var rh="HermRetro Recorder",pP="https://github.com/HermRetro/hermretro-recorder",YA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},nh={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function VA(){let[e,t]=K(null),[n,r]=K(!1),[o,i]=K(null),c=O(null),
l=O(!1);async function d(u,p){let m=c.current;if(!(l.current||!m)){l.current=!0,r(!0);try{let h=await st(m,Qh,{action:u,reviewed:p},18e4);if(m!==c.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&L.notify({kind:"success",message:"Recorder verified."})}catch(h){m===c.current&&nt(m)&&(u==="status"&&t({state:"unreleased"}),L.notify({kind:"e\
rror",message:h.message}))}finally{l.current=!1,m===c.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),I(()=>{let u=ut();if(!u){t({state:"unreleased"});return}return c.current={owner:fe(),revision:ct.
get(),route:u.route},d("status"),()=>{c.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(VA,"useRecorder");function fP({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=VA(),[c,l]=K(!1),d=t?.release&&nh[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{l(x),o("prepare")},"ask"),m=c?"Uninstall":r&&nh[r.state],h=c?r?.installed:r?.release,g=m&&h&&a(
fs,{title:`${m} ${rh} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:c,disabled:n,run:s(()=>{o(c?"remove":"install",r)},"run")}]});return{rows:[u&&$n({id:"\
version",label:"Version",value:u}),$n({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),$n({id:"status",label:"Status",value:YA[t?.state]??"…"}),d&&Mt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Mt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Mt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Mt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(pP)},"run")})],dialog:g}}s(fP,"useRecorderRows");var mP={title:rh,useRows:fP};function QA(){let{plan:e}=VA(),t=e?.release&&nh[e.state]||
YA[e?.state]||"…";return ur({id:"recorder",heading:"Recording",label:rh,value:t,screen:mP})}s(QA,"useRecorderRow");var hP=["loading","choose","confirm"];function JA(e){I(()=>{e&&L.notify({kind:"error",message:e})},[e])}s(JA,"useNotifyError");function gP(){let e=wo({checks:!1});return JA(e.error),{rows:[],below:a(Ka,
{binding:e.binding.current})}}s(gP,"useImageRows");var bP={title:"Image generation",useRows:gP};function xP({reset:e}){let t=s(()=>gu(e)&&e.run(),"go");return a(fs,{title:"Type reset",onCancel:e.back,
onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!gu(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"\
onChange"),spellCheck:!1,value:e.typed})})}s(xP,"TypeReset");function yP({studio:e,back:t}){let{reset:n}=e,r=O(n),o=O(!1);return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>hP.includes(r.current.
phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:c})=>on({id:i,label:c,note:n.forced[i]??n.notes[i],choices:th,current:n.
choices[i],choose:s(l=>n.choose(i,l),"choose"),locked:!!n.forced[i]})),Mt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Mt({id:"reset",label:"Reset",tone:"danger",run:n.phase===
"choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(xP,{reset:n})}}s(yP,"useResetRows");var vP={title:"Reset",useRows:yP};function wP({removal:e}){return a(fs,{title:"Remove downloaded tools",onCancel:e.
cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("p",{children:wc})})}s(wP,"RemoveDialog");function kP({studio:e}){let t=wo({checks:!1}),
n=O(null),r=kc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),o=t.state?.first,i=!!(o?.completed&&o.studio_route),c=o?.state==="repair",l=s((d,u)=>()=>!t.busy&&
void t.act(()=>t.request(d,{},u)),"run");return JA(t.error),{rows:[Mt({id:"tools",label:"Game tools",value:c?"Repair":o?.completed?"Ready":"",tone:c?"warn":"good",heading:"Installation",run:c?l("retry\
_install"):i?l("verify"):null}),Kr(o)&&Mt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:l("repair_profile",24e4)}),i&&Mt({id:"remove",heading:"Removal & reset",label:"Remove down\
loaded tools",tone:"danger",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),ur({id:"reset",label:"Factory reset",tone:"danger",screen:vP})],dialog:r.state==="confirm"&&a(wP,{removal:r})}}
s(kP,"useToolsRows");var AP={title:"Tools & reset",useRows:kP};function SP({ctx:e,studio:t}){let[n,r]=wu(e),o=to({studio:t,setting:"image_generation",heading:"AI artwork",label:"Allow image generation"}),
i=a("div",{className:n==="blank"?"cs-opt-preview blank":"cs-opt-preview",children:n!=="blank"&&a(qA,{id:n},n)});return{rows:[on({id:"background",heading:"Appearance",label:"Background",choices:vu,current:n,
choose:r,preview:i}),o,t.status?.image_generation&&ur({id:"images",label:"Image provider & model",screen:bP}),$n({id:"version",heading:"Installation",label:"Studio version",value:t.status?.plugin?.version??
""}),ur({id:"tools",label:"Tools & reset",screen:AP})]}}s(SP,"useStudioRows");var ZA={id:"studio",label:"Studio",useRows:SP};var EP=[{id:"screen",label:"Screen only"},{id:"device",label:"Chromatic"}],CP=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],NP=lo.map(e=>({id:e,label:Zl(e)}));async function KP(e){let t=await qt(Xh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){L.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await yn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(KP,"openSkinsFolder");function RP({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(RP,"SkinArt");function BP({ctx:e,studio:t}){let[n,r]=ua(e),o=n.view==="devic\
e",i=we({queryKey:[$,"optionSkins",t.scope],queryFn:s(u=>t.read(u,p=>p(Jn,{})),"queryFn"),enabled:t.ready&&o,staleTime:0,retry:!1}),c=xn(t.games.find(u=>u.imageVersion)??null,t.ready),l=(i.data?.skins??
[]).map(u=>({id:u.id,label:u.name})),d=l.some(u=>u.id===n.finish)?n.finish:i.data?.skin??"";return{rows:[on({id:"view",heading:"Emulator",label:"Player view",choices:EP,current:n.view,choose:s(u=>r({view:u}),
"choose")}),o&&on({id:"skin",label:"Device skin",choices:l,current:d,choose:s(u=>r({finish:u}),"choose")}),o&&Mt({id:"skins",label:"Open skins folder",run:s(()=>{KP(e)},"run")}),!o&&on({id:"scale",label:"\
Screen scale",choices:NP,current:n.scale,choose:s(u=>r({scale:u}),"choose")}),on({id:"panel",heading:"When the player opens",label:"Playtest panel",choices:CP,current:n.panel,choose:s(u=>r({panel:u}),
"choose")})],beside:o?a(RP,{screen:c?.thumb??null,skin:d,url:i.data?.ok?i.data.url:null}):c?.thumb&&a("img",{alt:"",className:"cs-opt-game",src:c.thumb,"data-scale":n.scale})}}s(BP,"usePlayerRows");var PP={
id:"player",label:"Player",useRows:BP};function MP({ctx:e,studio:t}){let n=t.deviceSetup,r=Na(t.status?.deps?.device_cli);return{rows:[to({studio:t,setting:"hardware_enabled",heading:"Device access",label:"\
Allow hardware tools"}),Mt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?()=>{n.start()}:null}),Mt({id:"firmware",label:"Firmware & activation",value:"Open guide",run:s(()=>{e.
os.openExternal(Cn.quickstart)},"run")}),QA()],dialog:n.dialog}}s(MP,"useChromaticRows");var TP={id:"chromatic",label:"Chromatic",useRows:MP},_P=[{id:!1,label:"Standard"},{id:!0,label:"Full Custom"}];
function IP({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[to({studio:e,setting:"flag_custom_games",heading:"New games",label:"Game development",choices:_P,forcedOn:t(
"custom_games")}),to({studio:e,setting:"flag_discover",heading:"Experimental pages",label:"Show Discover",forcedOn:t("discover")}),to({studio:e,setting:"flag_benchmark",label:"Show Benchmark",forcedOn:t(
"benchmark")})]}}s(IP,"useLabsRows");var DP={id:"labs",label:"Labs",useRows:IP},XA=[$A,PP,TP,ZA,DP];var OP=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function tS(e,t=!1,n=!1){return OP.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(tS,"footHints");function GP({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(c=>{c.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(GP,"Value");var eS=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function nS({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=O(
null);return pe(()=>{let c=i.current,l=c?.querySelector(".on"),d=l?.previousElementSibling,u=d?.classList.contains("cs-opt-heading")?d.offsetTop:l?.offsetTop;l&&u<c.scrollTop?c.scrollTop=u:l&&l.offsetTop+
l.offsetHeight>c.scrollTop+c.clientHeight&&(c.scrollTop=l.offsetTop+l.offsetHeight-c.clientHeight)},[t,e.length,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((c,l)=>[
c.heading?a("div",{className:"cs-opt-heading",role:"heading","aria-level":3,children:c.heading},`${c.id}-heading`):null,c.gap?a("div",{className:"cs-opt-gap"},`${c.id}-gap`):null,f("div",{"aria-curren\
t":l===t||void 0,className:["cs-opt-row",c.preview?"preview":"",c.pick?"pick":"",l===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(l),c.pick?c.pick():c.screen&&c.open()},"onClick"),onKeyDown:l===
t?void 0:eS(["Enter"," "]),onKeyUp:l===t?void 0:eS([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&l!==t&&r(l,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&l===t&&o(
d.currentTarget),"onPointerLeave"),role:"listitem",title:c.title,children:[a("i",{children:"▶︎"}),f("b",{children:[c.label,c.note&&a("small",{children:c.note})]}),a(GP,{row:c}),c.preview]},c.id)])})}
s(nS,"OptionRows");var Uo=-1;function LP(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(LP,"nextTab");function FP({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:c,setLit:l,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:x}){let{rows:y,beside:b,below:k,dialog:v,start:S=0}=e.useRows({ctx:t,studio:n,back:p}),A=y.filter(Boolean).map((M,z)=>{let P=M.screen?()=>m(M.screen):M.open,R=M.change&&
(T=>{B(z),M.change(T)});return{...M,change:R,open:P&&(()=>{B(z),P(),h()})}}),w=o===Uo?Uo:o==null?S:Math.max(0,A.findIndex(M=>M.id===o)),N=A[w],B=s(M=>{i(M===Uo?Uo:A[M]?.id),l(!0)},"point"),C=s(M=>Math.
max(u?Uo:0,Math.min(A.length-1,w+M)),"next"),E=s(M=>C(M)!==w&&B(C(M)),"move");return d.current=(M,z)=>{if(M==="Escape")p();else if(c)if(M==="ArrowUp")E(-1);else if(M==="ArrowDown")E(1);else if(M==="Ar\
rowLeft"||M==="ArrowRight"){let P=M==="ArrowLeft"?-1:1;w===Uo?u(P):N?.change?.(P)}else if(M==="Enter"&&z)(N?.pick??N?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[f("d\
iv",{className:"cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(nS,{at:c?w:null,onHover:s((M,z)=>{B(M),g(z)},"onH\
over"),onLeave:s(M=>{l(!1),x(M)},"onLeave"),onPoint:B,rows:A}),b&&a("div",{className:"cs-opt-aside",children:b}),k]}),a("div",{className:"cs-opt-foot",children:tS(A,!!u,!c).map(([M,z])=>f("span",{children:[
a("kbd",{children:M}),z]},z))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(M=>M.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(FP,"OptionsBody");function rS({ctx:e,studio:t,
onClose:n,tabs:r=XA}){let[o,i]=K(r[0].id),[c,l]=K(null),[{screens:d,lit:u},p]=K({screens:[],lit:!1}),m=O(null),h=O(null),g=O(!1),x=O(!1),y=O(null),b=r.find(C=>C.id===o),k=d.at(-1);I(()=>{let C=m.current,
E=C.ownerDocument,M=E.activeElement,z=new E.defaultView.MutationObserver(()=>{let P=E.activeElement;(P===E.body||C.contains(P)&&P.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return z.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{z.disconnect(),M?.focus?.({preventScroll:!0})}},[]),I(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((C,E)=>{i(C),l(E),S(!1),m.current?.focus?.({preventScroll:!0})},"pick"),S=s(C=>p(E=>({...E,lit:C})),"setLit"),A=s(C=>p(E=>({...E,screens:C(E.screens)})),"setScreens"),w=s(C=>{let E=!g.
current;p(M=>{let z=C(M.screens);return z===M.screens?M:{screens:z,lit:E}})},"turn"),N=k?{at:k.at,onBack:s(()=>w(C=>C.at(-1)?.key===k.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>A(E=>[...E.slice(0,-1),{
...E.at(-1),at:C}]),"setAt"),view:k}:{at:c,onBack:n,onTab:s(C=>v(LP(r,o,C),Uo),"onTab"),setAt:l,view:b};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Settings",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=x.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,x.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(S(!0),C.preventDefault(),C.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||qp(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(FP,{...N,bar:k?f("div",{className:"cs-opt-subhead",children:[a("button",{type:"button",onClick:N.onBack,children:"◀︎ Back"}),a("h2",{children:k.title})]}):[a("h2",{children:"Settings"},"title"),
a("div",{"aria-label":"Settings tabs",className:u&&c===Uo?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",{"aria-selected":C.id===o,onClick:s(()=>v(C.id,null),"onClick"),role:"\
tab",type:"button",children:C.label},C.id))},"tabs")],ctx:e,keys:h,lit:u,onHover:s(C=>{let E=m.current?.querySelector("button:focus");E&&!C.contains(E)&&m.current.focus({preventScroll:!0})},"onHover"),
onLeave:s(C=>{let E=C.ownerDocument.activeElement;E===y.current&&C.contains(E)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>w(
E=>[...E,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:S,studio:t},k?d.map(C=>C.title).join("/"):o)]})})}s(rS,"OptionsMenu");function oS({open:e,onToggle:t}){return f("button",{"aria-label":"S\
ettings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-label",children:"Settings"})]})}s(oS,"SettingsB\
utton");function oh({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:c=null,update:l=null}){let{page:d}=t,u=O(null);return I(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),c?a(zt,{label:`Showing the "${c}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${c}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),c]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&l?a(Op,{update:l}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(oS,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(oh,"StudioNav");function sS({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),c="Checking hermretro…",l=a(rt,{children:"Asking the plugin for its status."});if(e==="offline")c="Waiting for Hermes",l=a(rt,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")c="hermretro reported a problem",l=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")c="Could not read hermretro's status",l=f("div",{className:"cs-content",children:[a(Dn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ke(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ke(t.error);c=
"hermretro is not switched on in any profile",l=f("div",{className:"cs-content",children:[a(Dn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>L.navigate(jo),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Wg,{command:xh})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:c})]}),l]})})}s(sS,"NotRunning");function zP(e,t){let n=Ge(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(zP,"storedTab");function UP({page:e,shell:t}){let[n,r]=K(()=>zP(t.ctx,e)),o=e.tabs.find(c=>c.id===n)??e.
tabs[0],i=s(c=>{r(c),Me(t.ctx,`tab:${e.id}`,c)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(c=>a("button",{"aria-selected":c.id===o.
id,className:c.id===o.id?"on":"",onClick:s(()=>i(c.id),"onClick"),role:"tab",type:"button",children:c.label},c.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(UP,"TabbedPage");function sh({page:e,shell:t}){return Array.isArray(e.tabs)?a(UP,{page:e,shell:t}):a(e.Page,{shell:t})}
s(sh,"PageView");var qP=["failed","running","done"];function iS({reset:e}){return qP.includes(e.phase)&&[a("style",{children:mu},"style"),a(bu,{reset:e},"dialog")]}s(iS,"ResetRun");var aS=s(e=>[gn[1],Jo[1]].includes(e.queryKey[1]),"backendQuery");async function lS(e,t,n){if(!n())return;let r=fe(),o=ng({rescan:!0}),i=s(()=>ft()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:aS,refetchType:"none"}),!i())return;let c=await t.refetch?.();if(i()){if(c?.isSuccess&&c.data?.ok&&c.data.doctorTarget){let{doctorTarget:l,routeRevision:d}=c.data,u=s(()=>i()&&hn(r,l.route,
d)&&Ol(r,l),"routeCurrent");e.prefetchQuery(Tu(c.data)),pp(e,l,u)}e.invalidateQueries({queryKey:[$],predicate:s(l=>!aS(l)&&l.queryKey[1]!=="player","predicate")})}}s(lS,"refreshStudio");function ih(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?tp():null}}s(ih,"pageVisit");function cS({ctx:e}){let[t,n]=K({fast:!0,
pollDoctor:!1}),r=Xp(e),o=r.workspace,i=Hu(o,r.awaiting),c=he(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),l=hg({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(ni.Provider,{value:l.backend==="ok",children:a(Ll.Provider,{value:l.canOpenPlayer,children:a(jP,{ctx:e,buildCtx:c,backendState:l,setPolling:n,flow:r})})})}
s(cS,"StudioPage");function jP({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=ze(),[c,l]=K(()=>{let me=Ge(e,"page","build");return ih(Hm(me)?me:"build",0,t.workspace)}),d=c.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||m.isFetching,k=u==="ok",v=nf({backend:u,doctor:m,status:x}),S=ft(),A=k?x.data.via_profile??null:null,w=k?!A&&
!!x.data.profile?.is_studio:null;pe(()=>{w!==null&&og(S,w)},[S,w]);let N=O(null);(N.current===null||x.data&&!x.isFetching)&&(N.current=Pk(x.data));let B=KA(N.current),C=B.find(me=>me.id===d)??B[0],E=C.
id,M=he(()=>E===d&&c.workspace===t.workspace?c:ih(E,c.visit+1,t.workspace),[E,d,c,t.workspace]);pe(()=>{k&&M!==c&&l(me=>me===c?M:me)},[k,M,c]);let{buildSelection:z,buildPending:P,buildPlayer:R,visit:T}=M,
U=Oe(me=>{l(et=>et.page==="build"&&et.visit===T?me(et):et)},[T]),F=Oe(me=>{U(et=>et.buildSelection===me?et:{...et,buildSelection:me})},[U]),_=s(me=>{U(et=>({...et,buildPending:me(et.buildPending)}))},
"changeBuildPending"),q=!!x.data?.hardware_enabled,W=k&&(!!(m.data||m.verified)||m.isError),[G,ae]=K(null),Y=O(null),Q=!!G&&G.session===o.data?.session&&G.installation===o.data.installation&&G.owner===
o.binding?.owner&&G.revision===o.binding.revision,re=hs(o.data)&&(!o.buildReady||Q)||Q&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";I(()=>{G&&(!Q||!re)&&ae(null)},[G,Q,re]);
let oe=re||o.state!=="ready"&&!o.buildReady&&!o.reconciling,X=Q?"emulator":"build",de=v.find(me=>me.id==="toolchain"),ie=k&&de?.state==="todo",H=o.state==="ready"&&k,V=Qp({ctx:e,enabled:H,polling:H&&ie}),
J=Up({ctx:e,installing:V.starting||V.busy,installError:V.updateBlock,confirmInstallIdle:V.confirmIdle,running:H,status:x}),Ne=es(k?qt:null);of({doctor:m,install:V,setPolling:r,studioActive:H,toolchainStep:de});
let xe=s((me,et=null)=>{if(!B.some(Yn=>Yn.id===me))return;let pr=s(()=>{l(Yn=>me===Yn.page&&et===null?Yn:ih(me,Yn.visit+1,t.workspace,et)),Me(e,"page",me)},"visitPage");R&&(me!==d||et!==null)?R.leave(
pr):pr()},"go"),We=O(xe);We.current=xe,I(()=>bg((me,et)=>We.current(me,et)),[]);let ge=O(null);pe(()=>{if(!o.arrived)return;let me="buildHandoff:"+o.data.installation,et=o.data.session;ge.current===me+
et||Ge(e,me)===et||(ge.current=me+et,Me(e,po(t,"buildSelected"),"new"),Me(e,me,et),We.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let ue=s(()=>lS(i,x,g),"refresh"),ee=Xu(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:E,buildPlayer:R}),{pageLive:le,frameRef:Ee,readMetadata:je,retainingBuild:He,actionsReady:Ue,canUseBackend:$e,canHandoff:se,canMovePlayer:ye}=ee,[Re,
Ce]=K(!1),Qe=String(ce(Sn).id),lt=!oe&&Re,Be=yu(e),qe=yo(e,{options:!0,softwareOnly:!0,visible:lt}),Pe=gp({...ee,returning:o.returning,canOpenPlayer:p,ctx:e,gated:oe,go:xe,isCurrentGateway:g,optionsOpen:Re,
page:E,running:k}),Tt=He||!k&&Pe.playerVisible,_t={ambientStudio:!!w,draftFocus:Y,preparing:re?o.data:null,setupModel:o.setupModel,ctx:re||E==="build"?t:e,page:E,go:xe,refresh:ue,refreshing:b,backend:u,
doctor:m,gateway:h,status:x,viaProfile:A,install:V,pluginUpdate:J,hardwareOn:q,buildSelection:z,buildPending:P,buildPlayer:R,retainingBuild:He,changeBuildPending:_,selectBuild:F,games:Pe.shelf,gameList:Pe.
gameList,libraryError:Pe.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Pe.play,player:{game:Pe.game,gameError:Pe.gameError,query:Pe.player,focused:Pe.
bridge.focused,rebuilt:Pe.rebuilt,capturesOpen:Pe.capturesOpen,ask:Pe.ask,fullScreen:s(()=>{Pe.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Pe.setDismissed(Pe.currentBuild),
"later"),reload:s(()=>Pe.setEmu(me=>({id:Pe.game.id,reload:me.reload+1})),"reload"),refresh:s(()=>{ue(),Pe.setEmu(me=>({id:me.id,reload:me.reload+1}))},"refresh"),toggleCaptures:s(()=>Pe.setCapturesOpen(
me=>!me),"toggleCaptures")}},Kt=!oe&&(k||Tt),Et=he(()=>({key:ee.playerTarget,actionsReady:Ue,canUseBackend:$e}),[ee.playerTarget,Ue,$e]),te=k?null:a(sS,{backend:u,gateway:h,onRefresh:ue,refreshing:b,status:x},
"off"),Le=Kt?a(Cr.Provider,{value:Et,children:a(sh,{page:C,shell:_t},E==="build"?E+t.workspace:E)},"page"):re?Q?a(jp,{flow:o,ctx:e},o.data.session):a(sh,{page:Hm("build"),shell:_t},"draft"):oe?a(Jp,{flow:o,
ctx:e},"first-run"):te,Je=re?Q?"flush":"build":oe?"cs-fr-pad":Kt?C.pad??null:null,Xe=H&&W&&!oe?v.find(me=>!me.complete):null,wt=Kt&&C.OverPlayer?a(C.OverPlayer,{shell:_t},"over"):null,fn=Pe.showPlayerStage||
Pe.frameKey?le?a(Gn,{ctx:e,frameKey:Pe.frameKey,frameRef:Ee,game:Pe.game,gameError:Pe.gameError,onLoad:Pe.onFrameLoad,player:Pe.player,ready:Pe.bridge.frame.ready,stageRef:Pe.stageRef,visible:Pe.playerVisible,
over:wt},"player"):Pe.onEmulator?a(Er,{onBring:s(()=>jt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${lt?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":re?X:E,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${LA.hermes}")`,"--cs-cart":Ne?`url("${Ne.cart}")`:void 0},children:[a(Wd,{},"style"),!oe&&a(Fp,{update:J},"update-dialog"),a(iS,{reset:Be},"reset-run"),re?a(oh,{pages:B.filter(me=>["build","game\
s","emulator"].includes(me.id)),nav:{page:X},progress:a(bc,{flow:o,onBuild:Q?()=>ae(null):null},o.data.operation),onGo:s(me=>ae(me==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):oe?null:a(oh,{nav:{page:E,playing:!!(fn&&Pe.game&&Pe.player.data?.url)},onGo:s(me=>{Ce(!1),xe(me)},"onGo"),onRefresh:ue,progress:o.
buildReady?a(bc,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Re&&m.verified&&m.refetch(),Ce(me=>!me)},"toggle"),menu:Re?a(rS,{ctx:t,onClose:s(()=>Ce(!1),"onClose"),studio:{games:Pe.gameList,
read:je,ready:Ue,scope:ee.metadataScope,status:x.data,statusKey:y,reset:Be,deviceSetup:qe}},Qe):null},pages:B,update:J,viaProfile:A},"nav"),f("div",{className:Je?`cs-pad ${Je}`:"cs-pad",inert:lt||void 0,
children:[a(jA,{ctx:e},"background"),Xe?a(rf,{step:Xe},"repair"):null,a(Nf.Provider,{value:N.current,children:Le}),oe?null:fn,!oe&&Je&&se&&Pe.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:_t,canMovePlayer:ye},
"side"):null,!oe&&Tt?te:null,Je?null:a(Hg,{ctx:e},"foot")]},"pad")]})})}s(jP,"StudioContents");var Lce={id:$,name:"hermretro",register(e){mg(e),RA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(OA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:uh,data:{
path:Ds},render:s(()=>a(cS,{ctx:e}),"render")},{id:"nav",area:mh,order:60,data:{codicon:"game",label:"HermRetro",path:Ds}},{id:"open",area:dh,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>L.navigate(Ds),"run")}}])}};export{Lce as default};
