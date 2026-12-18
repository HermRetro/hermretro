/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 135ad2dea2b602a7a9eb33c475711453069257b11d6c8d0d16f5feacbc3badde
 * body: sha256 32aee7f336e730532089f0fcf8c8f5dd69a7b6ef57bda36a69c03363a5da8909
 */
var eA=Object.defineProperty;var s=(e,t)=>eA(e,"name",{value:t,configurable:!0});import{atom as he,Button as j,Codicon as D,CopyButton as tl,Dialog as bt,DialogContent as xt,DialogFooter as Dt,DialogHeader as mt,DialogTitle as ht,host as F,Input as nl,ListRow as km,MessageTextContent as ki,
PALETTE_AREA as Am,randomUuid as Xn,ROUTES_AREA as Sm,SandboxedFrame as Em,ScrollArea as PB,SegmentedControl as Cm,SIDEBAR_NAV_AREA as Km,Tip as Ot,ToolsetConfigPanel as Nm,useQuery as we,useQueryClient as Le,
useTheme as Rm,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as _B,memo as Lr,useCallback as _e,useContext as et,useEffect as _,useId as rl,useLayoutEffect as ce,useMemo as ue,
useRef as I,useState as R,useSyncExternalStore as Bm}from"react";import{Fragment as qe,jsx as a,jsxs as f}from"react/jsx-runtime";var $="hermretro",gs="/hermretro",Mt="demo",ko={id:Mt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Be="hermretro",Mm=`hermes plugins enable ${$}`,Pm=`/settings?tab=plugins&agent=${$}&profi\
le=${Be}`,bs=`/capabilities?tab=plugins&plugin=${$}`,Ke="HermRetro";function Fr(e="accounts",t=Be,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Fr,"providerSettings");function tA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(tA,"createEv\
ents");var Ai=tA(),xs=s((e,t)=>Ai.on(e,t),"on"),Zn=s((e,t)=>Ai.emit(e,t),"emit");function hn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(hn,"createRegistration");var ve=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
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
ugin.${$}.status`,studio_profile:`plugin.${$}.studio_profile`}),Tm=ve.asset,_m=ve.asset_info,Im=ve.asset_restore,Dm=ve.assets,Om=ve.benchmark,Gm=ve.benchmark_batch_delete,Lm=ve.benchmark_compare,Fm=ve.
benchmark_cover,zm=ve.benchmark_export,Um=ve.benchmark_keep,jm=ve.benchmark_lineup_delete,qm=ve.benchmark_lineup_save,Wm=ve.benchmark_play,$m=ve.benchmark_prompt_delete,Hm=ve.benchmark_prompt_save,Ym=ve.
benchmark_rate,Vm=ve.benchmark_run,ol=ve.benchmark_run_start,Qm=ve.benchmark_run_stop,Jm=ve.benchmark_runs,Xm=ve.benchmark_setup_save,Zm=ve.benchmark_timeline,qd=ve.benchmark_transcript,Wd=ve.build,eh=ve.
build_restore,th=ve.builds,nh=ve.capture_image,rh=ve.captures,ys=ve.device_install,$d=ve.device_software,Si=ve.doctor,On=ve.first_run,oh=ve.game_build_status,sh=ve.game_check_updates,Ao=ve.game_contributions,
Ei=ve.game_delete,ws=ve.game_go_back,ih=ve.game_image,er=ve.game_inspect,Gt=ve.game_install,Hd=ve.game_jobs,So=ve.game_share,tr=ve.game_share_setup,ah=ve.game_thumb,Ci=ve.game_update,zB=ve.game_updates,
lh=ve.games,nr=ve.install,ch=ve.page_art,Gn=ve.player,sl=ve.plugin_setting,il=ve.presentations,dh=ve.recorder,uh=ve.releases,Ki=ve.remove_tools,ph=ve.reset,Yd=ve.reset_plan,fh=ve.skins_folder,Pt=ve.status,
al=ve.studio_profile;var nA=hn(),Eo,rA=0,ll,dt=he(0),Co=he(0),vs=new Map,rr=new Map;function mh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(mh,"newDiscovery");function ks(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(ks,"activeProfile");var nn=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function ye(){let e=nn(),t=ks();
if(Eo?.connectionId!==e||Eo?.profile!==t){let n=Eo,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?vs.set(n.key,o):vs.delete(n.key)}Eo=
{connectionId:e,profile:t,key:r,id:++rA,stamp:Symbol(),discovery:mh(vs.get(r))},n&&ll?.(n)}return Eo}s(ye,"routingVisit");var gn={get:ye,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function hh(e,t){ll=t;let n=nA(e,()=>{let r=Eo;Eo=void 0,ll=void 0,vs.clear();for(let{pending:o}of rr.values())for(let i of o)i();rr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(ye)),n.add(F.state.profile?.listen?.(ye))}s(hh,"watchRouting");var ut=s(()=>ye().discovery,"currentRouting");function gh({owner:e=ye(),rescan:t=!1}={}){if(e!==ye())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=mh(null,t?0:r,n),ll?.(e),e.discovery}s(gh,"forgetRoute");var Vd=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),cl=s((e,t)=>Vd(t?.connectionId??
e.connectionId,ct(t)??e.profile),"targetRouteKey"),dl=s((e,t)=>(rr.get(e)?.deletedAt??0)>t,"deletedAfter"),rn=s((e,t,n=0)=>!dl(cl(e,t),n),"routeStillPresent");async function Ni(e,t,n={},r,o=dt.get()){
let i=cl(e,t),l=s(()=>!dl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=rr.get(i)??{deletedAt:0,pending:new Set};rr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=yt(t,Pt,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&rr.get(i)===c&&rr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Ni,"readRouteStatus");function yt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(yt,"requestRoute");function bh(e,t){let n=ye(),r=Vd(t?.connectionId??e.connectionId,ct(t)??Be),o=rr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,rr.set(r,o);let i=s(
(c,d)=>c?.route&&Vd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of vs)i(d)&&vs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(bh,"forgetDeletedStudio");var Ln=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function xh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Co.set(Co.get()+1))}s(xh,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=ut();
return e?.profile===Be?e:t||ks()===Be?{route:null,profile:null}:null}s(pt,"studioTarget");var bn=s(()=>pt()?.route?.connectionId??nn(),"studioConnection"),yh=3e4;function ct(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(ct,"routeProfile");async function oA(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(ct(o)===Be)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(oA,"profileRoutes");async function*wh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await oA(e,t),c=n?l.filter(d=>ct(d)===Be):l.filter(d=>(d?.profile??ct(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=cl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Ni(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:ct(d),stillPresent:m,revision:r})}catch{}if(n&&!dl(u,r))return}}if(!c.some(d=>dl(cl(e,d),i)))return}}s(wh,"probeRoutes");async function Qd(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Qd(e),"resume")}}s(Qd,"nextCandidate");function vh(e,t){return Qd(wh(e,t,!1))}s(vh,"findRoute");function kh(e,t){return Qd(wh(e,t,!0))}s(kh,"readStudioRoute");var ul=he(0),pl=s(()=>ul.set(ul.get()+1),"toolsChanged"),Ko=15e4;function No(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||ct(e.route)===Be))}s(No,"verifiedStudio");function Ah(e){if(!No(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Be:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===ye()&&r===dt.get()&&d===ut(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>yt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Ni(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(Ah,"returningStudio");var gl=Bt(()=>!0);function Ae(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ae,"describeRequestError");var Sh=he(
null);function Ch(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ks(),connectionId:nn()}}s(Ch,"backendTarget");async function Jd(e,t,n,r,o=null,i=null){let l=Ch(
o,i);return t===Pt?{...await Ni(e,o,n,r),profile:i,target:l}:{data:await yt(o,t,n,r),profile:i,target:l}}s(Jd,"requestBackend");function Jt(e,t={},n){let r=ye(),o=r.discovery;return Kh(r,o,()=>ut()===
o,e,t,n)}s(Jt,"callBackend");function Eh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Eh,"keepFallbackProbe");async function sA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<yh)return;t.scannedAt=Date.now(),Eh(t,vh(e,()=>ut()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Eh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(sA,"discoverFallback");async function Kh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Be)try{return await Jd(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ae(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Jd(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Pt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ae(d).notLoaded||!n()||!t.selection?.route&&(await sA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await Jd(e,r,o,i,u.route,u.profile)}catch(p){throw Ae(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Kh,"callDiscoveredBackend");async function iA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Kh(e,t,n,Pt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Be){let u=t.adoption??=
{first:kh(e,()=>ut()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Be&&(t.scan=null,t.selection={route:p.route,profile:Be}),t.selection.route===p.route))return{data:{...p.data,via_profile:Be,doctorTarget:Ch(p.route,Be)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(iA,"fetchStatus");var on=[$,"status"],Ro=[$,"doctor"],aA=hn(),fl;
function Xd(e,t){return!t?.doctorTarget||rn(e,t.doctorTarget.route,t.routeRevision)}s(Xd,"statusTargetPresent");function ml(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(ml,"statusMatchesSelection");function Nh(e){hh(e,n=>{fl?.cancelQueries(
{queryKey:on,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),aA(e,()=>{fl=void 0}).add(dt.listen(()=>{fl?.invalidateQueries({queryKey:on,predicate:s(({queryKey:n,state:r})=>!Xd(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Nh,"startBackend");function hl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(hl,"\
cancelQuery");async function lA(e,t,n,r){let o=ye();if(o.profile!==t||o.connectionId!==n)return hl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ut()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await iA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(lA,"fetchStatusForQuery");async function Bo(e,t,n){
if(!t())return hl(e),null;try{let r=await n();return t()?r:null}finally{t()||hl(e)}}s(Bo,"fetchWhileCurrent");async function cA(e,t){if(e?.route)return F.requestProfile(e.route,Si,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Bo(t,()=>e.profile===ks()&&e.connectionId===nn(),()=>F.request(Si,{},6e4))}s(cA,"fetchDoctor");function Zd(e,t=ks()){let n=e?.doctorTarget;return{queryKey:[
...Ro,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>cA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(Zd,"doctorQueryOptions");function dA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:on}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(dA,"lastStatus");function Rh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=Le();_(()=>{fl=l},[l]);let c=oe(F.state.gateway);oe(F.state.connectionId??Sh),oe(F.state.
profile??Sh),oe(dt);let d=ye(),{connectionId:u,profile:p}=d,m=oe(F.state.focusedSessionId),h=c==="open",b=s(()=>d===ye(),"isCurrentGateway"),g=[...on,m??null,p,u];o&&g.push(o.key);let y=we({queryKey:g,
queryFn:s(T=>lA(T,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(T=>e?4e3:o&&T.state?.data?.ok&&!T.state.error?Ko:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>dA(l,p,u,o),"placeholderD\
ata"),retry:!1}),x=y.data,S=!!x?.ok,w=x?.doctorTarget,A=s(()=>b()&&n&&h&&S&&!y.isError&&Xd(d,x)&&(!w||ml(d,w)&&(x.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),k=!!(w&&Xd(d,x)&&(w.route||w.connectionId===
u&&w.profile===p)),v=o&&k&&S&&!y.isError&&!x.restart_needed&&x.engine?.present&&x.engine.verified&&x.engine.identity?o.operation:null,E=Zd(y.data,p),N=l.getQueryState?.(E.queryKey),C=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),B={...we({...E,enabled:n&&r&&(!v||t||!!C)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:v},
z="checking";return h?i?z="checking":y.isError?z=Ae(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?z="error":S&&(!o||k&&ml(d,w))&&(z="ok"):z="offline",{backend:z,canOpenPlayer:A,connected:h,
doctor:B,gateway:c,isCurrentGateway:b,status:y,statusKey:g}}s(Rh,"useBackend");async function Lt(e,t={},n){let r=ut().selection?.route;return yt(r,e,t,n)}s(Lt,"callStudio");function bl(e,t){let n=ye();
return r=>n!==ye()||!t()?(hl(r),null):Lt(Gn,{id:e},3e4)}s(bl,"studioPlayerRequest");async function eu(e=Lt,{catalog:t=!1}={}){let n=await e(lh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(eu,"readGamesShelf");async function be(e,t={},n,r){let o=pt();if(!o)throw new Ln;return yt(o.route,e,t,n,r)}s(
be,"callStudioOnly");function tt(e,t){let{message:n,notLoaded:r}=Ae(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(tt,"studioEr\
ror");function We(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(We,"stored");function Me(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Me,"remember");var Ri=null;function Bh(e){return Ri=e,()=>{Ri===e&&(Ri=null)}}s(Bh,"lendGo");async function nu(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(nu,"insertText");
async function uA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await nu(t,n))return!0}return!1}s(uA,"insertWhenMount\
ed");var tu=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function pA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await nu(null,t)){tu();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await nu(c,t)){tu();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await uA(e,"new",t,o)){tu();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(pA,"\
sendPromptToChat");var jt=s(e=>!!e&&e.id!==Mt&&e.source!==!0,"chatless");function Xt(e,t,n=null,r=()=>!0){if(r()){if(t.id===Mt)return n?pA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!jt(t)){if(n&&Zn("g\
ames.chatPromptRequested",{game:t,prompt:n}),Ri){Ri("build",t.id);return}Me(e,"page","build")&&Me(e,"buildSelected",t.id),F.navigate(gs)}}}s(Xt,"openGameChat");var or=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],sr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function ir(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...or,["ultra","Ultra","Maximum reasoning"]]:or).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(ir,"effort\
Levels");var Mo=s(e=>or.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function vt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(vt,"modelName");
var As=s(e=>{let{name:t,tags:n}=vt(e);return[t,...n].join(" ")},"modelTitle"),ru=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function zr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(zr,
"providerMarks");var fA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},mA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},hA=new Map(Object.entries(mA).flatMap(([e,t])=>t.map(n=>[n,e]))),Mh=s(e=>fA[hA.get(String(e??"").toLowerCase())]??null,"providerBrand");var gA=[`${$}-session`,"page-art"];function Po(e=null){let{data:t}=we({queryKey:gA,queryFn:s(()=>e(ch,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Po,"usePageArt");function Ph(e){let t=Po()?.logos,n=Mh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Ph,"useProvider\
Logo");function sn({slug:e,letters:t,className:n,fallback:r}){let o=Ph(e),i=Rm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(sn,"ProviderMark");var To="*starred",ar=s((e,t)=>`${e}:${t}`,"starKey");function Th(e,t,n,r){return ue(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||vt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===To)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(ar(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(Th,"useModelRows");function _h({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(To,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(sn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}s(_h,"ProviderRail");function bA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=vt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(sn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}s(bA,"ModelRow");function Ih({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:b,withProvider:g}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(x=>i(x.target.value),"onChange"),onKeyDown:s(x=>{x.key==="Ente\
r"&&y&&!(u&&!c(y))&&(x.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(S=>a(bA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:m,onStar:h,row:S,starred:p.has(ar(S.provider,S.model)),withProvider:g},ar(S.provider,S.model)))]):a("p",{className:"cs-faint",children:b})})]})}s(Ih,"ModelList");
var Ss=s(e=>()=>{e(),F.navigate?.(Fr("accounts",void 0,bn()))},"connectProvider");function Bi(e){let[t,n]=R(()=>{let o=We(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Me(e,"buildModelStars",[...i])},
"toggle")]}s(Bi,"useModelStars");function Mi(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===To||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=Th(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(Mi,"useModelBrowse");function xA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===To)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(xA,"listHead");function yA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===To?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(yA,"\
listEmpty");function Pi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:b=!1,many:g=!1,full:y=!1}){let{
activeTab:x,groups:S,needle:w,openTab:A,query:k,setQuery:v}=e,E=t.find(N=>N.slug===x)??null;return[a(_h,{marks:n,onConnect:d,onTab:A,providers:t,tab:w?null:x},"rail"),a(Ih,{empty:yA(e,p,m,h),full:y,groups:S,
head:xA(e,E,b,u),many:g,marks:n,onChoose:c,onStar:s(N=>o(ar(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&x===To},"list")]}s(
Pi,"ModelBrowser");var Dh=5e3,Oh="modelCatalogs",wA=4,ou=new Map,su=null,Ti=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),xl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),iu=s((e,t)=>xl(e).find(n=>n?.slug===
t.slug),"rowOf");function au(e){su=e??null,ou.clear()}s(au,"keepCatalogs");function Gh(){let e=We(su,Oh);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Gh,"saved");var Lh=s(e=>ou.get(e)??{providers:Gh().
find(([t])=>t===e)?.[1]},"settledOn");function Fh(e,t){let n=Ti(e),r=Ti(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Fh,"keepListed");function vA(e,t){let n=Lh(e),r=xl(t).map(o=>o.total_models>Ti(o).length?Fh(iu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));ou.set(e,{providers:r}),Me(su,Oh,[...Gh().filter(([o])=>o!==e).slice(1-wA),[e,r]])}s(vA,"settle");var kA=s((e,t)=>xl(
t).length?{...t,providers:t.providers.map(n=>Fh(iu(e,n),n))}:t,"keepModels"),AA=s((e,t)=>xl(t).some(n=>Ti(iu(e,n)).some(r=>!Ti(n).includes(r))),"leavesOut");function _i(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Lh(c),since:null},m=await r(),h=p.since!==null,
b=h&&d-p.since<Dh;return h&&!b&&!AA(p.first,m)?(i?.promise===l&&o()&&vA(c,m),{answer:m,source:c,since:null}):{answer:kA(p.answer,m),latest:m,source:c,since:b?p.since:Date.now(),first:b?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?Dh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(_i,"catalogRead");var yl=new Set(["openai-codex","openai-api"]),Ur=s((e,t)=>yl.has(e)&&t?.fast===!0,"hasFastMode"),Es=s((e,t)=>({model:t.model,provider:t.provider,...e&&!Ur(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function wl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(wl,"confirmedProvider");function lu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=wl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(lu,"allowedDraft");function cu(e,t){if(!pt()||!e?.latest()||e.owner!==ye()||e.source!==bn()||e.revision!==dt.get()||e.studio!==Co.get()||!lu(e,t))throw new Error("Choose \
an available studio model.")}s(cu,"requireDraftRoute");function Ii(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Ii,"useModelReturn");var du=0,zh=he(0);function uu(e,t){let n=ue(()=>he(++du),
[e,t]);return Ii(!0,()=>n.set(++du)),ce(()=>()=>n.set(++du),[n]),n}s(uu,"useDraftCatalogVisit");function _o(e,t=!0,n=zh){let r=oe(gn),o=oe(F.state.gateway),i=oe(dt),l=oe(Co),c=pt(),d=bn(),u=Le(),p=oe(
n),m=[$,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,b=s(()=>n.get()===p&&bn()===d&&ye()===r&&dt.get()===i&&Co.get()===l,"current"),g=_i(u,m,()=>d,()=>be("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),b),y=s(A=>Bo(A,b,g.queryFn),"queryFn"),x=we({...g,select:e?g.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Ii(h&&
n===zh,()=>x.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(m)?.dataUpdateCount,w=ue(()=>{if(e)return x.data;if(x.isError||x.isPending||!x.data||!c)return null;let A=s((v,E)=>({...v,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!b())return!1;let N=u.getQueryState?.(m);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===E},"latest")}),
"proof"),k=s(async()=>{if(!b()||(await u.cancelQueries({queryKey:m,exact:!0}),!b()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let v=u.getQueryState(m);return!b()||!v?.
data?null:A(v.data.latest??v.data.answer,v.dataUpdateCount)},"afterInstall");return{...A(x.data,S),afterInstall:k}},[e,x.data,x.isError,x.isPending,c,r,i,l,d,S,n,p]);return{...x,data:w}}s(_o,"useModel\
Options");var jh="buildModel",pu=he({saves:0,unsaved:null});function vl(e){let t=We(e,jh);return t&&typeof t=="object"?t:{}}s(vl,"savedDraftModel");function kl(e,t){pu.set({saves:pu.get().saves+1,unsaved:Me(e,jh,
t)?null:t})}s(kl,"saveDraftModel");var SA=s((e,t)=>!e||!sr(e)&&ir(e).some(([n])=>n===t),"effortAllowed");function Uh({effort:e,...t},n){return e&&SA(n,e)?{...t,effort:e}:t}s(Uh,"withEffort");var Io=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Di=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),fu=s((e,t,n)=>Di(e,t)?.capabilities?.[n]??null,"modelCaps"),Oi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Al(e,t){let{unsaved:n}=oe(pu),r=_o(null,t,e.modelVisit),o=n??vl(e),i=o.provider||o.model?o:r.data,l=lu(r.data,i)?i:null,c=Io(r.data),d=fu(c,l?.provider,
l?.model),u=Uh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Oi(m,r)||kl(e,Uh(m,fu(c,m.provider,m.model)))},"update"),r]}s(Al,"useDraftPick");
function Sl(e){let[t,n,r]=Al(e,!0),o=ue(()=>Io(r.data),[r.data]),i=Di(o,t.provider)?.slug??t.provider,l=fu(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:Ur(i,l),effortOpen:Oi(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Es(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(Sl,"useNewChatModel");var qh="buildStartWith",jr=he(!1),mu=null,Wh=null;function hu(e){Wh=e}s(hu,"setStartPlanListener");function gu(e){mu=e??null;try{jr.set(mu?.storage?.get(qh,null)==="plan")}catch{}}s(gu,"restoreStartPl\
an");function bu(){let e=s(t=>{jr.set(t),Me(mu,qh,t?"plan":"build"),Wh?.(t)},"choose");return[oe(jr),e]}s(bu,"useStartPlan");async function Gi(e,t){let n=await e(oh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Gi,"readGameBuildStatus");async function lr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Lt(nh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:tt(n,"save screenshots")}}}s(lr,"saveCapture");function EA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(EA,"annotationText");async function Li(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let{path:o,failure:i}=await lr(t,typeof n.image=="string"?n.image:"");r()&&(await Xt(e,t,EA(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Li,"annotateGame");async function Fi(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await lr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Xt(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Fi,"askAboutGame");var qt=he(null),Cs=new Set,zi=new Map;function El(e,t=()=>{}){let n=[...Cs].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(El,"afterSaves");var Ft=s((e,t=()=>{})=>{if(qt.get()!==e&&!zi.has(e)){let n=s(o=>()=>{zi.delete(e),o()},
"settled"),r=El(n(()=>qt.set(e)),n(t));r&&zi.set(e,r)}},"claimLive"),xn=s(e=>{zi.get(e)?.(),zi.delete(e),qt.get()===e&&qt.set(null)},"releaseLive"),Ks=s((e,t)=>qt.get()===e?El(t):t(),"leaveLive");var CA=he(null),Kl="emulatorGame";function $h(e){let t=We(e,Kl);return typeof t=="string"&&t?t:null}s($h,"pickedGame");function Hh({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ce(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(Hh,"useMountedGame");function Ui(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Ui,"playerBackend");var Cl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function xu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=Le(),c=I(null),d=I(!1),u=I(null),p=ye(),m=ut().selection,h=Ui(p,m),b=n.data?.routeRevision??0,g=e==="ok",y=g&&t()&&rn(p,h.route,b),x=g||e==="checking",S=c.current,w=S&&rn(S.owner,S.route,S.revision),
A=w&&S.key===h.key,k=A||w&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,v=w&&(x&&S.owner===p||(m?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
E=y?{...h,owner:p,revision:b,frameKey:k?S.frameKey:JSON.stringify([h.key,b]),token:A?S.token:{}}:(x||e==="failed")&&v?S:null,N=y;ce(()=>(c.current=E,d.current=N,()=>{d.current=!1}),[E,N]);let C=oe(qt),
K=C==="page",B=I(null),z=oe(i?.mountedGame??CA),T=!N&&!!(E&&K&&B.current),M=!N&&!!(E&&o==="build"&&i&&(z||u.current===i));ce(()=>{u.current=M?i:null},[M,i]);let P=s(()=>!!(E&&p===ye()&&c.current?.token===
E.token&&rn(E.owner,E.route,E.revision)),"stillCurrent"),U=s(()=>Ui(p,ut().selection).key===E.key,"onServingBackend"),L=I(null);ce(()=>{L.current=()=>d.current&&P()&&t()&&U()});let O=E?.token,q=_e(()=>!!(O&&
p===ye()&&O===c.current?.token&&L.current?.()),[p,O]),H=s(()=>{if(!P()||!Cl(E,c.current))return!1;let Y=F.state.focusedSessionId.get()??null,Q=l.getQueryData([...on,Y,p.profile,p.connectionId,...r.slice(
5)]);return Q?.routeVisit!==p.stamp||Cl(E,Ui(p,Q.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:K,frameRef:B,buildFrame:z,retainingEmulator:T,retainingBuild:M,canUseBackend:q,actionsReady:N,
canMovePlayer:s(()=>H()&&Cl(E,Ui(p,ut().selection)),"canMovePlayer"),readMetadata:s((Y,Q)=>Bo(Y,H,()=>Q((re,ee)=>{let te=Ui(p,ut().selection),me=Cl(E,te)?te.route:E.route;return yt(me,re,ee)})),"readM\
etadata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}s(xu,"usePlayerContinuity");var cr=he({});function yu({gameId:e,...t}){cr.set({...cr.get(),[e]:t})}s(yu,"notePresented");function Yh(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=be(
il,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ae(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:cr.get(),since:n,
capture:o,startedChat:e}}s(Yh,"selectionState");async function Nl(e,t){let n=Yh(e,t);return await n.capture(),n}s(Nl,"playerSelection");function wu(){let e=he(Yh()),t=he(null),n=null,r=s(i=>Ks(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Nl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(wu,"createBuildPlayerVisit");var At=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Wt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),eT=Object.freeze(["full","screen","device"]),tT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Do=160,Sn=144,Vh=850/1440,Qh=.621177;var qr=Object.freeze(["fit",2,3,4]),Rl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),KA=s(e=>({width:Do*e,height:Sn*e}),"screenAt"),NA=s(e=>{let t=Do*e/Qh;return{width:t,height:t/Vh}},"deviceAt");function RA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(RA,"largestStep");function Jh(e,t,n){let r=e==="device"?NA:KA,o=RA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:qr.filter(l=>l==="fit"||l<=o)}}s(Jh,"playerSize");var eg="inlinePlayer",Xh={view:"screen",scale:"fit",finish:"",panel:!1},vu=he(null);function tg(e){let t={...Xh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:qr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Xh.finish,panel:t.panel===!0}}s(tg,"clean");var Zh=s(e=>vu.get()??tg(e.storage.get(eg,null)),"current");function ji(e){
let t=oe(vu)??Zh(e),n=_e(r=>{let o=tg({...Zh(e),...r});e.storage.set(eg,o),vu.set(o)},[]);return[t,n]}s(ji,"usePlayerPrefs");var Bl=new Map,qi;function BA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return qi??=new IntersectionObserver(n=>{for(let r of n)Bl.get(r.target)?.(r.isIntersecting)}),Bl.set(e,t),qi.
observe(e),()=>{Bl.delete(e),qi.unobserve(e),Bl.size||(qi.disconnect(),qi=null)}}s(BA,"observe");function Oo(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?BA(t.current,r):void 0,[e]),[t,n]}
s(Oo,"useOnScreen");var MA={get:s(()=>null,"get")};function ng(e,t){let n=oe(F.state.profile??MA),r=ut().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=we({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Lt(
ih,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(ng,"useGameImageQuery");function an(e,t){return ng(e,t).image}s(an,"useGameImage");function dr(e){let[t,n]=Oo(!!e?.imageVersion),{image:r,pending:o}=ng(
e,n);return[t,r,o]}s(dr,"useVisibleGameImage");function Go({game:e,...t}){let[n,r,o]=dr(e);return a(zt,{...t,image:r,imageRef:n,pending:o})}s(Go,"Cartridge");function zt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=I(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}s(zt,"CartridgeButton");var ku=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ns(e){return`Build ${ku(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ns,"buildPrompt");function Au({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=ut(),p=s((N,C)=>t?
Bo(N,()=>t.current(u),()=>C(t.request)):l(N,C),"read"),m=JSON.stringify(d),[h,b]=R(null);h&&e&&(h.scope!==m||h.id!==c)&&b(null);let g=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?C=>t&&C.state?.data&&
!C.state.error?Ko:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=we({...g(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,C=>eu(C,{catalog:!0})),"queryFn")}),x=we({...g(r&&!n),queryKey:d,
queryFn:s(N=>p(N,eu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&x.data?{...y,data:x.data}:y,w=Array.isArray(x.data?.games)?x.data.games:[],A=(x.data??y.data)?.demo,k={...ko,
...A&&typeof A=="object"?A:{},id:Mt},v=h?.scope===m&&h.id===c?y.data?.games.find(N=>N.id===c):null;return{games:x,demo:k,gameList:w,shelf:n?S:x,catalogPick:v,seedPlay:s(N=>b({id:N,scope:m}),"seedPlay")}}
s(Au,"useGamesShelf");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Et,"formatBytes");function rg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(rg,"ago");function Su(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Su,"useVisibleInterval");function En(e,t=1e3){let[n,r]=R(()=>Date.now());return Su(e,t,()=>r(Date.now()),{immediate:!0}),n}s(En,"useNow");function Rs(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Rs,"spanWords");function Wi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Wi,"clock");function Bs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Bs,"timeOfDay");function Ms({since:e}){let t=En(!!e);return e?Wi(t-e):""}s(Ms,"Elapsed");function Ml(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Ml,"useVisibleRefresh");var Pl={gbstudio:"GB Studio",gbdk:"GBDK"},Ps={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Eu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Pl[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${rg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(Eu,"gameMeta");function Cu(e){return`The last build of ${ku(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Cu,"fixPrompt");function Ku({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=Le();_(()=>xs("games.removed",l=>{let c={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Ku,"useRemovedGames");var Nu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",je="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var yn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ut({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(D,{name:"link-external",size:12})]})}
s(Ut,"ExternalLink");function og({command:e}){return f("div",{style:{...Nu.row,gap:4},children:[a("code",{className:"font-mono",style:Nu.code,children:e}),a(tl,{appearance:"icon",label:"Copy command",
text:e})]})}s(og,"CommandLine");async function ln(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(ln,
"revealOrCopy");function sg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ut,{ctx:e,href:yn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(sg,"Footer");function Ts({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Ts,"PageHead");function _s({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Ot,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(_s,"AsyncButton");function Cn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Cn,"Lede");function $i({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s($i,
"Small");var ig="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:ig,pathLength:100}),a("path",{className:"run",d:ig,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function Tl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Tl,"playableSha");function _l(e){return e?.web?.buildId??Tl(e)}s(_l,"playableIdentity");function Lo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=_l(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Lo,"playableUpdate");function lg(e,t){return t?.isError?Ae(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":tt(t.error,"run the player"):e?.
id===Mt&&t?.data?.error?String(t.data.error):null}s(lg,"playerFailure");function Kn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||lg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Kn,"PlayerNotice");function ag({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(ag,"Starting");
var PA=8e3;function TA(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),PA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(TA,"useFrameShown");function Nn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=TA(c??null,o),b=null;if(e){let g=n?.data;lg(e,n)?b=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):g?.error?b=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Cn,{children:g.error}),jt(e)?null:a(_s,{icon:"comme\
nt-discussion",run:s(()=>Xt(u,e,Ns(e)),"run"),variant:"default",children:"Build it in chat"})]}):g?.url?b=[h?null:a(ag,{game:e},"starting"),a(Em,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${g.url}?${p}`:g.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:b=a(ag,{game:e})}else t||(b=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[b,m]})}s(Nn,"PlayerStage");function ur({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Cn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(ur,"PlayerAway");var Ds=he(new Map),Is=null;function cg(e){return oe(Ds).get(e)??{}}s(cg,"useInstallation");function dg(e,t){ce(()=>{if(t)return Is=e,()=>{Is===e&&(Is=null)}},[e,t])}s(dg,"usePlayingRequest");function Ru(e,t){
Ds.set(new Map(Ds.get()).set(e,t))}s(Ru,"update");function Bu(e,t){return Ds.get().get(e)?.pending?!1:(Ru(e,{pending:t,held:null,saving:[]}),!0)}s(Bu,"restoreSwap");async function Mu(e,t){let n=Ds.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Is?.id===e?Is:null,o=r?[...Cs].map(l=>l()).filter(Boolean):[];if(Ru(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Hi(e,t,!1),"Could not save the game. Try again."}s(Mu,"holdForSwap");function Hi(e,t,n){let r=Ds.get().get(e);if(r?.pending===t){if(!n&&r.held===Is)for(let o of r.
saving)o.resume();Ru(e,{revision:n?t:r.revision})}}s(Hi,"finishSwap");var ug=0,Os=Bt(!0),pr=Bt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),pg=he(null),mg=he(null),hg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function _A(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||hg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>yt(i.route,Gn,c,d),"queryFn")}).catch(()=>{})}s(_A,"recoverOpen");function Pu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:hg(l)+ +(l.state.fetchStatus!=="idle")}]));mg.set({target:t,isCurrent:n,attempts:i})}s(Pu,"recoverPlayerOpens");function fg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(fg,"unavailable");function Fo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=et(Os),{revision:p,
pending:m,held:h}=cg(t),b=u&&d&&!m,g=Le(),y=oe(mg);oe(F.state.connectionId??pg),oe(F.state.profile??pg);let x=ye(),[S,w]=R(null),[A,k]=R(()=>({target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:fg(
o,null),key:++ug})),[v,E]=R(null),N=S?.key===A.key?S:null,C=fg(o,N),K=l&&b?Lo(o,N):null,B=A.visit!==x&&(!N||c===null&&A.visit.connectionId!==x.connectionId),z=A.id===t&&A.revision!==p,T=z||B||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==C||K&&K!==A.build,M=T&&!z&&r&&!!N&&v!==A.key,P=T&&!M?{target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:C,build:K,key:++ug}:A;P!==A&&k(P),_(
()=>{M&&El(()=>E(A.key))},[M,A.key,c,t,n,K]);let U=ue(()=>[$,"player",...e?[e]:[],P.id,P.reload,P.key],[e,P]),L=we({queryKey:U,queryFn:i,enabled:r&&b,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),O=m&&P!==h?{isPending:!0}:L,{url:q,buildId:H,romSha256:W,builtAt:ie}=O.data??{};return dg(P,r&&!!q),_(()=>{if(!r||!b||!y)return;let Y=g.getQueryCache().find({queryKey:U,exact:!0}),Q=y.attempts.
get(Y);Q&&(y.attempts.delete(Y),_A(g,Y,P.id,Q,y))},[r,b,y,g,U,P.id]),_(()=>{r&&q&&w({key:P.key,url:q,buildId:H,romSha256:W,builtAt:ie})},[P.key,r,q,H,W,ie]),{player:O,opened:`${P.target}:${P.id}:${P.reload}\
:${P.revision??""}`}}s(Fo,"usePlayerQuery");function gg(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(gg,"shrinkFrame");function Yi({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=I(null),p=I(new Set),m=Le();return ce(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,b=0,g,y=s(w=>w===b&&!document.hidden&&c.frame===t.current&&l(),"current"),x=s(async w=>{
if(!y(w))return;let A=await i(),k=y(w)?await gg(A):"";if(y(w)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await Lt(ah,{id:r,png:k}),m.invalidateQueries({queryKey:[$,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",Ae(v).message)}}},"capture"),S=s(()=>{let w=++b;g?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(g=e.setTimeout(()=>{x(w)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",S),S(),()=>{b+=1,g?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,m,i,l]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(Yi,"useTitleScreen");function Il(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Il,"backgroundOf");var IA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,DA=/^#[0-9a-f]{6}$/i;var Wr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Vi=s(e=>typeof e=="string"&&e.length<=4e6&&IA.test(e)?e:"","cleanImage"),bg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&DA.test(t)):null,"cleanColors");function xg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Wr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Wr(
n,600)]))}s(xg,"cleanMetadata");function OA(e,t){let n=bg(e?.colors),r=bg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Wr(e?.id,200),name:Wr(e?.name,120),role:Wr(e?.role,40),
metadata:xg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Vi(e?.image)}}s(OA,"cleanMark");var Tu=s(e=>Array.isArray(e)?e.slice(0,20).map(OA).filter(t=>t.id):[],"cleanMarks");function yg(e){
return{target:{name:Wr(e?.target?.name,120),role:Wr(e?.target?.role,40),metadata:xg(e?.target?.metadata)},note:Wr(e?.note,2e3),image:Vi(e?.image)}}s(yg,"cleanNote");var wg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},vg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},kg=s(e=>Object.hasOwn(vg,e)?vg[e]:e.length===1?e.toUpperCase():e,"cap"),GA=new Set(["shift","control","alt","meta","tab","escape"]);function _u(e){
let t=new Map;for(let[r,o]of Object.entries(wg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!GA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(wg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(kg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(_u,"bindingsFor");var Ag=_u(),Qi=Ag.buttons;function Sg(e,t=Ag){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?kg(n):null}
s(Sg,"gameKey");var FA="input, textarea, select, [contenteditable]",zA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",UA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Eg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),jA=2500;function qA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Il(e.parentElement,getComputedStyle).css,ink:t.color}}s(qA,"appColours");function WA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(WA,"themeCss");function Iu(e,t){let n=e.target;return!Sg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(FA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(zA):!e.key.startsWith("Arrow")||!n?.closest?.(UA)}s(Iu,"forwardsGameKey");function Fn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(Eg),[p,m]=R([]),h=I(new Map),b=I(0),g=I({}),y=I(),x=I(!o),S=I(!1),w=I(new Map);g.current={frameKey:i,onAnnotate:r,visible:n};let A=_e(P=>{try{t.current?.contentWindow?.postMessage(P,"*")}catch{}},
[]),k=_e((P,U={})=>A({cs:"cmd",...U,type:P}),[]),v=_e(()=>k(g.current.visible?At.RELEASE:At.HOLD),[]),E=I(""),N=_e(P=>{let U=t.current?WA(qA(t.current)):"";U&&!(P&&U===E.current)&&(E.current=U,k(At.THEME,
{css:U}))},[]),C=_e(()=>{for(let{key:P,code:U}of w.current.values())k(At.KEY,{key:P,code:U,down:!1});w.current.clear()},[]),K=_e(()=>{y.current=void 0,u(Eg),m([]),w.current.clear(),S.current=!1;for(let P of h.
current.values())P();h.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let P=s(U=>{x.current=!!(o.current&&U.target&&o.current.contains(U.target)),x.current||C()},"arm");return window.addEventListener(
"pointerdown",P,!0),window.addEventListener("focusin",P,!0),()=>{window.removeEventListener("pointerdown",P,!0),window.removeEventListener("focusin",P,!0)}},[]);let B=_e((P,U,L=jA)=>new Promise(O=>{let q=++b.
current;h.current.set(q,(H=U)=>O(H)),k(P,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),O(U))},L)}),[]);_(()=>{let P=s((O,q)=>{let H=h.current.get(O);H&&(h.current.delete(O),H(q))},"\
answer"),U={[Wt.LISTENING]:O=>{K(),S.current=O.saves===!0,v(),N(!1)},[Wt.FOCUS]:O=>c(!!O.value),[Wt.SNAP]:O=>P(O.id,Vi(O.url)),[Wt.STATE]:O=>{N(!1),y.current=_u(O.controls),u({key:g.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!O.paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[Wt.MARKS]:O=>m(Tu(O.marks)),[Wt.TAKEN]:O=>P(O.id,{image:Vi(O.image),marks:Tu(O.marks)}),
[Wt.FLUSHED]:O=>P(O.id,O.kept===!0),[Wt.NOTE]:O=>{g.current.onAnnotate?.(yg(O))},[Wt.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},L=s(O=>{let q=t.current,
H=O.data;q&&O.source===q.contentWindow&&H&&typeof H=="object"&&U[H.cs]?.(H)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),_(()=>{if(!n)return;
let P=s(U=>{let L=U.type==="keydown",O=U.code||U.key,q=w.current.get(O);if(!L&&q){w.current.delete(O),k(At.KEY,{...q,down:!1});return}!t.current||!x.current||!Iu(U,y.current)||(U.preventDefault(),U.repeat||
(L&&w.current.set(O,{key:U.key,code:U.code}),k(At.KEY,{key:U.key,code:U.code,down:L})))},"forward");return window.addEventListener("keydown",P),window.addEventListener("keyup",P),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",P),window.removeEventListener("blur",C),C()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let P=new MutationObserver(()=>N(!0));return P.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>P.disconnect()},[n,i]),
_(v,[n,i]),_(()=>{let P=s(()=>S.current?{kept:B(At.FLUSH,!1),resume:s(()=>k(At.RESUME),"resume")}:null,"save");return Cs.add(P),()=>Cs.delete(P)},[]);let z=_e(P=>k(At.PRESS,{action:P}),[]),T=_e(()=>B(
At.SNAP,""),[]),M=_e(()=>B(At.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:z},marks:p,snap:T,send:k,press:z,takeMarks:M}}s(Fn,"usePlayerBridge");function Du({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:b,pageLive:g,playerTarget:y,
readMetadata:x,returning:S,retainingBuild:w,retainingEmulator:A,running:k}){let v=b==="emulator",[E,N]=R(()=>({id:$h(o),reload:0})),[C,K]=R(!1),[B,z]=R(null),[T,M]=R(!1),P=!!(E.id&&E.id!==Mt),U=e&&P,L=we(
{queryKey:[$,"gameBuildStatus",c,E.id,m],queryFn:s(De=>x(De,rt=>Gi(rt,E.id)),"queryFn"),enabled:U,refetchInterval:U&&v&&g?5e3:!1,refetchOnWindowFocus:v&&g,retry:!1}),O=L.data?.game,{games:q,shelf:H,demo:W,
gameList:ie,catalogPick:Y,seedPlay:Q}=Au({enabled:e,returning:S,showingGames:b==="games",usingShelf:b==="games"||b==="discover"||b==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:E.
id});Ku({emulator:A?E.id:null,inline:w?t:null,refetchBuild:L.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let re=H.isError?tt(H.error,"list your games"):null,ee=ie.find(De=>De.id===E.id),te=L.data?.
code==="NO_GAME"&&!L.isFetching&&!L.isError,me=P&&(k||A)&&te,de=me||E.id===Mt||!E.id?W:O?{...Y??ee,...O}:Y??ee??null,G=Hh({frameRef:g?i:null,target:y,profile:c,selection:E,game:de}),Z=G?null:L.isError?
tt(L.error,"read the game build"):re;_(()=>{me&&(N(De=>({id:null,reload:De.reload})),Me(o,Kl,null))},[me,E.id]),_(()=>{v&&G&&K(!0)},[v,G?.id]),_(()=>{v&&k&&p===null&&Ft("page")},[v,k,p]),_(()=>()=>xn(
"page"),[]);let{player:V,opened:ke}=Fo({id:G?.id??null,reload:E.reload,game:O,queryFn:bl(G?.id,()=>!!de&&n()),enabled:(k||A)&&C&&!!G&&g,canRequest:e&&!!de,target:y}),ge=I(null),$e=Lo(L.isError?null:O,
V.data),pe=!!(g&&$e&&B!==$e),Se=k&&!l&&(C||v),ae=(Se||A)&&g&&G&&V.data?.url&&!V.isError&&!V.data.error?`${ke}:${V.data.url}`:null,le=!!(Se||ae)&&g&&v,Ce=Fn({ctx:o,frameKey:ae,frameRef:i,onAnnotate:s(De=>Li(
o,G,De,r),"onAnnotate"),visible:le&&!h}),Je=s(()=>Fi(o,G,Ce.snap,r),"ask"),Xe=L.isError?null:O,Ye=an(Xe,e&&v&&g),ne=e&&v&&g&&Xe?.id===G?.id&&Ye&&!Ye.thumb?Xe?.id:null,xe=le&&Ce.frame.ready&&!Ce.frame.
paused,Fe=Yi({ctx:o,frameKey:ae,frameRef:i,gameId:ne,playing:xe,snap:Ce.snap,canUseBackend:r});return{ask:Je,bridge:Ce,capturesOpen:T,currentBuild:$e,frameKey:ae,game:G,gameError:Z,gameList:ie,games:q,
libraryError:re,onEmulator:v,onFrameLoad:Fe,play:s(De=>{Ks("page",()=>{Q(De),N(rt=>({id:De,reload:rt.reload+1})),Me(o,Kl,De)}),d("emulator")},"play"),player:V,playerVisible:le,rebuilt:pe,selected:de,setCapturesOpen:M,
setDismissed:z,setEmu:N,shelf:H,showPlayerStage:Se,stageRef:ge}}s(Du,"useStudioEmulator");var Cg="96px",Kg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${je};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${J};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${je};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${je};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
-ui-yellow)}`,Ng=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Rg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${Cg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Cg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,Bg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Gs=[],Ou=new Set,Mg=s(()=>{for(let e of Ou)e()},"changed");function Gu(){return Gs.length?Gs[Gs.length-1].id:null}s(Gu,"wantedBackground");function Pg(e){return Ou.add(e),()=>Ou.delete(e)}s(Pg,"on\
BackgroundChange");function $r({id:e}){return ce(()=>{let t={id:e};return Gs.push(t),Mg(),()=>{Gs.splice(Gs.indexOf(t),1),Mg()}},[e]),null}s($r,"Background");function $A(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s($A,"noProviderReady");function Tg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!$A(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Be} profile yet.`}),` ${Ke} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Be}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(Fr("accounts",void 0,bn())),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(Tg,"ProviderNoti\
ce");function _g(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Be,t.installation,t.session])}s(_g,"studioWorkspace");function Hr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Hr,"workspaceKey");function Ig(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=We(e,t);if(n==null)continue;let r=Hr(e,t);Me(e,r,n)&&Me(e,
t,null)}}s(Ig,"restoreWorkspace");var Ji=new Map;function Dg(e){Ji.clear(),gu(e),hu(t=>{for(let n of Ji.values())n.value.get().idea||n.edit({plan:t})})}s(Dg,"registerDrafts");function Og(e){let t=Hr(e,"buildNewGame");if(!Ji.has(t)){let n=We(
e,t),r=he({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:jr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Me(e,t,c.idea||c.plan!==jr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:jr.get()})},"clear");Ji.set(t,{value:r,starting:he(!1),edit:o,clear:i})}return Ji.get(t)}s(Og,"newGameDraft");var HA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Dl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Og(e),m=oe(c),h=m.idea,b=m.plan?"plan":"build",g=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),x=oe(d),S=I(null);ce(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),ce(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:v,end:E,direction:N}=t.current;t.current=null,k.focus(),k.setSelectionRange(
v,E,N)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let w=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:b==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let v=b===
"build"?"plan":"build";y(v),k.currentTarget.parentElement?.querySelector(`[data-mode="${v}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:s(k=>g(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":b==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||x||l||!h.trim(),onClick:s(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":b==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a(Tg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:HA.map(k=>f("button",{"aria-checked":b===k.id,className:b===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:b===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Dl,"BuildNewGame");function YA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(YA,"createSlots");var Lu=YA();
function Yr({name:e,props:t={},slots:n=Lu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Yr,"Slot");var cn=Bt(null),Wu=Bt(!1),fr=new Map,zn=new Map,Gl=new Set,Vr=new Set,Uu=he(0),Gg=200,Fu=32*1024*1024,VA=15e3,Xi={state:"loading"},Lg={state:"none"},Ol=0,zu=0,ju=!1,Fg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),qu=s(e=>fr.get(e)??zn.get(e),"findAsset"),zg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>VA,"expired");function $u(e){let t=zn.get(e);t&&(Ol-=t.bytes,zn.delete(e),Gl.delete(e))}s($u,"dropCac\
hedAsset");function QA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=zn.size<Gg&&Ol+r<=Fu;if(!(r>Fu||!e.listeners.size&&!o))for(e.bytes=r,zn.set(e.
key,e),e.listeners.size||Gl.add(e.key),Ol+=r;zn.size>Gg||Ol>Fu;)$u(Gl.values().next().value??zn.keys().next().value)}s(QA,"keepCachedAsset");async function JA(e){let{path:t,version:n,root:r}=e,o=Lg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await be(Tm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(fr.get(e.key)===e&&!(!e.listeners.size&&(fr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),QA(e);for(let i of e.listeners)i(o)}}s(JA,"loadAsset");
function XA(){for(ju=!1;zu<4&&Vr.size;){let e=Vr.values().next().value;if(Vr.delete(e),!e.listeners.size){fr.delete(e.key);continue}zu+=1,JA(e).finally(()=>{zu-=1,Ug()})}}s(XA,"pumpAssets");function Ug(){
!ju&&Vr.size&&(ju=!0,queueMicrotask(XA))}s(Ug,"scheduleAssetPump");function Hu(e,t,n,r){let o=Fg(e,t,n),i=qu(o),l=zg(i);if(i?l?($u(o),i.result=Xi,i.failedAt=0,Vr.add(i)):zn.delete(o)&&(zn.set(o,i),Gl.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:Xi,failedAt:0},Vr.add(i)),fr.set(o,i),i.listeners.add(r),Ug(),l)for(let c of i.listeners)c(i.result);else i.result!==Xi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||fr.get(o)!==i||(Vr.delete(i)||i.result!==Xi)&&fr.delete(o)})}}s(Hu,"subscribeAsset");function Ll(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of zn)n(o)&&$u(r);for(let[r,o]of fr)n(o)&&(fr.delete(r),Vr.delete(o));Uu.set(Uu.get()+1)}s(Ll,"forgetAsset");
function Yu(){return oe(Uu)}s(Yu,"usePutBack");function $t(e,t){let n=Yu(),r=et(cn),o=et(Wu),i=e?Fg(e,t,r):null,l=i&&!o?zg(qu(i)):!1,c=_e(d=>e&&!o?Hu(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Bm(c,()=>i?qu(
i)?.result??Xi:Lg)}s($t,"useAsset");function Qr(e,t){let n=et(cn),r=$t(e,t),{state:o,asset:i}=r,l=I(null);ce(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Qr,"useAssetPreview");var jg={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Vu({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=jg[n]??jg.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Vu,"UpdateChip");function Fl(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Fl,"parts");function Rn(e,t){let[n,r]=[Fl(e),Fl(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(Rn,"isNewer");function Qu(e,t,n){return Fl(n)?(Array.isArray(e)?e:[]).filter(r=>Rn(r.version,t)&&!Rn(r.version,n)):[]}s(Qu,"releasesBetween");function zo(e){
return Fl(e)?.join(".")??null}s(zo,"stable");async function Ju(e){let n=(await yt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await yt(e.route,Pt,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(Ju,"readPlugin");function Xu(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=zo(n?e.catalog_version:r);return o&&t&&!Rn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(Xu,"offerFor");function Ls(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(Ls,"sameOffer");async function qg(e,t,n,r){let o=await Ju(e);if(!o)throw new Error("Hermes could not confirm the instal\
led plugin.");let i=Xu(o,t);if(r){if(r.confirmed||Rn(o.version,r.from??t)||o.installed_sha&&o.installed_sha===r.offer?.revision)return{reload:!0,restart:r.restart};if(!r.offer&&!r.from)return{changed:o};
if(!Ls(r.offer,i))throw new Error("Check the installation in Hermes Market before continuing.")}return n&&!Ls(n,i)?{changed:o}:{offer:i}}s(qg,"checkOffer");var zl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Un="update",Kt="updatePending",ZA=3e5;function Bn(e,t,n,r){return yt(e.route,t,n,r)}s(
Bn,"requestOn");async function Zu(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")
return null;let i=(await F.profileRoutes().catch(()=>[])??[]).find(l=>ct(l)===n&&(l.connectionId??"local")===r);return i&&t===ye()?{route:i,profile:n}:null}s(Zu,"installTarget");async function Ul(e=!1){
let t=ye(),n=pt();if(n)return{route:n.route,profile:Be,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function"){if(e)throw new Error("this Hermes cannot reach the hermretro\
 profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>ct(i)===Be&&(i.connectionId??"local")===(t.connectionId??"local"));if(o)return{route:o,profile:Be,owner:t};if(e)throw new Error(
"the hermretro profile is not reachable right now");return null}s(Ul,"studioReloadTarget");var eS=new Set(["starting","working","waiting","streaming"]);async function jn(e){if(!e)return[];let t=await Bn(
e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>eS.has(n?.status)).map(n=>String(n.title||n.preview||
"a chat").trim())}s(jn,"busyChats");function Uo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Gam\
es are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}s(Uo,"busySentence");async function Zi(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;
if(typeof e!="function")return!1;try{return await e(),!0}catch{return!1}}s(Zi,"refreshDesktopHalf");async function tS(e){if(e.owner&&e.owner!==ye())return!1;let t=e.route;if(!t?.connectionId){let o=e.
owner;if(!o||typeof F.profileRoutes!="function")return!1;let i=ct(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&ct(c)===i),!t||o!==ye())return!1}
let n=s(o=>F.requestProfile(t,"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.
ok)throw new Error("hermretro could not be switched back on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}s(tS,"reloadStudio");async function Wg({install:e,studio:t,busy:n,
confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Be&&e.profile!==Be){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await Bn(e,al,{},24e4)}catch(p){
u={ok:!1,error:String(p?.message??p)}}if(!u?.ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=
1,d>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}o(null);let c=await r();
if(c)return{ok:!1,error:c};try{return{ok:!0,reloaded:await tS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(Wg,"loadIntoStudio");async function ea({install:e,studio:t,options:n={},version:r,
expected:o,owner:i,pending:l,busy:c=s(async()=>[],"busy"),confirmInstallIdle:d,onStep:u=s(()=>{},"onStep"),onWaiting:p=s(()=>{},"onWaiting"),mark:m=s(()=>{},"mark"),refused:h=s(()=>{},"refused"),remember:b=s(
()=>{},"remember"),waitMs:g=2e3,checkTries:y=5}){let x;try{x=await qg(e,r,o,l)}catch(v){return{kind:l?"partial":"failed",error:String(v.message??v)}}if(x.changed)return l&&h(),{kind:"changed",row:x.changed,
error:"Check for updates again on the hermretro page."};if(!x.reload&&!x.offer)return{kind:"current"};let S;try{S=await c()}catch(v){return{kind:"failed",error:`Could not check whether a game is being\
 built (${String(v?.message??v)})`}}if(S.length)return{kind:"busy",chats:S};let w=await d();if(w)return{kind:"failed",error:w};if(i&&i!==ye())return{kind:"failed",error:"The active Hermes profile chan\
ged."};u(0);let A;if(x.reload)A={ok:!0,restart_required:x.restart};else{m({offer:x.offer,from:r});let v=s(E=>(l||h(),E),"refuse");try{A=await Bn(e,"plugins.manage",{action:"update",name:$,...n},ZA)}catch(E){
let N=String(E?.message??E??"The update did not finish.");return typeof E?.code=="number"?v({kind:"failed",error:N}):{kind:"partial",error:`Hermes's answer was lost (${N}), so the update may not have \
finished`}}if(A?.scan_blocked){let E=Array.isArray(A.scan_findings)?A.scan_findings:[];return v(A.scan_verdict==="caution"&&!n.force?{kind:"review",findings:E,lines:[],retry:{...n,force:!0}}:{kind:"bl\
ocked",error:`Hermes's security check stopped this version (${A.scan_verdict??"blocked"}).`})}if(A?.consent_required)return v(n.accept_capabilities?{kind:"failed",error:A.error??"Hermes did not apply \
the update."}:{kind:"review",findings:[],lines:Array.isArray(A.delta_lines)?A.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!A?.ok)return v({kind:"failed",error:A?.error??"The update did not\
 finish."});if(A.unchanged&&l)return{kind:"partial",error:"Hermes could not confirm the earlier installation."};if(A.unchanged)return v({kind:"current"});m({offer:x.offer,from:r,confirmed:!0,restart:!!A.
restart_required})}let k=!!A.restart_required;if(u(1),t&&t.profile!==e.profile){let v=await Wg({install:e,studio:t,busy:c,confirmInstallIdle:d,onWaiting:p,waitMs:g,checkTries:y});if(!v.ok)return{kind:"\
partial",error:v.error};k=!v.reloaded||k}return u(2),b({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await Zi()}}s(ea,"runUpdate");async function ta({install:e,studio:t,
busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check wheth\
er a game is being built (${String(p?.message??p)})`}}if(d.length)return{kind:"busy",chats:d};let u=await Wg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.
ok?u.reloaded?(o(),{kind:"reloaded",pageRefreshed:await Zi()}):{kind:"restart"}:{kind:"failed",error:u.error}}s(ta,"runReload");var ep=he(!1);function Tt(){return!!ep.get()}s(Tt,"isUpdating");function na(){return!!oe(ep)}s(na,"useUpdating");function mr(e){ep.set(!!e)}s(mr,"setUpdating");var dn="hermretro is updating. You can s\
tart again in a moment.";var nS=[["new","New"],["fixed","Fixed"]];function rS({release:e,dated:t}){let n=nS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(rS,
"Release");function tp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(rS,{dated:t.length>1,release:n},n.version))}):null}s(
tp,"ReleaseNotes");function oS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(oS,"ridge");var sS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:oS(t)}));function $g(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),sS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s($g,"Sunset");function np({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(tp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(D,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(D,{name:"chevron-down",size:16})]}),a(tp,{releases:t})]})]})}s(np,"Highlights");function Jr({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a($g,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(D,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(D,{name:"close",size:16})}):null]})}s(Jr,"UpdateHead");var Xr=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),jo=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function rp({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(D,
{name:"clock",size:13}),e]}):null}s(rp,"WaitLine");function Hg({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(Hg,"UpdateButton");function iS({step:e,waiting:t}){let n=t?.length?zl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):zl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(D,{name:"check",size:13}):o===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(iS,"Steps");function aS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(aS,"Findings");var ra=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function lS(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Jr,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/zl.length*100}%`}})},"bar"),a(iS,{step:e.step,waiting:e.waiting},"s"),a(Xr,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Jr,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[ra(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(aS,{review:e.review},"f"):null]},"b"),a(Xr,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(jo,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Jr,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ra(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Xr,{children:[r,a(jo,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Jr,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?ra(e.error||"Hermes could not confirm the installation."):ra(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(rp,{text:e.blocked},"w"),a(Xr,{children:[r,a(jo,{},"fill"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"s\
m",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[a(Jr,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ra(`The new version is install\
ed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),a(Xr,{children:[a(jo,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"\
done":return[a(Jr,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(np,{releases:e.installedNotes},"n"),
a(Xr,{children:[f("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),"Ready to use"]},"ok"),a(jo,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:
return[a(Jr,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(np,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:[
"What's new",a(D,{name:"link-external",size:12})]},"new"),a(rp,{text:e.blocked},"w"),a(Xr,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"lat\
er"),a(jo,{},"fill"),a(Hg,{update:e},"go")]},"f")]}}s(lS,"content");var cS='summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function op({update:e}){let{
open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="updating",l=s(()=>r(!1),"close"),c=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(
()=>[...c.current?.querySelectorAll(cS)??[]],"inside");(p()[0]??c.current)?.focus();let m=s(h=>{if(h.key!=="Tab")return;let b=p();if(!b.length){h.preventDefault();return}let g=b.indexOf(document.activeElement),
y=h.shiftKey?g<=0?b.length-1:g-1:g===-1||g===b.length-1?0:g+1;h.preventDefault(),b[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.
focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.
removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro u\
pdate","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:lS(e,i?l:null)})}):null}s(op,"UpdateDialog");var sp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var dS=15*6e4;function jl(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(jl,"belongs");function Yg({ctx:e,scope:t,studioOwnsInstall:n,version:r,stale:o,settled:i,resolving:l,
state:c,setState:d,offer:u,latest:p}){let m=JSON.stringify([t.connectionId,t.profile]),h=I(null),[b,g]=R(null),[y,x]=R(null),S=y?.key===m?y:We(e,"updateLater"+m)??We(e,"updateLater"),w=!!(u&&(S?.target===
u.revision||p&&S?.version===p)),A=JSON.stringify([m,u?.source,u?.revision]),k=c.phase==="idle"&&!c.queued,v=h.current?.key===m,E=!t.profile&&h.current?.connectionId===t.connectionId&&c.phase==="partia\
l",N=k?!!(u&&(b===A||!l&&!w)):b===m;_(()=>{if(!i)return;let K=We(e,"updateVersion"+m),B=h.current?.key!==m;if(h.current={key:m,connectionId:t.connectionId},!o&&zo(r)&&(!zo(K)||Rn(r,K))&&Me(e,"updateVe\
rsion"+m,r),B){let z=We(e,Un),T=We(e,Kt);if(z&&jl(z,t)&&(Me(e,Un,null),Date.now()-Number(z.at??0)<dS)){let M=z.restart&&!(n&&!o&&Rn(r,z.from));d({phase:M?"restart":"done",step:0,announce:M,restartFor:"\
hermes",from:z.from,external:z.external}),g(M?null:m);return}if(T&&jl(T,t)){d({phase:"partial",step:0,error:T.error??null}),g(null);return}d({phase:"idle",step:0}),g(null)}!o&&(B||k)&&Rn(r,K)&&(d({phase:"\
done",step:0,from:K,external:!0}),g(m))},[m,r,o,i,n]);let C=s(()=>{if(u){let K={key:m,version:p,target:u.revision};x(K),Me(e,"updateLater"+m,K)}g(null)},"later");return{open:(v||E)&&N,initializedHere:v,
later:C,show:s(()=>g(m),"show"),hide:s(()=>g(null),"hide"),setOpen(K){K?g(k?A:m):k?C():(g(null),c.phase==="done"&&d({phase:"idle",step:0}))}}}s(Yg,"useNotices");var ql=30*6e4,uS=5e3,pS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function fS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
fS,"queuedSentence");var ip={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function ap({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=Le(),c=t.data?.
plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,u=t.data?.plugin?.version??null,p=ye(),m={connectionId:p.connectionId??"local",profile:d},h=[$,"plugin-update",d,m.connectionId],b=we({queryKey:h,
queryFn:s(async()=>{let V=await Zu(c,p);return V?{target:V,row:await Ju(V)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:ql,staleTime:ql/2,refetchOnWindowFocus:!1,retry:!1}),[g,y]=R(
{phase:"idle",step:0}),x=!!t.data?.restart_needed,S=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,w=b.data?.target??null,A=b.data?.row??null,k=n&&d&&w&&!x&&!b.isError?Xu(A,u):null,v=!!(k&&!k.
latest),E=we({queryKey:[$,"releases",v],queryFn:s(async()=>(await Jt(uh,{tags:v},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!k||g.phase==="done"),refetchInterval:ql,staleTime:ql/2,refetchOnWindowFocus:!1,
retry:!1}),N=E.data?.ok?E.data.releases:[],C=k?.latest??(v?zo(N.find(V=>V.sha===k.revision)?.version):null),K=!!k&&(!C||Rn(C,u)),B=Qu(N,u,C),{open:z,setOpen:T,later:M,show:P,hide:U,initializedHere:L}=Yg(
{ctx:e,scope:m,version:u,stale:x,state:g,setState:y,settled:S,studioOwnsInstall:d===Be&&t.data?.profile?.is_studio,resolving:v&&E.isFetching&&!E.data,offer:K?k:null,latest:C}),O=I(!1),q=I({tried:!1,after:-1}),
H=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);_(()=>{g.announce&&F.notify({kind:"warning",message:`hermretro was updated. ${ip.hermes} to finish loading it.`})},[g.announce]);let W=S&&
L&&x,ie=K&&g.phase==="idle"&&(z||!!g.queued)||g.phase==="partial"||W,Y=we({queryKey:[$,"update-busy",m.connectionId],queryFn:s(async()=>jn(await Ul(H)),"queryFn"),enabled:n&&ie,refetchInterval:uS,retry:!1}),
Q=g.raced&&(Y.dataUpdatedAt??0)>g.racedAt,re=!Q&&g.raced||(Array.isArray(Y.data)?Y.data:[]);_(()=>{Q&&y(V=>({...V,raced:void 0,racedAt:void 0}))},[Q]);let ee=s(V=>r?pS(V):o||(re.length?Uo(re,V):null),
"blockedFor"),te=ee("update"),me=s(async(V={options:{},offer:k,owner:p,profile:d})=>{if(O.current||!w)return;let ke=We(e,Kt),ge=!!ke,{options:$e}=V;if(V.owner!==ye()||V.profile!==d||!ge&&!Ls(V.offer,k)){
y({phase:"idle",step:0}),U();return}if(P(),!jl(ke,m)){y({phase:"failed",step:0,error:"Another Hermes installation has an unfinished update."});return}if(te){o||y(ae=>({...ae,queued:V}));return}O.current=
!0,mr(!0),y({phase:"updating",step:0});let pe;try{let ae=null;try{ae=await Ul(H)}catch(le){pe={kind:"failed",error:`Could not reach the hermretro profile (${String(le?.message??le)})`}}pe??=await ea({
install:w,studio:ae,options:$e,expected:V.offer,owner:p,pending:ke,version:u,busy:s(()=>jn(ae),"busy"),confirmInstallIdle:i,onStep:s(le=>y(Ce=>({...Ce,step:le})),"onStep"),onWaiting:s(le=>y(Ce=>({...Ce,
waiting:le})),"onWaiting"),mark:s(le=>Me(e,Kt,{...m,...le,at:Date.now()}),"mark"),refused:s(()=>Me(e,Kt,null),"refused"),remember:s(le=>{Me(e,Kt,null),Me(e,Un,{...le,...m,from:ke?.from??u})},"remember")})}finally{
O.current=!1,mr(!1)}if(pe.kind==="changed"){l.setQueryData(h,{target:w,row:pe.row}),y({phase:"idle",step:0}),U();return}l.invalidateQueries({queryKey:[$]}),pe.kind==="partial"||We(e,Kt)&&["failed","bl\
ocked"].includes(pe.kind)?(Me(e,Kt,{...We(e,Kt),at:Date.now(),error:pe.error??null}),y({phase:"partial",step:0,error:pe.error??null})):pe.kind==="updated"?y({phase:pe.restart||!pe.pageRefreshed?"resta\
rt":"done",step:2,restartFor:pe.restart?"hermes":"app",from:u}):pe.kind==="current"?(y({phase:"idle",step:0}),M(),F.notify({kind:"success",message:"hermretro is already up to date."})):pe.kind==="busy"?
y(ae=>({phase:ge?"partial":"idle",step:0,error:ge?ae.error??null:null,queued:ge?!1:V,raced:pe.chats,racedAt:Y.dataUpdatedAt??0})):pe.kind==="review"?y({phase:"review",step:0,review:pe,attempt:V}):y({phase:"\
failed",step:0,error:pe.error,attempt:V})},"start"),de=s(async()=>{if(O.current)return;O.current=!0,mr(!0),y({phase:"updating",step:1});let V;try{let ke=null;try{let $e=ye();ke=await Ul(H)??{...$e.discovery.
selection,owner:$e}}catch($e){V={kind:"failed",error:`Could not reach the hermretro profile (${String($e?.message??$e)})`}}let ge=await Zu(c,p);!V&&!ge&&d&&d!==Be&&(V={kind:"failed",error:`Could not r\
each the ${d} profile, where hermretro is installed`}),V??=await ta({install:ge,studio:ke,busy:s(()=>jn(ke),"busy"),confirmInstallIdle:i,loadedNow:s(()=>Me(e,Un,{...m,result:"updated",external:!0,restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{O.current=!1,mr(!1)}(V.kind!=="reloaded"||!V.pageRefreshed)&&Me(e,Un,null),V.kind==="busy"?(q.current={tried:!1,after:Date.now()},y({phase:"idle",step:0})):
V.kind==="failed"?y({phase:"partial",step:0,error:V.error,reloadOnly:!0}):y({phase:V.kind==="reloaded"&&V.pageRefreshed?"done":"restart",step:2,restartFor:V.kind==="restart"?"hermes":"app",from:u}),l.
invalidateQueries({queryKey:[$]})},"reload"),G=W&&["idle","failed"].includes(g.phase)&&Array.isArray(Y.data)&&(Y.dataUpdatedAt??0)>q.current.after&&!ee("reload");_(()=>{S&&L&&!x&&(q.current={tried:!1,
after:-1})},[S,L,x]),_(()=>{G&&!q.current.tried&&!O.current&&(q.current={...q.current,tried:!0},de())},[G]),_(()=>{let V=g.queued||g.attempt;V&&(!Ls(V.offer,k)||V.owner!==p||V.profile!==d)?(y({phase:"\
idle",step:0}),U()):g.queued&&g.phase==="idle"&&!te&&!O.current&&me(g.queued)},[g.queued,g.attempt,g.phase,p,d,te,k?.revision,k?.source,k?.latest]);let Z=g.phase;return{visible:Z!=="idle"||L&&K,ready:K,
external:g.external,from:g.from,checked:!!A,linked:!!c?.linked,phase:Z,step:g.step,blocked:g.queued&&te&&!o?fS(re,r):te,queued:!!g.queued,queueable:!o,waiting:g.waiting??null,error:g.error??null,uncertain:Z===
"partial"&&!g.reloadOnly&&!We(e,Kt)?.confirmed,review:g.review??null,version:u,latest:C,notes:B,installedNotes:g.from?Qu(N,g.from,u):N.filter(V=>V.version===u),restartAdvice:ip[g.restartFor]??ip.hermes,
open:z,setOpen:T,start:s(()=>{me()},"start"),canFinish:S&&L&&(g.reloadOnly||!!w),finish:s(()=>{g.reloadOnly?de():me()},"finish"),agree:s(()=>{me({...g.attempt,options:g.review.retry})},"agree"),cancel:s(
()=>{y({phase:"idle",step:0}),!g.attempt||Ls(g.attempt.offer,k)?M():U()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(yn.releases)},"whatsNew"),openPlugins:s(()=>F.navigate(bs),"openPlugins")}}s(ap,
"usePluginUpdate");function lp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(lp,"containTab");function qo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),lp(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(qo,"Opt\
ionsDialog");var Zr="Restart Hermes to load the updated plugin.";function mS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(mS,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===ye()&&rn(e,t,n)}s(nt,"bindingCurrent");function hr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(hr,"repairable");async function Vg(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await yt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(Vg,"readAt");async function at(e,t,n,r){return mS(await Vg(
e,t,n,r))}s(at,"requestAt");async function Fs(e){return!!(await at(e,Pt,{sync:!1,restart_only:!0})).restart_needed}s(Fs,"restartNeeded");function hS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ut();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!No(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return at(l,On,{},5e3).then(c=>!nt(
l)||i!==ut()||i.selection?.route!==o||r!==dt.get()||!No({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(hS,"returningProbe");function Qg(e,t,n){let{owner:r,route:o}=e,i=ct(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(Qg,"legacy");
async function oa(e,t){let n=await gS(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await at(n,Pt,{sync:!1}),o=typeof F.profileRoutes=="function"?await F.profileRoutes():[];return Qg(
n,o??[],r)}s(oa,"readFirstRun");async function gS(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},o=hS(r,t),i;try{if(i=await at(r,On),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ae(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&nt(u)&&ut().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes=="function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(ct(p)===Be)-+(ct(u)===Be)),d=!1;for(let u of c){if(i&&ct(u)!==Be)continue;let p={owner:e,revision:n,route:u},m;try{m=await at(p,On)}catch(h){if(Ae(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&ct(u)===Be};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>ct(p)===Be),null,...c.filter(p=>ct(p)!==Be)]){let p={owner:e,revision:n,route:u};try{let m=await at(p,Pt,{sync:!1});if(m.plugin?.id==="hermretro")return Qg(p,c,m)}catch(m){if(!Ae(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(gS,"readBinding");async function Jg(e,t=!1){let n=await oa(ye());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await Vg(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(Jg,"studi\
oModels");function sa(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(sa,"deviceSoftware");function bS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Et(n.bytes)]}),n&&a(Ut,{ctx:e,href:yn.terms,children:"ModRetro’s terms"}),!t&&a(Ut,{ctx:e,href:yn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:b=>d(b.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(qo,{title:u,
onCancel:i,actions:m,children:h}):a(bt,{open:!0,onOpenChange:b=>{b||i()},children:f(xt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(Dt,{children:m.map(({label:b,run:g,disabled:y},x)=>a(j,{size:"\
sm",variant:x?"default":"outline",disabled:y,onClick:g,children:b},x))})]})})}s(bS,"SetupDialog");function eo(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=Le(),c=I(null),
[d,u]=R(null),[p,m]=R(!1),h=oe(gn);_(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let b=s(v=>{c.current===v&&(c.current=null,u(null),m(!1))},"finish");_(()=>{let v=c.current;!i&&v&&!v.submitted&&b(v)},
[i]);let g=s(v=>{if(c.current!==v||!nt(v.target)||(n?n.current!==v.target:pt()?.route!==v.target.route))throw new Error("The studio connection changed.")},"check"),y=s((v,E)=>{c.current===v&&(b(v),v.submitted&&
l.invalidateQueries({queryKey:on}),F.notify({kind:"error",message:tt(E,"set up your Chromatic")}))},"failed"),x=s(v=>{g(v),b(v),l.invalidateQueries({queryKey:on}),r?.(),v.ready?.(v.target)},"done"),S=s(
async(v,E)=>{if(c.current)return;let N=n?n.current:{owner:ye(),revision:dt.get(),route:pt()?.route},C={target:N,ready:E};c.current=C,m(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");g(C);let K=v?await at(N,ys,{action:"prepare",game:v.id}):await at(N,$d,{action:"prepare"});g(C);let{download:B,hardware_enabled:z}=K;if(typeof z!="boolean"||B!==null&&B?.terms!==yn.
terms)throw new Error("Could not verify the Chromatic setup.");let T=!o&&!z;if(!B&&!T)return x(C);m(!1),u({task:C,download:B,enable:T})}catch(K){y(C,K)}},"start"),k=d&&a(bS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:v,download:E,enable:N}=d;if(!v.submitted){v.submitted=!0,m(!0);try{if(g(v),E){let C=await at(v.target,$d,{action:"install",reviewed:E,acceptVendorTerms:!0},24e4);if(g(v),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await at(v.target,sl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");x(v)}catch(C){y(v,C)}}},"approve"),cancel:s(()=>{d.task.submitted||b(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(eo,"u\
seDeviceSetup");function cp({ctx:e,flow:t}){let n=oe(qt),r=n==="setup",o=I(null);_(()=>{n===null&&Ft("setup")},[n]),_(()=>()=>xn("setup"),[]);let i=we({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Gn,{id:Mt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=Fn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(Kn,{game:ko,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Nn,{ctx:e,game:ko,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(ur,{onBring:s(()=>Ft("setup"),"onBring"),where:"Playing beside the chat"})}s(cp,"SetupDemo");function ia({binding:e}){let t=e?.route?.connectionId??nn(),n=ue(()=>({profile:Be,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(Nm,{toolset:"image_gen",profile:n},
t)}s(ia,"ImageSettings");var dp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Wl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):dp[e.key]&&r.length?r[(o+dp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Wl,"moveFocus");function aa(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=dp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(aa,"radioProps");var zs="[role^=menuitem]";function gr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let m=i??window,h=s(g=>{t.current&&!t.current.contains(g.target)&&p.current.onClose()},"away"),b=s(g=>{g.key==="Escape"&&(c&&g.stopPropagation(),d&&g.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",b,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
b,o)}},[e,r,o,i,l,c,d])}s(gr,"useDismiss");function up(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return gr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(zs))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(up,
"usePop");var pp=s(e=>e.target.matches(zs)?Wl(e,e.currentTarget,zs):null,"menuKeys");var Wo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},xS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Xg(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Xg,"componentState");var Zg={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function fp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Wo[u.id]).join(" + "),detail:Et(l)+(c?" / "+Et(c):"")+(d?" · "+Et(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Zg[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Wo[r.id]}}s(fp,"instal\
lActivity");function yS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(yS,"statusLabel");function $l({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=I(null),{data:u,progress:p,retry:m}=e,h=Object.keys(Wo).find(E=>Xg(p,E)==="failed"),b=fp(p),g=p?.run?.staged?b?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",x=yS(e,h,g,b);gr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async E=>{i(!0),c("");try{await E(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),w=s((E,N,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{S(N)},"onClick"),children:E},E),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
v=l||e.error||m&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(E=>{E.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(D,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[b?.detail&&a("span",{children:b.detail}),a("progress",{max:100,value:g??void 0,"aria-label":b?.label??"Game tools installed"}),...Object.entries(Wo).map(([E,N])=>{let C=Xg(p,E);return f(
"div",{children:[N,a("span",{"data-state":C,children:C==="running"&&Zg[p.run?.components?.[E]?.activity?.stage]||xS[C]})]},E)}),v&&a("p",{role:"alert",children:v}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?w(h&&!A?"Retry "+Wo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&w("Pause",e.cancel,!!p.cancel_requested_at),hr(u)&&
w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s($l,"InstallStatus");var eb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var tb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Yl=[$,"install"],la="installStartPending",nb="start_admitted",wS=6e4,vS=new Set(["idle","running","done","failed","cancelled","interrupted"]),Pn="The install status could not be confirmed.",kS="Th\
e game tools are being installed.";function Us(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&vS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Us,"confirmedInstall");function Mn(e){return e.storage.get(la,null)}s(Mn,"pendingStart");function ob(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(ob,"validAdmission");function to(e,t){return ob(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(to,"sameAdmission");function mp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}s(mp,"installBusy");async function rb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);
let{data:i}=await Jt(nr,o,3e4);if(Us(i))return i;n=i}catch(o){let{message:i,notLoaded:l}=Ae(o);n={error:i,unsupported:l}}let r=e.getQueryData(Yl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Pn}}s(rb,"fetchInstall");function Hl(e,t){return e&&t?.ok===!0&&to(e.admission,t.expired_admission)}s(Hl,"expired");function hp({ctx:e,
enabled:t,polling:n}){let r=Le(),o=I(!1),[i,l]=R(null),c=Mn(e),d=we({queryKey:Yl,queryFn:s(()=>rb(r,Mn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let A=w?.state?w.state.data:w;return Mn(e)||A?.ok===
!1||mp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Us(d.data),p=mp(d.data),m=c&&!Hl(c,d.data),h=i===!0||!!m&&to(i,c.admission),b=d.isError?Ae(d.error).message:d.data?.error,g=m&&(c.error||
Pn)||!u&&(b||d.data&&Pn)||null,y=!m&&!p&&u;return _(()=>{Hl(c,d.data)&&to(c.admission,Mn(e)?.admission)&&e.storage.set(la,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||
Mn(e)||Tt())return null;o.current=!0,l(!0);let w=null;try{let{data:A}=await Jt(nr,{action:"prepare_start"},3e4);if(A?.ok!==!0||!ob(A.admission))return{ok:!1,error:A?.error||Pn};if(Mn(e)||Tt())return null;
if(e.storage.set(la,{admission:A.admission}),!to(A.admission,Mn(e)?.admission))return{ok:!1,error:Pn};w=A.admission}catch(A){return{ok:!1,error:Ae(A).message||Pn}}finally{o.current=!1,l(w)}try{let A;try{
A=(await Jt(nr,{action:nb,admission:w},wS)).data}catch(E){A={error:Ae(E).message}}let k=to(w,A?.admission)&&Us(A,!0),v=A?.ok===!1&&(to(w,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAV\
AILABLE"||A.error===`Unknown action '${nb}'.`);if(!to(w,Mn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:Yl}),!to(w,Mn(e)?.admission))return null;r.setQueryData(Yl,A)}if(k||v)e.storage.
set(la,null);else{let E=A?.error||Pn;e.storage.set(la,{admission:w,error:E}),A={...A,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),A}finally{l(A=>A===w?null:A)}},"start"),starting:h,unavailable:g,
confirmIdle:s(async()=>{let w=Mn(e),A=await rb(r,w),k=Mn(e);return o.current||mp(A)?kS:w&&!Hl(w,A)||k&&!Hl(k,A)?k?.error||w?.error||Pn:Us(A)?null:A.error},"confirmIdle"),updateBlock:g||(u?null:Pn)}}s(
hp,"useInstall");async function AS(e){let{status:t}=e.data,n=ct(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Be)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Zr);let o={profile:n,route:r},i=await ta({install:null,studio:o,busy:s(()=>jn(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await at({...e,route:r},nr,{action:"status"});return Us(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:Pn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Uo(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Zr)}s(AS,"activate");function sb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{r(!0);try{await AS(e),nt(e)&&t()}catch(c){nt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a("p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(bs),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(sb,"LegacyGateway");function ca(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=Le(),p=I(null),m=e?.data.session,h=e?.data.studio_route,b=e?.route?.connectionId??nn(),g=s(()=>u.invalidateQueries(
{queryKey:[$,"models",b]}),"invalidate"),y=s(()=>F.navigate(Fr("accounts",void 0,b)),"manage"),x=s(async S=>{let w={again:!1};p.current=w;let A=s(()=>p.current===w,"current");l(!0),d("");try{if(n&&!await n(
A)){w.again=!1;return}if(!h&&!S)return;let k=await Jg(m,S);if(!A()||!nt(e))return;w.again||o(k),S&&g()}catch(k){A()&&!w.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,w.again&&nt(e)?x(!1):
l(!1))}},"load");return Ii(!t&&h,()=>{p.current?p.current.again=!0:x(!1)}),ce(()=>(o(null),e&&x(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:g,refresh:s(()=>x(!0),"re\
fresh")}}s(ca,"useProviderCatalog");function ib({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),m=wl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,b=u?
h:h??e[0],g=h?.models.includes(t?.model)?t.model:b?.models[0],y=u?b?.models.includes(u.model)?u.model:"":g,x=b?.capabilities?.[y],S=!y||sr(x)?[]:ir(x),w=u?.effort??"",A=y&&(!w||S.some(([E])=>E===w)),k=s(
()=>{if(!A)return;let E={provider:b.slug,model:y,...w?{effort:w}:{}};p(E),n(E)},"submit"),v=s(E=>{let N=e.find(C=>C.slug===E);p({provider:E,model:N.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(qe,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:b?.slug??"",onChange:E=>v(E.target.value),children:[!b&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),b&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:E=>p(
{provider:b.slug,model:E.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),b.models.map(E=>a("option",{value:E,children:As(E)},E))]})]}),!!y&&(!!S.length||!A)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([E,N])=>a("button",{"ari\
a-pressed":E===w,onClick:()=>p({provider:b.slug,model:y,effort:E}),children:N},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(ib,"ProviderDefaults");function Vl({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),m=!n,h=s(async v=>n&&await Fs(t)?(v()&&d(!0),!1):v(),"beforeLoad"),{catalog:b,busy:g,error:y,manage:x,
invalidate:S,refresh:w}=ca(t,{paused:c,beforeLoad:h}),A=I(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async v=>{if(!nt(t))return;let E=++A.current,N=s(()=>E===A.current,"current");l(!0),p("");
try{if(r?.(v),v&&(kl(e,v),m&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!nt(t))return;o()}catch(C){N()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:Zr}):f("section",{className:"cs-fr-providers",onKeyDown:v=>{v.key!=="Escape"&&v.key!=="Tab"&&v.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),g&&a("p",{role:"status",children:"Checking models…"}),a(ib,{saved:vl(e),saving:i,options:Io(b),catalog:b,busy:g,
save:k,settings:m,refresh:()=>{p(""),w()},manage:x})]})}s(Vl,"ProviderPicker");var da=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var SS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],ab={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function ES({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...SS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Et(e.bytes,
{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(ES,"Welcome");function gp({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async g=>{if(!n){r(!0),i("");try{await g(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=fp(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],b=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:da}),a(st,{quiet:!0,children:ab.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:b&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:da}),a($r,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${tb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:eb,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(ES,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(sb,{binding:e.binding,reload:e.reload}):b&&d.provider_decision==="pending"?a(Vl,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:ab[c]??(b?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),b&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),hr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),b&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),b&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(g=>Wo[g]??g).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(gp,
"FirstRunScreen");var Ql="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Jl({status:e,removeTools:t}){let n=Le(),[r,o]=R("idle"),i=na(),l=s(async()=>{if(Tt()){
F.notify({kind:"error",message:dn}),o("idle");return}o("working");try{let c=t?await t():(await Jt(Ki,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ae(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),pl(),n.resetQueries({queryKey:Ro})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(Jl,"useRemoveTools");function lb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=Jl(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:Ql}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(lb,"RemoveTools");function cb(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return at(e,On,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(cb,"sender");function $o({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=oe(F.state.connectionId),d=oe(F.state.profile),u=I(null),p=I(0),m=_e(async()=>{let w=++p.current;try{let A=await oa(ye()),k,v;e&&A.data.completed&&A.data.studio_route&&
(k=await at(A,Pt,{sync:!1}),v=await at(A,Si)),w===p.current&&(u.current=A,n({first:A.data,data:k,report:v}),o(""))}catch(A){w===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=_e((...w)=>cb(u.current)(...w),[]),b=s(async w=>{l(!0);try{await w(),await m()}catch(A){o(A.message)}finally{l(!1)}},"act"),g=_e(()=>Fs(u.current),[]),y=_e(()=>at(u.current,
Ki,{},12e4),[]),x=_e((w,A,k)=>at(u.current,w,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:x,act:b,removeTools:y,hold:s(()=>{let w=u.current;return{request:cb(
w),removeTools:s(()=>at(w,Ki,{},12e4),"removeTools")}},"hold"),restartNeeded:g}}s($o,"useStudioSetup");var db=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Xl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${db}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${je};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function bp({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:b,removeTools:g}=$o({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
x=eo(e,{softwareOnly:!0,binding:d,refresh:m}),S=i?.data?.deps?.device_cli,w=sa(S),A={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(v=>v.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Xl+da}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(v=>`${v.label??v.id} ${v.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{b(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{b(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),hr(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{b(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Vl,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ia,{binding:y}),
a(lb,{status:A,removeTools:g}),f("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a($i,{tone:"warn",children:S.detail}):a(j,{disabled:c||!w.missing||x.pending,onClick:s(
()=>{x.start()},"onClick"),children:w.missing?"Install device software":`Device software · ${w.value}`}),a(Ut,{ctx:e,href:yn.quickstart,children:"Firmware & activation"}),x.dialog]})]})]})}s(bp,"Setu\
pSettings");var CS=new Set(["failed","cancelled","interrupted"]),ub="Restart Hermes to finish.",js=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),KS={state:"checking"},br=null;function Ho(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Ho,"canDraft");function Zl(e,t){let n=!!(Ho(
e)&&e.studio_route&&e.build_ready&&!js(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(Zl,"buildAccess");function ec(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(ec,"sameOperation");function NS(e,t,n){if(js(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(NS,"nextDelay");function xp(e){let t=oe(F.state.gateway),n=oe(dt),r=oe(gn),o=oe(ul),i=I(null),[l,c]=R(null),d=I(null),[u,p]=R(null),[m,h]=R(0),b=_e(()=>h(T=>T+1),[]),g=_e(async(T,M={},P)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:L,operation:O,snapshot:q}=U.data;return at(U,On,{session:L,operation:O,snapshot:q,...M,action:T},P)},[r]),y=_e(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Fs(i.current)},[r]),x=I(null),S=I(null),w=I(null),A=I({}),k=I(null),v=I(null);_(()=>{let T=s(()=>{k.current=
v.current},"online"),M=s(()=>{k.current=null},"offline");return window.addEventListener("online",T),window.addEventListener("offline",M),()=>{window.removeEventListener("online",T),window.removeEventListener(
"offline",M)}},[]),_(()=>{let T=!0,M,P,U=!1,L=!1,O="",q=s(ee=>{if(T){if(ee.state==="ready"){let te=JSON.stringify([r,n,ee.arrived??!1,ee.data]);if(te===O)return;O=te}else O="";p({owner:r,revision:n,tools:o,
...ee})}},"publish"),H=s(ee=>{T&&(clearTimeout(M),L=ee===3e4||ee===Ko,M=setTimeout(re,ee))},"later"),W=s(()=>{if(T){if(document.visibilityState==="hidden"){L&&(clearTimeout(M),U=!0);return}U&&(U=!1,H(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",W);function ie(ee){br={owner:r,revision:n,route:i.current.route,data:ee,workspace:d.current};let te=!!(ee.session&&
x.current===ee.session);q({data:ee,state:"ready",returning:te?null:Ah(i.current),arrived:te}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:H(No(i.current)?Ko:3e4)}s(ie,"ready");async function Y(ee,te){
let de=await g(te?"verify_build":"verify");if(T){if(de?.studio_route&&nt(ee)&&ec(ee.data,de)&&ee.data.snapshot===de.snapshot&&!js(de)){if(!te&&de.completed&&de.state==="ready"){i.current={...ee,data:de},
ie(de);return}if(te?.state==="running"&&de.build_ready&&de.state==="installing"){i.current={...ee,data:de},q({data:de,state:de.state,progress:te,...Zl(de)}),H(500);return}}H(0)}}s(Y,"verify");let Q=!u&&
!v.current?br:null;async function re(){L=!1;let ee=Q;Q=null;let te=!1,me=!1;try{let de=P?{...P,data:await at(P,On)}:await oa(r,ee);if(!T)return;i.current=de,d.current=_g(de),Ig({storage:e.storage,workspace:d.
current});let G=de.data;if(v.current={installation:G.installation,session:G.session,operation:G.operation},ec(k.current,G)||(k.current=null),P){let le=P.data;if(de.data.installation===le.installation&&
de.data.state===le.state&&de.data.snapshot===le.snapshot&&de.data.studio_route===le.studio_route&&de.data.session===le.session&&de.data.operation===le.operation){q({state:"error",data:G,...Zl(G),error:P.
problem||"Studio verification could not be confirmed."}),H(4e3);return}P=null}let Z=G.state;if((Z!=="ready"||!G.studio_route)&&(br=null),Z==="ready"&&G.studio_route){ie(G);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(Z)){q({data:G,state:Z,shown:de}),H(4e3);return}if(!G.completed&&G.session&&G.provider_decision!=="legacy"&&(x.current=G.session),Z==="recover"||Z==="installing"&&
G.profile_state==="missing"){q({data:G,state:"profile"}),await g("profile"),H(0);return}if(Z==="verify"||Z==="connect"){if(de.stale){q({data:G,state:"error",error:ub}),H(1800);return}q({data:G,state:"\
connect"}),G.studio_route?(te=!0,await Y(de)):H(1800);return}if(!["installing","repair"].includes(Z))throw new Error("Reconnect to the updated HermRetro plugin.");Z==="installing"&&G.profile_state==="\
owned"&&!G.completed&&!G.build_ready&&(G.provider_decision==="pending"||Ho(G))&&p(le=>le?.owner===r&&le.revision===n&&le.state===Z&&ec(le.data,G)&&le.data.snapshot===G.snapshot&&le.data.studio_route===
G.studio_route&&le.data.provider_decision===G.provider_decision&&le.data.image_decision===G.image_decision&&!le.buildReady?le:{owner:r,revision:n,state:Z,data:G});let V=(await at(de,nr,{action:"status",
progress_only:!0})).install;if(!T)return;if(!V||typeof V.state!="string")throw new Error("The installer could not be reached.");let ke=V.state==="running"||V.elsewhere||V.worker_left,ge=V.state==="int\
errupted"&&V.resumable,$e=V.state==="failed"&&V.code==="NETWORK"&&V.retry_network&&ec(k.current,G)&&window.navigator.onLine!==!1,pe=G.admitted&&V.run_id===G.operation&&(ge||$e),Se=Z==="repair"&&!["can\
celled","interrupted"].includes(V.state);if(!ke&&(Se||pe)&&!V.cancel_requested_at&&!G.repair_paused&&S.current!==G.operation){k.current=null,S.current=G.operation;let le=await g("retry_install",{automatic:!0});
S.current=le.operation??G.operation,H(0);return}if(!ke&&Z==="installing"&&(!G.admitted||V.run_id!==G.operation)&&(V=(await g("install")).install,!T))return;let ae=!ke&&(CS.has(V.state)||Z==="repair");
if(de.stale&&V.state==="done"&&!ke&&!ae&&!js(G)){q({data:G,state:"error",error:ub}),H(1500);return}if(q({data:G,state:"installing",progress:V,retry:ae,...Zl(G)}),Ho(G)&&G.image_decision==="pending"){me=
!0,await g("skip_image"),H(0);return}if(Ho(G)&&G.studio_route&&G.build_ready===!1&&!js(G)&&V.state!=="done"&&V.run_id===G.operation&&!V.worker_left&&w.current!==G.operation&&["gbdk","cli"].every(le=>V.
run?.components?.[le]?.state==="done")){await Y(de,V),T&&(w.current=G.operation);return}if(ae){H(4e3);return}V.state==="done"&&G.studio_route&&!js(G)&&!ke?(te=!0,await Y(de)):H(NS(G,V,A.current))}catch(de){
if(de.code==="SETUP_CHANGED"||de.code==="INSTALL_IN_PROGRESS")H(1500);else if(T){br=null,O="";let G=i.current,Z=G?.owner===r&&G.revision===n?G.data:null,V=Zl(Z,de.code),ke=!te&&!me&&Z?.state==="instal\
ling"&&Z.profile_state==="owned"&&Z.provider_decision==="pending";q({state:ke?"installing":"error",error:de.message,data:Z,...V}),te&&(!de.answered||V.buildReady)&&(P={...G,problem:de.message}),(!te||
P)&&H(4e3)}}}return s(re,"tick"),t==="open"?re():(i.current=null,p(null)),()=>{T=!1,clearTimeout(M),typeof document<"u"&&document.removeEventListener("visibilitychange",W)}},[t,r,n,o,m,g]);let E=u?.owner===
r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&br?.owner===r&&br.revision===n,C=E?u:N?{data:br.data,state:"ready"}:KS,K=!E&&u?.state==="ready",B=E?i.current:null,z=N?No({data:br.data}):K&&!!u.returning;
return{...C,workspace:N?br.workspace:d.current,awaiting:z,reconciling:K,state:t==="open"||C.state==="ready"?C.state:"offline",request:g,reload:b,restartNeeded:y,binding:B,selectModel:s(T=>c({owner:r,session:C.
data.session,pick:T}),"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:B?(T,M,P)=>at(B,T,M,P):null,adopt:s(()=>at(C.shown,On,{action:"adopt",session:C.data.session,
snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let T=i.current;if(!T||C.progress?.run_id!==T.data.operation)throw new Error("This install changed.");await at(T,nr,{action:"\
cancel",run_id:T.data.operation}),b()},"cancel")}}s(xp,"useFirstRun");async function RS(e){if(Tt())throw new Error(dn);let{data:t}=await Jt(al,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(RS,"createStudioProf\
ile");var yp=null;function wp(e){return yp??=RS(e).finally(()=>{yp=null}),yp}s(wp,"createStudioProfileOnce");function BS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(BS,"nodeState");var pb={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function MS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(MS,"toolchainState");function vp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?BS(r.node).ok?MS(r,n):"blocked":"waiting"};return Object.keys(
pb).map(i=>({id:i,title:pb[i],state:o[i],complete:o[i]==="done"}))}s(vp,"computeSteps");var fb={profile:"Studio profile",toolchain:"Game toolchain"};function kp({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${fb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Pm),"onClick"),children:"Repair"})]})}s(kp,"RepairBanner");function Ap({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=I(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),m=I(!1),h=I({fetching:!1,at:0,answerAt:0});_(()=>{let b=h.current;e.isFetching&&!b.fetching?b.at=Date.now():!e.isFetching&&b.fetching&&(b.answerAt=
b.at),b.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let b=c.current;c.current=l,r&&b&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let b=Number(d)*1e3||
0,g=h.current,y=g.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=b:!!(e.data||e.isError)&&y>=b;p.current=u;let S=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!S&&(!b||!x)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let b=o&&o.state!=="done"&&o.state!=="checking",g={fast:!!b,pollDoctor:!!b&&l};n(y=>y.fast===g.fast&&y.pollDoctor===g.pollDoctor?y:
g)},[o?.state,l])}s(Ap,"useInstallVerification");var ua=new WeakMap;async function mb(e){if(!e)return null;let{owner:t}=e;try{if(!await Sp()&&!ua.has(t))return e;let r=Symbol();ua.set(t,r);let o=await e.afterInstall();return o?.latest()&&ua.get(t)===
r&&ua.delete(t),o}catch(n){throw ua.set(t,Symbol()),n}}s(mb,"prepareBuildChat");async function Sp(){let e=await be(Wd,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(Zr):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(Sp,"waitForPlugins");async function qn(e){let t=await be(Wd,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(qn,"buildRpc");var no=s(e=>e.key??e.path,"attachmentKey");function Ep(e,t){let n=new Set(e.map(no));return[...e,...t.filter(r=>!n.has(no(r)))]}s(Ep,"mergeAttachments");var hb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var pa="chromatic_present_game",Yo="chromatic_rom_build",gb=new Set([Yo,"chromatic_web_preview"]),tc="chromatic_build_report",ro="delegate_task";var nc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Kp="async_delegation_complete",PS=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var lt=s(e=>typeof e=="string"?e:"","text"),Tn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),xr=s((e,t=220)=>{let n=lt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function fa(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(fa,"helperStatus");var xb=s(e=>e.status!=="working","settled");function TS(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(TS,"withTail");
function _S(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(_S,"activityOf");function yb(e={},t,n=Date.now()){let r=t.payload??{},o=lt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&xb(i))return e;let c=t.type==="subagent.complete",d=c?fa(lt(r.status),!0):
"working",u=t.type==="subagent.tool"&&lt(r.tool_name)?{name:r.tool_name,text:xr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&xr(r.text)?{text:xr(r.
text)}:null,m=Tn(r.duration_seconds),h={id:o,parentId:lt(r.parent_id)||i?.parentId||null,depth:Tn(r.depth)??i?.depth??1,goal:lt(r.goal)||i?.goal||"",model:lt(r.model)||i?.model||null,delegationId:lt(r.
delegation_id)||i?.delegationId||null,childSession:lt(r.child_session_id)||i?.childSession||null,taskIndex:Tn(r.task_index)??i?.taskIndex??0,taskCount:Tn(r.task_count)??i?.taskCount??1,status:d,activity:_S(
i?.activity??null,t.type,u,p),tail:u?TS(i?.tail??[],u):i?.tail??[],summary:c&&xr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},b={...e,[o]:h},g=Object.keys(
b);for(let y of g.slice(0,Math.max(0,g.length-60)))delete b[y];return b}s(yb,"reduceHelpers");function wb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=lt(o?.subagent_id),l=r[i];
if(!i||l&&xb(l))continue;let c=fa(lt(o.status)),d=Tn(o.started_at),u=lt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:lt(o.parent_id)||l?.parentId||null,depth:Tn(o.depth)??l?.depth??1,goal:lt(o.goal)||l?.goal||"",model:lt(o.model)||l?.model||null,delegationId:lt(o.delegation_id)||l?.delegationId||null,childSession:lt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(wb,"rosterHelpers");function bb(e,t){return{
index:Tn(e.task_index)??t,status:fa(lt(e.status)||(e.error?"failed":"completed"),!0),summary:xr(e.summary||e.error,400)||null,duration:Tn(e.duration_seconds),subagentId:lt(e.subagent_id)||null,model:lt(
e.model)||null}}s(bb,"outcomeOf");var Cp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function vb(e){if(!e||typeof e!="object")return null;let t=Cp(e.results),n=lt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>xr(d,400)):[],o=Cp(e.refused).map(bb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>lt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Cp(e.units).
map(d=>({delegationId:lt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Tn(u)!=null):[]})),results:t.map(bb)}}s(vb,"delegationOf");var IS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},DS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,OS=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function GS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(GS,"metadataOf");function LS(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(OS)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:fa(l[2],!0),summary:xr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:fa(t,!0),summary:xr(
r,400)||null,duration:o?Number(o):null}]:[]}s(LS,"noticeTasks");function rc(e){return e?.display_kind?e.display_kind===Kp:PS.test(lt(e?.text??e?.content))}s(rc,"isHelperNotice");function oc(e,t=lt(e?.
text)||lt(e?.content)){let n=GS(e),r=lt(e?.display_text)||lt(n.display_text),o=DS.exec(r.trim()),i=LS(t),l=Tn(n.task_count)??(i.length||1),d=(Tn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?IS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:lt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:xr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(oc,"helperNotice");function sc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(sc,"noticesOf");function ic(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(ic,"noticedTask");var FS=new Set(["added","changed","removed"]),zS=new Set(["passed","failed","not run","blocked","needs review"]),US=100,jS=9,qS=160,un=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),qs=s((e,t,n)=>Array.isArray(e)?e.map(r=>un(r,n)).filter(Boolean).slice(0,t):[],"lines");function Np(e,t,n=null){let r=un(e,qS);return r?{reason:r,notVerified:qs(t,8,300),notCurrent:un(n,300)}:null}
s(Np,"normalizeUnfinished");function Rp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Rp,"mergeUnfinished");function Bp(e){if(!e||typeof e!="object")return null;let t=un(e.title,60),n=un(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:un(o?.id,jS),text:un(o?.text,100),result:zS.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,US);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:FS.has(o?.kind)?o.kind:"changed",text:un(o?.text,140),asset:un(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:un(o?.
check,80),question:un(o?.question,140),works:un(o?.works,32),issues:qs(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:qs(e.tested,6,100),untested:qs(e.untested,6,100),
checks:r,difficulty:un(e.difficulty,240),notes:qs(e.notes,3,200),suggestions:qs(e.suggestions,4,60),unfinished:Np(e.unfinished,e.notVerified)}}s(Bp,"normalizeReport");var ma=s(e=>`${e.id} · ${e.text}`,
"checkLine");function kb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ma)],failed:t.filter(r=>r.result==="failed").map(
ma),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ma(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(kb,"reportLines");var Ws=s((e,t)=>String(e??"")===tc?Bp(t):null,"rep\
ortOf");function Wn(e){if(e&&typeof e=="object")return e._multimodal?Wn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Wn,"toolResultObject");function Sb(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(Sb,"toolBuildRef");function Eb(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Eb,"jsonValue");function Ab(e){let t=Eb(e);return t&&typeof t=="object"?t:null}s(Ab,"callArgs");function _n(e,t,n){let r=Ab(n);if(t==="to\
ol_call"){let o=Eb(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Ab(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(_n,"unwrapCalls");function ac(e){let t=Wn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(ac,"toolFailed");function WS(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(WS,
"engineError");var $S=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
HS=16;function Vo(e){if(!e||typeof e!="object")return null;let t={};for(let n of $S){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,HS).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(Vo,"stepArgs");function lc(e,t,n=!0){let r=Wn(t),o=n&&e===Yo?Sb(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(b=>typeof b=="string"&&b?b:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(b=>typeof b?.file=="string"?b.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===tc&&i.ok===!0?
Bp(i.report):null,p=String(e??"")===pa&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(b=>c(b?.assetPath)).filter(Boolean),h=String(e??"")===ro?vb(i):null;return{error:(c(i.error)??WS(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Np(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(lc,"step\
Info");function yr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(yr,"withInfo");var cc=he(null),Mp=s(()=>cc.get(),"buildShowing"),oo=he({});function Hs(e,t){let n=oo.get();oo.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Hs,"injectBuildDraft");var ze=he({}),dc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),so=he(new Set),pn=new Map,ha=s(e=>pn.has(e),"isBuildSession"),$s=new Map,Cb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...nc],Ys=he(null),Pp=s((e,{key:t,id:n,origin:r})=>Ys.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),uc=s(()=>Ys.set(null),
"closeHelperPanel"),Kb=s(()=>typeof Xn=="function"?Xn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Tp(){let e=pt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??nn(),ct(e)??"default"]),n=$s.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{$s.get(t)===r&&$s.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ae(o).message)});$s.set(t,r),await r}s(Tp,"retainChatRoute");function pc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(pc,"detachedChat");function Nb(){for(let n of $s.values())n.then(r=>r?.()).catch(
()=>{});$s.clear(),pn.clear();let e=ze.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=pc(o);ze.set(n)}}s(Nb,"releaseBuildChats");async function ft(e,t={},n){
let r=pt();if(!r)throw new Ln;return yt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function Rb(e=[]){let t=new Set(e);for(let[n,r]of pn)t.has(r)&&pn.delete(n);for(let n of t)ze.get()[n]&&
Ue(n,r=>({...pc(r),busy:!1,missing:!0,deleted:!0}))}s(Rb,"forgetDeletedChats");function Ue(e,t){let n=ze.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&ze.set({...n,[e]:o})}s(Ue,"\
patchChat");function Bb(e,t){return cu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&yl.has(e?.provider)?{fast:e.fast}:
{}}}s(Bb,"newChatChoice");var Mb=new Map;async function fc(e,t){let n=ze.get()[e];return n?.runtime?(Ue(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:wr(e)):{ok:!1}}s(fc,"pic\
kBuildModel");async function wr(e,{confirmed:t=!1}={}){let n=ze.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ue(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ue(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ue(e,c=>yr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Ue(e,l=>yr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Ue(e,l=>yr(l,{fast:o}))),Ue(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=ze.get()[e];return i?.
heldPick&&!i.busy&&wr(e),{ok:!0}}catch(o){let{message:i}=Ae(o);return Mb.set(e,Date.now()),Ue(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(wr,"applyBuildPick");async function Pb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=ze.get()[e];if((Mb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await wr(e)}return{ok:!0}}s(Pb,"settleBuildPick");function Tb(e){Ue(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Tb,"cancelBuildPick");var YS=200;function VS(e){let t=sc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===ro&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!ic(t,
o,i)))}))}s(VS,"helpersMayRun");async function _b(e){let t=ze.get()[e];if(!(!t?.runtime||!VS(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ue(e,
r=>({...r,helpers:wb(r.helpers,n.subagents)}))}catch{}}s(_b,"refreshHelpers");async function mc(e,t){let n=ze.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ae(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(mc,"stopHelpers");async function Ib(e,t,n=null){let r=ze.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:YS,...n?{cursor:n}:{}}):
null}s(Ib,"readHelperTranscript");var QS=new Set(["signature","projection","data","type"]);function _p(e,t){if(Array.isArray(e))e.forEach(n=>_p(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))QS.has(n)||_p(r,t)}}s(_p,"nestedReasoning");function JS(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),_p(o,r);return n.join(`

`)}s(JS,"detailsText");function Db(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Db,"displayRows");function Ob(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??JS(n?.reasoning_details)}s(Ob,"storedThough\
t");function Ip(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Ip,"settledThoughts");function Gb({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Gb,"thoughtBeforeWords");function XS(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(XS,"messageText");function ZS(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(ZS,"matchingStep");function vr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Db(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,b=r?new Map:null,g=s(()=>{if(d){let x=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((x,S,w,A,k)=>{let v={id:`history-${p++}`,gatewayId:x.
id,name:x.name,args:Vo(x.args),report:Ws(x.name,x.args),state:x.name===Yo?"unknown":"done",startedAt:S},E=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${A}:${w}`,member:k}),E?.kind==="to\
ols"?E.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let S=XS(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,A=w===null?null:w*1e3;if(x.role==="user"){if(!S.trim())continue;if(rc({...x,text:S})){let v=oc(x,S);g(),i.push({kind:"user",text:v.title,at:A,notice:v});continue}let k=x.display_kind===
"steer";k||g(),i.push({kind:"user",text:S,at:A,followup:k})}else if(x.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:A,took:A&&h?(A-h)/1e3:null});let k=Ob(x,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:A}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:A});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let E=v?.id??null,N=v?.function?.name??v?.name,C=b?.get(
E)??0,K=_n(E,N,v?.function?.arguments??v?.args).map((B,z)=>y(B,A,E,C,z));b?.set(E,C+1),E&&c.set(E,{name:N,steps:K,finished:new Set})}}else if(x.role==="tool"){d=!0;let k=x.tool_call_id??null,v=x.name??
x.tool_name,E=c.get(k),N=_n(k,v,x.args),C=S||x.content,K=Wn(C),B=ac({result:K}),z=N.length===1&&(!E||E.steps.length===1),T=E?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(N[0].name),
M;T&&(z||B)?M=E.steps.filter(P=>!E.finished.has(P)):M=N.map((P,U)=>{let L=ZS(E,P,U,N.length)??y(P,A,k,(b?.get(k)??0)-1);return L.args=L.args??Vo(P.args),r&&(L.sent=L.sent??P.args),L});for(let P of M)P.
finishedAt=A,A&&P.startedAt&&(P.duration=Math.max(0,(A-P.startedAt)/1e3)),z&&typeof k=="string"&&w!==null&&(P.resultCall={id:k,timestamp:w}),C&&(r&&(P.returned=C),P.info=lc(P.name,C,z)??P.info,B?P.state=
"failed":P.state==="unknown"&&(P.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(P.state="done")),E?.steps.includes(P)&&E.finished.add(P);E&&(T||E.finished.size===E.steps.length)&&c.
delete(k)}A&&(u=A),o&&(h=A)}if(t)for(let[x,{steps:S,finished:w}]of c)for(let A of S.filter(k=>!w.has(k)))Object.assign(A,{state:"running",callId:x,turn:null});else g();return i}s(vr,"historyItems");async function hc(e,t){let n=await be(th,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(hc,"requestBuildSnapshots");function gc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(gc,"snapshotFor");var eE=400;async function Lb(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Lb,"thoughtsShown");async function tE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Yo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await hc(t,e).catch(()=>!1);return new Set(
r.filter(i=>gc(i,o)))}s(tE,"confirmedBuilds");function Fb(e,t,n,r){return[r.some(o=>o.held)?Lb(n).then(o=>({shown:o,confirmed:new Set})):null,tE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Fb,"historyAnswers");function zb(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=ze.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,eE);Promise.all(t).then(r)})}s(zb,"answersSo\
on");function Ub(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Ip(r,t)}s(
Ub,"answered");async function jb(e,t){if(!ze.get()[e]?.items.some(r=>r.held))return;let n=await Lb(t);n!==null&&Ue(e,r=>({...r,items:Ip(r.items,n)}))}s(jb,"settleThoughts");var Vs=s(e=>e.items[e.items.length-1],"lastItem");function bc(e){let t=Vs(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(bc,"closeThought");function gt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:bc(e)}s(gt,"sealText");function nE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...bc(
e),reply:{text:t,at:n}}}s(nE,"holdWords");function rE(e,t,n){let r=Vs(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=gt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(rE,"appendThought");function Dp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(Dp,"updateTool");function Qo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Qo,"touched");function oE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===ro&&r.state==="running"))return!0}return!1}s(oE,"waitsOnHelpers");function ga(e,t){
return e.activity===t?e:{...e,activity:t}}s(ga,"withActivity");function Qs(e,t,n=Date.now()){let r=gt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Qs,"endTurn");function xc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(xc,"lostTurns");function qb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>rc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(qb,"queuedTurns");var Op=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Wb(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Vs(e)?.kind==="end"&&!e.reply))return e;if(nc.includes(t.type)){let i=yb(e.helpers,t,o);return i===e.helpers?e:oE(e)?Qo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||Vs(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Kp){let d=oc(n);e={...gt(e),items:[...gt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...gt(e),items:[...gt(e).items,d],queued:c}}return{...gt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return gt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Qo(ga({...nE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Qo(ga(i?rE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Qo({...e,items:Gb(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Qo(ga(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?ga(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?gt(e):{...gt(e),items:[...gt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Qo(ga(gt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&Dp(e,n.tool_id,u=>u)!==
e)return e;let i=gt(e),l=_n(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Vo(u.args),report:Ws(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=Vs(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Qo(Dp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=_n(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??Vo(n.args),report:u.report??Ws(u.name,i[0]?.args),state:ac(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:lc(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=Dp(e,n.tool_id,l);return{...c!==e?c:{...gt(e),items:[...gt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:Vo(u.args),report:Ws(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&Vs(e)?.kind==="end"&&!e.reply)return e;let i=gt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Qs(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...gt(e),waiting:!0,lastEventAt:o,items:[...gt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=yr(e,n);if(!Array.
isArray(n.pending))return i;let l=xc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...gt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...gt(e),items:[...gt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Qs(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(Wb,"reduceChat");var kr=null;function $b(){kr??=new Map}s($b,"startPromptChecks");function Hb(){for(let e of kr.values())clearTimeout(e);kr=null}s(Hb,"stopPromptChecks");function sE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(sE,"toolRunning");function iE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?gt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(iE,"mergeOpenRequests");async function aE(e,t){
if(kr!==t)return;t.delete(e);let n=ze.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(kr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ue(e,i=>{let l=iE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Qs(l,"complete"):l}),kr===t&&!ze.get()[e]?.busy&&ze.get()[e]?.heldPick&&wr(e)}catch{if(kr!==t)return;Ue(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}kr===t&&ze.get()[e]?.busy&&Js(e,sE(ze.get()[e])?
2500:4e3)}}s(aE,"checkOpenRequests");function Js(e,t=1200){let n=kr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{aE(e,n)},t))}s(Js,"schedulePromptCheck");var ba={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function yc(e,t){let n=ze.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=ye(),o=bn(),i=s(()=>ye()===r&&bn()===o,"sameRoute"),l=!1,c=Symbol(),d=s(()=>ze.get()[e]?.openId===c,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),Ue(e,p=>({...p,game:t,openId:c,opening:!0,failure:null}));try{if(await Tp(),!u()||(await Sp(),
!u()))return;l=!0;let p=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let m=p?.session_id;m&&pn.set(m,e);let h=typeof p?.running=="boolean"?p.running:!!ze.get()[e]?.
busy,b=p?.pending??p?.info?.pending_submissions,g=Date.now(),y=vr(p?.messages,h,p?.display_messages),x=!h&&!n?.items?.length;if(Ue(e,w=>({...yr(w,p?.info),runtime:m,opening:x,unsettled:x,items:w.failedTurn?
[...y,...w.failedTurn]:y,reply:null,queued:qb(b,g),lost:xc(b),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?w.activity??"thinking":null,turnStartedAt:h?w.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;m&&h&&Js(e),_b(e);let S=Fb(e,t,m,y);for(let w of S)w.then(A=>{d()&&Ue(e,k=>({...k,items:Ub(k.items,A)}))});if(x){if(await zb(e,S),!d())return;Ue(e,w=>({...w,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:m}=Ae(p),h=l&&i()&&(p?.code===4007||/^session not found$/i.test(m.trim()));Ue(e,b=>({...b,opening:!1,unsettled:!1,failure:m,missing:h}))}}s(yc,"ope\
nBuildChat");async function xa(e){if(!ze.get()[e]?.opening){for(let[t,n]of pn)n===e&&pn.delete(t);Ue(e,pc),await yc(e)}}s(xa,"reopenBuildChat");async function Gp(e,t,n){await Tp();let r=await mb(n);if(Tt())
throw new Error(dn);let o=Bb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("Hermes did n\
ot return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==o.
provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return pn.set(c,l),Ue(l,u=>({...yr(u,d),runtime:c,title:e,items:[]})),
l}s(Gp,"createBuildChat");async function Jo(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Tt())return F.notify({kind:"warning",message:dn}),!1;if(!ze.get()[e]?.
runtime&&(await yc(e),Tt()))return F.notify({kind:"warning",message:dn}),!1;let d=ze.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await Pb(e):{ok:!0},p=ze.get()[e];if(i&&(p?.assetChange!==i||!dc(p)))return!1;
let m=Date.now(),h=!!p?.runtime,b=!!p?.lost?.length,g=!!p?.busy||b,y=Kb(),x={kind:"user",text:n,at:m,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};Ue(e,w=>({...w,busy:h&&!b,activity:h&&!b?"thinking":w.activity,turnStartedAt:h&&!b?w.busy&&w.turnStartedAt?w.turnStartedAt:m:w.turnStartedAt,lastEventAt:m,
failedTurn:null,items:[...bc(w).items,x]})),c?.();function S(w){let A={kind:"error",text:w};l||(A.resend={text:t,shown:n,attachments:r}),Ue(e,k=>{let v=Qs({...k,items:[...k.items,A]},"error");return{...v,
failedTurn:[{...x,followup:!1},A,v.items.at(-1)]}})}if(s(S,"failed"),!p?.runtime)return S("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return S("The model change \
did not go through, so the message was not sent."),!o;Js(e);try{let w=r.length?`${r.map(hb).join(`
`)}
${t}`:t,A=await ft("prompt.submit",{session_id:p.runtime,submission_id:y,text:w});g&&(A?.status==="queued"||A?.status==="streaming")&&Ue(e,k=>{let v=k.items.findIndex(B=>B.submission===y);if(v===-1)return k;
let E={...k.items[v],followup:!1},N=k.items.filter(B=>B.submission!==y);if(A.status==="queued")return{...k,items:N,queued:[...k.queued??[],E]};let C=N.findIndex((B,z)=>z>=v&&B.kind==="end"),K=C===-1?v:
C+1;return{...k,items:[...N.slice(0,K),E,...N.slice(K)]}})}catch(w){let{message:A}=Ae(w);return S(A),/not.?found|4007|unknown session/i.test(A)&&xa(e),!o}return!0}s(Jo,"sendBuildChat");async function Lp(e){
let t=ze.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Lp,"stopBuildChat");async function Yb(e){let t=ze.get()[e];if(!(!t?.runtime||t.resuming)){if(Tt()){F.
notify({kind:"warning",message:dn});return}Ue(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of xc(o)){if(Tt()){Ue(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:dn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Ue(e,l=>({...l,lost:[],resuming:!1})),i||await Jo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Ue(e,r=>({...r,resuming:!1,lostFailure:Ae(n).message}))}}}s(Yb,"resumeBuildChat");async function Fp(e,t,n){let r=ze.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ae(l).notLoaded)throw l;if((await ft(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ba[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Ue(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${Ae(l).message}`})}}s(Fp,"answerBuildPrompt");function $n(e){let t=pt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${Ae(n).message}`}))}s($n,"openInFullChat");var zp=s(e=>dc(e)&&!e.assetChange,"canSendAssetChange");async function Vb(e,t,n,r){if(!zp(ze.get()[e]))return!1;let o={path:r[0].path,text:n};Ue(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=ze.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Ll(o.path),Ue(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=ze.
listen(d);try{return c=await Jo(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(Vb,"sendAssetChange");async function Qb(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await be(eh,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ae(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ae(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Qb,"restoreProjectBuild");function Jb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ms,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(Jb,"BuildPill");var lE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Xb({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,m]=R(null),[h,b]=R(!1),g=I(null);gr(l,
g,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){m(null);return}let k=!0;return u(null),hc(n.id,r).then(v=>k&&u(v)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,x=[
...e].reverse().map(k=>({build:k,snapshot:gc(k,d),key:k.key})),S=x.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(x.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let v=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,N=k.reason==="before-restore"||Number.isFinite(k.backup?.at),C=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,K=new Date(C);(N||E&&!w.has(v))&&Number.isFinite(C)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${v}`,snapshot:{id:v},at:C,savedAt:lE.format(K),backup:N})}return x.push(...A.sort((k,v)=>v.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:g,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(D,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:k,snapshot:v,key:E,savedAt:N,backup:C})=>{let K=k===
y,B=k===S,z=!k||k.state!=="failed"&&!(B&&K&&n.state!=="changed"),T=v?.id===p?.snapshot.id&&v?.buildRef===p?.snapshot.buildRef,M=k?.title??(C?"Before-restore backup":"Saved snapshot"),P=k?`build #${k.n}`:
`${M.toLowerCase()} from ${N}`,U=k?[k.endAt?Bs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":B?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${N} · ${v.id}`:N;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(D,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:M}),a("small",{children:U})]}),p?.key===E?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${P}`,disabled:h||t||!T||!z,onClick:s(async()=>{b(!0);try{await i(v,P,k?.title)&&c(!1)}finally{b(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,z?a(Ot,{label:t?`Wait until ${Ke} finishes`:v?`Put the game back to ${P}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:s(()=>m({key:E,snapshot:v}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Xb,"BuildsMenu");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Nt,"watchSize");function Zb({game:e}){let[t,n]=dr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}s(Zb,"SwitcherThumb");function ex(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ke} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Ps[i.state]??Ps.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(ex,"switcherEntries");var Up=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ke} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),cE=s(e=>(Ps[e.state]??Ps.unbuilt)[1],"libraryWhen");function tx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=R(!1),[h,b]=R("menu");_(()=>{d&&(b(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[g,y]=R(""),[x,S]=R(null),w=I(null),A=I(null),k=e.filter(W=>W.key!==n),v=k.filter(W=>W.state?.waiting).length,E=k.filter(W=>W.state?.busy&&!W.
state?.waiting).length,N=k.some(W=>W.state?.unread),C=g.trim().toLowerCase(),K=C?t.filter(W=>W.title.toLowerCase().includes(C)):t,B=s(()=>{m(!1),b("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let W=s(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ie=s(Q=>{w.current&&!w.current.contains(Q.target)?B():x&&!Q.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),Y=s(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?S(null):h==="library"?(b("menu"),y("")):(B(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let re=W(),ee=re.indexOf(document.activeElement);Q.preventDefault(),re[(ee+(Q.key==="ArrowDown"?1:-1)+re.length)%re.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ie),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ie),window.removeEventListener("keydown",Y)}},[p,h,!!x]),_(()=>{if(p)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let W=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(W.find(ie=>ie.
getAttribute("aria-current")==="true")??W[0])?.focus?.()}},[p,h,x?.key]);let z=s(W=>{B(),o(W)},"pick"),T=s((W,ie,Y)=>{if(!W.stored)return;let Q=A.current?.getBoundingClientRect?.();S({key:W.key,x:Q?ie-
Q.left:16,y:Q?Y-Q.top:16})},"openMenuAt"),M=x?e.find(W=>W.key===x.key):null,P=M?f("div",{"aria-label":`${M.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:s(()=>{B(),i(M.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!M.
state?.busy,onClick:s(()=>{B(),M.pending?c(M.pending):l(M.game)},"onClick"),role:"menuitem",title:M.state?.busy?`Wait for ${Ke} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),
M.pending?"Discard":"Stop editing"]})]}):null,L=e.filter(W=>W.game).map(W=>W.title),O=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>z("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>b("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((W,ie)=>f("button",{"aria-current":n===W.key?"true":void 0,className:`cs-b-game${W.
state?.waiting?" wait":""}`,onClick:s(()=>z(W.key),"onClick"),onContextMenu:s(Y=>{W.stored&&(Y.preventDefault(),T(W,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(W.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let Q=Y.currentTarget.getBoundingClientRect();T(W,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Zb,{game:W.game}),
f("span",{className:"nm",children:[a("b",{children:W.title}),a("small",{children:W.sub})]}),Up(W.state),ie<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ie+1]}):null]},W.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{b("menu"),y("")},"onClick"),
type:"button",children:[a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(W=>y(W.target.value),"onChange"),onKeyDown:s(W=>{W.key==="Enter"&&K[0]&&(W.preventDefault(),z(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:g})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(W=>f("button",{className:"cs-b-game",onClick:s(()=>z(W.id),"onClick"),role:"menuitem",type:"button",children:[a(Zb,{game:W}),f("span",{className:"nm",children:[a("b",{children:W.
title}),a("small",{children:cE(W)})]}),a("span",{className:"go",children:"Start editing"})]},W.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),O?a("p",{className:"cs-b-sw-foot",children:O},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?B():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter(W=>W.state?.waiting).map(W=>W.title).join(", "),type:"button",children:`${v} needs you`}):E?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?H:q,P]}):null]})}s(tx,"BuildSwitcher");var jp=126,nx=560;function dE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(dE,"shelfOrder");function uE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(uE,"labelNote");function pE(e,t,n){let r=Math.max(1,Math.floor((e+26)/jp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(pE,"shelfFit");function rx({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,l]=R({width:5*jp,height:nx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*jp),height:p.clientHeight}),
"measure");return m(),Nt(m,p)},[]);let c=dE(e);if(!c.length||i.height<nx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,pE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Go,{game:p.game,label:`${p.title}, ${p.sub}`,note:uE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Up(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(rx,"CartShelf");var qp=Bt(new Set),wn=s(e=>et(qp).has(e),"useFlag");var wc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function ox(e,t,n){try{let r=await be(So,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:tt(r,"reach Discover")}}}s(ox,"discover");function fE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),ce(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(fE,"useGallery");function sx(e,t,n,r,o,i){let l=wn("discover_hosting"),[c,d]=R(!1),u=t?.github?.login,
p=t?.published?.commit,m=o&&c&&!!u,h=t?.card||e.card,b=m&&t.hasGallery,{gallery:g,loading:y,retry:x}=fE(e.id,u,b?p:null,n.verify),S=g?.listing||(n.commit&&n.commit!==p?null:n.listing),[w,A]=R(!1),[k,v]=R(
{}),[E,N]=R(null),C=e.rom?.sha256,K=E?.build===C?E?.answer:null,[B,z]=R(0),T=I(null);ce(()=>{u&&(T.current?.account!==u||T.current.commit!==p)&&(v({}),A(!1),T.current={account:u,commit:p})},[u,p]),ce(
()=>{o||(c&&r(),d(!1),v({}),N(null),A(!1))},[o]),_(()=>{if(!m)return;let W=!0;return ox("discoverCheck",e.id).then(ie=>{W&&N({build:C,answer:ie})}),()=>{W=!1}},[m,B,e.id,C]);function M(W){r(),v(ie=>({
...ie,...W}))}s(M,"edit"),ce(()=>{o&&!l&&(k.mirror||i?.mirror)&&M({mirror:!1})},[o,l,k.mirror,i?.mirror]);function P(W){d(W),N(null),M({rights:!1,mirror:!1})}s(P,"toggle");function U(){r(),N(null),z(W=>W+
1)}s(U,"recheck");let L=[...new Set([...g?.screenshots||[],...K?.screenshots||[]])],O=p?g?.screenshots||[]:L.slice(0,1),q={title:k.title??(S?.title||h?.title||e.displayTitle||e.title||K?.title||""),description:k.
description??(S?.description||h?.description||K?.description||h?.tagline||""),genre:k.genre??(S?.genre||h?.genres?.find(W=>wc.includes(W))||"Other"),screenshots:k.screenshots??O,rights:k.rights||!1,...l&&
k.mirror===!0?{mirror:!0}:{}},H=!y&&!w&&K?.ok&&!K.checks.some(W=>W.status==="failed")&&q.title.trim()&&q.title.length<=64&&q.description.trim()&&q.description.length<=500&&wc.includes(q.genre)&&q.screenshots.
length&&q.screenshots.length<=3&&q.rights;return{enabled:m,hosting:l,toggle:P,reading:w,setReading:A,edit:M,captured:L,local:K,recheck:U,listing:q,ready:H,loading:y,galleryError:!k.screenshots&&g?.error,
retry:x}}s(sx,"useListing");function vc(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=I(0),d=I(null),u=I(null);ce(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=_e(async(g,y)=>{let x=u.current,S=++x.started,w=x.renamed,A=await ox(g,e,y);return x!==u.current||(A.code==="REPO_RENAMED"&&S>x.
verified&&(x.renamed=S,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(x.verified=Math.max(x.verified,S)),S<x.renamed||!A.ok&&x.renamed!==w)?null:A},[e]);function m(){
if(d.current)return d.current;let g=h("discoverStatus",{},!0).finally(()=>{d.current===g&&(d.current=null)});return d.current=g,g}s(m,"checkStatus");async function h(g,y,x=!1){let S=++c.current;x||i(A=>g===
"discoverSubmit"?{busy:g,listing:y.commit===n?A.listing:null}:{...A,busy:g,error:null,backoff:0});let w=await p(g,{account:t,...y});if(S===c.current){if(!w||w.code==="REPO_RENAMED"){x||i(A=>({...A,busy:null}));
return}if(x&&(w.error||w.status===o.status&&w.number===o.number)){i(A=>({...w.error?A:{...w,listing:w.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>w.error?{...A,busy:null,error:w.
error,failed:g}:{...w,listing:w.listing||A.listing})}}s(h,"run");let b=s(()=>h("discoverStatus"),"refresh");return _(()=>(l||(i({}),t&&n&&b()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:b,
checkStatus:m,verify:p,submit:s(g=>h("discoverSubmit",{rights:!0,...g?{commit:g}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(vc,"useSubmission");var mE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Wp({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Wp,"Rights");function kc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:m,error:h,busy:b,number:g,feedback:y,url:x,listing:S,failed:w}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(m),k=!!g&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),v=k&&c===g;Ml(A&&!b&&!v&&(!h||w==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=w===
"discoverSubmit",C=!r&&m==="changesRequested",K=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),B=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",z={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function T(M){p(!1),d(M)}return s(T,"choose"),!o&&!h&&!b&&(!m||m==="none"&&!S)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",z[b]||mE[m]||(N?"Submission failed":"Status unavailabl\
e")]}),x&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(x)?f(Ut,{ctx:e,href:x,children:["#",g]}):null,f("button",{type:"button",disabled:!!b,onClick:()=>{T(null),t.refresh()},children:[
a(D,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!b&&v?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",g,"?"]}),a("button",{type:"button",onClick:()=>T(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{T(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!b&&K&&c==="submit"?f(qe,{children:[f("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(Wp,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>T(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{T(null),t.submit(i)},children:"Confirm submission"})]})]}):!b&&(C||N||K||k)?f("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:l,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?f("button",{type:"button",onClick:()=>T(
"submit"),children:[B," v",n]}):null,k?a("button",{type:"button",onClick:()=>T(g),children:"Withdraw"}):null]}):null]})}s(kc,"DiscoverStatus");function hE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=vc(t,n.account,n.commit,n.submission);return wn("discover")?a(kc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(hE,"SubmissionResult");function ix({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(hE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,f("div",{className:"cs-share-ac\
tions",children:[i.url?a(Ut,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{ln(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(j,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(ix,"ShareResult");var Hp="gameJobs",ya=he(null),Sc=new Set,io=he({}),Ac=new Map,$p=0,Xo=he(0),gE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},co=s(e=>gE[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function ax(e){for(let[n,r]of Object.entries(e.storage.get(Hp,{})??{})){let o=io.get()[n];if(o&&!it(o))continue;
let i=lx(r?.method,r?.params??{});i&&Bu(i,n)&&cx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Ec(e,n.
payload)}),t("plugin.hermretro.updates",()=>Xo.set(Xo.get()+1)))}s(ax,"watchJobs");function Ec(e,t){let n=io.get()[t.id];n&&!it(n)||(io.set({...io.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(Xo.set(
Xo.get()+1),Vp(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),bE(t),xE(e,t)))}s(Ec,"record");function bE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Zn("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Zn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(bE,"removed");function xE(e,t){ao(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&lo(e,t.id))}s(xE,"settle");function ao(e){return ya.get()===null&&ya.set(e.storage.get(Hp,{})??{}),ya.get()}s(ao,"started");function Yp(e,t){e.storage.set(Hp,t),ya.set(
t)}s(Yp,"keep");function lo(e,t){let{[t]:n,...r}=ao(e);Vp(t,!1),Yp(e,r)}s(lo,"forget");function vn(e){return ao(e),oe(ya)}s(vn,"useStarted");function lx(e,t){if(e===Ci)return t.updateId;if(e===ws)return t.
id;if(e===Gt)return t.holder}s(lx,"swapTarget");function cx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!($p||r||Sc.has(n))){r=!0;try{let i=await be(Hd,{ids:[n]});if(!Ac.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Ec(e,l):dx(e,n)}catch{}finally{r=!1}}},2e3);Ac.set(n,{id:t,stop:o})}s(cx,"followSwap");function Vp(e,t){let n=Ac.get(e);n&&(Ac.delete(e),n.stop(),Hi(n.id,
e,t))}s(Vp,"endSwap");function dx(e,t){Vp(t,!0),lo(e,t)}s(dx,"lostSwap");async function Ht(e,t,n){let r=Xn(),o=lx(t,n);if(o){let l=ye(),c=await Mu(o,r);if(c)return{error:c};if(l!==ye())return Hi(o,r,!1),
{error:"The connection changed. Try again."};cx(e,o,r)}Yp(e,{...ao(e),[r]:{method:t,params:n}}),Sc.add(r);let i;try{i=await be(t,{...n,requestId:r})}catch(l){return l instanceof Ln||Ae(l).notLoaded?(lo(
e,r),{error:tt(l,"install games")}):{requestId:r}}finally{yE(e,r)}return i?.ok===!0&&i.job?(Ec(e,i.job),{job:i.job}):(lo(e,r),{error:i?.error||"The change could not start."})}s(Ht,"startJob");function yE(e,t){
Sc.delete(t);let n=ao(e)[t];n&&Yp(e,{...ao(e),[t]:{...n,sentAt:Date.now()}})}s(yE,"sent");function wE(e,t,n){return!Sc.has(t)&&(ao(e)[t]?.sentAt??0)<n}s(wE,"couldSee");function Ar(e,t,n){let r=Le(),o=oe(
io),i=oe(Xo),l=vn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>($p++,()=>{$p--}),[]);let u=we({queryKey:[$,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await be(Hd,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(g=>g.id)),m=u.data.askedAt??0,h=s(g=>!p.has(g)&&wE(e,g,m),"gone");for(let g of u.data.jobs)Ec(e,g);for(let g of Object.keys(ao(e)))h(g)&&dx(e,g);let b=Object.values(
io.get()).filter(g=>it(g)&&h(g.id));b.length&&(io.set(Object.fromEntries(Object.entries(io.get()).filter(([g])=>!b.some(y=>y.id===g)))),Xo.set(Xo.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Ar,"useJobs");function uo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(uo,"jobFor");var Cc=s(e=>"data:image/png;base64,"+e,"png");async function vE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Cc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(vE,"readScr\
eenshot");function kE({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let b=await Promise.all(h.map(vE));if(!t.current)return;let g=[...i,...b];if(new Set(
g).size!==g.length)throw new Error("Choose different screenshots.");l({screenshots:g})}catch(b){r(b.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(D,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let b=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||
!b&&i.length===3,"aria-label":"Screenshot "+(h+1)+(b?", selected "+b:""),"aria-pressed":!!b,onClick:()=>p(m),children:[a("img",{alt:"",src:Cc(m)}),b?a("span",{children:b}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(kE,"Screenshots");function AE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(D,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(D,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(AE,"Checks");function ux({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=I(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:wc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(kE,{editor:e}),a(AE,{local:i,recheck:l}),a(Wp,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&f("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(ux,"DiscoverListing");function px({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),f("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Cc(n)}),f("div",{children:[a("h3",{children:e.
title}),f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Cc(i)},l))})]})}s(px,"DiscoverPreview");function wa({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(qe,{children:[a("cod\
e",{children:o}),a(tl,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(qe,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ut,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(qe,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ut,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(wa,"GithubSetup");function Kc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=I(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(qe,{children:[a(D,{name:"\
link-external",size:r?14:13}),"Share"]});return f(qe,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(bt,{open:o,onOpenChange:i,children:a(KE,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Kc,"ShareButton");function fx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(fx,"size");function Qp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(D,{name:l,size:14}):null,i]},o))})}s(Qp,"Choices");function Sr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Sr,"Row");function SE({game:e,report:t,github:n}){let r=an(e,!0),o=Po(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&fx(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(zt,{disabled:!0,
image:r,title:l}):a(D,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(D,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),"No GitHub access"]})]})}s(SE,"GameSummary");function Jp(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(Jp,"setupProblem");function EE({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Sr,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",fx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(EE,"ReviewDetails");var CE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function KE({ctx:e,game:t,close:n,
opener:r}){let o=Ar(e,"share",[t]),i=vn(e),[l,c]=R(()=>Object.keys(i||{}).find(se=>i[se].params.id===t.id&&[So,tr].includes(i[se].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===tr?
"publish":"export")),m=u==="publish",[h,b]=R(()=>["ready","unchecked"].includes(t.state)),[g,y]=R(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[x,S]=R(null),[w,A]=R(!1),[k,v]=R(
null),[E,N]=R(!1),[C,K]=R(""),[B,z]=R(null),T=B!==null,[M,P]=R(0),[U,L]=R(null),O=I(0),q=s(()=>P(se=>se+1),"refresh"),H=!!(l&&(!d||it(d))),W=["installCli","installGit"].includes(d?.kind),ie=d?.result&&
!W?d.result:x?.settled?x:null,Y=m&&x?.github?.signedIn?x.github.login:null,Q=wn("discover"),re=vc(t.id,Q&&!ie?Y:null,x?.published?.commit),ee=sx(t,x,re,de,Q,U),te=Y&&ee.enabled?ee.listing:null;_(()=>{
d?.state==="failed"?(L(null),K(d.error?.error||"Try again."),c(null),A(!1),S(se=>U&&se?{...se,review:null}:null)):W&&d?.state==="succeeded"?(c(null),q()):l&&!d&&!i?.[l]&&(L(null),c(null),A(!1),S(null),
K("Connection lost. Check the destination before retrying."))},[l,d,i,W]);async function me(se){let Ve=++O.current;z("review"),K("");try{if(m&&!se){let Te=await be(tr,{action:"status"});if(Ve!==O.current)
return;if(!Te?.ok)throw new Error(Te?.error||"Could not check GitHub setup.");if(v(Te),!Te.git||!Te.gh){S(null);return}}let Ze=se&&te?{...te,title:te.title.trim(),description:te.description.trim()}:null,
Ne=await be(So,{...g,id:t.id,kind:u,action:"review",...Ze?{account:Y,discover:Ze}:{}},Ze?12e4:void 0);if(Ve!==O.current)return;if(!Ne||Ne.error){K(Ne?.error||"Could not review the game."),S(Te=>Te&&{...Te,
review:null});return}let Qe=Ne.warnings?.some(Te=>Te.code==="ROM_OMITTED"),Ge=Ne.blocking?.some(Te=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(Te.code));if(Ne.rom?b(!0):(Qe||Ge)&&b(!1),
!m&&!M&&!se&&g.mode==="source"){let Te=Ne.blocking?.some(mn=>mn.code==="NO_SOURCE");if(Te||g.format==="zip"&&Qe){y(Te?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),q();return}}m&&Ne.blocking?.
some(Jp)?N(!0):m&&Ne.github?.signedIn&&N(!1),S(Ne),L(se&&Ne.review?Ze:null),A(!!(se&&Ne.review&&(!ee.enabled||Ze)))}catch(Ze){Ve===O.current&&K(tt(Ze,"review the game"))}finally{Ve===O.current&&z(null)}}
s(me,"review"),_(()=>(l||me(!1),()=>{O.current+=1}),[u,M]);function de(){O.current+=1,L(null),z(se=>se==="review"?null:se),K(""),A(!1),S(se=>se&&{...se,review:null,blocking:[],warnings:[],manifest:null,
removed:[]})}s(de,"invalidate");function G(se,Ve){se==="account"?(ee.toggle(!1),S(null)):de(),y(Ze=>({...Ze,[se]:Ve,...se==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","b\
ump"].includes(se)&&q()}s(G,"change");function Z(){N(!1),S(se=>se&&{...se,blocking:se.blocking?.filter(Ve=>!Jp(Ve))}),q()}s(Z,"signedIn");function V(se){se!==u&&(ee.enabled&&ee.toggle(!1),L(null),S(null),
v(null),N(!1),A(!1),p(se))}s(V,"tab");async function ke(se){if(U&&!Q)return;z(se),K("");let Ve=se!=="confirm",Ze=await Ht(e,Ve?tr:So,Ve?{action:se,id:t.id}:{action:se,id:t.id,kind:u,review:x.review,...U?
{submit:!0}:{}});z(null),Ze.error?(L(null),K(Ze.error),A(!1),S(Ne=>U&&Ne?{...Ne,review:null}:null)):c(Ze.job?.id||Ze.requestId)}s(ke,"begin");function ge(){ee.toggle(!0),c(null),S(null),y({account:ie.
account,mode:ie.mode||g.mode,format:g.format,destination:g.destination,name:g.name}),q()}s(ge,"editPublished");async function $e(){try{let se=await be(So,{action:"cancel",id:t.id,requestId:l});se?.ok||
K(se?.error)}catch(se){K(tt(se,"cancel sharing"))}}s($e,"cancel");async function pe(){let se=await e.os.pickOpenPath({directories:!0,title:"Export destination"});se&&G("destination",se)}s(pe,"browse");
function Se(se,Ve,Ze,Ne){let Qe=(w&&Ve!=="bump"?Ze:g[Ve])??Ze??"",Ge=Ve==="changes"&&kt;return a(Sr,{name:Ge?se+" *":se,children:Ve==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":se,value:Qe,onChange:Te=>G(Ve,Te.target.value)}),f("button",{type:"button",onClick:()=>{pe()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):w?a("strong",{children:Qe}):
Ne?a("select",{"aria-label":se,value:Qe,onChange:Te=>G(Ve,Te.target.value),children:Ne.map(Te=>a("option",{value:Te,children:Te},Te))}):a("input",{"aria-label":se,value:Qe,required:Ge,maxLength:Ve==="\
changes"?300:void 0,onChange:Te=>G(Ve,Te.target.value)})})}s(Se,"field");let ae=x?.manifest,le=h?"Game + Source":"Source only",Ce=[...new Set([x?.github?.login,...k?.accounts||[]].filter(Boolean))],Je=x?.
blocking||[],Xe=m&&k&&(!k.gh||!k.git||E),Ye=Xe?Je.filter(se=>!Jp(se)):Je,ne=x?.warnings?.find(se=>se.code==="PUBLIC_HISTORY"),xe=(x?.warnings||[]).filter(se=>se.code!=="PUBLIC_HISTORY"),Fe=x?.repo?.state===
"missing"?"Create & publish":x?.published?"Publish update":"Publish",Ie=g.format==="zip"?"Export ZIP":"Export folder",De=x?.review&&(!m||w)&&(!U||Q),rt=m&&Y&&!w,kt=!!rt&&(!te||!!x.published),fe=T||kt&&
!g.changes?.trim()||rt&&te&&!ee.ready||m&&Q&&["discoverSubmit","discoverWithdraw"].includes(re.busy),wt=H||B==="confirm";function Ee(se){r.current?.isConnected&&(se.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Ee,"restoreFocus"),f(xt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Ee,children:[f(mt,{className:"c\
s-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!ie&&!wt?f(qe,{children:[a(Qp,{label:"Destination",value:u,change:V,choices:[["export","Export","desktop-download"],
["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),ie?a(ix,
{onEdit:ge,ctx:e,result:ie,close:n,game:t.id}):wt?f("div",{className:"cs-share-result",role:"status",children:[CE[d?.step]||"Connecting…",d&&!W&&["starting","checking"].includes(d.step)?a(j,{variant:"\
outline",onClick:()=>{$e()},children:"Cancel"}):null,C]}):f(qe,{children:[f("div",{className:"cs-share-body",children:[a(SE,{game:t,report:x,github:m}),a(Sr,{name:"Contents",children:w?a("strong",{children:g.
mode==="source"?le:"Game only"}):a(Qp,{label:"Contents",value:g.mode,change:se=>G("mode",se),choices:[["source",le],["game","Game only"]]})}),ae?a(Sr,{name:"ROM",children:a("code",{children:x.rom||"No\
t included"})}):null,m?Xe?f(qe,{children:[k.git&&k.gh&&Ce.length?a(Sr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:se=>G("account",se.target.value),children:[a("option",
{value:"",disabled:!0,children:"Choose account"}),Ce.map(se=>a("option",{value:se,children:se},se))]})}):null,a(wa,{ctx:e,setup:k,install:ke,refresh:Z})]}):x?.github?.signedIn?f(qe,{children:[Ce.length>
1&&!w?Se("Account","account",x.github.login,Ce):f(Sr,{name:"Account",children:["@",x.github.login]}),x.published||w?a(Sr,{name:"Repository",children:a("code",{children:x.repo.name})}):Se("Repository",
"repo",x.repo.name),Se("License","license",x.licence,x.licenses),Se("Copyright","copyright",x.copyright),x.published?Se("Version bump","bump","patch",["patch","minor","major"]):null,Se("Changelog","ch\
anges",x.changes||g.changes),Q&&!w&&x.published?a(kc,{ctx:e,submission:re,version:x.published.version,commit:x.published.commit,editing:ee.enabled,onEdit:()=>ee.toggle(!0)},Y):null,Q&&(w?U&&a(px,{listing:U,
report:x}):a(ux,{editor:ee})),x.published?f("details",{children:[a("summary",{children:"Publish history"}),[x.published,...x.published.history||[]].map(se=>a(Sr,{name:"v"+se.version,children:f("code",
{children:[se.commit.slice(0,8)," · ",se.source?"Source":"Game only"]})},se.commit))]}):null]}):null:f(qe,{children:[a(Sr,{name:"Format",children:a(Qp,{label:"Format",value:g.format,change:se=>G("for\
mat",se),choices:[["folder","Folder"],["zip","ZIP"]]})}),Se("Destination","destination",x?.destination),Se("Name","name",x?.name)]}),C?a("div",{role:"alert",children:C}):null,Ye.map((se,Ve)=>a("div",{
role:"alert",children:se.message},Ve)),ne?a("div",{className:"cs-share-warn",children:ne.message}):null,x?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this vers\
ion (",x.removed.length,")"]}),x.removed.map(se=>a("div",{children:se},se))]}):null,ae||xe.length?a(EE,{files:ae,changed:m&&x.changed,warnings:xe}):null]},u+w),f("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:w?()=>A(!1):n,children:w?"Back":"Cancel"}),Xe?a("button",{type:"button",disabled:T,onClick:q,children:"Check again"}):f("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!fe,onClick:()=>De?void ke("confirm"):void me(!0),children:[a(D,{name:m?"cloud-upload":"desktop-download",size:15}),T?"Checking…":De?U?"Publish & submit":m?Fe:Ie:te?"Preview listing":
m?"Review upload":"Review export"]})]})]})]})}s(KE,"SharePanel");var mx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${je};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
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
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${je};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var hx=mx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
kground:color-mix(in
srgb,black 58%,transparent)}:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto 50%;transla\
te:-50%
-50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-\
bg-editor)
70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0}.cs-share .cs-share-head\
er{
align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share .cs-share-header .cs-share-heading,.cs-\
share
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${je};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${J};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${je};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${J};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${J};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${je};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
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
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${je};letter-spacing:.015em;padding:0 19px;\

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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var gx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
font:700 20px/1 ${je};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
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
text-overflow:ellipsis;white-space:nowrap}`;var bx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var ka=new Map,NE=hn();function va(e){clearTimeout(ka.get(e)?.timer),ka.delete(e)}s(va,"forget");function xx(e){let t=NE(e,()=>ka.forEach((r,o)=>va(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of ka)
rn(o.owner,null,o.revision)?ye().key===o.owner.key&&(va(r),Hn("cancel",{session:r},o)):va(r)},"resume");t.add(gn.listen(n)),t.add(dt.listen(n))}s(xx,"watchDeviceCleanup");async function Hn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await be(ys,o,r);if(!rn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,ys,o,r);
if(e==="cancel"&&ye().key!==n.owner.key){let{session:i}=t;return va(i),ka.set(i,{target:n,timer:setTimeout(()=>va(i),12e4)}),{ok:!1}}return await F.request(ys,o,r)}catch(o){return{ok:!1,error:tt(o,"in\
stall on your Chromatic")}}}s(Hn,"askDevice");var Xp=he(0),Zp=he(0),Aa=new Map,RE=["scanning","dispatching","flashing"],BE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},ME=s(
()=>Xp.set(Xp.get()+1),"followFlashes"),yx=s(()=>Zp.set(Zp.get()+1),"forgetDeviceStatus");function wx(e){e?.requestId&&Aa.set(e.requestId,In(e)?"following":"told"),ME()}s(wx,"followFlash");var In=s(e=>!!e&&
e.phase!=="settled","writing");function Nc(e){return In(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":BE[e?.outcome]??null}s(Nc,"flashLabel");function vx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(vx,"tell");function PE(e){for(let t of e){let n=Aa.get(t.requestId);In(t)?n!=="told"&&Aa.set(t.requestId,"following"):n==="following"&&(Aa.set(t.requestId,"told"),vx(t))}}s(PE,
"observe");function ef(e){let t=Le(),n=oe(Xp),r=oe(Zp),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=we({queryKey:[$,"deviceInstall",r],queryFn:s(()=>Hn("status"),"queryFn"),enabled:n>
0||o.some(In),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(In)||RE.includes(p?.session?.state)||o.some(In)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{PE(l),l.some(u=>u.phase==="\
settled"&&Aa.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Hn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&vx(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(ef,"useDeviceOps");function kx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(kx,"Art");function Ax({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{ln(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Ax,"GamesFolder");var Er=he(null);function Sx(){let e=oe(Er),t=oe(gn),n=oe(dt);return _(()=>{e&&e===Er.get()&&!nt(e.target)&&Ea()},[e,t,n]),e&&nt(e.target)?e:null}s(Sx,"useFlash");var TE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function Bc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?TE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(Bc,"installBlocked");var Rc=s(e=>Er.get()===e&&nt(e.target),"current");function Xs(e,t){let n={...e,...t};return Er.set(n),
n}s(Xs,"show");async function Sa(e,t,n){if(!nt(n))return;let r=Xs({surface:t,game:e,target:n},{step:"finding"}),o=await Hn("devices",{game:e.id},n,12e4);if(!Rc(r)){o.session&&Hn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?Xs(r,{step:"none",diagnostics:o.diagnostics??[]}):(Er.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=Xs(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await tf(l,i[0].choice)}s(Sa,"startFlash");
async function tf(e,t){if(!Rc(e))return;let n=Xs(e,{step:"reading"}),r=await Hn("confirm",{session:e.session,choice:t},e.target);if(Rc(n)){if(r.ok!==!0){Ea(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}Xs(n,{step:"confirm",facts:r})}}s(tf,"chooseDevice");async function Ex(e){if(!Rc(e))return;let t=Xs(e,{step:"sending"}),n=await Hn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Er.get()===t&&Er.set(null),nt(e.target)&&(wx(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(Ex,"confirmFlash");function Ea(){let e=Er.get();
!e||e.step==="sending"||(Er.set(null),e.session&&Hn("cancel",{session:e.session},e.target))}s(Ea,"closeFlash");var _E=36e5,Mc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Pc=s(e=>!e?.local&&Mc(e?.origin),"fromDiscover");function Cx(e){let t=wn("discover"),n=Le();we({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await be(sh,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:_E,refetchOnWindowFocus:!1,retry:!1})}s(
Cx,"useUpdateCheck");function Kx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(Kx,"updateLabel");var Rx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Nx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function IE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:jt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>Xt(e,t,Cu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>Xt(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>Xt(e,t,Ns(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ke}\
 shows it beside the chat when it is built.`,run:s(()=>Xt(e,t,Ns(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(IE,"prim\
aryAction");function DE(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(DE,"changeRows");function OE({title:e,children:t}){let n=I(
null);return ce(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(OE,"GameMenu");function GE({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[b,g]=R(!1),[y,x]=R(!1),S=I(null),w=I(
null),A=t.displayTitle||t.title,k=IE(e,t,m),v=!["failed","unbuilt","romChanged"].includes(t.state),E=t.card??null,N=n?.cover??t.cover,C=E?.complete&&(t.imageVersion?N:!0),K=!jt(t),B=K&&t.section!=="do\
wnloaded",z=Bc(t,{busy:r});_(()=>{if(!b)return;if(r){g(!1);return}let O=s(()=>[...w.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(W=>{w.current&&!w.current.contains(
W.target)&&g(!1)},"onDown"),H=s(W=>{if(W.key==="Escape")g(!1),S.current?.focus();else if(W.key==="ArrowDown"||W.key==="ArrowUp"){let ie=O(),Y=ie.indexOf(document.activeElement);W.preventDefault(),ie[(Y+
(W.key==="ArrowDown"?1:ie.length-1))%ie.length]?.focus?.()}},"onKey");return O()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",H),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",H)}},[b,r]);let T=s(async O=>{g(!1),x(!0);try{await O()}finally{x(!1)}},"run"),M=s((O,q,H,{disabled:W=!1,why:ie,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:W,onClick:s(()=>{T(H)},"onClick"),role:"menuitem",title:ie,type:"button",children:[a(D,{name:O,size:13}),a("span",{children:q}),ie&&W?a("em",{children:ie}):null]},q),"item"),P=s(
()=>(S.current?.focus({preventScroll:!0}),ln(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...DE(e,t,i,M,o),t.state==="changed"&&t.webExport?
M("play","Play last build",()=>m(t.id)):null,v?M("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!z,why:z??void 0}):null,l?.outcome==="unknown"&&u?M("question","Check",()=>u(t)):null,K&&
!B?M("comment-discussion","Open its chat",()=>Xt(e,t)):null,K&&!C&&h?M("sparkle",N?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?M("folder-opened","Show in folder",P):null,p?M("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Yr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:M}},"more")].filter(Boolean),L=k.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:w,onBlur:s(O=>{O.relatedTarget&&!O.currentTarget.contains(O.relatedTarget)&&g(!1)},"onBlur"),children:[a(Ot,{label:k.title,children:f("button",
{className:`main ${L}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{T(k.run)},"onClick"),type:"button",children:[!B||v?a(D,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:S,"aria-expanded":b,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${L}`,disabled:r,onClick:s(()=>g(!b),"onClick"),type:"button",children:a(D,{name:b?"chevron-up":"chevron-down",size:16})}),b&&!r&&a(
OE,{title:A,children:U})]}),B&&!k.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>Xt(e,t),"onClick"),type:"button",children:[a(D,{name:"edit",size:14}),"Edit"]}),a(Kc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(GE,"GameActions");function LE({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(LE,"LayoutTag");function FE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(FE,"DuplicateTag");var zE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function UE({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),co(t)]});let o=Nc(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return In(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",Kx(e.install.update)):o?i(zE[n.outcome]??"bad",o):null}s(UE,"ChangeTag");function Bx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let m=wn("discover")||!Pc(t.install),[h,b,g]=dr(t),y=t.displayTitle||t.title,x=t.card??null,S=x?.tagline||x?.description,w=it(n)||
In(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!w,[v,E]=Nx[t.state]??(t.state==="unchecked"?[]:Nx.unbuilt),N=E?Eu(t,{kind:!1}):[],C=N[N.length-1];return f("article",{className:"cs-g\
card",children:[a(zt,{disabled:!k,image:b,imageRef:h,pending:g,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.
genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:N.join(" · "),children:[E?f("span",{className:`cs-gst ${v}`,children:[a("i",{}),E]}):
null,a("span",{children:C}),a(UE,{deviceOp:o,game:t,job:n,canUpdate:m}),a(LE,{layout:t.layout}),a(FE,{folders:t.duplicateId})]})]}),a(GE,{ctx:e,game:t,image:b,busy:w,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(Bx,"GameCard");var po=he(null),jE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Px(e){let t={
game:e,plan:null};po.set(t);let n;try{n=await be(Ei,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:tt(r,"delete games")}}if(po.get()===t){if(n?.ok!==!0){po.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}po.set({game:e,plan:n})}}s(Px,"askDelete");var Mx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function qE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:jE[e.code]??"Not now"}s(qE,"why");function Tx({ctx:e}){let t=oe(po),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{po.
set(null);let c=await Ht(e,Ei,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=qE(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Mx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Mx(l.part,
n.choices.length===1)},l.part)}):[];return a(bt,{open:!!t,onOpenChange:s(l=>{l||po.set(null)},"onOpenChange"),children:t?f(xt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(Dt,{children:[...i,a(j,{onClick:s(()=>po.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Tx,
"DeleteDialog");var _x=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function WE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(WE,"lastFlashedLine");function Tc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Tc,"Fact");function _c({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(_c,"Notes");function $E(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(_c,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{tf(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:_x(t)},t.choice))}),a(_c,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Tc,{label:"Version",value:t.version??"—"}),a(Tc,{label:"Device",value:_x(t.device)}),
a(Tc,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(Tc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:WE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(_c,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(_c,{diagnostics:e.diagnostics})]})}s($E,"body");function HE(e){let t=a(j,{disabled:e.step==="sending",onClick:Ea,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{Sa(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{Ex(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(HE,"actions");function nf({surface:e}){let t=Sx(),n=!!(t&&t.surface===e);return a(bt,{open:n,
onOpenChange:s(r=>{r||Ea()},"onOpenChange"),children:n?f(xt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),$E(t),a(Dt,{children:HE(
t)})]}):null})}s(nf,"FlashDialog");var YE=64*1024*1024,rf=192*1024;function Ix(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Ix,"selected");function of(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>VE(t);let n=Ix(e.files);return()=>n}s(of,"gameDrop");async function VE(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(VE,"folderFiles");async function QE(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(QE,"encode");async function Dx(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:b})=>h+b.size,0);if(l>YE||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await be(er,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:b}of o)for(let g=0;g<h.size||g===0;g+=rf){if(!n())return null;let y=h.slice(g,g+rf);(u+y.size>rf||
d.length>=64)&&await m(),d.push({path:b,offset:g,data:await QE(y)}),u+=y.size}return d.length&&await m(),n()?await be(er,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&be(er,{action:"discard",requestId:t}).catch(()=>{})}}s(Dx,"transferFiles");function Ox({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(Ix(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(of(i.dataTransfer)())},children:[!t&&a(D,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(qe,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(D,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(D,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Ox,"Import");function JE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(JE,"blocker");var XE=60,Gx=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function ZE(e,t){return[...e].length>XE?"Too long":t.some(n=>Gx(n)===Gx(e))?"Taken":null}s(ZE,"titleBlocker");var eC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function sf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(sf,"List");function tC({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(sf,{items:[...e.deleted,...n?[eC(n,"chat")]:[]],title:"Deleted"}),a(sf,{items:e.replaced,title:"Replaced"}),a(sf,{items:e.added,title:"Added"})]})}
s(tC,"Changes");function Lx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=R(()=>new Set);_(()=>m(new Set),[e]),_(()=>xs("game\
s.removed",A=>{A?.left&&m(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),b=s(A=>{i(null),n(A)},"choose"),g=s(async()=>{let A={plan:null};i(A);let k;try{k=await be(Ei,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:tt(v,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===A?{plan:k}:v)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${l.title}`})},"head"),a(Dt,{children:[a(j,{onClick:s(()=>{g()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=s(()=>{let A=u?JE(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${l.title}?`})},"head"),u?a(tC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(Dt,{children:[a(j,{disabled:!u||
!!A,onClick:s(()=>b({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=ZE(A,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),v=!!A&&!k,E=s(()=>{v&&b({choice:"rename",holder:l.id,title:A})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(nl,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),E())},"onKeyDown"),value:o.title},"\
title"),a(Dt,{children:[a(j,{disabled:!v,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(bt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(xt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():x(),"shown")()}):null})}s(Lx,"ConflictDialog");var Cr="game+source",Fx=s(e=>e.version&&"v"+e.version,"version"),lf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),zx=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),af=s(e=>e.filter(Boolean).join(" · "),"join"),Ic=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Ux({game:e,library:t}){let n=Po(),
r=an(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(zt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Ux,"Cart");function Zo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Zo,"Row");function jx({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Ux,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:af([e.author,Fx(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:af([zx(e),lf(e),e.licence])})]})]})}s(jx,"Hero");function nC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return f(qe,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Ic(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Ic(o.size)})]},o.path))}):
null]})}s(nC,"Files");function qx({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Cr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Cr]?.ok&&!d))],b=[...new Set(h.map(y=>y.message))],g=l.url.startsWith("https://github.com/");return f(qe,{children:[f("div",{className:"\
dl-origin",children:[a(D,{name:u?"file-zip":g?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(jx,{game:e}),m.length?a(Zo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(Zo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",Ic(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Cr&&e.project?a(Zo,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(Zo,{name:g?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(D,{name:"shield",size:15}),g?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Cr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(nC,{report:p}),b.length?a("ul",{className:"cs-dl-findings",children:b.map(y=>a("li",{children:y},y))}):null]})}s(qx,"PackageDetails");function Wx({answer:e,mode:t,
result:n}){let r=t===Cr;return f("div",{className:"dl-hero",children:[a(Ux,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:af([Fx(e),r?lf(e):zx(e),Ic(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(Wx,"Ready");function $x({game:e,approval:t}){return f(qe,
{children:[a(jx,{game:{...e,...t},library:e}),a(Zo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Zo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Zo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:lf(t)})}),f("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s($x,"BuildDetails");function rC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(rC,"origin");var Hx=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Yx=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Ca({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}s(Ca,"Primary");function Vx({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=R(()=>rC(t.game)),[h,b]=R(null),[g,y]=R(null),[x,S]=R(null),[w,A]=R(
"game"),[k,v]=R(!1),[E,N]=R(null),[C,K]=R(null),[B,z]=R(!1),[T,M]=R(!1),[P,U]=R(null),[L,O]=R(t.build?t.game:null),[q,H]=R(null),W=I(0),ie=vn(e),Y=r[P],Q=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,re=Hx(x),ee=o.find(fe=>fe.id===(re?.id??x?.conflict?.holder.id)),te=Object.values(r).find(fe=>fe.kind==="install"&&fe.game===x?.id&&it(fe)),me=T||it(Y)||!!(P&&!Y&&ie[P]),de=me||!!te||ee&&it(uo(r,
ee)),G=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),Z=re&&re.commit===x.commit&&(x.local||re.ref===x.source.ref)&&re.mode===w,V=Z&&(re.repair??ee?.install?.repair),ke=Z&&!V,ge=u?"Import":
"Download",$e=w==="game"?"game":x?.rom?"game + source":"source",pe=V?"Restore ROM":ke?"Installed":re?.mode===w?"Update":ge+" "+$e,Se=Q&&!L,ae=Q?.playable===!0,le=L?"Allow build?":Se?(ae?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function Ce(){W.current++,v(!1),N(null),S(null),b(null),y(null),K(null),U(null),l(null)}s(Ce,"reset");async function Je({selection:fe,access:wt=null,
build:Ee,chooseAccount:se=!1}={}){Ce();let Ve=W.current,Ze=s(()=>Ve===W.current,"active");v(!0),b(wt);try{if(se){let Ge=await be(er,{action:"accounts"});if(!Ze())return;Ge?.accounts?.length?y(Ge.accounts):
K({message:Ge?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Ne=Ee?{action:"buildPreview",id:Ee.id}:{previewLink:p.trim(),...wt?{account:wt}:{}},Qe=fe?await Dx(fe,Xn(),
Ze,N):await be(er,Ne,66e4);if(!Ze())return;if(Qe?.ok)if(Ee)H(Qe.approval);else{let Ge=Hx(Qe),mn=t.source&&Ge&&Ge.id===t.game.id&&!Qe.local?Cr:Ge?.mode??Cr;A(Qe.modes[mn]?.ok?mn:Qe.modes.game?.ok?"game":
Cr),S(Qe),l(Qe.id)}else{let Ge=Ne.previewLink&&Ne.previewLink.length<=2048&&Qe?.code==="BAD_PARAMS";K({message:Ge?"Reload HermRetro to preview this game.":Yx(Qe),code:Qe?.code})}}catch(Ne){Ze()&&K({message:fe?
Ne.message:tt(Ne,"read game links")})}finally{Ze()&&v(!1)}}s(Je,"preview"),_(()=>(t.build?Je({build:t.game}):t.drop?Je({selection:t.drop()}):p&&Je(),()=>{W.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!Q||L))&&n()},[Y?.state]);async function Xe(fe){if(me)return;if(!L&&x.conflict&&!fe){z(!0);return}z(!1),M(!0),K(null);let wt=L?{action:"build",id:L.id,approval:q}:{reviewedSource:x.
source,commit:x.commit,mode:w,title:x.title,identity:x.id,...re?{holder:re.id,reviewedMode:!0}:{},...fe?{conflict:fe}:{}},Ee=await Ht(e,Gt,wt);M(!1),Ee.error?K({message:Ee.error}):U(Ee.job?.id??Ee.requestId)}
s(Xe,"start");async function Ye(){if(!me||L)return n();if(it(Y))try{let fe=await be(Gt,{action:"cancel",requestId:Y.id,game:Y.game});fe?.ok?n():K({message:Yx(fe)})}catch(fe){K({message:tt(fe,"cancel d\
ownload")})}}s(Ye,"cancel");function ne(fe){Ce(),d(fe)}s(ne,"tab");function xe(fe){Ce(),m(fe)}s(xe,"change");function Fe(){n(),ae?i(Q.id):Xt(e,{id:Q.id,source:!0})}s(Fe,"finish");function Ie(){let fe=o.
find(wt=>wt.id===Q.id)??{...x,id:Q.id};O(fe),Je({build:fe})}s(Ie,"build");let De=C?.message||Y?.error?.error,rt=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),kt=k&&E!==null&&E<100?"Importing "+E+"%":"Reading…";
return a(bt,{open:!0,onOpenChange:fe=>{fe||n()},children:f(xt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:fe=>{
t.opener?.isConnected&&(fe.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:le})}),f("div",{className:"cs-share-body",
children:[!Se&&!L&&f("div",{className:"dl-sources",children:[f("button",{disabled:me,"aria-pressed":u,onClick:()=>ne("local"),children:[a(D,{name:"folder-opened",size:16}),"Import from computer"]}),f(
"button",{disabled:me,"aria-pressed":c==="github",onClick:()=>ne("github"),children:[a(D,{name:"github",size:16}),"Download from GitHub"]})]}),L?q?a($x,{game:L,approval:q}):null:Se?a(Wx,{answer:x,mode:w,
result:Q}):x?a(qx,{answer:x,mode:w,setMode:A,edit:Ce,account:h,busy:me}):c!=="github"?k?null:a(Ox,{compact:!c,select:fe=>{d("local"),Je({selection:fe})}}):f("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(D,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:fe=>xe(fe.target.value),onKeyDown:fe=>{fe.key==="Enter"&&p.trim()&&!k&&Je()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>xe(""),children:a(D,{name:"close",size:15})}):null]}),f("div",
{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),rt?"SSH":h?"@"+h:"No GitHub account access"]}),g?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:g.map(fe=>f("button",{className:"dl-browse",onClick:()=>Je({access:fe}),children:["@",fe]},fe))})]}):null]}),k&&(u||L)?a("p",{role:"status",children:kt}):null,
te&&!me?a("p",{role:"status",children:co(te)}):null,De?a("p",{role:"alert",children:De}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:me&&!it(Y),onClick:Ye,children:Se?
"Done":L?me?"Close":"Not now":"Cancel"}),me&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(Ca,{icon:"tools",disabled:!q||me,onClick:()=>Xe(),children:me?"Building…":"Allow build"}):Se?f("div",
{className:"dl-buttons",children:[ae?null:f("button",{onClick:Ie,children:[a(D,{name:"tools",size:15}),"Build ROM"]}),a(Ca,{icon:ae?"play":"folder-opened",onClick:Fe,children:ae?"Play":"Open project"})]}):
G?a(Ca,{icon:"refresh",onClick:()=>u?Ce():Je(),children:u?"Choose again":"Preview again"}):x?a(Ca,{icon:"cloud-download",disabled:de||ke||!x.modes[w]?.ok,onClick:()=>Xe(),children:me?co(Y):pe}):c==="g\
ithub"?f("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>Je({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Ca,{icon:"arrow-right",disabled:k||!p.trim(),
onClick:()=>Je(),children:k?kt:"Preview"})]}):null]}),x?.conflict?a(Lx,{conflict:x.conflict,mode:B?w:null,onChoose:Xe,onClose:()=>z(!1)}):null]})})}s(Vx,"DownloadDialog");var oC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function sC(e,t,n){let r=t.expect?.baseline??{},o=e?uo(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(sC,"changedSince");var iC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function aC(e){if(!e?.saveWarning)return oC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(aC,"choices");function lC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${iC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(lC,"choiceTitle");function Ka({ctx:e,jobs:t,games:n}){let r=vn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,l=wn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==ws&&(Pc(i?.install)||Mc(o.expect?.source?.url)||Mc(c.params?.reviewedSource?.url)),u=o?d||sC(i,o,t):!1;_(()=>{o&&u&&lo(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(lo(e,o.id),m==="keep_mine"||!c))return;let h=await Ht(e,c.method,{...c.params,choice:m,expect:o.expect});h.error&&F.notify({kind:"error",message:h.error})},"choose");return a(bt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&lo(e,o.id)},"onOpenChange"),children:f(xt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:lC(o?.expect,i)})}),a(Dt,{children:aC(o?.expect).map(([m,h])=>a(
j,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ka,"ChoiceDialog");async function Dc(e,t,n){let r=await Ht(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Dc,"changeGame");var Qx=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Dc(e,Gt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Dc(e,Ci,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Dc(e,ws,{id:n.id}),"goBack"),reinstall:s(n=>Dc(e,Ci,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function cC({job:e}){return f("article",{className:"cs-gcard",children:[
a(Go,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),co(e)]})})]})]})}s(cC,"Installing");function dC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>uo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${co(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(dC,"Announcer");function Jx({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(cC,{job:l},l.id))]}):null,a(Ka,{ctx:e,games:n,jobs:r}),
a(dC,{games:n,jobs:r})]})}s(Jx,"Downloaded");function uC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(uC,"DeviceStrip");function Xx({ctx:e,game:t,label:n="Install"}){let r=eo(e),{ops:o}=ef([t]),i=Bc(t,{busy:it(t.job)||In(o[t.id]??t.deviceOp)});return[a(_s,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Sa(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(nf,{surface:"bar"},"dialog"),r.dialog]}s(Xx,"InstallButton");function pC({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(pC,"DeviceChip");function fC({games:e,ops:t}){let n=e.map(r=>[r,Nc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(fC,"FlashAnnouncer");function mC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(mC,"NewGameCard");function hC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=eo(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(Ax,{ctx:e,path:t.data?.gamesDir},"folder"),[b,g]=R(null),[y,x]=R(null),S=Qx(e,g),w=f(j,{onClick:s(K=>g({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(D,{name:"cloud-download",size:14}),"Add game"]},"add"),A=f(j,{onClick:c,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),k=[b?a(Vx,{ctx:e,
initial:b,games:m??[],jobs:n,onPlay:l,onReview:x,close:s(()=>{g(null),x(null)},"close")},"download"):null,a(nf,{surface:"shelf"},"flash"),u.dialog,a(Tx,{ctx:e},"delete"),a(fC,{games:m??[],ops:r.ops},"\
announce")],v=s(K=>a(Bx,{ctx:e,game:K,job:uo(n,K),changes:S,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Px,onInstall:s(B=>u.start(B,z=>Sa(B,"shelf",z)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),E=a(Jx,{ctx:e,reviewing:y,cards:(m??[]).filter(K=>K.section==="downloaded").map(v),games:m??[],jobs:n},"downloaded"),N=o?a(Cn,{children:o}):null;if(o&&!m?.length)return[a(Ts,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:A})]},"err")];if(!m)return[a(Ts,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(K=>a("div",{className:"cs-library",onDragOver:s(B=>{B.dataTransfer.types.includes("Files")&&B.preventDefault()},"onDragOver"),onDrop:s(
B=>{B.dataTransfer.types.includes("Files")&&(B.preventDefault(),!b&&B.currentTarget.contains(B.target)&&g({drop:of(B.dataTransfer),opener:B.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return m.length?C([a(Ts,{title:"Your games",children:[a(pC,{hardwareOn:i,onSetUpDevice:p},"hw"),w,a("span",{style:{display:"contents"},children:A},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(K=>K.section!==
"downloaded").map(v),a(mC,{onNewGame:c},"new")]})]},"mine"),E,h,...k]):C([a(uC,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Cn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[w,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(kx,{})]},"empty"),E,...k])}s(hC,"GamesPage");function Zx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Ar(
e.ctx,e.viaProfile,e.games.data?.games),o=ef(e.games.data?.games);return Cx(e.viaProfile),a(hC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{Zn("games.coverRequested",{game:i,prompt:Rx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Zx,"Games");var ey=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var ty={id:"games",label:"Games",Page:Zx,css:[gx,ey,bx,hx],register(e){ax(e),xx(e)},listens:{"games.removed":yx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Kc],"emulator.barActions":[Xx]}};var gC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),ry=s(e=>new Date(e).toLocaleString(),"date"),cf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),bC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function oy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?cf(t,"commit")+" · ":"",cf(e.length,"file"),e.some(r=>r.added||r.removed)?f(qe,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(oy,"Files");function xC({ctx:e,game:t,pull:n}){let r=an(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(D,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ut,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:ry(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(oy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(qe,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(xC,"PullCard");function yC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(qe,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(oy,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",cf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:bC[r.kind]})]})]})}s(yC,"Review");function wC({ctx:e,act:t}){let n=we(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>be(tr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(wa,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(wC,"Connect");function vC({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await be(Ao,{id:e.id,local:!0,account:m}));else{let h=await be(er,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:tt(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(qe,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(vC,"Comparison");function ny({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Ar(e,"contributions",[t]),u=vn(e),[p,m]=R(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Ao,tr].includes(u[C].method))),[h,b]=R(""),
[g,y]=R(!1),x=d[p],S=g||!!(p&&(!x||it(x)));_(()=>{!p||it(x)||!x&&u?.[p]||(x||b("Connection interrupted. Check the latest status."),x?.state==="failed"&&b(x.error?.error||"Try again."),m(null),r())},[p,
x,u]);async function w(C){y(!0),b("");try{if(["confirm","test","refresh","installCli"].includes(C)){let K=C==="installCli",B=await Ht(e,K?tr:Ao,K?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
B.error?b(B.error):m(B.job?.id||B.requestId)}else{let K=await be(Ao,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||b(K?.error||"Try again."),r()}}catch(K){b(tt(K,"update cont\
ributions"))}finally{y(!1)}}s(w,"act");let A=n.pulls.filter(C=>C.state==="open"),k=n.pulls.filter(C=>C.state==="merged").sort((C,K)=>String(K.mergedAt).localeCompare(String(C.mergedAt))),v=n.pulls.filter(
C=>C.state==="closed"),E=s(C=>a(xC,{ctx:e,game:t,pull:C},C.number),"card"),N=f(qe,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let C=o.filter(M=>A.some(P=>P.number===M.number)&&(M.kind!=="offline"||n.error)),K=C.filter(M=>["opened","updated"].includes(M.kind)).at(-1),B=C.filter(M=>!["opened","updated","retired",
"adopted"].includes(M.kind)),z=o.filter(M=>["synced","patch","build","retired","adopted"].includes(M.kind)),T=K&&A.find(M=>M.number===K.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!T&&!B.length&&
!z.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,T?E(T):null,B.slice(-4).map(M=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",M.number]})," ",M.text]},
M.id)),z.map(M=>M.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{ln(e,M.text,"Patch path copied.")},children:"Show patch in folder"},M.id):a("span",{children:M.text},M.id)),o.length&&(C.length||
z.length)?a(j,{size:"inline",variant:"link",disabled:S,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(wC,{ctx:e,act:w}):null,n.draft?a(yC,{draft:n.draft,act:w,waiting:S||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!A.length&&v.length?a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?f(qe,{children:[f("div",{className:"cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+ry(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{w("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",A.length,")"]}),A.map(E)]}):null,a(vC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
ln(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(E)]},"merged"):null,v.length?f(
"details",{children:[f("summary",{children:["Closed (",v.length,")"]}),v.map(E)]},"closed"):null]})}s(ny,"Contributions");function sy(e,t,n,r){let o=Le(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=we({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>be(Ao,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=we({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>be(Ao,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let b=h.pulls.filter(w=>w.state==="open"),g=h.events.slice(h.events.findIndex(w=>w.id===h.ack)+1),y=g.some(w=>w.kind==="comment"&&b.some(A=>A.number===w.number)),x={game:t,ctx:e,data:h,unread:g,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?f(qe,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(D,{name:"git-pull-request",size:14}),b.length?b.length+" open":h.pulls.some(w=>w.state==="merged")?"History":"Contributions",y||b.some(gC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(bt,{open:u,
onOpenChange:w=>d(w?t.id:null),children:u?f(xt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(ny,{...x,modal:!0,local:m},S)]}):null})]}):null,inline:a(ny,{...x},S)}}s(sy,"useContributions");var iy="buildDrafts",Zs=new Map;function df(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(df,"key");function ay(e){let t=We(e,iy);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(ay,"history");function ly(e,t,n){if(!e.workspace||!t.persistent)return;let r=ay(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Me(e,iy,r.slice(0,20))}s(ly,"save");function cy(e,t,n,r){let o=df(e,t,n),i=Zs.get(o);i&&(Zs.delete(o),i.key=df(e,r),i.persistent=!0,Zs.set(
i.key,i),ly(e,i,o))}s(cy,"bindDraft");function kC(e,t,n){let r=df(e,t,n);if(!Zs.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&ay(e).find(l=>l.key===r);Zs.set(r,{key:r,persistent:o,value:he({text:i?.
text??"",attachments:[]})})}return Zs.get(r)}s(kC,"messageDraft");function AC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&ly(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(AC,"editMessage");
function dy(e,t,n){let r=kC(e,t,n);return AC(e,r,oe(r.value))}s(dy,"useMessageDraft");var Rt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ei=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ti=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Oc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Rt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}s(Oc,"AttachmentCh\
ip");var ni=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var uy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),py=new WeakMap;function fo(e,t){let n=t?t.join(","):"plain",r=py.get(e);if(r||(r=new Map,py.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&uy.has(p)){let m=d[uy.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(fo,"paintSheet");function uf(e){return e<16?0:e/2-8}s(uf,"spriteOriginX");function Kr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=uf(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,b=!!p.flipX!==d,g=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(g+(b?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(b?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Kr,"drawSpriteFrame");function Gc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Gc,"spriteAnimations");function ri(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(ri,"spriteFrameMs");function Na({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Qr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(mo,{animate:n==="lg",loaded:i})})}s(Na,"AssetThumb");function ff(e,t){let[n,r]=R(0);return Su(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(ff,"useSpriteTick");function SC({loaded:e,
animate:t=!1}){let n=I(null),r=es(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=ff(!!l,ri(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return ce(()=>{let h=n.current,b=h?.getContext?.("2d");if(!b||!r)return;let g=4,y=p*g,x=m*g;h.width!==y&&(h.width=y),
h.height!==x&&(h.height=x),b.imageSmoothingEnabled=!1,b.clearRect(0,0,h.width,h.height);let S=fo(r,o.palette??null);d?.length?Kr(b,S,d,{flip:u,height:m,left:0,scale:g,top:0,width:p}):b.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*g,m*g)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(SC,"SpriteImage");function mo({
loaded:e,animate:t=!1}){return e.sprite?a(SC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(mo,"SheetFrame");function oi({asset:e}){let{state:t,asset:n}=$t(e.path,e.version);return t===
"ok"?a(mo,{loaded:n}):null}s(oi,"AssetImage");function fy({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Na,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
fy,"AssetStrip");var pf=new WeakMap;function es(e,t=null){let[n,r]=R(()=>(t&&pf.get(t))??null);return _(()=>{let o=(t&&pf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&pf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(es,"useImage");function my({image:e,frame:t,scale:n}){let r=I(null);return ce(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(my,"FrameCanvas");var Lc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var hy=/(^|\s)@([^\s@]{0,40})$/;function gy({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(EC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Lc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ke} draws them.`}):null]})}s(gy,"MentionPicker");function si(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return be(Dm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(si,"useProjectAssets");function EC({asset:e}){let{state:t,
asset:n}=$t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(mo,{loaded:n}):null})}s(EC,"AssetTile");function Fc(e,t,n=""){let r=oo.get(),o=r[e];oo.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Fc,"attachToBuild");function by({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:b,conversation:g}){let{text:y,setText:x,attachments:S,setAttachments:w,submit:A}=dy(b,g,p),[k,v]=R(
null),[E,N]=R(0),C=oe(oo)[c??""]??null,K=I(null),B=si(k&&p?p.id:null,k?"open":"closed"),z=(k?.query??"").toLowerCase(),T=Array.isArray(B)?B.filter(O=>!z||String(O.name).toLowerCase().includes(z)||String(
O.file??"").toLowerCase().includes(z)).slice(0,8):B===!1?[]:null;_(()=>{C&&!C.used&&(oo.set({...oo.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&w(O=>Ep(O,C.attach)),C.text&&x(O=>O.trim()?`${O.trimEnd()}\

${C.text}`:C.text),ni(()=>K.current?.focus?.()))},[C?.seq,c]),ce(()=>{let O=K.current;O&&(O.style.height="auto",O.style.height=`${Math.min(O.scrollHeight,200)}px`)},[y]),ce(()=>{n&&v(null)},[n]);let M=s(
(O,q)=>{let H=p?hy.exec(O.slice(0,q??O.length)):null;H?(v({start:(q??O.length)-H[2].length-1,query:H[2]}),N(0)):v(null)},"track"),P=s(O=>{if(!O||!k||t)return;let q=K.current,H=q?.selectionStart??y.length,
W=`${y.slice(0,k.start)}${y.slice(H)}`.replace(/^\s+$/,"");x(W),w(ie=>Ep(ie,[{path:O.path,name:O.name}])),v(null),ni(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),U=s(()=>{let O=K.
current,q=O?.selectionStart??y.length,H=y.slice(0,q),W=H&&!/\s$/.test(H)?" @":"@",ie=`${H}${W}${y.slice(q)}`;x(ie),v({start:q+W.length-1,query:""}),N(0),ni(()=>{O?.focus?.(),O?.setSelectionRange?.(q+W.
length,q+W.length)})},"openPicker"),L=s(async()=>{!y.trim()&&!S.length||t||r||(v(null),await A(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ot,{label:`Stop ${Ke}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(gy,{index:E,items:T,onHover:N,onPick:P,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(O=>a(Oc,{item:O,disabled:t,onRemove:s(q=>w(H=>H.filter(W=>no(W)!==no(q))),"onRemove")},no(O)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>v(null),
"onBlur"),onChange:s(O=>{x(O.target.value),t||M(O.target.value,O.target.selectionStart)},"onChange"),onKeyDown:s(O=>{if(!t&&k&&p){let q=T?.length??0;if(O.key==="Escape"){O.preventDefault(),v(null);return}
if(q&&(O.key==="ArrowDown"||O.key==="ArrowUp")){O.preventDefault(),N(H=>(H+(O.key==="ArrowDown"?1:q-1))%q);return}if(q&&(O.key==="Enter"||O.key==="Tab")&&!O.shiftKey){O.preventDefault(),P(T[Math.min(E,
q-1)]);return}}O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent?.isComposing&&(O.preventDefault(),L())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Ot,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Ot,{label:`Stop ${Ke}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:L,type:"button",children:[
a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(by,"BuildComposer");var CC="Quicker replies. Uses more of your plan";function xy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=sr(e),l=ir(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:vt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...aa(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(xy,"EffortColumn");function yy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],CC]].map(([c,d,u,p],m)=>a("button",{...aa(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ke} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}s(yy,"SpeedBar");var KC=560,NC=500,RC=440;function BC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(BC,"panelArea");function wy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:b=!0,draft:g=!1}){let[y,x]=R(!1),[S,w]=Bi(e),A=I(null),k=I(null),v=i?.data,E=ue(()=>Io(v),[v]),N=g?null:v,
C={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=ue(()=>zr(E),[E]),B=Di(E,C.provider),z=B?.
slug??C.provider,T=!!(v&&C.provider&&!B&&Array.isArray(v.providers)),M=g&&!i?.isError&&!i?.isPending&&!C.model&&E.length>0,P=B?.capabilities?.[C.model]??null,U=Mi(E,S,B?.slug),L=!U.needle&&U.activeTab===
z&&Ur(z,P),O=C.model?vt(C.model).name:"Default model",[q,H]=R(null),W=!!(q&&q.width<NC),ie=!!(q&&q.width<RC);ce(()=>{if(!y||!A.current?.getBoundingClientRect){H(null);return}let re=s(()=>{if(!A.current)
return null;let me=A.current.getBoundingClientRect().left,{start:de,end:G,clip:Z}=BC(A.current),V=Math.min(KC,G-de-24),ke=Math.max(de+12-me,Math.min(0,G-12-me-V));return H(ge=>ge&&ge.left===ke&&ge.width===
V?ge:{left:ke,width:V}),Z},"measure"),ee=re(),te=ee?Nt(re,ee):null;return window.addEventListener("resize",re),()=>{te?.(),window.removeEventListener("resize",re)}},[y]),gr(y,A,()=>x(!1),{event:"mouse\
down",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(U.openTab(null),ni(()=>k.current?.focus?.()))},[y]),_(()=>{o&&x(!0)},[o?.message]);let Y=s(re=>{x(!1),!m&&(g||re.model!==C.model||re.provider!==
z)&&l(Es(C.fast,re),re)},"choose"),Q=s(()=>x(!1),"close");return f("div",{className:M?"cs-b-mp recover":"cs-b-mp",ref:A,children:[M&&f("span",{className:"cs-b-model-warning",children:[a(D,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),x(!y)},"onClick"),title:C.model?`${C.model} · ${B?.name??C.provider??""}`:"Model and effort",type:"button",children:M?["Choose model"]:[T?a(D,{name:"war\
ning",size:12}):a(sn,{className:"cs-b-mp-mark",letters:K.get(B?.slug)??ru(z),slug:z}),a("span",{className:"cs-b-mp-name",children:T?`${C.provider} is signed out`:O}),T?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:Mo(C.effort)}),!T&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
D,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ke} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${b?" up":""}${W?" narrow":""}${ie?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(Pi,{browse:U,failed:i?.isError,known:!!v,marks:K,narrow:W,onChoose:Y,onConnect:Ss(Q),onStar:w,picked:s(re=>re.model===C.model&&re.provider===z,"picked"),providers:E,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(xy,{caps:P,disabled:m||h,narrow:W,onEffort:c,shown:C})]}),a(yy,{disabled:m||!!o,fast:C.fast,held:r,narrow:W,
onFast:s(re=>d(re,{model:C.model,provider:C.provider}),"onFast"),onManage:Ss(Q),speed:L})]}):null]})}s(wy,"ModelPicker");function vy({ctx:e,stored:t,chat:n,disabled:r}){let o=_o(n?.runtime??null,!!n?.
runtime);return a(wy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Tb(t),"onCancelConfirm"),onConfirm:s(
()=>{wr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{fc(t,{effort:i})},"onEffort"),onFast:s(i=>{fc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{fc(t,{...i,fastOk:Ur(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(vy,"ChatModelPicker");function mf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(wy,{ctx:e,draft:!0,disabled:i,effortLocked:!Oi(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(mf,"DraftModelPicker");var hf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var ky=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),gf=s((e,t,n="a file")=>r=>{let o=Rt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
MC={music:"music",sound:"sound","music sound":"music and sound"},PC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?MC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),TC={...hf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:PC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${ky(e)} guide`,`Read the ${ky(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:gf("Writing","Wro\
te"),patch:gf("Editing","Edited"),read_file:gf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Rt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Ra=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(hf))t===null&&Ra.add(e);var bf=new Set(["rom_build","web_build","web_preview","present_game"]),xf=/\.(png|gif|jpe?g|webp)$/i,
Ct=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Yt(e){let t=Ct(e.name),n=TC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Yt,"stepWords");function Ay(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(Ct(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(Ay,"stepDetail");function Sy(e,t){return typeof e!="string"||!xf.test(e)?null:ei(e)?e.replace(/^file:\/\//,""):ti(t,e)}s(Sy,"image\
Path");function Ey(e,t){return e.state!=="done"||!Ct(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Sy(n,t)).filter(n=>n&&Nr(n)==="Playtest frame")}s(Ey,"capturedFrames");function Cy(e,t){
let n=[],r=s(o=>{let i=Sy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Cy,"stepImages");function Nr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Nr,"assetKind");var _C=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Ky(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(_C)){let i=o[2].trim().replace(/^file:\/\//,""),l=ei(i)?
i:ti(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Ky,"replySegments");function Ba(e,t){return e.flatMap(n=>Ky(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Nr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ba,"replyAssets");function IC({asset:e,line:t,onOpen:n,featured:r}){let o=rl(),{state:i,code:l,asset:c}=Qr(e.path,e.version);if(i==="none")return ki?a(ki,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(mo,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(IC,"ReplyImage");var kn=Lr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Ky(e.text,t),i=Ba(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(IC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(ki?a(ki,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Uc=Bt(!1),ii=Bt({aside:null,tail:null}),zc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],ho=Object.fromEntries(zc),ai=["style","title","cover"],jc="Approved: ",DC=new RegExp(`^${jc}(${zc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Ny=s(e=>DC.test(e),"isApproval");function OC(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(OC,"planStep");var GC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Ry({plan:e,work:t,onWork:n}){let r=zc.findIndex(([o])=>o===OC(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:zc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(D,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(Ry,"PlanTrack");function LC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(LC,"sections");function By({plan:e}){let t=ai.map(
n=>[n,e.approved.includes(n)?GC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...LC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:ho[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Ke}`})]})]})}s(By,"PlanSheet");function Rr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Rr,"deriveTurns");function Ma(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.
kind==="tools")for(let N of E.tools){let C=Ct(N.name),K=C==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(l=K,c=N.info?.reportedAt??N.finishedAt??N.startedAt??null),!Ra.has(C)&&
!(C==="clarify"&&d)&&n.push({type:"step",tool:N})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&(i=E);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(E=>E.type!=="text"),m=p===-1||p>=u?u:p,h=Math.max(m,n.slice(0,u).findLastIndex(E=>E.type!=="text")+1),b=n.slice(0,m),g=n.slice(h,u),y=[
...n.slice(m,h),...n.slice(u)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),x=y.filter(E=>E.type==="step").map(E=>E.tool),S=[],w=[];for(let E of x){let N=Ey(E,t),C=new Map;for(let K of Cy(E,t)){
let B=S.findIndex(M=>M.path===K),z=zC.test(Ct(E.name))&&(B===-1||S[B].looked);B!==-1&&S.splice(B,1);let T={path:K,version:E.id,kind:Nr(K),step:Yt(E)[1],at:E.startedAt??null,looked:z};S.push(T),C.set(K,
T),!N.length&&!z&&T.kind==="Playtest frame"&&w.push(T)}for(let K of N)w.push(C.get(K))}let A=x.filter(E=>bf.has(Ct(E.name))),k=A[A.length-1]??null,v=[...x].reverse().find(E=>Ct(E.name)==="present_game"&&
E.state==="done")??null;return{intro:b.map(E=>E.item),outro:g.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:y,steps:x,prompts:r,errors:o,end:i,assets:S,frames:w,built:A.some(
E=>E.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??"The build failed.":null,buildState:wf(yf(e)),report:l,reportAt:c,note:v?.info?.note??null,delivery:v?.args?.unfinished?null:v?.info?.
delivery??null,unfinished:Rp(l?.unfinished,v?.info?.unfinished),running:x.find(E=>E.state==="running")??null}}s(Ma,"turnParts");var FC=new Set(["rom_build","web_build"]);function yf(e){let t=null;for(let n of e.
items)if(n.kind==="tools")for(let r of n.tools)FC.has(Ct(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(yf,"lastCompile");function wf(e){return e?e.state==="done"?"built":e.
state:null}s(wf,"compileState");function My(e){return Ct(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(My,"isGameBuild");function qc(e){let t=[];return e.forEach((n,r)=>{let o=yf(n),
i=wf(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let b of h.tools){Ct(b.name)==="build_report"&&b.state!=="failed"?l=b.
info?.report??b.report??l:Ct(b.name)==="present_game"&&b.state==="done"&&(c=b.info?.unfinished??null);for(let g of b.state==="failed"?[]:b.info?.images??[])Nr(g)==="Playtest frame"&&(u={path:g,version:b.
id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),m=Ny(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!Rp(l?.unfinished,c),buildRef:My(o)?o.info?.buildRef??
null:null,resultCall:My(o)?o.resultCall??null:null,thumb:u})}),t}s(qc,"buildHistory");function Py(e){let t=wf(yf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&bf.has(Ct(r.name))))}s(Py,"turnBuilt");var zC=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Wc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ba(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(Wc,"madeAssets");var UC={failed:"error",stopped:"debug-stop",unknown:"question"},jC=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),ts=Lr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Yt(t),d=t.state==="running",u=Ay(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:UC[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Ct(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(fy,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Rs(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),jC);var qC=[];function Ty(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(ts,{assets:qC,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(kn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Ra.has(Ct(l.name))));return o(),n}s(Ty,"workBlo\
cks");var WC=s(e=>e.name===ro&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Iy=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(WC):[]),"spawnSteps"),$c=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),_y=s((e,t)=>!!$c(e)&&$c(e).slice(0,400)===$c(t).slice(0,400),"sameGoal");function Dy(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:$c(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Dy,"helperOf");function $C(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(b=>b.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let b=0;b<d;b++){let g=i?.refused.find(E=>E.index===b)??null,y=i?.results.find(E=>E.index===b)??g,x=i?.subagentIds[b]??
y?.subagentId??null,S=c[b]??"",w=s(E=>x?E.id===x:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?_y(E.goal,S):E.taskIndex===b):(E.taskIndex==null||E.taskIndex===b)&&_y(E.goal,S)),"matc\
hes"),A=g?null:t.find(E=>!n.has(E.id)&&w(E))??null;A&&n.add(A.id);let k=i?ic(o,i,b):null,v={delegationId:u,callId:p,index:b,goal:S};m.push(Dy(`${e.id}:${b}`,b,S,{found:A,task:k,result:y,id:x,origin:v,
tool:e}))}return(!!i||m.some(b=>b.live||b.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s($C,"spawnHelpers");function HC(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(HC,"noticedHelper");function YC(e){let t=e.flatMap(Iy).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(YC,"namedIds");function Hc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:YC(e),notices:sc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=Iy(d).reverse().map(p=>$C(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Dy(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:HC(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
Hc,"helperGroups");var VC=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Yc(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&VC(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(Yc,"findHelper");function Oy(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Oy,
"withoutHelperSteps");var QC=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function JC(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return QC.find(([l])=>l.test(i))?.[1]??null}s(JC,"helperProvider");var XC=s(()=>null,"NO\
NE"),Pa=Bt(XC);function Vc(e){let n=_o(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return ue(()=>{let i={model:r,provider:o};return l=>JC(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Vc,"useHelperProviders");var Gy=s(e=>et(Pa)(e),"useHelperProvider");var Qc={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Ly({name:e,text:t},n){let r=Yt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Rt(t))?`${r} · ${t}`:r}s(Ly,"toolLine");function Fy(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Ly(t,!t.done):t?.text??""}s(Fy,"helperLine");function zy(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Ly(n,t&&r===e.tail.length-1))}s(zy,"helperTail");function go(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(go,"helperElapsed");function Uy(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>go(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&go(l,t)!=null?l.startedAt+go(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(Uy,"groupElapsed");var li=s(e=>e==null?"":Rs(e),"elapsedWords");function Ta({status:e,model:t=null}){let n=Gy(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(sn,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Ta,"HelperAvatar");function ZC({helper:e,now:t}){let n=go(e,t),r=zy(e),o=[e.model?["Model",vt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",li(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(ZC,"HelperCard");function jy({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=Fy(e),time:c=null}){let[d,u]=R(!1),p=Qc[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Ta,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??li(go(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(D,{name:"chevron-right",size:12})})]}),d&&o?a(ZC,{helper:e,now:t}):null]})}s(jy,"HelperRow");function eK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(eK,"Summary");function qy({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=En(i),c=e.
map(d=>a(jy,{helper:d,now:l,onOpen:s(()=>Pp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Ta,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(eK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:li(Uy(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(qy,"HelperGroup");function Wy({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(jy,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Pp(n,e.helper):null,time:Bs(t),title:o})})}s(Wy,"HelperNotice");function $y({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await mc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s($y,"HelperWaiting");var Hy="buildHelperWidth",Jc=320,Jy=420,Yy=16,Vy=s(e=>Number.isInteger(e)&&e>=Jc?e:null,"saved"),Qy=s((e,t)=>Math.round(Math.max(Jc,Math.min(e,t-Jy))),"fitWidth");function Xy(e){let[t,n]=R(()=>Vy(We(e,
Hy))),r=_e((o,i=!0)=>{let l=Vy(o);n(l),i&&Me(e,Hy,l)},[]);return[t,r]}s(Xy,"useHelperWidth");var Zy=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function tK(e){let[t,n]=R({now:null,max:null});return ce(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(Jc,i.clientWidth-Jy);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Nt(l,o,i)},[]),t}s(tK,"useBounds");function e0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),l=tK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Jc,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?Yy:u.key==="ArrowRight"?-Yy:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),b=Qy(h+p,m);b!==h&&t(b)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=Qy(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(e0,"PanelEdge");var nK=2500,rK=10;function oK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<rK;h++){let b=await Ib(e,n,d);if(l)return;if(b&&typeof b.
available!="boolean"){m=!1;break}if(!b?.available||(u=b.reset?[...b.rows??[]]:[...u,...b.rows??[]],d=b.next_cursor??d,i(u),!b.rows?.length))break}}catch(h){m=!Ae(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
nK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(oK,"useHelperTranscript");function t0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=et(cn),l=e?.items,c=e?.helpers,d=ue(()=>Rr(
l??[]),[l]),u=ue(()=>Yc(Hc(d,c),n),[d,c,n]),p=u?.status==="working",m=En(p),h=Vc(e),b=oK(t,e?.runtime??null,u?.id??null,p),g=ue(()=>vr(b,p).filter(A=>A.kind!=="user"),[b,p]),y=I(null),x=I(!0);if(ce(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[g]),_(()=>{u||uc()},[u]),!u)return null;let S=Qc[u.status],w=li(go(u,m));return a(Pa.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(e0,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Ta,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${vt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:uc,type:"button",children:a(D,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;x.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Ty(g,i),!p&&u.summary&&!g.some(A=>A.kind==="assistant")?a(kn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Ta,{model:u.model,status:u.status}),a("span",{children:[S,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{mc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:uc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(t0,"HelperPanel");function Xc(e,t){let n=et(cn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return be(_m,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Xc,"useAssetInfo");function n0(e,t){let n=et(cn),r=Yu(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>Hu(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(n0,"useImages");var vf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],sK=["Right","Left","Up","Down"],iK=/^(.*?)\s*\b(right|left|up|down)$/i,Zc=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function r0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>vf.some(([u])=>u===d.kind)).map(d=>i(Zc(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...vf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(r0,"pieceSections");function ed(e){let t=[];for(let n of e){let r=n.name.match(iK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(ed,"spriteStates");var td=s(e=>sK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),ci=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function o0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(o0,"livelyState");var s0=s(e=>vf.find(([t])=>t===e)?.[1]??null,"sectionName");function i0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(i0,"isCurrent");var ns=Bt(()=>{}),a0=[1,2,3,4,6,8,12,16],nd=s(e=>a0.find(t=>t>e)??16,"zoomIn"),rd=s(e=>[...a0].reverse().find(t=>t<e)??1,"zoomOut");function l0(e){let[t,n]=R({width:0,height:0});return ce(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Nt(o,r)},[]),t}s(l0,"useBoxSize");function c0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(c0,"fitScale");function d0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(my,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(d0,"ImageStage");function di({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ce(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,b=u*o;p.width!==h&&(p.width=h),p.height!==b&&(p.
height=b),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let g=fo(e,i);l&&(m.globalAlpha=.28,Kr(m,g,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Kr(m,g,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(di,"SpriteFrameCanvas");function aK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(rd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(nd(e)),"onClick"),type:"button",children:"+"})]})}s(aK,
"ZoomControl");function u0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=I(null);return _(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?nd(o):rd(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(aK,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ke} is working on it`})]}):null]})}s(u0,"StageViewport");function rs(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(rs,"useInList");function lK({piece:e}){let{asset:t}=$t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Rt(e.path)})}s(lK,"PieceName");function kf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(oi,{asset:e}):null})}s(kf,"PieceThumb");function cK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=rs();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(kf,{near:l||
t,piece:e}),l||t?a(lK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Rt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(cK,"P\
ieceRow");function dK({sprite:e,state:t,position:n}){let r=ci(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(di,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(dK,"StateRow");function p0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
cK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(dK,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(p0,"PieceList");var Af=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],uK=["all","new","noted"],pK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],f0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),m0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function fK(e,t,n){let r=(e||[]).filter(o=>Af.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(Af.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(fK,"artFilters");function h0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(h0,"artMarks");function mK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:pK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(mK,"ArtRail");function g0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=rs(),l=et(ns),c=Zc(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(oi,{asset:c}):null,...h0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(g0,"ArtTile");function hK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=ci(e,td(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(di,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(hK,"StateTile");function gK({asset:e,awake:t}){let n=et(ns),r=Zc(e),
[o,i]=R(t);t&&!o&&i(!0);let l=Xc(o?e.path:null,e.modifiedAt),{asset:c}=$t(t?r.path:null,r.version),d=es(c?.dataUrl,c),u=l?.sprite??null,p=ue(()=>ed(Gc(u)),[u]),m=t&&p.some(b=>Object.values(b.byDirection).
some(g=>g.frames.length>1)),h=ff(m,ri(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((b,g)=>a(hK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:b.name}),"onOpen"),sprite:u,state:b,tick:h},g)):a(g0,{asset:e,awake:t})})}s(gK,"SpriteSet");function bK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=rs();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...h0({fresh:n,noted:r})]},"name"),i?a(gK,{asset:e,awake:t},"states"):null]})}s(bK,"SpriteRow");function b0({game:e,notes:t,
since:n}){let r=si(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=rs(()=>null),d=I(null),u=fK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(mK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Af.
flatMap(([h,b])=>{let g=u[o].filter(y=>y.kind===h);return g.length?[uK.includes(o)?a("small",{children:b},`h:${h}`):null,...g.map(y=>a(h==="sprite"?bK:g0,m(y),y.path))]:[]})})]}):null]})}s(b0,"ArtCard");function x0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(x0,"Screen");function Yn(e,t=!1){return!!(e?.webExport&&Tl(e)||t&&e?.rom)}s(Yn,"canPlayInBuild");function xK({game:e}){let[t,n]=dr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(x0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(xK,"PlayScreen");function os({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(xK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(os,"PlayCard");var yK={done:"Done",now:"Building",next:"Next"};function wK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Yt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(wK,"doing");function vK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Go,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Yn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Yr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(vK,"Ready");function y0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(vK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:wK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:yK[u.state]})]},p))})]})}s(y0,"BuildProgress");var kK={...Qi,"D-pad":["←","↑","↓","→"]},AK="ABCDEFGHIJKL",w0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),v0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function SK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:w0(kK[t.button]??[])}),a("td",{children:w0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(SK,"Controls");function EK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),v0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?v0("Controls",a(SK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(EK,"BriefCard");function CK({stage:e,option:t}){return e==="cover"?a(zt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(CK,"Picture");function KK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:ho[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(CK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:AK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(KK,"OptionsCard");function NK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${ho[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),ho[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(NK,"SkipDialog");function k0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:ho[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(NK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(k0,"ReviewBar");function Sf({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Sf,"LevelCard");function A0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(EK,{brief:c}):null:l==="art"?a(b0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(Sf,{tuning:c.tuning}):null:c.options?.length?a(KK,{onPick:ai.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(A0,"StageCard");function S0({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(S0,"PlanTail");var RK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function E0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=I(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(RK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(E0,"QuestionForm");function BK(e,t,n){let r=ai.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${ho[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${jc}${o}. Skip the rest of the reviews and build the\
 game.`:`${jc}${o}.`}s(BK,"approvalMessage");var MK=150;function PK(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=ue(()=>({key:i,seq:0}),[i]),c=I(null);ce(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?qn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let b=h?.
ok?{key:i,...h.plan}:null,g=b?JSON.stringify(b):"";g!==d.current&&(d.current=g,o(b))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},MK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(PK,"usePlan");function C0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=PK(u,p,u&&p?r?.items?.length??0:0),[b,g]=R(!1),[y,x]=R(
null),[S,w]=R({}),A=m?.shown??null;_(()=>{x(null),w({})},[A]),_(()=>{u&&!p&&c()},[p]);let k=m,v=k&&ai.includes(A)?k.cards[A]?.options??[]:[],E=!!(k&&A)&&!p,N=Object.keys(S).length,C=E&&A==="art",K=E&&
A==="level"?k.cards.level?.tuning??[]:null,B=ue(()=>K?.length?a(Sf,{tuning:K}):null,[K]),z=k&&E&&!k.building?m0(r?.items):null,T=ue(()=>{if(!k)return null;let U=null;return k.building?U=a(y0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&K?.length)&&(U=a(A0,{game:t,notes:S,onPick:x,pick:y,plan:k,since:z})),U?a(S0,{children:U},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,E,l,K,S,y,z,A]),M=ue(()=>({aside:B,tail:T}),[B,T]);if(!k)return null;let P=s(async U=>{let L=await qn({action:"approve",...u,pick:y,rest:U,review:k.review,stage:A}).catch(()=>null);L?.ok?o(BK(k,y,U)):
F.notify({kind:"error",message:L?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(E0,{onSend:s(U=>{o(U)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:C?S:null,onNotes:C?w:null,placeholder:E?"Or say what to change…":null,review:E?a(k0,{notes:N,onApprove:s(U=>{P(U)},"onApprove"),onNotes:s(()=>{o(f0(S)),w({})},"onNotes"),plan:k,ready:!v.
length||y!=null}):null,sheet:a(By,{plan:k}),track:a(Ry,{onWork:s(()=>g(!b),"onWork"),plan:k,work:b}),quiet:!b,view:M}}s(C0,"usePlanSession");var TK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Ef(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Ef,"targetKind");function od(e,t){let n=Ef(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":TK[n]??"Part of the screen"}s(od,"targetLabel");function K0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(K0,"targetRect");function N0(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:_e((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(At.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(At.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(At.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(At.MARK_REMOVE,{id:o}),"remove")}}s(N0,"useA\
nnotate");function R0(e){let t=K0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(R0,"markPosition");function _K(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Ef(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(_K,"markDetail");async function B0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await lr(t,d.image)),!!l())){if(!i()){c(p);return}IK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(B0,"sendMarks");function IK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${od(p.
name,p.role)}`,image:p.image,detail:_K(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Fc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(IK,"attachMarks");function Cf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=I(null),u=I(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return gr(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(zs)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):Wl(m,m.currentTarget,zs),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(D,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(D,{name:"check",size:12}):null]},m.id))}):null]})}s(Cf,"BarMenu");function Vn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Vn,"BarButton");function M0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:b,onClose:g}){let y=o.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
Cf,{icon:"symbol-color",items:o.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:s(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Vn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Vn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ke}`,onClick:p}),a(Vn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Vn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Vn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Cf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:qr.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:Rl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ke}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(x=>{qr.includes(x)?r({scale:x}):x==="ask"?u():h(x)},"onPick")}),a(Vn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:b}),a(Vn,{icon:"close",label:"\
Close the game",local:!0,onClick:g})]})}s(M0,"ControlBar");function P0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Vn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Vn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(P0,"AnnotateBar");function DK({mark:e,onColor:t}){let n=I(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(DK,"Colors");function OK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:od(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:R0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(DK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(OK,"MarkCard");function T0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(OK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ke}. Change its colours here to try them on the frozen frame.`})]})}s(
T0,"AnnotatePanel");var GK=12,_0=s(e=>String(e).trim().toLowerCase(),"keyOf"),LK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},I0={failed:0,untested:1,review:1,todo:2};function FK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:_0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${_0(o.id)}`,text:ma(o),state:LK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>I0[o.state]-I0[i.state])}s(FK,"reportChecks");var Kf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function D0(e,t,n={}){
let r=n[t]??Kf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of FK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(D0,"checklist");function O0(e,t,n,r){let o=e[t]??Kf(),i={...o.ticks};return r?i[n]=!0:delete i[n],L0(
{...e,[t]:{...o,ticks:i}})}s(O0,"withTick");function G0(e,t,n,r){let o=e[t]??Kf(),i={...o.ticks};return delete i[n],L0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(G0,"withReport");function L0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,GK).map(n=>[n,e[n]]))}s(L0,"trim");function F0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(F0,"promptFor");function z0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(z0,"messageFor");var U0="playtest",zK=40,j0=s(e=>{let t=e.storage.get(U0,null);return t&&typeof t=="object"?t:{}},"readAll"),Br=new Map,Nf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function q0(e,t,n){for(let[
r,o]of[...Br]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Br.delete(r),Br.set(Nf(e,t,n,d,u),o))}}s(q0,"bindPlaytest");function UK(e){let t=Br.get(e)??he({entries:[],sending:!1});return Br.delete(
e),Br.set(e,t),Br.size>6&&Br.delete(Br.keys().next().value),t}s(UK,"sessionFor");function jK(e,t,n,r){let o=j0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?O0(i,n,c.key,!0):G0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(U0,Object.fromEntries([...l.slice(-(zK-1)),[t,i]]))}s(jK,"remember");function W0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>UK(o)),{entries:u,sending:p}=oe(d),m=I(!1);_(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,w])=>w).filter(w=>w.text.trim()),b=j0(e)[t.id],
g=ue(()=>D0(r,n,n?b:{}),[r,n,b]),y=g.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=s((w,A)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);A?v.set(w,A):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,A=s(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[N,C]of h.entries()){if(!C.image)continue;if(!A())return!1;let{path:K,failure:B}=await lr(t,C.image);if(!K)return F.notify({kind:"warning",message:"Could not attach frame: "+B}),!1;let z="F\
rame "+(N+1);k.push({path:K,name:z,image:C.image,detail:z+" for item "+(N+1)+": "+K})}if(!A())return!1;let v=z0(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&jK(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:g,pending:y,update:x,drafts:new Map(u),sending:p,send:S}}s(W0,"usePlaytest");var _a=s((e,t)=>({x:Math.max(0,Math.min(Do-1,Math.floor(e))),y:Math.max(0,Math.min(Sn-1,Math.floor(t)))}),"position");function Rf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Do*100+"%",top:(e.y+.5)/Sn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Rf,"Pin");function $0({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??_a(80,72);r(_a(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??_a(80,72):_a(Do*(c.clientX-d.left)/d.width,Sn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Rf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:_a(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s($0,"PinEditor");var Qn={key:null,text:"Report issue"},H0={text:"",image:"",pin:null},qK=s(e=>e.state!=="done"&&e.state!=="reported","available");function Y0({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Rf,{point:e.pin})]}):null}s(Y0,"Thumbnail");function WK({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(qe,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Y0,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Qn),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(D,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}s(WK,"Review");function $K({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(qK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s($K,"CheckList");function V0(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:b,pending:g,update:y,send:x,sending:S}=W0(e),[w,A]=R("question"),[k,v]=R(null),[E,N]=R(!1),C=I(null),[K,B]=R(!1),z=I(null),T=I(null),M=g.filter(ae=>!h.get(ae.key)?.text.trim()),P=k??M[0]??
g[0]??Qn,U=P===Qn,L=h.get(P.key)??H0,O=U?{text:Qn.text,replies:[]}:F0(P,o),q=w==="review"&&m.length>0,H=w==="list"||!q&&!k&&!g.length&&b.length>0,W=g.findIndex(ae=>ae.key===P.key),ie=!E&&!U&&g.slice(W+
1).find(ae=>!h.get(ae.key)?.text.trim()),Y=m.length,Q=S||K,re=c&&U&&!H&&!q;ce(()=>{re&&(C.current=h.get(null))},[re]);let ee=s((ae,le=!1)=>{v(ae),N(le),A("question"),d(!0)},"select"),te=s(()=>{A("revi\
ew"),d(!0)},"showReview"),me=s(ae=>{v(P);let le={item:U?null:P,question:O.text,...L,...ae},Ce=le.choice==="Other"?"":le.choice;le.text=[Ce,le.note?.trim()].filter(Boolean).join(" · "),y(P.key,le)},"c\
hange"),de=s(()=>{ie?ee(ie):Y?te():(v(null),d(!1))},"next"),G=s(async(ae,le=P)=>{let Ce=u.current,Je=h.get(le.key);B(!0);try{let Xe=ae&&Je?.image||await t.snap();if(!Ce||u.current!==Ce)return;if(!Xe){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Ye=s(ne=>y(le.key,{...H0,item:le===Qn?null:le,question:le===Qn?Qn.text:O.text,...Je,image:Xe,pin:ne}),"apply");v(le),
ae?l({image:Xe,pin:Je?.pin,apply:Ye}):Ye(null)}finally{B(!1)}},"capture"),Z=s(()=>{ee(Qn),n&&!h.get(null)?.image&&G(!1,Qn)},"reportIssue"),V=s(()=>{y(null,C.current),v(null),E?te():d(!1)},"cancelIssue"),
ke=s(async()=>{await x()&&(v(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!T.current)return;let ae=T.current,le=ae.closest(".cs-ip"),Ce=ae.closest(".cs-b-tx"),Je=le.offsetHeight;return Nt(Xe=>{
let Ye=le.offsetHeight-Je;if(Je=le.offsetHeight,!Xe.some(ne=>ne.target===ae)){if(Ye<=0)return;let ne=ae.getBoundingClientRect(),xe=Ce.getBoundingClientRect();if(ne.top-Ye>=xe.bottom||ne.bottom-Ye<=xe.
top)return}ae.scrollIntoView?.({block:"nearest"})},ae,le)},[c]);let ge=U||L.choice==="Other"||L.addNote||L.image||E;_(()=>{c&&ge&&!Q&&!q&&!H&&z.current?.focus()},[c,ge,Q,q,H,P.key]);let $e=Y?f("button",
{type:"button",className:"cs-b-link",onClick:te,children:[a(D,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ee(null),children:[a(D,{name:"checklist",size:14}),"Playtest",M.length?a("span",{className:"cs-pt-badge",children:M.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),$e,f("button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:Z,children:[a(D,{name:"flag",size:14}),"Report issue"]})]});
let pe=s(()=>{M.length?ee(M[0]):b.length?A("list"):d(!1)},"back"),Se=s(ae=>{y(ae.item?.key??null,null),Y===1&&ee(ae.item??Qn)},"remove");return f("fieldset",{ref:T,className:"cs-pt-panel",disabled:Q,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":H?"All checks":U?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!H&&!q&&W>=0?f("span",{className:"cs-pt-progress",children:[W+1," of ",g.length]}):null,a("span",{className:"cs-grow"}),!q&&!H&&b.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",b.length,")"]}):null,q?null:$e,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(D,{name:"\
chevron-down",size:14})})]}),q?a(WK,{answers:m,edit:ae=>ee(ae,!0),remove:Se,send:ke,enabled:p,back:pe}):H?a($K,{items:b,choose:ae=>ee(ae)}):f(qe,{children:[U?null:f(qe,{children:[a("div",{className:"c\
s-pt-question",children:O.text}),a("div",{className:"cs-pt-row",children:[...O.replies,"Other"].map((ae,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===ae,onClick:()=>me(
{choice:ae,outcome:ae==="Other"?null:le===0?"works":"issue"}),children:ae},ae))})]}),ge?f("div",{className:"cs-pt-entry",children:[a(Y0,{answer:L}),a("textarea",{ref:z,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:ae=>me({note:ae.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>me({image:"",pin:null}),children:a(D,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
G(!0)},children:[a(D,{name:"location",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{G(!1)},
children:a(D,{name:"device-camera",size:14})}),!ge&&L.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>me({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),U?a("button",{type:"button",className:"cs-ip-btn",onClick:V,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(P.key,null),children:"Cle\
ar"}):a("button",{type:"button",className:"cs-ip-btn",onClick:de,children:"Skip"}),L.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:de,children:[ie?"Save & next":"Review",a(D,
{name:"arrow-right",size:14})]}):null]})]})]})}s(V0,"PlaytestPanel");var HK=["Left","Up","Down","Right"],YK=["A","B","Start","Select"];function VK(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of HK){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===Qi[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...YK.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(VK,"rows");function Q0({controls:e,bindings:t=Qi,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Wt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Wt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"PC controls"]}),VK(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(Q0,"PcControls");async function QK({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await lr(e,n);o()&&(i?Fc(t,[{key:i,path:i,name:"this frame"}],r):(Hs(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(QK,"attachFrame");async function J0({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await QK({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(J0,"askAboutMoment");var JK=300,XK=220,X0=176,Bf=16,ZK=40,eN=760,tN=.74;function nN(e,t,n){let[r,o]=R({width:0,height:Sn});return ce(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:tN));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,b=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),g=c.clientHeight-b-h-2*Bf-ZK,y=Math.min(m,3*Sn);m=Math.max(y,Math.min(g,4*Sn))}o({width:i.clientWidth,height:m})},"measure"),p=Nt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(nN,"useRoom");function rN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(rN,"useFullScreen");function ui({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:l,onSend:c,
onClose:d,onFrame:u}){let p=`build:${t.id}`,m=oe(qt),h=m===p,b=et(gl);_(()=>{(m===null||m==="page")&&Ft(p)},[m,p]),_(()=>()=>xn(p),[p]);let[g,y]=R(0),[x,S]=ji(e),w=b(),A=et(Os)&&w,{key:k,actionsReady:v,
canUseBackend:E}=et(pr),{player:N,opened:C}=Fo({scope:"build",id:t.id,reload:g,game:t,queryFn:bl(t.id,b),enabled:h,canRequest:w,followBuild:!0,target:k}),K=I(null),B=I(null),z=_e(Ge=>{B.current=Ge,u(Ge)},
[u]),T=I(null),M=`${C}:${N.data?.buildId??N.data?.romSha256}`,P=h&&N.data?.url?`${M}:${N.data.url}`:null,U=I([]);_(()=>{let Ge=U.current.filter(Te=>Te.frame===B.current);if(U.current=A?[]:Ge,A)for(let Te of Ge)
Te.submit()},[P,A]);let[L,O]=R(null),q=L&&L.frame===P&&h?L:null,H=Fn({ctx:e,frameKey:P,frameRef:B,scopeRef:K,visible:h&&!q}),W=N0(H),{aside:ie}=et(ii),[Y,Q]=R(()=>!ie&&x.panel),[re,ee]=R(!1),te=Y&&!q&&
!W.active,me=nN(K,te,x.view),de=rN(T),G=!!ie&&!W.active&&!Y,Z=me.width<(W.active?eN:X0+320+2*Bf),V=Nf(k,t.id,n,i?.n,N.data?.buildId??N.data?.romSha256),ke=I(x.panel);_(()=>{ke.current!==x.panel&&(ke.current=
x.panel,Q(x.panel))},[x.panel]),_(()=>O(null),[P,V]),_(()=>{if(!W.active)return;let Ge=s(Te=>{Te.key==="Escape"&&!Te.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.addEventListener(
"keydown",Ge),()=>window.removeEventListener("keydown",Ge)},[W.active]);let ge=N.data?.skins??[],$e=I(null),pe=s(Ge=>ge.some(Te=>Te.id===Ge),"has"),Se=$e.current?.frame===P?$e.current.id:null,ae=pe(x.
finish)?x.finish:Se??N.data?.skin??"";pe(ae)&&($e.current={frame:P,id:ae});let le=ue(()=>`view=${x.view}&color=${ae}`,[P]),Ce=!!N.data?.url&&H.frame.ready,Je=t.state==="ready"&&t.rom?.sha256&&t.rom.sha256===
N.data?.romSha256&&_l(t)===(N.data.buildId??N.data.romSha256),Xe=h&&Ce&&v&&A&&!H.frame.paused&&!q&&!W.active,Ye=oe(cr)[t.id],xe=l?.gameId===t.id&&l.at===t.presentedAt&&(!Ye||Ye.t===l.at)&&Je&&t.imageVersion!==
void 0?t:null,Fe=an(xe,Xe),Ie=Yi({ctx:e,frameKey:P,frameRef:B,snap:H.snap,canUseBackend:E,gameId:Fe&&!Fe.thumb?xe.id:null,playing:Xe}),De=s(()=>{H.send(At.VIEW,{view:x.view}),H.send(At.FINISH,{id:ae})},
"sync");_(()=>{Ce&&De()},[Ce,x.view,ae]);let rt=Z?0:G?XK:W.active?JK:X0,kt=de?{width:screen.width,height:screen.height}:{width:Math.max(160,me.width-rt-2*Bf),height:Math.max(Sn,me.height)},fe=Jh(x.view,
x.scale,kt);_(()=>{G&&K.current?.scrollIntoView?.({block:"end"})},[G,fe.height]);let wt={onAsk:s(()=>{J0({bridge:H,game:t,stored:n,canUseBackend:E})},"onAsk"),onAnnotate:W.start,onShot:s(()=>H.press("\
screenshot"),"onShot")},Ee=s(async()=>{let Ge=B.current;if(Ge){ee(!0);try{await B0({bridge:H,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:E,sameFrame:s(()=>B.current===Ge,"sameFrame"),
defer:s(Te=>U.current.push({frame:Ge,submit:Te}),"defer")})}finally{ee(!1)}}},"done"),se=a(Q0,{controls:t.card?.controls,bindings:H.frame.buttons,frameRef:B,active:Ce&&!q&&!H.frame.paused,stacked:te&&
!Z},M),Ve=W.active?a(T0,{annotate:W,layout:Z?"tabs":"side"}):G?f("div",{className:"cs-ip-aside",children:[se,ie]}):se,Ze=N.data?.url&&a(V0,{bridge:H,build:i?.n,canUseBackend:E,ctx:e,enabled:A&&Ce,frameRef:B,
game:t,note:r,onSend:c,open:Y,ready:Ce,report:o,sessionKey:V,setOpen:Q,onPin:s(Ge=>O({...Ge,frame:P}),"onPin")},V),Ne=W.active?a(P0,{busy:re,count:W.marks.length,onCancel:W.cancel,onDone:s(()=>{Ee()},
"onDone"),title:t.title}):a(M0,{...wt,fits:fe.fits,finish:ae,frame:H.frame,build:i?.n,onClose:d,onFull:s(()=>{T.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(Ge=>Ge==="restart"?H.
press("restart"):H.press("record-video"),"onMore"),prefs:x,ready:Ce,setPrefs:S,skins:ge,title:t.title}),Qe=h?f("div",{className:q?"cs-ip-stage marking":"cs-ip-stage",children:[a(Kn,{game:t,onRefresh:s(
()=>y(Ge=>Ge+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:q?!0:void 0,ref:T,children:a("div",{className:"cs-ip-fit",style:{width:`${fe.
width}px`,height:`${fe.height}px`},children:a(Nn,{ctx:e,frameKey:M,frameRef:z,game:t,onLoad:Ie,player:N,query:le,ready:Ce,visible:!0})})}),q?a($0,{capture:q,cancel:s(()=>O(null),"cancel")}):null]}):a(
ur,{onBring:s(()=>Ft(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Z?" narrow":""}${te?" testing":""}`,ref:K,children:[q?null:Ne,f("d\
iv",{className:"cs-ip-body",children:[Qe,Z?null:Ve]}),Z?Ve:null,a("div",{hidden:!!(q||W.active||!h),children:Ze})]})}s(ui,"InlinePlayer");var oN=new Set(["project_create","project_create_blank","project_select"]);function Z0(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(oN.has(Ct(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(Z0,"rootOf");var sd=/\s*\((recommended|suggested)\)\s*$/i;function sN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(g=>o[g.qid]),m=s((g,y)=>i(x=>({...x,[g]:y})),"pick"),h=I(null);_(()=>{let g=s(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let S=Number(y.key),w=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(w?.choices)?w.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),m(w.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[o]);let b=s(async()=>{u(!0);try{await Fp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((g,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
g.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(g.choices)?g.choices:[]).map((x,S)=>{let w=sd.test(x),A=x.replace(sd,"");return f("button",{"aria-pressed":o[g.qid]===x,className:"\
cs-b-choice",onClick:s(()=>m(g.qid,x),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(x=>{let S=x.target.value;c(w=>({...w,[g.qid]:S})),m(g.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[g.qid]??""})]},g.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{b()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ke} is waiting for you`}),a(j,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(sN,"BuildQuestions");function ew({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ba[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ke} needs your OK`:`${Ke} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Fp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ba[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(sN,{item:t,stored:e})]})}s(ew,"BuildPromptCard");function tw({chat:e,onStop:t}){let n=En(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Ke} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ke} is ${Yt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Ke} is writing`:e.activity==="compacting"?`${Ke} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ke} is getting the next step ready`:`${Ke} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ke} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Wi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>$n(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(tw,"BuildStatus");var iN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function nw(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(nw,"firstVisibleTurn");function rw(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(iN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(rw,"placeFromTurns");function ow(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return rw(r,nw(r,t),t,n)}s(ow,"readingPlace");var Ia=new Map;function sw(e,t,n){if(n)return Ia.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=nw(i,r);return e&&l?Ia.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Ia.delete(e),rw(i,l,r,o)}s(sw,"trackScrollPlace");function Mf(e,t,n){let r=t.findIndex(o=>o.key===Ia.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Mf,"placeLimit");function iw(e,t){let n=Ia.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(iw,"returnToPlace");function aw(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(aw,"firstSend");function lw(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(lw,"settleEntries");var aN={added:"+",changed:"~",removed:"−"};function cw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(ei(r)?r:ti(t,r));return o?{path:o,version:n,kind:Nr(o),step:e.text}:null}s(cw,"changeImage");
function dw(e,t){let n=Wc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:cw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&xf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Rt(p),unlisted:!0,image:cw({asset:p,text:Rt(p)},t,c)}))],edited:l,primary:i}}s(dw,"buildCardArt");function lN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Qr(t?e:null,c),p=Qr(e,d),m=et(cn),[h,b]=R(null),g=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!g&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
x=s(async()=>{b("busy");try{let A=await be(Im,{path:e,root:m,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");Ll(e,A.path),b("undone")}catch(A){b(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${Ae(A).message}`})}},"undo"),S=s((A,k,v)=>a("button",{"aria-label":g?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(E=>i?.({path:e,version:v?d:c,kind:Nr(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(mo,{loaded:A})}),"side"),w=g&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[g?S(u.asset,"Before",!1):null,g?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,g?"A\
fter":y,!0),g?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>b("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{x()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Rt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(lN,"BeforeAfter");function uw({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:aN[e.kind]??"~"}),e.image?a(Na,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(uw,"ChangeRow");function cN({change:e,onOpen:t}){let{state:n}=Qr(e.image.path,
e.image.version);return n==="none"?null:a(uw,{change:e,onOpen:t})}s(cN,"UnlistedRow");function dN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?cN:
uw,{change:n,onOpen:t},r))})}s(dN,"ChangeList");function pw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,size:13})})}s(pw,"Mark");function Pf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(pw,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Pf,"Lines");function pi({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(pi,"Section");function fw({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:b}){let[g,y]=R(!1),x=o?.state==="failed",{changes:S,edited:w}=e,{tested:A,failed:k,untested:v}=kb(l),E=l?.notes??
[],N=l?.difficulty,C=i.unfinished,K=x?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Rt(t):"Done"),B=l?.summary,z=[...new Set([t,...w])].filter(Boolean),T=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([L])=>L),M=B||S.length||T.length||N||C||n,P=z.map(L=>a(lN,
{actions:d&&!p,alone:!o&&L===t,from:i.startedAt,onOpen:m,onSend:h,path:L,to:i.endedAt},L)),U=u&&!x;return f("div",{className:x?"cs-b-bc bad":U?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
x?null:r,...U?P:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:U?K:void 0,children:K}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Bs(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
b]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...U?[]:P,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([L,O,q,H])=>f("li",{children:[a(pw,{icon:O,tone:q}),a("b",{children:L}),a("span",{children:H})]},H))}):null,x&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null,M?f("button",{"aria-expanded":g,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!g),"onClick"),type:"button",children:["Details",a(D,{name:g?"chevron-down":"chevron-right",size:11})]}):null]}),g?f("div",{className:"cs-b-bc-details",children:[B?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:B}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((L,O)=>a("p",{children:L},O))]}):null,S.length?a(pi,{heading:S.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(dN,{changes:S,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(pi,{heading:"Play-tested",wide:!0,children:a(Pf,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(pi,{heading:"Failed",wide:!0,children:a(Pf,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(pi,{heading:"Not tested",children:a(Pf,{icon:"circle-large",lines:v,one:!0})}):null,E.length?a(pi,{heading:"You might notice",children:E.map((L,O)=>a("p",{children:L},
O))}):null,N?a(pi,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(fw,"BuildCard");function mw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Hs(e,n),"onClick"),type:"button",children:n},n))})}s(mw,"NextSteps");function hw({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=$t(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Na,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(D,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(hw,"FrameReplay");var uN="800px 0px",gw=new WeakMap;function pN(e,t){let n=e.closest(".cs-b-tx"),r=gw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:uN})},gw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(pN,"whenNear");function bw(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:pN(e.current,()=>n(!0)),[t]),[e,t]}s(bw,"useNearView");var Tf=new Map;function xw(e,t){let[n,r]=R(()=>e!=null&&Tf.has(e)?Tf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Tf.set(e,c),c}),"set")]}s(xw,"useKeptState");var fN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function yw(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
fN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(yw,"useFoldBody");var id="cs-b-fold";function mN({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),l=I(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ce(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ce(()=>Nt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(id,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(mN,"Thought");function ad({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(mN,{text:e.text.trim()}):
a(kn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(ad,"Said");function hN({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(sd,"")},r))}):null]})}s(hN,"Answered");function ss({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Wi(e-t):""}),n]})}s(ss,
"TraceRow");function gN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(oi,{asset:n})},`${n.path}\
#${n.version}`))})}s(gN,"AssetStack");function Da({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=rl(),[p,m]=xw(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,b=yw(h&&e.entries.length>0),g=I(null),y=I(!1);ce(()=>{let K=g.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,g.current.focus()),K&&(K.inert=!h)},[h]);let x=e.steps.
length,S=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(D,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?Rs(r-n):null,k=t?e.running?Yt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",E=new Map;for(let K of e.assets){let B=E.get(K.version)??
[];B.push(K),E.set(K.version,B)}let N=Wc(e,i),C=b.drawn?e.entries.map((K,B)=>K.type==="step"?a(ss,{at:K.tool.startedAt,since:n,children:a(ts,{assets:E.get(K.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${B}`):a(ss,{at:K.item.at,since:n,children:K.type==="asked"?a(hN,{item:K.item}):a(ad,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${B}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:g,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Ms,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(D,{name:h?"chevron-down":"chevron-right",size:12})]}),N.length&&!h?f("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(N[0],K.currentTarget),"onClick"),type:"button",children:[a(gN,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),b.drawn?a("div",{className:b.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:b.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(Da,"Worked");function ww({user:e,notice:t=null,stored:n}){return e.notice?a(Wy,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Oc,{item:r},no(r)))}):null,a("span",{children:e.text})]})}s(ww,"UserMessage");function bN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:b,onFrame:g,onOpenAsset:y,onSend:x,isLast:S,helpers:w=null,pickedHelper:A=null}){let k=w?.helpers??[],v=Oy(Ma(e,d),w?.stepIds??
[]),E=k.filter(pe=>pe.status==="working"&&(pe.waited||!t)),N=e.user,C=v.end,K=C?.at??null,B=t||e.items.length>0,z=N?.at??C?.startedAt??null,T=et(Uc),M=t||!T&&v.entries.length>0,P=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,U=v.report,L=!t&&(l||U),O=t?null:dw(v,d),q=l?.state==="failed"?null:O?.primary,H=v.frames,W=H.at(-1)??null,ie=[...v.assets];for(let pe of[...H,...Ba(v.replies,
d),...O?.changes.map(Se=>Se.image)??[]])pe&&!ie.some(Se=>Se.path===pe.path&&Se.version===pe.version)&&ie.push(pe);let Y=I(null);Y.current=ie;let Q=_e((pe,Se)=>{let ae=Y.current,le=ae.findIndex(Ce=>Ce.
path===pe.path&&Ce.version===pe.version);le===-1?y([...ae,pe],ae.length,Se):y(ae,le,Se)},[y]),re=m&&!o,[ee,te]=bw(),me=!t&&l?.state!=="failed"&&!q&&W?a(hw,{frames:H,onOpen:Q}):null,de=q?l?[]:[q]:me?H.
map(pe=>pe.path):[],G=null,Z=null;i&&c&&(o?Z=L?a("span",{children:`Playable again when ${Ke} finishes`}):null:re?G=a(ui,{onSend:x,build:l,ctx:u,game:c,note:v.note,onClose:b,onFrame:g,report:U,stored:p,
delivery:v.unfinished?null:v.delivery},`player:${c.id}`):Yn(c)?G=a(os,{game:c,onPlay:h,state:"ready"}):G=a(os,{game:c,state:"unplayable"}));let V=re||L||q?null:G,ke=L||q?a(fw,{art:O,primary:q,replay:me,
play:re?null:G,at:K,build:l,chatBusy:o,isLast:S,line:!!l&&!i,onOpenAsset:Q,onSend:x,parts:{...v,startedAt:z??null,endedAt:C?.at??null},playLabel:Z,report:U}):me,ge=v.outro.map((pe,Se)=>a(kn,{item:pe,featuredPaths:de,
onOpenAsset:Q,root:d},`o${Se}`)),$e=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ee,children:[N?a(ww,{notice:w?.notice,stored:p,user:N}):null,...e.items.filter(pe=>pe.
kind==="user"&&pe.followup).map((pe,Se)=>a(ww,{user:pe},pe.submission??`followup${Se}`)),B?f("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("\
div",{className:"cs-b-who",children:`${vt(N.model).name}${N.effort?` · ${Mo(N.effort)}`:""}`}):null,...v.intro.map((pe,Se)=>a(kn,{item:pe,featuredPaths:de,onOpenAsset:Q,root:d},`i${Se}`)),M?a(Da,{endedAt:C?.
at??null,folded:T,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:Q,parts:v,root:d,startedAt:z??n??(t?Date.now():null),status:P},"worked"):null,k.length?a(qy,{helpers:k,picked:A,stored:p},"helpers"):null,
E.length?a($y,{helpers:E,stored:p},"waiting"):null,...ge,ke,re?G:null,V&&v.note?f("div",{className:"cs-b-bc",children:[V,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.
note})})]}):V,...v.errors.map((pe,Se)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",
{className:"cs-small",children:pe.text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(pe.text)&&a(j,{size:"sm",variant:"outline",onClick:s(
()=>F.navigate(Fr(/api key/i.test(pe.text)?"keys":"accounts",void 0,nn())),"onClick"),children:"Reconnect provider"}),S&&!o&&pe.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>x(pe.resend.
text,pe.resend.shown,pe.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Se}`)),v.buildFailed&&!t&&!L?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(
j,{onClick:s(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null]}):null,C?.status==="interrupted"&&S&&!o?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,S&&!o&&!t?a(mw,{stored:p,suggestions:U?.suggestions}):null]}):null]});return a(Wu.Provider,{value:!te,children:$e})}s(bN,"TurnView");var xN=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),vw=Lr(bN,(e,t)=>xN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var fi=40,kw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Aw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let b=et(ii),g=t?.items??[],y=!!t?.busy,x=ue(()=>Rr(g,y),[g,y]),S=I(new Map),w=ue(()=>{let G=new Map;for(let Z of qc(x)){let V=JSON.stringify(Z),ke=S.current.get(Z.key),ge=ke&&ke.sig===
V?ke.build:Z;S.current.set(Z.key,{sig:V,build:ge}),G.set(Z.index,ge)}return G},[x]),A=I(new Map),k=ue(()=>{let G=new Map;for(let[Z,V]of Hc(x,t?.helpers)){let ke=JSON.stringify(V),ge=A.current.get(Z);A.
current.set(Z,ge&&ge.sig===ke?ge:{sig:ke,bundle:V}),G.set(Z,A.current.get(Z).bundle)}return G},[x,t?.helpers]),v=oe(Ys),E=ue(()=>v?.stored===r?Yc(k,v):null,[k,v,r]),N=et(cn),C=I(null),K=I(!0),[B,z]=R(
!1),[T,M]=R(()=>Mf(r,x,fi)??fi),P=I(!1);ce(()=>{let G=Mf(r,x,fi);P.current=G!==null,K.current=G===null,M(G??fi),z(G!==null)},[r]),ce(()=>{aw(g)||lw(C.current)},[r,T]);let U=I(null);ce(()=>{let G=C.current;
G&&(P.current?(P.current=!1,iw(r,G),O()):U.current!=null?(G.scrollTop=G.scrollHeight-U.current,U.current=null):K.current?G.scrollTop=G.scrollHeight:z(!0))},[g,t?.queued,T]);let L=I(null),O=s(()=>{L.current=
ow(C.current)},"noteReading");_(()=>{let G=C.current,Z=G?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let V=new ResizeObserver(()=>{let ge=L.current;U.current==null&&(K.current?G.
scrollTop=G.scrollHeight:ge?.node.isConnected&&(G.scrollTop+=ge.node.getBoundingClientRect().top-G.getBoundingClientRect().top-ge.offset,K.current=!!ge.closing&&kw(G),z($e=>$e&&!K.current)))}),ke=s(ge=>{
K.current=!1,L.current={...ge.detail,node:ge.target,offset:ge.target.getBoundingClientRect().top-G.getBoundingClientRect().top}},"hold");return V.observe(Z),G.addEventListener(id,ke),()=>{V.disconnect(),
G.removeEventListener(id,ke)}},[r]);let q=s(()=>{let G=C.current;G&&(K.current=kw(G),L.current=sw(r,G,K.current),K.current&&B&&z(!1))},"onScroll"),H=s(()=>{let G=C.current;K.current=!0,z(!1),G?.scrollTo?.(
{behavior:"smooth",top:G.scrollHeight})},"jump"),[W,ie]=R(null);_(()=>{if(!m)return;let G=x.findIndex(V=>V.key===m.key);if(G===-1)return;if(G<x.length-T){M(x.length-G);return}let Z=C.current?.querySelector?.(
`[data-turn="${m.key}"]`);Z&&(h(null),K.current=!1,Z.scrollIntoView?.({block:"start"}),O(),ie({node:Z}))},[m,T,x,h]),_(()=>{if(!W)return;let{node:G}=W;G.setAttribute("data-flash","true");let Z=setTimeout(
()=>G.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),G.removeAttribute("data-flash")}},[W]);let Y=et(ns),Q=_e((G,Z,V)=>Y({assets:G,index:Z,opener:V}),[Y]),re=ue(()=>{for(let G=x.length-
1;G>=0;G-=1)if(Py(x[G]))return G;return-1},[x]),ee=Math.max(0,x.length-T),te=x.length-1,me=ue(()=>{let G=[],Z=null;return x.forEach((V,ke)=>{G[ke]=Z,V.user?.model&&(Z={model:V.user.model,effort:V.user.
effort??""})}),G},[x]),de=Vc(t);return a(Pa.Provider,{value:de,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:C,children:f("div",{className:"cs-b-col",
children:[ee>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let G=C.current;U.current=G?G.scrollHeight-G.scrollTop:null,M(Z=>Z+fi)},"onClick"),size:"sm",variant:"ghost",children:`Sho\
w ${Math.min(ee,fi)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(ee).map((G,Z)=>{let V=ee+Z;return a(vw,{build:w.get(V)??null,chatBusy:y,ctx:e,game:V===re?o:null,isLast:V===te,helpers:k.
get(G.key)??null,pickedHelper:k.get(G.key)?.helpers.includes(E)?E:null,latestBuild:V===re,live:y&&V===te,turnStartedAt:y&&V===te?t?.turnStartedAt??null:null,previousModel:me[V]??null,onClosePlayer:c,onFrame:d,
onOpenAsset:Q,onPlay:l,onSend:u,playerOpen:V===re&&i,root:N,stored:r,turn:G},G.key)}),n,...Op(t).map((G,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${Ke} reads this when it finishes`}),a("span",{children:G.text})]},`q${Z}`)),t?.lost?.length&&!y?a(yN,{chat:t,stored:r},"lost"):null,re===-1&&
(i||Yn(o))&&x.length&&!y?a("div",{className:"cs-b-her",children:i?a(ui,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(os,{game:o,onPlay:l,state:"ready"})}):
null,b.tail]})}),B?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(Aw,"Transcript");function yN({chat:e,stored:t}){let n=Op(
e).length,r=na();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(D,{name:"debug-pause",size:14}),a("b",{children:`${Ke} stopped partway through`})]}),a("p",
{className:"cs-small",children:`Hermes restarted while ${Ke} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} wait\
ing messages`}.`:`Continue to have ${Ke} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.
resuming||r),onClick:s(()=>{Yb(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(yN,"LostTurnCard");function Sw({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=et(pr),u=oe(t),p=_e(v=>t.set(v?c:null),[t,c]),{openFor:m,since:h,capture:b}=oe(e),g=oe(h),y=oe(cr),x=y[c],S=x?.fromHistory?x:null;
_(()=>{b()},[b,S]),_(()=>{if(!c||o?.busy||o?.opening)return;let v=e.get(),E=x&&x.seq>(v.seen[c]?.seq??0),N=v.startedChat&&[x?.sessionId,x?.conversationId].some(K=>K===v.startedChat||pn.get(K)===v.startedChat),
C=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!S&&g!==void 0;v.since===h&&E&&(N||C)&&(e.set({...v,openFor:c,seen:y}),l())},[e,c,y,x,S,h,g,o?.busy,o?.opening,l]);let w=g!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(w&&A&&c&&m===c&&Yn(r,u===c)),onBound:s(v=>q0(d,c,v),"onBound"),onFrame:p,onPlay:_e(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:cr.get()})),"onClosePlayer")}}s(Sw,"useInlinePlayer");function Ew(e,t,n){let[r]=R(()=>t!==null?t:We(e,Hr(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Me(e,Hr(e,"buildSelected"),t)},[e,n,o,t]),o}s(Ew,"useBuildSelection");function Cw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=oe(ze),b=oe(so),[g,y]=R({
bound:{},released:{}}),x=Ew(n,p,c),S=ue(()=>r.map(ne=>{let xe=ne.session&&g.released[ne.id]!==ne.session.storedId?ne.session:null,Fe=g.bound[ne.id],Ie=xe?.storedId,De=(!Ie||Ie===Fe?.replaces?Fe?.stored:
null)??Ie??null;return{...ne,session:xe,title:ne.displayTitle||ne.title,buildSession:De}}),[r,g.bound,g.released]),w=ue(()=>[...Array.isArray(d)?d:[],...i.filter(ne=>!(d??[]).some(xe=>xe.storedId===ne.
storedId))].filter(ne=>!S.some(xe=>xe.buildSession===ne.storedId)),[d,i,S]),A=x.startsWith("pending:")?x.slice(8):null,k=A?S.find(ne=>ne.buildSession===A):null;_(()=>{k&&c(k.id)},[k?.id]),_(()=>{w.some(
ne=>h[ne.storedId]?.busy===!1)&&l()},[w.map(ne=>h[ne.storedId]?.busy).join(",")]);let v=k??S.find(ne=>ne.id===x)??null,E=w.find(ne=>ne.storedId===A)??null,N=x!=="new"&&!v&&!E,C=o&&N&&!A&&m.includes(x),
K=o&&N&&(A?!h[A]?.busy:!C),B=N&&(!o||!A),z=s(ne=>{e&&u.choose(ne===x?null:()=>c(ne))},"select");_(()=>{K&&z("new")},[K,x]),_(()=>(cc.set(v?.id??null),()=>cc.set(null)),[v?.id]);let T=!!(v?.session&&v.
session.thisProfile===!1),M=T?null:v?.buildSession??E?.storedId??null,P=M?h[M]:null,[U,L]=R({}),O=v&&M&&U[v.id]===M?M:null,q=!!(v&&!T&&(!M||O));_(()=>{L(ne=>{let xe=Object.entries(ne).filter(([Fe,Ie])=>S.
some(De=>De.id===Fe&&De.buildSession===Ie));return xe.length===Object.keys(ne).length?ne:Object.fromEntries(xe)})},[S]);let[H,W,ie]=Al(n,x==="new"||q),Y=b.has(v?.id),Q=!!(P?.opening||M&&!q&&!P?.runtime&&
!P?.failure&&!P?.missing&&!P?.deleted);_(()=>{M&&P?.runtime&&jb(M,P.runtime)},[M]),_(()=>{!M||P?.runtime||P?.opening||P?.failure||P?.deleted||(v?.session?.storedId===M&&v.session.exists===!1?Ue(M,ne=>ne.
missing?ne:{...ne,missing:!0}):yc(M,v?.id))},[M,P?.runtime]),_(()=>{M&&P&&!P.busy&&(P.lastCompleteAt??0)>(P.seenAt??0)&&Ue(M,ne=>({...ne,seenAt:Date.now()}))},[M,P?.lastCompleteAt,P?.busy]);let re=Sw(
u,v,P,!B&&!T,l),ee=s(()=>Tt()?(F.notify({kind:"warning",message:dn}),!0):!1,"refuseWhileUpdating"),te=s(async({idea:ne,name:xe,plan:Fe})=>{if(ee())return!1;let Ie=null;try{Ie=await Gp(xe.trim()||"New \
game",H,ie.data);let De=await qn({action:"start",stored:Ie,name:xe.trim()||null,plan:Fe}),rt=await Nl(Ie,De?.pending?.createdAt);if(!await Jo(Ie,ne.trim(),ne.trim(),[],{mustLand:!0}))return qn({action:"\
cancel",stored:Ie}).catch(()=>{}),Tt()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let kt={storedId:Ie,name:xe.trim()||null,createdAt:Date.
now()/1e3};return t(fe=>[...fe,kt]),u.accept(rt,()=>c(`pending:${Ie}`)),l(),!0}catch(De){return F.notify({kind:"error",message:`Could not start the conversation: ${Ae(De).message}`}),Ie&&qn({action:"c\
ancel",stored:Ie}).catch(()=>{}),!1}},"startGame"),me=s(async ne=>{try{await qn({action:"cancel",stored:ne.storedId})}catch(xe){F.notify({kind:"error",message:`Could not discard it: ${Ae(xe).message}`});
return}t(xe=>xe.filter(Fe=>Fe.storedId!==ne.storedId)),z("new"),l()},"discard"),de=q?null:M,G=de?P:null,Z=G?.unsettled?null:G?.items??null,V=g.bound[v?.id],ke=V&&V.stored===M?V.replaces??v.id:M??v?.id??
"",ge=I(null);(!G?.busy||ge.current===null)&&(ge.current=Z);let $e=ue(()=>qc(Rr(ge.current??[])),[ge.current]),pe=s(async(ne,xe=[],Fe=ne,Ie)=>{if(ee())return!1;let De=u.state.get().capture();if(!q)return De&&
await De,M?Jo(M,ne,Fe,xe,Ie):!1;let{id:rt,title:kt}=v;if(so.get().has(rt))return!1;so.set(new Set([...so.get(),rt]));try{let fe=await Gp(kt,H,ie.data);return ee()?!1:(await Promise.all([qn({action:"bi\
nd",game:rt,stored:fe,...O?{replace:O}:{}}),De]),re.onBound(fe),cy(n,M,v,fe),y(wt=>({...wt,bound:{...wt.bound,[rt]:{stored:fe,replaces:M}}})),l(),await Jo(fe,ne,Fe,xe,Ie))}catch(fe){return F.notify({kind:"\
error",message:`Could not start the conversation: ${Ae(fe).message}`}),!1}finally{so.set(new Set([...so.get()].filter(fe=>fe!==rt)))}},"send"),Se=s(()=>{v&&M&&P?.missing&&!so.get().has(v.id)&&L(ne=>({
...ne,[v.id]:M}))},"startOver"),ae=s(async ne=>{let xe=ne?.buildSession;if(xe){try{await qn({action:"unbind",game:ne.id,stored:xe})}catch(Fe){F.notify({kind:"error",message:`Could not stop editing ${ne.
title}: ${Ae(Fe).message}`});return}ft("session.set_hidden",{session_id:xe,hidden:!1}).catch(Fe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ae(Fe).message)),y(Fe=>{
let Ie={...Fe.bound};return delete Ie[ne.id],{...Fe,bound:Ie,released:{...Fe.released,[ne.id]:xe}}}),x===ne.id&&z("new"),l()}},"stopEditing"),le=I({key:"",value:{}}),Ce=ue(()=>{let ne={};for(let[Fe,Ie]of Object.
entries(h))ne[Fe]={busy:!!Ie?.busy,waiting:!!Ie?.items?.some(De=>(De.kind==="clarify"||De.kind==="approval")&&!De.answered),unread:Fe!==M&&(Ie?.lastCompleteAt??0)>(Ie?.seenAt??0)};let xe=JSON.stringify(
ne);return xe!==le.current.key&&(le.current={key:xe,value:ne}),le.current.value},[h,M]),Je=v?.title??E?.name??(B?"Build":"New game"),Xe=ue(()=>ex(S,w,Ce,x),[S,w,Ce,x]),Ye=ue(()=>S.filter(ne=>!ne.buildSession&&
ne.id!==x),[S,x]);return _(()=>{if(!e)return;let ne=s(xe=>{if(!(xe.ctrlKey||xe.metaKey)||xe.altKey||xe.shiftKey||!/^[1-9]$/.test(xe.key))return;let Fe=Xe[Number(xe.key)-1];Fe&&(xe.preventDefault(),z(Fe.
key))},"onKey");return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[Xe,e]),{builds:$e,composerKey:ke,discard:me,draftOptions:ie,draftPick:H,elsewhere:T,entries:Xe,
fresh:q,game:v,inlinePlayer:re,library:Ye,opening:Q,pendingItem:E,refuseWhileUpdating:ee,select:z,selected:x,send:pe,setDraftPick:W,shownChat:G,shownStored:de,startGame:te,startingGame:Y,startOver:Se,
stopEditing:ae,stored:M,title:Je,unreadable:C,waitingForSelection:B}}s(Cw,"useBuildConversation");function Kw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=n0(o,`scene:${r}`),l=I(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ce(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let b=i[h.sprite];if(!b)continue;let g=(Number(h.x)||0)*8-uf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Kr(p,fo(b,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:g*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(g*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(Kw,"SceneCanvas");function Nw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(Nw,"CoverInGame");var wN=[["½×",.5],["1×",1],["2×",2]];function Rw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(Rw,"HintBar");function _f({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(_f,"NoteBar");function vN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(vN,"Scrubber");function Bw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(vN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:wN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(Bw,"PlaybackBar");var Dn={width:160,height:144};function Mw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=I(null),{asset:d}=$t(e.path,e.version),u=es(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return ce(()=>{let h=c.current,b=h?.getContext?.("2d");if(b&&(h.width=Dn.width*l,h.height=Dn.height*l,b.imageSmoothingEnabled=!1,b.clearRect(0,0,h.width,h.height),u&&b.drawImage(u,0,0,Dn.width,Dn.height,
0,0,Dn.width*l,Dn.height*l),n&&i)){let g=Math.floor((Dn.width-p)/2),y=Math.floor((Dn.height-m)/2);Kr(b,fo(n,r),i,{flip:o?.flip,height:m,left:g*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(Mw,"OnBackground");function kN({background:e,on:t,onPick:n}){let[r,o]=rs();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(kf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(kN,"BackgroundChoice");function Pw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(kN,{background:r,on:r===t,onPick:n},r.key))]})}s(Pw,"BackgroundStrip");var AN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Tw(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=AN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Tw,"usePopupKeys");var Jn="On a background";function ld({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(ld,"Segment");function _w({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=si(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,b]=R(()=>({last:m,paths:new Set}));m&&h.last!==m&&b({last:m,paths:new Set(h.paths).add(m.path)});let g=ue(()=>r0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=g.flatMap(
([,Pe])=>Pe),[x,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=y.find(Pe=>Pe.key===x.key)??y.find(Pe=>Pe.path===x.path)??null,A=x.path,{state:k,asset:v}=$t(A,h.paths.
has(A)?null:x.version),E=es(v?.dataUrl,v),N=o?.lastCompleteAt??0,C=Xc(A,N),K=C?.kind??(v?.sprite?"sprite":v?.kind)??"image",B=K==="sprite"?C?.sprite??null:null,z=ue(()=>ed(Gc(B)),[B]),T=C?.scenes??[],
M=y.filter(Pe=>Pe.kind==="background"),P=K==="sprite"?["Alone",...B&&M.length?[Jn]:[],...T.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...T.length?["In game"]:[]]:
[],[U,L]=R(null),O=P.includes(U)?U:P[0]??"Image",[q,H]=R(null),[W,ie]=R(null),[Y,Q]=R(0),[re,ee]=R(!0),[te,me]=R(1),[de,G]=R("fit"),[Z,V]=R(null),[ke,ge]=R(0),$e=I(null),pe=I(null),Se=I(null),ae=l0(Se),
le=z[q]??z.find(Pe=>Pe.name===x.state)??z[o0(z)]??null,Ce=td(le),Je=Ce.includes(W)?W:Ce[0]??"",Xe=ci(le,Je),Ye=Xe?.frames??[],ne=Ye.length?Y%Ye.length:0,xe=(O==="Alone"||O===Jn)&&Ye.length>1,Fe=O==="A\
lone"&&Ye.length>1,Ie=C?.palette?.colors??null,De=M.find(Pe=>Pe.key===Z)??M[0]??null,rt=T[ke]??T[0]??null,kt=o?.assetChange?.path===A,fe=!!c,Ee=i0(v,C)&&(fe||!!(d&&zp(o))),se=w?.name??v?.name??Rt(A),Ve=B?.
name||se,Ze=K==="sprite"?[Ve,z.length>1?le?.name:""].filter(Boolean).join(" "):se;_(()=>{L(null),G("fit"),Q(0),H(null),ge(0),ee(!0)},[A,x.version]),_(()=>Q(0),[q,Je]),_(()=>{if(!xe||!re)return;let Pe=setInterval(
()=>Q(wi=>(wi+1)%Ye.length),ri(B?.animSpeed)/te);return()=>clearInterval(Pe)},[xe,re,Ye.length,B?.animSpeed,te]),ce(()=>{let Pe=r??document.activeElement,wi=$e.current;return wi?.focus({preventScroll:!0}),
()=>{let vi=document.activeElement;Pe?.isConnected&&(wi?.contains(vi)||vi===document.body)&&Pe.focus({preventScroll:!0})}},[r]);let Ne=[E?.naturalWidth??0,E?.naturalHeight??0,48];O===Jn?Ne=[Dn.width,Dn.
height,48]:O==="In game"&&rt?Ne=[(Number(rt.width)||20)*8,(Number(rt.height)||18)*8,48]:Xe&&(Ne=[B.canvasWidth,B.canvasHeight,140]);let Qe=de==="fit"?c0(ae,...Ne):de,Ge=O!=="In game"||K!=="cover",Te=s(
Pe=>{L(Pe),G("fit")},"showView"),mn=s(Pe=>S({key:Pe.key,path:Pe.path,version:Pe.version}),"pick"),xi=s(Pe=>mn(y[(y.indexOf(w)+Pe+y.length)%y.length]),"stepPiece"),yi=s(Pe=>{ee(!1),Q((ne+Pe+Ye.length)%
Ye.length)},"stepFrame"),Re=y.length>1&&w;Tw({background:P.includes(Jn)?()=>Te(O===Jn?"Alone":Jn):null,close:u,note:Ee?()=>pe.current?.focus():null,piece:Re?xi:null,play:xe?()=>ee(Pe=>!Pe):null,side:Fe?
yi:Re?xi:null,zoom:Ge?Pe=>G(Pe>0?nd(Qe):rd(Qe)):null},pe);let ot;k==="loading"||!E&&k!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):E?O===Jn?ot=a(Mw,{animation:Xe,background:De,colors:Ie,image:E,
scale:Qe,sprite:B,tiles:Ye[ne]}):O==="In game"&&K==="cover"?ot=a(Nw,{game:i,image:E}):O==="In game"&&rt?ot=a(Kw,{highlight:B?.id??null,refresh:N,scale:Qe,scene:rt}):Xe?ot=a(di,{colors:Ie,flip:Xe.flip,
image:E,scale:Qe,sprite:B,tiles:Ye[ne]}):ot=a(d0,{image:E,scale:Qe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let vo=null;O==="In game"&&K!=="cover"&&T.length>1?vo=
a(ld,{labels:T.map(Pe=>Pe.name),onPick:ge,value:T.indexOf(rt)}):O!=="In game"&&Ce.length>1&&(vo=a(ld,{labels:Ce,onPick:s(Pe=>ie(Ce[Pe]),"onPick"),value:Ce.indexOf(Je)}));let Gr=O!=="In game"&&z.length>
1?a(ld,{className:"cs-v-states",labels:z.map(Pe=>Pe.name||Ve),onPick:H,value:z.indexOf(le)}):null,Zk=s(Pe=>{let{[A]:wi,...vi}=l;return c(Pe?{...vi,[A]:{name:se,text:Pe}}:vi),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:f("div",{"aria-label":Ze,"aria-modal":"true",className:"cs-v",onClick:s(Pe=>Pe.stopPropagation(),"onClick"),ref:$e,role:"dialog",tabIndex:-1,children:[f("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Ve}`:s0(K)??Lc[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:Ze}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(D,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(p0,{notes:l,onPick:mn,sections:g,
selected:w,sprite:B&&z.length?{colors:Ie,direction:Je,image:E,info:B,onState:H,stateIndex:z.indexOf(le),states:z}:null}),f("div",{className:"cs-v-main",children:[P.length>1||vo||Gr?f("div",{className:"\
cs-v-views",children:[P.length>1?a(ld,{labels:P,onPick:s(Pe=>Te(P[Pe]),"onPick"),value:P.indexOf(O)}):null,Gr,a("span",{className:"cs-grow"}),vo]}):null,a(u0,{dark:O===Jn,frameTag:Fe?`Frame ${ne+1} / ${Ye.
length}`:null,onStep:Re?xi:null,scale:Qe,setZoom:G,stageRef:Se,working:kt,zoomable:Ge,children:ot}),O===Jn?a(Pw,{backgrounds:M,onPick:s(Pe=>V(Pe.key),"onPick"),picked:De}):null,Fe?a(Bw,{frame:ne,frames:Ye.
length,onFrame:s(Pe=>{ee(!1),Q(Pe)},"onFrame"),onPlaying:ee,onSpeed:me,onStep:yi,playing:re,speed:te}):null,fe?a(_f,{action:"Save note",disabled:!Ee,initial:l[A]?.text??"",inputRef:pe,onSubmit:Zk,placeholder:"\
Note on this piece"},A):a(_f,{action:"Send",disabled:!Ee,inputRef:pe,onSubmit:s(Pe=>!!Pe&&d(Pe,Pe,[{path:A,name:v?.name??Rt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(Rw,{hints:[Re?["↑ ↓",
"Pieces"]:null,Fe?["← →","Frames"]:Re?["← →","Pieces"]:null,xe?["Space","Play"]:null,Ge?["+ −","Zoom"]:null,P.includes(Jn)?["B","Background"]:null,Ee?["N",fe?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(_w,"AssetPopup");function Iw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:b=!1,backendReady:g=!0,
updating:y=!1}){let x=oe(Ys),[S,w]=Xy(e),[A,k]=R(null),[v,E]=R(null),N=Cw({backendReady:g,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:C,composerKey:K,discard:B,draftOptions:z,draftPick:T,elsewhere:M,entries:P,fresh:U,game:L,inlinePlayer:{onClosePlayer:O,onFrame:q,onPlay:H,playerOpen:W},library:ie,
opening:Y,pendingItem:Q,refuseWhileUpdating:re,select:ee,selected:te,send:me,setDraftPick:de,shownChat:G,shownStored:Z,startGame:V,startingGame:ke,startOver:ge,stopEditing:$e,stored:pe,title:Se,unreadable:ae,
waitingForSelection:le}=N,[Ce,Je]=R(null);_(()=>Je(null),[Z,L?.id]);let Xe=s((Ne,Qe,Ge,Te)=>me(Ne,Ge??[],Qe??Ne,Te),"sendFromTurn"),Ye=a(tx,{entries:P,library:ie,onRequestSeen:s(()=>E(null),"onRequest\
Seen"),request:v,onDiscard:s(Ne=>B(Ne),"onDiscard"),onOpenChat:$n,onSelect:ee,onStop:$e,selected:te,title:Se}),ne=C0({chat:G,ctx:e,game:L,hardwareOn:b,onLibraryChanged:m,onPlay:H,pending:Q,playing:W,send:s(
Ne=>me(Ne),"send")}),xe=sy(e,!M&&g&&!y?L:null,Z,G?.busy),Fe=te==="new"?a("header",{className:"cs-b-head",children:Ye}):f("header",{className:"cs-b-head",children:[Ye,xe.header,ne?ne.track:a(Jb,{builds:C,
chat:G,game:L}),ne?null:a("span",{className:"cs-grow"}),L&&!M?a(Yr,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(y||G?.busy)}}):null,L&&!M?a(Xb,{builds:C,busy:!!(G?.busy||G?.opening||G?.missing||
G?.failure||ke||y),game:L,stored:Z,onRestore:s((Ne,Qe,Ge)=>!re()&&Qb(L.id,Ne,Qe,Ge,(Te,mn)=>me(Te,[],mn,{mustLand:!0}),m),"onRestore"),onShow:s(Ne=>k({key:Ne,stored:Z}),"onShow")},L.id):null,Q&&!G?.busy?
a(j,{onClick:s(()=>{B(Q)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Ie=G?.runtime&&G.busy?G.items?.find(Ne=>(Ne.kind==="clarify"||Ne.kind==="approval")&&!Ne.answered):null,De=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Ke} what to make or change in ${Se}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),rt=u||(ae?"Could not read the selected game.":null),kt=rt?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:rt},"library-error"):null,fe;le?fe=rt?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):M?fe=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):G?.missing?fe=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(j,{disabled:ke,
onClick:ge,size:"sm",children:"Start a new conversation"}):null]}):G?.failure?fe=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${G.failure}`}),
a(j,{onClick:s(()=>{xa(Z)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!G?.items?.length||G.unsettled)&&!G?.busy?fe=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[De,xe.inline,(W||Yn(L))&&!Y?a("div",{className:"cs-b-her",children:W?a(ui,{delivery:null,ctx:e,game:L,onSend:Xe,note:null,onClose:O,onFrame:q,stored:Z},`player:${L.id}`):a(os,{game:L,onPlay:H,
state:"ready"})}):null]})}):fe=a(Aw,{chat:G,contributions:xe.inline,ctx:e,empty:De,game:L,onClosePlayer:O,onFrame:q,onPlay:H,onSend:Xe,focusTurn:A?.stored===Z?A:null,onFocusHandled:k,playerOpen:W,stored:Z},
Z??"none");let wt=!!(T.model&&!z.isFetching),Ee=!g||y||ke||M||G?.missing||G?.failure||G?.deleted,se=!le&&a(by,{busy:!!G?.busy,game:L,disabled:!!(Ee||G?.opening||!U&&!G?.runtime),awaitingModel:U&&!wt,draftOnly:!!(!Ee&&
Z&&Y&&L?.session?.exists!==!1),onSend:me,onStop:s(()=>{Lp(Z)},"onStop"),picker:M||G?.missing?null:U?a(mf,{ctx:e,disabled:ke||y,onPick:de,options:z,pick:T}):Z?a(vy,{chat:G,ctx:e,disabled:!G?.runtime,stored:Z}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":ke?"Starting the conversation…":G?.busy?`Reply to ${Ke}…`:ne?.placeholder??`Tell ${Ke} what to change in ${Se}…`,status:G?
a(tw,{chat:{...G,stored:Z},onStop:s(()=>{Lp(Z)},"onStop")}):null,ask:Ie&&Z?a(ew,{item:Ie,stored:Z},Ie.requestId??"prompt"):ne?.ask??null,review:ne?.review??null,stored:Z,ctx:e,conversation:pe},`compos\
er:${K}`),Ve=te==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a($r,{id:"platformer"},"level"),Fe,kt,a(Dl,{ctx:e,draftFocus:t,onStart:V,modelReady:wt,options:z,updating:y,picker:a(mf,{ctx:e,
onPick:de,options:z,pick:T,up:!1})},"new"),a(rx,{entries:P,onAll:s(Ne=>E(Qe=>({view:Ne,seq:(Qe?.seq??0)+1})),"onAll"),onSelect:ee,others:ie},"shelf")]}):f("div",{className:"cs-b-chat",children:[Fe,kt,
f("div",{className:"cs-b-body",children:[...ne?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(ii.Provider,{value:ne.view,children:a(Uc.Provider,{value:ne.quiet,
children:fe})},"body"),se]},"main"),ne.sheet]},"plan")]:[fe,se],Ce?a(_w,{...Ce,chat:G,game:L,notes:ne?.notes,onClose:s(()=>Je(null),"onClose"),onNotes:ne?.onNotes,onSend:Z?(...Ne)=>Vb(Z,...Ne):null},"\
popup"):null]})]}),Ze=te!=="new"&&G&&x?.stored===Z?a(t0,{chat:G,onWidth:w,picked:x,stored:Z,width:S},`helper:${Z}:${x.key}`):null;return a(cn.Provider,{value:Z0(L,G?.items??[]),children:a(ns.Provider,
{value:Je,children:f("div",{className:"cs-b","data-helper":Ze?"true":void 0,style:Ze?Zy(S):void 0,children:[Ve,Ze]})})})}s(Iw,"BuildPage");function Dw({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await wp(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Cn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Dw,"StudioNeeded");function Ow(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Ow,"blockRetainedControls");function SN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Iu(e)||Ow(e)}s(SN,"blockRetainedKeys");function Gw({shell:e}){if(!e.preparing)return a(EN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a($r,{id:"platformer"}),a(Dl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Gw,"Build");function EN({shell:e}){let t=ue(()=>e.gameList.filter(o=>!jt(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
Dw,{status:e.status},"studio-needed");let n=a(Iw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Ow:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?SN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(EN,"ConnectedBuild");var Oa=new Map,bo=null,CN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function If(){bo=null;let e=[...Oa];Oa.clear();
for(let[t,n]of e){Ue(t,o=>n.reduce(Wb,o));let r=ze.get()[t];r&&!r.busy&&r.heldPick&&wr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&Js(t)}}s(If,"flushChat\
Events");function KN(e,t){let n=Oa.get(e);if(n?n.push(t):Oa.set(e,[t]),!CN.has(t.type)){bo&&bo.cancel(),If();return}if(!bo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(If);bo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(If,50);bo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(KN,"queueChatEvent");var NN=hn();
function Lw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;$b();let n=NN(e,()=>{Hb(),bo?.cancel(),bo=null,Oa.clear(),Nb()});if(t)for(let r of Cb)n.add(t(r,
o=>{if(!n.active())return;let i=pn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){xa(i);return}KN(i,o)}}))}s(Lw,"watchBuildChats");var Fw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,zw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var RN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Uw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
h3{font:400 20px/1.1 ${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${je};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${je};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${je};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${je};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
align-items:center;aspect-ratio:1;background:${RN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${je}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var jw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,qw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${je};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Ww=50,$w=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Ww}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
opacity:.45}}`,Hw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{anima\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Yw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Vw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Ww}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Qw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Jw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${je};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Qw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${je};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Qw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Xw({game:e,prompt:t}){if(jt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Hs(n?e.session.storedId:"",t)}s(Xw,"coverRequested");var Zw={id:"build",label:"Build",
Page:Gw,pad:"build",css:[Kg,$w,Jw,jw,Hw,Fw,Yw,Ng,zw,Rg,Vw,Uw,qw,Bg],register:s(e=>{Lw(e),Dg(e),au(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Xw,"games.chatPromptRequested":Xw,"emulator.presented":s(e=>yu(e),"emulator.presented"),"games.removed":s(e=>Rb(e?.deleted),"games.removed")}};var Df=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function ev(e,t){let[n,r]=R(()=>({base:3e4,delay:Df(3e4)})),o=Le(),i=we({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:b})=>{let g=o.getQueryData(
b),y=t&&g?.cards?void 0:g?.revision,x=await be(Gt,{action:"discoverList",cards:!t,since:y},12e4);if(x?.ok&&x.unchanged&&y&&y===x.revision)return g;if(!x?.ok||!Array.isArray(x.games))throw new Error(x?.
error||"Could not load Discover.");return t&&g?.batchCovers?{...x,batchCovers:!0}:x},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function m(b){let g=await i.refetch(b);!g.isError&&g.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(x=>x.isActive()&&x.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=g.isError||g.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:Df(y)}),g}s(m,"refetch"),Ml(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(b=>b.state.status==="error"&&b.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:l}}s(ev,"useCatalogue");function Ga(e,t,n,r=!0,o){let i=Le();return we({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await be(Gt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>Df(2e3*2**l),"retryDelay")})}s(Ga,"useImag\
e");function tv(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(tv,"results");function nv(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)BN(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(nv,"coverLoader");async function BN(e){let t=e.map(r=>r.file),n;try{let r=await be(Gt,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(BN,"read");function MN({viaProfile:e,game:t,shot:n,index:r}){let o=Ga(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(MN,"Screenshot");function PN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[m,h]=R(null),[b,g]=R(null),y=I(!1),x=vn(r),S=n[b],w=u||it(S)||!!(b&&!S&&x[b]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function v(){if(!w){if(A)return t.go("games");p(!0),g(null),h(null);
try{let N=await be(Gt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let C=N.alreadyInstalled?.find(B=>B.sameSource),K=await Ht(r,Gt,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);g(K.job?.id??K.requestId)}catch(N){h(N.message||"Could not add this game.")}finally{p(!1)}}}s(v,"add");let E=m||S?.error?.error;return f(qe,
{children:[f(j,{size:"sm",variant:"outline",disabled:w,onClick:v,children:[a(D,{name:w?"loading":A?"check":"add",size:15,spinning:w}),u?"Verifying…":w?"Installing…":k]}),E?a("p",{className:"cs-err\
or",role:"alert",children:E}):null]})}s(PN,"AddGame");function rv({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=we({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let b=await be(Gt,{action:"discoverDetail",id:i},3e4).catch(g=>({code:"DISCOVER_UNAVAILABLE",error:g.message}));if(!b?.ok||b.game?.id!==i)throw Object.assign(new Error(b?.error||"C\
ould not load this game."),{code:b?.code});return b.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,m=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?c:p;return ce(()=>{m||d(p)},[m,p]),h?a(TN,{game:h,shell:n,jobs:r,back:o},h.commit):f(qe,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(D,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(rv,"ListingDetail");function TN({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=Ga(o,e.id,e.cover.sha256),l=I(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),f(qe,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(D,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(zt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(PN,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(MN,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(TN,"GameDetail");var La=20;function _N({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=Oo(),l=Ga(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(D,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(_N,"Cover");function ov({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Ar(t,n,r),[i,l]=R(""),c=ev(n,!!i.trim()),d=c.data?.games??[],u=ue(nv,[]),[p,m]=R(""),[h,b]=R("title"),[g,y]=R(La),[x,S]=R(null),[w,A]=R(!1),k=I(null),v=I(null),E=[...new Set([...d.map(
P=>P.genre),p].filter(Boolean))].sort(),N=ue(()=>tv(d,i,p,h),[d,i,p,h]),C=c.isPending||c.needsDescriptions&&!c.isError,K=d.find(P=>P.id===x);ce(()=>{if(K||!k.current)return;let P=N.findIndex(O=>O.id===
k.current);if(P>=g){y(Math.ceil((P+1)/La)*La);return}let L=[...v.current?.querySelectorAll("button")||[]].find(O=>O.dataset.game===k.current);L?.focus(),L?.scrollIntoView?.({block:"nearest"}),k.current=
null},[K,g,N]),ce(()=>{c.isError||A(!1)},[c.isError]);async function B(){c.retryImages();let P=await c.refetch({cancelRefetch:!1});A(P.isError)}s(B,"refresh");function z(P){k.current=P.id,S(P.id)}s(z,
"open");function T(){k.current=N[g].id,y(g+La)}s(T,"more");function M(P){return U=>{P(U.target.value),y(La)}}return s(M,"filter"),f("section",{className:"cs-dis",children:[K?a(rv,{entry:K,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,K.id])):f(qe,{children:[a(Ts,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{B()},children:[a(D,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(D,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:M(l)})]}),f("select",{"aria-label":"Genre",value:p,onChange:M(m),children:[a("option",{value:"",children:"All genres"}),E.map(P=>a("option",{children:P},P))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:M(b),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||w||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:C?a(st,{quiet:!0,children:"Loading games…"}):!N.length&&c.needsDescriptions?null:N.length?a("div",{ref:v,className:"cs-dis-grid",children:N.slice(0,g).map(P=>a(_N,{game:P,viaProfile:n,
open:z,batch:c.data.batchCovers?u:void 0},P.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&g<N.length?a(j,{size:"sm",variant:"outline",onClick:T,children:"Show \
more"}):null]}),e.games.data?a(Ka,{ctx:t,jobs:o,games:r}):null]})}s(ov,"DiscoverPage");var sv=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${je};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var iv={id:"discover",label:"Discover",Page:ov,flag:"discover",css:[sv]};function IN({game:e,open:t}){let n=we({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>Lt(rh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a($i,{children:tt(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a($i,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(IN,"Captures");function cd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Mt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ot,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Yr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,jt(t)?null:a(_s,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ot,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ot,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(IN,{game:t,
open:u&&i},"caps")]}s(cd,"EmulatorBar");function dd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(dd,"OverPlayer");var ud="",Of=new WeakMap,av="hermretro-page-style";function lv(e){ud=e}s(lv,"installPageStyles");function pd(){return ce(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Of.get(e);
if(!t){let n=e.getElementById(av);n||(n=e.createElement("style"),n.id=av,e.head.appendChild(n)),t={count:0,node:n},Of.set(e,t)}return t.node.textContent!==ud&&(t.node.textContent=ud),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),Of.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:ud}):null}s(pd,"PageStyle");var cv=he(!0),Mr=he(0),Fa=he({}),fd=he({}),mi=new Map,md=new Set,Gf=s(e=>`side:${e}`,"sideSurface"),dv=s(e=>`${$}.emulator.${e}`,"sideKey");var hd=s((e,t)=>fd.set({...fd.get(),[e]:t}),"wait");function gd(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=dv(t.id),r=Gf(t.id),o=document.documentElement.dataset.shell==="portal";o?
hd(t.id,!0):Ft(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(ON,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{mi.delete(t.id),hd(t.id,!1),xn(r)},"onClose")});return mi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return hd(t.id,!1),xn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(gd,"openSideEmulator");function DN(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(DN,"useOnScreen");function ON({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Mt,i=Gf(r),l=oe(qt),c=oe(Mr),[d]=R(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):cv),u=I(null),p=DN(u),m=oe(d)!==!1&&p,h=!!oe(fd)[r],b=l===i,g=b&&m&&!o;_(()=>{m&&(h||l===null)&&(hd(r,!1),Ft(i))},[l,m,h]),_(()=>()=>xn(i),[]);let y=we({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>Gi(Lt,r),"queryFn"),enabled:g,refetchInterval:g?5e3:!1,staleTime:2e3,retry:!1}),x=I({checking:g,tick:c}),S=y.data?.code==="NO_GAME";_(()=>xs("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&mi.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let Q=x.current;x.current={checking:g,tick:c},g&&(!Q.checking||
c!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[g,c]);let w=o?ko:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[v,E]=R(null),[N,C]=R(!1),K=oe(Fa)[r]??null,B=I(K?.seq??
0),[z,T]=R(null);_(()=>{let Q=K?.seq??0;Q!==B.current&&(B.current=Q,E(null),k(re=>re+1))},[K?.seq]);let M=K?.note&&z!==K.seq?K.note:null,{player:P,opened:U}=Fo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Jt(Gn,{id:r},3e4)).data,"queryFn"),enabled:b}),L=I(null),O=I(null),q=y.isError?null:Lo(y.data?.game,P.data),H=!!(b&&q&&v!==q),W=b&&P.data?.url?`${U}:${P.data.url}`:null,
ie=Fn({ctx:e,frameKey:W,frameRef:L,onAnnotate:s(Q=>Li(e,w,Q),"onAnnotate"),scopeRef:u,visible:b&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(pd,{},"style"),...b?[a(cd,{capturesOpen:N,ctx:e,focused:ie.focused,game:w,hardwareOn:Y,onAsk:s(()=>Fi(e,w,ie.snap),"onAsk"),onFull:s(()=>{O.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(Q=>!Q),"onToggleCaptures"),player:P},"bar"),M?f("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:M}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>T(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},
"note"):null,a(Kn,{game:w,onRefresh:s(()=>k(Q=>Q+1),"onRefresh"),player:P,refreshing:P.isFetching},"notice"),a(Nn,{ctx:e,frameKey:W,frameRef:L,game:w,player:P,ready:ie.frame.ready,stageRef:O,visible:!0,
over:a(dd,{game:w,onLater:s(()=>E(q),"onLater"),onReload:s(()=>k(Q=>Q+1),"onReload"),rebuilt:H},"over")},"player")]:[a(ur,{onBring:s(()=>Ft(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(ON,
"SideEmulator");function uv({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&gd(e,t)&&document.documentElement.dataset.shell==="portal"&&Ks("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(uv,"SideEmulatorRow");function GN(e){let t=e?.name==="tool_call"?_n(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==pa||e.error)return null;let n=Wn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(GN,"presentedGame");function pv(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
md.has(u))return!1;md.add(u);let p=Fa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Fa.set(
{...p,[t]:h}),Zn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Mr.set(Mr.get()+1),i||Mp()===t?!1:gd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(pv,"presentGame");
var LN=hn();function fv(e){let t=LN(e,()=>{md.clear();for(let l of[...mi.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?_n(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(gb.has(u))Mr.set(Mr.get()+1);else if(u===pa){let p=GN(c);p&&pv(e,p,{fromBuild:p.buildConversation===!0||ha(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Mr.set(Mr.get()+1);let u,p=o;try{u=(await Jt(il,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],b=new Map;for(let g of h)g&&typeof g.gameId=="strin\
g"&&g.thisProfile!==!1&&g.t>m&&b.set(g.gameId,g);for(let g of b.values()){let y=g.buildConversation===!0||ha(g.sessionId)||ha(g.conversationId);pv(e,{gameId:g.gameId,title:g.title,note:g.note,presentedAt:g.
t},{fromBuild:y,fromHistory:!0,sessionId:g.sessionId,conversationId:g.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(fv,"watchBuilds");function mv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=et(pr);return[a(cd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Kn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(mv,"Emulator");function hv({shell:e}){let{player:t}=e;return a(dd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(hv,"EmulatorOverPlayer");var gv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function FN({shell:e,canMovePlayer:t}){return a(uv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(FN,"BelowPlayer");function zN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(zN,"EmulatorBadge");var bv={id:"emulator",label:"Emulator",Page:mv,Badge:zN,pad:"flush",BelowPlayer:FN,OverPlayer:hv,css:[gv],register:fv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Ua={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},xo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function is(e){if(!xo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(is,"d\
uration");var ja=s(e=>xo(e)?`$${e.toFixed(2)}`:"—","usd"),_t=s(e=>xo(e)?e.toLocaleString("en-US"):"—","count");function bd(e){return xo(e)?e<1e4?_t(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(bd,"compact");function en(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(en,"batchTitle");var Ff={gbdk:"GBDK",gbstudio:"GB Studio"},Pr=s(e=>xo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Zt=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:is},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:ja},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:_t},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:_t},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:_t}],za=s((e,t)=>xo(e.of(t))?e.of(t):null,"reported"),Lf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),xd=s(e=>Lf(e)===0,"isRanked");
function zf(e,t){let n=t.filter(r=>xd(r)&&za(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(zf,"best");function xv(e,t,n){let r=Math.max(0,...n.map(i=>za(e,i)??0)),o=za(e,t);
return o===null||r===0?0:o/r}s(xv,"share");function yv(e,t,n){let r=s(o=>za(t,o),"value");return[...e].sort((o,i)=>Lf(o)-Lf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(yv,"boardOrder");
var wv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:xo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function vv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>za(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Zt[0]),usd:n(Zt[1])}}s(vv,"totals");var UN=[{label:"\
Fastest",metric:Zt[0]},{label:"Cheapest to finish",metric:Zt[1]},{label:"Fewest mistakes",metric:Zt[3]}],kv=s(e=>UN.map(({label:t,metric:n})=>({label:t,run:zf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Av(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(xo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(Av,"toolRows");function tn({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(tn,"useStoreChange");function Uf({target:e,store:t,batch:n,folder:r,enabled:o}){let i=we({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Fm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Uf,"useCover");function yd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>vt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(yd,"run\
Labels");function hi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=Uf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(zt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Ua[r.state]:"No game"})}s(hi,"RunCart");function gi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(sn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(gi,"RunName");var wd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Ua[e.state]??e.state}),"RunState");var jN=5,Sv=212,qN=40,WN=6,$N=s(e=>Math.max(0,Math.min(WN,Math.floor((e+qN)/Sv)-1)),"stacksThatFit");function Ev(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Ua.stopped:`${t} of ${e.runs.length} finished`}}s(Ev,"batchState");function Cv({batch:e}){let{state:t,told:n}=Ev(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(Cv,"BatchState");function Kv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=Uf({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=vt(r.model);return a(zt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(Kv,"StripCart");function Nv({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Oo(),d=en(n),u=Pr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(Kv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(Cv,{batch:n})]})}s(Nv,"BatchRow");function HN({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Oo(),l=en(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,jN).map(c=>a(Kv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Pr(n)}, ${Ev(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Cv,{batch:n})]})]})}
s(HN,"BatchStack");function Rv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[l,c]=R(5*Sv);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Nt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,$N(l)).map(d=>a(HN,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(Rv,"BatchShelf");var YN=8;function jf({target:e,store:t,reread:n,onDeleted:r}){let o=tn({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(Gm,{batches:u});p&&r(p.deleted)},
"remove"),d=a(bt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(xt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(Dt,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(jf,"useDeleteBatches");function Bv({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(x=>x!==y):[...p,y]),"tick"),h=jf({target:e,store:t,reread:n,onDeleted:s(y=>{u(x=>x?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),b=s(()=>{let y=p.length===1?r.find(x=>x.id===p[0]):null;h.ask(p,y?en(y):`${p.length} batches`)},"askDelete"),g=d?[a(j,{disabled:h.busy||!p.length,onClick:b,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>YN,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...g]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(Nv,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(Bv,"AllBatches");var qf="benchmark",VN=2e4,QN=3e3,Mv=s(e=>Ft(qf,e),"takePlayer"),qa=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function Pv({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(qt)===qf,[d,u]=R(0),[p,m]=R(null),h=I(null),b={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>xn(qf),[]);
let g=I(c);_(()=>{c?g.current=!0:g.current&&l()},[c]);let[y,x]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let C=c;return C&&t.call(Wm,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>C&&x({attempt:d,...K})),()=>{C=!1}},[d,c]);let w=c&&S.data?.url?`${d}:${S.data.url}`:null,k=Fn({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=s(()=>u(C=>C+1),"again"),E=I({heard:!1,wait:null});_(()=>{let C=E.current={heard:!1,wait:null},K=s(B=>{h.current&&B.source===h.current.contentWindow&&B.data?.cs===
Wt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(C.wait)}},[w]);let N=s(()=>{let C=E.current,K=s(()=>{C.heard||
m(w),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?K():C.wait=setTimeout(K,QN)},"onLoad");return _(()=>{if(!w||k)return;let C=setTimeout(()=>m(w),VN);return()=>clearTimeout(C)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:b.title})]}),a(Kn,{game:b,onRefresh:v,
player:S,refreshing:S.isFetching}),w&&p===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(qa,{onClick:v})]})}):a(Nn,{ctx:e,frameKey:w,frameRef:h,game:b,onLoad:N,player:S,ready:k,visible:!0})]})}s(Pv,"PlayView");var JN=[1,2,3,4,5];function vd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=tn({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(Ym,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:JN.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(vd,"Stars");var Tv=s(e=>e.stopPropagation(),"keep"),XN={key:"time",down:!1};function ZN({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(xv(e,t,n)*100)}%`}})})]})}s(ZN,"Measure");function e2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Zt.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(e2,"Head");function t2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:Tv,role:"cell",children:!i&&r.result?a(vd,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Tv,role:"cell",children:r.game?.playable?a(qa,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(t2,"After");function _v({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=XN,onSort:u,onRun:p,onPlay:m,refresh:h,reread:b}){let g=Zt.
find(w=>w.key===d.key),y=c?r:yv(r,g,d.down),x=new Map(Zt.map(w=>[w.key,c?null:zf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(e2,{onSort:s(w=>u({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,A)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:s(()=>p(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&xd(w)?A+1:""}),a("span",{role:"cell",children:a(hi,{batch:n.id,label:o.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(gi,{catalog:i,label:o.
get(w.folder),marks:l,run:w}),a(wd,{run:w})]}),...Zt.map(k=>a(ZN,{metric:k,off:!c&&!xd(w),run:w,runs:r,top:x.get(k.key)===w},k.key)),a(t2,{batch:n,label:o.get(w.folder),onPlay:m,refresh:h,reread:b,run:w,
running:c,store:t,target:e})]},w.folder))]})}s(_v,"Board");var Iv="Other",Dv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],n2=s(e=>Dv.find(([,t])=>t.test(e))?.[0]??Iv,"kindOf"),r2=s(e=>e.reduce((t,n)=>t+n,0),"total");function Ov(e){let t=Av(e);return[...Dv.map(([n])=>n),Iv].map(n=>({name:n,tools:t.
filter(r=>n2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>r2(n.tools.map(i=>i.counts[o])))}))}s(Ov,"toolKinds");var o2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function s2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:o2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(s2,"kindRows");function Gv({runs:e,labels:t,open:n=[],onOpen:r}){let o=Ov(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>s2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Gv,"ToolTable");function i2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=kv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(hi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(i2,"Verdicts");
function a2({batch:e,runs:t}){let n=vv(t),r=e.effort?or.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",is(n.seconds)],["Cost",
ja(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(a2,"Asked");function Lv({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:b,refresh:g,reread:y,again:x}){let S=tn(
{call:t.call,store:n,reread:y}),w=jf({target:t,store:n,reread:y,onDeleted:m}),A=S.busy||w.busy,k=S.problem||w.problem,v=r.state==="running",E=En(v),{runs:N}=r,C=N.filter(M=>!["waiting","running"].includes(
M.state)).length,K=v?N.map(M=>wv(M,E)):N,B=s(async()=>{await S.ask(Qm,{batch:r.id}),g()},"stop"),z=s(async()=>{let M=await S.ask(zm,{batch:r.id});M&&await ln(e,M.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=s(async()=>{let M=await S.ask(ol,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:P,model:U})=>({provider:P,model:U})),effort:r.effort,turns:r.turns});M?x.started(M.batch):g()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:en(
r)}),a("span",{className:"cs-bm-note",children:Pr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(C+1,N.length)}\
 of ${N.length}`:r.state}),v?a(j,{disabled:A,onClick:B,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:A,onClick:z,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:A,
onClick:s(()=>w.ask([r.id],en(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:A||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(a2,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(i2,{batch:r,labels:o,onRun:b,store:n,target:t}),a(_v,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:b,onSort:s(M=>u(
{sort:M}),"onSort"),refresh:g,reread:y,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(Gv,{labels:o,onOpen:s(M=>u({open:M}),"onOpen"),open:c.open,runs:N}),w.dialog]})}s(Lv,"BatchView");var l2="custom";function kd(e){let t=we({..._i(Le(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ue(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==l2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(kd,"useCatalog");var zv=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Uv=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function c2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Zt.map(c=>[c.key,
zv(l.map(c.of).filter(Uv))])),rating:zv(i.map(c=>c.rating).filter(Uv))}})}s(c2,"modelRows");var d2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function jv({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=we({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Lm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ue(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=ue(()=>c2(c??[]),[c]),u=ue(()=>yd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:en(h)}),a("span",{className:"cs-bm-note",children:Pr(h)}),a("span",{className:"cs-bm-note",children:Ff[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Zt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(gi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Ff[h.kind]},"kind")]})}),a("td",{children:`${_t(h.finished)} of ${_t(
h.runs)}`}),...Zt.map(b=>a("td",{className:d2(d.filter(g=>g.kind===h.kind),b.key)===h?"best":"",children:h.values[b.key]===null?"—":b.show(h.values[b.key])},b.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(jv,"CompareVie\
w");var qv=s((e,t)=>e.map((n,r)=>a(kn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Wv({items:e,running:t}){let n=Rr(e);return n.flatMap((r,o)=>{let i=Ma(r,null),l=t&&
o===n.length-1;return[...qv(i.intro,`i${r.key}`),i.entries.length||l?a(Da,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...qv(i.outro,`o${r.key}`)]})}s(Wv,"SimpleChat");var u2=6,p2=600,f2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Wf=s(e=>e<10?`${e.toFixed(1)} s`:is(e),"stepSeconds");function m2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(m2,"sentCode");function h2(e){let t=Wn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(h2,"returnedCode");function g2(e){let t=e.split(f2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(g2,"colored");function $v({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,u2).join(`
`).slice(0,p2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?g2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s($v,"Clamped");var Hv=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Yv=Lr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),m=u??{args:t,returned:n},h=m2(e,m.args),b=ue(()=>typeof m.returned=="string"&&m.returned?h2(m.returned):null,
[m.returned]),g=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ms,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Wf(d)}`}):null,b?a("span",{children:`returned ${bd(r??n.length)} characters`}):null]}),a(Hv,
{label:"Sent",children:h?a($v,{code:h,held:i&&!u,more:g}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),b?a(Hv,{label:"Returned",children:a($v,{bad:l==="failed",code:b,more:g})}):null]})});var b2=[];function x2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ss,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(ts,{assets:b2,named:!0,tool:e}),a(Yv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(x2,"stepView");function y2(e){return a(ss,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Wf(e.took)}`}):null]})},`call${e.number}`)}s(y2,"callView");function w2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>x2(o,n,r)):e.kind==="call"?y2(e):e.kind==="thought"||e.
kind==="assistant"?a(ss,{at:e.at,since:n,children:a(ad,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(w2,"itemView");function Vv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>w2(o,i,n,r))})})}s(Vv,"TechnicalChat");var v2=2e3,k2=200,A2=32e3,S2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function E2(e){let{message:t,notLoaded:n}=Ae(e);return n||e?.code===4007||S2.test(t.trim())}s(E2,"ref\
used");function C2(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,b=s(async()=>{let g=!1;try{for(;!g;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:k2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=y?.rows??[];u.rows=y?.reset?[...x]:[...u.rows,...x],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,g=!x.length||!y?.next_cursor}}catch(y){
if(p)return;if(E2(y)){l(!0);return}h+=1}!p&&(n||!g)&&(m=setTimeout(b,Math.min(v2*2**h,A2)))},"pull");return b(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(C2,"useChatRows");var Qv=[["s\
imple","Simple"],["technical","Technical"]],K2=Qv.map(([e])=>e);function Jv({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=C2(e,t,n),d=ue(()=>vr(l,n,null,!0),[l,n]),u=d.
find(g=>g.kind==="user")?.at,[p,m]=R("simple"),h=I(null),b=I(!0);return ce(()=>{b.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Qv.map(([g,y],x)=>a("button",{...aa(K2,p,x,m,!1),"aria-checked":g===p,onClick:s(
()=>m(g),"onClick"),role:"radio",type:"button",children:y},g))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(g=>{let y=g.currentTarget;b.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(Wv,{items:d,running:n}):a(Vv,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(Jv,"LiveChat");async function N2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(qd,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(N2,"readStored");function Xv({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=ue(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=we({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>N2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ue(()=>c?vr(c.messages,!1,null,!0,!0):null,[c]),u=_e(async p=>{let m=await o.current(qd,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:_n(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(b=>b.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(Xv,"useStoredChat");function R2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(R2,"clockAt");var B2=s(e=>Yt({name:e})[1],"words");function Zv({target:e,store:t,batch:n,run:r}){let o=we({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Zm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(Zv,"useTimeline");function e1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:R2(t.at)}),a("span",{children:B2(t.tool)}),t.calls>1?a("small",{children:`×${_t(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${_t(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${_t(e.more)} more`}):null]}):null}s(e1,"Timeline");var M2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],t1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),_t(n)]),"byUse"),as=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function $f({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s($f,"List");function P2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(as,{label:"Time",value:is(t)}),a(as,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ja(e.cost?.usd)}),a(as,{label:"Model calls",value:_t(e.calls)}),a(as,{label:"Tool calls",value:_t(e.tool_calls)}),a(as,{bad:e.tool_errors>0,label:"Mistakes",value:_t(e.tool_errors)}),a(as,
{label:"Builds",value:_t(e.builds)}),e.kind?a(as,{label:"Made with",value:Pl[e.kind]}):null]})}s(P2,"Facts");function n1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=Le(),h=tn({call:e.call,store:t,reread:p}),b=Zv({target:e,store:t,batch:n.id,run:r}),g=Xv({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",S=y??r.live,w=En(x),A=s(
async()=>{await h.ask(Um,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=t1(S?.tools),
E=t1(b?.errors),N=a(e1,{data:b}),C=[r.game?.playable?a(qa,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>$n(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${en(n)} · ${Pr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(hi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(gi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
wd,{run:r}),y?a(vd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(P2,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Jv,{
fallback:N,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:g,target:e}):N,f("aside",{className:"cs-bm-side",children:[S?a($f,{label:"Tokens",rows:M2.map(([K,B])=>[K,bd(S.tokens?.[B])])}):
null,v.length?a($f,{label:"Tools",rows:v}):null,E.length?a($f,{label:"Mistakes",rows:E}):null]})]})]})}s(n1,"RunView");var T2=600,_2=new Set(["STORE_CHANGED","FLAG_OFF"]),Wa={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},r1=s(e=>Object.keys(Wa).find(t=>Wa[t].fields.includes(e)),"groupOf"),I2={prompt:null,text:"",models:[],
effort:"high"},Hf=new Map;function D2(e,t){let n=new Set,r=new Set,o={...I2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,b=0,g=0,y=0,x=null,S=s(()=>{l=
{...o,problem:i,taken:b,alone:g},n.forEach(v=>v())},"show"),w=s(v=>{let E=JSON.stringify(o.models);for(let[N,{fields:C}]of Object.entries(Wa))r.has(N)||(o={...o,...Object.fromEntries(C.filter(K=>K in v).
map(K=>[K,v[K]]))});b+=JSON.stringify(o.models)===E?0:1},"refresh");async function A(){if(p){m=!0;return}if(u||!c||!r.size)return;let v=[...r],E=Object.fromEntries(v.flatMap(K=>Wa[K].fields.map(B=>[B,
o[B]]))),N=[];r.clear(),p=!0,m=!1;try{let K=await c(Xm,{store:e,...E});if(K?.ok){i=null,N=v.filter(z=>!Wa[z].kept(K.setup,E));let B=b;w(Object.fromEntries(Object.entries(K.setup).filter(([z])=>!v.includes(
r1(z))))),g=b===B?g:Date.now()}else N=v,_2.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";S()}catch{N=v}finally{p=!1,y=Date.now()}let C=r.size>0||m;N.forEach(K=>r.add(K)),C&&A()}
s(A,"send");let k=s(()=>{clearTimeout(x),x=setTimeout(()=>{A()},T2)},"later");return{get:s(()=>l,"get"),listen:s(v=>(n.add(v),()=>n.delete(v)),"listen"),change:s(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(E=>r.add(r1(E))),o={...o,...v},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(x),A()},"flush"),reach:s((v,E)=>{c=v,d=E},"reach"),answered:s((v,E)=>{u=!1,!p&&E>y&&(w(v),
S()),r.size&&k()},"answered")}}s(D2,"makeDraft");function o1(e,t){let n=JSON.stringify([e,t.store]);return Hf.has(n)||Hf.set(n,D2(t.store,t.setup)),Hf.get(n)}s(o1,"draftFor");var O2=80;function Yf({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(D,{name:"check",size:13}):null},"tick"),r]})}s(Yf,"MenuChoice");function s1({effort:e,onChange:t}){let n=up(),r=or.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:pp,role:"menu",children:or.map(([i,l])=>a(Yf,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(s1,"EffortMenu");function Ad({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=up(),[b,g]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,x=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(g(null),m())},[h.open]);let w=s(async N=>{let C=h.opening(),K=await N;C()?K&&h.close():m()},"answered"),A=s((N,C)=>{
w(u(N,C))},"save"),k=s(N=>{h.close(),d(N)},"choose"),v=s((N,C,K)=>f("button",{disabled:C,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),E=b===
null?[n?v("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,v("Save as new",S||!r,()=>g("")),n?v("Delete",S,()=>{w(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:O2,onChange:s(N=>g(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&b.trim()&&!S&&A(b,null)},"onKeyDown"),placeholder:`${y} name`,value:b}),a(j,{disabled:S||!b.
trim(),onClick:s(()=>A(b,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??x}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(D,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:pp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(N=>a(Yf,{disabled:S,on:N.id===n?.id,onClick:s(()=>k(N.id),"onClick"),children:N.name},N.
id)),a(Yf,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:x},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Ad,"SavedMenu");var i1=24,G2=6,l1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),a1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function L2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Bi(e),d=I(null),{providers:u}=t,
p=ue(()=>zr(u),[u]),m=ue(()=>new Set(n.map(b=>ar(b.provider,b.model))),[n]),h=Mi(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Pi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(b=>i({provider:b.provider,model:b.model}),"onChoose"),onConnect:o?Ss(()=>{}):null,onStar:c,picked:s(b=>m.has(ar(b.provider,b.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(L2,"ModelPanel");function F2({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=vt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(l1,{}):a(sn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}s(F2,"ModelChip");function c1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=tn({call:l,store:n.store,reread:c}),[h,b]=R(!1),g=I(null),[y,x]=R(null),S=n.lineups!==null&&n.asked>=o.alone,w=S?u.find(B=>y?B.id===y.id:a1(B.models,
p))??null:null;_(()=>{x(null),n.asked<o.alone&&c()},[o.taken]);let A=ue(()=>zr(i.providers),[i.providers]),k=s(B=>{let z=p.filter(T=>T.provider!==B.provider||T.model!==B.model);(z.length<p.length||p.length<
i1)&&(x({id:w?.id??null}),r.change({models:z.length<p.length?z:[...p,B]}))},"toggle"),v=s(async(B,z)=>{let T=await m.ask(qm,{id:z,name:B,models:p});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),E=s(async()=>{let B=await m.ask(jm,{id:w.id});return B&&(d({lineups:B.lineups}),x({id:null})),!!B},"remove"),N=s(B=>{let z=u.find(T=>T.id===B);x({id:z?.id??null}),z&&r.change({models:z.models})},
"choose"),C=s(B=>A.get(B.provider)??B.provider.slice(0,1).toUpperCase(),"mark"),K=s(B=>`${B.provider}:${B.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>b(
!0),"onClick"),ref:g,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,G2).map(B=>a("i",{children:a(sn,{className:"cs-bm-chip-mark",letters:C(B),slug:B.
provider})},K(B)))},"marks"):null,p.every(i.available)?null:a(l1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(bt,{open:h,onOpenChange:b,children:h?f(xt,{className:"cs-bm-sheet",onCloseAutoFocus:s(B=>{B.preventDefault(),g.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Ad,{busy:m.busy,changed:w?!a1(w.models,p):!0,chosen:w,items:u,off:!S,onChoose:N,onClosed:m.forget,onDelete:E,onSave:v,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>b(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(B=>a(F2,{mark:C(B),missing:!i.available(B),onRemove:s(()=>k(B),"onRemove"),pair:B,provider:i.providers.find(z=>z.slug===B.provider)},K(B)))}),a(
L2,{catalog:i,ctx:e,full:p.length>=i1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(c1,"ModelsBox");var z2=8e3;function d1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=tn({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,b)=>{let g=t.choices(),y=await c.
ask(Hm,{id:b,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===g&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,b=await c.ask($m,{id:h});return b&&(i({prompts:b.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!b},"remove"),m=s(h=>{let b=l.find(g=>g.id===h);t.change(b?{prompt:b.id,text:b.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Ad,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:z2,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(d1,"PromptBox");function U2({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ol,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}s(U2,"RunBox");function u1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=o1(t.key,n),c=oe(l),d=kd(t),u=tn({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(d1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(c1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(s1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(U2,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(u1,"Setup");function p1(){let e=ye(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Ln;if(ye()!==e)throw new Error(
"The connection changed.");return yt(n,o,i)},"call")}}s(p1,"benchmarkTarget");var f1=2e3,Sd="plugin.hermretro.benchmark";function m1({target:e,store:t,open:n}){let r=we({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Jm,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?f1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=we({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(Vm,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?f1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof F.
onEvent=="function"?F.onEvent(Sd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(m1,"useWatch");var j2=s(()=>Xn().replaceAll("-","").slice(0,16),"requestId");function q2({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,m]=R(null),[h,b]=R(!1),[g,y]=R({}),x=I(
null),[S]=R(()=>Date.now()),w=kd(t),A=ue(()=>zr(w.providers),[w.providers]),{history:k,batch:v,refresh:E}=m1({target:t,store:n.store,open:l?.batch??null}),N=k.data?.ok?k.data.batches:null,C=N?.find(Y=>Y.
state==="running")??null,K=!!N&&k.dataUpdatedAt>=S;_(()=>{l===void 0&&K&&c(C?{batch:C.id}:null)},[l,K,C]);let B=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,z=B&&l.run?B.runs.find(Y=>Y.folder===
l.run):null,T={catalog:w,marks:A,store:n.store,target:t},M=s(Y=>(x.current?.asked!==Y&&(x.current={asked:Y,request:j2()}),x.current.request),"requestFor"),P=s(Y=>{x.current=null,E(),c({batch:Y.id})},"\
started"),U=s(Y=>{c(null),m(Y)},"compare"),L=s(Y=>{c(Q=>Q&&Y.includes(Q.batch)?null:Q),u(Q=>Q&&Y.includes(Q.batch)?null:Q),m(Q=>Q?.some(re=>Y.includes(re))?null:Q)},"close"),O=s(Y=>{E(),L(Y)},"left");
_(()=>typeof F.onEvent=="function"?F.onEvent(Sd,Y=>Y?.payload?.deleted&&L(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&b(!1)},[N]);let q=ue(()=>yd(B?.runs??[],w),[B,w]),H=h?"\
All batches":"Benchmark",W=d&&B?.id===d.batch?B.runs.find(Y=>Y.folder===d.run):null,ie=s(Y=>{Mv(()=>u(null)),u({batch:B.id,run:Y})},"onPlay");if(W)return a(Pv,{...T,back:z?q.get(z.folder):en(B),batch:B,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:W},`play ${W.folder}`);if(z)return a(n1,{...T,batch:B,label:q.get(z.folder),onBack:s(()=>c({batch:B.id}),"onBack"),onPlay:ie,refresh:E,reread:r,run:z},"run");
if(B)return a(Lv,{...T,again:{off:!!C,requestFor:M,started:P},arranged:g.batch===B.id?g:{},back:H,batch:B,ctx:e.ctx,labels:q,onArrange:s(Y=>y(Q=>({...Q.batch===B.id?Q:{},...Y,batch:B.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:O,onPlay:ie,onRun:s(Y=>c({batch:B.id,run:Y}),"onRun"),refresh:E,reread:r},"batch");if(p&&!l)return a(jv,{...T,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let Y=v.data?.error||v.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&N?.length?a(Bv,{batches:N,onBack:s(()=>b(!1),"onBack"),onCompare:U,onDeleted:O,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a($r,{id:"platformer"},"level"),i,a(u1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!C,requestFor:M,started:P,refresh:E}},"setup"),N?.length?a(Rv,{batches:N,onAll:s(()=>b(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(q2,"Views");var Vf=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function h1({shell:e}){let t=Le(),n=p1(),r=[$,"benchmark",n.key],o=we({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Om),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof F.onEvent=="function"?F.onEvent(Sd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return Vf(a(q2,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?Vf([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):Vf([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(h1,"Benchmark");var g1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var b1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${je};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var x1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var W2="96px",$2="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",H2="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",y1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${$2}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${H2}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${W2}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var w1={id:"benchmark",label:"Benchmark",Page:h1,pad:"flush",css:[g1,y1,b1,x1],flag:"benchmark"};var Qf=[Zw,ty,iv,bv,w1];var v1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),k1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var A1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Ed(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Ed,"rngOf");var St=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Vt=32;function S1(e){let t=Math.ceil(e.W/Vt)+1,n=Math.ceil((e.H+64)/Vt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Vt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Vt)),u=Math.max(0,Math.floor((l.y+64)/Vt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Vt));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(S1,"indexColliders");function ls(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Vt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Vt)),d=Math.max(0,Math.floor((n.y-8+64)/Vt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Vt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(ls,"near");function Qt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ls(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ls(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)St(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)St(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let b=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=b+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=b&&(t.y=b-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Qt,"physStep");function E1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of ls(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of ls(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(E1,"solidAt");var cs=2,C1=1e3/60,Y2=150,V2=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function Q2(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/cs),Math.ceil((i.right-n.left)/cs)])}return r}s(Q2,"flatSpans");function K1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:b,onVisibilityChange:g,onThemeChange:y}=r,x=null,S="",w="",
A="",k=null,v=null,E=null,N=0,C=null,K=null,B=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*cs}px`);let z=s(()=>{k!==null&&l(k),k=null,E=null},"pause"),T=s(H=>{if(k=null,b()||
B()){z();return}N+=Math.min(100,H-(E??H)),E=H;let W=0;for(;N>=C1&&W<4;)x.step(),N-=C1,W++;W&&x.render(),k=i(T)},"frame"),M=s(()=>{if(v=null,b())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){z();return}let W=Math.ceil(H.width/cs),ie=Math.ceil(H.height/cs),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=Q2(e,t),re=JSON.stringify(Q),ee=Il(e,p),te=V2(ee.rgb);if(ee.
css!==A&&e.style.setProperty("--cs-at-bg",ee.css),A=ee.css,!x||x.W!==W||x.H!==ie||S!==re){let me=x;if(x=n(o),x.build(W,ie,{flat:Q}),S=re,t.style.width=`${W*cs}px`,t.style.height=`${ie*cs}px`,x.attach(
t,te),B())for(let de=0;de<90;de++)x.step();me&&Object.assign(x,{score:me.score,coinsGot:me.coinsGot}),(Y||me?.arriving)&&(x.arrive(),x.arriving=Y),x.render()}else w!==te&&(x.setPalette(te),x.render());
!!x.arriving!==Y&&(Y&&x.arrive(),x.arriving=Y,x.render()),w=te,!B()&&k===null&&(k=i(T))},"sync"),P=s((H,W=!x)=>{b()||v!==null||C||(W?C=u(()=>{C=null,M()}):v=c(M,H))},"schedule"),U=s(()=>{C?.(),C=null,
v!==null&&d(v),v=null},"cancelSync"),L=s(()=>{(b()||B())&&z(),!C&&(U(),P(0))},"motionChanged"),O=s(()=>{if(b())z(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let H=m("data-at-f\
lat",()=>P(Y2)),W=y(()=>P(0));K=s(()=>{H(),W()},"unwatchPage")}U(),P(0,!0)},"visibilityChanged"),q=g(O);return h?.addEventListener("change",L),O(),()=>{z(),U(),K?.(),q(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",L)}}s(K1,"runAttract");function R1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of J2(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(R1,"buildSurfaces");function J2(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of ls(e,e.sGrid,d))if(St(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(J2,"standRuns");function X2(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ls(e,e.sGrid,c))if(St(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(X2,"trimSpan");function us(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(us,"surfaceAt");function Tr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let b=Qt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(b.ground){if(b.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:us(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Tr,"simulate");function B1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Qt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(B1,"trail");function Xf(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Qt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:us(e,r.x+10/2,r.y+28)}return null}s(Xf,"landsFrom");var N1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function M1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of N1)r(Tr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of N1)r(Tr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Tr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Tr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(M1,"edgesFor");function Kd(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Kd,"withoutMovers");function P1(e){Kd(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,M1(e,t))})}s(P1,"buildEdges");function T1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of ps(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,E)=>E.y-v.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),b=Math.ceil(p.x1/24)-1,g=null,y=s((v,E)=>{if(v>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let N=E;N<E+3;N++)if(!t(N,v)||e.at(N,v)!==0||e.at(N,v-1)!==0||e.at(N,v-2)!==0||e.
at(N,v+1)!==0||N>0&&e.at(N-1,v)!==0&&N===E||e.at(N+1,v)!==0&&N===E+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let E of[h-1,b-1,h-3,b+1,Math.floor((h+b)/2)-1,h-4,b+2])if(y(m+v,E)){g={r:m+v,c:E};
break}if(g)break}if(!g){i.add(p.id);continue}let{r:x,c:S}=g;for(let v=S;v<S+3;v++)e.grid[x*e.cols+v]=5;let w={x:S*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let A=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Vt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Vt));v++)for(let E=Math.max(0,Math.floor(w.x/Vt));E<=Math.min(A-1,Math.floor((w.x+w.w)/Vt));E++)e.oGrid[v*A+E].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!X2(e,k)){i.add(p.id);continue}e.surfaces.push(k),Kd(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,M1(e,v))}),l++}return l}s(T1,"connect");function ps(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(ps,"shortest");function _1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(_1,"firstEdge");function I1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(g=>{for(let y of e.solids)if(St({x:g.x-2,y:g.y-2,w:g.w+4,h:g.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&St({x:g.x-1,
y:g.y,w:g.w+2,h:g.h+3},y))return!0;return g.x<2||g.x+g.w>n-2||g.y<14},"blocked"),l=n*r>38e4?56:42,c=s(g=>e.coinSpots.some(y=>Math.hypot(y.x-g.x,y.y-g.y)<l),"crowded"),d=s((g,y)=>{let x=[];for(let S of g){
let w={x:S.x,y:S.y,w:12,h:16};if(i(w)||c(w))return null;x.push(S)}for(let S of x)y&&(S.arc=y),e.coinSpots.push(S);return x},"add"),u=e.surfaces.map(g=>g.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Kd(e,()=>{for(let g of u){if(e.arcs.length>=p)break;let y=e.surfaces[g],x=(e.edges.get(g)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of x){
let w=B1(e,S.tx,y.y,S.lx);if(!w)continue;let A=[],k=null;for(let K of w)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let v=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let E=Math.floor((v.length-Math.min(4,v.length))/2),N={from:g,to:S.to,tx:S.tx,lx:S.lx,coins:[]},C=d(v.slice(E,E+Math.min(4,v.length)),N);if(C){N.coins=
C,e.arcs.push(N);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let g of e.surfaces)g.r-g.l>=34&&h[Math.min(3,Math.floor(g.y/(e.groundY/4+.01)))].push(g);for(let g of h)g.sort(()=>t()-
.5);let b=[];for(let g=0;h.some(y=>y.length);g++){let y=h[g%4];y.length&&b.push(y.shift())}for(let g of b){if(e.coinSpots.length>=m)break;if(e.arcs.some(S=>S.from===g.id||S.to===g.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((g.r-g.l)/200)),x=(g.r-g.l)/y;for(let S=0;S<y&&e.coinSpots.length<m;S++){let w=g.l+S*x,A=w+x,k=A-w>=90&&t()<.6?3:2,v=30,E=t()<.25?52:0,N=(k-1)*v,C=w+N/2+t()*Math.max(
0,A-w-N);d(Array.from({length:k},(K,B)=>({x:Math.round(C+(B-(k-1)/2)*v)-6,y:g.y-22-E})))}}e.coinSpots=e.coinSpots.filter(g=>{if(g.arc)return!0;let y={x:g.x,y:g.y,w:12,h:16},x=null;for(let A of e.surfaces)
g.x+6>=A.l-1&&g.x+6<=A.r+1&&A.y>=g.y+16&&(!x||A.y<x.y)&&(x=A);if(!x)return!1;let S={x:g.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(St(S,y))return!0;let w={...S,vy:-6.6};for(let A=0;A<90;A++){if(Qt(e,w,
!1),St(w,y))return!0;if(w.vy===0&&A>2)break}return!1})}s(I1,"placeCoins");function D1(e,t,n,{flat:r=[]}={}){let o=Ed(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((T,M)=>T<0||T>=i||M<0||M>=l?0:d[M*i+T],"at"),p=s((T,M,P)=>{T>=0&&T<i&&
M>=0&&M<l&&(d[M*i+T]=P)},"set"),m=s(T=>c+T*24,"cellY"),h=s((T,M)=>M>=1,"free"),b=l-2;for(let T=0;T<i;T++)p(T,b,1),p(T,b+1,2);let g=new Uint8Array(i),y=s((T,M)=>{for(let P=Math.max(0,T);P<=Math.min(i-1,
M);P++)g[P]=1},"claim"),x=s((T,M)=>{for(let P=T;P<=M;P++)if(P<2||P>i-3||g[P])return!1;return!0},"open"),S=[],w=s((T,M,P)=>{for(let U=1;U<=P;U++)p(T,b-U,6),p(T+1,b-U,6);S.push({c:T,dir:M,h:P,x:T*24,y:m(
b-P),timer:60+Math.floor(o()*300)}),y(T-1,T+2)},"pipe");for(let[T,M]of r)y(Math.floor(T/24)-1,Math.ceil(M/24));if(i>=10&&l>=6){!g[1]&&!g[2]&&(w(1,1,2),y(0,4)),!g[i-3]&&!g[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let M=0;M<T*3&&S.length<2+T;M++){let P=4+Math.floor(o()*(i-8));x(P-1,P+2)&&w(P,o()<.5?-1:1,2)}}let A=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let M=0;M<T*6&&A.length<
T;M++){let U=3+Math.floor(o()*(i-6-2));if(x(U-2,U+2+1)){for(let L=U;L<U+2;L++)p(L,b,0),p(L,b+1,0);A.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let M=0,P=0;M<T*6&&P<T;M++){
let U=2+Math.floor(o()*2),L=3+Math.floor(o()*(i-6-2*U));if(x(L-1,L+2*U)){for(let O=0;O<U;O++)for(let q=0;q<=O;q++)p(L+O,b-1-q,8),p(L+2*U-1-O,b-1-q,8);y(L-1,L+2*U),P++}}}if(l>=18){let T=Math.floor(i/30);
for(let M=0,P=0;M<T*8&&P<T;M++){let U=4+Math.floor(o()*Math.min(6,l/4)),L=4+Math.floor(o()*(i-9)),O=x(L-1,L+2);for(let q=1;q<=U+2&&O;q++)for(let H=L-1;H<=L+2;H++)(!h(H,b-q)||u(H,b-q)!==0)&&(O=!1);if(O){
for(let q=1;q<=U;q++)p(L,b-q,8),p(L+1,b-q,8);p(L-1,b-U,5),p(L+2,b-U,5),y(L-1,L+2),P++}}}let k=[],v=s((T,M,P=3)=>{for(let U=0;U<=P;U++)if(u(T,M+U)!==0&&U>0)return!1;return u(T,M)===0},"clear");{let T=[];
for(let M=b-3;M>=1;M-=3)T.push(M);T[T.length-1]>1&&T.push(1),T.forEach((M,P)=>{let U=P===T.length-1,L=(P%2?0:3)+Math.floor(o()*2),O="";for(;L<i;){let q=U?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let te=L;te<
Math.min(i,L+q);te++)H.push(te);let W=s(te=>u(te,M-1)===0&&(M<2||u(te,M-2)===0),"head"),ie=H.filter(te=>h(te,M)&&u(te,M)===0&&W(te)&&v(te,M,2)),Y=H.filter(te=>h(te,M)&&u(te,M)===0&&W(te)&&v(te,M,2)),Q=o();
(U||P===0)&&(Q=0);let re=Q<.52?"ledge":Q<.84?"brick":"qline";re===O&&re!=="ledge"&&(re="ledge"),re==="island"&&(M>b-4||Y.length<3||Y.some(te=>!h(te,M+1)||u(te,M+1)!==0))&&(re="ledge"),(re==="brick"||re===
"qline")&&Y.length<3&&(re="ledge");let ee=!1;if(re==="ledge")for(let te of ie)p(te,M,5),ee=!0;else if(re==="brick"){for(let me of Y)p(me,M,3);let te=Y[1+Math.floor(o()*(Y.length-2))];p(te,M,4),ee=!0}else if(re===
"island"){for(let te of Y)p(te,M,1),p(te,M+1,2);ee=!0}else{for(let te=0;te<Y.length;te+=2)p(Y[te],M,4);ee=!0}ee&&(O=re),L+=q+(ee?2+Math.floor(o()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let M=Math.max(4,Math.floor(i/4)),P=[];for(let O=3;O<b-3;O++)for(let q=0;q<M;q++){let H=T>0?i-1-q:q;(u(H,O)===5||u(H,O)===3)&&u(H,O-1)===0&&u(H-T,O-1)===0&&h(H,O-1)&&P.push([H,O])}if(!P.length)continue;
let[U,L]=P[Math.floor(o()*P.length)];p(U,L-1,7),E.push({c:U,r:L-1,x:U*24,y:m(L-1),timer:100+Math.floor(o()*200),dir:-T})}let N=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(u(T,b)===1&&u(T,b-1)===0&&u(T+
1,b-1)===0){N={x:T*24+11,y:m(b),h:Math.min(5,b-2)*24};break}}for(let T of A){let M=b-3,P=T.c0*24-40,U=(T.c1+1)*24-8+48;for(let L=Math.floor(P/24)-1;L<=Math.ceil(U/24);L++)for(let O of[M,M-1])u(L,O)===
5&&p(L,O,0);for(let L=Math.floor(P/24)-2;L<=Math.ceil(U/24)+1;L++)for(let O of[M-2,M-3])(u(L,O)===3||u(L,O)===4)&&p(L,O,5)}let C=[],K=[];for(let T=0;T<l;T++){let M=0;for(;M<i;){let P=u(M,T);if(P===1||
P===2||P===3||P===6||P===7||P===8){let U=M;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,T));)U++;C.push({x:M*24,y:m(T),w:(U-M+1)*24,h:24,kind:"tile"}),M=U+1}else if(P===4){let U={c:M,r:T,x:M*24,y:m(T),active:!0,
bump:0,reset:0};k.push(U),C.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),M++}else if(P===5){let U=M;for(;U+1<i&&u(U+1,T)===5;)U++;K.push({x:M*24,y:m(T),w:(U-M+1)*24,h:8,kind:"ledge"}),M=U+1}else M++}}
let B=[];for(let T of A){let M=m(b-3);if(M<48)continue;let P=T.c0*24-40,U=(T.c1+1)*24-8,L={x:P,y:M,w:48,h:8,x0:P,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};B.push(L),K.push(L)}let z={W:e,H:t,cols:i,rows:l,
oy:c,gTop:b,grid:d,at:u,solids:C,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:B,cannons:E,flag:N,rng:o,groundY:m(b)};S1(z),R1(z),P1(z),z.steps=T1(z,h),I1(z,o),z.decos=[];for(let T=0;T<
i;T++){if(u(T,b)!==1||u(T,b-1)!==0)continue;let M=o();M<.22?z.decos.push({type:"bush",x:T*24,y:z.groundY}):M<.36?z.decos.push({type:"flower",x:T*24+4,y:z.groundY,ph:Math.floor(o()*60)}):M<.42&&z.decos.
push({type:"tree",x:T*24,y:z.groundY})}return z}s(D1,"buildLevel");var O1={pickGoal(e){let t=this.L,n=this.girl,r=ps(t,e.id),o=[],i=s((m,h,b)=>{let g=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=b&&(!g||y.y<g.y)&&(g=y);return g},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let b=r.dist.get(h.id);b!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:b,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(g=>g.on).length;if(!h||m.skipUntil>this.frame)continue;let b=r.
dist.get(m.from);b!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:b,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let b=r.dist.get(h.id);b!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:b})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let b=r.dist.get(h.id);b!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:b})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
b=Math.min(1,h/2400);if(b<.25)continue;let g=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:b*(g?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,b=Qt(i,l,!1);if(r.path){let g=r.
path(p+1);u.x=g.x-2,u.y=g.y}else u.x+=r.vx;if(!d&&St(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(b.ground&&p>0){let g=r.path?r.path(p+10):null,y=g?{x:g.x-2,y:g.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!St(l,y))&&!!us(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Xf(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Xf(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:us(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?us(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Tr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=ps(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:us(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Tr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=ps(t,c.id),e.pathsFrom=c.id);let m=_1(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],b=!1;for(let g of h){let y=Tr(t,r,o,"jump",r+g);if(y&&y.s){this.startExec("jump",r+g),e.ride=0,b=!0;break}}if(!b&&e.ride>120)for(let g of[
m*40,-m*40,m*70,-m*70]){let y=Tr(t,r,o,"walk",r+g);if(y&&y.s){this.startExec("walk",r+g),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Qt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&St(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)St(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Z2=[-1,1],eR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],tR={bug:[20,15],spiny:[20,14],blob:[18,13]},G1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Qt(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Qt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=tR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Qt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;E1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),St(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!St(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};St(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,St(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of Z2)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of eR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var L1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Nd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:L1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:L1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var nR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Zf=nR.map(e=>[...e].reverse().join("")),rR=22,Rd=12,Bd=15,em=s(([e,t])=>[rR-1-e,t],"ngM"),tm={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(em),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(em),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(em)},F1=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],oR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function j1(){return Array.from({length:40},()=>Array(30).fill("."))}s(j1,"ngGrid");function _r(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(_r,"ngPut");function Ha(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&_r(e,n+l,r+i,o[l])})}s(Ha,"ngStamp");function nm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;_r(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(nm,"ngLine");function Ya(e,t,n,r,o,i){
nm(e,t,n,r,o,i),nm(e,t+1,n,r+1,o,i)}s(Ya,"ngThick");var Md=s(e=>e*Math.PI/180,"ngRad");function z1(e,t,n,r,o,i){let l=e+Math.sin(Md(n))*o,c=t+Math.cos(Md(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Md(
d))*i,ey:c+Math.cos(Md(d))*i}}s(z1,"ngLimb");function q1(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(q1,"ngOutline");function Pd(e,t,n=()=>!0){let r=j1();t(r),q1(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Pd,"n\
gLayer");var fs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function U1(e){let t=j1(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[K,B]=e.legs[C];return{k:C,...z1(n+(C==="f"?1:-2),i,K,-B,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-F1.length,m=p+1,h=n-Rd+d,b=p-Zf.length+1+(e.lag||0),g=s(C=>{let K=n+d+(C==="\
f"?fs.dx:-fs.dx),[B,z]=e.arms[C];return{sx:K,...z1(K,m+1,B,z,fs.upper,fs.fore)}},"arm"),y=s((C,K)=>{let B=fs.thick?Ya:nm,z=fs.ink||"W";B(C,K.sx,m+1,K.kx,K.ky,z),B(C,K.kx,K.ky,K.ex,K.ey,z),fs.hand&&_r(
C,K.ex,K.ey+1,"W")},"drawArm"),x=s((C,K,B)=>{let z=Math.round(K.ex),T=Math.round(K.ey)+1;for(let M=-1;M<=(B?2:1);M++)_r(C,z+M,T,"K");_r(C,z,T-1,"K"),_r(C,z+1,T-1,"K")},"shoe"),S=Zf.slice(Bd),w=S.map(C=>C.
slice(0,Rd-1)),A=S.map(C=>".".repeat(Rd-1)+C.slice(Rd-1));Ha(t,w,h,b+Bd);let k=g("b");Pd(t,C=>y(C,k));let v=l[0];Pd(t,C=>{Ya(C,n-2,i,v.kx,v.ky,"W"),Ya(C,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),Ha(t,oR[e.
skirt||"still"],n-6,u),Ha(t,F1,n-5+d,p);let E=l[1];if(Pd(t,C=>{Ya(C,n+1,i+1,E.kx,E.ky,"W"),Ya(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,K,B)=>!(B==="K"&&K<i+1)),x(t,E,!0),Ha(t,Zf.slice(0,Bd),h,b),Ha(t,A,h,b+Bd),
e.blink)for(let[C,K]of tm.open)_r(t,h+C,b+K,"W");if(e.eyes==="x"){for(let[C,K]of tm.hurtW)_r(t,h+C,b+K,"W");for(let[C,K]of tm.hurtK)_r(t,h+C,b+K,"K")}let N=g("f");return Pd(t,C=>y(C,N)),q1(t),t.map(C=>C.
join(""))}s(U1,"ngDraw");var sR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function W1(){let e={};for(let[t,n]of Object.entries(sR))e[t]=Array.isArray(n)?n.
map(U1):U1(n);return e}s(W1,"ngFrames");var $1=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],H1=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Y1=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],rm=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],V1=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Q1=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],om=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],J1=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var X1=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Z1=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],ek=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],tk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],nk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],rk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Or(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Or,"canvas");function Dr(e,t){let n=Or(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Dr,"sprite");function iR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(iR,"outlined");function Ir(e,t){let n=Dr(e,t);return[n,ok(n)]}s(Ir,"pair");function ok(e){let t=Or(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(ok,"flipped");var aR=W1();function sk(e){let t=Nd[e],n=s((i,l)=>{let c=i[0].length+2,d=Dr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
iR(d,t.girlLine),[d,ok(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(aR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:X1.map(i=>Ir(i,t.bug)),bugFlat:Ir(Z1,t.bug),spiny:ek.map(i=>Ir(i,t.spiny)),blob:tk.map(i=>Ir(i,t.blob)),blobFlat:Ir(nk,t.blob),bat:rk.map(i=>Ir(i,t.bat)),bullet:Ir(H1,t.bullet),cannon:Ir(
V1,t.cannon),coin:$1.map(i=>Dr(i,t.coin)),coinHud:Dr(Q1,t.coin),wing:Ir(Y1,t.wing),heart:Dr(om,{K:t.hud[0],R:t.hud[2]}),heartOff:Dr(om,{K:t.hud[0],R:t.hud[4]}),spark:J1.map(i=>Dr(i,{W:t.spark})),q:Dr(
rm,{K:t.block[3]}),qHi:Dr(rm,{K:t.block[2]})}}s(sk,"makeSprites");var lR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},cR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Va=new Map;function ik(e,t){return Va.has(e)||(Va.size>300&&Va.clear(),Va.set(e,t())),
Va.get(e)}s(ik,"remember");function Td(e,t){return ik(`t|${e}|${t}`,()=>{let n=Or(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(lR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Td,"pixelText");function ak(e,t){return ik(`s|${e}|${t}`,()=>{let n=Or(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=cR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(ak,"smal\
lText");function lk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let b=0;b<3;b++)t.drawImage(b<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Td("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Td("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Td("DEMO PLAY",n.hud[3]),p=Td("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(lk,"drawHud");var dR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),uR=[[3,3],[20,3],[3,20],[20,20]],pR=[[4,4],[19,4],[4,19],[19,19]],fR=[0,0,1,2,3],mR=[-6,-2,2,6],hR=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],ck={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Nd[e],this.spr=sk(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Or(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Or(n,r),i=o.getContext("2d");{let h=t.sky.length,b=i.createImageData(n,r),g=t.sky.map(dR);for(let y=0;y<r;y++){let x=y/r*h,S=Math.min(
h-1,Math.floor(x)),w=x-S;for(let A=0;A<n;A++){let k=S;S<h-1&&w>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&w>.9&&(k=S+1-((A+y*3)%4===0?1:0));let v=(y*n+A)*4,E=g[k];b.data[v]=E[0],b.data[v+1]=E[1],b.data[v+2]=E[2],
b.data[v+3]=255}}if(i.putImageData(b,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let x=y/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,y,1,1);if(t.moon){let y=Math.round(n*.84),x=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let w=-9;w<=9;w++)w*w+S*S<=81&&(w+4)**2+(S-2)**2>40&&i.fillRect(y+w,x+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let b=0;b<
h;b++){let g=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:g>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,b,g,y,x,S)=>{i.fillStyle=S;for(let w=0;w<n;w++){let A=Math.round(b+h*(.5+.5*Math.sin(w*g+x))+h*.35*Math.sin(w*y+x*2));i.fillRect(w,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let b of l)i.fillStyle=b.lvl?t.cloud[1]:h,i.fillRect(
b.x,b.y,1,1)}let u=this.tiles=Or(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let b=0;b<e.cols;b++){let g=e.at(b,h),y=b*24,x=e.oy+h*24;g===1?this.drawGround(p,y,x,!m(e.at(b,h-1)),e.at(b-1,h)===0,e.at(b+1,h)===0):g===2?this.drawDirt(p,y,x,e.at(b-1,h)===0,e.at(b+1,
h)===0,h<e.gTop&&e.at(b,h+1)===0):g===3?this.drawBrick(p,y,x):g===5?this.drawLedge(p,y,x,e.at(b-1,h)!==5,e.at(b+1,h)!==5):g===8&&this.drawStone(p,y,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of uR)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of pR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=fR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(ak(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of mR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||lk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of hR)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var Qa=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ed(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=D1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=ps(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Qt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(Qa.prototype,O1,G1,ck);var dk={id:"platformer",css:[A1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=K1({host:e,canvasEl:r,
makeWorld:s(i=>new Qa(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var _d=[dk];var uk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var pk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var fk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${J};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:30px
40px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${je};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(-\
-ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${je};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${je};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${je};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${J};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${je};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${J};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${je};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var mk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
cursor:pointer;font:700 18px/.9 ${je};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function hk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Xl,mk,sp,fk,pk,..._d.flatMap(n=>n.css??[]),...e.flatMap(t),uk].join("")}s(hk,"composeStyles");var gR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),bR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),gk=/^[a-z][a-z0-9-]*$/,xR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,bi=s(e=>typeof e=="function","isFunction");function yR(e,t=v1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!gk.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!bi(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...bk(l,d,
gR,n,t,p).map(h=>({...h,owner:l.id}))),!bi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let b=`${d} (tab ${h?.id})`;(!gk.test(h?.id??"")||m.
has(h.id))&&n.push(`${b}: tab id must be a unique lowercase name within the page`),bi(h?.Page)||n.push(`${b}: a tab needs a Page component`),m.add(h?.id),i.push(...bk(h??{},b,bR,n,t,p||h?.flag!=null).
map(g=>({...g,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!xR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!bi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(bi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(yR,"pageProblems");function bk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!bi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(bk,"describe");function wR(e,{events:t,slots:n}){let r=yR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(wR,"wirePages");var sm=wR(Qf,{events:Ai,slots:Lu});lv(hk(Qf));var xk=sm.pages,im=s(e=>xk.find(t=>t.id===e)??null,"pageById");function yk(e,t=xk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(yk,"visiblePages");var vR=hn();function wk(e){let t=vR(e);for(let n of sm.
registers)n(e);for(let{name:n,fn:r}of sm.listeners)t.add(Ai.on(n,o=>{t.active()&&r(o,e)}))}s(wk,"startPages");var Id=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ms=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],kR=["games","benchmark"],Dd=Object.fromEntries(ms.map(e=>[e.id,kR.includes(e.id)?"keep":"delete"])),dm=s(
e=>ms.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Xa(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(Xa,"connectionOf");function um(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(um,"appProfile");var Ja="resetDone",lm=["history","logs","games","benchmark","chats","settings","toolchain"],AR=6e5,cm=s(e=>ms.find(t=>t.id===e)?.label??
e,"label");function vk(e,t={},n=ms){let r={...e},o={};for(let{id:c}of ms)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(vk,"settleChoices");function pm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...lm.filter(t).map(n=>({id:n,label:cm(n)})),...t("profile")?[{id:"profile",label:cm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(pm,"resetSteps");
async function SR(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Be),bh(
t,e.route)}s(SR,"deleteStudioProfile");async function am(e,t,n={}){let r=await Bn(e,ph,{part:t,...n},AR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${cm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(am,"backendPart");function kk(e){let t=We(e,Ja);return t&&typeof t=="object"?t:null}s(kk,"pendingReset");function fm(e){Me(
e,Ja,null)}s(fm,"forgetReset");function ER(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Xa(t)}s(ER,"sameInstall");async function Ak({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,
install:l,version:c,parts:d,onStep:u=s(()=>{},"onStep")}){let p=ye(),m=pm(t),h=new Set,b=s(()=>dm(d).filter(x=>!h.has(x.id)).map(x=>x.label),"kept"),g={deleted:0,kept:b(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,S]of m.entries()){u(x);try{if(S.id!=="update"&&!h.has("profile")){let w=await jn(i);if(w.length)throw new Error(Uo(w,"reset hermretro"))}if(S.
id==="stop")await am(o,"stop",{parts:m.map(w=>w.id).filter(w=>lm.includes(w))});else if(lm.includes(S.id))g.deleted+=await am(o,S.id);else if(S.id==="profile")await SR(i,p),h.add("profile").add("chats").
add("history").add("settings"),g.kept=b(),g.ambient===Be&&(g.ambient="default"),l&&await am(l,"links");else if(l){let w=We(e,Kt);if(w&&!ER(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let A=s(k=>Me(e,Kt,{at:Date.now(),...k,connectionId:Xa(l),profile:l.profile}),"mark");Me(e,Ja,g),g.update=await ea({install:l,pending:w,version:c,studio:y?null:
i,busy:s(()=>jn(y?null:i),"busy"),confirmInstallIdle:s(async()=>null,"confirmInstallIdle"),mark:A,refused:s(()=>Me(e,Kt,null),"refused"),remember:s(k=>{Me(e,Kt,null),Me(e,Un,{...k,from:c,profile:l.profile,
connectionId:n}),Me(e,Ja,{...g,update:{kind:"updated",restart:k.restart}})},"remember")}),g.update.kind==="partial"&&A({...We(e,Kt),error:g.update.error??null})}}catch(w){g.failed={step:S.label,error:String(
w?.message??w)},g.deleted+=w?.removed??0,w?.partly&&(h.add(S.id),g.kept=b());break}S.id!=="stop"&&S.id!=="update"&&(h.add(S.id),g.kept=b())}return g.update&&Me(e,Ja,g),g}s(Ak,"runReset");var mm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Ek="reset",Od=s(e=>e.typed.trim().toLowerCase()===Ek,"typedReset");function CR(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(CR,"detail");function KR({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[CR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Cm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:mm,sizing:"equal",value:e.choices[n]})})]},n))})}s(KR,"Choose");function Sk({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ms.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}s(Sk,"Column");function NR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(Sk,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Sk,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:Ek})]}),a(nl,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(NR,"Confirm");function RR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(RR,"Steps");function BR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
s(BR,"versionLine");function MR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",BR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(MR,"Done");function PR(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(KR,{reset:e});case"confirm":return a(NR,{reset:e});case"running":return a(RR,{
reset:e});default:return a(MR,{reset:e})}}s(PR,"body");function TR(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Od(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}s(TR,"footer");var _R={running:"Resetting hermretro",done:"hermretro is reset"};function Gd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(bt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(xt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(
ht,{children:n?"The reset stopped":_R[e.phase]??"Factory reset hermretro"})}),PR(e),a(Dt,{className:"cs-rst-foot",children:TR(e)})]})})}s(Gd,"ResetDialog");var IR="No studio profile",DR="Not made by hermretro";async function hm(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>ct(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(hm,"profileOn");async function Ck(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(ct),
i=[...new Set([Be,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await hm(l,e);if(c)try{let d=await Bn(c,Pt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(Ck,"\
statusOn");async function Kk(e){let t;try{t=await Bn(e,Yd,{},12e4)}catch(n){throw Ae(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(Kk,"readPlan");async function OR(){let e=Xa({route:null}),t=um(),n=await Ck(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Be?o:await hm(Be,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await Kk(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let S=await Ck(e,t,[Be]);if(!S)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=S,d=o,u=await Kk(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,b=h?await hm(h,e):null;if(h&&
!b)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let g=b?await Bn(b,Yd,{},12e4).then(S=>!!S?.ok,()=>!1):!1,y=c?null:p?DR:IR,x=!!m?.linked||m?.profile===
Be;return{here:e,ambient:t,target:d,studio:c,install:b,version:r.plugin?.version??null,parts:u.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof F.deleteProfile!="function"?"Update Hermes to delete it":g?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(OR,"readContext");
function Ld(e){let t=Le(),[n,r]=R(()=>{let S=kk(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(Dd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,m=dm(p?.parts),h=vk(o,p?.locked,m);_(()=>{
if(n.phase!=="loading")return;let S=!0;return OR().then(w=>S&&r({phase:"choose",context:w}),w=>S&&r({phase:"failed",error:String(w?.message??w)})),()=>{S=!1}},[n.phase]);let b=n.phase==="done"&&n.summary?.
update?.kind==="updated";_(()=>{if(!b||n.version)return;let S=n.summary?.install;S&&Bn(S,Pt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(A=>({...A,version:w.plugin.version})),()=>{})},[b]);let g=s(async()=>{
let S=pm(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),mr(!0);let w;try{w=await Ak({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{mr(!1),h.choices.toolchain===
"delete"&&(pl(),t.resetQueries({queryKey:Ro}))}r(A=>({...A,phase:"done",summary:w}))},"run"),y=s(()=>{n.phase!=="running"&&(fm(e),i(Dd),u(""),r({phase:"closed"}))},"close"),x=s(async()=>{c(!0);try{let S=n.
summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(S&&Xa({route:null})!==S||w&&um()!==w)throw new Error("Hermes is on another connection now.");await F.restartGateway()!==!1&&(fm(
e),await Zi())}catch(S){F.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.
notes,typed:d,type:u,choose:s((S,w)=>{u(""),i(A=>({...A,[S]:w}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Dd).map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loadin\
g"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(()=>{g()},"run"),canRestart:typeof F.restartGateway=="functi\
on",restarting:l,restart:s(()=>{x()},"restart")}}s(Ld,"useReset");function Nk({ctx:e}){let t=Ld(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Id}),a(bp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(km,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Gd,{reset:t})]})}s(Nk,"SettingsPage");var Rk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Bk={hermes:Rk};var Pk="background",Fd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Mk=he(null);function GR(e){let t=We(e,Pk);return Fd.some(n=>n.id===t)?t:Fd[0].id}s(GR,"storedLook");function zd(e){
let t=oe(Mk)??GR(e),n=_e(r=>{e.storage.set(Pk,r),Mk.set(r)},[]);return[t,n]}s(zd,"useLook");var Ud=new Map(_d.map(e=>[e.id,e]));function LR(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let b of d)h.has(b)||(c?.unobserve(
b),d.delete(b));for(let b of h)d.has(b)||(c?.observe(b),d.add(b))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(b=>b.type===
"attributes"||[...b.addedNodes,...b.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(LR,"browserEnv");function Tk({background:e,shown:t}){let n=I(null);return ce(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:LR(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(Tk,"BackgroundSlot");var FR=1230;function _k({id:e}){let t=I(null),[n,r]=R(0);return ce(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/FR),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Tk,{background:Ud.get(e),shown:!0})})})}s(_k,"BackgroundPreview");function Ik({ctx:e}){let[t]=zd(e),[n,r]=R(Gu),o=t==="blank"?null:n,[i,l]=R([]);ce(
()=>{let d=s(()=>r(Gu()),"update");return d(),Pg(d)},[]),o&&!Ud.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Ud.has(o)&&!i.includes(o)?[...i,
o]:i;return ce(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Tk,{background:Ud.get(d),shown:d===o},d))}s(Ik,"BackgroundLayer");var zR=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Za({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(Za,"row");function fn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Za({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(fn,"choiceR\
ow");function el({on:e,set:t,...n}){return fn({...n,choices:zR,current:e,choose:t})}s(el,"toggleRow");function It({run:e,...t}){return{...Za(t),open:e??null}}s(It,"actionRow");function wo({screen:e,...t}){
return{...Za(t),screen:e}}s(wo,"screenRow");function An(e){return Za(e)}s(An,"infoRow");function Dk({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?fn(
{...c,choices:o,current:i,choose:l}):{};return{...Za(c),title:n,picked:e,pick:t,verb:r,change:d}}s(Dk,"itemRow");function hs({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=Le(),d=i?.[t],u=s(async p=>{let m=await be(sl,{key:t,value:p}).catch(h=>({ok:!1,error:tt(h,"change this sett\
ing")}));if(!m?.ok){F.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:on})},"set");return r?
el({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?An({id:t,label:n,gap:o}):el({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(hs,"useHermesSetting");var UR=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function jR(e){let t=sr(e)?[]:ir(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Mo("")},...t]}s(jR,"efforts");function qR({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=Sl(e),l=r.flatMap(c=>c.models.map(d=>Dk({id:`${c.slug}:${d}`,label:As(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(qR,"useModelRows");var WR={title:"Model",useRows:qR};function $R({ctx:e,studio:t}){let[n,r]=bu(),o=Sl(e),i=hs({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[fn({id:"start",label:"Start with",choices:UR,current:n,choose:r}),wo({id:"model",label:"Model",value:o.pick.model?As(o.pick.
model):"",screen:WR}),o.effortOpen?fn({id:"effort",label:"Effort",choices:jR(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):An({id:"effort",label:"Effort"}),o.fastOffered&&el({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s($R,"useGameRows");var Ok={id:"game",label:"Game",useRows:$R};var bm="HermRetro Recorder",HR="https://github.com/HermRetro/hermretro-recorder",Gk={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},gm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Lk(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=I(null),
c=I(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await at(m,dh,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&nt(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:ye(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Lk,"useRecorder");function YR({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Lk(),[l,c]=R(!1),d=t?.release&&gm[t.state],u=t?.installed?.version??t?.release?.version,p=s(g=>{c(g),o("prepare")},"ask"),m=l?"Uninstall":r&&gm[r.state],h=l?r?.installed:r?.release,b=m&&h&&a(
qo,{title:`${m} ${bm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&An({id:"\
version",label:"Version",value:u}),An({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),An({id:"status",label:"Status",value:Gk[t?.state]??"…"}),d&&It({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&It({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&It({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),It({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(HR)},"run")})],dialog:b}}s(YR,"useRecorderRows");var VR={title:bm,useRows:YR};function QR(){let{plan:e}=Lk(),t=e?.release&&gm[e.state]||
Gk[e?.state]||"…";return{rows:[wo({id:"recorder",label:bm,value:t,screen:VR})]}}s(QR,"useRows");var Fk={id:"external",label:"External",useRows:QR};var JR=["loading","choose","confirm"];function xm(e){_(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(xm,"useNotifyError");function XR(){let e=$o({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=ca(n?t:null);xm(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>An({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let m=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(An({id:"providers",label:"Connected providers",value:m}))}return{start:u.length,
rows:[...u,It({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),It({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(XR,"useProvidersRows");var ZR={title:"Provider\
s",useRows:XR};function eB(){let e=$o({checks:!1});return xm(e.error),{rows:[],below:a(ia,{binding:e.binding.current})}}s(eB,"useImageRows");var tB={title:"Image generation",useRows:eB};function nB({reset:e}){
let t=s(()=>Od(e)&&e.run(),"go");return a(qo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Od(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(nB,"TypeReset");function rB({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);
return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>JR.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>fn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:mm,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),It({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),It({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(nB,{reset:n})}}s(rB,"useResetRows");var oB={title:"Re\
set",useRows:rB};function sB({removal:e}){return a(qo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:Ql})})}s(sB,"RemoveDialog");function iB({studio:e}){let t=$o({checks:!1}),n=I(null),r=Jl({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return xm(t.error),{rows:[An({id:"version",label:"Version",value:e.
status?.plugin?.version??""}),i&&wo({id:"providers",label:"Model providers",gap:!0,screen:ZR}),i&&wo({id:"images",label:"Image generation",screen:tB}),It({id:"tools",label:"Game tools",value:l?"Repair":
o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),hr(o)&&It({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),
i&&It({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),wo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:oB})],dialog:r.state===
"confirm"&&a(sB,{removal:r})}}s(iB,"useStudioRows");var zk={id:"studio",label:"Studio",useRows:iB};var aB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],lB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],cB=qr.map(e=>({id:e,label:Rl(e)}));async function dB(e){let t=await Lt(fh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await ln(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(dB,"openSkinsFolder");function uB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(uB,"SkinArt");function pB({ctx:e,studio:t}){let[n,r]=ji(e),o=we({queryKey:[$,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(Gn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=an(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[fn({id:"view",label:"View",choices:aB,current:n.view,choose:s(d=>r({view:d}),"choose")}),fn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),fn({id:"scale",label:"Scale",choices:cB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),fn({id:"panel",label:"Playtest panel",choices:lB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),It({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{dB(e)},"run")})],beside:a(uB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(pB,"usePlayerRows");var fB={id:"player",label:"Player",useRows:pB};function mB({ctx:e}){let[t,n]=zd(e);return{rows:[fn({id:"background",label:"Background",choices:Fd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(_k,{id:t},t)})}}s(mB,"useLookRows");var hB={id:"look",label:"Look",useRows:mB};function gB({ctx:e,studio:t}){
let n=t.deviceSetup,r=sa(t.status?.deps?.device_cli);return{rows:[hs({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),It({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),It({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(yn.quickstart)},"run")})],dialog:n.dialog}}s(gB,"useChromaticRows");var bB={id:"chromat\
ic",label:"Chromatic",useRows:gB};function xB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[hs({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),hs({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),hs({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(xB,"useLabsR\
ows");var yB={id:"labs",label:"Labs",useRows:xB},Uk=[Ok,fB,hB,bB,Fk,zk,yB];var wB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function qk(e,t=!1,n=!1){return wB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(qk,"footHints");function vB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(vB,"Value");var jk=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Wk({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return ce(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:jk(["Enter"," "]),onKeyUp:c===
t?void 0:jk([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(vB,{row:l})]},l.id)])})}s(Wk,"OptionRows");var jd=-1;function kB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(kB,"nextTab");function AB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:b,onLeave:g}){let{rows:y,beside:x,below:S,dialog:w,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((B,z)=>{let T=B.screen?()=>m(B.screen):B.open,M=B.change&&
(P=>{N(z),B.change(P)});return{...B,change:M,open:T&&(()=>{N(z),T(),h()})}}),v=u?o:o==null?A:Math.max(0,k.findIndex(B=>B.id===o)),E=k[v],N=s(B=>{i(u?B:k[B]?.id),c(!0)},"point"),C=s(B=>Math.max(u?jd:0,
Math.min(k.length-1,v+B)),"next"),K=s(B=>C(B)!==v&&N(C(B)),"move");return d.current=(B,z)=>{if(B==="Escape")p();else if(l)if(B==="ArrowUp")K(-1);else if(B==="ArrowDown")K(1);else if(B==="ArrowLeft"||B===
"ArrowRight"){let T=B==="ArrowLeft"?-1:1;v===jd?u(T):E?.change?.(T)}else if(B==="Enter"&&z)(E?.pick??E?.open)?.();else return!1;else return B==="ArrowUp"||B==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(Wk,{at:l?v:null,onHover:s((B,z)=>{N(B),b(z)},"onHover"),onLeave:s(
B=>{c(!1),g(B)},"onLeave"),onPoint:N,rows:k}),x&&a("div",{className:"cs-opt-aside",children:x}),S]}),a("div",{className:"cs-opt-foot",children:qk(k,!!u,!l).map(([B,z])=>f("span",{children:[a("kbd",{children:B}),
z]},z))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(B=>B.stopPropagation(),"onKeyDown"),children:w},"dialog")]}s(AB,"OptionsBody");function SB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(SB,"Title");function $k({ctx:e,studio:t,
onClose:n,tabs:r=Uk}){let[o,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),m=I(null),h=I(null),b=I(!1),g=I(!1),y=I(null),x=r.find(C=>C.id===o),S=d.at(-1);_(()=>{let C=m.current,
K=C.ownerDocument,B=K.activeElement,z=new K.defaultView.MutationObserver(()=>{let T=K.activeElement;(T===K.body||C.contains(T)&&T.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return z.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{z.disconnect(),B?.focus?.({preventScroll:!0})}},[]),_(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let w=s((C,K)=>{i(C),c(K),A(!1),m.current?.focus?.({preventScroll:!0})},"pick"),A=s(C=>p(K=>({...K,lit:C})),"setLit"),k=s(C=>p(K=>({...K,screens:C(K.screens)})),"setScreens"),v=s(C=>{let K=!b.
current;p(B=>{let z=C(B.screens);return z===B.screens?B:{screens:z,lit:K}})},"turn"),E=S?{at:S.at,onBack:s(()=>v(C=>C.at(-1)?.key===S.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>k(K=>[...K.slice(0,-1),{
...K.at(-1),at:C}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(C=>w(kB(r,o,C),jd),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(C=>{b.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=g.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
b.current=!1,g.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(A(!0),C.preventDefault(),C.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||lp(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{g.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(SB,{screens:d}),a(AB,{...E,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===jd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===o,onClick:s(()=>w(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:h,lit:u,onHover:s(C=>{let K=m.current?.querySelector("button:focus");K&&!C.contains(
K)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:s(C=>{let K=C.ownerDocument.activeElement;K===y.current&&C.contains(K)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>v(K=>[...K,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(C=>C.title).join("/"):o)]})})}s($k,"OptionsMenu");function Hk({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(Hk,"SettingsButton");function ym({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ot,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&c?a(Vu,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(Hk,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(ym,"StudioNav");function Yk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Cn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ae(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ae(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Cn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(bs),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(og,{command:Mm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(Yk,"NotRunning");function EB(e,t){let n=We(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(EB,"storedTab");function CB({page:e,shell:t}){let[n,r]=R(()=>EB(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Me(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(CB,"TabbedPage");function wm({page:e,shell:t}){return Array.isArray(e.tabs)?a(CB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(wm,"PageView");var KB=["failed","running","done"];function Vk({reset:e}){return KB.includes(e.phase)&&[a("style",{children:Id},"style"),a(Gd,{reset:e},"dialog")]}s(Vk,"ResetRun");var Qk=s(e=>[on[1],Ro[1]].includes(e.queryKey[1]),"backendQuery");async function Jk(e,t,n){if(!n())return;let r=ye(),o=gh({rescan:!0}),i=s(()=>ut()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:Qk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&rn(r,c.route,
d)&&ml(r,c),"routeCurrent");e.prefetchQuery(Zd(l.data)),Pu(e,c,u)}e.invalidateQueries({queryKey:[$],predicate:s(c=>!Qk(c)&&c.queryKey[1]!=="player","predicate")})}}s(Jk,"refreshStudio");function vm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?wu():null}}s(vm,"pageVisit");function Xk({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=xp(e),o=r.workspace,i=uu(o,r.awaiting),l=ue(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Rh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Os.Provider,{value:c.backend==="ok",children:a(gl.Provider,{value:c.canOpenPlayer,children:a(NB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(Xk,"StudioPage");function NB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=Le(),[l,c]=R(()=>{let Re=We(e,"page","build");return vm(im(Re)?Re:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:b,status:g,statusKey:y}=n,x=g.isFetching||m.isFetching,S=u==="ok",w=vp({backend:u,doctor:m,status:g}),A=ut(),k=S?g.data.via_profile??null:null,v=S?!k&&
!!g.data.profile?.is_studio:null;ce(()=>{v!==null&&xh(A,v)},[A,v]);let E=I(null);(E.current===null||g.data&&!g.isFetching)&&(E.current=k1(g.data));let N=yk(E.current),C=N.find(Re=>Re.id===d)??N[0],K=C.
id,B=ue(()=>K===d&&l.workspace===t.workspace?l:vm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);ce(()=>{S&&B!==l&&c(Re=>Re===l?B:Re)},[S,B,l]);let{buildSelection:z,buildPending:T,buildPlayer:M,visit:P}=B,
U=_e(Re=>{c(ot=>ot.page==="build"&&ot.visit===P?Re(ot):ot)},[P]),L=_e(Re=>{U(ot=>ot.buildSelection===Re?ot:{...ot,buildSelection:Re})},[U]),O=s(Re=>{U(ot=>({...ot,buildPending:Re(ot.buildPending)}))},
"changeBuildPending"),q=!!g.data?.hardware_enabled,H=S&&(!!(m.data||m.verified)||m.isError),[W,ie]=R(null),Y=I(null),Q=!!W&&W.session===o.data?.session&&W.installation===o.data.installation&&W.owner===
o.binding?.owner&&W.revision===o.binding.revision,re=Ho(o.data)&&(!o.buildReady||Q)||Q&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{W&&(!Q||!re)&&ie(null)},[W,Q,re]);
let ee=re||o.state!=="ready"&&!o.buildReady&&!o.reconciling,te=Q?"emulator":"build",me=w.find(Re=>Re.id==="toolchain"),de=S&&me?.state==="todo",G=o.state==="ready"&&S,Z=hp({ctx:e,enabled:G,polling:G&&
de}),V=ap({ctx:e,installing:Z.starting||Z.busy,installError:Z.updateBlock,confirmInstallIdle:Z.confirmIdle,running:G,status:g}),ke=Po(S?Lt:null);Ap({doctor:m,install:Z,setPolling:r,studioActive:G,toolchainStep:me});
let ge=s((Re,ot=null)=>{if(!N.some(Gr=>Gr.id===Re))return;let vo=s(()=>{c(Gr=>Re===Gr.page&&ot===null?Gr:vm(Re,Gr.visit+1,t.workspace,ot)),Me(e,"page",Re)},"visitPage");M&&(Re!==d||ot!==null)?M.leave(
vo):vo()},"go"),$e=I(ge);$e.current=ge,_(()=>Bh((Re,ot)=>$e.current(Re,ot)),[]);let pe=I(null);ce(()=>{if(!o.arrived)return;let Re="buildHandoff:"+o.data.installation,ot=o.data.session;pe.current===Re+
ot||We(e,Re)===ot||(pe.current=Re+ot,Me(e,Hr(t,"buildSelected"),"new"),Me(e,Re,ot),$e.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let Se=s(()=>Jk(i,g,b),"refresh"),ae=xu(
{backend:u,canOpenPlayer:p,status:g,statusKey:y,page:K,buildPlayer:M}),{pageLive:le,frameRef:Ce,readMetadata:Je,retainingBuild:Xe,actionsReady:Ye,canUseBackend:ne,canHandoff:xe,canMovePlayer:Fe}=ae,[Ie,
De]=R(!1),rt=String(oe(gn).id),kt=!ee&&Ie,fe=Ld(e),wt=eo(e,{options:!0,softwareOnly:!0,visible:kt}),Ee=Du({...ae,returning:o.returning,canOpenPlayer:p,ctx:e,gated:ee,go:ge,isCurrentGateway:b,optionsOpen:Ie,
page:K,running:S}),se=Xe||!S&&Ee.playerVisible,Ve={ambientStudio:!!v,draftFocus:Y,preparing:re?o.data:null,setupModel:o.setupModel,ctx:re||K==="build"?t:e,page:K,go:ge,refresh:Se,refreshing:x,backend:u,
doctor:m,gateway:h,status:g,viaProfile:k,install:Z,pluginUpdate:V,hardwareOn:q,buildSelection:z,buildPending:T,buildPlayer:M,retainingBuild:Xe,changeBuildPending:O,selectBuild:L,games:Ee.shelf,gameList:Ee.
gameList,libraryError:Ee.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ee.play,player:{game:Ee.game,gameError:Ee.gameError,query:Ee.player,focused:Ee.
bridge.focused,rebuilt:Ee.rebuilt,capturesOpen:Ee.capturesOpen,ask:Ee.ask,fullScreen:s(()=>{Ee.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ee.setDismissed(Ee.currentBuild),
"later"),reload:s(()=>Ee.setEmu(Re=>({id:Ee.game.id,reload:Re.reload+1})),"reload"),refresh:s(()=>{Se(),Ee.setEmu(Re=>({id:Re.id,reload:Re.reload+1}))},"refresh"),toggleCaptures:s(()=>Ee.setCapturesOpen(
Re=>!Re),"toggleCaptures")}},Ze=!ee&&(S||se),Ne=ue(()=>({key:ae.playerTarget,actionsReady:Ye,canUseBackend:ne}),[ae.playerTarget,Ye,ne]),Qe=S?null:a(Yk,{backend:u,gateway:h,onRefresh:Se,refreshing:x,status:g},
"off"),Ge=Ze?a(pr.Provider,{value:Ne,children:a(wm,{page:C,shell:Ve},K==="build"?K+t.workspace:K)},"page"):re?Q?a(cp,{flow:o,ctx:e},o.data.session):a(wm,{page:im("build"),shell:Ve},"draft"):ee?a(gp,{flow:o,
ctx:e},"first-run"):Qe,Te=re?Q?"flush":"build":ee?"cs-fr-pad":Ze?C.pad??null:null,mn=G&&H&&!ee?w.find(Re=>!Re.complete):null,xi=Ze&&C.OverPlayer?a(C.OverPlayer,{shell:Ve},"over"):null,yi=Ee.showPlayerStage||
Ee.frameKey?le?a(Nn,{ctx:e,frameKey:Ee.frameKey,frameRef:Ce,game:Ee.game,gameError:Ee.gameError,onLoad:Ee.onFrameLoad,player:Ee.player,ready:Ee.bridge.frame.ready,stageRef:Ee.stageRef,visible:Ee.playerVisible,
over:xi},"player"):Ee.onEmulator?a(ur,{onBring:s(()=>Ft("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${kt?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":re?te:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${Bk.hermes}")`,"--cs-cart":ke?`url("${ke.cart}")`:void 0},children:[a(pd,{},"style"),!ee&&a(op,{update:V},"update-dialog"),a(Vk,{reset:fe},"reset-run"),re?a(ym,{pages:N.filter(Re=>["build","\
games","emulator"].includes(Re.id)),nav:{page:te},progress:a($l,{flow:o,onBuild:Q?()=>ie(null):null},o.data.operation),onGo:s(Re=>ie(Re==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(ym,{nav:{page:K,playing:!!(yi&&Ee.game&&Ee.player.data?.url)},onGo:s(Re=>{De(!1),ge(Re)},"onGo"),onRefresh:Se,progress:o.
buildReady?a($l,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Ie&&m.verified&&m.refetch(),De(Re=>!Re)},"toggle"),menu:Ie?a($k,{ctx:t,onClose:s(()=>De(!1),"onClose"),studio:{games:Ee.gameList,
read:Je,ready:Ye,scope:ae.metadataScope,status:g.data,statusKey:y,reset:fe,deviceSetup:wt}},rt):null},pages:N,update:V,viaProfile:k},"nav"),f("div",{className:Te?`cs-pad ${Te}`:"cs-pad",inert:kt||void 0,
children:[a(Ik,{ctx:e},"background"),mn?a(kp,{step:mn},"repair"):null,a(qp.Provider,{value:E.current,children:Ge}),ee?null:yi,!ee&&Te&&xe&&Ee.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:Ve,canMovePlayer:Fe},
"side"):null,!ee&&se?Qe:null,Te?null:a(sg,{ctx:e},"foot")]},"pad")]})})}s(NB,"StudioContents");var vie={id:$,name:"hermretro",register(e){Nh(e),wk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(Nk,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Sm,data:{
path:gs},render:s(()=>a(Xk,{ctx:e}),"render")},{id:"nav",area:Km,order:60,data:{codicon:"game",label:"HermRetro",path:gs}},{id:"open",area:Am,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(gs),"run")}}])}};export{vie as default};
