/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 668e9d558f3c590a2dcb65bb50c870a84b54b50608e07cf050bcc86dee62c6fa
 * body: sha256 af2f71f767ceed0010862ae308029ec9dce374c08430abc81d28f499e09fadc9
 */
var UA=Object.defineProperty;var s=(e,t)=>UA(e,"name",{value:t,configurable:!0});import{atom as xe,Button as W,Codicon as D,CopyButton as dl,Dialog as yt,DialogContent as vt,DialogFooter as Ft,DialogHeader as mt,DialogTitle as ht,host as F,Input as ul,ListRow as jm,MessageTextContent as _i,
PALETTE_AREA as qm,randomUuid as ar,ROUTES_AREA as Wm,SandboxedFrame as Hm,ScrollArea as AM,SegmentedControl as $m,SIDEBAR_NAV_AREA as Ym,Tip as zt,ToolsetConfigPanel as Vm,useQuery as ke,useQueryClient as je,
useTheme as Qm,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Dt,createElement as EM,memo as $r,useCallback as De,useContext as Ze,useEffect as _,useId as pl,useLayoutEffect as ue,useMemo as he,
useRef as I,useState as R,useSyncExternalStore as Jm}from"react";import{Fragment as We,jsx as a,jsxs as f}from"react/jsx-runtime";var $="hermretro",Cs="/hermretro",Ot="demo",Mo={id:Ot,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ae="hermretro",Zm=`hermes plugins enable ${$}`,Xm=`/settings?tab=plugins&agent=${$}&profi\
le=${Ae}`,Po=`/capabilities?tab=plugins&plugin=${$}`,Pe="HermRetro";function Yr(e="accounts",t=Ae,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Yr,"providerSettings");function jA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(jA,"createEv\
ents");var Ii=jA(),Ns=s((e,t)=>Ii.on(e,t),"on"),lr=s((e,t)=>Ii.emit(e,t),"emit");function kn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(kn,"createRegistration");var Se=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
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
ugin.${$}.status`,studio_profile:`plugin.${$}.studio_profile`}),eh=Se.asset,th=Se.asset_info,nh=Se.asset_restore,rh=Se.assets,oh=Se.benchmark,sh=Se.benchmark_batch_delete,ih=Se.benchmark_compare,ah=Se.
benchmark_cover,lh=Se.benchmark_export,ch=Se.benchmark_keep,dh=Se.benchmark_lineup_delete,uh=Se.benchmark_lineup_save,ph=Se.benchmark_play,fh=Se.benchmark_prompt_delete,mh=Se.benchmark_prompt_save,hh=Se.
benchmark_rate,gh=Se.benchmark_run,fl=Se.benchmark_run_start,bh=Se.benchmark_run_stop,xh=Se.benchmark_runs,yh=Se.benchmark_setup_save,vh=Se.benchmark_timeline,lu=Se.benchmark_transcript,cu=Se.build,wh=Se.
build_restore,kh=Se.builds,Ah=Se.capture_image,Sh=Se.captures,Ks=Se.device_install,du=Se.device_software,Di=Se.doctor,qn=Se.first_run,Eh=Se.game_build_status,Ch=Se.game_check_updates,To=Se.game_contributions,
Oi=Se.game_delete,Rs=Se.game_go_back,Nh=Se.game_image,cr=Se.game_inspect,Ut=Se.game_install,uu=Se.game_jobs,_o=Se.game_share,Wn=Se.game_share_setup,Kh=Se.game_thumb,Gi=Se.game_update,PM=Se.game_updates,
Rh=Se.games,Mn=Se.install,Bh=Se.page_art,Hn=Se.player,ml=Se.plugin_setting,hl=Se.presentations,Mh=Se.recorder,Ph=Se.releases,Li=Se.remove_tools,Th=Se.reset,pu=Se.reset_plan,_h=Se.skins_folder,Nt=Se.status,
gl=Se.studio_profile;var qA=kn(),Io,WA=0,bl,dt=xe(0),Do=xe(0),Bs=new Map,dr=new Map;function Ih(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Ih,"newDiscovery");function Ms(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(Ms,"activeProfile");var pn=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function pe(){let e=pn(),t=Ms();
if(Io?.connectionId!==e||Io?.profile!==t){let n=Io,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?Bs.set(n.key,o):Bs.delete(n.key)}Io=
{connectionId:e,profile:t,key:r,id:++WA,stamp:Symbol(),discovery:Ih(Bs.get(r))},n&&bl?.(n)}return Io}s(pe,"routingVisit");var An={get:pe,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Dh(e,t){bl=t;let n=qA(e,()=>{let r=Io;Io=void 0,bl=void 0,Bs.clear();for(let{pending:o}of dr.values())for(let i of o)i();dr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(pe)),n.add(F.state.profile?.listen?.(pe))}s(Dh,"watchRouting");var ft=s(()=>pe().discovery,"currentRouting");function Oh({owner:e=pe(),rescan:t=!1}={}){if(e!==pe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Ih(null,t?0:r,n),bl?.(e),e.discovery}s(Oh,"forgetRoute");var fu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),xl=s((e,t)=>fu(t?.connectionId??
e.connectionId,at(t)??e.profile),"targetRouteKey"),yl=s((e,t)=>(dr.get(e)?.deletedAt??0)>t,"deletedAfter"),fn=s((e,t,n=0)=>!yl(xl(e,t),n),"routeStillPresent");async function Fi(e,t,n={},r,o=dt.get()){
let i=xl(e,t),l=s(()=>!yl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=dr.get(i)??{deletedAt:0,pending:new Set};dr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=gt(t,Nt,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&dr.get(i)===c&&dr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Fi,"readRouteStatus");function gt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(gt,"requestRoute");function Gh(e,t){let n=pe(),r=fu(t?.connectionId??e.connectionId,at(t)??Ae),o=dr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,dr.set(r,o);let i=s(
(c,d)=>c?.route&&fu(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Bs)i(d)&&Bs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(Gh,"forgetDeletedStudio");var $n=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Lh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Do.set(Do.get()+1))}s(Lh,"setAmbientStudio");function ut(){let{selection:e,ambientStudio:t}=ft();
return e?.profile===Ae?e:t||Ms()===Ae?{route:null,profile:null}:null}s(ut,"studioTarget");var Bt=s(()=>ut()?.route?.connectionId??pn(),"studioConnection"),Fh=3e4;function at(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(at,"routeProfile");async function HA(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(at(o)===Ae)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(HA,"profileRoutes");async function*zh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await HA(e,t),c=n?l.filter(d=>at(d)===Ae):l.filter(d=>(d?.profile??at(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=xl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Fi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:at(d),stillPresent:m,revision:r})}catch{}if(n&&!yl(u,r))return}}if(!c.some(d=>yl(xl(e,d),i)))return}}s(zh,"probeRoutes");async function mu(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=mu(e),"resume")}}s(mu,"nextCandidate");function Uh(e,t){return mu(zh(e,t,!1))}s(Uh,"findRoute");function jh(e,t){return mu(zh(e,t,!0))}s(jh,"readStudioRoute");var vl=xe(0),wl=s(()=>vl.set(vl.get()+1),"toolsChanged"),Oo=15e4;function Go(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||at(e.route)===Ae))}s(Go,"verifiedStudio");function qh(e){if(!Go(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Ae:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===pe()&&r===dt.get()&&d===ft(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>gt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Fi(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(qh,"returningStudio");var El=Dt(()=>!0);function Re(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Re,"describeRequestError");var Wh=xe(
null);function $h(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ms(),connectionId:pn()}}s($h,"backendTarget");async function hu(e,t,n,r,o=null,i=null){let l=$h(
o,i);return t===Nt?{...await Fi(e,o,n,r),profile:i,target:l}:{data:await gt(o,t,n,r),profile:i,target:l}}s(hu,"requestBackend");function on(e,t={},n){let r=pe(),o=r.discovery;return Yh(r,o,()=>ft()===
o,e,t,n)}s(on,"callBackend");function Hh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Hh,"keepFallbackProbe");async function $A(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Fh)return;t.scannedAt=Date.now(),Hh(t,Uh(e,()=>ft()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Hh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s($A,"discoverFallback");async function Yh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Ae)try{return await hu(e,r,
o,i,l.route,l.profile)}catch(d){if(!Re(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await hu(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Nt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Re(d).notLoaded||!n()||!t.selection?.route&&(await $A(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await hu(e,r,o,i,u.route,u.profile)}catch(p){throw Re(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Yh,"callDiscoveredBackend");async function YA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Yh(e,t,n,Nt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ae){let u=t.adoption??=
{first:jh(e,()=>ft()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Ae&&(t.scan=null,t.selection={route:p.route,profile:Ae}),t.selection.route===p.route))return{data:{...p.data,via_profile:Ae,doctorTarget:$h(p.route,Ae)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(YA,"fetchStatus");var mn=[$,"status"],Lo=[$,"doctor"],VA=kn(),kl;
function gu(e,t){return!t?.doctorTarget||fn(e,t.doctorTarget.route,t.routeRevision)}s(gu,"statusTargetPresent");function Al(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(Al,"statusMatchesSelection");function Vh(e){Dh(e,n=>{kl?.cancelQueries(
{queryKey:mn,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),VA(e,()=>{kl=void 0}).add(dt.listen(()=>{kl?.invalidateQueries({queryKey:mn,predicate:s(({queryKey:n,state:r})=>!gu(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Vh,"startBackend");function Sl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(Sl,"\
cancelQuery");async function QA(e,t,n,r){let o=pe();if(o.profile!==t||o.connectionId!==n)return Sl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ft()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await YA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(QA,"fetchStatusForQuery");async function Fo(e,t,n){
if(!t())return Sl(e),null;try{let r=await n();return t()?r:null}finally{t()||Sl(e)}}s(Fo,"fetchWhileCurrent");async function JA(e,t){if(e?.route)return F.requestProfile(e.route,Di,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Fo(t,()=>e.profile===Ms()&&e.connectionId===pn(),()=>F.request(Di,{},6e4))}s(JA,"fetchDoctor");function bu(e,t=Ms()){let n=e?.doctorTarget;return{queryKey:[
...Lo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>JA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(bu,"doctorQueryOptions");function ZA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:mn}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(ZA,"lastStatus");function Qh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=je();_(()=>{kl=l},[l]);let c=oe(F.state.gateway);oe(F.state.connectionId??Wh),oe(F.state.
profile??Wh),oe(dt);let d=pe(),{connectionId:u,profile:p}=d,m=oe(F.state.focusedSessionId),h=c==="open",g=s(()=>d===pe(),"isCurrentGateway"),b=[...mn,m??null,p,u];o&&b.push(o.key);let y=ke({queryKey:b,
queryFn:s(M=>QA(M,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(M=>e?4e3:o&&M.state?.data?.ok&&!M.state.error?Oo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>ZA(l,p,u,o),"placeholderD\
ata"),retry:!1}),x=y.data,S=!!x?.ok,v=x?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&gu(d,x)&&(!v||Al(d,v)&&(x.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&gu(d,x)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&S&&!y.isError&&!x.restart_needed&&x.engine?.present&&x.engine.verified&&x.engine.identity?o.operation:null,N=bu(y.data,p),K=l.getQueryState?.(N.queryKey),E=K?.status==="erro\
r"||K?.data&&(!K.data.ok||K.data.missing_required?.length!==0),P={...ke({...N,enabled:n&&r&&(!w||t||!!E)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
G="checking";return h?i?G="checking":y.isError?G=Re(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?G="error":S&&(!o||k&&Al(d,v))&&(G="ok"):G="offline",{backend:G,canOpenPlayer:A,connected:h,
doctor:P,gateway:c,isCurrentGateway:g,status:y,statusKey:b}}s(Qh,"useBackend");async function jt(e,t={},n){let r=ft().selection?.route;return gt(r,e,t,n)}s(jt,"callStudio");function Cl(e,t){let n=pe();
return r=>n!==pe()||!t()?(Sl(r),null):jt(Hn,{id:e},3e4)}s(Cl,"studioPlayerRequest");async function xu(e=jt,{catalog:t=!1}={}){let n=await e(Rh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(xu,"readGamesShelf");async function ve(e,t={},n,r){let o=ut();if(!o)throw new $n;return gt(o.route,e,t,n,r)}s(
ve,"callStudioOnly");function et(e,t){let{message:n,notLoaded:r}=Re(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(et,"studioEr\
ror");function Ge(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Ge,"stored");function Te(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Te,"remember");var zi=null;function Jh(e){return zi=e,()=>{zi===e&&(zi=null)}}s(Jh,"lendGo");async function vu(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(vu,"insertText");
async function XA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await vu(t,n))return!0}return!1}s(XA,"insertWhenMount\
ed");var yu=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function eS(e,t,{fresh:n=!1,target:r=ut(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await vu(null,t)){yu();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await vu(c,t)){yu();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await XA(e,"new",t,o)){yu();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(eS,"\
sendPromptToChat");var $t=s(e=>!!e&&e.id!==Ot&&e.source!==!0,"chatless");function sn(e,t,n=null,r=()=>!0){if(r()){if(t.id===Ot)return n?eS(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!$t(t)){if(n&&lr("g\
ames.chatPromptRequested",{game:t,prompt:n}),zi){zi("build",t.id);return}Te(e,"page","build")&&Te(e,"buildSelected",t.id),F.navigate(Cs)}}}s(sn,"openGameChat");var ur=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],pr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function fr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...ur,["ultra","Ultra","Maximum reasoning"]]:ur).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(fr,"effort\
Levels");var zo=s(e=>ur.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function kt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(kt,"modelName");
var Ps=s(e=>{let{name:t,tags:n}=kt(e);return[t,...n].join(" ")},"modelTitle"),wu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Vr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Vr,
"providerMarks");var tS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},nS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},rS=new Map(Object.entries(nS).flatMap(([e,t])=>t.map(n=>[n,e]))),Zh=s(e=>tS[rS.get(String(e??"").toLowerCase())]??null,"providerBrand");var oS=[`${$}-session`,"page-art"];function Uo(e=null){let{data:t}=ke({queryKey:oS,queryFn:s(()=>e(Bh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Uo,"usePageArt");function Xh(e){let t=Uo()?.logos,n=Zh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Xh,"useProvider\
Logo");function hn({slug:e,letters:t,className:n,fallback:r}){let o=Xh(e),i=Qm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(hn,"ProviderMark");var jo="*starred",mr=s((e,t)=>`${e}:${t}`,"starKey");function eg(e,t,n,r){return he(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||kt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===jo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(mr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(eg,"useModelRows");function tg({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(jo,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(hn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}s(tg,"ProviderRail");function sS({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=kt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(hn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}s(sS,"ModelRow");function ng({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(x=>i(x.target.value),"onChange"),onKeyDown:s(x=>{x.key==="Ente\
r"&&y&&!(u&&!c(y))&&(x.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(S=>a(sS,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:m,onStar:h,row:S,starred:p.has(mr(S.provider,S.model)),withProvider:b},mr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(ng,"ModelList");
var Ts=s(e=>()=>{e(),F.navigate?.(Yr("accounts",void 0,Bt()))},"connectProvider");function Ui(e){let[t,n]=R(()=>{let o=Ge(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Te(e,"buildModelStars",[...i])},
"toggle")]}s(Ui,"useModelStars");function ji(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===jo||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=eg(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(ji,"useModelBrowse");function iS({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===jo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(iS,"listHead");function aS({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===jo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(aS,"\
listEmpty");function qi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:S,needle:v,openTab:A,query:k,setQuery:w}=e,N=t.find(K=>K.slug===x)??null;return[a(tg,{marks:n,onConnect:d,onTab:A,providers:t,tab:v?null:x},"rail"),a(ng,{empty:aS(e,p,m,h),full:y,groups:S,
head:iS(e,N,g,u),many:b,marks:n,onChoose:c,onStar:s(K=>o(mr(K.provider,K.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&x===jo},"list")]}s(
qi,"ModelBrowser");var rg=5e3,og="modelCatalogs",lS=4,ku=new Map,Au=null,Wi=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),Nl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Su=s((e,t)=>Nl(e).find(n=>n?.slug===
t.slug),"rowOf");function Eu(e){Au=e??null,ku.clear()}s(Eu,"keepCatalogs");function sg(){let e=Ge(Au,og);return Array.isArray(e)?e.filter(Array.isArray):[]}s(sg,"saved");var ig=s(e=>ku.get(e)??{providers:sg().
find(([t])=>t===e)?.[1]},"settledOn");function ag(e,t){let n=Wi(e),r=Wi(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(ag,"keepListed");function cS(e,t){let n=ig(e),r=Nl(t).map(o=>o.total_models>Wi(o).length?ag(Su(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));ku.set(e,{providers:r}),Te(Au,og,[...sg().filter(([o])=>o!==e).slice(1-lS),[e,r]])}s(cS,"settle");var dS=s((e,t)=>Nl(
t).length?{...t,providers:t.providers.map(n=>ag(Su(e,n),n))}:t,"keepModels"),uS=s((e,t)=>Nl(t).some(n=>Wi(Su(e,n)).some(r=>!Wi(n).includes(r))),"leavesOut");function Hi(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:ig(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<rg;return h&&!g&&!uS(p.first,m)?(i?.promise===l&&o()&&cS(c,m),{answer:m,source:c,since:null}):{answer:dS(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?rg:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Hi,"catalogRead");var Kl=new Set(["openai-codex","openai-api"]),Qr=s((e,t)=>Kl.has(e)&&t?.fast===!0,"hasFastMode"),_s=s((e,t)=>({model:t.model,provider:t.provider,...e&&!Qr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Rl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(Rl,"confirmedProvider");function Cu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Rl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(Cu,"allowedDraft");function Nu(e,t){if(!ut()||!e?.latest()||e.owner!==pe()||e.source!==Bt()||e.revision!==dt.get()||e.studio!==Do.get()||!Cu(e,t))throw new Error("Choose \
an available studio model.")}s(Nu,"requireDraftRoute");function $i(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s($i,"useModelReturn");var Ku=0,lg=xe(0);function Ru(e,t){let n=he(()=>xe(++Ku),
[e,t]);return $i(!0,()=>n.set(++Ku)),ue(()=>()=>n.set(++Ku),[n]),n}s(Ru,"useDraftCatalogVisit");function qo(e,t=!0,n=lg){let r=oe(An),o=oe(F.state.gateway),i=oe(dt),l=oe(Do),c=ut(),d=Bt(),u=je(),p=oe(
n),m=[$,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&Bt()===d&&pe()===r&&dt.get()===i&&Do.get()===l,"current"),b=Hi(u,m,()=>d,()=>ve("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>Fo(A,g,b.queryFn),"queryFn"),x=ke({...b,select:e?b.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});$i(h&&
n===lg,()=>x.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(m)?.dataUpdateCount,v=he(()=>{if(e)return x.data;if(x.isError||x.isPending||!x.data||!c)return null;let A=s((w,N)=>({...w,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let K=u.getQueryState?.(m);return!u.getQueryState||K?.status==="success"&&K.fetchStatus==="idle"&&!K.isInvalidated&&K.dataUpdateCount===N},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(m);return!g()||!w?.
data?null:A(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...A(x.data,S),afterInstall:k}},[e,x.data,x.isError,x.isPending,c,r,i,l,d,S,n,p]);return{...x,data:v}}s(qo,"useModel\
Options");var dg="buildModel",Bu=xe({saves:0,unsaved:null});function Bl(e){let t=Ge(e,dg);return t&&typeof t=="object"?t:{}}s(Bl,"savedDraftModel");function Ml(e,t){Bu.set({saves:Bu.get().saves+1,unsaved:Te(e,dg,
t)?null:t})}s(Ml,"saveDraftModel");var pS=s((e,t)=>!e||!pr(e)&&fr(e).some(([n])=>n===t),"effortAllowed");function cg({effort:e,...t},n){return e&&pS(n,e)?{...t,effort:e}:t}s(cg,"withEffort");var Wo=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Yi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Mu=s((e,t,n)=>Yi(e,t)?.capabilities?.[n]??null,"modelCaps"),Vi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Pl(e,t){let{unsaved:n}=oe(Bu),r=qo(null,t,e.modelVisit),o=n??Bl(e),i=o.provider||o.model?o:r.data,l=Cu(r.data,i)?i:null,c=Wo(r.data),d=Mu(c,l?.provider,
l?.model),u=cg({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Vi(m,r)||Ml(e,cg(m,Mu(c,m.provider,m.model)))},"update"),r]}s(Pl,"useDraftPick");
function Tl(e){let[t,n,r]=Pl(e,!0),o=he(()=>Wo(r.data),[r.data]),i=Yi(o,t.provider)?.slug??t.provider,l=Mu(o,t.provider,t.model);return{pick:t,providers:o,connected:r.data?.providers?.filter(c=>c?.authenticated).
length,pending:r.isPending,slug:i,caps:l,fastOffered:Qr(i,l),effortOpen:Vi(t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,..._s(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??
null})}),"chooseModel")}}s(Tl,"useNewChatModel");var ug="buildStartWith",Jr=xe(!1),Pu=null,pg=null;function Tu(e){pg=e}s(Tu,"setStartPlanListener");function _u(e){Pu=e??null;try{Jr.set(Pu?.storage?.get(ug,null)==="plan")}catch{}}s(_u,"restoreStartPl\
an");function Iu(){let e=s(t=>{Jr.set(t),Te(Pu,ug,t?"plan":"build"),pg?.(t)},"choose");return[oe(Jr),e]}s(Iu,"useStartPlan");async function Qi(e,t){let n=await e(Eh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Qi,"readGameBuildStatus");async function hr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await jt(Ah,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:et(n,"save screenshots")}}}s(hr,"saveCapture");function fS(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(fS,"annotationText");async function Ji(e,t,n,r=()=>!0){if(!t||$t(t)||!r())return;let{path:o,failure:i}=await hr(t,typeof n.image=="string"?n.image:"");r()&&(await sn(e,t,fS(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Ji,"annotateGame");async function Zi(e,t,n,r=()=>!0){if(!t||$t(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await hr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await sn(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Zi,"askAboutGame");var Yt=xe(null),Is=new Set,Xi=new Map;function _l(e,t=()=>{}){let n=[...Is].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(_l,"afterSaves");var qt=s((e,t=()=>{})=>{if(Yt.get()!==e&&!Xi.has(e)){let n=s(o=>()=>{Xi.delete(e),o()},
"settled"),r=_l(n(()=>Yt.set(e)),n(t));r&&Xi.set(e,r)}},"claimLive"),Sn=s(e=>{Xi.get(e)?.(),Xi.delete(e),Yt.get()===e&&Yt.set(null)},"releaseLive"),Ds=s((e,t)=>Yt.get()===e?_l(t):t(),"leaveLive");var mS=xe(null),Dl="emulatorGame";function fg(e){let t=Ge(e,Dl);return typeof t=="string"&&t?t:null}s(fg,"pickedGame");function mg({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ue(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(mg,"useMountedGame");function ea(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(ea,"playerBackend");var Il=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Du({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=je(),c=I(null),d=I(!1),u=I(null),p=pe(),m=ft().selection,h=ea(p,m),g=n.data?.routeRevision??0,b=e==="ok",y=b&&t()&&fn(p,h.route,g),x=b||e==="checking",S=c.current,v=S&&fn(S.owner,S.route,S.revision),
A=v&&S.key===h.key,k=A||v&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,w=v&&(x&&S.owner===p||(m?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
N=y?{...h,owner:p,revision:g,frameKey:k?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(x||e==="failed")&&w?S:null,K=y;ue(()=>(c.current=N,d.current=K,()=>{d.current=!1}),[N,K]);let E=oe(Yt),
C=E==="page",P=I(null),G=oe(i?.mountedGame??mS),M=!K&&!!(N&&C&&P.current),B=!K&&!!(N&&o==="build"&&i&&(G||u.current===i));ue(()=>{u.current=B?i:null},[B,i]);let T=s(()=>!!(N&&p===pe()&&c.current?.token===
N.token&&fn(N.owner,N.route,N.revision)),"stillCurrent"),U=s(()=>ea(p,ft().selection).key===N.key,"onServingBackend"),L=I(null);ue(()=>{L.current=()=>d.current&&T()&&t()&&U()});let O=N?.token,q=De(()=>!!(O&&
p===pe()&&O===c.current?.token&&L.current?.()),[p,O]),H=s(()=>{if(!T()||!Il(N,c.current))return!1;let Y=F.state.focusedSessionId.get()??null,V=l.getQueryData([...mn,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||Il(N,ea(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:C,frameRef:P,buildFrame:G,retainingEmulator:M,retainingBuild:B,canUseBackend:q,actionsReady:K,
canMovePlayer:s(()=>H()&&Il(N,ea(p,ft().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>Fo(Y,H,()=>V((ee,te)=>{let ne=ea(p,ft().selection),me=Il(N,ne)?ne.route:N.route;return gt(me,ee,te)})),"readM\
etadata"),canHandoff:!!(N&&h.key===N.key),playerTarget:N?.frameKey??"null",gamesProfile:N?.viaProfile??null,metadataScope:N?.key??null}}s(Du,"usePlayerContinuity");var gr=xe({});function Ou({gameId:e,...t}){gr.set({...gr.get(),[e]:t})}s(Ou,"notePresented");function hg(e=null,t=void 0){let n=xe(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ve(
hl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Re(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:gr.get(),since:n,
capture:o,startedChat:e}}s(hg,"selectionState");async function Ol(e,t){let n=hg(e,t);return await n.capture(),n}s(Ol,"playerSelection");function Gu(){let e=xe(hg()),t=xe(null),n=null,r=s(i=>Ds(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Ol():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(Gu,"createBuildPlayerVisit");var At=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Vt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),WT=Object.freeze(["full","screen","device"]),HT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Ho=160,Pn=144,gg=850/1440,bg=.621177;var Zr=Object.freeze(["fit",2,3,4]),Gl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),hS=s(e=>({width:Ho*e,height:Pn*e}),"screenAt"),gS=s(e=>{let t=Ho*e/bg;return{width:t,height:t/gg}},"deviceAt");function bS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(bS,"largestStep");function xg(e,t,n){let r=e==="device"?gS:hS,o=bS(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:Zr.filter(l=>l==="fit"||l<=o)}}s(xg,"playerSize");var wg="inlinePlayer",yg={view:"screen",scale:"fit",finish:"",panel:!0},Lu=xe(null);function kg(e){let t={...yg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Zr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:yg.finish,panel:t.panel===!0}}s(kg,"clean");var vg=s(e=>Lu.get()??kg(e.storage.get(wg,null)),"current");function ta(e){
let t=oe(Lu)??vg(e),n=De(r=>{let o=kg({...vg(e),...r});e.storage.set(wg,o),Lu.set(o)},[]);return[t,n]}s(ta,"usePlayerPrefs");var Ll=new Map,na;function xS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return na??=new IntersectionObserver(n=>{for(let r of n)Ll.get(r.target)?.(r.isIntersecting)}),Ll.set(e,t),na.
observe(e),()=>{Ll.delete(e),na.unobserve(e),Ll.size||(na.disconnect(),na=null)}}s(xS,"observe");function $o(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?xS(t.current,r):void 0,[e]),[t,n]}
s($o,"useOnScreen");var yS={get:s(()=>null,"get")};function Ag(e,t){let n=oe(F.state.profile??yS),r=ft().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ke({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let c=await jt(
Nh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(Ag,"useGameImageQuery");function gn(e,t){return Ag(e,t).image}s(gn,"useGameImage");function br(e){let[t,n]=$o(!!e?.imageVersion),{image:r,pending:o}=Ag(
e,n);return[t,r,o]}s(br,"useVisibleGameImage");function Yo({game:e,...t}){let[n,r,o]=br(e);return a(Wt,{...t,image:r,imageRef:n,pending:o})}s(Yo,"Cartridge");function Wt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=I(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}s(Wt,"CartridgeButton");var Fu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Os(e){return`Build ${Fu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Os,"buildPrompt");function zu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=ft(),p=s((K,E)=>t?
Fo(K,()=>t.current(u),()=>E(t.request)):l(K,E),"read"),m=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let b=s(K=>({enabled:(e||!!t)&&K,refetchInterval:K?E=>t&&E.state?.data&&
!E.state.error?Oo:3e4:!1,refetchOnWindowFocus:K,staleTime:2e3,retry:!1}),"rules"),y=ke({...b(n),queryKey:[...d,"catalog"],queryFn:s(K=>p(K,E=>xu(E,{catalog:!0})),"queryFn")}),x=ke({...b(r&&!n),queryKey:d,
queryFn:s(K=>p(K,xu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&x.data?{...y,data:x.data}:y,v=Array.isArray(x.data?.games)?x.data.games:[],A=(x.data??y.data)?.demo,k={...Mo,
...A&&typeof A=="object"?A:{},id:Ot},w=h?.scope===m&&h.id===c?y.data?.games.find(K=>K.id===c):null;return{games:x,demo:k,gameList:v,shelf:n?S:x,catalogPick:w,seedPlay:s(K=>g({id:K,scope:m}),"seedPlay")}}
s(zu,"useGamesShelf");function Kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Kt,"formatBytes");function Sg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(Sg,"ago");function Uu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Uu,"useVisibleInterval");function Tn(e,t=1e3){let[n,r]=R(()=>Date.now());return Uu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Tn,"useNow");function Gs(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Gs,"spanWords");function ra(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(ra,"clock");function Ls(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ls,"timeOfDay");function Fs({since:e}){let t=Tn(!!e);return e?ra(t-e):""}s(Fs,"Elapsed");function Fl(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Fl,"useVisibleRefresh");var zl={gbstudio:"GB Studio",gbdk:"GBDK"},zs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function ju(e,{kind:t=!0,now:n=Date.now()}={}){return[t?zl[e.kind]??e.kind??null:null,e.rom?.size?Kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Sg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(ju,"gameMeta");function qu(e){return`The last build of ${Fu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(qu,"fixPrompt");function Wu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=je();_(()=>Ns("games.removed",l=>{let c={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Wu,"useRemovedGames");var Hu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",$e="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var En={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ht({ctx:e,href:t,children:n,variant:r="link"}){return f(W,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(D,{name:"link-external",size:12})]})}
s(Ht,"ExternalLink");function Eg({command:e}){return f("div",{style:{...Hu.row,gap:4},children:[a("code",{className:"font-mono",style:Hu.code,children:e}),a(dl,{appearance:"icon",label:"Copy command",
text:e})]})}s(Eg,"CommandLine");async function bn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(bn,
"revealOrCopy");function Cg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ht,{ctx:e,href:En.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Cg,"Footer");function Us({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Us,"PageHead");function js({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(zt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(W,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(js,"AsyncButton");function _n({children:e}){return a("p",{className:"cs-lede",children:e})}s(_n,"Lede");function oa({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(oa,
"Small");var Ng="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function rt({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Ng,pathLength:100}),a("path",{className:"run",d:Ng,pathLength:100})]}),a("span",{children:e})]})}
s(rt,"Working");function Ul(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Ul,"playableSha");function jl(e){return e?.web?.buildId??Ul(e)}s(jl,"playableIdentity");function Vo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=jl(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Vo,"playableUpdate");function Rg(e,t){return t?.isError?Re(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":et(t.error,"run the player"):e?.
id===Ot&&t?.data?.error?String(t.data.error):null}s(Rg,"playerFailure");function In({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Rg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(W,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(In,"PlayerNotice");function Kg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(rt,{children:`Starting the player for ${e.title}…`})})}s(Kg,"Starting");
var vS=8e3;function wS(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),vS);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(wS,"useFrameShown");function Dn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=wS(c??null,o),g=null;if(e){let b=n?.data;Rg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(_n,{children:b.error}),$t(e)?null:a(js,{icon:"comme\
nt-discussion",run:s(()=>sn(u,e,Os(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(Kg,{game:e},"starting"),a(Hm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Kg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(rt,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Dn,"PlayerStage");function xr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(_n,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(W,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(xr,"PlayerAway");var Ws=xe(new Map),qs=null;function Bg(e){return oe(Ws).get(e)??{}}s(Bg,"useInstallation");function Mg(e,t){ue(()=>{if(t)return qs=e,()=>{qs===e&&(qs=null)}},[e,t])}s(Mg,"usePlayingRequest");function $u(e,t){
Ws.set(new Map(Ws.get()).set(e,t))}s($u,"update");function Yu(e,t){return Ws.get().get(e)?.pending?!1:($u(e,{pending:t,held:null,saving:[]}),!0)}s(Yu,"restoreSwap");async function Vu(e,t){let n=Ws.get().
get(e);if(n?.pending)return"This game is already changing.";let r=qs?.id===e?qs:null,o=r?[...Is].map(l=>l()).filter(Boolean):[];if($u(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return sa(e,t,!1),"Could not save the game. Try again."}s(Vu,"holdForSwap");function sa(e,t,n){let r=Ws.get().get(e);if(r?.pending===t){if(!n&&r.held===qs)for(let o of r.
saving)o.resume();$u(e,{revision:n?t:r.revision})}}s(sa,"finishSwap");var Pg=0,Hs=Dt(!0),yr=Dt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Tg=xe(null),Ig=xe(null),Dg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function kS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||Dg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>gt(i.route,Hn,c,d),"queryFn")}).catch(()=>{})}s(kS,"recoverOpen");function Qu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:Dg(l)+ +(l.state.fetchStatus!=="idle")}]));Ig.set({target:t,isCurrent:n,attempts:i})}s(Qu,"recoverPlayerOpens");function _g(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(_g,"unavailable");function Qo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=Ze(Hs),{revision:p,
pending:m,held:h}=Bg(t),g=u&&d&&!m,b=je(),y=oe(Ig);oe(F.state.connectionId??Tg),oe(F.state.profile??Tg);let x=pe(),[S,v]=R(null),[A,k]=R(()=>({target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:_g(
o,null),key:++Pg})),[w,N]=R(null),K=S?.key===A.key?S:null,E=_g(o,K),C=l&&g?Vo(o,K):null,P=A.visit!==x&&(!K||c===null&&A.visit.connectionId!==x.connectionId),G=A.id===t&&A.revision!==p,M=G||P||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==E||C&&C!==A.build,B=M&&!G&&r&&!!K&&w!==A.key,T=M&&!B?{target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:E,build:C,key:++Pg}:A;T!==A&&k(T),_(
()=>{B&&_l(()=>N(A.key))},[B,A.key,c,t,n,C]);let U=he(()=>[$,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),L=ke({queryKey:U,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),O=m&&T!==h?{isPending:!0}:L,{url:q,buildId:H,romSha256:j,builtAt:ie}=O.data??{};return Mg(T,r&&!!q),_(()=>{if(!r||!g||!y)return;let Y=b.getQueryCache().find({queryKey:U,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),kS(b,Y,T.id,V,y))},[r,g,y,b,U,T.id]),_(()=>{r&&q&&v({key:T.key,url:q,buildId:H,romSha256:j,builtAt:ie})},[T.key,r,q,H,j,ie]),{player:O,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(Qo,"usePlayerQuery");function Og(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Og,"shrinkFrame");function ia({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=I(null),p=I(new Set),m=je();return ue(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,b,y=s(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=s(async v=>{
if(!y(v))return;let A=await i(),k=y(v)?await Og(A):"";if(y(v)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await jt(Kh,{id:r,png:k}),m.invalidateQueries({queryKey:[$,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Re(w).message)}}},"capture"),S=s(()=>{let v=++g;b?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",S),S(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,m,i,l]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(ia,"useTitleScreen");function ql(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(ql,"backgroundOf");var AS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,SS=/^#[0-9a-f]{6}$/i;var Xr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),aa=s(e=>typeof e=="string"&&e.length<=4e6&&AS.test(e)?e:"","cleanImage"),Gg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&SS.test(t)):null,"cleanColors");function Lg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Xr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Xr(
n,600)]))}s(Lg,"cleanMetadata");function ES(e,t){let n=Gg(e?.colors),r=Gg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Xr(e?.id,200),name:Xr(e?.name,120),role:Xr(e?.role,40),
metadata:Lg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:aa(e?.image)}}s(ES,"cleanMark");var Ju=s(e=>Array.isArray(e)?e.slice(0,20).map(ES).filter(t=>t.id):[],"cleanMarks");function Fg(e){
return{target:{name:Xr(e?.target?.name,120),role:Xr(e?.target?.role,40),metadata:Lg(e?.target?.metadata)},note:Xr(e?.note,2e3),image:aa(e?.image)}}s(Fg,"cleanNote");var zg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Ug={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},jg=s(e=>Object.hasOwn(Ug,e)?Ug[e]:e.length===1?e.toUpperCase():e,"cap"),CS=new Set(["shift","control","alt","meta","tab","escape"]);function Zu(e){
let t=new Map;for(let[r,o]of Object.entries(zg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!CS.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(zg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(jg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Zu,"bindingsFor");var qg=Zu(),la=qg.buttons;function Wg(e,t=qg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?jg(n):null}
s(Wg,"gameKey");var KS="input, textarea, select, [contenteditable]",RS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",BS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Hg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),MS=2500;function PS(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:ql(e.parentElement,getComputedStyle).css,ink:t.color}}s(PS,"appColours");function TS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(TS,"themeCss");function Xu(e,t){let n=e.target;return!Wg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(KS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(RS):!e.key.startsWith("Arrow")||!n?.closest?.(BS)}s(Xu,"forwardsGameKey");function Yn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(Hg),[p,m]=R([]),h=I(new Map),g=I(0),b=I({}),y=I(),x=I(!o),S=I(!1),v=I(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let A=De(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=De((T,U={})=>A({cs:"cmd",...U,type:T}),[]),w=De(()=>k(b.current.visible?At.RELEASE:At.HOLD),[]),N=I(""),K=De(T=>{let U=t.current?TS(PS(t.current)):"";U&&!(T&&U===N.current)&&(N.current=U,k(At.THEME,
{css:U}))},[]),E=De(()=>{for(let{key:T,code:U}of v.current.values())k(At.KEY,{key:T,code:U,down:!1});v.current.clear()},[]),C=De(()=>{y.current=void 0,u(Hg),m([]),v.current.clear(),S.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);_(C,[i,C]),_(()=>{if(!o)return;let T=s(U=>{x.current=!!(o.current&&U.target&&o.current.contains(U.target)),x.current||E()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let P=De((T,U,L=MS)=>new Promise(O=>{let q=++g.
current;h.current.set(q,(H=U)=>O(H)),k(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),O(U))},L)}),[]);_(()=>{let T=s((O,q)=>{let H=h.current.get(O);H&&(h.current.delete(O),H(q))},"\
answer"),U={[Vt.LISTENING]:O=>{C(),S.current=O.saves===!0,w(),K(!1)},[Vt.FOCUS]:O=>c(!!O.value),[Vt.SNAP]:O=>T(O.id,aa(O.url)),[Vt.STATE]:O=>{K(!1),y.current=Zu(O.controls),u({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!O.paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[Vt.MARKS]:O=>m(Ju(O.marks)),[Vt.TAKEN]:O=>T(O.id,{image:aa(O.image),marks:Ju(O.marks)}),
[Vt.FLUSHED]:O=>T(O.id,O.kept===!0),[Vt.NOTE]:O=>{b.current.onAnnotate?.(Fg(O))},[Vt.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},L=s(O=>{let q=t.current,
H=O.data;q&&O.source===q.contentWindow&&H&&typeof H=="object"&&U[H.cs]?.(H)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),_(()=>{if(!n)return;
let T=s(U=>{let L=U.type==="keydown",O=U.code||U.key,q=v.current.get(O);if(!L&&q){v.current.delete(O),k(At.KEY,{...q,down:!1});return}!t.current||!x.current||!Xu(U,y.current)||(U.preventDefault(),U.repeat||
(L&&v.current.set(O,{key:U.key,code:U.code}),k(At.KEY,{key:U.key,code:U.code,down:L})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",E),E()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
K(!0);let T=new MutationObserver(()=>K(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
_(w,[n,i]),_(()=>{let T=s(()=>S.current?{kept:P(At.FLUSH,!1),resume:s(()=>k(At.RESUME),"resume")}:null,"save");return Is.add(T),()=>Is.delete(T)},[]);let G=De(T=>k(At.PRESS,{action:T}),[]),M=De(()=>P(
At.SNAP,""),[]),B=De(()=>P(At.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:G},marks:p,snap:M,send:k,press:G,takeMarks:B}}s(Yn,"usePlayerBridge");function ep({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:y,
readMetadata:x,returning:S,retainingBuild:v,retainingEmulator:A,running:k}){let w=g==="emulator",[N,K]=R(()=>({id:fg(o),reload:0})),[E,C]=R(!1),[P,G]=R(null),[M,B]=R(!1),T=!!(N.id&&N.id!==Ot),U=e&&T,L=ke(
{queryKey:[$,"gameBuildStatus",c,N.id,m],queryFn:s(Me=>x(Me,qe=>Qi(qe,N.id)),"queryFn"),enabled:U,refetchInterval:U&&w&&b?5e3:!1,refetchOnWindowFocus:w&&b,retry:!1}),O=L.data?.game,{games:q,shelf:H,demo:j,
gameList:ie,catalogPick:Y,seedPlay:V}=zu({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:N.
id});Wu({emulator:A?N.id:null,inline:v?t:null,refetchBuild:L.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let ee=H.isError?et(H.error,"list your games"):null,te=ie.find(Me=>Me.id===N.id),ne=L.data?.
code==="NO_GAME"&&!L.isFetching&&!L.isError,me=T&&(k||A)&&ne,ce=me||N.id===Ot||!N.id?j:O?{...Y??te,...O}:Y??te??null,z=mg({frameRef:b?i:null,target:y,profile:c,selection:N,game:ce}),J=z?null:L.isError?
et(L.error,"read the game build"):ee;_(()=>{me&&(K(Me=>({id:null,reload:Me.reload})),Te(o,Dl,null))},[me,N.id]),_(()=>{w&&z&&C(!0)},[w,z?.id]),_(()=>{w&&k&&p===null&&qt("page")},[w,k,p]),_(()=>()=>Sn(
"page"),[]);let{player:se,opened:Ne}=Qo({id:z?.id??null,reload:N.reload,game:O,queryFn:Cl(z?.id,()=>!!ce&&n()),enabled:(k||A)&&E&&!!z&&b,canRequest:e&&!!ce,target:y}),Be=I(null),He=Vo(L.isError?null:O,
se.data),ge=!!(b&&He&&P!==He),de=k&&!l&&(E||w),re=(de||A)&&b&&z&&se.data?.url&&!se.isError&&!se.data.error?`${Ne}:${se.data.url}`:null,le=!!(de||re)&&b&&w,we=Yn({ctx:o,frameKey:re,frameRef:i,onAnnotate:s(
Me=>Ji(o,z,Me,r),"onAnnotate"),visible:le&&!h}),Le=s(()=>Zi(o,z,we.snap,r),"ask"),Ve=L.isError?null:O,Oe=gn(Ve,e&&w&&b),Ke=e&&w&&b&&Ve?.id===z?.id&&Oe&&!Oe.thumb?Ve?.id:null,ae=le&&we.frame.ready&&!we.
frame.paused,ye=ia({ctx:o,frameKey:re,frameRef:i,gameId:Ke,playing:ae,snap:we.snap,canUseBackend:r});return{ask:Le,bridge:we,capturesOpen:M,currentBuild:He,frameKey:re,game:z,gameError:J,gameList:ie,games:q,
libraryError:ee,onEmulator:w,onFrameLoad:ye,play:s(Me=>{Ds("page",()=>{V(Me),K(qe=>({id:Me,reload:qe.reload+1})),Te(o,Dl,Me)}),d("emulator")},"play"),player:se,playerVisible:le,rebuilt:ge,selected:ce,
setCapturesOpen:B,setDismissed:G,setEmu:K,shelf:H,showPlayerStage:de,stageRef:Be}}s(ep,"useStudioEmulator");var $g="96px",Yg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
-ui-yellow)}`,Vg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Qg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${$g}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${$g}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,Jg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-game
.dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{animation:no\
ne}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var $s=[],tp=new Set,Zg=s(()=>{for(let e of tp)e()},"changed");function np(){return $s.length?$s[$s.length-1].id:null}s(np,"wantedBackground");function Xg(e){return tp.add(e),()=>tp.delete(e)}s(Xg,"on\
BackgroundChange");function eo({id:e}){return ue(()=>{let t={id:e};return $s.push(t),Zg(),()=>{$s.splice($s.indexOf(t),1),Zg()}},[e]),null}s(eo,"Background");function _S(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(_S,"noProviderReady");function eb({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!_S(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ae} profile yet.`}),` ${Pe} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ae}\
.`]}),f(W,{onClick:s(()=>F.navigate?.(Yr("accounts",void 0,Bt())),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(eb,"ProviderNoti\
ce");function tb(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ae,t.installation,t.session])}s(tb,"studioWorkspace");function to(e,t){
return e.workspace?t+":"+e.workspace:t}s(to,"workspaceKey");function nb(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Ge(e,t);if(n==null)continue;let r=to(e,t);Te(e,r,n)&&Te(e,
t,null)}}s(nb,"restoreWorkspace");var ca=new Map;function rb(e){ca.clear(),_u(e),Tu(t=>{for(let n of ca.values())n.value.get().idea||n.edit({plan:t})})}s(rb,"registerDrafts");function ob(e){let t=to(e,"buildNewGame");if(!ca.has(t)){let n=Ge(
e,t),r=xe({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Jr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Te(e,t,c.idea||c.plan!==Jr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Jr.get()})},"clear");ca.set(t,{value:r,starting:xe(!1),edit:o,clear:i})}return ca.get(t)}s(ob,"newGameDraft");var IS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Wl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=ob(e),m=oe(c),h=m.idea,g=m.plan?"plan":"build",b=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),x=oe(d),S=I(null);ue(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),ue(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:w,end:N,direction:K}=t.current;t.current=null,k.focus(),k.setSelectionRange(
w,N,K)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g===
"build"?"plan":"build";y(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:s(k=>b(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||x||l||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a(eb,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:IS.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Wl,"BuildNewGame");function DS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(DS,"createSlots");var rp=DS();
function no({name:e,props:t={},slots:n=rp}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(no,"Slot");var xn=Dt(null),cp=Dt(!1),vr=new Map,Vn=new Map,$l=new Set,ro=new Set,ip=xe(0),sb=200,op=32*1024*1024,OS=15e3,da={state:"loading"},ib={state:"none"},Hl=0,sp=0,ap=!1,ab=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),lp=s(e=>vr.get(e)??Vn.get(e),"findAsset"),lb=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>OS,"expired");function dp(e){let t=Vn.get(e);t&&(Hl-=t.bytes,Vn.delete(e),$l.delete(e))}s(dp,"dropCac\
hedAsset");function GS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=Vn.size<sb&&Hl+r<=op;if(!(r>op||!e.listeners.size&&!o))for(e.bytes=r,Vn.set(e.
key,e),e.listeners.size||$l.add(e.key),Hl+=r;Vn.size>sb||Hl>op;)dp($l.values().next().value??Vn.keys().next().value)}s(GS,"keepCachedAsset");async function LS(e){let{path:t,version:n,root:r}=e,o=ib;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ve(eh,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(vr.get(e.key)===e&&!(!e.listeners.size&&(vr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),GS(e);for(let i of e.listeners)i(o)}}s(LS,"loadAsset");
function FS(){for(ap=!1;sp<4&&ro.size;){let e=ro.values().next().value;if(ro.delete(e),!e.listeners.size){vr.delete(e.key);continue}sp+=1,LS(e).finally(()=>{sp-=1,cb()})}}s(FS,"pumpAssets");function cb(){
!ap&&ro.size&&(ap=!0,queueMicrotask(FS))}s(cb,"scheduleAssetPump");function up(e,t,n,r){let o=ab(e,t,n),i=lp(o),l=lb(i);if(i?l?(dp(o),i.result=da,i.failedAt=0,ro.add(i)):Vn.delete(o)&&(Vn.set(o,i),$l.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:da,failedAt:0},ro.add(i)),vr.set(o,i),i.listeners.add(r),cb(),l)for(let c of i.listeners)c(i.result);else i.result!==da&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||vr.get(o)!==i||(ro.delete(i)||i.result!==da)&&vr.delete(o)})}}s(up,"subscribeAsset");function Yl(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of Vn)n(o)&&dp(r);for(let[r,o]of vr)n(o)&&(vr.delete(r),ro.delete(o));ip.set(ip.get()+1)}s(Yl,"forgetAsset");
function pp(){return oe(ip)}s(pp,"usePutBack");function Qt(e,t){let n=pp(),r=Ze(xn),o=Ze(cp),i=e?ab(e,t,r):null,l=i&&!o?lb(lp(i)):!1,c=De(d=>e&&!o?up(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Jm(c,()=>i?lp(
i)?.result??da:ib)}s(Qt,"useAsset");function oo(e,t){let n=Ze(xn),r=Qt(e,t),{state:o,asset:i}=r,l=I(null);ue(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(oo,"useAssetPreview");function Vl(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Vl,"parts");function an(e,t){let[n,r]=[Vl(e),Vl(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(an,"isNewer");function fp(e,t,n){return Vl(n)?(Array.isArray(e)?e:[]).filter(r=>an(r.version,t)&&!an(r.version,n)):[]}s(fp,"releasesBetween");function Jt(e){
return Vl(e)?.join(".")??null}s(Jt,"stable");async function ua(e){let n=(await gt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await gt(e.route,Nt,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(ua,"readPlugin");function mp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=Jt(n?e.catalog_version:r);return o&&t&&!an(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(mp,"offerFor");function Ys(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(Ys,"sameOffer");var Ql=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function hp(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||(Jt(r)?null:r),expected:n??e?.latest}}s(hp,"activationTarget");function db({revision:e,sha:t}){return e&&!Jt(e)&&t&&e!==t}s(db,"conflictingCommits");function gp(e,t){
let n=Jt(t.version);return e.source&&Ql(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||db(e)||e.expected&&n&&e.expected!==n&&n!==Jt(e.from)}s(gp,"differentInstall");function ub(e,t){return!e.
sha||e.source!==Ql(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&db(e)}s(ub,"sameReply");function pb(e,t){let n=Jt(t.version);if(!t.installed_sha&&!an(n,e.from))return null;let r=ub(e,
t);return{external:!0,replaced:!0,source:Ql(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(pb,"replacementFor");async function fb(e,t,n,r){let o=await ua(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=mp(o,t);if(r){
let l=hp(r.offer,r.sha,r.expected),c=l.sha,d=an(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(gp({...l,from:r.from},o)&&!(r.confirmed&&ub(l,o)))return{changed:o};if(r.confirmed||
c&&o.installed_sha===c||!c&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:Ql(o),expected:Jt(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!Ys(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!Ys(n,i)?{changed:o}:{offer:i}}s(fb,"checkOffer");var Jl=s(e=>gt(e.route,Nt,{sync:!1,activation_only:!0},15e3),"identity");async function bp(e,t,n){let r=await Jl(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(bp,"installedProcess");async function Zl(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let l=await bp(i,e,n);return[i.profile,l]}));return Object.fromEntries(o)}s(Zl,"checkInstallation");var Xl=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],so="update",Jo="updatePending",zS=3e5;function Cn(e,t,n,r){return gt(e.route,t,n,r)}s(
Cn,"requestOn");async function Zo(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")
return null;let i=(await F.profileRoutes().catch(()=>[])??[]).find(l=>at(l)===n&&(l.connectionId??"local")===r);return i&&t===pe()?{route:i,profile:n}:null}s(Zo,"installTarget");async function Vs(e=!1){
let t=pe(),n=ut();if(n?.route?.connectionId===(t.connectionId??"local")&&at(n.route)===Ae)return{route:n.route,profile:Ae,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>at(i)===Ae&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==pe())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:Ae,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(Vs,"studioReloadTarget");var US=new Set(["starting","working","waiting","streaming"]);async function Zt(e){if(!e)return[];let t=await Cn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>US.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Zt,"busyChats");function Qn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(Qn,"busySentence");function xp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(xp,"activationProblem");async function jS(e){if(e.owner&&e.owner!==pe())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!=
"function")return!1;let i=at(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&at(c)===i),!t||o!==pe())return!1}let n=s(o=>F.requestProfile(t,
"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!xp(r)}s(jS,"reloadStudio");async function mb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:l=2e3,checkTries:c=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(m){if(u+=1,u>=c)return{ok:!1,error:`Could not check whether a game is being built (${String(m?.message??m)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(m=>globalThis.setTimeout(m,l))}if(i(null),e&&t.profile===Ae&&e.profile!==Ae){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==pe())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await Cn(e,gl,{},24e4)}catch(m){p={ok:!1,error:String(m?.message??m)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let m=await r();if(m.length)return{ok:!1,error:Qn(m,"reload")}}catch(m){return{ok:!1,error:String(m.message??m)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await bp(t,e,n):void 0;return{ok:!0,reloaded:await jS(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(mb,"loadIntoStudio");async function pa({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:l,owner:c,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:m=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:b=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:x=2e3,checkTries:S=5}){let v,A={...d?.processes};try{if(d?.root&&d.root!==l)throw new Error("The HermRetro installation changed.");if(v=await fb(
e,r,o,d),l&&!v.changed&&(v.offer||v.reload)){A=await Zl(e,t,l);let M=d?.processes?.[e.profile];d?.restart&&M&&(A[e.profile]=M)}}catch(M){return{kind:d?"partial":"failed",error:String(M.message??M)}}if(v.
changed)return d&&b(),{kind:"changed",row:v.changed,error:"Check for updates again on the hermretro page."};if(!v.reload&&!v.offer)return{kind:"current"};let k;try{k=await u()}catch(M){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(M?.message??M)})`}}if(k.length)return{kind:"busy",chats:k};let w=await p();if(w)return{kind:"failed",error:w};if(c&&c!==pe())return{
kind:"failed",error:"The active Hermes profile changed."};m(0);let N;if(v.reload)N={ok:!0,restart_required:v.restart};else{if(g({root:l,processes:A,offer:v.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let M=s(B=>(d||b(),B),"refuse");try{N=await Cn(e,"plugins.manage",{action:"update",name:$,...n},zS)}catch(B){let T=String(B?.message??B??"The update di\
d not finish.");return typeof B?.code=="number"?M({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(N?.scan_blocked){let B=Array.
isArray(N.scan_findings)?N.scan_findings:[];return M(N.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${N.scan_verdict??"blocked"}).`})}if(N?.consent_required)return M(n.accept_capabilities?{kind:"failed",error:N.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(N.delta_lines)?N.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!N?.ok)return M({kind:"failed",error:N?.error??"The update did not finish."});if(N.unchanged)return M({kind:"current"});
if(g({root:l,processes:A,offer:v.offer,expected:i,from:r,confirmed:!0,restart:xp(N),sha:N.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(c&&c!==pe())return{kind:"partial",
error:"The active Hermes profile changed."};let E=(v.reload?v.restart:xp(N))?[e.profile]:[];if(m(1),t&&t.profile!==e.profile){let M=await mb({install:e,studio:t,root:l,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:x,checkTries:S});if(!M.ok)return{kind:"partial",error:M.error};M.reloaded||(E.push(t.profile),A[t.profile]=M.process)}m(2);let C=v.offer??d?.offer,P=E.length>0,G=v.external??hp(C,N.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:P,gateways:E,processes:A,at:Date.now(),...G}),{kind:"updated",restart:P}}s(pa,"runUpdate");async function fa({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:l,waitMs:c,checkTries:d}){let u;try{u=await r()}catch(m){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(m?.message??m)})`}}if(u.length)return{kind:"busy",chats:u};let p=await mb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:l,waitMs:c,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??Ae,process:p.process}:{kind:"failed",error:p.error}}s(fa,"runReload");var yp="0.28.2:668e9d558f3c590a2dcb65bb50c870a84b54b50608e07cf050bcc86dee62c6fa";async function hb(e,t,n){let r=pe(),o=await Zo(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
Ae?await Zo({profile:Ae},r):null;if(n&&e.profile!==Ae&&!i)throw new Error("Studio unavailable.");let l=t.source||t.sha||t.expected,[c,d,u]=await Promise.all([Jl(o),i&&Jl(i),l&&ua(o)]);if(r!==pe())throw new Error(
"The Hermes profile changed.");let p=[[c,e.profile]];if(i&&p.push([d,Ae]),l){if(!u)return{restartFor:"manager"};if(gp(t,u)){let g=pb(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let m=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,b]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==c.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let x=h[b]??t.process,S=x?!!(g.process&&g.process!==x):!t.gateways&&an(y.
version,t.from);if(g.restart_needed||m.includes(b)&&!S)return h[b]??=x??g.process,{restartFor:"hermes",gateway:b,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==c.plugin.
version||g.desktop_build!==c.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==c.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==Jt(c.plugin.version)?{restartFor:"\
manager"}:c.desktop_build!==yp?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:c.plugin.version}}s(hb,"verifyActivation");function vp(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof F.restartGateway=="function")}s(vp,"canRestart");async function gb(e,t,n,r){if(e!==pe()||!vp(e,t))return!1;let o=await Vs(n),i=await Zo({profile:t},e);if(!i||(await Zt(i)).length||o&&t!==
Ae&&(await Zt(o)).length)throw new Error("Check that all chats are idle before restarting.");let l=await r();if(l)throw new Error(l);return e!==pe()?!1:await F.restartGateway()===!0}s(gb,"restartHere");function wp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(wp,"belongs");var ec=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function Qs(e,t){let n=Ge(
e,Jo);return n&&wp(n,t)?Jo:Jo+ec(t)}s(Qs,"pendingKey");function Nn(e,t,n){return Te(e,so+ec(t),n?{...n,...t}:null)}s(Nn,"saveActivation");function qS(e,t){let n=Ge(e,so+ec(t));if(n)return n;let r=Ge(e,
so);return!r||!wp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(Nn(e,t,r)&&Te(e,so,null),r)}s(qS,"receipt");function bb({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:l,
resolving:c,state:d,setState:u,offer:p,latest:m}){let h=ec(t),g=pe(),b=I(null),[y,x]=R(null),[S,v]=R(null),A=S?.key===h?S:Ge(e,"updateLater"+h)??Ge(e,"updateLater"),k=!!(p&&(A?.target===p.revision||m&&
A?.version===m)),w=JSON.stringify([h,p?.source,p?.revision]),N=d.phase==="idle"&&!d.queued,K=b.current?.key===h&&b.current.visit===g,E=!t.profile&&b.current?.connectionId===t.connectionId&&d.phase==="\
partial",C=N?!!(p&&(y===w||!c&&!k)):y===h,P=r?.desktop_build;_(()=>{if(!l)return;let M=Ge(e,"updateVersion"+h),B=!K;if(b.current={key:h,visit:g,connectionId:t.connectionId},!B&&!N)return;if(B){x(null);
let U=Ge(e,Qs(e,t));if(U&&wp(U,t)){u({phase:"partial",step:0,error:U.error??null});return}u({phase:"idle",step:0})}let T=qS(e,t);!T&&!i&&(an(o,M)||P&&P!==yp)&&(T={result:"updated",from:M,external:!0,at:Date.
now(),root:r.plugin.root},Nn(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&Jt(o)&&!Jt(M)&&Te(e,"updateVersion"+h,o)},[h,g,o,P,i,l]),_(()=>{if(d.phase!=="verify"||!K)return;let M=pe(),B=d.marker,T=!0,
U=s(L=>{if(!T||M!==pe())return;let O=Ge(e,so+h);if(O&&O.at!==B.at)return;if(L.replacement&&!d.followed&&Nn(e,t,L.replacement)){u({phase:"verify",step:2,marker:L.replacement,followed:!0});return}L.replacement&&
(L={restartFor:"manager"});let q={step:2,from:B.from,external:B.external};if(!L.version){let H={...B,restart:L.restartFor==="hermes"||B.restart};L.gateway&&Object.assign(H,{gateway:L.gateway,processes:L.
processes}),Nn(e,t,H),u({...q,...L,phase:"restart",marker:H});return}if(!Te(e,"updateVersion"+h,L.version)||!Nn(e,t,null)){u({...q,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!an(L.version,B.from)){u({phase:"idle",step:0}),x(null);return}u({...q,phase:"done",activated:L.version,revision:B.revision??B.sha}),!B.deferred&&!O?.deferred&&x(h)},"finish");return hb(t,B,n).then(U,
()=>U({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,K]),_(()=>{d.phase==="done"&&!C&&p&&p.revision!==d.revision&&(!m||an(m,d.activated))&&u({phase:"idle",step:0})},[d.phase,C,p?.revision,m]);
let G=s(()=>{if(p){let M={key:h,version:m,target:p.revision};v(M),Te(e,"updateLater"+h,M)}x(null)},"later");return{open:(K||E)&&C,initializedHere:K,later:G,show:s(()=>x(h),"show"),hide:s(()=>x(null),"\
hide"),setOpen(M){if(M)x(N?w:h);else if(N)G();else{if(d.phase==="restart"&&K){let B={...d.marker,deferred:!0};Ge(e,so+h)?.at===B.at&&(Nn(e,t,B),Te(e,"updateLater"+h,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}x(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(bb,"useNotices");var xb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function kp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=xb[n]??xb.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(kp,"UpdateChip");var Js=xe(!1);function St(){return!!Js.get()}s(St,"isUpdating");function Xo(){return!!oe(Js)}s(Xo,"useUpdating");function On(e){Js.set(!!e)}s(On,"setUpdating");var yn="hermretro is updating. You can s\
tart again in a moment.";var WS=[["new","New"],["fixed","Fixed"]];function HS({release:e,dated:t}){let n=WS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(HS,
"Release");function Ap({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(HS,{dated:t.length>1,release:n},n.version))}):null}s(
Ap,"ReleaseNotes");function $S(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s($S,"ridge");var YS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:$S(t)}));function yb(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),YS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(yb,"Sunset");function Sp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(Ap,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(D,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(D,{name:"chevron-down",size:16})]}),a(Ap,{releases:t})]})]})}s(Sp,"Highlights");function io({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(yb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(D,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(D,{name:"close",size:16})}):null]})}s(io,"UpdateHead");var ao=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),es=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function tc({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(D,
{name:"clock",size:13}),e]}):null}s(tc,"WaitLine");function vb({update:e}){return e.queued?a(W,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(W,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(vb,"UpdateButton");function VS({step:e,waiting:t}){let n=t?.length?Xl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Xl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(D,{name:"check",size:13}):o===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(VS,"Steps");function QS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(QS,"Findings");var ma=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function JS(e,t){let n={from:e.version,to:e.latest},r=a(W,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(io,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Xl.length*100}%`}})},"bar"),a(VS,{step:e.step,waiting:e.waiting},"s"),a(ao,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(io,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[ma(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(QS,{review:e.review},"f"):null]},"b"),a(ao,{children:[a(W,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(es,{},"fill"),a(W,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(io,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ma(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
ao,{children:[r,a(es,{},"fill"),a(W,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(io,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?ma(e.error||"Hermes could not confirm the installation."):ma(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(tc,{text:e.blocked},"w"),a(ao,{children:[r,a(es,{},"fill"),e.uncertain&&a(W,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(W,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",l=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",c=o&&e.commands?a(W,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(W,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(io,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:ma(l)},"b"),a(tc,{text:e.restartError||i&&e.blocked},"w"),a(ao,{children:[a(W,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(es,{},"fill"),!o&&a(W,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),c]},"f")]}case"done":return[a(io,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(Sp,{releases:e.installedNotes},"n"),a(ao,{children:[f("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),
"Ready to use"]},"ok"),a(es,{},"fill"),a(W,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(io,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
Sp,{releases:e.notes},"n"),e.notes.length?null:f(W,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(D,{name:"link-external",size:12})]},"new"),a(tc,{text:e.
blocked},"w"),a(ao,{children:[a(W,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(es,{},"fill"),a(vb,{update:e},"go")]},"f")]}}s(JS,"content");var ZS='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Ep({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",l=s(()=>r(!1),"close"),c=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...c.current?.querySelectorAll(ZS)??[]],"inside");(p()[0]??c.current)?.
focus();let m=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let b=g.indexOf(document.activeElement),y=h.shiftKey?b<=0?g.length-1:b-1:b===-1||b===g.length-1?0:b+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:JS(e,i?l:null)})}):
null}s(Ep,"UpdateDialog");var Cp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var nc=30*6e4,XS=5e3,eE=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function tE(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
tE,"queuedSentence");function Np({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=je(),c=t.data?.plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,
u=t.data?.plugin?.version??null,p=pe(),m={connectionId:p.connectionId??"local",profile:d},h=Qs(e,m),g=[$,"plugin-update",d,m.connectionId],b=ke({queryKey:g,queryFn:s(async()=>{let ge=await Zo(c,p);return ge?
{target:ge,row:await ua(ge)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:nc,staleTime:nc/2,refetchOnWindowFocus:!1,retry:!1}),[y,x]=R({phase:"idle",step:0}),S=!!t.data?.restart_needed,
v=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,A=b.data?.target??null,k=b.data?.row??null,w=n&&d&&A&&!S&&!b.isError?mp(k,u):null,N=!!(w&&!w.latest),K=ke({queryKey:[$,"releases",N],queryFn:s(
async()=>(await on(Ph,{tags:N},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||y.phase==="done"),refetchInterval:nc,staleTime:nc/2,refetchOnWindowFocus:!1,retry:!1}),E=K.data?.ok?K.data.releases:[],C=w?.latest??
(N?Jt(E.find(ge=>ge.sha===w.revision)?.version):null),P=!!w&&(!C||an(C,u)),G=fp(E,u,C),M=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:T,later:U,show:L,hide:O,initializedHere:q}=bb(
{ctx:e,scope:m,version:u,stale:S,state:y,setState:x,settled:v,studioExists:M,status:t.data,resolving:N&&K.isFetching&&!K.data,offer:P?w:null,latest:C}),H=I(!1),j=I({tried:!1,after:-1}),ie=v&&q&&S,Y=P&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||ie,V=ke({queryKey:[$,"update-busy",m.connectionId],queryFn:s(async()=>Zt(await Vs(M)),"queryFn"),enabled:n&&Y,refetchInterval:XS,retry:!1}),ee=y.
raced&&(V.dataUpdatedAt??0)>y.racedAt,te=!ee&&y.raced||(Array.isArray(V.data)?V.data:[]);_(()=>{ee&&x(ge=>({...ge,raced:void 0,racedAt:void 0}))},[ee]);let ne=s(ge=>r?eE(ge):o||(te.length?Qn(te,ge):null),
"blockedFor"),me=ne("update"),ce=s(async(ge={options:{},offer:w,latest:C,owner:p,profile:d})=>{if(H.current||!A)return;let de=Ge(e,h),re=!!de,{options:le}=ge;if(ge.owner!==pe()||ge.profile!==d||!re&&!Ys(
ge.offer,w)){x({phase:"idle",step:0}),O();return}if(L(),me){o||x(Oe=>({...Oe,queued:ge}));return}H.current=!0,On(!0),x({phase:"updating",step:0});let we,Le;try{let Oe=null;try{Oe=await Vs(M)}catch(Ke){
we={kind:"failed",error:`Could not reach the hermretro profile (${String(Ke?.message??Ke)})`}}we??=await pa({install:A,studio:Oe,options:le,expected:ge.offer,latest:ge.latest,root:t.data?.plugin?.root,
owner:p,pending:de,version:u,busy:s(()=>Zt(Oe),"busy"),confirmInstallIdle:i,onStep:s(Ke=>x(ae=>({...ae,step:Ke})),"onStep"),onWaiting:s(Ke=>x(ae=>({...ae,waiting:Ke})),"onWaiting"),mark:s(Ke=>Te(e,h,{
...m,...Ke,at:Date.now()}),"mark"),refused:s(()=>Te(e,h,null),"refused"),remember:s(Ke=>{Le={...Ke,from:de?.from??u,root:t.data?.plugin?.root},Nn(e,m,Le)&&Te(e,h,null)},"remember")})}finally{H.current=
!1,On(!1)}if(p!==pe())return;if(we.kind==="changed"){l.setQueryData(g,{target:A,row:we.row}),x({phase:"idle",step:0}),O();return}l.invalidateQueries({queryKey:[$]}),we.kind==="partial"||Ge(e,h)&&["fai\
led","blocked"].includes(we.kind)?(Te(e,h,{...Ge(e,h),at:Date.now(),error:we.error??null}),x({phase:"partial",step:0,error:we.error??null})):we.kind==="updated"?x({phase:"verify",step:2,marker:Le}):we.
kind==="current"?(x({phase:"idle",step:0}),U(),F.notify({kind:"success",message:"hermretro is already up to date."})):we.kind==="busy"?x(Oe=>({phase:re?"partial":"idle",step:0,error:re?Oe.error??null:
null,queued:re?!1:ge,raced:we.chats,racedAt:V.dataUpdatedAt??0})):we.kind==="review"?x({phase:"review",step:0,review:we,attempt:ge}):x({phase:"failed",step:0,error:we.error,attempt:ge})},"start"),z=s(
async()=>{if(H.current)return;H.current=!0,On(!0),x({phase:"updating",step:1});let ge;try{let de=null;try{let le=pe();de=await Vs(M)??{...le.discovery.selection,owner:le}}catch(le){ge={kind:"failed",error:`\
Could not reach the hermretro profile (${String(le?.message??le)})`}}let re=await Zo(c,p);if(!ge&&!re&&d&&d!==Ae&&(ge={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is install\
ed`}),!ge&&re&&t.data?.plugin?.root)try{await Zl(re,de,t.data.plugin.root)}catch(le){ge={kind:"failed",error:String(le.message??le)}}ge??=await fa({root:t.data?.plugin?.root,install:re,studio:de,busy:s(
()=>Zt(de),"busy"),confirmInstallIdle:i})}finally{H.current=!1,On(!1)}if(p===pe()){if(ge.kind==="busy")j.current={tried:!1,after:Date.now()},x({phase:"idle",step:0});else if(ge.kind==="failed")x({phase:"\
partial",step:0,error:ge.error,reloadOnly:!0});else{let de=ge.kind==="restart",re={result:"updated",external:!0,restart:de,gateways:de?[ge.gateway]:[],processes:de?{[ge.gateway]:ge.process}:{},from:u,
at:Date.now(),root:t.data?.plugin?.root};Nn(e,m,re),x({phase:"verify",step:2,marker:re})}l.invalidateQueries({queryKey:[$]})}},"reload"),J=ie&&["idle","failed"].includes(y.phase)&&Array.isArray(V.data)&&
(V.dataUpdatedAt??0)>j.current.after&&!ne("reload");_(()=>{v&&q&&!S&&(j.current={tried:!1,after:-1})},[v,q,S]),_(()=>{J&&!j.current.tried&&!H.current&&(j.current={...j.current,tried:!0},z())},[J]),_(()=>{
let ge=y.queued||y.attempt;ge&&(!Ys(ge.offer,w)||ge.owner!==p||ge.profile!==d)?(x({phase:"idle",step:0}),O()):y.queued&&y.phase==="idle"&&!me&&!H.current&&ce(y.queued)},[y.queued,y.attempt,y.phase,p,d,
me,w?.revision,w?.source,w?.latest]);let se=s(async()=>{if(!(H.current||me)){H.current=!0,On(!0),x({...y,restarting:!0});try{let ge=await gb(p,y.gateway,M,i);if(p!==pe())return;ge?(l.invalidateQueries(
{queryKey:[$]}),x(de=>({phase:"verify",step:2,marker:de.marker}))):x(de=>({...de,restarting:!1}))}catch(ge){p===pe()&&x(de=>({...de,restarting:!1,restartError:String(ge.message??ge)}))}finally{H.current=
!1,On(!1)}}},"restart"),Ne=s(()=>{O(),e.runAction?.("nav.commandPalette")?.ok||F.navigate(Po)},"commands"),Be=y.phase==="verify"?"updating":y.phase,He=y.activated??u;return{visible:Be!=="idle"||q&&P,ready:P,
external:y.external,from:y.from,checked:!!k,linked:!!c?.linked,phase:Be,step:y.step,blocked:y.queued&&me&&!o?tE(te,r):me,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(
()=>{H.current||p!==pe()||!q||!v||Ge(e,h)?.confirmed||Te(e,h,null)&&(O(),x({phase:"idle",step:0}),l.invalidateQueries({queryKey:g}))},"discard"),uncertain:Be==="partial"&&!y.reloadOnly&&!Ge(e,h)?.confirmed,
review:y.review??null,version:He,latest:C,notes:G,installedNotes:y.from?fp(E,y.from,He):E.filter(ge=>ge.version===He),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,
restart:vp(p,y.gateway)?se:null,commands:typeof e.runAction=="function"?Ne:null,recheck:s(()=>x({phase:"verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:T,start:s(()=>{ce()},"start"),canFinish:v&&
q&&(y.reloadOnly||!!A),finish:s(()=>{y.reloadOnly?z():ce()},"finish"),agree:s(()=>{ce({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{x({phase:"idle",step:0}),!y.attempt||Ys(y.attempt.offer,
w)?U():O()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(En.releases)},"whatsNew"),openPlugins:s(()=>{O(),F.navigate(Po)},"openPlugins")}}s(Np,"usePluginUpdate");function Kp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Kp,"containTab");function ts({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),Kp(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(ts,"Opt\
ionsDialog");var lo="Restart Hermes to load the updated plugin.";function nE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(nE,"requireAnswer");function tt({owner:e,route:t,revision:n}){return e===pe()&&fn(e,t,n)}s(tt,"bindingCurrent");function wr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(wr,"repairable");async function wb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>tt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await gt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(wb,"readAt");async function it(e,t,n,r){return nE(await wb(
e,t,n,r))}s(it,"requestAt");async function Zs(e){return!!(await it(e,Nt,{sync:!1,restart_only:!0})).restart_needed}s(Zs,"restartNeeded");function rE(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ft();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Go(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return it(l,qn,{},5e3).then(c=>!tt(
l)||i!==ft()||i.selection?.route!==o||r!==dt.get()||!Go({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(rE,"returningProbe");function kb(e,t,n){let{owner:r,route:o}=e,i=at(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(kb,"legacy");
async function ha(e,t){let n=await oE(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await it(n,Nt,{sync:!1}),o=typeof F.profileRoutes=="function"?await F.profileRoutes():[];return kb(
n,o??[],r)}s(ha,"readFirstRun");async function oE(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},o=rE(r,t),i;try{if(i=await it(r,qn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Re(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&tt(u)&&ft().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes=="function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(at(p)===Ae)-+(at(u)===Ae)),d=!1;for(let u of c){if(i&&at(u)!==Ae)continue;let p={owner:e,revision:n,route:u},m;try{m=await it(p,qn)}catch(h){if(Re(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&at(u)===Ae};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>at(p)===Ae),null,...c.filter(p=>at(p)!==Ae)]){let p={owner:e,revision:n,route:u};try{let m=await it(p,Nt,{sync:!1});if(m.plugin?.id==="hermretro")return kb(p,c,m)}catch(m){if(!Re(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(oE,"readBinding");async function Ab(e,t=!1){let n=await ha(pe());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await wb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(Ab,"studi\
oModels");function ga(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(ga,"deviceSoftware");function sE({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Kt(n.bytes)]}),n&&a(Ht,{ctx:e,href:En.terms,children:"ModRetro’s terms"}),!t&&a(Ht,{ctx:e,href:En.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(ts,{title:u,
onCancel:i,actions:m,children:h}):a(yt,{open:!0,onOpenChange:g=>{g||i()},children:f(vt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(Ft,{children:m.map(({label:g,run:b,disabled:y},x)=>a(W,{size:"\
sm",variant:x?"default":"outline",disabled:y,onClick:b,children:g},x))})]})})}s(sE,"SetupDialog");function co(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=je(),c=I(null),
[d,u]=R(null),[p,m]=R(!1),h=oe(An);_(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(w=>{c.current===w&&(c.current=null,u(null),m(!1))},"finish");_(()=>{let w=c.current;!i&&w&&!w.submitted&&g(w)},
[i]);let b=s(w=>{if(c.current!==w||!tt(w.target)||(n?n.current!==w.target:ut()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,N)=>{c.current===w&&(g(w),w.submitted&&
l.invalidateQueries({queryKey:mn}),F.notify({kind:"error",message:et(N,"set up your Chromatic")}))},"failed"),x=s(w=>{b(w),g(w),l.invalidateQueries({queryKey:mn}),r?.(),w.ready?.(w.target)},"done"),S=s(
async(w,N)=>{if(c.current)return;let K=n?n.current:{owner:pe(),revision:dt.get(),route:ut()?.route},E={target:K,ready:N};c.current=E,m(!0);try{if(!K||!n&&K.route===void 0)throw new Error("Check the st\
udio connection.");b(E);let C=w?await it(K,Ks,{action:"prepare",game:w.id}):await it(K,du,{action:"prepare"});b(E);let{download:P,hardware_enabled:G}=C;if(typeof G!="boolean"||P!==null&&P?.terms!==En.
terms)throw new Error("Could not verify the Chromatic setup.");let M=!o&&!G;if(!P&&!M)return x(E);m(!1),u({task:E,download:P,enable:M})}catch(C){y(E,C)}},"start"),k=d&&a(sE,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:N,enable:K}=d;if(!w.submitted){w.submitted=!0,m(!0);try{if(b(w),N){let E=await it(w.target,du,{action:"install",reviewed:N,acceptVendorTerms:!0},24e4);if(b(w),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(K&&(await it(w.target,ml,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");x(w)}catch(E){y(w,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(co,"u\
seDeviceSetup");function Rp({ctx:e,flow:t}){let n=oe(Yt),r=n==="setup",o=I(null);_(()=>{n===null&&qt("setup")},[n]),_(()=>()=>Sn("setup"),[]);let i=ke({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Hn,{id:Ot,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=Yn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(In,{game:Mo,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Dn,{ctx:e,game:Mo,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(xr,{onBring:s(()=>qt("setup"),"onBring"),where:"Playing beside the chat"})}s(Rp,"SetupDemo");function ba({binding:e}){let t=e?.route?.connectionId??pn(),n=he(()=>({profile:Ae,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!tt(e)?null:a(Vm,{toolset:"image_gen",profile:n},
t)}s(ba,"ImageSettings");var Bp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function rc(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Bp[e.key]&&r.length?r[(o+Bp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(rc,"moveFocus");function xa(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Bp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(xa,"radioProps");var Xs="[role^=menuitem]";function kr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let m=i??window,h=s(b=>{t.current&&!t.current.contains(b.target)&&p.current.onClose()},"away"),g=s(b=>{b.key==="Escape"&&(c&&b.stopPropagation(),d&&b.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(kr,"useDismiss");function Mp(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return kr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Xs))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(Mp,
"usePop");var Pp=s(e=>e.target.matches(Xs)?rc(e,e.currentTarget,Xs):null,"menuKeys");var ns={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},iE={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Sb(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Sb,"componentState");var Eb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Tp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>ns[u.id]).join(" + "),detail:Kt(l)+(c?" / "+Kt(c):"")+(d?" · "+Kt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Eb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+ns[r.id]}}s(Tp,"instal\
lActivity");function aE(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(aE,"statusLabel");function oc({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=I(null),{data:u,progress:p,retry:m}=e,h=Object.keys(ns).find(N=>Sb(p,N)==="failed"),g=Tp(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",x=aE(e,h,b,g);kr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async N=>{i(!0),c("");try{await N(),e.reload()}catch(K){c(K.
message)}finally{i(!1)}},"act"),v=s((N,K,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{S(K)},"onClick"),children:N},N),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
w=l||e.error||m&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(N=>{N.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(D,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(ns).map(([N,K])=>{let E=Sb(p,N);return f(
"div",{children:[K,a("span",{"data-state":E,children:E==="running"&&Eb[p.run?.components?.[N]?.activity?.stage]||iE[E]})]},N)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?v(h&&!A?"Retry "+ns[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),wr(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(oc,"InstallStatus");var Cb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Nb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var ic=[$,"install"],ya="installStartPending",Kb="start_admitted",lE=6e4,cE=new Set(["idle","running","done","failed","cancelled","interrupted"]),Jn="The install status could not be confirmed.",Bb="Th\
e game tools are being installed.";function va(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&cE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(va,"confirmedInstall");function ei(e){return va(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?Bb:null:Jn}s(
ei,"installBlock");function Gn(e){return e.storage.get(ya,null)}s(Gn,"pendingStart");function Mb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Mb,"val\
idAdmission");function uo(e,t){return Mb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(uo,"sameAdmission");function _p(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(_p,"installBusy");async function Rb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await on(Mn,o,3e4);if(va(i))return i;n=i}catch(o){let{message:i,
notLoaded:l}=Re(o);n={error:i,unsupported:l}}let r=e.getQueryData(ic);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Jn}}s(
Rb,"fetchInstall");function sc(e,t){return e&&t?.ok===!0&&uo(e.admission,t.expired_admission)}s(sc,"expired");function Ip({ctx:e,enabled:t,polling:n}){let r=je(),o=I(!1),[i,l]=R(null),c=Gn(e),d=ke({queryKey:ic,
queryFn:s(()=>Rb(r,Gn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let A=v?.state?v.state.data:v;return Gn(e)||A?.ok===!1||_p(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&va(d.data),p=_p(
d.data),m=c&&!sc(c,d.data),h=i===!0||!!m&&uo(i,c.admission),g=d.isError?Re(d.error).message:d.data?.error,b=m&&(c.error||Jn)||!u&&(g||d.data&&Jn)||null,y=!m&&!p&&u;return _(()=>{sc(c,d.data)&&uo(c.admission,
Gn(e)?.admission)&&e.storage.set(ya,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||Gn(e)||St())return null;o.current=!0,l(!0);let v=null;try{let{data:A}=await on(
Mn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!Mb(A.admission))return{ok:!1,error:A?.error||Jn};if(Gn(e)||St())return null;if(e.storage.set(ya,{admission:A.admission}),!uo(A.admission,Gn(e)?.admission))
return{ok:!1,error:Jn};v=A.admission}catch(A){return{ok:!1,error:Re(A).message||Jn}}finally{o.current=!1,l(v)}try{let A;try{A=(await on(Mn,{action:Kb,admission:v},lE)).data}catch(N){A={error:Re(N).message}}
let k=uo(v,A?.admission)&&va(A,!0),w=A?.ok===!1&&(uo(v,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAVAILABLE"||A.error===`Unknown action '${Kb}'.`);if(!uo(v,Gn(e)?.admission))return null;
if(k){if(await r.cancelQueries({queryKey:ic}),!uo(v,Gn(e)?.admission))return null;r.setQueryData(ic,A)}if(k||w)e.storage.set(ya,null);else{let N=A?.error||Jn;e.storage.set(ya,{admission:v,error:N}),A=
{...A,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),A}finally{l(A=>A===v?null:A)}},"start"),starting:h,unavailable:b,confirmIdle:s(async()=>{let v=Gn(e),A=await Rb(r,v),k=Gn(e);return o.current||
_p(A)?Bb:v&&!sc(v,A)||k&&!sc(k,A)?k?.error||v?.error||Jn:va(A)?null:A.error},"confirmIdle"),updateBlock:b||(u?null:Jn)}}s(Ip,"useInstall");async function dE(e){let{status:t}=e.data,n=at(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ae)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(lo);let o={profile:n,route:r,owner:e.owner},i=await fa({install:null,studio:o,busy:s(()=>Zt(o),"busy"),loadedNow:s(()=>{if(!tt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await it({...e,route:r},Mn,{action:"status"});return ei(l)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
Qn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(lo)}s(dE,"activate");function Pb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{
r(!0);try{await dE(e),tt(e)&&t()}catch(c){tt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(Po),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Pb,"LegacyGateway");function wa(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=je(),p=I(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??pn(),b=s(()=>u.invalidateQueries(
{queryKey:[$,"models",g]}),"invalidate"),y=s(()=>F.navigate(Yr("accounts",void 0,g)),"manage"),x=s(async S=>{let v={again:!1};p.current=v;let A=s(()=>p.current===v,"current");l(!0),d("");try{if(n&&!await n(
A)){v.again=!1;return}if(!h&&!S)return;let k=await Ab(m,S);if(!A()||!tt(e))return;v.again||o(k),S&&b()}catch(k){A()&&!v.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,v.again&&tt(e)?x(!1):
l(!1))}},"load");return $i(!t&&h,()=>{p.current?p.current.again=!0:x(!1)}),ue(()=>(o(null),e&&x(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:b,refresh:s(()=>x(!0),"re\
fresh")}}s(wa,"useProviderCatalog");function Tb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),m=Rl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],b=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":b,x=g?.capabilities?.[y],S=!y||pr(x)?[]:fr(x),v=u?.effort??"",A=y&&(!v||S.some(([N])=>N===v)),k=s(
()=>{if(!A)return;let N={provider:g.slug,model:y,...v?{effort:v}:{}};p(N),n(N)},"submit"),w=s(N=>{let K=e.find(E=>E.slug===N);p({provider:N,model:K.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(We,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:N=>w(N.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(N=>a("option",{value:N.slug,children:N.name||N.slug},N.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:N=>p(
{provider:g.slug,model:N.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(N=>a("option",{value:N,children:Ps(N)},N))]})]}),!!y&&(!!S.length||!A)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([N,K])=>a("button",{"ari\
a-pressed":N===v,onClick:()=>p({provider:g.slug,model:y,effort:N}),children:K},N))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(Tb,"ProviderDefaults");function ac({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),m=!n,h=s(async w=>n&&await Zs(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:b,error:y,manage:x,
invalidate:S,refresh:v}=wa(t,{paused:c,beforeLoad:h}),A=I(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async w=>{if(!tt(t))return;let N=++A.current,K=s(()=>N===A.current,"current");l(!0),p("");
try{if(r?.(w),w&&(Ml(e,w),m&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!K()||!tt(t))return;o()}catch(E){K()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{K()&&l(!1)}},"save");return c?a("p",{role:"alert",children:lo}):f("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),b&&a("p",{role:"status",children:"Checking models…"}),a(Tb,{saved:Bl(e),saving:i,options:Wo(g),catalog:g,busy:b,
save:k,settings:m,refresh:()=>{p(""),v()},manage:x})]})}s(ac,"ProviderPicker");var ka=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var uE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],_b={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function pE({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...uE.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Kt(e.bytes,
{approx:!0})} download · ${Kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(pE,"Welcome");function Dp({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=Tp(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ka}),a(rt,{quiet:!0,children:_b.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:ka}),a(eo,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Nb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Cb,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(pE,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(Pb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(ac,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:_b[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),wr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(b=>ns[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Dp,
"FirstRunScreen");var lc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function cc({status:e,removeTools:t}){let n=je(),[r,o]=R("idle"),i=Xo(),l=s(async()=>{if(St()){
F.notify({kind:"error",message:yn}),o("idle");return}o("working");try{let c=t?await t():(await on(Li,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Kt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Re(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),wl(),n.resetQueries({queryKey:Lo})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(cc,"useRemoveTools");function Ib({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=cc(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:lc}),a(W,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(W,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(W,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Ib,"RemoveTools");function Db(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return it(e,qn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Db,"sender");function po({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=oe(F.state.connectionId),d=oe(F.state.profile),u=I(null),p=I(0),m=De(async()=>{let v=++p.current;try{let A=await ha(pe()),k,w;e&&A.data.completed&&A.data.studio_route&&
(k=await it(A,Nt,{sync:!1}),w=await it(A,Di)),v===p.current&&(u.current=A,n({first:A.data,data:k,report:w}),o(""))}catch(A){v===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=De((...v)=>Db(u.current)(...v),[]),g=s(async v=>{l(!0);try{await v(),await m()}catch(A){o(A.message)}finally{l(!1)}},"act"),b=De(()=>Zs(u.current),[]),y=De(()=>it(u.current,
Li,{},12e4),[]),x=De((v,A,k)=>it(u.current,v,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:x,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:Db(
v),removeTools:s(()=>it(v,Li,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}s(po,"useStudioSetup");var Ob=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var dc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Ob}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Op({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:b}=po({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
x=co(e,{softwareOnly:!0,binding:d,refresh:m}),S=i?.data?.deps?.device_cli,v=ga(S),A={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(w=>w.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:dc+ka}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(W,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(W,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),wr(i?.first)&&a(W,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(ac,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(W,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(W,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ba,{binding:y}),
a(Ib,{status:A,removeTools:b}),f("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a(oa,{tone:"warn",children:S.detail}):a(W,{disabled:c||!v.missing||x.pending,onClick:s(
()=>{x.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Ht,{ctx:e,href:En.quickstart,children:"Firmware & activation"}),x.dialog]})]})]})}s(Op,"Setu\
pSettings");var fE=new Set(["failed","cancelled","interrupted"]),Gb="Restart Hermes to finish.",ti=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),mE={state:"checking"},Ar=null;function rs(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(rs,"canDraft");function uc(e,t){let n=!!(rs(
e)&&e.studio_route&&e.build_ready&&!ti(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(uc,"buildAccess");function pc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(pc,"sameOperation");function hE(e,t,n){if(ti(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(hE,"nextDelay");function Gp(e){let t=oe(F.state.gateway),n=oe(dt),r=oe(An),o=oe(vl),i=I(null),[l,c]=R(null),d=I(null),[u,p]=R(null),[m,h]=R(0),g=De(()=>h(M=>M+1),[]),b=De(async(M,B={},T)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:L,operation:O,snapshot:q}=U.data;return it(U,qn,{session:L,operation:O,snapshot:q,...B,action:M},T)},[r]),y=De(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Zs(i.current)},[r]),x=I(null),S=I(null),v=I(null),A=I({}),k=I(null),w=I(null);_(()=>{let M=s(()=>{k.current=
w.current},"online"),B=s(()=>{k.current=null},"offline");return window.addEventListener("online",M),window.addEventListener("offline",B),()=>{window.removeEventListener("online",M),window.removeEventListener(
"offline",B)}},[]),_(()=>{let M=!0,B,T,U=!1,L=!1,O="",q=s(te=>{if(M){if(te.state==="ready"){let ne=JSON.stringify([r,n,te.arrived??!1,te.data]);if(ne===O)return;O=ne}else O="";p({owner:r,revision:n,tools:o,
...te})}},"publish"),H=s(te=>{M&&(clearTimeout(B),L=te===3e4||te===Oo,B=setTimeout(ee,te))},"later"),j=s(()=>{if(M){if(document.visibilityState==="hidden"){L&&(clearTimeout(B),U=!0);return}U&&(U=!1,H(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",j);function ie(te){Ar={owner:r,revision:n,route:i.current.route,data:te,workspace:d.current};let ne=!!(te.session&&
x.current===te.session);q({data:te,state:"ready",returning:ne?null:qh(i.current),arrived:ne}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:H(Go(i.current)?Oo:3e4)}s(ie,"ready");async function Y(te,ne){
let ce=await b(ne?"verify_build":"verify");if(M){if(ce?.studio_route&&tt(te)&&pc(te.data,ce)&&te.data.snapshot===ce.snapshot&&!ti(ce)){if(!ne&&ce.completed&&ce.state==="ready"){i.current={...te,data:ce},
ie(ce);return}if(ne?.state==="running"&&ce.build_ready&&ce.state==="installing"){i.current={...te,data:ce},q({data:ce,state:ce.state,progress:ne,...uc(ce)}),H(500);return}}H(0)}}s(Y,"verify");let V=!u&&
!w.current?Ar:null;async function ee(){L=!1;let te=V;V=null;let ne=!1,me=!1;try{let ce=T?{...T,data:await it(T,qn)}:await ha(r,te);if(!M)return;i.current=ce,d.current=tb(ce),nb({storage:e.storage,workspace:d.
current});let z=ce.data;if(w.current={installation:z.installation,session:z.session,operation:z.operation},pc(k.current,z)||(k.current=null),T){let le=T.data;if(ce.data.installation===le.installation&&
ce.data.state===le.state&&ce.data.snapshot===le.snapshot&&ce.data.studio_route===le.studio_route&&ce.data.session===le.session&&ce.data.operation===le.operation){q({state:"error",data:z,...uc(z),error:T.
problem||"Studio verification could not be confirmed."}),H(4e3);return}T=null}let J=z.state;if((J!=="ready"||!z.studio_route)&&(Ar=null),J==="ready"&&z.studio_route){ie(z);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(J)){q({data:z,state:J,shown:ce}),H(4e3);return}if(!z.completed&&z.session&&z.provider_decision!=="legacy"&&(x.current=z.session),J==="recover"||J==="installing"&&
z.profile_state==="missing"){q({data:z,state:"profile"}),await b("profile"),H(0);return}if(J==="verify"||J==="connect"){if(ce.stale){q({data:z,state:"error",error:Gb}),H(1800);return}q({data:z,state:"\
connect"}),z.studio_route?(ne=!0,await Y(ce)):H(1800);return}if(!["installing","repair"].includes(J))throw new Error("Reconnect to the updated HermRetro plugin.");J==="installing"&&z.profile_state==="\
owned"&&!z.completed&&!z.build_ready&&(z.provider_decision==="pending"||rs(z))&&p(le=>le?.owner===r&&le.revision===n&&le.state===J&&pc(le.data,z)&&le.data.snapshot===z.snapshot&&le.data.studio_route===
z.studio_route&&le.data.provider_decision===z.provider_decision&&le.data.image_decision===z.image_decision&&!le.buildReady?le:{owner:r,revision:n,state:J,data:z});let se=(await it(ce,Mn,{action:"statu\
s",progress_only:!0})).install;if(!M)return;if(!se||typeof se.state!="string")throw new Error("The installer could not be reached.");let Ne=se.state==="running"||se.elsewhere||se.worker_left,Be=se.state===
"interrupted"&&se.resumable,He=se.state==="failed"&&se.code==="NETWORK"&&se.retry_network&&pc(k.current,z)&&window.navigator.onLine!==!1,ge=z.admitted&&se.run_id===z.operation&&(Be||He),de=J==="repair"&&
!["cancelled","interrupted"].includes(se.state);if(!Ne&&(de||ge)&&!se.cancel_requested_at&&!z.repair_paused&&S.current!==z.operation){k.current=null,S.current=z.operation;let le=await b("retry_install",
{automatic:!0});S.current=le.operation??z.operation,H(0);return}if(!Ne&&J==="installing"&&(!z.admitted||se.run_id!==z.operation)&&(se=(await b("install")).install,!M))return;let re=!Ne&&(fE.has(se.state)||
J==="repair");if(ce.stale&&se.state==="done"&&!Ne&&!re&&!ti(z)){q({data:z,state:"error",error:Gb}),H(1500);return}if(q({data:z,state:"installing",progress:se,retry:re,...uc(z)}),rs(z)&&z.image_decision===
"pending"){me=!0,await b("skip_image"),H(0);return}if(rs(z)&&z.studio_route&&z.build_ready===!1&&!ti(z)&&se.state!=="done"&&se.run_id===z.operation&&!se.worker_left&&v.current!==z.operation&&["gbdk","\
cli"].every(le=>se.run?.components?.[le]?.state==="done")){await Y(ce,se),M&&(v.current=z.operation);return}if(re){H(4e3);return}se.state==="done"&&z.studio_route&&!ti(z)&&!Ne?(ne=!0,await Y(ce)):H(hE(
z,se,A.current))}catch(ce){if(ce.code==="SETUP_CHANGED"||ce.code==="INSTALL_IN_PROGRESS")H(1500);else if(M){Ar=null,O="";let z=i.current,J=z?.owner===r&&z.revision===n?z.data:null,se=uc(J,ce.code),Ne=!ne&&
!me&&J?.state==="installing"&&J.profile_state==="owned"&&J.provider_decision==="pending";q({state:Ne?"installing":"error",error:ce.message,data:J,...se}),ne&&(!ce.answered||se.buildReady)&&(T={...z,problem:ce.
message}),(!ne||T)&&H(4e3)}}}return s(ee,"tick"),t==="open"?ee():(i.current=null,p(null)),()=>{M=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",j)}},[t,r,n,o,m,
b]);let N=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),K=!u&&Ar?.owner===r&&Ar.revision===n,E=N?u:K?{data:Ar.data,state:"ready"}:mE,C=!N&&u?.state==="ready",P=N?i.current:null,G=K?Go({data:Ar.
data}):C&&!!u.returning;return{...E,workspace:K?Ar.workspace:d.current,awaiting:G,reconciling:C,state:t==="open"||E.state==="ready"?E.state:"offline",request:b,reload:g,restartNeeded:y,binding:P,selectModel:s(
M=>c({owner:r,session:E.data.session,pick:M}),"selectModel"),setupModel:l?.owner===r&&l.session===E.data?.session?l.pick:null,read:P?(M,B,T)=>it(P,M,B,T):null,adopt:s(()=>it(E.shown,qn,{action:"adopt",
session:E.data.session,snapshot:E.data.snapshot,adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{let M=i.current;if(!M||E.progress?.run_id!==M.data.operation)throw new Error("This install chan\
ged.");await it(M,Mn,{action:"cancel",run_id:M.data.operation}),g()},"cancel")}}s(Gp,"useFirstRun");async function gE(e){if(St())throw new Error(yn);let{data:t}=await on(gl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(gE,"createStudioProf\
ile");var Lp=null;function Fp(e){return Lp??=gE(e).finally(()=>{Lp=null}),Lp}s(Fp,"createStudioProfileOnce");function bE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(bE,"nodeState");var Lb={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function xE(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(xE,"toolchainState");function zp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?bE(r.node).ok?xE(r,n):"blocked":"waiting"};return Object.keys(
Lb).map(i=>({id:i,title:Lb[i],state:o[i],complete:o[i]==="done"}))}s(zp,"computeSteps");var Fb={profile:"Studio profile",toolchain:"Game toolchain"};function Up({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${Fb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(W,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Xm),"onClick"),children:"Repair"})]})}s(Up,"RepairBanner");function jp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=I(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),m=I(!1),h=I({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,b=h.current,y=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?b.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!S&&(!g||!x)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===b.fast&&y.pollDoctor===b.pollDoctor?y:
b)},[o?.state,l])}s(jp,"useInstallVerification");var Aa=new WeakMap;async function zb(e){if(!e)return null;let{owner:t}=e;try{if(!await qp()&&!Aa.has(t))return e;let r=Symbol();Aa.set(t,r);let o=await e.afterInstall();return o?.latest()&&Aa.get(t)===
r&&Aa.delete(t),o}catch(n){throw Aa.set(t,Symbol()),n}}s(zb,"prepareBuildChat");async function qp(){let e=await ve(cu,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(lo):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(qp,"waitForPlugins");async function Zn(e){let t=await ve(cu,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Zn,"buildRpc");var Xn=s(e=>e.key??e.path,"attachmentKey");function Wp(e,t){let n=new Set(e.map(Xn));return[...e,...t.filter(r=>!n.has(Xn(r)))]}s(Wp,"mergeAttachments");var yE=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine"),fc=s((e,t)=>t.length?`${t.map(yE).join(`
`)}
${e}`:e,"messageWithAttachments");var mc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],$p="async_delegation_complete",vE=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var lt=s(e=>typeof e=="string"?e:"","text"),Ln=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Sr=s((e,t=220)=>{let n=lt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Sa(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(Sa,"helperStatus");var jb=s(e=>e.status!=="working","settled");function wE(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(wE,"withTail");
function kE(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(kE,"activityOf");function qb(e={},t,n=Date.now()){let r=t.payload??{},o=lt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&jb(i))return e;let c=t.type==="subagent.complete",d=c?Sa(lt(r.status),!0):
"working",u=t.type==="subagent.tool"&&lt(r.tool_name)?{name:r.tool_name,text:Sr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Sr(r.text)?{text:Sr(r.
text)}:null,m=Ln(r.duration_seconds),h={id:o,parentId:lt(r.parent_id)||i?.parentId||null,depth:Ln(r.depth)??i?.depth??1,goal:lt(r.goal)||i?.goal||"",model:lt(r.model)||i?.model||null,delegationId:lt(r.
delegation_id)||i?.delegationId||null,childSession:lt(r.child_session_id)||i?.childSession||null,taskIndex:Ln(r.task_index)??i?.taskIndex??0,taskCount:Ln(r.task_count)??i?.taskCount??1,status:d,activity:kE(
i?.activity??null,t.type,u,p),tail:u?wE(i?.tail??[],u):i?.tail??[],summary:c&&Sr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}s(qb,"reduceHelpers");function Wb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=lt(o?.subagent_id),l=r[i];
if(!i||l&&jb(l))continue;let c=Sa(lt(o.status)),d=Ln(o.started_at),u=lt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:lt(o.parent_id)||l?.parentId||null,depth:Ln(o.depth)??l?.depth??1,goal:lt(o.goal)||l?.goal||"",model:lt(o.model)||l?.model||null,delegationId:lt(o.delegation_id)||l?.delegationId||null,childSession:lt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(Wb,"rosterHelpers");function Ub(e,t){return{
index:Ln(e.task_index)??t,status:Sa(lt(e.status)||(e.error?"failed":"completed"),!0),summary:Sr(e.summary||e.error,400)||null,duration:Ln(e.duration_seconds),subagentId:lt(e.subagent_id)||null,model:lt(
e.model)||null}}s(Ub,"outcomeOf");var Hp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Hb(e){if(!e||typeof e!="object")return null;let t=Hp(e.results),n=lt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Sr(d,400)):[],o=Hp(e.refused).map(Ub),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>lt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Hp(e.units).
map(d=>({delegationId:lt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Ln(u)!=null):[]})),results:t.map(Ub)}}s(Hb,"delegationOf");var AE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},SE=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,EE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function CE(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(CE,"metadataOf");function NE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(EE)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Sa(l[2],!0),summary:Sr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Sa(t,!0),summary:Sr(
r,400)||null,duration:o?Number(o):null}]:[]}s(NE,"noticeTasks");function hc(e){return e?.display_kind?e.display_kind===$p:vE.test(lt(e?.text??e?.content))}s(hc,"isHelperNotice");function gc(e,t=lt(e?.
text)||lt(e?.content)){let n=CE(e),r=lt(e?.display_text)||lt(n.display_text),o=SE.exec(r.trim()),i=NE(t),l=Ln(n.task_count)??(i.length||1),d=(Ln(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?AE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:lt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Sr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(gc,"helperNotice");function bc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(bc,"noticesOf");function xc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(xc,"noticedTask");var yc=xe(null),Yp=s(()=>yc.get(),"buildShowing"),fo=xe({});function ri(e,t){let n=fo.get();fo.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(ri,"injectBuildDraft");var Ee=xe({}),os=s(e=>e?.outbox?.rows.
find(t=>!t.uncertain),"nextReply"),vc=s(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!os(e)&&!e.delivering&&!e.lost?.length),"buildChatIdle"),mo=xe(new Set),vn=new Map,Ea=s(e=>vn.has(e),"\
isBuildSession"),ni=new Map,$b=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.st\
art","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...mc],oi=xe(null),Vp=s((e,{key:t,id:n,origin:r})=>oi.
set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),wc=s(()=>oi.set(null),"closeHelperPanel"),kc=s(()=>typeof ar=="function"?ar():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(
16).slice(2)}`,"newId");async function Qp(){let e=ut()?.route;if(!e||typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??pn(),at(e)??"default"]),n=ni.get(t);if(n){await n;return}
let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"foreground"})).catch(o=>{ni.get(t)===r&&ni.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Re(
o).message)});ni.set(t,r),await r}s(Qp,"retainChatRoute");function Ac(e){return{...e,outbox:null,delivering:null,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,
failure:null}}s(Ac,"detachedChat");function Yb(){for(let n of ni.values())n.then(r=>r?.()).catch(()=>{});ni.clear(),vn.clear();let e=Ee.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.
length){let n={...e};for(let[r,o]of t)n[r]=Ac(o);Ee.set(n)}}s(Yb,"releaseBuildChats");async function pt(e,t={},n){let r=ut();if(!r)throw new $n;return gt(r.route,e,t,n,{spawnPriority:"foreground"})}s(
pt,"chatRequest");function Vb(e=[]){let t=new Set(e);for(let[n,r]of vn)t.has(r)&&vn.delete(n);for(let n of t)Ee.get()[n]&&_e(n,r=>({...Ac(r),busy:!1,missing:!0,deleted:!0}))}s(Vb,"forgetDeletedChats");
function _e(e,t){let n=Ee.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Ee.set({...n,[e]:o})}s(_e,"patchChat");function KE(e,t){return"buildQueue:"+JSON.stringify([Bt(),e.workspace,t])}s(KE,"keyFor");function Jp(e,t){let n=KE(e,t);if(Ee.get()[t]?.outbox?.key===n)return;let r=Ge(e,n),o=Array.isArray(r)?r.filter(
i=>i&&typeof i.submission=="string"&&typeof i.text=="string"&&Array.isArray(i.attachments)):[];_e(t,i=>({...i,delivering:null,outbox:{key:n,storage:e.storage,connection:Bt(),rows:o}}))}s(Jp,"restoreQu\
eue");function ho(e,t,n=r=>r){let r=Ee.get()[e].outbox;return Te(r,r.key,t.length?t:null)?(_e(e,o=>n({...o,outbox:{...r,rows:t}})),!0):(F.notify({kind:"error",message:"Could not save the message queue\
."}),!1)}s(ho,"saveQueue");function Qb(e,t,n,r,o){Jp(e,t);let{rows:i}=Ee.get()[t].outbox,l={submission:kc(),text:n,attachments:r};return ho(t,[...i,l])?(o(),!0):!1}s(Qb,"queueReply");var Jb=s(e=>(e?.outbox?.
rows??[]).filter(t=>t!==e.delivering||t.uncertain),"queuedReplies");function si(e){let t=(e?.outbox?.rows??[]).filter(r=>!r.uncertain),n=t.findIndex(r=>r.retry);return n<0?t:t.slice(0,n)}s(si,"automat\
icReplies");function Zb(e){let t=Ee.get()[e],n=os(t);if(!n||n.retry)return;let r=t.outbox.rows.map(o=>o===n?{...n,retry:!0}:o);ho(e,r)||_e(e,o=>({...o,outbox:{...o.outbox,rows:r}}))}s(Zb,"pauseQueue");
function Xb(e,t){let n=Ee.get()[e];!t.uncertain||n?.delivering||!n?.outbox?.rows.includes(t)||ho(e,n.outbox.rows.filter(r=>r!==t))}s(Xb,"dismissUnconfirmed");function ex(e,t,n,r){let o=Ee.get()[e];o?.
delivering===t&&(F.notify({kind:"error",message:r}),!(o.openId!==n.openId||o.starts!==n.starts||o.reply||o.items.at(-1)?.submission!==t.submission)&&_e(e,i=>({...i,items:i.items.slice(0,-1),busy:!1,activity:null,
turnStartedAt:null})))}s(ex,"failedDelivery");var Ca="chromatic_present_game",ss="chromatic_rom_build",tx=new Set([ss,"chromatic_web_preview"]),Sc="chromatic_build_report",go="delegate_task";var RE=new Set(["added","changed","removed"]),BE=new Set(["passed","failed","not run","blocked","needs review"]),ME=100,PE=9,TE=160,wn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ii=s((e,t,n)=>Array.isArray(e)?e.map(r=>wn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Zp(e,t,n=null){let r=wn(e,TE);return r?{reason:r,notVerified:ii(t,8,300),notCurrent:wn(n,300)}:null}
s(Zp,"normalizeUnfinished");function Xp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Xp,"mergeUnfinished");function ef(e){if(!e||typeof e!="object")return null;let t=wn(e.title,60),n=wn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:wn(o?.id,PE),text:wn(o?.text,100),result:BE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,ME);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:RE.has(o?.kind)?o.kind:"changed",text:wn(o?.text,140),asset:wn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:wn(o?.
check,80),question:wn(o?.question,140),works:wn(o?.works,32),issues:ii(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:ii(e.tested,6,100),untested:ii(e.untested,6,100),
checks:r,difficulty:wn(e.difficulty,240),notes:ii(e.notes,3,200),suggestions:ii(e.suggestions,4,60),unfinished:Zp(e.unfinished,e.notVerified)}}s(ef,"normalizeReport");var is=s(e=>`${e.id} · ${e.text}`,
"checkLine");function nx(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(is)],failed:t.filter(r=>r.result==="failed").map(
is),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${is(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(nx,"reportLines");var ai=s((e,t)=>String(e??"")===Sc?ef(t):null,"rep\
ortOf");function er(e){if(e&&typeof e=="object")return e._multimodal?er(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(er,"toolResultObject");function ox(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(ox,"toolBuildRef");function sx(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(sx,"jsonValue");function rx(e){let t=sx(e);return t&&typeof t=="object"?t:null}s(rx,"callArgs");function Fn(e,t,n){let r=rx(n);if(t==="to\
ol_call"){let o=sx(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:rx(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Fn,"unwrapCalls");function Ec(e){let t=er(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(Ec,"toolFailed");function _E(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(_E,
"engineError");var IE=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
DE=16;function as(e){if(!e||typeof e!="object")return null;let t={};for(let n of IE){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,DE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(as,"stepArgs");function Cc(e,t,n=!0){let r=er(t),o=n&&e===ss?ox(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Sc&&i.ok===!0?
ef(i.report):null,p=String(e??"")===Ca&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===go?Hb(i):null;return{error:(c(i.error)??_E(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Zp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(Cc,"step\
Info");function Er(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(Er,"withInfo");function ix(e,t){return Nu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Kl.has(e?.provider)?{fast:e.fast}:
{}}}s(ix,"newChatChoice");var ax=new Map;async function Nc(e,t){let n=Ee.get()[e];return n?.runtime?(_e(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Cr(e)):{ok:!1}}s(Nc,"pic\
kBuildModel");async function Cr(e,{confirmed:t=!1}={}){let n=Ee.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};_e(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await pt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return _e(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};_e(e,c=>Er(c,{model:r.model,provider:r.provider}))}r.effort&&(await pt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),_e(e,l=>Er(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await pt("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),_e(e,l=>Er(l,{fast:o}))),_e(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=Ee.get()[e];return i?.
heldPick&&!i.busy&&Cr(e),{ok:!0}}catch(o){let{message:i}=Re(o);return ax.set(e,Date.now()),Zb(e),_e(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`\
Could not switch: ${i}`}),{ok:!1}}}s(Cr,"applyBuildPick");async function lx(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ee.get()[e];if((ax.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await Cr(e)}return{ok:!0}}s(lx,"settleBuildPick");function cx(e){_e(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(cx,"cancelBuildPick");var OE=200;function GE(e){let t=bc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===go&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!xc(t,
o,i)))}))}s(GE,"helpersMayRun");async function dx(e){let t=Ee.get()[e];if(!(!t?.runtime||!GE(t.items??[])))try{let n=await pt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&_e(e,
r=>({...r,helpers:Wb(r.helpers,n.subagents)}))}catch{}}s(dx,"refreshHelpers");async function Kc(e,t){let n=Ee.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>pt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Re(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(Kc,"stopHelpers");async function ux(e,t,n=null){let r=Ee.get()[e]?.runtime;return r?pt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:OE,...n?{cursor:n}:{}}):
null}s(ux,"readHelperTranscript");var LE=new Set(["signature","projection","data","type"]);function tf(e,t){if(Array.isArray(e))e.forEach(n=>tf(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))LE.has(n)||tf(r,t)}}s(tf,"nestedReasoning");function FE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),tf(o,r);return n.join(`

`)}s(FE,"detailsText");function px(e){return typeof e?.display_reasoning=="string"?e.display_reasoning.trim():[e?.reasoning,e?.reasoning_content].find(n=>typeof n=="string"&&n.trim())?.trim()??FE(e?.reasoning_details)}
s(px,"storedThought");function nf(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(nf,"settledThoughts");function fx({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?
e.length-1:e.length;return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(fx,"thoughtBeforeWords");function mx(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(mx,"messageText");function zE(e,t){let n=mx(e);if(e===t||!n.includes("data:image/"))return n;let r=mx(t),o=Array.isArray(t.content)?t.content:[t.content];for(let i of o){let l=i?.image_url?.url??
i?.image_url;if(typeof l!="string"||!l.startsWith("data:image/")||r.includes(l)&&n.split(l).length<=r.split(l).length)continue;let c=n.lastIndexOf(`
`+l);c>=0?n=n.slice(0,c)+n.slice(c+1+l.length):n===l&&(n="")}return n}s(zE,"bubbleText");function UE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.
name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===t.name&&!i.has(c));return l.length===1?l[0]:null}s(UE,"matchingStep");function Nr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Array.isArray(n)?
new Map(n.filter(x=>x?.row_id!=null).map(x=>[x.row_id,x])):null,c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,b=s(()=>{if(d){let x=i.findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push(
{kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((x,S,v,A,k)=>{let w={id:`history-${p++}`,gatewayId:x.id,name:x.name,args:as(x.args),report:ai(x.name,x.args),
state:x.name===ss?"unknown":"done",startedAt:S},N=i[i.length-1];return r&&Object.assign(w,{sent:x.args,call:`${A}:${v}`,member:k}),N?.kind==="tools"?N.tools.push(w):i.push({kind:"tools",tools:[w]}),w},
"addTool");for(let x of Array.isArray(e)?e:[]){if(!x)continue;let v=(x.role==="user"||x.role==="assistant")&&l&&x.row_id!=null?l.get(x.row_id):x;if((v??x).display_kind==="hidden"||!v&&!x.tool_calls?.length)
continue;let A=v?zE(v,x):"",k=Number.isFinite(x.timestamp)&&x.timestamp>0?x.timestamp:null,w=k===null?null:k*1e3;if(x.role==="user"){if(!A.trim())continue;if(hc({...x,text:A})){let K=gc(x,A);b(),i.push(
{kind:"user",text:K.title,at:w,notice:K});continue}let N=x.display_kind==="steer";N||b(),i.push({kind:"user",text:A,at:w,followup:N})}else if(x.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,
at:w,took:w&&h?(w-h)/1e3:null});let N=px(v);N&&i.push({kind:"thought",open:!1,held:!0,text:N,at:w}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:w});for(let K of Array.isArray(x.tool_calls)?x.
tool_calls:[]){let E=K?.id??null,C=K?.function?.name??K?.name,P=g?.get(E)??0,G=Fn(E,C,K?.function?.arguments??K?.args).map((M,B)=>y(M,w,E,P,B));g?.set(E,P+1),E&&c.set(E,{name:C,steps:G,finished:new Set})}}else if(x.
role==="tool"){d=!0;let N=x.tool_call_id??null,K=x.name??x.tool_name,E=c.get(N),C=Fn(N,K,x.args),P=A||x.content,G=er(P),M=Ec({result:G})?Symbol():null,B=C.length===1&&(!E||E.steps.length===1),T=E?.name===
"tool_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),U;T&&(B||M)?U=E.steps.filter(L=>!E.finished.has(L)):U=C.map((L,O)=>{let q=UE(E,L,O,C.length)??y(L,w,N,(g?.get(N)??0)-1);return q.args=
q.args??as(L.args),r&&(q.sent=q.sent??L.args),q});for(let L of U)L.finishedAt=w,w&&L.startedAt&&(L.duration=Math.max(0,(w-L.startedAt)/1e3)),B&&typeof N=="string"&&k!==null&&(L.resultCall={id:N,timestamp:k}),
P&&(r&&(L.returned=P),L.info=Cc(L.name,P,B)??L.info,M?(L.state="failed",L.failureId=M):L.state==="unknown"&&(L.info?.buildRef||G?.ok===!0||G?.structuredContent?.success===!0)&&(L.state="done")),E?.steps.
includes(L)&&E.finished.add(L);E&&(T||E.finished.size===E.steps.length)&&c.delete(N)}w&&(u=w),o&&(h=w)}if(t)for(let[x,{steps:S,finished:v}]of c)for(let A of S.filter(k=>!v.has(k)))Object.assign(A,{state:"\
running",callId:x,turn:null});else b();return i}s(Nr,"historyItems");async function Rc(e,t){let n=await ve(kh,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(Rc,"requestBuildSnapshots");function Bc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(Bc,"snapshotFor");var jE=400;async function hx(e){let t=(await pt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(hx,"thoughtsShown");async function qE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===ss&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await Rc(t,e).catch(()=>!1);return new Set(
r.filter(i=>Bc(i,o)))}s(qE,"confirmedBuilds");function gx(e,t,n,r){return[r.some(o=>o.held)?hx(n).then(o=>({shown:o,confirmed:new Set})):null,qE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(gx,"historyAnswers");function bx(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Ee.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,jE);Promise.all(t).then(r)})}s(bx,"answersSo\
on");function xx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:nf(r,t)}s(
xx,"answered");async function yx(e,t){if(!Ee.get()[e]?.items.some(r=>r.held))return;let n=await hx(t);n!==null&&_e(e,r=>({...r,items:nf(r.items,n)}))}s(yx,"settleThoughts");var li=s(e=>e.items[e.items.length-1],"lastItem");function Mc(e){let t=li(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(Mc,"closeThought");function xt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:Mc(e)}s(xt,"sealText");function WE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...Mc(
e),reply:{text:t,at:n}}}s(WE,"holdWords");function HE(e,t,n){let r=li(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=xt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(HE,"appendThought");function rf(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(rf,"updateTool");function ls(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(ls,"touched");function $E(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===go&&r.state==="running"))return!0}return!1}s($E,"waitsOnHelpers");function Na(e,t){
return e.activity===t?e:{...e,activity:t}}s(Na,"withActivity");function ci(e,t,n=Date.now()){let r=xt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(ci,"endTurn");function Pc(e){let t=Array.isArray(e)?e:[];return{lost:t.filter(r=>r?.status==="unknown"&&typeof r.admission_id=="string").map(r=>({id:r.
admission_id})),admissions:t.map(r=>r?.input_id).filter(Boolean)}}s(Pc,"pendingState");function of(e,t,n){if(!Array.isArray(t))return e;let{lost:r,admissions:o}=Pc(t);if(!r.length&&!e.lost?.length&&!o.
length&&!e.admissions?.length)return e;let i={...e,lost:r,admissions:o};return i.lost.length&&i.busy&&n===!1?{...xt(i),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:i}s(of,"withPending");function vx(e,t){
return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>hc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}s(vx,"queuedT\
urns");var sf=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function wx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,
seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||
!e.busy&&li(e)?.kind==="end"&&!e.reply))return e;if(mc.includes(t.type)){let i=qb(e.helpers,t,o);return i===e.helpers?e:$E(e)?ls({...e,helpers:i},o):{...e,helpers:i}}switch(t.type){case"message.start":{
let i=!e.busy||li(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===$p){let d=gc(n);e={...xt(e),items:[...xt(e).items,{kind:"user",text:d.title,at:o,notice:d}],queued:l?.helperNotice?c:e.
queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...xt(e),items:[...xt(e).items,d],queued:c}}return{...xt(e),busy:!0,starts:(e.starts??0)+1,turn:n.turn_id??null,turnText:0,
segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return xt(e);let i=String(n.text);if(typeof n.offset=="numbe\
r"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?
ls(Na({...WE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?ls(
Na(i?HE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?ls({...e,items:fx(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(
i)&&e.busy?ls(Na(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?Na(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?xt(e):{...xt(e),items:[...xt(e).items,{kind:"assi\
stant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?ls(Na(xt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&rf(e,n.tool_id,u=>u)!==e)return e;
let i=xt(e),l=Fn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:as(u.args),report:ai(u.name,u.args),preview:n.preview??n.context??null,
state:"running",startedAt:o})),c=li(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:o}}case"\
tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return ls(rf(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Fn(n.tool_id||`t${o}`,String(
n.name??""),n.args),l=Ec(n)?Symbol():null,c=s(p=>({...p,args:p.args??as(n.args),report:p.report??ai(p.name,i[0]?.args),state:l?"failed":"done",failureId:l,summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:p.startedAt?(o-p.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Cc(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),d=rf(e,n.tool_id,c);return{...d!==e?d:{...xt(e),items:[...xt(e).items,{kind:"tools",tools:i.map(p=>c({id:p.id,name:p.name,args:as(p.args),report:ai(p.name,p.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&li(e)?.kind==="end"&&!e.reply)return e;let i=xt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),ci(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...xt(e),waiting:!0,lastEventAt:o,items:[...xt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":return of(Er(e,n),n.
pending,n.running);case"error":{let i={...xt(e),items:[...xt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?ci(i,"error",o):{...i,busy:!1,waiting:!1}}default:return e}}
s(wx,"reduceChat");var Kr=null;function kx(){Kr??=new Map}s(kx,"startPromptChecks");function Ax(){for(let e of Kr.values())clearTimeout(e);Kr=null}s(Ax,"stopPromptChecks");function YE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(YE,"toolRunning");function VE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?xt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(VE,"mergeOpenRequests");async function QE(e,t){
if(Kr!==t)return;t.delete(e);let n=Ee.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await pt("session.resume",{session_id:e,omit_messages:!0});if(Kr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));_e(e,i=>{if(!i.busy||i.openId!==n.openId||i.starts!==n.starts||i.turnStartedAt!==n.turnStartedAt)
return i;let l=r?.pending??r?.info?.pending_submissions,c=of(i,l,r?.running),d=VE(c.unreachable?{...c,unreachable:0}:c,o);return r?.running===!1&&!o.length&&d.busy?ci(d,"complete"):d}),Kr===t&&!Ee.get()[e]?.
busy&&Ee.get()[e]?.heldPick&&Cr(e)}catch{if(Kr!==t)return;_e(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Kr===t&&Ee.get()[e]?.busy&&di(e,YE(Ee.get()[e])?2500:4e3)}}s(QE,"checkOpenRequests");function di(e,t=1200){
let n=Kr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{QE(e,n)},t))}s(di,"schedulePromptCheck");var Ka={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function Tc(e,t){let n=Ee.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=pe(),o=Bt(),i=s(()=>pe()===r&&Bt()===o,"sameRoute"),l=!1,c=Symbol(),d=s(()=>Ee.get()[e]?.openId===c,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),_e(e,p=>({...p,game:t,openId:c,opening:!0,failure:null}));try{if(await Qp(),!u()||(await qp(),
!u()))return;l=!0;let p=await pt("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let m=p?.session_id;m&&vn.set(m,e);let h=typeof p?.running=="boolean"?p.running:!!Ee.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,b=Date.now(),y=Nr(p?.messages,h,p?.display_messages),x=!h&&!n?.items?.length;if(_e(e,v=>({...Er(v,p?.info),runtime:m,opening:x,unsettled:x,items:v.failedTurn?
[...y,...v.failedTurn]:y,reply:null,queued:vx(g,b),...Pc(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?v.activity??"thinking":null,turnStartedAt:h?v.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;m&&h&&di(e),dx(e);let S=gx(e,t,m,y);for(let v of S)v.then(A=>{d()&&_e(e,k=>({...k,items:xx(k.items,A)}))});if(x){if(await bx(e,S),!d())return;_e(e,v=>({...v,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:m}=Re(p),h=l&&i()&&(p?.code===4007||/^session not found$/i.test(m.trim()));_e(e,g=>({...g,opening:!1,unsettled:!1,failure:m,missing:h}))}}s(Tc,"ope\
nBuildChat");async function Ra(e){if(!Ee.get()[e]?.opening){for(let[t,n]of vn)n===e&&vn.delete(t);_e(e,t=>({...Ac(t),outbox:t.outbox,delivering:t.delivering})),await Tc(e)}}s(Ra,"reopenBuildChat");async function af(e,t,n){
await Qp();let r=await zb(n);if(St())throw new Error(yn);let o=ix(t,r),i=await pt("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||
!c)throw new Error("Hermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.
model!==o.model||d?.provider!==o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return vn.set(c,l),_e(l,u=>({...Er(
u,d),runtime:c,title:e,items:[]})),l}s(af,"createBuildChat");async function Rr(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,queuedReply:c=null,onAccepted:d}={}){if(St())return F.notify(
{kind:"warning",message:yn}),!1;if(!Ee.get()[e]?.runtime&&(await Tc(e),St()))return F.notify({kind:"warning",message:yn}),!1;let u=Ee.get()[e],p=u?.runtime&&!u.busy&&u.heldPick?await lx(e):{ok:!0},m=Ee.
get()[e];if(i&&(m?.assetChange!==i||!vc(m)))return!1;let h=Date.now(),g=!!m?.runtime,b=!!m?.lost?.length,y=!!m?.busy||b,x={kind:"user",text:n,at:h,submission:c?.submission??kc(),followup:!!m?.busy,...i?
{assetChange:i}:{},...m?.info?.model?{model:m.info.model,effort:m.info.effort??""}:{},...r.length?{attachments:r}:{}};_e(e,v=>({...v,busy:g&&!b,activity:g&&!b?"thinking":v.activity,turnStartedAt:g&&!b?
v.busy&&v.turnStartedAt?v.turnStartedAt:h:v.turnStartedAt,lastEventAt:h,failedTurn:null,items:[...Mc(v).items,x]})),d?.();function S(v){if(c)return ex(e,c,m,v);let A={kind:"error",text:v};l||(A.resend=
{text:t,shown:n,attachments:r}),_e(e,k=>{let w=ci({...k,items:[...k.items,A]},"error");return{...w,failedTurn:[{...x,followup:!1},A,w.items.at(-1)]}})}if(s(S,"failed"),!m?.runtime)return S("This conve\
rsation could not be opened, so the message was not sent."),!o;if(!p.ok)return S("The model change did not go through, so the message was not sent."),!o;di(e);try{let v=fc(t,r),A=await pt("prompt.subm\
it",{session_id:m.runtime,submission_id:x.submission,text:v});y&&(A?.status==="queued"||A?.status==="streaming")&&_e(e,k=>{let w=k.items.findIndex(P=>P.submission===x.submission);if(w===-1)return k;let N={
...k.items[w],followup:!1},K=k.items.filter(P=>P.submission!==x.submission);if(A.status==="queued")return{...k,items:K,queued:[...k.queued??[],N]};let E=K.findIndex((P,G)=>G>=w&&P.kind==="end"),C=E===
-1?w:E+1;return{...k,items:[...K.slice(0,C),N,...K.slice(C)]}})}catch(v){let{message:A}=Re(v);return S(A),/not.?found|4007|unknown session/i.test(A)&&Ra(e),!o}return!0}s(Rr,"sendBuildChat");async function lf(e){
let t=Ee.get()[e];t?.runtime&&await pt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(lf,"stopBuildChat");async function Sx(e){let t=Ee.get()[e];if(!(!t?.runtime||t.resuming)){if(St()){F.
notify({kind:"warning",message:yn});return}_e(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await pt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[],{lost:i,admissions:l}=Pc(o);_e(e,u=>({...u,admissions:l}));for(let u of i){if(St()){_e(e,p=>({...p,resuming:!1})),F.notify({kind:"warning",message:yn});return}await pt(
"prompt.resolve_unknown",{session_id:r,admission_id:u.id})}let c=Array.isArray(o)&&o.some(u=>u?.status==="queued"),d=si(Ee.get()[e]);_e(e,u=>({...u,lost:[],resuming:!1})),!c&&!d.length&&await Rr(e,"Yo\
ur last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){_e(e,r=>({...r,resuming:!1,lostFailure:Re(n).message}))}}}s(Sx,"resumeBuildChat");async function cf(e,t,n){
let r=Ee.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await pt("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!Re(l).notLoaded)throw l;if((await pt("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=pt("approval.respond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=pt("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[Ka[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));_e(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",message:`Could not answer Hermes: ${Re(l).message}`})}}s(cf,"answerBuildPrompt");function tr(e){let t=ut();t&&typeof F.openSession=="functio\
n"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>F.notify({kind:"error",message:`Could not open the chat: ${Re(n).message}`}))}s(tr,"openInFullChat");var df=s(e=>vc(e)&&!e.assetChange,"canSendAssetChange");async function Ex(e,t,n,r){if(!df(Ee.get()[e]))return!1;let o={path:r[0].path,text:n};_e(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Ee.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Yl(o.path),_e(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Ee.
listen(d);try{return c=await Rr(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(Ex,"sendAssetChange");async function Cx(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ve(wh,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Re(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Re(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Cx,"restoreProjectBuild");function Nx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Fs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(Nx,"BuildPill");var JE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Kx({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),b=I(null);kr(l,
b,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){m(null);return}let k=!0;return u(null),Rc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,x=[
...e].reverse().map(k=>({build:k,snapshot:Bc(k,d),key:k.key})),S=x.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(x.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),N=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,K=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,C=new Date(E);(K||N&&!v.has(w))&&Number.isFinite(E)&&Number.isFinite(C.getTime())&&A.push({key:`snapshot:${w}`,snapshot:{id:w},at:E,savedAt:JE.format(C),backup:K})}return x.push(...A.sort((k,w)=>w.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(W,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(D,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:k,snapshot:w,key:N,savedAt:K,backup:E})=>{let C=k===
y,P=k===S,G=!k||k.state!=="failed"&&!(P&&C&&n.state!=="changed"),M=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,B=k?.title??(E?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${B.toLowerCase()} from ${K}`,U=k?[k.endAt?Ls(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":P?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${K} · ${w.id}`:K;return f("div",{className:C?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":C?"":" old"}`,children:`#${k.n}`}):a(D,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:U})]}),p?.key===N?f("span",{className:"\
cs-b-brow-acts",children:[a(W,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!M||!G,onClick:s(async()=>{g(!0);try{await i(w,T,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(W,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(W,{onClick:s(()=>{c(!1),o(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,G?a(zt,{label:t?`Wait until ${Pe} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(W,{disabled:t||h||!w,onClick:s(()=>m({key:N,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Kx,"BuildsMenu");function Mt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Mt,"watchSize");function Rx({game:e}){let[t,n]=br(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}s(Rx,"SwitcherThumb");function Bx(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Pe} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(zs[i.state]??zs.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(Bx,"switcherEntries");var uf=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Pe} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),ZE=s(e=>(zs[e.state]??zs.unbuilt)[1],"libraryWhen");function Mx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,y]=R(""),[x,S]=R(null),v=I(null),A=I(null),k=e.filter(j=>j.key!==n),w=k.filter(j=>j.state?.waiting).length,N=k.filter(j=>j.state?.busy&&!j.
state?.waiting).length,K=k.some(j=>j.state?.unread),E=b.trim().toLowerCase(),C=E?t.filter(j=>j.title.toLowerCase().includes(E)):t,P=s(()=>{m(!1),g("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let j=s(
()=>[...v.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ie=s(V=>{v.current&&!v.current.contains(V.target)?P():x&&!V.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),x?S(null):h==="library"?(g("menu"),y("")):(P(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let ee=j(),te=ee.indexOf(document.activeElement);V.preventDefault(),ee[(te+(V.key==="ArrowDown"?1:-1)+ee.length)%ee.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ie),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ie),window.removeEventListener("keydown",Y)}},[p,h,!!x]),_(()=>{if(p)if(x)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let j=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(j.find(ie=>ie.
getAttribute("aria-current")==="true")??j[0])?.focus?.()}},[p,h,x?.key]);let G=s(j=>{P(),o(j)},"pick"),M=s((j,ie,Y)=>{if(!j.stored)return;let V=A.current?.getBoundingClientRect?.();S({key:j.key,x:V?ie-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),B=x?e.find(j=>j.key===x.key):null,T=B?f("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:s(()=>{P(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!B.
state?.busy,onClick:s(()=>{P(),B.pending?c(B.pending):l(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${Pe} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,L=e.filter(j=>j.game).map(j=>j.title),O=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>G("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((j,ie)=>f("button",{"aria-current":n===j.key?"true":void 0,className:`cs-b-game${j.
state?.waiting?" wait":""}`,onClick:s(()=>G(j.key),"onClick"),onContextMenu:s(Y=>{j.stored&&(Y.preventDefault(),M(j,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(j.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();M(j,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Rx,{game:j.game}),
f("span",{className:"nm",children:[a("b",{children:j.title}),a("small",{children:j.sub})]}),uf(j.state),ie<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ie+1]}):null]},j.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(j=>y(j.target.value),"onChange"),onKeyDown:s(j=>{j.key==="Enter"&&C[0]&&(j.preventDefault(),G(C[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:C.map(j=>f("button",{className:"cs-b-game",onClick:s(()=>G(j.id),"onClick"),role:"menuitem",type:"button",children:[a(Rx,{game:j}),f("span",{className:"nm",children:[a("b",{children:j.
title}),a("small",{children:ZE(j)})]}),a("span",{className:"go",children:"Start editing"})]},j.id))},"shelf"),C.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),O?a("p",{className:"cs-b-sw-foot",children:O},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?P():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter(j=>j.state?.waiting).map(j=>j.title).join(", "),type:"button",children:`${w} needs you`}):N?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):K?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?H:q,T]}):null]})}s(Mx,"BuildSwitcher");var pf=126,Px=560;function XE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(XE,"shelfOrder");function eC(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(eC,"labelNote");function tC(e,t,n){let r=Math.max(1,Math.floor((e+26)/pf));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(tC,"shelfFit");function Tx({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,l]=R({width:5*pf,height:Px});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*pf),height:p.clientHeight}),
"measure");return m(),Mt(m,p)},[]);let c=XE(e);if(!c.length||i.height<Px)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,tC(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Yo,{game:p.game,label:`${p.title}, ${p.sub}`,note:eC(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[uf(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Tx,"CartShelf");var ff=Dt(new Set),Kn=s(e=>Ze(ff).has(e),"useFlag");function mf({game:e}){let t=gn(e,!0),n=Uo();return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?`url("${n.cart}")`:void 0},children:n?a(Wt,{disabled:!0,image:t,title:e.displayTitle||e.title}):a(
D,{name:"game",size:36})})}s(mf,"ShareCartridge");function nC({github:e}){return f("div",{className:"cs-share-target",children:[f("svg",{viewBox:"0 0 50 36",shapeRendering:"crispEdges",children:[a("pa\
th",{fill:"var(--share-fill)",stroke:"currentColor",strokeWidth:"1.5",d:e?"M6 32V30H3V27H1V17H3V14H6V12H11V8H14V5H17V3H21V1H30V3H34V5H37V8H39V13H44V15H47V18H49V27H47V30H44V32Z":"M2 32V4H20V6H23V9H48V3\
2Z"}),a("path",{fill:"currentColor",opacity:".35",d:"M7 26H43V29H7Z"})]}),a(D,{name:e?"github":"desktop-download",size:36})]})}s(nC,"Destination");function rC({step:e}){return f("div",{className:"cs-s\
hare-route",children:[e==="creating"&&a("svg",{className:"cs-share-gear",viewBox:"0 0 16 16",fill:"currentColor",children:a("path",{fillRule:"evenodd",d:"M6 0H10V2H12V1H14V3H15V5H14V6H16V10H14V11H15V1\
3H14V15H12V14H10V16H6V14H4V15H2V13H1V11H2V10H0V6H2V5H1V3H2V1H4V2H6ZM6 5V6H5V10H6V11H10V5Z"})}),["publishing","saving"].includes(e)&&["accent","yellow","green"].map(t=>f("svg",{className:"cs-share-file",
viewBox:"0 0 14 16",shapeRendering:"crispEdges",children:[a("path",{d:"M1 1H9L13 5V15H1Z",fill:`var(--ui-${t})`}),a("path",{d:"M8 1V6H13V5H9V1ZM3 8H11V9H3ZM3 11H9V12H3Z",fill:"var(--ui-bg-editor)"})]},
t))]})}s(rC,"Route");var oC={checking:["Check files","Checking files…","Files checked"],creating:["Create repository","Creating repository…","Repository created"],publishing:["Publish game","Publi\
shing…","Published"],saving:["Save files","Saving…","Exported"],submitting:["Submit listing","Submitting…"]};function sC({github:e,progress:t,step:n}){let r=["checking"];(n==="creating"||t?.create)&&
r.push("creating"),r.push(e?"publishing":"saving"),(n==="submitting"||t?.submit&&n!=="done")&&r.push("submitting");let o=n==="done"?r.length:Math.max(0,r.indexOf(n));return a("ol",{className:"cs-share\
-stages","aria-live":"polite","aria-atomic":"true",children:r.map((i,l)=>{let c=l<o?"complete":l===o?"current":"next",[d,u,p]=oC[i],m=n==="starting"?"Starting…":n===i?u:"Connecting…";return f("li",
{"data-phase":c,"aria-current":l===o?"step":void 0,children:[a("span",{"aria-hidden":"true",children:l<o?a(D,{name:"check",size:16}):l>o?l+1:null}),l<o?p:l===o?m:d]},i)})})}s(sC,"Stages");function _x({
game:e,github:t,job:n,progress:r,error:o,cancel:i,children:l}){let c=n?.result?"done":n?.step,d=n?.result?.format||r?.format,u=t?"GitHub":d==="zip"?"ZIP":d==="folder"?"Folder":"Export";return f("div",
{className:"cs-share-transfer","data-step":c,children:[f("div",{className:"cs-share-scene",children:[f("div",{className:"cs-share-flight","aria-hidden":"true",children:[a(mf,{game:e}),a(rC,{step:c}),a(
nC,{github:t})]}),f("h3",{children:[e.displayTitle||e.title," ",a("span",{children:"→"})," ",u]})]}),a(sC,{github:t,progress:r,step:c}),c!=="done"&&o&&a("div",{role:"alert",children:o}),["starting",
"checking"].includes(c)&&a("div",{className:"cs-share-actions",children:a(W,{variant:"outline",onClick:()=>{i()},children:"Cancel"})}),l]})}s(_x,"ShareTransfer");var _c=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Ix(e,t,n){try{let r=await ve(_o,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:et(r,"reach Discover")}}}s(Ix,"discover");function iC(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),ue(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(iC,"useGallery");function Dx(e,t,n,r,o,i){let l=Kn("discover_hosting"),[c,d]=R(!1),u=t?.github?.login,
p=t?.published?.commit,m=o&&c&&!!u,h=t?.card||e.card,g=m&&t.hasGallery,{gallery:b,loading:y,retry:x}=iC(e.id,u,g?p:null,n.verify),S=b?.listing||(n.commit&&n.commit!==p?null:n.listing),[v,A]=R(!1),[k,w]=R(
{}),[N,K]=R(null),E=e.rom?.sha256,C=N?.build===E?N?.answer:null,[P,G]=R(0),M=I(null);ue(()=>{u&&(M.current?.account!==u||M.current.commit!==p)&&(w({}),A(!1),M.current={account:u,commit:p})},[u,p]),ue(
()=>{o||(c&&r(),d(!1),w({}),K(null),A(!1))},[o]),_(()=>{if(!m)return;let j=!0;return Ix("discoverCheck",e.id).then(ie=>{j&&K({build:E,answer:ie})}),()=>{j=!1}},[m,P,e.id,E]);function B(j){r(),w(ie=>({
...ie,...j}))}s(B,"edit"),ue(()=>{o&&!l&&(k.mirror||i?.mirror)&&B({mirror:!1})},[o,l,k.mirror,i?.mirror]);function T(j){d(j),K(null),B({rights:!1,mirror:!1})}s(T,"toggle");function U(){r(),K(null),G(j=>j+
1)}s(U,"recheck");let L=[...new Set([...b?.screenshots||[],...C?.screenshots||[]])],O=p?b?.screenshots||[]:L.slice(0,1),q={title:k.title??(S?.title||h?.title||e.displayTitle||e.title||C?.title||""),description:k.
description??(S?.description||h?.description||C?.description||h?.tagline||""),genre:k.genre??(S?.genre||h?.genres?.find(j=>_c.includes(j))||"Other"),screenshots:k.screenshots??O,rights:k.rights||!1,...l&&
k.mirror===!0?{mirror:!0}:{}},H=!y&&!v&&C?.ok&&!C.checks.some(j=>j.status==="failed")&&q.title.trim()&&q.title.length<=64&&q.description.trim()&&q.description.length<=500&&_c.includes(q.genre)&&q.screenshots.
length&&q.screenshots.length<=3&&q.rights;return{enabled:m,hosting:l,toggle:T,reading:v,setReading:A,edit:B,captured:L,local:C,recheck:U,listing:q,ready:H,loading:y,galleryError:!k.screenshots&&b?.error,
retry:x}}s(Dx,"useListing");function Ic(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=I(0),d=I(null),u=I(null);ue(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=De(async(b,y)=>{let x=u.current,S=++x.started,v=x.renamed,A=await Ix(b,e,y);return x!==u.current||(A.code==="REPO_RENAMED"&&S>x.
verified&&(x.renamed=S,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(x.verified=Math.max(x.verified,S)),S<x.renamed||!A.ok&&x.renamed!==v)?null:A},[e]);function m(){
if(d.current)return d.current;let b=h("discoverStatus",{},!0).finally(()=>{d.current===b&&(d.current=null)});return d.current=b,b}s(m,"checkStatus");async function h(b,y,x=!1){let S=++c.current;x||i(A=>b===
"discoverSubmit"?{busy:b,listing:y.commit===n?A.listing:null}:{...A,busy:b,error:null,backoff:0});let v=await p(b,{account:t,...y});if(S===c.current){if(!v||v.code==="REPO_RENAMED"){x||i(A=>({...A,busy:null}));
return}if(x&&(v.error||v.status===o.status&&v.number===o.number)){i(A=>({...v.error?A:{...v,listing:v.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>v.error?{...A,busy:null,error:v.
error,failed:b}:{...v,listing:v.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,
checkStatus:m,verify:p,submit:s(b=>h("discoverSubmit",{rights:!0,...b?{commit:b}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(Ic,"useSubmission");var aC={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function hf({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(hf,"Rights");function Dc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:m,error:h,busy:g,number:b,feedback:y,url:x,listing:S,failed:v}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(m),k=!!b&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),w=k&&c===b;Fl(A&&!g&&!w&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let K=v===
"discoverSubmit",E=!r&&m==="changesRequested",C=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),P=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",G={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function M(B){p(!1),d(B)}return s(M,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!S)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",G[g]||aC[m]||(K?"Submission failed":"Status unavailabl\
e")]}),x&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(x)?f(Ht,{ctx:e,href:x,children:["#",b]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{M(null),t.refresh()},children:[
a(D,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&w?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",b,"?"]}),a("button",{type:"button",onClick:()=>M(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{M(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&C&&c==="submit"?f(We,{children:[f("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(hf,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>M(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{M(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(E||K||C||k)?f("div",{className:"c\
s-share-bar",children:[E?a("button",{type:"button",onClick:l,children:"Edit listing"}):K?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):C?f("button",{type:"button",onClick:()=>M(
"submit"),children:[P," v",n]}):null,k?a("button",{type:"button",onClick:()=>M(b),children:"Withdraw"}):null]}):null]})}s(Dc,"DiscoverStatus");function lC({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Ic(t,n.account,n.commit,n.submission);return Kn("discover")?a(Dc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(lC,"SubmissionResult");function Ox({ctx:e,result:t,close:n,game:r,onEdit:o,transfer:i}){let l=t.settled||t;return f("div",{className:"cs-share-result",children:[!i&&a("h3",{children:l.result===
"dropped"?"Upload interrupted":l.url?"Published":"Exported"}),f("code",{children:[l.path||l.repo," · v",l.version]}),t.submission?a(lC,{ctx:e,game:r,result:t,record:l,onEdit:o}):null,f("div",{className:"\
cs-share-actions",children:[l.url?a(Ht,{ctx:e,href:l.url,children:"Open on GitHub"}):a(W,{variant:"outline",onClick:()=>{bn(e,l.path,"Export path copied.")},children:"Show in folder"}),l.url?a(W,{variant:"\
outline",onClick:()=>{e.os.writeClipboard(l.url)},children:"Copy link"}):null,a(W,{onClick:n,children:"Done"})]})]})}s(Ox,"ShareResult");var bf="gameJobs",Ba=xe(null),Gc=new Set,bo=xe({}),Oc=new Map,gf=0,cs=xe(0),cC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},vo=s(e=>cC[e?.kind]??"Working…","jobLabel"),ot=s(e=>e?.state==="running","running");function Gx(e){for(let[n,r]of Object.entries(e.storage.get(bf,{})??{})){let o=bo.get()[n];if(o&&!ot(o))continue;
let i=Lx(r?.method,r?.params??{});i&&Yu(i,n)&&Fx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Lc(e,n.
payload)}),t("plugin.hermretro.updates",()=>cs.set(cs.get()+1)))}s(Gx,"watchJobs");function Lc(e,t){let n=bo.get()[t.id];n&&!ot(n)||(bo.set({...bo.get(),[t.id]:t}),!ot(t)&&n?.state!==t.state&&(cs.set(
cs.get()+1),yf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),dC(t),uC(e,t)))}s(Lc,"record");function dC(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";lr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&lr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(dC,"removed");function uC(e,t){xo(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&yo(e,t.id))}s(uC,"settle");function xo(e){return Ba.get()===null&&Ba.set(e.storage.get(bf,{})??{}),Ba.get()}s(xo,"started");function xf(e,t){e.storage.set(bf,t),Ba.set(
t)}s(xf,"keep");function yo(e,t){let{[t]:n,...r}=xo(e);yf(t,!1),xf(e,r)}s(yo,"forget");function Rn(e){return xo(e),oe(Ba)}s(Rn,"useStarted");function Lx(e,t){if(e===Gi)return t.updateId;if(e===Rs)return t.
id;if(e===Ut)return t.holder}s(Lx,"swapTarget");function Fx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(gf||r||Gc.has(n))){r=!0;try{let i=await ve(uu,{ids:[n]});if(!Oc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Lc(e,l):zx(e,n)}catch{}finally{r=!1}}},2e3);Oc.set(n,{id:t,stop:o})}s(Fx,"followSwap");function yf(e,t){let n=Oc.get(e);n&&(Oc.delete(e),n.stop(),sa(n.id,
e,t))}s(yf,"endSwap");function zx(e,t){yf(t,!0),yo(e,t)}s(zx,"lostSwap");async function Xt(e,t,n,r){let o=ar(),i=Lx(t,n);if(i){let c=pe(),d=await Vu(i,o);if(d)return{error:d};if(c!==pe())return sa(i,o,
!1),{error:"The connection changed. Try again."};Fx(e,i,o)}xf(e,{...xo(e),[o]:{method:t,params:n,...r&&{progress:r}}}),Gc.add(o);let l;try{l=await ve(t,{...n,requestId:o})}catch(c){return c instanceof
$n||Re(c).notLoaded?(yo(e,o),{error:et(c,"install games")}):{requestId:o}}finally{pC(e,o)}return l?.ok===!0&&l.job?(Lc(e,l.job),{job:l.job}):(yo(e,o),{error:l?.error||"The change could not start."})}s(
Xt,"startJob");function pC(e,t){Gc.delete(t);let n=xo(e)[t];n&&xf(e,{...xo(e),[t]:{...n,sentAt:Date.now()}})}s(pC,"sent");function fC(e,t,n){return!Gc.has(t)&&(xo(e)[t]?.sentAt??0)<n}s(fC,"couldSee");
function Br(e,t,n){let r=je(),o=oe(bo),i=oe(cs),l=Rn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(ot)||(n??[]).some(p=>ot(p.job));_(()=>(gf++,()=>{gf--}),[]);let u=ke({queryKey:[$,"ga\
meJobs",t],queryFn:s(async()=>{let p=Date.now();return{...await ve(uu,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.
data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.jobs.map(b=>b.id)),m=u.data.askedAt??0,h=s(b=>!p.has(b)&&fC(e,b,m),"gone");for(let b of u.data.jobs)Lc(e,b);for(let b of Object.keys(
xo(e)))h(b)&&zx(e,b);let g=Object.values(bo.get()).filter(b=>ot(b)&&h(b.id));g.length&&(bo.set(Object.fromEntries(Object.entries(bo.get()).filter(([b])=>!g.some(y=>y.id===b)))),cs.set(cs.get()+1))},[u.
data]),_(()=>{i&&(r.invalidateQueries({queryKey:[$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Br,"useJobs");function wo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.
values(e).find(r=>r.game===t.id&&ot(r))??n}s(wo,"jobFor");var Fc=s(e=>"data:image/png;base64,"+e,"png");async function mC(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Fc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(mC,"readScr\
eenshot");function hC({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(mC));if(!t.current)return;let b=[...i,...g];if(new Set(
b).size!==b.length)throw new Error("Choose different screenshots.");l({screenshots:b})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(D,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:Fc(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(hC,"Screenshots");function gC({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(D,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(D,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(gC,"Checks");function Ux({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=I(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:_c.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(hC,{editor:e}),a(gC,{local:i,recheck:l}),a(hf,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&f("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(Ux,"DiscoverListing");function jx({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),f("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Fc(n)}),f("div",{children:[a("h3",{children:e.
title}),f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Fc(i)},l))})]})}s(jx,"DiscoverPreview");function Ma({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(We,{children:[a("cod\
e",{children:o}),a(dl,{label:"Copy sign-in command",text:o}),a(W,{onClick:r,children:"Check GitHub sign-in"})]}):f(We,{children:[a(W,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ht,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(We,{children:[t.installer?a(W,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ht,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Ma,"GithubSetup");function zc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=I(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(We,{children:[a(D,{name:"\
link-external",size:r?14:13}),"Share"]});return f(We,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(W,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(yt,{open:o,onOpenChange:i,children:a(yC,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(zc,"ShareButton");function qx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(qx,"size");function vf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(D,{name:l,size:14}):null,i]},o))})}s(vf,"Choices");function Mr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Mr,"Row");function bC({game:e,report:t,github:n}){let r=t?.manifest,o=e.displayTitle||e.title,i=[t?.version&&"v"+t.version,r&&r.length+(r.length===1?" file":" files"),r&&
qx(r.reduce((l,c)=>l+c.size,0))];return f("div",{className:"cs-share-game",children:[a(mf,{game:e}),f("div",{className:"cs-share-title",children:[a("h3",{children:o}),a("code",{children:i.filter(Boolean).
join(" · ")})]}),n?f("strong",{children:[a(D,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),"No GitHub access"]})]})}s(bC,"G\
ameSummary");function wf(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}s(wf,"setupProblem");function xC({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),l=r==="files"&&t?new Set(
t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-\
share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"\
button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?
e?.map(d=>a(Mr,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",qx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},
u)):null]})}s(xC,"ReviewDetails");function yC({ctx:e,game:t,close:n,opener:r}){let o=Br(e,"share",[t]),i=Rn(e),[l,c]=R(()=>Object.keys(i||{}).find(X=>i[X].params.id===t.id&&[_o,Wn].includes(i[X].method))),
d=o[l],[u,p]=R(()=>i?.[l]?.progress),[m,h]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===Wn?"publish":"export")),g=m==="publish",[b,y]=R(()=>["ready","unchecked"].includes(t.state)),[x,S]=R(()=>({mode:t.
source===!1?"game":"source",format:b?"zip":"folder"})),[v,A]=R(null),[k,w]=R(!1),[N,K]=R(null),[E,C]=R(!1),[P,G]=R(""),[M,B]=R(null),T=M!==null,[U,L]=R(0),[O,q]=R(null),H=I(0),j=s(()=>L(X=>X+1),"refre\
sh"),ie=!!(l&&(!d||ot(d))),Y=i?.[l]?.method===Wn||["installCli","installGit"].includes(d?.kind),V=d?.result&&!Y?d.result:v?.settled?v:null,ee=g&&v?.github?.signedIn?v.github.login:null,te=Kn("discover"),
ne=Ic(t.id,te&&!V?ee:null,v?.published?.commit),me=Dx(t,v,ne,J,te,O),ce=ee&&me.enabled?me.listing:null;_(()=>{d?.state==="failed"?(q(null),G(d.error?.error||"Try again."),c(null),w(!1),A(X=>O&&X?{...X,
review:null}:null)):Y&&d?.state==="succeeded"?(c(null),j()):l&&!d&&!i?.[l]&&(q(null),c(null),w(!1),A(null),G("Connection lost. Check the destination before retrying."))},[l,d,i,Y]);async function z(X){
let Ue=++H.current;B("review"),G("");try{if(g&&!X){let fe=await ve(Wn,{action:"status"});if(Ue!==H.current)return;if(!fe?.ok)throw new Error(fe?.error||"Could not check GitHub setup.");if(K(fe),!fe.git||
!fe.gh){A(null);return}}let st=X&&ce?{...ce,title:ce.title.trim(),description:ce.description.trim()}:null,Xe=await ve(_o,{...x,id:t.id,kind:m,action:"review",...st?{account:ee,discover:st}:{}},st?12e4:
void 0);if(Ue!==H.current)return;if(!Xe||Xe.error){G(Xe?.error||"Could not review the game."),A(fe=>fe&&{...fe,review:null});return}let Rt=Xe.warnings?.some(fe=>fe.code==="ROM_OMITTED"),un=Xe.blocking?.
some(fe=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(fe.code));if(Xe.rom?y(!0):(Rt||un)&&y(!1),!g&&!U&&!X&&x.mode==="source"){let fe=Xe.blocking?.some(Je=>Je.code==="NO_SOURCE");if(fe||x.
format==="zip"&&Rt){S(fe?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),j();return}}g&&Xe.blocking?.some(wf)?C(!0):g&&Xe.github?.signedIn&&C(!1),A(Xe),q(X&&Xe.review?st:null),w(!!(X&&Xe.review&&
(!me.enabled||st)))}catch(st){Ue===H.current&&G(et(st,"review the game"))}finally{Ue===H.current&&B(null)}}s(z,"review"),_(()=>(l||z(!1),()=>{H.current+=1}),[m,U]);function J(){H.current+=1,q(null),B(
X=>X==="review"?null:X),G(""),w(!1),A(X=>X&&{...X,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}s(J,"invalidate");function se(X,Ue){X==="account"?(me.toggle(!1),A(null)):J(),S(st=>({...st,
[X]:Ue,...X==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(X)&&j()}s(se,"change");function Ne(){C(!1),A(X=>X&&{...X,blocking:X.blocking?.filter(Ue=>!wf(Ue))}),
j()}s(Ne,"signedIn");function Be(X){X!==m&&(me.enabled&&me.toggle(!1),q(null),A(null),K(null),C(!1),w(!1),h(X))}s(Be,"tab");async function He(X){if(O&&!te)return;B(X),G("");let Ue=X!=="confirm",st=Ue?
null:g?{create:v.repo?.state==="missing",submit:!!O}:{format:v.format};p(st);let Xe=await Xt(e,Ue?Wn:_o,Ue?{action:X,id:t.id}:{action:X,id:t.id,kind:m,review:v.review,...O?{submit:!0}:{}},st);B(null),
Xe.error?(q(null),G(Xe.error),w(!1),A(Rt=>O&&Rt?{...Rt,review:null}:null)):c(Xe.job?.id||Xe.requestId)}s(He,"begin");function ge(){me.toggle(!0),c(null),A(null),S({account:V.account,mode:V.mode||x.mode,
format:x.format,destination:x.destination,name:x.name}),j()}s(ge,"editPublished");async function de(){try{let X=await ve(_o,{action:"cancel",id:t.id,requestId:l});X?.ok||G(X?.error)}catch(X){G(et(X,"c\
ancel sharing"))}}s(de,"cancel");async function re(){let X=await e.os.pickOpenPath({directories:!0,title:"Export destination"});X&&se("destination",X)}s(re,"browse");function le(X,Ue,st,Xe){let Rt=(k&&
Ue!=="bump"?st:x[Ue])??st??"",un=Ue==="changes"&&nt;return a(Mr,{name:un?X+" *":X,children:Ue==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":X,
value:Rt,onChange:fe=>se(Ue,fe.target.value)}),f("button",{type:"button",onClick:()=>{re()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):k?a("strong",{children:Rt}):Xe?a("select",{"aria-label":X,
value:Rt,onChange:fe=>se(Ue,fe.target.value),children:Xe.map(fe=>a("option",{value:fe,children:fe},fe))}):a("input",{"aria-label":X,value:Rt,required:un,maxLength:Ue==="changes"?300:void 0,onChange:fe=>se(
Ue,fe.target.value)})})}s(le,"field");let we=v?.manifest,Le=b?"Game + Source":"Source only",Ve=[...new Set([v?.github?.login,...N?.accounts||[]].filter(Boolean))],Oe=v?.blocking||[],Ke=g&&N&&(!N.gh||!N.
git||E),ae=Ke?Oe.filter(X=>!wf(X)):Oe,ye=v?.warnings?.find(X=>X.code==="PUBLIC_HISTORY"),Fe=(v?.warnings||[]).filter(X=>X.code!=="PUBLIC_HISTORY"),Me=v?.repo?.state==="missing"?"Create & publish":v?.published?
"Publish update":"Publish",qe=x.format==="zip"?"Export ZIP":"Export folder",bt=v?.review&&(!g||k)&&(!O||te),be=g&&ee&&!k,nt=!!be&&(!ce||!!v.published),Ce=T||nt&&!x.changes?.trim()||be&&ce&&!me.ready||
g&&te&&["discoverSubmit","discoverWithdraw"].includes(ne.busy),_t=ie||M==="confirm",It=!Y&&(_t||V&&!V.settled),wt=V&&a(Ox,{transfer:It,onEdit:ge,ctx:e,result:V,close:n,game:t.id});function Qe(X){r.current?.
isConnected&&(X.preventDefault(),r.current.focus({preventScroll:!0}))}return s(Qe,"restoreFocus"),f(vt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-mo\
dal cs-share-overlay",onCloseAutoFocus:Qe,children:[f(mt,{className:"cs-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!V&&!_t?f(We,{children:[a(vf,{label:"Destinat\
ion",value:m,change:Be,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:g?"Publish your files to a public repository using GitHub CLI.":"Save your ga\
me as a folder or ZIP file without uploading it."})]}):null]}),It?a(_x,{game:t,github:g,job:d,progress:u,cancel:de,error:P,children:wt}):V?wt:_t?a("div",{className:"cs-share-result",role:"status",children:d?
d.step==="starting"?"Starting…":"Installing…":"Connecting…"}):f(We,{children:[f("div",{className:"cs-share-body",children:[a(bC,{game:t,report:v,github:g}),a(Mr,{name:"Contents",children:k?a("st\
rong",{children:x.mode==="source"?Le:"Game only"}):a(vf,{label:"Contents",value:x.mode,change:X=>se("mode",X),choices:[["source",Le],["game","Game only"]]})}),we?a(Mr,{name:"ROM",children:a("code",{children:v.
rom||"Not included"})}):null,g?Ke?f(We,{children:[N.git&&N.gh&&Ve.length?a(Mr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:X=>se("account",X.target.value),children:[a(
"option",{value:"",disabled:!0,children:"Choose account"}),Ve.map(X=>a("option",{value:X,children:X},X))]})}):null,a(Ma,{ctx:e,setup:N,install:He,refresh:Ne})]}):v?.github?.signedIn?f(We,{children:[Ve.
length>1&&!k?le("Account","account",v.github.login,Ve):f(Mr,{name:"Account",children:["@",v.github.login]}),v.published||k?a(Mr,{name:"Repository",children:a("code",{children:v.repo.name})}):le("Repos\
itory","repo",v.repo.name),le("License","license",v.licence,v.licenses),le("Copyright","copyright",v.copyright),v.published?le("Version bump","bump","patch",["patch","minor","major"]):null,le("Changel\
og","changes",v.changes||x.changes),te&&!k&&v.published?a(Dc,{ctx:e,submission:ne,version:v.published.version,commit:v.published.commit,editing:me.enabled,onEdit:()=>me.toggle(!0)},ee):null,te&&(k?O&&
a(jx,{listing:O,report:v}):a(Ux,{editor:me})),v.published?f("details",{children:[a("summary",{children:"Publish history"}),[v.published,...v.published.history||[]].map(X=>a(Mr,{name:"v"+X.version,children:f(
"code",{children:[X.commit.slice(0,8)," · ",X.source?"Source":"Game only"]})},X.commit))]}):null]}):null:f(We,{children:[a(Mr,{name:"Format",children:a(vf,{label:"Format",value:x.format,change:X=>se(
"format",X),choices:[["folder","Folder"],["zip","ZIP"]]})}),le("Destination","destination",v?.destination),le("Name","name",v?.name)]}),P?a("div",{role:"alert",children:P}):null,ae.map((X,Ue)=>a("div",
{role:"alert",children:X.message},Ue)),ye?a("div",{className:"cs-share-warn",children:ye.message}):null,v?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this vers\
ion (",v.removed.length,")"]}),v.removed.map(X=>a("div",{children:X},X))]}):null,we||Fe.length?a(xC,{files:we,changed:g&&v.changed,warnings:Fe}):null]},m+k),f("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:k?()=>w(!1):n,children:k?"Back":"Cancel"}),Ke?a("button",{type:"button",disabled:T,onClick:j,children:"Check again"}):f("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!Ce,onClick:()=>bt?void He("confirm"):void z(!0),children:[a(D,{name:g?"cloud-upload":"desktop-download",size:15}),T?"Checking…":bt?O?"Publish & submit":g?Me:qe:ce?"Preview listing":
g?"Review upload":"Review export"]})]})]})]})}s(yC,"SharePanel");var Wx=`.cs-share-inner:has(.cs-share-transfer){--share-glow: color-mix(in srgb, var(--ui-accent) 70%, var(--ui-text-primary));--share-complete: color-mix(in srgb, var(--ui-green) 70%, var(--ui-text-p\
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
.cs-share-flight::after{color:var(--share-glow);content:"+";position:absolute;font:bold 15px/1 ${Q};left:-10%;top:55%;text-shadow:106px -62px,182px 36px}.cs-share-flight::after{left:auto;right:-9%;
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
position:relative;z-index:1;width:21px;height:21px;margin:0 auto 8px;font:bold 12px/1 ${Q};border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);box-shadow:0 0 0 7px var(--ui-b\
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
.cs-share-stages li{padding-inline:3px}}`;var Hx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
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
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var $x=Hx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Yx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
text-overflow:ellipsis;white-space:nowrap}`;var Vx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Q};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Ta=new Map,vC=kn();function Pa(e){clearTimeout(Ta.get(e)?.timer),Ta.delete(e)}s(Pa,"forget");function Qx(e){let t=vC(e,()=>Ta.forEach((r,o)=>Pa(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Ta)
fn(o.owner,null,o.revision)?pe().key===o.owner.key&&(Pa(r),nr("cancel",{session:r},o)):Pa(r)},"resume");t.add(An.listen(n)),t.add(dt.listen(n))}s(Qx,"watchDeviceCleanup");async function nr(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ve(Ks,o,r);if(!fn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!tt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,Ks,o,r);
if(e==="cancel"&&pe().key!==n.owner.key){let{session:i}=t;return Pa(i),Ta.set(i,{target:n,timer:setTimeout(()=>Pa(i),12e4)}),{ok:!1}}return await F.request(Ks,o,r)}catch(o){return{ok:!1,error:et(o,"in\
stall on your Chromatic")}}}s(nr,"askDevice");var kf=xe(0),Af=xe(0),_a=new Map,wC=["scanning","dispatching","flashing"],kC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},AC=s(
()=>kf.set(kf.get()+1),"followFlashes"),Jx=s(()=>Af.set(Af.get()+1),"forgetDeviceStatus");function Zx(e){e?.requestId&&_a.set(e.requestId,zn(e)?"following":"told"),AC()}s(Zx,"followFlash");var zn=s(e=>!!e&&
e.phase!=="settled","writing");function Uc(e){return zn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":kC[e?.outcome]??null}s(Uc,"flashLabel");function Xx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Xx,"tell");function SC(e){for(let t of e){let n=_a.get(t.requestId);zn(t)?n!=="told"&&_a.set(t.requestId,"following"):n==="following"&&(_a.set(t.requestId,"told"),Xx(t))}}s(SC,
"observe");function Sf(e){let t=je(),n=oe(kf),r=oe(Af),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ke({queryKey:[$,"deviceInstall",r],queryFn:s(()=>nr("status"),"queryFn"),enabled:n>
0||o.some(zn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(zn)||wC.includes(p?.session?.state)||o.some(zn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{SC(l),l.some(u=>u.phase==="\
settled"&&_a.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await nr("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Xx(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(Sf,"useDeviceOps");function ey(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(ey,"Art");function ty({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(W,{onClick:s(()=>{bn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(ty,"GamesFolder");var Pr=xe(null);function ny(){let e=oe(Pr),t=oe(An),n=oe(dt);return _(()=>{e&&e===Pr.get()&&!tt(e.target)&&Da()},[e,t,n]),e&&tt(e.target)?e:null}s(ny,"useFlash");var EC={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function qc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?EC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(qc,"installBlocked");var jc=s(e=>Pr.get()===e&&tt(e.target),"current");function ui(e,t){let n={...e,...t};return Pr.set(n),
n}s(ui,"show");async function Ia(e,t,n){if(!tt(n))return;let r=ui({surface:t,game:e,target:n},{step:"finding"}),o=await nr("devices",{game:e.id},n,12e4);if(!jc(r)){o.session&&nr("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?ui(r,{step:"none",diagnostics:o.diagnostics??[]}):(Pr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=ui(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await Ef(l,i[0].choice)}s(Ia,"startFlash");
async function Ef(e,t){if(!jc(e))return;let n=ui(e,{step:"reading"}),r=await nr("confirm",{session:e.session,choice:t},e.target);if(jc(n)){if(r.ok!==!0){Da(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}ui(n,{step:"confirm",facts:r})}}s(Ef,"chooseDevice");async function ry(e){if(!jc(e))return;let t=ui(e,{step:"sending"}),n=await nr("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Pr.get()===t&&Pr.set(null),tt(e.target)&&(Zx(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(ry,"confirmFlash");function Da(){let e=Pr.get();
!e||e.step==="sending"||(Pr.set(null),e.session&&nr("cancel",{session:e.session},e.target))}s(Da,"closeFlash");var CC=36e5,Wc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Hc=s(e=>!e?.local&&Wc(e?.origin),"fromDiscover");function oy(e){let t=Kn("discover"),n=je();ke({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ve(Ch,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:CC,refetchOnWindowFocus:!1,retry:!1})}s(
oy,"useUpdateCheck");function sy(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(sy,"updateLabel");var ay="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",iy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function NC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:$t(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>sn(e,t,qu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>sn(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>sn(e,t,Os(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Pe}\
 shows it beside the chat when it is built.`,run:s(()=>sn(e,t,Os(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(NC,"prim\
aryAction");function KC(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(KC,"changeRows");function RC({title:e,children:t}){let n=I(
null);return ue(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(RC,"GameMenu");function BC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,b]=R(!1),[y,x]=R(!1),S=I(null),v=I(
null),A=t.displayTitle||t.title,k=NC(e,t,m),w=!["failed","unbuilt","romChanged"].includes(t.state),N=t.card??null,K=n?.cover??t.cover,E=N?.complete&&(t.imageVersion?K:!0),C=!$t(t),P=C&&t.section!=="do\
wnloaded",G=qc(t,{busy:r});_(()=>{if(!g)return;if(r){b(!1);return}let O=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(j=>{v.current&&!v.current.contains(
j.target)&&b(!1)},"onDown"),H=s(j=>{if(j.key==="Escape")b(!1),S.current?.focus();else if(j.key==="ArrowDown"||j.key==="ArrowUp"){let ie=O(),Y=ie.indexOf(document.activeElement);j.preventDefault(),ie[(Y+
(j.key==="ArrowDown"?1:ie.length-1))%ie.length]?.focus?.()}},"onKey");return O()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",H),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",H)}},[g,r]);let M=s(async O=>{b(!1),x(!0);try{await O()}finally{x(!1)}},"run"),B=s((O,q,H,{disabled:j=!1,why:ie,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:j,onClick:s(()=>{M(H)},"onClick"),role:"menuitem",title:ie,type:"button",children:[a(D,{name:O,size:13}),a("span",{children:q}),ie&&j?a("em",{children:ie}):null]},q),"item"),T=s(
()=>(S.current?.focus({preventScroll:!0}),bn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...KC(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>m(t.id)):null,w?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!G,why:G??void 0}):null,l?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,C&&
!P?B("comment-discussion","Open its chat",()=>sn(e,t)):null,C&&!E&&h?B("sparkle",K?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?B("folder-opened","Show in folder",T):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(no,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:B}},"more")].filter(Boolean),L=k.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:v,onBlur:s(O=>{O.relatedTarget&&!O.currentTarget.contains(O.relatedTarget)&&b(!1)},"onBlur"),children:[a(zt,{label:k.title,children:f("button",
{className:`main ${L}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{M(k.run)},"onClick"),type:"button",children:[!P||w?a(D,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:S,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${L}`,disabled:r,onClick:s(()=>b(!g),"onClick"),type:"button",children:a(D,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
RC,{title:A,children:U})]}),P&&!k.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>sn(e,t),"onClick"),type:"button",children:[a(D,{name:"edit",size:14}),"Edit"]}),a(zc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(BC,"GameActions");function MC({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(MC,"LayoutTag");function PC({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(PC,"DuplicateTag");var TC={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function _C({game:e,job:t,deviceOp:n,canUpdate:r}){if(ot(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),vo(t)]});let o=Uc(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return zn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",sy(e.install.update)):o?i(TC[n.outcome]??"bad",o):null}s(_C,"ChangeTag");function ly({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let m=Kn("discover")||!Hc(t.install),[h,g,b]=br(t),y=t.displayTitle||t.title,x=t.card??null,S=x?.tagline||x?.description,v=ot(n)||
zn(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!v,[w,N]=iy[t.state]??(t.state==="unchecked"?[]:iy.unbuilt),K=N?ju(t,{kind:!1}):[],E=K[K.length-1];return f("article",{className:"cs-g\
card",children:[a(Wt,{disabled:!k,image:g,imageRef:h,pending:b,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.
genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:K.join(" · "),children:[N?f("span",{className:`cs-gst ${w}`,children:[a("i",{}),N]}):
null,a("span",{children:E}),a(_C,{deviceOp:o,game:t,job:n,canUpdate:m}),a(MC,{layout:t.layout}),a(PC,{folders:t.duplicateId})]})]}),a(BC,{ctx:e,game:t,image:g,busy:v,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(ly,"GameCard");var ko=xe(null),IC={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function dy(e){let t={
game:e,plan:null};ko.set(t);let n;try{n=await ve(Oi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:et(r,"delete games")}}if(ko.get()===t){if(n?.ok!==!0){ko.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}ko.set({game:e,plan:n})}}s(dy,"askDelete");var cy=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function DC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:IC[e.code]??"Not now"}s(DC,"why");function uy({ctx:e}){let t=oe(ko),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{ko.
set(null);let c=await Xt(e,Oi,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=DC(l,n);return a(W,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[cy(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):cy(l.part,
n.choices.length===1)},l.part)}):[];return a(yt,{open:!!t,onOpenChange:s(l=>{l||ko.set(null)},"onOpenChange"),children:t?f(vt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(rt,{quiet:!0,children:"Reading the game…"}),a(Ft,{children:[...i,a(W,{onClick:s(()=>ko.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(uy,
"DeleteDialog");var py=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function OC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(OC,"lastFlashedLine");function $c({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s($c,"Fact");function Yc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Yc,"Notes");function GC(e){if(e.step==="finding")return a(rt,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Yc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(W,{onClick:s(()=>{Ef(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:py(t)},t.choice))}),a(Yc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a($c,{label:"Version",value:t.version??"—"}),a($c,{label:"Device",value:py(t.device)}),
a($c,{label:"ROM size",value:Kt(t.sizeBytes,{unit:"KB"})}),a($c,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:OC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Yc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(rt,{children:"Re\
ading the game…"}),a(Yc,{diagnostics:e.diagnostics})]})}s(GC,"body");function LC(e){let t=a(W,{disabled:e.step==="sending",onClick:Da,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(W,{onClick:s(()=>{Ia(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(W,{disabled:e.step===
"sending",onClick:s(()=>{ry(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(LC,"actions");function Cf({surface:e}){let t=ny(),n=!!(t&&t.surface===e);return a(yt,{open:n,
onOpenChange:s(r=>{r||Da()},"onOpenChange"),children:n?f(vt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),GC(t),a(Ft,{children:LC(
t)})]}):null})}s(Cf,"FlashDialog");var FC=64*1024*1024,Nf=192*1024;function fy(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(fy,"selected");function Kf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>zC(t);let n=fy(e.files);return()=>n}s(Kf,"gameDrop");async function zC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(zC,"folderFiles");async function UC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(UC,"encode");async function my(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>FC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await ve(cr,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let b=0;b<h.size||b===0;b+=Nf){if(!n())return null;let y=h.slice(b,b+Nf);(u+y.size>Nf||
d.length>=64)&&await m(),d.push({path:g,offset:b,data:await UC(y)}),u+=y.size}return d.length&&await m(),n()?await ve(cr,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ve(cr,{action:"discard",requestId:t}).catch(()=>{})}}s(my,"transferFiles");function hy({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(fy(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(Kf(i.dataTransfer)())},children:[!t&&a(D,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(We,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(D,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(D,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(hy,"Import");function jC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(jC,"blocker");var qC=60,gy=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function WC(e,t){return[...e].length>qC?"Too long":t.some(n=>gy(n)===gy(e))?"Taken":null}s(WC,"titleBlocker");var HC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Rf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Rf,"List");function $C({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Rf,{items:[...e.deleted,...n?[HC(n,"chat")]:[]],title:"Deleted"}),a(Rf,{items:e.replaced,title:"Replaced"}),a(Rf,{items:e.added,title:"Added"})]})}
s($C,"Changes");function by({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=R(()=>new Set);_(()=>m(new Set),[e]),_(()=>Ns("game\
s.removed",A=>{A?.left&&m(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),b=s(async()=>{let A={plan:null};i(A);let k;try{k=await ve(Oi,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:et(w,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===A?{plan:k}:w)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${l.title}`})},"head"),a(Ft,{children:[a(W,{onClick:s(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(W,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(W,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=s(()=>{let A=u?jC(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${l.title}?`})},"head"),u?a($C,{changes:d,plan:u},"changes"):a(rt,{quiet:!0,children:"Reading the game…"},"reading"),a(Ft,{children:[a(W,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(W,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=WC(A,c.taken.filter(K=>!p.
has(K.id)).map(K=>K.title)),w=!!A&&!k,N=s(()=>{w&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(ul,{"aria-label":"Title",autoFocus:!0,onChange:s(
K=>i({title:K.target.value}),"onChange"),onFocus:s(K=>K.target.select(),"onFocus"),onKeyDown:s(K=>{K.key==="Enter"&&!K.nativeEvent?.isComposing&&(K.preventDefault(),N())},"onKeyDown"),value:o.title},"\
title"),a(Ft,{children:[a(W,{disabled:!w,onClick:N,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
W,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(yt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(vt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():x(),"shown")()}):null})}s(by,"ConflictDialog");var Tr="game+source",xy=s(e=>e.version&&"v"+e.version,"version"),Mf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),yy=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Bf=s(e=>e.filter(Boolean).join(" · "),"join"),Vc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function vy({game:e,library:t}){let n=Uo(),
r=gn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Wt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(vy,"Cart");function ds({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(ds,"Row");function wy({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(vy,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Bf([e.author,xy(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Bf([yy(e),Mf(e),e.licence])})]})]})}s(wy,"Hero");function YC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return f(We,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Vc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Vc(o.size)})]},o.path))}):
null]})}s(YC,"Files");function ky({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Tr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Tr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],b=l.url.startsWith("https://github.com/");return f(We,{children:[f("div",{className:"\
dl-origin",children:[a(D,{name:u?"file-zip":b?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(wy,{game:e}),m.length?a(ds,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(ds,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",Vc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Tr&&e.project?a(ds,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(ds,{name:b?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(D,{name:"shield",size:15}),b?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Tr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(YC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(ky,"PackageDetails");function Ay({answer:e,mode:t,
result:n}){let r=t===Tr;return f("div",{className:"dl-hero",children:[a(vy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Bf([xy(e),r?Mf(e):yy(e),Vc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(Ay,"Ready");function Sy({game:e,approval:t}){return f(We,
{children:[a(wy,{game:{...e,...t},library:e}),a(ds,{name:"Imported from",children:a("code",{children:t.origin})}),a(ds,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(ds,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Mf(t)})}),f("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Sy,"BuildDetails");function VC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(VC,"origin");var Ey=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Cy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Oa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}s(Oa,"Primary");function Ny({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=R(()=>VC(t.game)),[h,g]=R(null),[b,y]=R(null),[x,S]=R(null),[v,A]=R(
"game"),[k,w]=R(!1),[N,K]=R(null),[E,C]=R(null),[P,G]=R(!1),[M,B]=R(!1),[T,U]=R(null),[L,O]=R(t.build?t.game:null),[q,H]=R(null),j=I(0),ie=Rn(e),Y=r[T],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,ee=Ey(x),te=o.find(be=>be.id===(ee?.id??x?.conflict?.holder.id)),ne=Object.values(r).find(be=>be.kind==="install"&&be.game===x?.id&&ot(be)),me=M||ot(Y)||!!(T&&!Y&&ie[T]),ce=me||!!ne||te&&ot(wo(r,
te)),z=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),J=ee&&ee.commit===x.commit&&(x.local||ee.ref===x.source.ref)&&ee.mode===v,se=J&&(ee.repair??te?.install?.repair),Ne=J&&!se,Be=u?"Impo\
rt":"Download",He=v==="game"?"game":x?.rom?"game + source":"source",ge=se?"Restore ROM":Ne?"Installed":ee?.mode===v?"Update":Be+" "+He,de=V&&!L,re=V?.playable===!0,le=L?"Allow build?":de?(re?"Game":"S\
ource")+(u?" imported":" downloaded"):t.game?"Download game":"Add game";function we(){j.current++,w(!1),K(null),S(null),g(null),y(null),C(null),U(null),l(null)}s(we,"reset");async function Le({selection:be,
access:nt=null,build:Ce,chooseAccount:_t=!1}={}){we();let It=j.current,wt=s(()=>It===j.current,"active");w(!0),g(nt);try{if(_t){let Ue=await ve(cr,{action:"accounts"});if(!wt())return;Ue?.accounts?.length?
y(Ue.accounts):C({message:Ue?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Qe=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...nt?{account:nt}:{}},X=be?await my(
be,ar(),wt,K):await ve(cr,Qe,66e4);if(!wt())return;if(X?.ok)if(Ce)H(X.approval);else{let Ue=Ey(X),Xe=t.source&&Ue&&Ue.id===t.game.id&&!X.local?Tr:Ue?.mode??Tr;A(X.modes[Xe]?.ok?Xe:X.modes.game?.ok?"ga\
me":Tr),S(X),l(X.id)}else{let Ue=Qe.previewLink&&Qe.previewLink.length<=2048&&X?.code==="BAD_PARAMS";C({message:Ue?"Reload HermRetro to preview this game.":Cy(X),code:X?.code})}}catch(Qe){wt()&&C({message:be?
Qe.message:et(Qe,"read game links")})}finally{wt()&&w(!1)}}s(Le,"preview"),_(()=>(t.build?Le({build:t.game}):t.drop?Le({selection:t.drop()}):p&&Le(),()=>{j.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!V||L))&&n()},[Y?.state]);async function Ve(be){if(me)return;if(!L&&x.conflict&&!be){G(!0);return}G(!1),B(!0),C(null);let nt=L?{action:"build",id:L.id,approval:q}:{reviewedSource:x.
source,commit:x.commit,mode:v,title:x.title,identity:x.id,...ee?{holder:ee.id,reviewedMode:!0}:{},...be?{conflict:be}:{}},Ce=await Xt(e,Ut,nt);B(!1),Ce.error?C({message:Ce.error}):U(Ce.job?.id??Ce.requestId)}
s(Ve,"start");async function Oe(){if(!me||L)return n();if(ot(Y))try{let be=await ve(Ut,{action:"cancel",requestId:Y.id,game:Y.game});be?.ok?n():C({message:Cy(be)})}catch(be){C({message:et(be,"cancel d\
ownload")})}}s(Oe,"cancel");function Ke(be){we(),d(be)}s(Ke,"tab");function ae(be){we(),m(be)}s(ae,"change");function ye(){n(),re?i(V.id):sn(e,{id:V.id,source:!0})}s(ye,"finish");function Fe(){let be=o.
find(nt=>nt.id===V.id)??{...x,id:V.id};O(be),Le({build:be})}s(Fe,"build");let Me=E?.message||Y?.error?.error,qe=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),bt=k&&N!==null&&N<100?"Importing "+N+"%":"Reading…";
return a(yt,{open:!0,onOpenChange:be=>{be||n()},children:f(vt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:be=>{
t.opener?.isConnected&&(be.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:le})}),f("div",{className:"cs-share-body",
children:[!de&&!L&&f("div",{className:"dl-sources",children:[f("button",{disabled:me,"aria-pressed":u,onClick:()=>Ke("local"),children:[a(D,{name:"folder-opened",size:16}),"Import from computer"]}),f(
"button",{disabled:me,"aria-pressed":c==="github",onClick:()=>Ke("github"),children:[a(D,{name:"github",size:16}),"Download from GitHub"]})]}),L?q?a(Sy,{game:L,approval:q}):null:de?a(Ay,{answer:x,mode:v,
result:V}):x?a(ky,{answer:x,mode:v,setMode:A,edit:we,account:h,busy:me}):c!=="github"?k?null:a(hy,{compact:!c,select:be=>{d("local"),Le({selection:be})}}):f("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(D,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:be=>ae(be.target.value),onKeyDown:be=>{be.key==="Enter"&&p.trim()&&!k&&Le()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>ae(""),children:a(D,{name:"close",size:15})}):null]}),f("div",
{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),qe?"SSH":h?"@"+h:"No GitHub account access"]}),b?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:b.map(be=>f("button",{className:"dl-browse",onClick:()=>Le({access:be}),children:["@",be]},be))})]}):null]}),k&&(u||L)?a("p",{role:"status",children:bt}):null,
ne&&!me?a("p",{role:"status",children:vo(ne)}):null,Me?a("p",{role:"alert",children:Me}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:me&&!ot(Y),onClick:Oe,children:de?
"Done":L?me?"Close":"Not now":"Cancel"}),me&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(Oa,{icon:"tools",disabled:!q||me,onClick:()=>Ve(),children:me?"Building…":"Allow build"}):de?f("div",
{className:"dl-buttons",children:[re?null:f("button",{onClick:Fe,children:[a(D,{name:"tools",size:15}),"Build ROM"]}),a(Oa,{icon:re?"play":"folder-opened",onClick:ye,children:re?"Play":"Open project"})]}):
z?a(Oa,{icon:"refresh",onClick:()=>u?we():Le(),children:u?"Choose again":"Preview again"}):x?a(Oa,{icon:"cloud-download",disabled:ce||Ne||!x.modes[v]?.ok,onClick:()=>Ve(),children:me?vo(Y):ge}):c==="g\
ithub"?f("div",{className:"dl-buttons",children:[E?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>Le({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Oa,{icon:"arrow-right",disabled:k||!p.trim(),
onClick:()=>Le(),children:k?bt:"Preview"})]}):null]}),x?.conflict?a(by,{conflict:x.conflict,mode:P?v:null,onChoose:Ve,onClose:()=>G(!1)}):null]})})}s(Ny,"DownloadDialog");var QC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function JC(e,t,n){let r=t.expect?.baseline??{},o=e?wo(n,e):null;return!e||ot(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(JC,"changedSince");var ZC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function XC(e){if(!e?.saveWarning)return QC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(XC,"choices");function eN(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${ZC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(eN,"choiceTitle");function Ga({ctx:e,jobs:t,games:n}){let r=Rn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,l=Kn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==Rs&&(Hc(i?.install)||Wc(o.expect?.source?.url)||Wc(c.params?.reviewedSource?.url)),u=o?d||JC(i,o,t):!1;_(()=>{o&&u&&yo(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(yo(e,o.id),m==="keep_mine"||!c))return;let h=await Xt(e,c.method,{...c.params,choice:m,expect:o.expect});h.error&&F.notify({kind:"error",message:h.error})},"choose");return a(yt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&yo(e,o.id)},"onOpenChange"),children:f(vt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:eN(o?.expect,i)})}),a(Ft,{children:XC(o?.expect).map(([m,h])=>a(
W,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ga,"ChoiceDialog");async function Qc(e,t,n){let r=await Xt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Qc,"changeGame");var Ky=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Qc(e,Ut,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Qc(e,Gi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Qc(e,Rs,{id:n.id}),"goBack"),reinstall:s(n=>Qc(e,Gi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function tN({job:e}){return f("article",{className:"cs-gcard",children:[
a(Yo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),vo(e)]})})]})]})}s(tN,"Installing");function nN({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>wo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(ot).map(o=>`${n[o.game]??o.title}: ${vo(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(nN,"Announcer");function Ry({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&ot(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(tN,{job:l},l.id))]}):null,a(Ga,{ctx:e,games:n,jobs:r}),
a(nN,{games:n,jobs:r})]})}s(Ry,"Downloaded");function rN({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(W,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(rN,"DeviceStrip");function By({ctx:e,game:t,label:n="Install"}){let r=co(e),{ops:o}=Sf([t]),i=qc(t,{busy:ot(t.job)||zn(o[t.id]??t.deviceOp)});return[a(js,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Ia(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Cf,{surface:"bar"},"dialog"),r.dialog]}s(By,"InstallButton");function oN({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(oN,"DeviceChip");function sN({games:e,ops:t}){let n=e.map(r=>[r,Uc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(sN,"FlashAnnouncer");function iN({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(iN,"NewGameCard");function aN({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=co(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(ty,{ctx:e,path:t.data?.gamesDir},"folder"),[g,b]=R(null),[y,x]=R(null),S=Ky(e,b),v=f(W,{onClick:s(C=>b({opener:C.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(D,{name:"cloud-download",size:14}),"Add game"]},"add"),A=f(W,{onClick:c,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),k=[g?a(Ny,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:x,close:s(()=>{b(null),x(null)},"close")},"download"):null,a(Cf,{surface:"shelf"},"flash"),u.dialog,a(uy,{ctx:e},"delete"),a(sN,{games:m??[],ops:r.ops},"\
announce")],w=s(C=>a(ly,{ctx:e,game:C,job:wo(n,C),changes:S,deviceOp:r.ops[C.id]??C.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:dy,onInstall:s(P=>u.start(P,G=>Ia(P,"shelf",G)),"onInstall"),onMakeCover:d,
onPlay:l},C.id),"card"),N=a(Ry,{ctx:e,reviewing:y,cards:(m??[]).filter(C=>C.section==="downloaded").map(w),games:m??[],jobs:n},"downloaded"),K=o?a(_n,{children:o}):null;if(o&&!m?.length)return[a(Us,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:K}),a("div",{children:A})]},"err")];if(!m)return[a(Us,{title:"Your games"},"hea\
d"),a(rt,{quiet:!0,children:"Reading your games…"},"wait")];let E=s(C=>a("div",{className:"cs-library",onDragOver:s(P=>{P.dataTransfer.types.includes("Files")&&P.preventDefault()},"onDragOver"),onDrop:s(
P=>{P.dataTransfer.types.includes("Files")&&(P.preventDefault(),!g&&P.currentTarget.contains(P.target)&&b({drop:Kf(P.dataTransfer),opener:P.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:C}),
"library");return m.length?E([a(Us,{title:"Your games",children:[a(oN,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:A},"new")]},"head"),K?a("div",{role:"alert",children:K},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(C=>C.section!==
"downloaded").map(w),a(iN,{onNewGame:c},"new")]})]},"mine"),N,h,...k]):E([a(rN,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(_n,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(W,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(ey,{})]},"empty"),N,...k])}s(aN,"GamesPage");function My({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Br(
e.ctx,e.viaProfile,e.games.data?.games),o=Sf(e.games.data?.games);return oy(e.viaProfile),a(aN,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{lr("games.coverRequested",{game:i,prompt:ay}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(My,"Games");var Py=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Ty={id:"games",label:"Games",Page:My,css:[Yx,Py,Vx,$x,Wx],register(e){Gx(e),Qx(e)},listens:{"games.removed":Jx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a gam\
e: { game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player'\
s Ask Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds t\
he conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part (\
'everything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Buil\
d lets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{
"games.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a \
Codicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[zc],"emulator.barActions":[By]}};var lN=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),Iy=s(e=>new Date(e).toLocaleString(),"date"),Pf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),cN={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function Dy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?Pf(t,"commit")+" · ":"",Pf(e.length,"file"),e.some(r=>r.added||r.removed)?f(We,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(Dy,"Files");function dN({ctx:e,game:t,pull:n}){let r=gn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(D,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ht,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:Iy(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(Dy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(We,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(dN,"PullCard");function uN({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(We,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(Dy,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",Pf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(W,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(W,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(W,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:cN[r.kind]})]})]})}s(uN,"Review");function pN({ctx:e,act:t}){let n=ke(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>ve(Wn,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Ma,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(W,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(pN,"Connect");function fN({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await ve(To,{id:e.id,local:!0,account:m}));else{let h=await ve(cr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:et(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(We,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(W,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(W,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(fN,"Comparison");function _y({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Br(e,"contributions",[t]),u=Rn(e),[p,m]=R(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[To,Wn].includes(u[E].method))),[h,g]=R(""),
[b,y]=R(!1),x=d[p],S=b||!!(p&&(!x||ot(x)));_(()=>{!p||ot(x)||!x&&u?.[p]||(x||g("Connection interrupted. Check the latest status."),x?.state==="failed"&&g(x.error?.error||"Try again."),m(null),r())},[p,
x,u]);async function v(E){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let C=E==="installCli",P=await Xt(e,C?Wn:To,C?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
P.error?g(P.error):m(P.job?.id||P.requestId)}else{let C=await ve(To,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});C?.ok||g(C?.error||"Try again."),r()}}catch(C){g(et(C,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let A=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,C)=>String(C.mergedAt).localeCompare(String(E.mergedAt))),w=n.pulls.filter(
E=>E.state==="closed"),N=s(E=>a(dN,{ctx:e,game:t,pull:E},E.number),"card"),K=f(We,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let E=o.filter(B=>A.some(T=>T.number===B.number)&&(B.kind!=="offline"||n.error)),C=E.filter(B=>["opened","updated"].includes(B.kind)).at(-1),P=E.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),G=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),M=C&&A.find(B=>B.number===C.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!M&&!P.length&&
!G.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[K,M?N(M):null,P.slice(-4).map(B=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",B.number]})," ",B.text]},
B.id)),G.map(B=>B.kind==="patch"?a(W,{variant:"link",size:"sm",onClick:()=>{bn(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(E.length||
G.length)?a(W,{size:"inline",variant:"link",disabled:S,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(pN,{ctx:e,act:v}):null,n.draft?a(uN,{draft:n.draft,act:v,waiting:S||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,K,!A.length&&w.length?a(W,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?f(We,{children:[f("div",{className:"cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+Iy(n.checked*1e3):null,a(W,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(W,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{v("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",A.length,")"]}),A.map(N)]}):null,a(fN,{game:t,local:c},c.dataUpdatedAt),n.patch?a(W,{size:"sm",variant:"link",onClick:()=>{
bn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(N)]},"merged"):null,w.length?f(
"details",{children:[f("summary",{children:["Closed (",w.length,")"]}),w.map(N)]},"closed"):null]})}s(_y,"Contributions");function Oy(e,t,n,r){let o=je(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=ke({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>ve(To,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=ke({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>ve(To,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),b=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=b.some(v=>v.kind==="comment"&&g.some(A=>A.number===v.number)),x={game:t,ctx:e,data:h,unread:b,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?f(We,{children:[f(W,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(lN)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(yt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?f(vt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(_y,{...x,modal:!0,local:m},S)]}):null})]}):null,inline:a(_y,{...x},S)}}s(Oy,"useContributions");var Gy="buildDrafts",pi=new Map;function Tf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Tf,"key");function Ly(e){let t=Ge(e,Gy);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(Ly,"history");function Fy(e,t,n){if(!e.workspace||!t.persistent)return;let r=Ly(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Te(e,Gy,r.slice(0,20))}s(Fy,"save");function zy(e,t,n,r){let o=Tf(e,t,n),i=pi.get(o);i&&(pi.delete(o),i.key=Tf(e,r),i.persistent=!0,pi.set(
i.key,i),Fy(e,i,o))}s(zy,"bindDraft");function mN(e,t,n){let r=Tf(e,t,n);if(!pi.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&Ly(e).find(l=>l.key===r);pi.set(r,{key:r,persistent:o,value:xe({text:i?.
text??"",attachments:[]})})}return pi.get(r)}s(mN,"messageDraft");function hN(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Fy(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(hN,"editMessage");
function Uy(e,t,n){let r=mN(e,t,n);return hN(e,r,oe(r.value))}s(Uy,"useMessageDraft");var Pt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),fi=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),mi=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function hi({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Pt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}s(hi,"AttachmentCh\
ip");var gi=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var jy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),qy=new WeakMap;function Ao(e,t){let n=t?t.join(","):"plain",r=qy.get(e);if(r||(r=new Map,qy.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&jy.has(p)){let m=d[jy.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(Ao,"paintSheet");function _f(e){return e<16?0:e/2-8}s(_f,"spriteOriginX");function _r(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=_f(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(_r,"drawSpriteFrame");function Jc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Jc,"spriteAnimations");function bi(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(bi,"spriteFrameMs");function La({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=oo(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(So,{animate:n==="lg",loaded:i})})}s(La,"AssetThumb");function Df(e,t){let[n,r]=R(0);return Uu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Df,"useSpriteTick");function gN({loaded:e,
animate:t=!1}){let n=I(null),r=us(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Df(!!l,bi(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return ue(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let b=4,y=p*b,x=m*b;h.width!==y&&(h.width=y),
h.height!==x&&(h.height=x),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=Ao(r,o.palette??null);d?.length?_r(g,S,d,{flip:u,height:m,left:0,scale:b,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*b,m*b)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(gN,"SpriteImage");function So({
loaded:e,animate:t=!1}){return e.sprite?a(gN,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(So,"SheetFrame");function xi({asset:e}){let{state:t,asset:n}=Qt(e.path,e.version);return t===
"ok"?a(So,{loaded:n}):null}s(xi,"AssetImage");function Wy({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(La,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Wy,"AssetStrip");var If=new WeakMap;function us(e,t=null){let[n,r]=R(()=>(t&&If.get(t))??null);return _(()=>{let o=(t&&If.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&If.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(us,"useImage");function Hy({image:e,frame:t,scale:n}){let r=I(null);return ue(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(Hy,"FrameCanvas");var Zc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var $y=/(^|\s)@([^\s@]{0,40})$/;function Yy({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(bN,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Zc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Pe} draws them.`}):null]})}s(Yy,"MentionPicker");function yi(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return ve(rh,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(yi,"useProjectAssets");function bN({asset:e}){let{state:t,
asset:n}=Qt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(So,{loaded:n}):null})}s(bN,"AssetTile");function Xc(e,t,n=""){let r=fo.get(),o=r[e];fo.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Xc,"attachToBuild");function Vy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:b}){let{text:y,setText:x,attachments:S,setAttachments:v,submit:A}=Uy(g,b,p),[k,w]=R(
null),[N,K]=R(0),E=oe(fo)[c??""]??null,C=I(null),P=yi(k&&p?p.id:null,k?"open":"closed"),G=(k?.query??"").toLowerCase(),M=Array.isArray(P)?P.filter(O=>!G||String(O.name).toLowerCase().includes(G)||String(
O.file??"").toLowerCase().includes(G)).slice(0,8):P===!1?[]:null;_(()=>{E&&!E.used&&(fo.set({...fo.get(),[c??""]:{...E,used:!0}}),E.attach?.length&&v(O=>Wp(O,E.attach)),E.text&&x(O=>O.trim()?`${O.trimEnd()}\

${E.text}`:E.text),gi(()=>C.current?.focus?.()))},[E?.seq,c]),ue(()=>{let O=C.current;O&&(O.style.height="auto",O.style.height=`${Math.min(O.scrollHeight,200)}px`)},[y]),ue(()=>{n&&w(null)},[n]);let B=s(
(O,q)=>{let H=p?$y.exec(O.slice(0,q??O.length)):null;H?(w({start:(q??O.length)-H[2].length-1,query:H[2]}),K(0)):w(null)},"track"),T=s(O=>{if(!O||!k||t)return;let q=C.current,H=q?.selectionStart??y.length,
j=`${y.slice(0,k.start)}${y.slice(H)}`.replace(/^\s+$/,"");x(j),v(ie=>Wp(ie,[{path:O.path,name:O.name}])),w(null),gi(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),U=s(()=>{let O=C.
current,q=O?.selectionStart??y.length,H=y.slice(0,q),j=H&&!/\s$/.test(H)?" @":"@",ie=`${H}${j}${y.slice(q)}`;x(ie),w({start:q+j.length-1,query:""}),K(0),gi(()=>{O?.focus?.(),O?.setSelectionRange?.(q+j.
length,q+j.length)})},"openPicker"),L=s(async()=>{!y.trim()&&!S.length||t||r||(w(null),await A(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(zt,{label:`Stop ${Pe}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(Yy,{index:N,items:M,onHover:K,onPick:T,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(O=>a(hi,{item:O,disabled:t,onRemove:s(q=>v(H=>H.filter(j=>Xn(j)!==Xn(q))),"onRemove")},Xn(O)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(O=>{x(O.target.value),t||B(O.target.value,O.target.selectionStart)},"onChange"),onKeyDown:s(O=>{if(!t&&k&&p){let q=M?.length??0;if(O.key==="Escape"){O.preventDefault(),w(null);return}
if(q&&(O.key==="ArrowDown"||O.key==="ArrowUp")){O.preventDefault(),K(H=>(H+(O.key==="ArrowDown"?1:q-1))%q);return}if(q&&(O.key==="Enter"||O.key==="Tab")&&!O.shiftKey){O.preventDefault(),T(M[Math.min(N,
q-1)]);return}}O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent?.isComposing&&(O.preventDefault(),L())},"onKeyDown"),placeholder:o,ref:C,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(zt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(W,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(zt,{label:`Stop ${Pe}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:L,type:"button",children:[
a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(Vy,"BuildComposer");var xN="Quicker replies. Uses more of your plan";function Qy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=pr(e),l=fr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:kt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...xa(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Qy,"EffortColumn");function Jy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],xN]].map(([c,d,u,p],m)=>a("button",{...xa(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Pe} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}s(Jy,"SpeedBar");var yN=560,vN=500,wN=440;function kN(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(kN,"panelArea");function Zy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[y,x]=R(!1),[S,v]=Ui(e),A=I(null),k=I(null),w=i?.data,N=he(()=>Wo(w),[w]),K=b?null:w,
E={model:n?.model??t?.model??K?.model??null,provider:n?.provider??t?.provider??K?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},C=he(()=>Vr(N),[N]),P=Yi(N,E.provider),G=P?.
slug??E.provider,M=!!(w&&E.provider&&!P&&Array.isArray(w.providers)),B=b&&!i?.isError&&!i?.isPending&&!E.model&&N.length>0,T=P?.capabilities?.[E.model]??null,U=ji(N,S,P?.slug),L=!U.needle&&U.activeTab===
G&&Qr(G,T),O=E.model?kt(E.model).name:"Default model",[q,H]=R(null),j=!!(q&&q.width<vN),ie=!!(q&&q.width<wN);ue(()=>{if(!y||!A.current?.getBoundingClientRect){H(null);return}let ee=s(()=>{if(!A.current)
return null;let me=A.current.getBoundingClientRect().left,{start:ce,end:z,clip:J}=kN(A.current),se=Math.min(yN,z-ce-24),Ne=Math.max(ce+12-me,Math.min(0,z-12-me-se));return H(Be=>Be&&Be.left===Ne&&Be.width===
se?Be:{left:Ne,width:se}),J},"measure"),te=ee(),ne=te?Mt(ee,te):null;return window.addEventListener("resize",ee),()=>{ne?.(),window.removeEventListener("resize",ee)}},[y]),kr(y,A,()=>x(!1),{event:"mou\
sedown",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(U.openTab(null),gi(()=>k.current?.focus?.()))},[y]),_(()=>{o&&x(!0)},[o?.message]);let Y=s(ee=>{x(!1),!m&&(b||ee.model!==E.model||ee.provider!==
G)&&l(_s(E.fast,ee),ee)},"choose"),V=s(()=>x(!1),"close");return f("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:A,children:[B&&f("span",{className:"cs-b-model-warning",children:[a(D,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${M?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),x(!y)},"onClick"),title:E.model?`${E.model} · ${P?.name??E.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[M?a(D,{name:"war\
ning",size:12}):a(hn,{className:"cs-b-mp-mark",letters:C.get(P?.slug)??wu(G),slug:G}),a("span",{className:"cs-b-mp-name",children:M?`${E.provider} is signed out`:O}),M?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),M?null:a("span",{className:"cs-b-mp-effortname",children:zo(E.effort)}),!M&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
D,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Pe} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${j?" narrow":""}${ie?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(W,{onClick:u,size:"sm",children:"Use it"}),a(W,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(qi,{browse:U,failed:i?.isError,known:!!w,marks:C,narrow:j,onChoose:Y,onConnect:Ts(V),onStar:v,picked:s(ee=>ee.model===E.model&&ee.provider===G,"picked"),providers:N,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Qy,{caps:T,disabled:m||h,narrow:j,onEffort:c,shown:E})]}),a(Jy,{disabled:m||!!o,fast:E.fast,held:r,narrow:j,
onFast:s(ee=>d(ee,{model:E.model,provider:E.provider}),"onFast"),onManage:Ts(V),speed:L})]}):null]})}s(Zy,"ModelPicker");function Xy({ctx:e,stored:t,chat:n,disabled:r}){let o=qo(n?.runtime??null,!!n?.
runtime);return a(Zy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>cx(t),"onCancelConfirm"),onConfirm:s(
()=>{Cr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{Nc(t,{effort:i})},"onEffort"),onFast:s(i=>{Nc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{Nc(t,{...i,fastOk:Qr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(Xy,"ChatModelPicker");function Of({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Zy,{ctx:e,draft:!0,disabled:i,effortLocked:!Vi(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Of,"DraftModelPicker");var Gf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var e0=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Lf=s((e,t,n="a file")=>r=>{let o=Pt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
AN={music:"music",sound:"sound","music sound":"music and sound"},SN=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?AN[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),EN={...Gf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:SN,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${e0(e)} guide`,`Read the ${e0(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Lf("Writing","Wro\
te"),patch:Lf("Editing","Edited"),read_file:Lf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Pt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},t0=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Gf))t===null&&t0.add(e);var Ff=new Set(["rom_build","web_build","web_preview","present_game"]),zf=/\.(png|gif|jpe?g|webp)$/i,
Gt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function ed(e=!1){let t=new Set;return n=>{let r=Gt(n.name);return t0.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(ed,"stepFilter");function en(e){let t=Gt(e.name),n=EN[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(en,"stepWords");function n0(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(Gt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(n0,"stepDetail");function r0(e,t){return typeof e!="string"||!zf.test(e)?null:fi(e)?e.replace(/^file:\/\//,""):mi(t,e)}s(r0,"image\
Path");function o0(e,t){return e.state!=="done"||!Gt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>r0(n,t)).filter(n=>n&&Ir(n)==="Playtest frame")}s(o0,"capturedFrames");function s0(e,t){
let n=[],r=s(o=>{let i=r0(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(s0,"stepImages");function Ir(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Ir,"assetKind");var CN=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function i0(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(CN)){let i=o[2].trim().replace(/^file:\/\//,""),l=fi(i)?
i:mi(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(i0,"replySegments");function Fa(e,t){return e.flatMap(n=>i0(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Ir(r.path),step:"In th\
e reply",at:n.at??null})))}s(Fa,"replyAssets");function NN({asset:e,line:t,onOpen:n,featured:r}){let o=pl(),{state:i,code:l,asset:c}=oo(e.path,e.version);if(i==="none")return _i?a(_i,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(So,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(NN,"ReplyImage");var Bn=$r(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=i0(e.text,t),i=Fa(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(NN,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(_i?a(_i,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var nd=Dt(!1),vi=Dt({aside:null,tail:null}),td=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Eo=Object.fromEntries(td),wi=["style","title","cover"],rd="Approved: ",KN=new RegExp(`^${rd}(${td.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),a0=s(e=>KN.test(e),"isApproval");function RN(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(RN,"planStep");var BN=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function l0({plan:e,work:t,onWork:n}){let r=td.findIndex(([o])=>o===RN(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:td.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(D,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(l0,"PlanTrack");function MN(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(MN,"sections");function c0({plan:e}){let t=wi.map(
n=>[n,e.approved.includes(n)?BN(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...MN(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:Eo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Pe}`})]})]})}s(c0,"PlanSheet");function Dr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Dr,"deriveTurns");function za(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=null,u=0,p=[],m=ed(e.items.some(C=>C.kind==="clarify"));for(let C of e.items)if((C.kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thou\
ght":"text",item:C});else if(C.kind==="tools")for(let P of C.tools){let G=Gt(P.name);G==="build_report"&&(d??=n.length);let M=G==="build_report"&&P.state!=="failed"?P.info?.report??P.report:null;M&&(u=
n.length,l=M,c=P.info?.reportedAt??P.finishedAt??P.startedAt??null),Ff.has(G)&&p.push(P),m(P)&&n.push({type:"step",tool:P})}else C.kind==="clarify"||C.kind==="approval"?C.answered?n.push({type:"asked",
item:C}):r.push(C):C.kind==="error"?o.push(C):C.kind==="end"&&(i=C);let h=n.length;for(;i&&h>0&&n[h-1].type==="thought";)h--;let g=n.findIndex(C=>C.type!=="text"),b=l&&n.slice(u,h).some(C=>C.type==="t\
ext"),y=Math.min(g===-1?h:g,b?d:h),x=Math.max(b?u:y,n.slice(0,h).findLastIndex(C=>C.type!=="text")+1),S=n.slice(0,y),v=n.slice(x,h),A=[...n.slice(y,x),...n.slice(h)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),k=A.filter(C=>C.type==="step").map(C=>C.tool),w=[],N=[];for(let C of k){let P=o0(C,t),G=new Map;for(let M of s0(C,t)){let B=w.findIndex(L=>L.path===M),T=TN.test(Gt(C.name))&&(B===-1||w[B].
looked);B!==-1&&w.splice(B,1);let U={path:M,version:C.id,kind:Ir(M),step:en(C)[1],at:C.startedAt??null,looked:T};w.push(U),G.set(M,U),!P.length&&!T&&U.kind==="Playtest frame"&&N.push(U)}for(let M of P)
N.push(G.get(M))}let K=p[p.length-1]??null,E=[...k].reverse().find(C=>Gt(C.name)==="present_game"&&C.state==="done")??null;return{intro:S.map(C=>C.item),outro:v.map(C=>C.item),replies:n.filter(C=>C.type===
"text").map(C=>C.item),entries:A,steps:k,prompts:r,errors:o,end:i,assets:w,frames:N,built:p.some(C=>C.state==="done"),buildFailed:K?.state==="failed"?K.info?.error??"The build failed.":null,buildState:jf(
Uf(e)),report:l,reportAt:c,note:E?.info?.note??null,delivery:E?.args?.unfinished?null:E?.info?.delivery??null,unfinished:Xp(l?.unfinished,E?.info?.unfinished),running:k.find(C=>C.state==="running")??null}}
s(za,"turnParts");var PN=new Set(["rom_build","web_build"]);function Uf(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)PN.has(Gt(r.name))&&["done","failed","unknown"].includes(
r.state)&&(t=r);return t}s(Uf,"lastCompile");function jf(e){return e?e.state==="done"?"built":e.state:null}s(jf,"compileState");function d0(e){return Gt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.
sourcePath}s(d0,"isGameBuild");function od(e){let t=[];return e.forEach((n,r)=>{let o=Uf(n),i=jf(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.
kind==="tools")for(let g of h.tools){Gt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Gt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.
state==="failed"?[]:g.info?.images??[])Ir(b)==="Playtest frame"&&(u={path:b,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),m=a0(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!Xp(l?.unfinished,c),buildRef:d0(o)?o.info?.buildRef??
null:null,resultCall:d0(o)?o.resultCall??null:null,thumb:u})}),t}s(od,"buildHistory");function u0(e){let t=jf(Uf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Ff.has(Gt(r.name))))}s(u0,"turnBuilt");var TN=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function sd(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Fa(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(sd,"madeAssets");var _N={failed:"error",stopped:"debug-stop",unknown:"question"},IN=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),ps=$r(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=en(t),d=t.state==="running",u=n0(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:_N[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Gt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Wy,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Gs(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),IN);var DN=[];function p0(e,t){let n=[],r=ed(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(l=>a(ps,{assets:DN,tool:l},l.id))},`s${n.length}`)),o=[])},"endRun");for(let l of e)
l.kind==="assistant"?(i(),n.push(a(Bn,{featuredPaths:[],item:l,onOpenAsset:null,root:t},`a${n.length}`))):l.kind==="tools"&&o.push(...l.tools.filter(r));return i(),n}s(p0,"workBlocks");var ON=s(e=>e.name===go&&(!e.args?.action||e.args.action==="spawn"),"spawns"),m0=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(ON):[]),"spawnSteps"),id=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),f0=s((e,t)=>!!id(e)&&id(e).slice(0,400)===id(t).slice(0,400),"sameGoal");function h0(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:id(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(h0,"helperOf");function GN(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",v=s(N=>x?N.id===x:!r.has(N.id)&&(l.size?l.has(N.delegationId)&&(N.taskIndex==null?f0(N.goal,S):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&f0(N.goal,S)),"matc\
hes"),A=b?null:t.find(N=>!n.has(N.id)&&v(N))??null;A&&n.add(A.id);let k=i?xc(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:S};m.push(h0(`${e.id}:${g}`,g,S,{found:A,task:k,result:y,id:x,origin:w,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(GN,"spawnHelpers");function LN(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(LN,"noticedHelper");function FN(e){let t=e.flatMap(m0).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(FN,"namedIds");function ad(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:FN(e),notices:bc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=m0(d).reverse().map(p=>GN(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>h0(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:LN(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
ad,"helperGroups");var zN=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ld(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&zN(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(ld,"findHelper");function g0(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(g0,
"withoutHelperSteps");var UN=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function jN(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return UN.find(([l])=>l.test(i))?.[1]??null}s(jN,"helperProvider");var qN=s(()=>null,"NO\
NE"),Ua=Dt(qN);function cd(e){let n=qo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return he(()=>{let i={model:r,provider:o};return l=>jN(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(cd,"useHelperProviders");var b0=s(e=>Ze(Ua)(e),"useHelperProvider");var dd={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function x0({name:e,text:t},n){let r=en({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Pt(t))?`${r} · ${t}`:r}s(x0,"toolLine");function y0(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?x0(t,!t.done):t?.text??""}s(y0,"helperLine");function v0(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>x0(n,t&&r===e.tail.length-1))}s(v0,"helperTail");function Co(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(Co,"helperElapsed");function w0(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>Co(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&Co(l,t)!=null?l.startedAt+Co(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(w0,"groupElapsed");var ki=s(e=>e==null?"":Gs(e),"elapsedWords");function ja({status:e,model:t=null}){let n=b0(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(hn,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(ja,"HelperAvatar");function WN({helper:e,now:t}){let n=Co(e,t),r=v0(e),o=[e.model?["Model",kt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",ki(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(WN,"HelperCard");function k0({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=y0(e),time:c=null}){let[d,u]=R(!1),p=dd[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(ja,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??ki(Co(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(D,{name:"chevron-right",size:12})})]}),d&&o?a(WN,{helper:e,now:t}):null]})}s(k0,"HelperRow");function HN({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(HN,"Summary");function A0({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=Tn(i),c=e.
map(d=>a(k0,{helper:d,now:l,onOpen:s(()=>Vp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(ja,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(HN,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:ki(w0(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(A0,"HelperGroup");function S0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(k0,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Vp(n,e.helper):null,time:Ls(t),title:o})})}s(S0,"HelperNotice");function E0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await Kc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(W,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(E0,"HelperWaiting");var C0="buildHelperWidth",ud=320,B0=420,N0=16,K0=s(e=>Number.isInteger(e)&&e>=ud?e:null,"saved"),R0=s((e,t)=>Math.round(Math.max(ud,Math.min(e,t-B0))),"fitWidth");function M0(e){let[t,n]=R(()=>K0(Ge(e,
C0))),r=De((o,i=!0)=>{let l=K0(o);n(l),i&&Te(e,C0,l)},[]);return[t,r]}s(M0,"useHelperWidth");var P0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function $N(e){let[t,n]=R({now:null,max:null});return ue(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(ud,i.clientWidth-B0);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Mt(l,o,i)},[]),t}s($N,"useBounds");function T0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),l=$N(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":ud,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?N0:u.key==="ArrowRight"?-N0:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=R0(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=R0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(T0,"PanelEdge");var YN=2500,VN=10;function QN(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<VN;h++){let g=await ux(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Re(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
YN))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(QN,"useHelperTranscript");function _0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Ze(xn),l=e?.items,c=e?.helpers,d=he(()=>Dr(
l??[]),[l]),u=he(()=>ld(ad(d,c),n),[d,c,n]),p=u?.status==="working",m=Tn(p),h=cd(e),g=QN(t,e?.runtime??null,u?.id??null,p),b=he(()=>Nr(g,p).filter(A=>A.kind!=="user"),[g,p]),y=I(null),x=I(!0);if(ue(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),_(()=>{u||wc()},[u]),!u)return null;let S=dd[u.status],v=ki(Co(u,m));return a(Ua.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(T0,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(ja,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${kt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:wc,type:"button",children:a(D,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;x.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...p0(b,i),!p&&u.summary&&!b.some(A=>A.kind==="assistant")?a(Bn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(ja,{model:u.model,status:u.status}),a("span",{children:[S,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(W,{onClick:s(()=>{Kc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(W,{onClick:wc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(_0,"HelperPanel");function pd(e,t){let n=Ze(xn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return ve(th,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(pd,"useAssetInfo");function I0(e,t){let n=Ze(xn),r=pp(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>up(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(I0,"useImages");var qf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],JN=["Right","Left","Up","Down"],ZN=/^(.*?)\s*\b(right|left|up|down)$/i,fd=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function D0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>qf.some(([u])=>u===d.kind)).map(d=>i(fd(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...qf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(D0,"pieceSections");function md(e){let t=[];for(let n of e){let r=n.name.match(ZN),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(md,"spriteStates");var hd=s(e=>JN.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Ai=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function O0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(O0,"livelyState");var G0=s(e=>qf.find(([t])=>t===e)?.[1]??null,"sectionName");function L0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(L0,"isCurrent");var fs=Dt(()=>{}),F0=[1,2,3,4,6,8,12,16],gd=s(e=>F0.find(t=>t>e)??16,"zoomIn"),bd=s(e=>[...F0].reverse().find(t=>t<e)??1,"zoomOut");function z0(e){let[t,n]=R({width:0,height:0});return ue(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Mt(o,r)},[]),t}s(z0,"useBoxSize");function U0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(U0,"fitScale");function j0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Hy,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(j0,"ImageStage");function Si({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ue(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let b=Ao(e,i);l&&(m.globalAlpha=.28,_r(m,b,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),_r(m,b,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(Si,"SpriteFrameCanvas");function XN({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(bd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(gd(e)),"onClick"),type:"button",children:"+"})]})}s(XN,
"ZoomControl");function q0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=I(null);return _(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?gd(o):bd(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(XN,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Pe} is working on it`})]}):null]})}s(q0,"StageViewport");function ms(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(ms,"useInList");function eK({piece:e}){let{asset:t}=Qt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Pt(e.path)})}s(eK,"PieceName");function Wf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(xi,{asset:e}):null})}s(Wf,"PieceThumb");function tK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=ms();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Wf,{near:l||
t,piece:e}),l||t?a(eK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Pt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(tK,"P\
ieceRow");function nK({sprite:e,state:t,position:n}){let r=Ai(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Si,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(nK,"StateRow");function W0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
tK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(nK,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(W0,"PieceList");var Hf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],rK=["all","new","noted"],oK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],H0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),$0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function sK(e,t,n){let r=(e||[]).filter(o=>Hf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(Hf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(sK,"artFilters");function Y0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(Y0,"artMarks");function iK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:oK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(iK,"ArtRail");function V0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=ms(),l=Ze(fs),c=fd(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(xi,{asset:c}):null,...Y0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(V0,"ArtTile");function aK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=Ai(e,hd(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Si,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(aK,"StateTile");function lK({asset:e,awake:t}){let n=Ze(fs),r=fd(e),
[o,i]=R(t);t&&!o&&i(!0);let l=pd(o?e.path:null,e.modifiedAt),{asset:c}=Qt(t?r.path:null,r.version),d=us(c?.dataUrl,c),u=l?.sprite??null,p=he(()=>md(Jc(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(b=>b.frames.length>1)),h=Df(m,bi(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>a(aK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},b)):a(V0,{asset:e,awake:t})})}s(lK,"SpriteSet");function cK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=ms();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...Y0({fresh:n,noted:r})]},"name"),i?a(lK,{asset:e,awake:t},"states"):null]})}s(cK,"SpriteRow");function Q0({game:e,notes:t,
since:n}){let r=yi(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=ms(()=>null),d=I(null),u=sK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(iK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Hf.
flatMap(([h,g])=>{let b=u[o].filter(y=>y.kind===h);return b.length?[rK.includes(o)?a("small",{children:g},`h:${h}`):null,...b.map(y=>a(h==="sprite"?cK:V0,m(y),y.path))]:[]})})]}):null]})}s(Q0,"ArtCard");function J0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(J0,"Screen");function rr(e,t=!1){return!!(e?.webExport&&Ul(e)||t&&e?.rom)}s(rr,"canPlayInBuild");function dK({game:e}){let[t,n]=br(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(J0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(dK,"PlayScreen");function hs({game:e,state:t,onPlay:n,compact:r=!1}){let o=t==="ready",i=o?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"p\
lay",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"});return r?a("div",{className:`cs-b-pc compact ${t}`,children:i}):f("div",{className:`cs-b-pc ${t}`,
children:[a("button",{"aria-label":o?`Play ${e?.title??"the game"}`:void 0,className:"cs-b-pc-screen",disabled:!o,onClick:n,tabIndex:-1,type:"button",children:a(dK,{game:e})}),i]})}s(hs,"PlayCard");var uK={done:"Done",now:"Building",next:"Next"};function pK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?en(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(pK,"doing");function fK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Yo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[rr(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(no,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(fK,"Ready");function Z0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(fK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:pK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:uK[u.state]})]},p))})]})}s(Z0,"BuildProgress");var mK={...la,"D-pad":["←","↑","↓","→"]},hK="ABCDEFGHIJKL",X0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),ev=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function gK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:X0(mK[t.button]??[])}),a("td",{children:X0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(gK,"Controls");function bK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),ev("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?ev("Controls",a(gK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(bK,"BriefCard");function xK({stage:e,option:t}){return e==="cover"?a(Wt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(xK,"Picture");function yK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:Eo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(xK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:hK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(yK,"OptionsCard");function vK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Eo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),Eo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(vK,"SkipDialog");function tv({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Eo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(vK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(tv,"ReviewBar");function $f({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s($f,"LevelCard");function nv({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(bK,{brief:c}):null:l==="art"?a(Q0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a($f,{tuning:c.tuning}):null:c.options?.length?a(yK,{onPick:wi.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(nv,"StageCard");function rv({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(rv,"PlanTail");var wK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function ov({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=I(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(wK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(ov,"QuestionForm");function kK(e,t,n){let r=wi.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${Eo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${rd}${o}. Skip the rest of the reviews and build the\
 game.`:`${rd}${o}.`}s(kK,"approvalMessage");var AK=150;function SK(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=he(()=>({key:i,seq:0}),[i]),c=I(null);ue(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?Zn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},AK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(SK,"usePlan");function sv({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=SK(u,p,u&&p?r?.items?.length??0:0),[g,b]=R(!1),[y,x]=R(
null),[S,v]=R({}),A=m?.shown??null;_(()=>{x(null),v({})},[A]),_(()=>{u&&!p&&c()},[p]);let k=m,w=k&&wi.includes(A)?k.cards[A]?.options??[]:[],N=!!(k&&A)&&!p,K=Object.keys(S).length,E=N&&A==="art",C=N&&
A==="level"?k.cards.level?.tuning??[]:null,P=he(()=>C?.length?a($f,{tuning:C}):null,[C]),G=k&&N&&!k.building?$0(r?.items):null,M=he(()=>{if(!k)return null;let U=null;return k.building?U=a(Z0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):N&&!(l&&C?.length)&&(U=a(nv,{game:t,notes:S,onPick:x,pick:y,plan:k,since:G})),U?a(rv,{children:U},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,N,l,C,S,y,G,A]),B=he(()=>({aside:P,tail:M}),[P,M]);if(!k)return null;let T=s(async U=>{let L=await Zn({action:"approve",...u,pick:y,rest:U,review:k.review,stage:A}).catch(()=>null);L?.ok?o(kK(k,y,U)):
F.notify({kind:"error",message:L?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(ov,{onSend:s(U=>{o(U)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:E?S:null,onNotes:E?v:null,placeholder:N?"Or say what to change…":null,review:N?a(tv,{notes:K,onApprove:s(U=>{T(U)},"onApprove"),onNotes:s(()=>{o(H0(S)),v({})},"onNotes"),plan:k,ready:!w.
length||y!=null}):null,sheet:a(c0,{plan:k}),track:a(l0,{onWork:s(()=>b(!g),"onWork"),plan:k,work:g}),quiet:!g,view:B}}s(sv,"usePlanSession");var EK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Yf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Yf,"targetKind");function xd(e,t){let n=Yf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":EK[n]??"Part of the screen"}s(xd,"targetLabel");function iv(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(iv,"targetRect");function av(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:De((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(At.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(At.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(At.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(At.MARK_REMOVE,{id:o}),"remove")}}s(av,"useA\
nnotate");function lv(e){let t=iv(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(lv,"markPosition");function CK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Yf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(CK,"markDetail");async function cv({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await hr(t,d.image)),!!l())){if(!i()){c(p);return}NK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(cv,"sendMarks");function NK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${xd(p.
name,p.role)}`,image:p.image,detail:CK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Xc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(NK,"attachMarks");function Vf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=I(null),u=I(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return kr(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(Xs)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):rc(m,m.currentTarget,Xs),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(D,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(D,{name:"check",size:12}):null]},m.id))}):null]})}s(Vf,"BarMenu");function Or({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Or,"BarButton");function dv({onShowKeys:e,prefs:t,
setPrefs:n,skins:r,finish:o,fits:i,frame:l,ready:c,onAsk:d,onAnnotate:u,onShot:p,onMore:m,onFull:h,onClose:g}){let b=r.find(y=>y.id===o);return f("div",{className:"cs-ip-bar",children:[e?a(Or,{icon:"r\
ecord-keys",label:"Show controls",onClick:e}):null,t.view==="device"&&b?a(Vf,{icon:"symbol-color",items:r.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===b.id})),label:"Chromatic finish",
onPick:s(y=>n({finish:y}),"onPick"),text:b.name}):null,a(Or,{disabled:!c,icon:l.muted?"mute":"unmute",label:l.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>l.press("sound"),"onClick")}),a(Or,
{disabled:!c,icon:l.paused?"play":"debug-pause",label:l.paused?"Resume":"Pause",local:!0,onClick:s(()=>l.press("play"),"onClick")}),l.recording?a(Or,{icon:"debug-stop",label:"Stop recording",onClick:s(
()=>m("record"),"onClick")}):null,a(Vf,{disabled:!c,icon:"ellipsis",items:[{id:"view",icon:"device-mobile",label:t.view==="screen"?"Show the Chromatic around the game":"Screen only"},...t.view==="devi\
ce"?[]:Zr.map(y=>({id:y,checked:t.scale===y,disabled:!i.includes(y),label:Gl(y)})),{id:"annotate",icon:"inspect",label:"Annotate"},{id:"shot",icon:"device-camera",label:"Screenshot"},{id:"ask",icon:"c\
omment-discussion",label:`Ask ${Pe}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:l.recording?"debug-stop":"record",label:l.recording?"Stop recording":"Record a vide\
o"}],label:"More",onPick:s(y=>{Zr.includes(y)?n({scale:y}):y==="view"?n({view:t.view==="device"?"screen":"device"}):y==="annotate"?u():y==="shot"?p():y==="ask"?d():m(y)},"onPick")}),a(Or,{disabled:!c,
icon:"screen-full",label:"Full screen",local:!0,onClick:h}),a(Or,{icon:"close",label:"Close the game",local:!0,onClick:g})]})}s(dv,"ControlBar");function uv({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Or,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Or,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(uv,"AnnotateBar");function KK({mark:e,onColor:t}){let n=I(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(KK,"Colors");function RK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:xd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:lv(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(KK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(RK,"MarkCard");function pv({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(RK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Pe}. Change its colours here to try them on the frozen frame.`})]})}s(
pv,"AnnotatePanel");var BK=12,fv=s(e=>String(e).trim().toLowerCase(),"keyOf"),MK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},mv={failed:0,untested:1,review:1,todo:2};function PK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:fv(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${fv(o.id)}`,text:is(o),state:MK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>mv[o.state]-mv[i.state])}s(PK,"reportChecks");var Qf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function hv(e,t,n={}){
let r=n[t]??Qf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of PK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(hv,"checklist");function gv(e,t,n,r){let o=e[t]??Qf(),i={...o.ticks};return r?i[n]=!0:delete i[n],xv(
{...e,[t]:{...o,ticks:i}})}s(gv,"withTick");function bv(e,t,n,r){let o=e[t]??Qf(),i={...o.ticks};return delete i[n],xv({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(bv,"withReport");function xv(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,BK).map(n=>[n,e[n]]))}s(xv,"trim");function yv(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(yv,"promptFor");function vv(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(vv,"messageFor");var wv="playtest",TK=40,kv=s(e=>{let t=e.storage.get(wv,null);return t&&typeof t=="object"?t:{}},"readAll"),Gr=new Map,Jf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function Av(e,t,n){for(let[
r,o]of[...Gr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Gr.delete(r),Gr.set(Jf(e,t,n,d,u),o))}}s(Av,"bindPlaytest");function _K(e){let t=Gr.get(e)??xe({entries:[],sending:!1});return Gr.delete(
e),Gr.set(e,t),Gr.size>6&&Gr.delete(Gr.keys().next().value),t}s(_K,"sessionFor");function IK(e,t,n,r){let o=kv(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?gv(i,n,c.key,!0):bv(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(wv,Object.fromEntries([...l.slice(-(TK-1)),[t,i]]))}s(IK,"remember");function Sv({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>_K(o)),{entries:u,sending:p}=oe(d),m=I(!1);_(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=kv(e)[t.id],
b=he(()=>hv(r,n,n?g:{}),[r,n,g]),y=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),x=s((v,A)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);A?w.set(v,A):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let v=c.current,A=s(()=>m.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[K,E]of h.entries()){if(!E.image)continue;if(!A())return!1;let{path:C,failure:P}=await hr(t,E.image);if(!C)return F.notify({kind:"warning",message:"Could not attach frame: "+P}),!1;let G="F\
rame "+(K+1);k.push({path:C,name:G,image:E.image,detail:G+" for item "+(K+1)+": "+C})}if(!A())return!1;let w=vv(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&IK(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:b,pending:y,update:x,drafts:new Map(u),sending:p,send:S}}s(Sv,"usePlaytest");var qa=s((e,t)=>({x:Math.max(0,Math.min(Ho-1,Math.floor(e))),y:Math.max(0,Math.min(Pn-1,Math.floor(t)))}),"position");function Zf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Ho*100+"%",top:(e.y+.5)/Pn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Zf,"Pin");function Ev({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??qa(80,72);r(qa(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??qa(80,72):qa(Ho*(c.clientX-d.left)/d.width,Pn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Zf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:qa(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(Ev,"PinEditor");var or={key:null,text:"Report issue"},Cv={text:"",image:"",pin:null},DK=s(e=>e.state!=="done"&&e.state!=="reported","available");function Nv({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Zf,{point:e.pin})]}):null}s(Nv,"Thumbnail");function OK({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(We,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Nv,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??or),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(D,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}s(OK,"Review");function GK({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(DK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(GK,"CheckList");function Kv(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:b,update:y,send:x,sending:S}=Sv(e),[v,A]=R("question"),[k,w]=R(null),[N,K]=R(!1),E=I(null),[C,P]=R(!1),G=I(null),M=I(null),B=b.filter(re=>!h.get(re.key)?.text.trim()),T=k??B[0]??
b[0]??or,U=T===or,L=h.get(T.key)??Cv,O=U?{text:or.text,replies:[]}:yv(T,o),q=v==="review"&&m.length>0,H=v==="list"||!q&&!k&&!b.length&&g.length>0,j=b.findIndex(re=>re.key===T.key),ie=!N&&!U&&b.slice(j+
1).find(re=>!h.get(re.key)?.text.trim()),Y=m.length,V=S||C,ee=c&&U&&!H&&!q;ue(()=>{ee&&(E.current=h.get(null))},[ee]);let te=s((re,le=!1)=>{w(re),K(le),A("question"),d(!0)},"select"),ne=s(()=>{A("revi\
ew"),d(!0)},"showReview"),me=s(re=>{w(T);let le={item:U?null:T,question:O.text,...L,...re},we=le.choice==="Other"?"":le.choice;le.text=[we,le.note?.trim()].filter(Boolean).join(" · "),y(T.key,le)},"c\
hange"),ce=s(()=>{ie?te(ie):Y?ne():(w(null),d(!1))},"next"),z=s(async(re,le=T)=>{let we=u.current,Le=h.get(le.key);P(!0);try{let Ve=re&&Le?.image||await t.snap();if(!we||u.current!==we)return;if(!Ve){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Oe=s(Ke=>y(le.key,{...Cv,item:le===or?null:le,question:le===or?or.text:O.text,...Le,image:Ve,pin:Ke}),"apply");w(le),
re?l({image:Ve,pin:Le?.pin,apply:Oe}):Oe(null)}finally{P(!1)}},"capture"),J=s(()=>{te(or),n&&!h.get(null)?.image&&z(!1,or)},"reportIssue"),se=s(()=>{y(null,E.current),w(null),N?ne():d(!1)},"cancelIssu\
e"),Ne=s(async()=>{await x()&&(w(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!M.current)return;let re=M.current,le=re.closest(".cs-ip"),we=re.closest(".cs-b-tx"),Le=le.offsetHeight;return Mt(Ve=>{
let Oe=le.offsetHeight-Le;if(Le=le.offsetHeight,!Ve.some(Ke=>Ke.target===re)){if(Oe<=0)return;let Ke=re.getBoundingClientRect(),ae=we.getBoundingClientRect();if(Ke.top-Oe>=ae.bottom||Ke.bottom-Oe<=ae.
top)return}re.scrollIntoView?.({block:"nearest"})},re,le)},[c]);let Be=U||L.choice==="Other"||L.addNote||L.image||N;_(()=>{c&&Be&&!V&&!q&&!H&&G.current?.focus()},[c,Be,V,q,H,T.key]);let He=Y?f("button",
{type:"button",className:"cs-b-link",onClick:ne,children:[a(D,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>te(null),children:[a(D,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),He,f("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:J,children:[a(D,{name:"flag",size:14}),"Report issue"]})]});
let ge=s(()=>{B.length?te(B[0]):g.length?A("list"):d(!1)},"back"),de=s(re=>{y(re.item?.key??null,null),Y===1&&te(re.item??or)},"remove");return f("fieldset",{ref:M,className:"cs-pt-panel",disabled:V,"\
aria-label":"Playtest",children:[f("div",{className:"cs-pc-heading",children:[a(D,{name:"checklist",size:15}),a("b",{children:q?"Review feedback":H?"All checks":U?"Report issue":"Playtest"}),q&&r?f("s\
pan",{className:"cs-b-bn",children:["Build #",r]}):null,!H&&!q&&j>=0?f("span",{className:"cs-pt-progress",children:[j+1," / ",b.length]}):null,a("span",{className:"cs-grow"}),a("button",{type:"button",
className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(D,{name:"chevron-right",size:14})})]}),q?a(OK,{answers:m,edit:re=>te(re,!0),remove:de,send:Ne,enabled:p,back:ge}):H?
a(GK,{items:g,choose:re=>te(re)}):f(We,{children:[U?null:f(We,{children:[a("div",{className:"cs-pt-question",children:O.text}),a("div",{className:"cs-pt-options",children:[...O.replies,"Other"].map((re,le)=>a(
"button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===re,onClick:()=>me({choice:re,outcome:re==="Other"?null:le===0?"works":"issue"}),children:re},re))})]}),Be?f("div",{className:"\
cs-pt-entry",children:[a(Nv,{answer:L}),a("textarea",{ref:G,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:re=>me({note:re.target.value,addNote:!0})}),
L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>me({image:"",pin:null}),children:a(D,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-ro\
w",children:[U?a("button",{type:"button",className:"cs-ip-btn",onClick:se,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Clear"}):a("but\
ton",{type:"button",className:"cs-ip-btn",onClick:ce,children:"Skip"}),a("span",{className:"cs-grow"}),!U||L.text.trim()?a("button",{type:"button",className:"cs-b-pm-btn go",disabled:!L.text.trim(),onClick:ce,
children:ie||!L.text.trim()?"Next":"Review"}):null]}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{z(!0)},children:[a(D,{name:"loca\
tion",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{z(!1)},children:a(D,{name:"device-camer\
a",size:14})}),!Be&&L.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>me({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null]})]}),!q&&!U&&!H?f("div",{className:"c\
s-pt-row",children:[f("button",{type:"button",className:"cs-b-link",onClick:()=>A("list"),children:["All checks (",g.length,")"]}),He]}):null,H&&He,!q&&(!U||H)?f("button",{type:"button",className:"cs-\
ip-btn cs-pt-issue",onClick:J,children:[a(D,{name:"flag",size:14}),"Report issue"]}):null]})}s(Kv,"PlaytestPanel");var LK=["Left","Up","Down","Right"],FK=["A","B","Start","Select"];function zK(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of LK){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===la[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...FK.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(zK,"rows");function Rv({controls:e,bindings:t=la,frameRef:n,active:r,onHide:o}){
let[i,l]=R(!1),[c,d]=R([]);_(()=>{if(!r){d([]);return}let h=s(g=>{if(!n.current||g.source!==n.current.contentWindow)return;let b=g.data;b?.cs===Vt.KEYS&&Array.isArray(b.keys)&&d(b.keys.slice(0,12)),b?.
cs===Vt.LISTENING&&d([])},"listen");return window.addEventListener("message",h),()=>window.removeEventListener("message",h)},[r,n]);let u=zK(e,t),p=u.filter(h=>h.label),m=p.length>0&&!i;return f("asid\
e",{className:"cs-pc","aria-label":"PC controls",children:[f("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"Controls",a("span",{className:"cs-grow"}),a("button",{type:"b\
utton",className:"cs-ip-btn","aria-label":"Hide controls",onClick:o,children:a(D,{name:"chevron-left",size:14})})]}),(m?p:u).map(({label:h,button:g,keys:b,pad:y})=>f("div",{className:"cs-pc-row",children:[
f("div",{className:"cs-pc-name",title:g,children:[h||g,!m&&h&&h!==g?a("span",{children:g}):null]}),a("div",{className:"cs-pc-caps",children:b.map(x=>a("div",{className:y?"cs-pc-pad":"",children:x.map(
S=>a("kbd",{className:r&&c.includes(S)?"held":"",children:S},S))},x[0]))})]},g)),p.length?f("button",{type:"button",className:"cs-b-link","aria-expanded":i,onClick:()=>l(!i),children:[i?"Game controls":
"All keys",a(D,{name:i?"chevron-up":"chevron-right",size:12})]}):null]})}s(Rv,"PcControls");async function UK({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await hr(e,n);o()&&(i?Xc(t,[{key:i,path:i,name:"this frame"}],r):(ri(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(UK,"attachFrame");async function Bv({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await UK({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(Bv,"askAboutMoment");var jK=300,qK=220,WK=168,HK=216,yd=16,Mv=40,Pv=40,$K=.74;function YK(e,t,n){let[r,o]=R({width:0,height:Pn,viewport:0});return ue(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(
".cs-ip-game");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:$K));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.
getBoundingClientRect().bottom),b=c.clientHeight-g-h-2*yd-Pv-Mv,y=Math.min(m,2*Pn);m=Math.max(y,Math.min(b,4*Pn))}o({width:i.clientWidth,height:m,viewport:c.clientHeight})},"measure"),p=Mt(u,i,d,l,c);
return window.addEventListener("resize",u),u(),()=>{p?.(),window.removeEventListener("resize",u)}},[t,n]),r}s(YK,"useRoom");function VK(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.
fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(VK,"useFullScreen");function Ei({ctx:e,game:t,
stored:n,note:r,report:o,build:i,delivery:l,onSend:c,onClose:d,onFrame:u}){let p=`build:${t.id}`,m=oe(Yt),h=m===p,g=Ze(El);_(()=>{(m===null||m==="page")&&qt(p)},[m,p]),_(()=>()=>Sn(p),[p]);let[b,y]=R(
0),[x,S]=ta(e),v=g(),A=Ze(Hs)&&v,{key:k,actionsReady:w,canUseBackend:N}=Ze(yr),{player:K,opened:E}=Qo({scope:"build",id:t.id,reload:b,game:t,queryFn:Cl(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:k}),
C=I(null),P=I(null),G=De(ct=>{P.current=ct,u(ct)},[u]),M=I(null),B=`${E}:${K.data?.buildId??K.data?.romSha256}`,T=h&&K.data?.url?`${B}:${K.data.url}`:null,U=I([]);_(()=>{let ct=U.current.filter(Ct=>Ct.
frame===P.current);if(U.current=A?[]:ct,A)for(let Ct of ct)Ct.submit()},[T,A]);let[L,O]=R(null),q=L&&L.frame===T&&h?L:null,H=Yn({ctx:e,frameKey:T,frameRef:P,scopeRef:C,visible:h&&!q}),j=av(H),{aside:ie}=Ze(
vi),Y=!!(o?.checks?.length||o?.untested?.length||o?.tested?.length),[V,ee]=R(()=>!ie&&x.panel&&Y),[te,ne]=R(!0),[me,ce]=R(!1),z=!!(K.data?.url&&h&&V&&!q&&!j.active),J=YK(C,z,x.view),se=VK(M),Ne=!!ie&&
!j.active&&!V,Be=Math.max(WK,Math.min(HK,Math.floor(J.width*.2))),He=j.active?0:Ne?qK:te?Be:0,ge=j.active?jK:z?Be:0,de=J.width<He+ge+320+2*yd,re=Jf(k,t.id,n,i?.n,K.data?.buildId??K.data?.romSha256),le=I(
x.panel);_(()=>{le.current!==x.panel&&(le.current=x.panel,ee(x.panel))},[x.panel]),_(()=>O(null),[T,re]),_(()=>{if(!j.active)return;let ct=s(Ct=>{Ct.key==="Escape"&&!Ct.target?.closest?.("textarea, in\
put")&&j.cancel()},"escape");return window.addEventListener("keydown",ct),()=>window.removeEventListener("keydown",ct)},[j.active]);let we=K.data?.skins??[],Le=I(null),Ve=s(ct=>we.some(Ct=>Ct.id===ct),
"has"),Oe=Le.current?.frame===T?Le.current.id:null,Ke=Ve(x.finish)?x.finish:Oe??K.data?.skin??"";Ve(Ke)&&(Le.current={frame:T,id:Ke});let ae=he(()=>`view=${x.view}&color=${Ke}`,[T]),ye=!!K.data?.url&&
H.frame.ready,Fe=t.state==="ready"&&t.rom?.sha256&&t.rom.sha256===K.data?.romSha256&&jl(t)===(K.data.buildId??K.data.romSha256),Me=h&&ye&&w&&A&&!H.frame.paused&&!q&&!j.active,qe=oe(gr)[t.id],be=l?.gameId===
t.id&&l.at===t.presentedAt&&(!qe||qe.t===l.at)&&Fe&&t.imageVersion!==void 0?t:null,nt=gn(be,Me),Ce=ia({ctx:e,frameKey:T,frameRef:P,snap:H.snap,canUseBackend:N,gameId:nt&&!nt.thumb?be.id:null,playing:Me}),
_t=s(()=>{H.send(At.VIEW,{view:x.view}),H.send(At.FINISH,{id:Ke})},"sync");_(()=>{ye&&_t()},[ye,x.view,Ke]);let It=de?0:He+ge,wt=J.viewport-Mv-2*yd-Pv,Qe=se?{width:screen.width,height:screen.height}:{
width:Math.max(160,J.width-It-2*yd),height:Math.max(Pn,J.height)},X=xg(x.view,x.scale,Qe);_(()=>{Ne&&C.current?.scrollIntoView?.({block:"end"})},[Ne,X.height]);let Ue={onAsk:s(()=>{Bv({bridge:H,game:t,
stored:n,canUseBackend:N})},"onAsk"),onAnnotate:j.start,onShot:s(()=>H.press("screenshot"),"onShot")},st=s(async()=>{let ct=P.current;if(ct){ce(!0);try{await cv({bridge:H,build:i?.n??null,game:t,notes:j.
notes,stored:n,canUseBackend:N,sameFrame:s(()=>P.current===ct,"sameFrame"),defer:s(Ct=>U.current.push({frame:ct,submit:Ct}),"defer")})}finally{ce(!1)}}},"done"),Xe=te&&!j.active?a(Rv,{controls:t.card?.
controls,bindings:H.frame.buttons,frameRef:P,active:ye&&!q&&!H.frame.paused,onHide:s(()=>ne(!1),"onHide")},B):null,Rt=Ne?f("div",{className:"cs-ip-aside",children:[Xe,ie]}):Xe,un=K.data?.url&&a(Kv,{bridge:H,
build:i?.n,canUseBackend:N,ctx:e,enabled:A&&ye,frameRef:P,game:t,note:r,onSend:c,open:V,ready:ye,report:o,sessionKey:re,setOpen:ee,onPin:s(ct=>O({...ct,frame:T}),"onPin")},re),fe=j.active?a(uv,{busy:me,
count:j.marks.length,onCancel:j.cancel,onDone:s(()=>{st()},"onDone"),title:t.title}):a(dv,{...Ue,fits:X.fits,finish:Ke,frame:H.frame,onShowKeys:te?null:()=>ne(!0),onClose:d,onFull:s(()=>{M.current?.requestFullscreen?.()?.
catch?.(()=>{})},"onFull"),onMore:s(ct=>ct==="restart"?H.press("restart"):H.press("record-video"),"onMore"),prefs:x,ready:ye,setPrefs:S,skins:we}),Je=h?f("div",{className:q?"cs-ip-stage marking":"cs-i\
p-stage",children:[a(In,{game:t,onRefresh:s(()=>y(ct=>ct+1),"onRefresh"),player:K,refreshing:K.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:q?!0:void 0,ref:M,children:a("div",
{className:"cs-ip-fit",style:{width:`${X.width}px`,height:`${X.height}px`},children:a(Dn,{ctx:e,frameKey:B,frameRef:G,game:t,onLoad:Ce,player:K,query:ae,ready:ye,visible:!0})})}),q?a(Ev,{capture:q,cancel:s(
()=>O(null),"cancel")}):null]}):a(xr,{onBring:s(()=>qt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${de?" narrow":""}${z?" testing":""}`,
ref:C,children:[j.active?fe:null,f("div",{className:"cs-ip-body",style:{"--cs-ip-rail":`${Be}px`,"--cs-ip-height":`${X.height}px`,"--cs-ip-below":`${Math.max(180,wt-X.height)}px`},children:[Rt,f("div",
{className:"cs-ip-game",children:[Je,q||j.active?null:fe]}),j.active?a(pv,{annotate:j,layout:de?"tabs":"side"}):null,a("div",{className:"cs-ip-feedback",hidden:!!(q||j.active||!h||!un),children:un})]})]})}
s(Ei,"InlinePlayer");var QK=new Set(["project_create","project_create_blank","project_select"]);function Tv(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(QK.has(Gt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(Tv,"rootOf");var vd=/\s*\((recommended|suggested)\)\s*$/i;function JK({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(b=>o[b.qid]),m=s((b,y)=>i(x=>({...x,[b]:y})),"pick"),h=I(null);_(()=>{let b=s(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let S=Number(y.key),v=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(v?.choices)?v.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),m(v.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[o]);let g=s(async()=>{u(!0);try{await cf(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,S)=>{let v=vd.test(x),A=x.replace(vd,"");return f("button",{"aria-pressed":o[b.qid]===x,className:"\
cs-b-choice",onClick:s(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(x=>{let S=x.target.value;c(v=>({...v,[b.qid]:S})),m(b.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(W,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Pe} is waiting for you`}),a(W,{onClick:s(()=>tr(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(JK,"BuildQuestions");function _v({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ka[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Pe} needs your OK`:`${Pe} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(W,
{onClick:s(()=>{cf(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ka[i]},i)),a("span",{className:"cs-grow"}),a(W,{onClick:s(()=>tr(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(JK,{item:t,stored:e})]})}s(_v,"BuildPromptCard");function Iv({chat:e,onStop:t}){let n=Tn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Pe} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Pe} is ${en(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Pe} is writing`:e.activity==="compacting"?`${Pe} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Pe} is getting the next step ready`:`${Pe} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Pe} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:ra(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(W,{onClick:s(()=>tr(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(W,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(Iv,"BuildStatus");function Dv(e,t,n){return _(()=>{t&&n&&Jp(e,t)},[t,n,e.workspace]),(r,o,i,l)=>{let c=Ee.get()[t];return St()?!1:l?.onAccepted&&c?.runtime&&(os(c)||c.busy&&!c.lost?.length)?Qb(e,t,r,i,l.onAccepted):t?Rr(
t,r,o,i,l):!1}}s(Dv,"useReplyQueue");function Ov(e){return e?.runtime&&ut()&&!e.opening&&!e.lost?.length&&!e.resuming&&!e.delivering&&e.outbox?.connection===Bt()&&!St()}s(Ov,"ready");function Xf(e,t){
return!e?.outbox?.rows.includes(t)||e.lost?.length?!1:e.busy?!t.retry:e.heldPick||e.queued?.length?!1:t.uncertain||t.retry&&os(e)===t}s(Xf,"canSendNow");async function Gv(e,t){let n=Ee.get()[e];if(!Ov(
n)||!Xf(n,t))return;if(!n.busy)return Lv(e,t);let r={...t,uncertain:!0},o=n.outbox.rows.map(u=>u===t?r:u),i=n.items.length;if(!ho(e,o,u=>({...u,delivering:r})))return;let l;try{l=await pt("session.ste\
er",{session_id:n.runtime,text:fc(t.text,t.attachments)})}catch(u){["session_idle","stale_generation","execution_not_ready","unsupported_control"].includes(u?.data?.reason)&&(l={delivered:!1})}let c=Ee.
get()[e];if(c?.delivering!==r)return;let d=c.outbox.rows;if(l?.status==="queued"){if(c.openId!==n.openId)return wd(e,r,c.items);let u={...t,kind:"user",followup:!0,at:Date.now()},p=c.items.findIndex((h,g)=>g>=
i&&h.kind==="end"),m=[...c.items];m.splice(p<0?m.length:p,0,u),wd(e,r,m);return}else l?.delivered===!1?(ho(e,d.map(u=>u===r?{...t,uncertain:!1}:u)),F.notify({kind:"warning",message:"Could not send now\
. Message still queued."})):F.notify({kind:"warning",message:"Delivery unconfirmed. Check the conversation before retrying."});_e(e,u=>({...u,delivering:null}))}s(Gv,"sendQueued");function wd(e,t,n){let{
outbox:r}=Ee.get()[e],o=r.rows.filter(l=>l!==t),i=s(l=>({...l,items:n,delivering:l.delivering===t?null:l.delivering}),"finish");ho(e,o,i)||_e(e,l=>i({...l,outbox:{...r,rows:o}}))}s(wd,"finishDelivery");
async function Lv(e,t){let n=Ee.get()[e];if(n.heldPick||n.queued?.length)return;let r={...t,retry:!0,uncertain:!1},o=n.outbox.rows.map(c=>c===t?r:c);if(!ho(e,o,c=>({...c,delivering:r})))return;let i=await Rr(
e,t.text,t.text,t.attachments,{mustLand:!0,queuedReply:r}),l=Ee.get()[e];l?.delivering===r&&(i?wd(e,r,l.items):_e(e,c=>({...c,delivering:null})))}s(Lv,"deliver");function Fv(){let e=s(()=>{for(let r of Object.
keys(Ee.get())){let o=Ee.get()[r];if(!o.outbox?.rows.length||o.outbox.connection!==Bt())continue;let i=os(o);if(i?.retry&&o.admissions?.includes(i.submission)){wd(r,i,o.items);continue}if(!Ov(o)||o.busy||
o.queued?.length||o.heldPick)continue;let[l]=si(o);l&&Lv(r,l)}},"drain"),t=Ee.listen(e),n=Js.listen(e);return()=>{t(),n()}}s(Fv,"watchQueue");function ZK(e,t){return t.uncertain&&e.delivering!==t?"Delivery unconfirmed":t.retry?"Waiting for retry":e.lost?.length?"Waiting · sent when you continue":`Queued · ${Pe} reads this when it finishes`}
s(ZK,"label");function zv({chat:e,stored:t,item:n}){let r=Xo(),o=e.delivering===n,i=!!(r||e.delivering||!e.runtime||e.opening);return f("div",{className:"cs-b-user queued",children:[f("div",{className:"\
cs-b-qlabel",children:[a("span",{children:ZK(e,n)}),Xf(e,n)&&a("button",{type:"button",disabled:i,onClick:()=>{Gv(t,n)},children:o?"Sending…":n.uncertain||n.retry?"Try again":"Send now"}),n.uncertain&&
!o&&a("button",{type:"button",disabled:i,onClick:()=>Xb(t,n),children:"Dismiss"})]}),n.attachments?.length>0&&a("div",{className:"cs-b-chips",children:n.attachments.map(l=>a(hi,{item:l},Xn(l)))}),a("s\
pan",{children:n.text})]})}s(zv,"QueuedReply");var XK=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Uv(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(Uv,"firstVisibleTurn");function jv(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(XK)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(jv,"placeFromTurns");function qv(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return jv(r,Uv(r,t),t,n)}s(qv,"readingPlace");var Wa=new Map;function Wv(e,t,n){if(n)return Wa.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=Uv(i,r);return e&&l?Wa.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Wa.delete(e),jv(i,l,r,o)}s(Wv,"trackScrollPlace");function em(e,t,n){let r=t.findIndex(o=>o.key===Wa.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(em,"placeLimit");function Hv(e,t){let n=Wa.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(Hv,"returnToPlace");function $v(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s($v,"firstSend");function Yv(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(Yv,"settleEntries");var e2={added:"+",changed:"~",removed:"−"};function Vv(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(fi(r)?r:mi(t,r));return o?{path:o,version:n,kind:Ir(o),step:e.text}:null}s(Vv,"changeImage");
function Qv(e,t){let n=sd(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Vv(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&zf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Pt(p),unlisted:!0,image:Vv({asset:p,text:Pt(p)},t,c)}))],edited:l,primary:i}}s(Qv,"buildCardArt");function t2({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=oo(t?e:null,c),p=oo(e,d),m=Ze(xn),[h,g]=R(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
x=o&&!b&&/cover\.png$/i.test(e),S=s(async()=>{g("busy");try{let k=await ve(nh,{path:e,root:m,version:u.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");Yl(e,k.path),
g("undone")}catch(k){g(null),F.notify({kind:"error",message:`Could not undo ${y}: ${Re(k).message}`})}},"undo"),v=s((k,w,N)=>a("button",{"aria-label":b?`Look closer at ${w.toLowerCase()} version of ${y}`:
`Look closer at ${y}`,className:x?"cs-b-ba-side now cover":N?"cs-b-ba-side now":"cs-b-ba-side",onClick:s(K=>i?.({path:e,version:N?d:c,kind:Ir(e),step:w},K.currentTarget),"onClick"),type:"button",children:a(
So,{loaded:k})}),"side"),A=b&&r&&h!=="kept";return f("div",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?v(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"\
cs-b-ba-arrow",children:"→"}):null,v(p.asset,b?"After":y,!0),b||x?null:a("span",{className:"cs-b-ba-cap",children:y}),A&&h!=="undone"?a(W,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"\
sm",variant:"outline",children:"Keep"}):null,A&&h!=="undone"?a(W,{disabled:h==="busy",onClick:s(()=>{S()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),A&&h===
"undone"?f("div",{className:"cs-row",children:[a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(W,{onClick:s(()=>l?.(`I put back the earl\
ier version of ${Pt(e)}. Please build the game again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(t2,"BeforeAfter");function Jv({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[
a("span",{"aria-hidden":!0,className:"cs-b-bc-mark",children:e2[e.kind]??"~"}),e.image?a(La,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(Jv,"ChangeRow");function n2({change:e,
onOpen:t}){let{state:n}=oo(e.image.path,e.image.version);return n==="none"?null:a(Jv,{change:e,onOpen:t})}s(n2,"UnlistedRow");function r2({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-change\
s",children:e.map((n,r)=>a(n.unlisted?n2:Jv,{change:n,onOpen:t},r))})}s(r2,"ChangeList");function Zv({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,
size:13})})}s(Zv,"Mark");function kd({icon:e,tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(Zv,{icon:e,tone:t}),a("s\
pan",{children:o})]},i))})}s(kd,"Lines");function Ci({heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(
Ci,"Section");function Xv({art:e,primary:t,replay:n,play:r,nextSteps:o,build:i,parts:l,report:c,at:d,isLast:u,line:p=!1,chatBusy:m,onOpenAsset:h,onSend:g,playLabel:b}){let[y,x]=R(!1),S=i?.state==="fai\
led",{changes:v,edited:A}=e,{tested:k,failed:w,untested:N}=nx(c),K=c?.notes??[],E=c?.difficulty,C=l.unfinished,P=S?`Build #${i.n} didn’t finish`:c?.title??i?.title??(t?Pt(t):"Done"),G=c?.summary,M=[
...new Set([t,...A])].filter(Boolean),B=[[k.length,"check","ok","play-tested"],[w.length,"close","bad","failed"],[N.length,"circle-large",null,"not tested"],[K.length,"warning","warn",K.length===1?"no\
te":"notes"]].filter(([j])=>j),T=i?.state==="unknown",U=i||c||v.length||C||n,L=[i?`Build #${i.n}`:null,d?Ls(d):null].filter(Boolean).join(" · "),O=(c?.checks??[]).filter(j=>["failed","blocked"].includes(
j.result)).map(j=>`${is(j)} (${j.result})`),q=M.map(j=>a(t2,{actions:u&&!m,alone:!i&&j===t,from:l.startedAt,onOpen:h,onSend:g,path:j,to:l.endedAt},j)),H=p&&!S;return f("div",{className:S?"cs-b-bc bad":
H?"cs-b-bc line":"cs-b-bc","data-build":i?.n??void 0,children:[S?null:r,...H?q:[],f("div",{className:"cs-b-bc-info",children:[S?a("b",{className:"cs-b-bc-title",children:P}):null,S&&l.buildFailed?a("p\
re",{className:"cs-b-cmd",children:l.buildFailed}):null,!S&&!l.outro.length&&G?a("p",{className:"cs-b-bc-note",children:G}):null,T||C||b?f("div",{className:"cs-b-bc-meta",children:[T?a("span",{children:`\
Build #${i.n} · Outcome unknown`}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,b]}):null,O.length?a(kd,{icon:"close",tone:"bad",one:!0,lines:O}):null,...H?[]:q,S&&u&&
!m?a("div",{className:"cs-row",children:a(W,{onClick:s(()=>g?.("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Pe} to fix it`})}):null,U?f("b\
utton",{"aria-expanded":y,className:"cs-b-link cs-b-bc-more",onClick:s(()=>x(!y),"onClick"),type:"button",children:["Details",a(D,{name:y?"chevron-down":"chevron-right",size:11})]}):null]}),y?f("div",
{className:"cs-b-bc-details",children:[!S&&(c?.title||i?.title)?a("b",{className:"cs-b-bc-title cs-b-bc-wide",children:P}):null,L?a("div",{className:"cs-b-bc-meta cs-b-bc-wide",children:L}):null,l.note?
a("p",{className:"cs-b-bc-note cs-b-bc-wide",children:l.note}):null,B.length?a("ul",{className:"cs-b-bc-counts cs-b-bc-wide",children:B.map(([j,ie,Y,V])=>f("li",{children:[a(Zv,{icon:ie,tone:Y}),a("b",
{children:j}),a("span",{children:V})]},V))}):null,G&&(S||l.outro.length)?a("p",{className:"cs-b-bc-sum cs-b-bc-wide",children:G}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[
a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].filter(Boolean).map((j,ie)=>a("p",{children:j},ie))]}):null,v.length?a(Ci,{heading:v.every(j=>j.kind===
"added")?"Made":"Changed",wide:!0,children:a(r2,{changes:v,onOpen:h})}):null,n?a("div",{className:"cs-b-bc-wide",children:n}):null,k.length?a(Ci,{heading:"Play-tested",wide:!0,children:a(kd,{icon:"che\
ck",lines:k,tone:"ok"})}):null,w.length?a(Ci,{heading:"Failed",wide:!0,children:a(kd,{icon:"close",lines:w,tone:"bad"})}):null,N.length?a(Ci,{heading:"Not tested",children:a(kd,{icon:"circle-large",lines:N,
one:!0})}):null,K.length?a(Ci,{heading:"You might notice",children:K.map((j,ie)=>a("p",{children:j},ie))}):null,E?a(Ci,{heading:"Difficulty",children:a("p",{children:E})}):null,o]}):null]})}s(Xv,"Buil\
dCard");function ew({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-steps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>ri(e,n),"onClick"),type:"\
button",children:n},n))})}s(ew,"NextSteps");function tw({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Qt(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(La,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(D,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(tw,"FrameReplay");var o2="800px 0px",nw=new WeakMap;function s2(e,t){let n=e.closest(".cs-b-tx"),r=nw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:o2})},nw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(s2,"whenNear");function rw(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:s2(e.current,()=>n(!0)),[t]),[e,t]}s(rw,"useNearView");var tm=new Map;function ow(e,t){let[n,r]=R(()=>e!=null&&tm.has(e)?tm.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&tm.set(e,c),c}),"set")]}s(ow,"useKeptState");var i2=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function sw(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
i2()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(sw,"useFoldBody");var Ad="cs-b-fold";function a2({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),l=I(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ue(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ue(()=>Mt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(Ad,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(a2,"Thought");function Sd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(a2,{text:e.text.trim()}):
a(Bn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(Sd,"Said");function l2({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(vd,"")},r))}):null]})}s(l2,"Answered");function gs({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?ra(e-t):""}),n]})}s(gs,
"TraceRow");function c2({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(xi,{asset:n})},`${n.path}\
#${n.version}`))})}s(c2,"AssetStack");function Ha({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=pl(),[p,m]=ow(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=sw(h&&e.entries.length>0),b=I(null),y=I(!1);ue(()=>{let G=b.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,b.current.focus()),G&&(G.inert=!h)},[h]);let x=!t&&
e.report&&o==="complete",S=x&&!h,v=e.steps.length,A=t?Date.now()-4e3:null,k=t?a("i",{className:"cs-b-spin"}):a(D,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),w=n&&r?Gs(r-
n):null,N=t?e.running?en(e.running)[0]:"Working…":o==="interrupted"?"Stopped":null,K=v?`${v} ${v===1?"step":"steps"}`:t?null:e.entries.every(G=>G.type==="thought")?"Thought":"Activity",E=new Map;for(let G of e.
assets){let M=E.get(G.version)??[];M.push(G),E.set(G.version,M)}let C=sd(e,i),P=g.drawn?e.entries.map((G,M)=>G.type==="step"?a(gs,{at:G.tool.startedAt,since:n,children:a(ps,{assets:E.get(G.tool.id)??[],
freshFrom:A,named:!0,onOpenAsset:l,tool:G.tool})},G.tool.id??`step${M}`):a(gs,{at:G.item.at,since:n,children:G.type==="asked"?a(l2,{item:G.item}):a(Sd,{item:G.item,onOpenAsset:l,root:i,thought:G.type===
"thought"})},`${G.type}${M}`)):null;return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?
"Hide steps":"Show steps",className:"cs-b-wk-head",ref:b,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:k}),N?a("b",{children:N}):
null,S?a("span",{children:"Activity"}):K?a("span",{children:K}):null,t?a("span",{className:"cs-b-dur",children:a(Fs,{since:n})}):w&&!S?a("span",{className:"cs-b-dur",children:w}):null,a(D,{name:h?"che\
vron-down":"chevron-right",size:12})]}),C.length&&(x?h:!h)?f("button",{"aria-label":`See the ${C.length===1?"picture":`${C.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(G=>l?.(
C[0],G.currentTarget),"onClick"),type:"button",children:[a(c2,{assets:C}),a("span",{children:`${C.length} ${C.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fol\
d moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"\
cs-b-wk-body",children:P})})}):null]})}s(Ha,"Worked");function iw({user:e,notice:t=null,stored:n}){return e.notice?a(S0,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(hi,{item:r},Xn(r)))}):null,a("span",{children:e.text})]})}s(iw,"UserMessage");function d2({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:S,helpers:v=null,pickedHelper:A=null}){let k=v?.helpers??[],w=g0(za(e,d),v?.stepIds??
[]),N=k.filter(de=>de.status==="working"&&(de.waited||!t)),K=e.user,E=w.end,C=E?.at??null,P=t||e.items.length>0,G=K?.at??E?.startedAt??null,M=Ze(nd),B=t||!M&&w.entries.length>0,T=E?.status==="complete"&&
l?.state==="failed"?"error":E?.status??null,U=w.report,L=!t&&(l||U),O=t?null:Qv(w,d),q=l?.state==="failed"?null:O?.primary,H=w.frames,j=H.at(-1)??null,ie=[...w.assets];for(let de of[...H,...Fa(w.replies,
d),...O?.changes.map(re=>re.image)??[]])de&&!ie.some(re=>re.path===de.path&&re.version===de.version)&&ie.push(de);let Y=I(null);Y.current=ie;let V=De((de,re)=>{let le=Y.current,we=le.findIndex(Le=>Le.
path===de.path&&Le.version===de.version);we===-1?y([...le,de],le.length,re):y(le,we,re)},[y]),ee=m&&!o,[te,ne]=rw(),me=!t&&l?.state!=="failed"&&!q&&j?a(tw,{frames:H,onOpen:V}):null,ce=q?l?[]:[q]:me?H.
map(de=>de.path):[],z=null,J=null;i&&c&&(o?J=L?a("span",{children:`Playable again when ${Pe} finishes`}):null:ee?z=a(Ei,{onSend:x,build:l,ctx:u,game:c,note:w.note,onClose:g,onFrame:b,report:U,stored:p,
delivery:w.unfinished?null:w.delivery},`player:${c.id}`):rr(c)?z=a(hs,{compact:!0,game:c,onPlay:h,state:"ready"}):z=a(hs,{compact:!0,game:c,state:"unplayable"}));let se=S&&!o&&!t?a(ew,{stored:p,suggestions:U?.
suggestions}):null,Ne=ee||L||q?null:z,Be=L||q?a(Xv,{art:O,primary:q,replay:me,play:ee?null:z,nextSteps:ee?se:null,at:C,build:l,chatBusy:o,isLast:S,line:!!l&&!i,onOpenAsset:V,onSend:x,parts:{...w,startedAt:G??
null,endedAt:E?.at??null},playLabel:J,report:U}):me,He=w.outro.map((de,re)=>a(Bn,{item:de,featuredPaths:ce,onOpenAsset:V,root:d},`o${re}`)),ge=f("section",{className:"cs-b-turn","data-live":t||void 0,
"data-turn":e.key,ref:te,children:[K?a(iw,{notice:v?.notice,stored:p,user:K}):null,...e.items.filter(de=>de.kind==="user"&&de.followup).map((de,re)=>a(iw,{user:de},de.submission??`followup${re}`)),P?f(
"div",{className:"cs-b-her",children:[K?.model&&r&&(K.model!==r.model||(K.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${kt(K.model).name}${K.effort?` · ${zo(K.effort)}`:""}`}):
null,...w.intro.map((de,re)=>a(Bn,{item:de,featuredPaths:ce,onOpenAsset:V,root:d},`i${re}`)),B?a(Ha,{endedAt:E?.at??null,folded:M,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:V,parts:w,root:d,startedAt:G??
n??(t?Date.now():null),status:T},"worked"):null,k.length?a(A0,{helpers:k,picked:A,stored:p},"helpers"):null,N.length?a(E0,{helpers:N,stored:p},"waiting"):null,...He,Be,ee?z:null,Ne&&w.note?f("div",{className:"\
cs-b-bc",children:[Ne,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.note})})]}):Ne,...w.errors.map((de,re)=>f("div",{className:"cs-b-card bad",children:[f("div",
{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:de.text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.
test(de.text)&&a(W,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Yr(/api key/i.test(de.text)?"keys":"accounts",void 0,pn())),"onClick"),children:"Reconnect provider"}),S&&!o&&de.resend?a("div",
{className:"cs-row",children:a(W,{onClick:s(()=>x(de.resend.text,de.resend.shown,de.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${re}`)),w.buildFailed&&
!t&&!L?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),
S&&!o?a("div",{className:"cs-row",children:a(W,{onClick:s(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Pe} to fix it`})}):null]}):null,
E?.status==="interrupted"&&S&&!o?f("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(W,{onClick:s(()=>x("Please c\
arry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,ee?null:se]}):null]});return a(cp.Provider,{value:!ne,children:ge})}s(d2,"TurnView");var u2=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),aw=$r(d2,(e,t)=>u2(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ni=40,lw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function cw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=Ze(vi),b=t?.items??[],y=!!t?.busy,x=he(()=>Dr(b,y),[b,y]),S=I(new Map),v=he(()=>{let z=new Map;for(let J of od(x)){let se=JSON.stringify(J),Ne=S.current.get(J.key),Be=Ne&&Ne.sig===
se?Ne.build:J;S.current.set(J.key,{sig:se,build:Be}),z.set(J.index,Be)}return z},[x]),A=I(new Map),k=he(()=>{let z=new Map;for(let[J,se]of ad(x,t?.helpers)){let Ne=JSON.stringify(se),Be=A.current.get(
J);A.current.set(J,Be&&Be.sig===Ne?Be:{sig:Ne,bundle:se}),z.set(J,A.current.get(J).bundle)}return z},[x,t?.helpers]),w=oe(oi),N=he(()=>w?.stored===r?ld(k,w):null,[k,w,r]),K=Ze(xn),E=I(null),C=I(!0),[P,
G]=R(!1),[M,B]=R(()=>em(r,x,Ni)??Ni),T=I(!1);ue(()=>{let z=em(r,x,Ni);T.current=z!==null,C.current=z===null,B(z??Ni),G(z!==null)},[r]),ue(()=>{$v(b)||Yv(E.current)},[r,M]);let U=I(null);ue(()=>{let z=E.
current;z&&(T.current?(T.current=!1,Hv(r,z),O()):U.current!=null?(z.scrollTop=z.scrollHeight-U.current,U.current=null):C.current?z.scrollTop=z.scrollHeight:G(!0))},[b,t?.queued,t?.outbox,M]);let L=I(null),
O=s(()=>{L.current=qv(E.current)},"noteReading");_(()=>{let z=E.current,J=z?.firstElementChild;if(!J||typeof ResizeObserver!="function")return;let se=new ResizeObserver(()=>{let Be=L.current;U.current==
null&&(C.current?z.scrollTop=z.scrollHeight:Be?.node.isConnected&&(z.scrollTop+=Be.node.getBoundingClientRect().top-z.getBoundingClientRect().top-Be.offset,C.current=!!Be.closing&&lw(z),G(He=>He&&!C.current)))}),
Ne=s(Be=>{C.current=!1,L.current={...Be.detail,node:Be.target,offset:Be.target.getBoundingClientRect().top-z.getBoundingClientRect().top}},"hold");return se.observe(J),z.addEventListener(Ad,Ne),()=>{se.
disconnect(),z.removeEventListener(Ad,Ne)}},[r]);let q=s(()=>{let z=E.current;z&&(C.current=lw(z),L.current=Wv(r,z,C.current),C.current&&P&&G(!1))},"onScroll"),H=s(()=>{let z=E.current;C.current=!0,G(
!1),z?.scrollTo?.({behavior:"smooth",top:z.scrollHeight})},"jump"),[j,ie]=R(null);_(()=>{if(!m)return;let z=x.findIndex(se=>se.key===m.key);if(z===-1)return;if(z<x.length-M){B(x.length-z);return}let J=E.
current?.querySelector?.(`[data-turn="${m.key}"]`);J&&(h(null),C.current=!1,J.scrollIntoView?.({block:"start"}),O(),ie({node:J}))},[m,M,x,h]),_(()=>{if(!j)return;let{node:z}=j;z.setAttribute("data-fla\
sh","true");let J=setTimeout(()=>z.removeAttribute("data-flash"),1600);return()=>{clearTimeout(J),z.removeAttribute("data-flash")}},[j]);let Y=Ze(fs),V=De((z,J,se)=>Y({assets:z,index:J,opener:se}),[Y]),
ee=he(()=>{for(let z=x.length-1;z>=0;z-=1)if(u0(x[z]))return z;return-1},[x]),te=Math.max(0,x.length-M),ne=x.length-1,me=he(()=>{let z=[],J=null;return x.forEach((se,Ne)=>{z[Ne]=J,se.user?.model&&(J={
model:se.user.model,effort:se.user.effort??""})}),z},[x]),ce=cd(t);return a(Ua.Provider,{value:ce,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:E,children:f(
"div",{className:"cs-b-col",children:[te>0?a("div",{className:"cs-b-earlier",children:a(W,{onClick:s(()=>{let z=E.current;U.current=z?z.scrollHeight-z.scrollTop:null,B(J=>J+Ni)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(te,Ni)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(te).map((z,J)=>{let se=te+J;return a(aw,{build:v.get(se)??null,chatBusy:y,ctx:e,game:se===ee?o:
null,isLast:se===ne,helpers:k.get(z.key)??null,pickedHelper:k.get(z.key)?.helpers.includes(N)?N:null,latestBuild:se===ee,live:y&&se===ne,turnStartedAt:y&&se===ne?t?.turnStartedAt??null:null,previousModel:me[se]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:V,onPlay:l,onSend:u,playerOpen:se===ee&&i,root:K,stored:r,turn:z},z.key)}),n,...[...sf(t),...Jb(t)].map((z,J)=>a(zv,{chat:t,stored:r,item:z},z.submission??`q${J}`)),
t?.lost?.length&&!y?a(p2,{chat:t,stored:r},"lost"):null,ee===-1&&(i||rr(o))&&x.length&&!y?a("div",{className:"cs-b-her",children:i?a(Ei,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,
stored:r},`player:${o.id}`):a(hs,{game:o,onPlay:l,state:"ready"})}):null,g.tail]})}),P?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(D,{name:"arrow-down",size:12}),"Latest"]}):
null]})})}s(cw,"Transcript");function p2({chat:e,stored:t}){let n=sf(e).length+si(e).length,r=Xo();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(D,{name:"\
debug-pause",size:14}),a("b",{children:`${Pe} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Pe} was working, so its last turn did not finish. What it alr\
eady made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${Pe} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.
lostFailure}):null,a("div",{className:"cs-row",children:a(W,{disabled:!!(e.resuming||r),onClick:s(()=>{Sx(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(p2,"LostTurnC\
ard");function dw({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=Ze(yr),u=oe(t),p=De(w=>t.set(w?c:null),[t,c]),{openFor:m,since:h,capture:g}=oe(e),b=oe(h),y=oe(gr),x=y[c],S=x?.fromHistory?x:null;
_(()=>{g()},[g,S]),_(()=>{if(!c||o?.busy||o?.opening)return;let w=e.get(),N=x&&x.seq>(w.seen[c]?.seq??0),K=w.startedChat&&[x?.sessionId,x?.conversationId].some(C=>C===w.startedChat||vn.get(C)===w.startedChat),
E=Number.isFinite(x?.t)?typeof b=="number"&&x.t>b:!S&&b!==void 0;w.since===h&&N&&(K||E)&&(e.set({...w,openFor:c,seen:y}),l())},[e,c,y,x,S,h,b,o?.busy,o?.opening,l]);let v=b!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&A&&c&&m===c&&rr(r,u===c)),onBound:s(w=>Av(d,c,w),"onBound"),onFrame:p,onPlay:De(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:gr.get()})),"onClosePlayer")}}s(dw,"useInlinePlayer");function uw(e,t,n){let[r]=R(()=>t!==null?t:Ge(e,to(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Te(e,to(e,"buildSelected"),t)},[e,n,o,t]),o}s(uw,"useBuildSelection");function pw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=oe(Ee),g=oe(mo),[b,y]=R({
bound:{},released:{}}),x=uw(n,p,c),S=he(()=>r.map(ae=>{let ye=ae.session&&b.released[ae.id]!==ae.session.storedId?ae.session:null,Fe=b.bound[ae.id],Me=ye?.storedId,qe=(!Me||Me===Fe?.replaces?Fe?.stored:
null)??Me??null;return{...ae,session:ye,title:ae.displayTitle||ae.title,buildSession:qe}}),[r,b.bound,b.released]),v=he(()=>[...Array.isArray(d)?d:[],...i.filter(ae=>!(d??[]).some(ye=>ye.storedId===ae.
storedId))].filter(ae=>!S.some(ye=>ye.buildSession===ae.storedId)),[d,i,S]),A=x.startsWith("pending:")?x.slice(8):null,k=A?S.find(ae=>ae.buildSession===A):null;_(()=>{k&&c(k.id)},[k?.id]),_(()=>{v.some(
ae=>h[ae.storedId]?.busy===!1)&&l()},[v.map(ae=>h[ae.storedId]?.busy).join(",")]);let w=k??S.find(ae=>ae.id===x)??null,N=v.find(ae=>ae.storedId===A)??null,K=x!=="new"&&!w&&!N,E=o&&K&&!A&&m.includes(x),
C=o&&K&&(A?!h[A]?.busy:!E),P=K&&(!o||!A),G=s(ae=>{e&&u.choose(ae===x?null:()=>c(ae))},"select");_(()=>{C&&G("new")},[C,x]),_(()=>(yc.set(w?.id??null),()=>yc.set(null)),[w?.id]);let M=!!(w?.session&&w.
session.thisProfile===!1),B=M?null:w?.buildSession??N?.storedId??null,T=B?h[B]:null,[U,L]=R({}),O=w&&B&&U[w.id]===B?B:null,q=!!(w&&!M&&(!B||O));_(()=>{L(ae=>{let ye=Object.entries(ae).filter(([Fe,Me])=>S.
some(qe=>qe.id===Fe&&qe.buildSession===Me));return ye.length===Object.keys(ae).length?ae:Object.fromEntries(ye)})},[S]);let[H,j,ie]=Pl(n,x==="new"||q),Y=g.has(w?.id),V=!!(T?.opening||B&&!q&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted),ee=Dv(n,B,T?.runtime);_(()=>{B&&T?.runtime&&yx(B,T.runtime)},[B]),_(()=>{!B||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===B&&w.session.
exists===!1?_e(B,ae=>ae.missing?ae:{...ae,missing:!0}):Tc(B,w?.id))},[B,T?.runtime]),_(()=>{B&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&_e(B,ae=>({...ae,seenAt:Date.now()}))},[B,T?.lastCompleteAt,
T?.busy]);let te=dw(u,w,T,!P&&!M,l),ne=s(()=>St()?(F.notify({kind:"warning",message:yn}),!0):!1,"refuseWhileUpdating"),me=s(async({idea:ae,name:ye,plan:Fe})=>{if(ne())return!1;let Me=null;try{Me=await af(
ye.trim()||"New game",H,ie.data);let qe=await Zn({action:"start",stored:Me,name:ye.trim()||null,plan:Fe}),bt=await Ol(Me,qe?.pending?.createdAt);if(!await Rr(Me,ae.trim(),ae.trim(),[],{mustLand:!0}))return Zn(
{action:"cancel",stored:Me}).catch(()=>{}),St()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let be={storedId:Me,name:ye.trim()||null,
createdAt:Date.now()/1e3};return t(nt=>[...nt,be]),u.accept(bt,()=>c(`pending:${Me}`)),l(),!0}catch(qe){return F.notify({kind:"error",message:`Could not start the conversation: ${Re(qe).message}`}),Me&&
Zn({action:"cancel",stored:Me}).catch(()=>{}),!1}},"startGame"),ce=s(async ae=>{try{await Zn({action:"cancel",stored:ae.storedId})}catch(ye){F.notify({kind:"error",message:`Could not discard it: ${Re(
ye).message}`});return}t(ye=>ye.filter(Fe=>Fe.storedId!==ae.storedId)),G("new"),l()},"discard"),z=q?null:B,J=z?T:null,se=J?.unsettled?null:J?.items??null,Ne=b.bound[w?.id],Be=Ne&&Ne.stored===B?Ne.replaces??
w.id:B??w?.id??"",He=I(null);(!J?.busy||He.current===null)&&(He.current=se);let ge=he(()=>od(Dr(He.current??[])),[He.current]),de=s(async(ae,ye=[],Fe=ae,Me)=>{if(ne())return!1;let qe=u.state.get().capture();
if(!q)return qe&&await qe,ee(ae,Fe,ye,Me);let{id:bt,title:be}=w;if(mo.get().has(bt))return!1;mo.set(new Set([...mo.get(),bt]));try{let nt=await af(be,H,ie.data);return ne()?!1:(await Promise.all([Zn({
action:"bind",game:bt,stored:nt,...O?{replace:O}:{}}),qe]),te.onBound(nt),zy(n,B,w,nt),y(Ce=>({...Ce,bound:{...Ce.bound,[bt]:{stored:nt,replaces:B}}})),l(),await Rr(nt,ae,Fe,ye,Me))}catch(nt){return F.
notify({kind:"error",message:`Could not start the conversation: ${Re(nt).message}`}),!1}finally{mo.set(new Set([...mo.get()].filter(nt=>nt!==bt)))}},"send"),re=s(()=>{w&&B&&T?.missing&&!mo.get().has(w.
id)&&L(ae=>({...ae,[w.id]:B}))},"startOver"),le=s(async ae=>{let ye=ae?.buildSession;if(ye){try{await Zn({action:"unbind",game:ae.id,stored:ye})}catch(Fe){F.notify({kind:"error",message:`Could not sto\
p editing ${ae.title}: ${Re(Fe).message}`});return}pt("session.set_hidden",{session_id:ye,hidden:!1}).catch(Fe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Re(Fe).message)),
y(Fe=>{let Me={...Fe.bound};return delete Me[ae.id],{...Fe,bound:Me,released:{...Fe.released,[ae.id]:ye}}}),x===ae.id&&G("new"),l()}},"stopEditing"),we=I({key:"",value:{}}),Le=he(()=>{let ae={};for(let[
Fe,Me]of Object.entries(h))ae[Fe]={busy:!!Me?.busy,waiting:!!Me?.items?.some(qe=>(qe.kind==="clarify"||qe.kind==="approval")&&!qe.answered),unread:Fe!==B&&(Me?.lastCompleteAt??0)>(Me?.seenAt??0)};let ye=JSON.
stringify(ae);return ye!==we.current.key&&(we.current={key:ye,value:ae}),we.current.value},[h,B]),Ve=w?.title??N?.name??(P?"Build":"New game"),Oe=he(()=>Bx(S,v,Le,x),[S,v,Le,x]),Ke=he(()=>S.filter(ae=>!ae.
buildSession&&ae.id!==x),[S,x]);return _(()=>{if(!e)return;let ae=s(ye=>{if(!(ye.ctrlKey||ye.metaKey)||ye.altKey||ye.shiftKey||!/^[1-9]$/.test(ye.key))return;let Fe=Oe[Number(ye.key)-1];Fe&&(ye.preventDefault(),
G(Fe.key))},"onKey");return window.addEventListener("keydown",ae),()=>window.removeEventListener("keydown",ae)},[Oe,e]),{builds:ge,composerKey:Be,discard:ce,draftOptions:ie,draftPick:H,elsewhere:M,entries:Oe,
fresh:q,game:w,inlinePlayer:te,library:Ke,opening:V,pendingItem:N,refuseWhileUpdating:ne,select:G,selected:x,send:de,setDraftPick:j,shownChat:J,shownStored:z,startGame:me,startingGame:Y,startOver:re,stopEditing:le,
stored:B,title:Ve,unreadable:E,waitingForSelection:P}}s(pw,"useBuildConversation");function fw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=I0(o,`scene:${r}`),l=I(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ue(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-_f(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;_r(p,Ao(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(fw,"SceneCanvas");function mw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(mw,"CoverInGame");var f2=[["½×",.5],["1×",1],["2×",2]];function hw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(hw,"HintBar");function nm({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(nm,"NoteBar");function m2({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(m2,"Scrubber");function gw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(m2,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:f2.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(gw,"PlaybackBar");var Un={width:160,height:144};function bw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=I(null),{asset:d}=Qt(e.path,e.version),u=us(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return ue(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=Un.width*l,h.height=Un.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Un.width,Un.height,
0,0,Un.width*l,Un.height*l),n&&i)){let b=Math.floor((Un.width-p)/2),y=Math.floor((Un.height-m)/2);_r(g,Ao(n,r),i,{flip:o?.flip,height:m,left:b*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(bw,"OnBackground");function h2({background:e,on:t,onPick:n}){let[r,o]=ms();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Wf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(h2,"BackgroundChoice");function xw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(h2,{background:r,on:r===t,onPick:n},r.key))]})}s(xw,"BackgroundStrip");var g2={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function yw(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=g2[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(yw,"usePopupKeys");var sr="On a background";function Ed({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Ed,"Segment");function vw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=yi(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=R(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=he(()=>D0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=b.flatMap(
([,Ie])=>Ie),[x,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=y.find(Ie=>Ie.key===x.key)??y.find(Ie=>Ie.path===x.path)??null,A=x.path,{state:k,asset:w}=Qt(A,h.paths.
has(A)?null:x.version),N=us(w?.dataUrl,w),K=o?.lastCompleteAt??0,E=pd(A,K),C=E?.kind??(w?.sprite?"sprite":w?.kind)??"image",P=C==="sprite"?E?.sprite??null:null,G=he(()=>md(Jc(P)),[P]),M=E?.scenes??[],
B=y.filter(Ie=>Ie.kind==="background"),T=C==="sprite"?["Alone",...P&&B.length?[sr]:[],...M.length?["In game"]:[]]:C==="cover"?["Image","In game"]:C==="background"?["Image",...M.length?["In game"]:[]]:
[],[U,L]=R(null),O=T.includes(U)?U:T[0]??"Image",[q,H]=R(null),[j,ie]=R(null),[Y,V]=R(0),[ee,te]=R(!0),[ne,me]=R(1),[ce,z]=R("fit"),[J,se]=R(null),[Ne,Be]=R(0),He=I(null),ge=I(null),de=I(null),re=z0(de),
le=G[q]??G.find(Ie=>Ie.name===x.state)??G[O0(G)]??null,we=hd(le),Le=we.includes(j)?j:we[0]??"",Ve=Ai(le,Le),Oe=Ve?.frames??[],Ke=Oe.length?Y%Oe.length:0,ae=(O==="Alone"||O===sr)&&Oe.length>1,ye=O==="A\
lone"&&Oe.length>1,Fe=E?.palette?.colors??null,Me=B.find(Ie=>Ie.key===J)??B[0]??null,qe=M[Ne]??M[0]??null,bt=o?.assetChange?.path===A,be=!!c,Ce=L0(w,E)&&(be||!!(d&&df(o))),_t=v?.name??w?.name??Pt(A),It=P?.
name||_t,wt=C==="sprite"?[It,G.length>1?le?.name:""].filter(Boolean).join(" "):_t;_(()=>{L(null),z("fit"),V(0),H(null),Be(0),te(!0)},[A,x.version]),_(()=>V(0),[q,Le]),_(()=>{if(!ae||!ee)return;let Ie=setInterval(
()=>V(Pi=>(Pi+1)%Oe.length),bi(P?.animSpeed)/ne);return()=>clearInterval(Ie)},[ae,ee,Oe.length,P?.animSpeed,ne]),ue(()=>{let Ie=r??document.activeElement,Pi=He.current;return Pi?.focus({preventScroll:!0}),
()=>{let Ti=document.activeElement;Ie?.isConnected&&(Pi?.contains(Ti)||Ti===document.body)&&Ie.focus({preventScroll:!0})}},[r]);let Qe=[N?.naturalWidth??0,N?.naturalHeight??0,48];O===sr?Qe=[Un.width,Un.
height,48]:O==="In game"&&qe?Qe=[(Number(qe.width)||20)*8,(Number(qe.height)||18)*8,48]:Ve&&(Qe=[P.canvasWidth,P.canvasHeight,140]);let X=ce==="fit"?U0(re,...Qe):ce,Ue=O!=="In game"||C!=="cover",st=s(
Ie=>{L(Ie),z("fit")},"showView"),Xe=s(Ie=>S({key:Ie.key,path:Ie.path,version:Ie.version}),"pick"),Rt=s(Ie=>Xe(y[(y.indexOf(v)+Ie+y.length)%y.length]),"stepPiece"),un=s(Ie=>{te(!1),V((Ke+Ie+Oe.length)%
Oe.length)},"stepFrame"),fe=y.length>1&&v;yw({background:T.includes(sr)?()=>st(O===sr?"Alone":sr):null,close:u,note:Ce?()=>ge.current?.focus():null,piece:fe?Rt:null,play:ae?()=>te(Ie=>!Ie):null,side:ye?
un:fe?Rt:null,zoom:Ue?Ie=>z(Ie>0?gd(X):bd(X)):null},ge);let Je;k==="loading"||!N&&k!=="none"?Je=a("span",{className:"cs-b-th lg loading"}):N?O===sr?Je=a(bw,{animation:Ve,background:Me,colors:Fe,image:N,
scale:X,sprite:P,tiles:Oe[Ke]}):O==="In game"&&C==="cover"?Je=a(mw,{game:i,image:N}):O==="In game"&&qe?Je=a(fw,{highlight:P?.id??null,refresh:K,scale:X,scene:qe}):Ve?Je=a(Si,{colors:Fe,flip:Ve.flip,image:N,
scale:X,sprite:P,tiles:Oe[Ke]}):Je=a(j0,{image:N,scale:X}):Je=a("p",{className:"cs-small",children:"This picture could not be loaded."});let ct=null;O==="In game"&&C!=="cover"&&M.length>1?ct=a(Ed,{labels:M.
map(Ie=>Ie.name),onPick:Be,value:M.indexOf(qe)}):O!=="In game"&&we.length>1&&(ct=a(Ed,{labels:we,onPick:s(Ie=>ie(we[Ie]),"onPick"),value:we.indexOf(Le)}));let Ct=O!=="In game"&&G.length>1?a(Ed,{className:"\
cs-v-states",labels:G.map(Ie=>Ie.name||It),onPick:H,value:G.indexOf(le)}):null,zA=s(Ie=>{let{[A]:Pi,...Ti}=l;return c(Ie?{...Ti,[A]:{name:_t,text:Ie}}:Ti),!1},"saveNote");return a("div",{className:"cs\
-b-dim",onClick:u,children:f("div",{"aria-label":wt,"aria-modal":"true",className:"cs-v",onClick:s(Ie=>Ie.stopPropagation(),"onClick"),ref:He,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs\
-v-top",children:[a("span",{className:"cs-v-crumb",children:C==="sprite"?`Sprites / ${It}`:G0(C)??Zc[C]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:wt}),a("span",{className:"cs-grow"}),a(
"button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(D,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(W0,{notes:l,onPick:Xe,sections:b,selected:v,
sprite:P&&G.length?{colors:Fe,direction:Le,image:N,info:P,onState:H,stateIndex:G.indexOf(le),states:G}:null}),f("div",{className:"cs-v-main",children:[T.length>1||ct||Ct?f("div",{className:"cs-v-views",
children:[T.length>1?a(Ed,{labels:T,onPick:s(Ie=>st(T[Ie]),"onPick"),value:T.indexOf(O)}):null,Ct,a("span",{className:"cs-grow"}),ct]}):null,a(q0,{dark:O===sr,frameTag:ye?`Frame ${Ke+1} / ${Oe.length}`:
null,onStep:fe?Rt:null,scale:X,setZoom:z,stageRef:de,working:bt,zoomable:Ue,children:Je}),O===sr?a(xw,{backgrounds:B,onPick:s(Ie=>se(Ie.key),"onPick"),picked:Me}):null,ye?a(gw,{frame:Ke,frames:Oe.length,
onFrame:s(Ie=>{te(!1),V(Ie)},"onFrame"),onPlaying:te,onSpeed:me,onStep:un,playing:ee,speed:ne}):null,be?a(nm,{action:"Save note",disabled:!Ce,initial:l[A]?.text??"",inputRef:ge,onSubmit:zA,placeholder:"\
Note on this piece"},A):a(nm,{action:"Send",disabled:!Ce,inputRef:ge,onSubmit:s(Ie=>!!Ie&&d(Ie,Ie,[{path:A,name:w?.name??Pt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(hw,{hints:[fe?["↑ ↓",
"Pieces"]:null,ye?["← →","Frames"]:fe?["← →","Pieces"]:null,ae?["Space","Play"]:null,Ue?["+ −","Zoom"]:null,T.includes(sr)?["B","Background"]:null,Ce?["N",be?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(vw,"AssetPopup");function ww({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:y=!1}){let x=oe(oi),[S,v]=M0(e),[A,k]=R(null),[w,N]=R(null),K=pw({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:E,composerKey:C,discard:P,draftOptions:G,draftPick:M,elsewhere:B,entries:T,fresh:U,game:L,inlinePlayer:{onClosePlayer:O,onFrame:q,onPlay:H,playerOpen:j},library:ie,
opening:Y,pendingItem:V,refuseWhileUpdating:ee,select:te,selected:ne,send:me,setDraftPick:ce,shownChat:z,shownStored:J,startGame:se,startingGame:Ne,startOver:Be,stopEditing:He,stored:ge,title:de,unreadable:re,
waitingForSelection:le}=K,[we,Le]=R(null);_(()=>Le(null),[J,L?.id]);let Ve=s((Qe,X,Ue,st)=>me(Qe,Ue??[],X??Qe,st),"sendFromTurn"),Oe=a(Mx,{entries:T,library:ie,onRequestSeen:s(()=>N(null),"onRequestSe\
en"),request:w,onDiscard:s(Qe=>P(Qe),"onDiscard"),onOpenChat:tr,onSelect:te,onStop:He,selected:ne,title:de}),Ke=sv({chat:z,ctx:e,game:L,hardwareOn:g,onLibraryChanged:m,onPlay:H,pending:V,playing:j,send:s(
Qe=>me(Qe),"send")}),ae=Oy(e,!B&&b&&!y?L:null,J,z?.busy),ye=ne==="new"?a("header",{className:"cs-b-head",children:Oe}):f("header",{className:"cs-b-head",children:[Oe,ae.header,Ke?Ke.track:a(Nx,{builds:E,
chat:z,game:L}),Ke?null:a("span",{className:"cs-grow"}),L&&!B?a(no,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(y||z?.busy)}}):null,L&&!B?a(Kx,{builds:E,busy:!!(z?.busy||z?.opening||z?.missing||
z?.failure||Ne||y),game:L,stored:J,onRestore:s((Qe,X,Ue)=>!ee()&&Cx(L.id,Qe,X,Ue,(st,Xe)=>me(st,[],Xe,{mustLand:!0}),m),"onRestore"),onShow:s(Qe=>k({key:Qe,stored:J}),"onShow")},L.id):null,V&&!z?.busy?
a(W,{onClick:s(()=>{P(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Fe=z?.runtime&&z.busy?z.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered):null,Me=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Pe} what to make or change in ${de}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),qe=u||(re?"Could not read the selected game.":null),bt=qe?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:qe},"library-error"):null,be;le?be=qe?null:a("div",{className:"cs-b-empty",children:a(rt,{quiet:!0,children:"Reading your games…"})}):B?be=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):z?.missing?be=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(W,{disabled:Ne,
onClick:Be,size:"sm",children:"Start a new conversation"}):null]}):z?.failure?be=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${z.failure}`}),
a(W,{onClick:s(()=>{Ra(J)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!z?.items?.length||z.unsettled)&&!z?.busy?be=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[Me,ae.inline,(j||rr(L))&&!Y?a("div",{className:"cs-b-her",children:j?a(Ei,{delivery:null,ctx:e,game:L,onSend:Ve,note:null,onClose:O,onFrame:q,stored:J},`player:${L.id}`):a(hs,{game:L,onPlay:H,
state:"ready"})}):null]})}):be=a(cw,{chat:z,contributions:ae.inline,ctx:e,empty:Me,game:L,onClosePlayer:O,onFrame:q,onPlay:H,onSend:Ve,focusTurn:A?.stored===J?A:null,onFocusHandled:k,playerOpen:j,stored:J},
J??"none");let nt=!!(M.model&&!G.isFetching),Ce=!b||y||Ne||B||z?.missing||z?.failure||z?.deleted,_t=!le&&a(Vy,{busy:!!z?.busy,game:L,disabled:!!(Ce||z?.opening||!U&&!z?.runtime),awaitingModel:U&&!nt,draftOnly:!!(!Ce&&
J&&Y&&L?.session?.exists!==!1),onSend:me,onStop:s(()=>{lf(J)},"onStop"),picker:B||z?.missing?null:U?a(Of,{ctx:e,disabled:Ne||y,onPick:ce,options:G,pick:M}):J?a(Xy,{chat:z,ctx:e,disabled:!z?.runtime,stored:J}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":Ne?"Starting the conversation…":z?.busy?`Reply to ${Pe}…`:Ke?.placeholder??`Tell ${Pe} what to change in ${de}…`,status:z?
a(Iv,{chat:{...z,stored:J},onStop:s(()=>{lf(J)},"onStop")}):null,ask:Fe&&J?a(_v,{item:Fe,stored:J},Fe.requestId??"prompt"):Ke?.ask??null,review:Ke?.review??null,stored:J,ctx:e,conversation:ge},`compos\
er:${C}`),It=ne==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(eo,{id:"platformer"},"level"),ye,bt,a(Wl,{ctx:e,draftFocus:t,onStart:se,modelReady:nt,options:G,updating:y,picker:a(Of,{
ctx:e,onPick:ce,options:G,pick:M,up:!1})},"new"),a(Tx,{entries:T,onAll:s(Qe=>N(X=>({view:Qe,seq:(X?.seq??0)+1})),"onAll"),onSelect:te,others:ie},"shelf")]}):f("div",{className:"cs-b-chat",children:[ye,
bt,f("div",{className:"cs-b-body",children:[...Ke?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(vi.Provider,{value:Ke.view,children:a(nd.Provider,{value:Ke.
quiet,children:be})},"body"),_t]},"main"),Ke.sheet]},"plan")]:[be,_t],we?a(vw,{...we,chat:z,game:L,notes:Ke?.notes,onClose:s(()=>Le(null),"onClose"),onNotes:Ke?.onNotes,onSend:J?(...Qe)=>Ex(J,...Qe):null},
"popup"):null]})]}),wt=ne!=="new"&&z&&x?.stored===J?a(_0,{chat:z,onWidth:v,picked:x,stored:J,width:S},`helper:${J}:${x.key}`):null;return a(xn.Provider,{value:Tv(L,z?.items??[]),children:a(fs.Provider,
{value:Le,children:f("div",{className:"cs-b","data-helper":wt?"true":void 0,style:wt?P0(S):void 0,children:[It,wt]})})})}s(ww,"BuildPage");function kw({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Fp(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(_n,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(rt,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(rt,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(W,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(kw,"StudioNeeded");function Aw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Aw,"blockRetainedControls");function b2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Xu(e)||Aw(e)}s(b2,"blockRetainedKeys");function Sw({shell:e}){if(!e.preparing)return a(x2,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(eo,{id:"platformer"}),a(Wl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Sw,"Build");function x2({shell:e}){let t=he(()=>e.gameList.filter(o=>!$t(o)),[e.gameList]);if(!e.retainingBuild&&!ut()&&!e.ambientStudio)return a(
kw,{status:e.status},"studio-needed");let n=a(ww,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Aw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?b2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(x2,"ConnectedBuild");var $a=new Map,No=null,y2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function rm(){No=null;let e=[...$a];$a.clear();
for(let[t,n]of e){_e(t,o=>n.reduce(wx,o));let r=Ee.get()[t];r&&!r.busy&&r.heldPick&&Cr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&di(t)}}s(rm,"flushChat\
Events");function v2(e,t){let n=$a.get(e);if(n?n.push(t):$a.set(e,[t]),!y2.has(t.type)){No&&No.cancel(),rm();return}if(!No)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(rm);No={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(rm,50);No={cancel:s(()=>clearTimeout(o),"cancel")}}}s(v2,"queueChatEvent");var w2=kn();
function Ew(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;kx();let n=w2(e,()=>{Ax(),No?.cancel(),No=null,$a.clear(),Yb()});if(n.add(Fv()),!!t)for(let r of $b)
n.add(t(r,o=>{if(!n.active())return;let i=vn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Ra(i);return}v2(i,o)}}))}s(Ew,"watchBuildChats");var Cw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Nw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var k2="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Kw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
align-items:center;aspect-ratio:1;background:${k2};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Rw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
min-width:0;padding-top:0;width:100%}.cs-ip-sh{align-items:center;color:var(--ui-text-quaternary);display:flex;font:700 10px ${Q};justify-content:space-between;letter-spacing:.08em;margin-top:10px;
text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;li\
st-style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${Q};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc{animation:none}}`,Bw=`.cs-pc{background:var(--ui-bg-secondary);border-right:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;flex:0 0 var(--cs-ip-rail);min-width:0;overflow-y:\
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
border-bottom-width:2px;border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${Q};max-width:100%;min-height:23px;min-width:21px;overflow-wrap:anywhere;padding:0 4px;place\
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
flex:1 1 110px;font-size:12px;overflow-wrap:anywhere}.cs-pt-note+.cs-grow{display:none}.cs-pt-badge{background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${Q};\

padding:2px 5px}.cs-pt-panel{border:0;display:flex;flex-direction:column;gap:10px;padding:10px 12px;scroll-margin-block:12px}.cs-pt-panel>*{flex-shrink:0}.cs-pt-panel .cs-b-link{color:var(--ui-text-se\
condary);
font-size:12px}.cs-pt-panel .cs-ip-btn{padding:0 3px}.cs-pt-options{display:grid;gap:7px;grid-template-columns:minmax(0,1fr)}.cs-pt-issue{align-self:flex-start;margin-top:auto}.cs-ip.narrow .cs-pt-pan\
el{
gap:6px}.cs-ip.narrow .cs-pt-options{gap:5px;grid-template-columns:repeat(auto-fit,minmax(min(108px,100%),1fr))}.cs-ip.narrow .cs-pt-options button{padding:5px 8px}.cs-pt-progress{color:var(--ui-text-\
tertiary);
font:11px ${Q}}.cs-pt-question{font-size:13px;font-weight:500;line-height:1.4;overflow-wrap:anywhere}.cs-pt-panel .cs-b-sugg-chip{border-radius:8px;border-style:solid;font-size:12.5px;overflow-wrap:an\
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
8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Mw=50,Pw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Mw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,Tw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,_w=`.cs-b-bc{align-items:center;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;\
gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);padding-left:12px}
.cs-b-bc-info{align-items:center;display:flex;flex:1 1 auto;flex-wrap:wrap;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:600;line-height:1.35;min-width:0\
;
overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size:12px;gap:4px 10px}.cs-b-bn{b\
order-radius:5px;
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${Q};padding:4px 6px}.cs-b-bn.old{color:var(--ui-text-tertiary)}.cs-b-bn.bad{box-shadow\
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
font:700 12px ${Q};text-align:center;width:10px}.cs-b-bc-changes li[data-kind=added] .cs-b-bc-mark{color:var(--ui-green)}.cs-b-bc-changes li[data-kind=removed] .cs-b-bc-mark{color:var(--ui-red)}.cs-b-\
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
color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Iw=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;tr\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Mw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Dw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Ow=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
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
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Dw} / 6px 6px;box-shadow:inset 0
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
round:${Dw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Gw({game:e,prompt:t}){if($t(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ri(n?e.session.storedId:"",t)}s(Gw,"coverRequested");var Lw={id:"build",label:"Build",
Page:Sw,pad:"build",css:[Yg,Pw,Ow,Rw,Tw,Cw,_w,Vg,Nw,Qg,Iw,Kw,Bw,Jg],register:s(e=>{Ew(e),rb(e),Eu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Gw,"games.chatPromptRequested":Gw,"emulator.presented":s(e=>Ou(e),"emulator.presented"),"games.removed":s(e=>Vb(e?.deleted),"games.removed")}};var om=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function Fw(e,t){let[n,r]=R(()=>({base:3e4,delay:om(3e4)})),o=je(),i=ke({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:g})=>{let b=o.getQueryData(
g),y=t&&b?.cards?void 0:b?.revision,x=await ve(Ut,{action:"discoverList",cards:!t,since:y},12e4);if(x?.ok&&x.unchanged&&y&&y===x.revision)return b;if(!x?.ok||!Array.isArray(x.games))throw new Error(x?.
error||"Could not load Discover.");return t&&b?.batchCovers?{...x,batchCovers:!0}:x},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function m(g){let b=await i.refetch(g);!b.isError&&b.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(x=>x.isActive()&&x.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=b.isError||b.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:om(y)}),b}s(m,"refetch"),Fl(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:l}}s(Fw,"useCatalogue");function Ya(e,t,n,r=!0,o){let i=je();return ke({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await ve(Ut,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>om(2e3*2**l),"retryDelay")})}s(Ya,"useImag\
e");function zw(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(zw,"results");function Uw(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)A2(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(Uw,"coverLoader");async function A2(e){let t=e.map(r=>r.file),n;try{let r=await ve(Ut,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(A2,"read");function S2({viaProfile:e,game:t,shot:n,index:r}){let o=Ya(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(S2,"Screenshot");function E2({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(K=>K.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[m,h]=R(null),[g,b]=R(null),y=I(!1),x=Rn(r),S=n[g],v=u||ot(S)||!!(g&&!S&&x[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(A)return t.go("games");p(!0),b(null),h(null);
try{let K=await ve(Ut,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!K?.ok||!K.modes?.game?.ok)throw new Error(K?.error||K?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(K.source?.url!==i||K.commit!==e.commit||K.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(K.conflict)throw new Error(
"Another game in Games has this identity.");let E=K.alreadyInstalled?.find(P=>P.sameSource),C=await Xt(r,Ut,{reviewedSource:K.source,identity:K.id,title:K.title,commit:K.commit,mode:"game",...E?{holder:E.
id,reviewedMode:!0}:{}});if(C.error)throw new Error(C.error);b(C.job?.id??C.requestId)}catch(K){h(K.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let N=m||S?.error?.error;return f(We,
{children:[f(W,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(D,{name:v?"loading":A?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),N?a("p",{className:"cs-err\
or",role:"alert",children:N}):null]})}s(E2,"AddGame");function jw({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=ke({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ve(Ut,{action:"discoverDetail",id:i},3e4).catch(b=>({code:"DISCOVER_UNAVAILABLE",error:b.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,m=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?c:p;return ue(()=>{m||d(p)},[m,p]),h?a(C2,{game:h,shell:n,jobs:r,back:o},h.commit):f(We,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(D,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(rt,{quiet:!0,children:"Loading game…"})]})}s(jw,"ListingDetail");function C2({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=Ya(o,e.id,e.cover.sha256),l=I(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),f(We,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(D,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(Wt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(E2,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(S2,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(C2,"GameDetail");var Va=20;function N2({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=$o(),l=Ya(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(D,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(N2,"Cover");function qw({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Br(t,n,r),[i,l]=R(""),c=Fw(n,!!i.trim()),d=c.data?.games??[],u=he(Uw,[]),[p,m]=R(""),[h,g]=R("title"),[b,y]=R(Va),[x,S]=R(null),[v,A]=R(!1),k=I(null),w=I(null),N=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),K=he(()=>zw(d,i,p,h),[d,i,p,h]),E=c.isPending||c.needsDescriptions&&!c.isError,C=d.find(T=>T.id===x);ue(()=>{if(C||!k.current)return;let T=K.findIndex(O=>O.id===
k.current);if(T>=b){y(Math.ceil((T+1)/Va)*Va);return}let L=[...w.current?.querySelectorAll("button")||[]].find(O=>O.dataset.game===k.current);L?.focus(),L?.scrollIntoView?.({block:"nearest"}),k.current=
null},[C,b,K]),ue(()=>{c.isError||A(!1)},[c.isError]);async function P(){c.retryImages();let T=await c.refetch({cancelRefetch:!1});A(T.isError)}s(P,"refresh");function G(T){k.current=T.id,S(T.id)}s(G,
"open");function M(){k.current=K[b].id,y(b+Va)}s(M,"more");function B(T){return U=>{T(U.target.value),y(Va)}}return s(B,"filter"),f("section",{className:"cs-dis",children:[C?a(jw,{entry:C,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,C.id])):f(We,{children:[a(Us,{title:"Discover",children:f(W,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{P()},children:[a(D,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(D,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(l)})]}),f("select",{"aria-label":"Genre",value:p,onChange:B(m),children:[a("option",{value:"",children:"All genres"}),N.map(T=>a("option",{children:T},T))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||v||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:E?a(rt,{quiet:!0,children:"Loading games…"}):!K.length&&c.needsDescriptions?null:K.length?a("div",{ref:w,className:"cs-dis-grid",children:K.slice(0,b).map(T=>a(N2,{game:T,viaProfile:n,
open:G,batch:c.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!E&&b<K.length?a(W,{size:"sm",variant:"outline",onClick:M,children:"Show \
more"}):null]}),e.games.data?a(Ga,{ctx:t,jobs:o,games:r}):null]})}s(qw,"DiscoverPage");var Ww=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var Hw={id:"discover",label:"Discover",Page:qw,flag:"discover",css:[Ww]};function K2({game:e,open:t}){let n=ke({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>jt(Sh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(oa,{children:et(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(oa,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(K2,"Captures");function Cd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Ot;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(zt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(no,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,$t(t)?null:a(js,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(zt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(W,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(zt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(W,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(K2,{game:t,
open:u&&i},"caps")]}s(Cd,"EmulatorBar");function Nd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(W,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(W,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(Nd,"OverPlayer");var Kd="",sm=new WeakMap,$w="hermretro-page-style";function Yw(e){Kd=e}s(Yw,"installPageStyles");function Rd(){return ue(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=sm.get(e);
if(!t){let n=e.getElementById($w);n||(n=e.createElement("style"),n.id=$w,e.head.appendChild(n)),t={count:0,node:n},sm.set(e,t)}return t.node.textContent!==Kd&&(t.node.textContent=Kd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),sm.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Kd}):null}s(Rd,"PageStyle");var Vw=xe(!0),Lr=xe(0),Qa=xe({}),Bd=xe({}),Ki=new Map,Md=new Set,im=s(e=>`side:${e}`,"sideSurface"),Qw=s(e=>`${$}.emulator.${e}`,"sideKey");var Pd=s((e,t)=>Bd.set({...Bd.get(),[e]:t}),"wait");function Td(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=Qw(t.id),r=im(t.id),o=document.documentElement.dataset.shell==="portal";o?
Pd(t.id,!0):qt(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(B2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{Ki.delete(t.id),Pd(t.id,!1),Sn(r)},"onClose")});return Ki.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Pd(t.id,!1),Sn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Td,"openSideEmulator");function R2(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Mt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(R2,"useOnScreen");function B2({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Ot,i=im(r),l=oe(Yt),c=oe(Lr),[d]=R(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):Vw),u=I(null),p=R2(u),m=oe(d)!==!1&&p,h=!!oe(Bd)[r],g=l===i,b=g&&m&&!o;_(()=>{m&&(h||l===null)&&(Pd(r,!1),qt(i))},[l,m,h]),_(()=>()=>Sn(i),[]);let y=ke({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>Qi(jt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=I({checking:b,tick:c}),S=y.data?.code==="NO_GAME";_(()=>Ns("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&Ki.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let V=x.current;x.current={checking:b,tick:c},b&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[b,c]);let v=o?Mo:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[w,N]=R(null),[K,E]=R(!1),C=oe(Qa)[r]??null,P=I(C?.seq??
0),[G,M]=R(null);_(()=>{let V=C?.seq??0;V!==P.current&&(P.current=V,N(null),k(ee=>ee+1))},[C?.seq]);let B=C?.note&&G!==C.seq?C.note:null,{player:T,opened:U}=Qo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await on(Hn,{id:r},3e4)).data,"queryFn"),enabled:g}),L=I(null),O=I(null),q=y.isError?null:Vo(y.data?.game,T.data),H=!!(g&&q&&w!==q),j=g&&T.data?.url?`${U}:${T.data.url}`:null,
ie=Yn({ctx:e,frameKey:j,frameRef:L,onAnnotate:s(V=>Ji(e,v,V),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(Rd,{},"style"),...g?[a(Cd,{capturesOpen:K,ctx:e,focused:ie.focused,game:v,hardwareOn:Y,onAsk:s(()=>Zi(e,v,ie.snap),"onAsk"),onFull:s(()=>{O.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>E(V=>!V),"onToggleCaptures"),player:T},"bar"),B?f("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>M(C.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},
"note"):null,a(In,{game:v,onRefresh:s(()=>k(V=>V+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Dn,{ctx:e,frameKey:j,frameRef:L,game:v,player:T,ready:ie.frame.ready,stageRef:O,visible:!0,
over:a(Nd,{game:v,onLater:s(()=>N(q),"onLater"),onReload:s(()=>k(V=>V+1),"onReload"),rebuilt:H},"over")},"player")]:[a(xr,{onBring:s(()=>qt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(B2,
"SideEmulator");function Jw({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(W,{onClick:s(()=>{n()&&Td(e,t)&&document.documentElement.dataset.shell==="portal"&&Ds("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(Jw,"SideEmulatorRow");function M2(e){let t=e?.name==="tool_call"?Fn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ca||e.error)return null;let n=er(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(M2,"presentedGame");function Zw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
Md.has(u))return!1;Md.add(u);let p=Qa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Qa.set(
{...p,[t]:h}),lr("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Lr.set(Lr.get()+1),i||Yp()===t?!1:Td(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Zw,"presentGame");
var P2=kn();function Xw(e){let t=P2(e,()=>{Md.clear();for(let l of[...Ki.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Fn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(tx.has(u))Lr.set(Lr.get()+1);else if(u===Ca){let p=M2(c);p&&Zw(e,p,{fromBuild:p.buildConversation===!0||Ea(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Lr.set(Lr.get()+1);let u,p=o;try{u=(await on(hl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||Ea(b.sessionId)||Ea(b.conversationId);Zw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(Xw,"watchBuilds");function e1({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Ze(yr);return[a(Cd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(In,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(e1,"Emulator");function t1({shell:e}){let{player:t}=e;return a(Nd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(t1,"EmulatorOverPlayer");var n1=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function T2({shell:e,canMovePlayer:t}){return a(Jw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(T2,"BelowPlayer");function _2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(_2,"EmulatorBadge");var r1={id:"emulator",label:"Emulator",Page:e1,Badge:_2,pad:"flush",BelowPlayer:T2,OverPlayer:t1,css:[n1],register:Xw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Za={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Ko=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function bs(e){if(!Ko(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(bs,"d\
uration");var Xa=s(e=>Ko(e)?`$${e.toFixed(2)}`:"—","usd"),Lt=s(e=>Ko(e)?e.toLocaleString("en-US"):"—","count");function _d(e){return Ko(e)?e<1e4?Lt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(_d,"compact");function cn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(cn,"batchTitle");var lm={gbdk:"GBDK",gbstudio:"GB Studio"},Fr=s(e=>Ko(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),ln=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:bs},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Xa},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Lt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Lt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Lt}],Ja=s((e,t)=>Ko(e.of(t))?e.of(t):null,"reported"),am=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Id=s(e=>am(e)===0,"isRanked");
function cm(e,t){let n=t.filter(r=>Id(r)&&Ja(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(cm,"best");function o1(e,t,n){let r=Math.max(0,...n.map(i=>Ja(e,i)??0)),o=Ja(e,t);
return o===null||r===0?0:o/r}s(o1,"share");function s1(e,t,n){let r=s(o=>Ja(t,o),"value");return[...e].sort((o,i)=>am(o)-am(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(s1,"boardOrder");
var i1=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Ko(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function a1(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ja(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(ln[0]),usd:n(ln[1])}}s(a1,"totals");var I2=[{label:"\
Fastest",metric:ln[0]},{label:"Cheapest to finish",metric:ln[1]},{label:"Fewest mistakes",metric:ln[3]}],l1=s(e=>I2.map(({label:t,metric:n})=>({label:t,run:cm(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function c1(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Ko(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(c1,"toolRows");function dn({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(dn,"useStoreChange");function dm({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ke({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(ah,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(dm,"useCover");function Dd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>kt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Dd,"run\
Labels");function Ri({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=dm({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Wt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Za[r.state]:"No game"})}s(Ri,"RunCart");function Bi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(hn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(Bi,"RunName");var Od=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Za[e.state]??e.state}),"RunState");var D2=5,d1=212,O2=40,G2=6,L2=s(e=>Math.max(0,Math.min(G2,Math.floor((e+O2)/d1)-1)),"stacksThatFit");function u1(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Za.stopped:`${t} of ${e.runs.length} finished`}}s(u1,"batchState");function p1({batch:e}){let{state:t,told:n}=u1(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(p1,"BatchState");function f1({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=dm({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=kt(r.model);return a(Wt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(f1,"StripCart");function m1({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=$o(),d=cn(n),u=Fr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(f1,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(p1,{batch:n})]})}s(m1,"BatchRow");function F2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=$o(),l=cn(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,D2).map(c=>a(f1,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Fr(n)}, ${u1(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(p1,{batch:n})]})]})}
s(F2,"BatchStack");function h1({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[l,c]=R(5*d1);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Mt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,L2(l)).map(d=>a(F2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(h1,"BatchShelf");var z2=8;function um({target:e,store:t,reread:n,onDeleted:r}){let o=dn({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(sh,{batches:u});p&&r(p.deleted)},
"remove"),d=a(yt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(vt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(Ft,{children:[a(W,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(W,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(um,"useDeleteBatches");function g1({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(x=>x!==y):[...p,y]),"tick"),h=um({target:e,store:t,reread:n,onDeleted:s(y=>{u(x=>x?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(x=>x.id===p[0]):null;h.ask(p,y?cn(y):`${p.length} batches`)},"askDelete"),b=d?[a(W,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(W,{disabled:p.length<2||p.length>z2,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(W,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(W,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(W,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(m1,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(g1,"AllBatches");var pm="benchmark",U2=2e4,j2=3e3,b1=s(e=>qt(pm,e),"takePlayer"),el=s(({onClick:e})=>f(W,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function x1({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(Yt)===pm,[d,u]=R(0),[p,m]=R(null),h=I(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>Sn(pm),[]);
let b=I(c);_(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let E=c;return E&&t.call(ph,{store:n,batch:r.id,run:o.folder}).then(C=>({data:C?.
ok?C:{error:C?.error||"This game could not be played."}}),C=>({isError:!0,error:C})).then(C=>E&&x({attempt:d,...C})),()=>{E=!1}},[d,c]);let v=c&&S.data?.url?`${d}:${S.data.url}`:null,k=Yn({ctx:e,frameKey:v,
frameRef:h,visible:c}).frame.ready,w=s(()=>u(E=>E+1),"again"),N=I({heard:!1,wait:null});_(()=>{let E=N.current={heard:!1,wait:null},C=s(P=>{h.current&&P.source===h.current.contentWindow&&P.data?.cs===
Vt.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",C),()=>{window.removeEventListener("message",C),clearTimeout(E.wait)}},[v]);let K=s(()=>{let E=N.current,C=s(()=>{E.heard||
m(v),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?C():E.wait=setTimeout(C,j2)},"onLoad");return _(()=>{if(!v||k)return;let E=setTimeout(()=>m(v),U2);return()=>clearTimeout(E)},[v,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(W,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(In,{game:g,onRefresh:w,
player:S,refreshing:S.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(el,{onClick:w})]})}):a(Dn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:K,player:S,ready:k,visible:!0})]})}s(x1,"PlayView");var q2=[1,2,3,4,5];function Gd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=dn({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(hh,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:q2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(Gd,"Stars");var y1=s(e=>e.stopPropagation(),"keep"),W2={key:"time",down:!1};function H2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(o1(e,t,n)*100)}%`}})})]})}s(H2,"Measure");function $2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...ln.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s($2,"Head");function Y2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:y1,role:"cell",children:!i&&r.result?a(Gd,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:y1,role:"cell",children:r.game?.playable?a(el,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(Y2,"After");function v1({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=W2,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let b=ln.
find(v=>v.key===d.key),y=c?r:s1(r,b,d.down),x=new Map(ln.map(v=>[v.key,c?null:cm(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a($2,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((v,A)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Id(v)?A+1:""}),a("span",{role:"cell",children:a(Ri,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Bi,{catalog:i,label:o.
get(v.folder),marks:l,run:v}),a(Od,{run:v})]}),...ln.map(k=>a(H2,{metric:k,off:!c&&!Id(v),run:v,runs:r,top:x.get(k.key)===v},k.key)),a(Y2,{batch:n,label:o.get(v.folder),onPlay:m,refresh:h,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}s(v1,"Board");var w1="Other",k1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],V2=s(e=>k1.find(([,t])=>t.test(e))?.[0]??w1,"kindOf"),Q2=s(e=>e.reduce((t,n)=>t+n,0),"total");function A1(e){let t=c1(e);return[...k1.map(([n])=>n),w1].map(n=>({name:n,tools:t.
filter(r=>V2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>Q2(n.tools.map(i=>i.counts[o])))}))}s(A1,"toolKinds");var J2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function Z2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:J2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(Z2,"kindRows");function S1({runs:e,labels:t,open:n=[],onOpen:r}){let o=A1(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>Z2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(S1,"ToolTable");function X2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=l1(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Ri,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(X2,"Verdicts");
function eR({batch:e,runs:t}){let n=a1(t),r=e.effort?ur.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",bs(n.seconds)],["Cost",
Xa(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(eR,"Asked");function E1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:y,again:x}){let S=dn(
{call:t.call,store:n,reread:y}),v=um({target:t,store:n,reread:y,onDeleted:m}),A=S.busy||v.busy,k=S.problem||v.problem,w=r.state==="running",N=Tn(w),{runs:K}=r,E=K.filter(B=>!["waiting","running"].includes(
B.state)).length,C=w?K.map(B=>i1(B,N)):K,P=s(async()=>{await S.ask(bh,{batch:r.id}),b()},"stop"),G=s(async()=>{let B=await S.ask(lh,{batch:r.id});B&&await bn(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),M=s(async()=>{let B=await S.ask(fl,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:K.
map(({provider:T,model:U})=>({provider:T,model:U})),effort:r.effort,turns:r.turns});B?x.started(B.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(W,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:cn(
r)}),a("span",{className:"cs-bm-note",children:Fr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(E+1,K.length)}\
 of ${K.length}`:r.state}),w?a(W,{disabled:A,onClick:P,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(W,{disabled:A,onClick:G,size:"sm",variant:"outline",children:"Export"}),w?null:a(W,{disabled:A,
onClick:s(()=>v.ask([r.id],cn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(W,{disabled:A||x.off,onClick:M,size:"sm",variant:"default",children:"Run again"})]})]}),a(eR,{batch:r,
runs:C})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(X2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(v1,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:b,reread:y,running:w,runs:C,sort:c.sort,store:n,target:t}),w?null:a(S1,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:c.open,runs:K}),v.dialog]})}s(E1,"BatchView");var tR="custom";function Ld(e){let t=ke({...Hi(je(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return he(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==tR&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(Ld,"useCatalog");var N1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),K1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function nR(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(ln.map(c=>[c.key,
N1(l.map(c.of).filter(K1))])),rating:N1(i.map(c=>c.rating).filter(K1))}})}s(nR,"modelRows");var rR=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function R1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ke({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(ih,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=he(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=he(()=>nR(c??[]),[c]),u=he(()=>Dd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(W,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:cn(h)}),a("span",{className:"cs-bm-note",children:Fr(h)}),a("span",{className:"cs-bm-note",children:lm[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...ln.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Bi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:lm[h.kind]},"kind")]})}),a("td",{children:`${Lt(h.finished)} of ${Lt(
h.runs)}`}),...ln.map(g=>a("td",{className:rR(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(rt,{quiet:!0,children:"Reading the batches…"},"wait")]}s(R1,"CompareVie\
w");var B1=s((e,t)=>e.map((n,r)=>a(Bn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function M1({items:e,running:t}){let n=Dr(e);return n.flatMap((r,o)=>{let i=za(r,null),l=t&&
o===n.length-1;return[...B1(i.intro,`i${r.key}`),i.entries.length||l?a(Ha,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...B1(i.outro,`o${r.key}`)]})}s(M1,"SimpleChat");var oR=6,sR=600,iR=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,fm=s(e=>e<10?`${e.toFixed(1)} s`:bs(e),"stepSeconds");function aR(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(aR,"sentCode");function lR(e){let t=er(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(lR,"returnedCode");function cR(e){let t=e.split(iR);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(cR,"colored");function P1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,oR).join(`
`).slice(0,sR),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?cR(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(P1,"Clamped");var T1=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),_1=$r(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),m=u??{args:t,returned:n},h=aR(e,m.args),g=he(()=>typeof m.returned=="string"&&m.returned?lR(m.returned):null,
[m.returned]),b=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Fs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${fm(d)}`}):null,g?a("span",{children:`returned ${_d(r??n.length)} characters`}):null]}),a(T1,
{label:"Sent",children:h?a(P1,{code:h,held:i&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(T1,{label:"Returned",children:a(P1,{bad:l==="failed",code:g,more:b})}):null]})});var dR=[];function uR(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(gs,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(ps,{assets:dR,named:!0,tool:e}),a(_1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(uR,"stepView");function pR(e){return a(gs,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${fm(e.took)}`}):null]})},`call${e.number}`)}s(pR,"callView");function fR(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>uR(o,n,r)):e.kind==="call"?pR(e):e.kind==="thought"||e.
kind==="assistant"?a(gs,{at:e.at,since:n,children:a(Sd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(fR,"itemView");function I1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>fR(o,i,n,r))})})}s(I1,"TechnicalChat");var mR=2e3,hR=200,gR=32e3,bR=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function xR(e){let{message:t,notLoaded:n}=Re(e);return n||e?.code===4007||bR.test(t.trim())}s(xR,"ref\
used");function yR(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:hR,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=y?.rows??[];u.rows=y?.reset?[...x]:[...u.rows,...x],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,b=!x.length||!y?.next_cursor}}catch(y){
if(p)return;if(xR(y)){l(!0);return}h+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(mR*2**h,gR)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(yR,"useChatRows");var D1=[["s\
imple","Simple"],["technical","Technical"]],vR=D1.map(([e])=>e);function O1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=yR(e,t,n),d=he(()=>Nr(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=R("simple"),h=I(null),g=I(!0);return ue(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:D1.map(([b,y],x)=>a("button",{...xa(vR,p,x,m,!1),"aria-checked":b===p,onClick:s(
()=>m(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(M1,{items:d,running:n}):a(I1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(O1,"LiveChat");async function wR(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(lu,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(wR,"readStored");function G1({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=he(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ke({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>wR(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=he(()=>c?Nr(c.messages,!1,null,!0,!0):null,[c]),u=De(async p=>{let m=await o.current(lu,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:Fn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(G1,"useStoredChat");function kR(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(kR,"clockAt");var AR=s(e=>en({name:e})[1],"words");function L1({target:e,store:t,batch:n,run:r}){let o=ke({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(vh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(L1,"useTimeline");function F1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:kR(t.at)}),a("span",{children:AR(t.tool)}),t.calls>1?a("small",{children:`×${Lt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Lt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Lt(e.more)} more`}):null]}):null}s(F1,"Timeline");var SR=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],z1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Lt(n)]),"byUse"),xs=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function mm({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(mm,"List");function ER({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(xs,{label:"Time",value:bs(t)}),a(xs,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Xa(e.cost?.usd)}),a(xs,{label:"Model calls",value:Lt(e.calls)}),a(xs,{label:"Tool calls",value:Lt(e.tool_calls)}),a(xs,{bad:e.tool_errors>0,label:"Mistakes",value:Lt(e.tool_errors)}),a(xs,
{label:"Builds",value:Lt(e.builds)}),e.kind?a(xs,{label:"Made with",value:zl[e.kind]}):null]})}s(ER,"Facts");function U1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=je(),h=dn({call:e.call,store:t,reread:p}),g=L1({target:e,store:t,batch:n.id,run:r}),b=G1({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",S=y??r.live,v=Tn(x),A=s(
async()=>{await h.ask(ch,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=z1(S?.tools),
N=z1(g?.errors),K=a(F1,{data:g}),E=[r.game?.playable?a(el,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(W,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(W,{onClick:s(()=>tr(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(W,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${cn(n)} · ${Fr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Ri,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Bi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
Od,{run:r}),y?a(Gd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(ER,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(O1,{
fallback:K,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):K,f("aside",{className:"cs-bm-side",children:[S?a(mm,{label:"Tokens",rows:SR.map(([C,P])=>[C,_d(S.tokens?.[P])])}):
null,w.length?a(mm,{label:"Tools",rows:w}):null,N.length?a(mm,{label:"Mistakes",rows:N}):null]})]})]})}s(U1,"RunView");var CR=600,NR=new Set(["STORE_CHANGED","FLAG_OFF"]),tl={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},j1=s(e=>Object.keys(tl).find(t=>tl[t].fields.includes(e)),"groupOf"),KR={prompt:null,text:"",models:[],
effort:"high"},hm=new Map;function RR(e,t){let n=new Set,r=new Set,o={...KR,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,b=0,y=0,x=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:b},n.forEach(w=>w())},"show"),v=s(w=>{let N=JSON.stringify(o.models);for(let[K,{fields:E}]of Object.entries(tl))r.has(K)||(o={...o,...Object.fromEntries(E.filter(C=>C in w).
map(C=>[C,w[C]]))});g+=JSON.stringify(o.models)===N?0:1},"refresh");async function A(){if(p){m=!0;return}if(u||!c||!r.size)return;let w=[...r],N=Object.fromEntries(w.flatMap(C=>tl[C].fields.map(P=>[P,
o[P]]))),K=[];r.clear(),p=!0,m=!1;try{let C=await c(yh,{store:e,...N});if(C?.ok){i=null,K=w.filter(G=>!tl[G].kept(C.setup,N));let P=g;v(Object.fromEntries(Object.entries(C.setup).filter(([G])=>!w.includes(
j1(G))))),b=g===P?b:Date.now()}else K=w,NR.has(C?.code)?(u=!0,d()):i=C?.error||"The benchmark could not be saved.";S()}catch{K=w}finally{p=!1,y=Date.now()}let E=r.size>0||m;K.forEach(C=>r.add(C)),E&&A()}
s(A,"send");let k=s(()=>{clearTimeout(x),x=setTimeout(()=>{A()},CR)},"later");return{get:s(()=>l,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(N=>r.add(j1(N))),o={...o,...w},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(x),A()},"flush"),reach:s((w,N)=>{c=w,d=N},"reach"),answered:s((w,N)=>{u=!1,!p&&N>y&&(v(w),
S()),r.size&&k()},"answered")}}s(RR,"makeDraft");function q1(e,t){let n=JSON.stringify([e,t.store]);return hm.has(n)||hm.set(n,RR(t.store,t.setup)),hm.get(n)}s(q1,"draftFor");var BR=80;function gm({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(D,{name:"check",size:13}):null},"tick"),r]})}s(gm,"MenuChoice");function W1({effort:e,onChange:t}){let n=Mp(),r=ur.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Pp,role:"menu",children:ur.map(([i,l])=>a(gm,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(W1,"EffortMenu");function Fd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=Mp(),[g,b]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,x=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(b(null),m())},[h.open]);let v=s(async K=>{let E=h.opening(),C=await K;E()?C&&h.close():m()},"answered"),A=s((K,E)=>{
v(u(K,E))},"save"),k=s(K=>{h.close(),d(K)},"choose"),w=s((K,E,C)=>f("button",{disabled:E,onClick:C,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),K]},K),"action"),N=g===
null?[n?w("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,w("Save as new",S||!r,()=>b("")),n?w("Delete",S,()=>{v(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:BR,onChange:s(K=>b(K.target.value),"onChange"),onKeyDown:s(K=>{K.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(W,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??x}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(D,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:Pp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(K=>a(gm,{disabled:S,on:K.id===n?.id,onClick:s(()=>k(K.id),"onClick"),children:K.name},K.
id)),a(gm,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:x},"none")]},"choices"),a("hr",{},"rule"),N,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Fd,"SavedMenu");var H1=24,MR=6,Y1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),$1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function PR({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Ui(e),d=I(null),{providers:u}=t,
p=he(()=>Vr(u),[u]),m=he(()=>new Set(n.map(g=>mr(g.provider,g.model))),[n]),h=ji(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(qi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Ts(()=>{}):null,onStar:c,picked:s(g=>m.has(mr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(PR,"ModelPanel");function TR({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=kt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Y1,{}):a(hn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}s(TR,"ModelChip");function V1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=dn({call:l,store:n.store,reread:c}),[h,g]=R(!1),b=I(null),[y,x]=R(null),S=n.lineups!==null&&n.asked>=o.alone,v=S?u.find(P=>y?P.id===y.id:$1(P.models,
p))??null:null;_(()=>{x(null),n.asked<o.alone&&c()},[o.taken]);let A=he(()=>Vr(i.providers),[i.providers]),k=s(P=>{let G=p.filter(M=>M.provider!==P.provider||M.model!==P.model);(G.length<p.length||p.length<
H1)&&(x({id:v?.id??null}),r.change({models:G.length<p.length?G:[...p,P]}))},"toggle"),w=s(async(P,G)=>{let M=await m.ask(uh,{id:G,name:P,models:p});return M&&(d({lineups:M.lineups}),x({id:M.lineup})),
!!M},"save"),N=s(async()=>{let P=await m.ask(dh,{id:v.id});return P&&(d({lineups:P.lineups}),x({id:null})),!!P},"remove"),K=s(P=>{let G=u.find(M=>M.id===P);x({id:G?.id??null}),G&&r.change({models:G.models})},
"choose"),E=s(P=>A.get(P.provider)??P.provider.slice(0,1).toUpperCase(),"mark"),C=s(P=>`${P.provider}:${P.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,MR).map(P=>a("i",{children:a(hn,{className:"cs-bm-chip-mark",letters:E(P),slug:P.
provider})},C(P)))},"marks"):null,p.every(i.available)?null:a(Y1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(yt,{open:h,onOpenChange:g,children:h?f(vt,{className:"cs-bm-sheet",onCloseAutoFocus:s(P=>{P.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Fd,{busy:m.busy,changed:v?!$1(v.models,p):!0,chosen:v,items:u,off:!S,onChoose:K,onClosed:m.forget,onDelete:N,onSave:w,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(W,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(P=>a(TR,{mark:E(P),missing:!i.available(P),onRemove:s(()=>k(P),"onRemove"),pair:P,provider:i.providers.find(G=>G.slug===P.provider)},C(P)))}),a(
PR,{catalog:i,ctx:e,full:p.length>=H1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(V1,"ModelsBox");var _R=8e3;function Q1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=dn({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let b=t.choices(),y=await c.
ask(mh,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(fh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Fd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:_R,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(Q1,"PromptBox");function IR({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(fl,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(W,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}s(IR,"RunBox");function J1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=q1(t.key,n),c=oe(l),d=Ld(t),u=dn({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Q1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(V1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(W1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(IR,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(J1,"Setup");function Z1(){let e=pe(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new $n;if(pe()!==e)throw new Error(
"The connection changed.");return gt(n,o,i)},"call")}}s(Z1,"benchmarkTarget");var X1=2e3,zd="plugin.hermretro.benchmark";function ek({target:e,store:t,open:n}){let r=ke({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(xh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?X1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ke({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(gh,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?X1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof F.
onEvent=="function"?F.onEvent(zd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(ek,"useWatch");var DR=s(()=>ar().replaceAll("-","").slice(0,16),"requestId");function OR({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),[b,y]=R({}),x=I(
null),[S]=R(()=>Date.now()),v=Ld(t),A=he(()=>Vr(v.providers),[v.providers]),{history:k,batch:w,refresh:N}=ek({target:t,store:n.store,open:l?.batch??null}),K=k.data?.ok?k.data.batches:null,E=K?.find(Y=>Y.
state==="running")??null,C=!!K&&k.dataUpdatedAt>=S;_(()=>{l===void 0&&C&&c(E?{batch:E.id}:null)},[l,C,E]);let P=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,G=P&&l.run?P.runs.find(Y=>Y.folder===
l.run):null,M={catalog:v,marks:A,store:n.store,target:t},B=s(Y=>(x.current?.asked!==Y&&(x.current={asked:Y,request:DR()}),x.current.request),"requestFor"),T=s(Y=>{x.current=null,N(),c({batch:Y.id})},"\
started"),U=s(Y=>{c(null),m(Y)},"compare"),L=s(Y=>{c(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),m(V=>V?.some(ee=>Y.includes(ee))?null:V)},"close"),O=s(Y=>{N(),L(Y)},"left");
_(()=>typeof F.onEvent=="function"?F.onEvent(zd,Y=>Y?.payload?.deleted&&L(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{K&&!K.length&&g(!1)},[K]);let q=he(()=>Dd(P?.runs??[],v),[P,v]),H=h?"\
All batches":"Benchmark",j=d&&P?.id===d.batch?P.runs.find(Y=>Y.folder===d.run):null,ie=s(Y=>{b1(()=>u(null)),u({batch:P.id,run:Y})},"onPlay");if(j)return a(x1,{...M,back:G?q.get(G.folder):cn(P),batch:P,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:j},`play ${j.folder}`);if(G)return a(U1,{...M,batch:P,label:q.get(G.folder),onBack:s(()=>c({batch:P.id}),"onBack"),onPlay:ie,refresh:N,reread:r,run:G},"run");
if(P)return a(E1,{...M,again:{off:!!E,requestFor:B,started:T},arranged:b.batch===P.id?b:{},back:H,batch:P,ctx:e.ctx,labels:q,onArrange:s(Y=>y(V=>({...V.batch===P.id?V:{},...Y,batch:P.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:O,onPlay:ie,onRun:s(Y=>c({batch:P.id,run:Y}),"onRun"),refresh:N,reread:r},"batch");if(p&&!l)return a(R1,{...M,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let Y=w.data?.error||w.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(W,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(rt,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&K?.length?a(g1,{batches:K,onBack:s(()=>g(!1),"onBack"),onCompare:U,onDeleted:O,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(eo,{id:"platformer"},"level"),i,a(J1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:C,
running:!!E,requestFor:B,started:T,refresh:N}},"setup"),K?.length?a(h1,{batches:K,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(OR,"Views");var bm=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function tk({shell:e}){let t=je(),n=Z1(),r=[$,"benchmark",n.key],o=ke({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(oh),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof F.onEvent=="function"?F.onEvent(zd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return bm(a(OR,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?bm([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):bm([i,a(rt,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(tk,"Benchmark");var nk=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var rk=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var ok=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var GR="96px",LR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",FR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",sk=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${LR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${FR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${GR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var ik={id:"benchmark",label:"Benchmark",Page:tk,pad:"flush",css:[nk,sk,rk,ok],flag:"benchmark"};var xm=[Lw,Ty,Hw,r1,ik];var ak=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),lk=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var ck=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Ud(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Ud,"rngOf");var Et=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),tn=32;function dk(e){let t=Math.ceil(e.W/tn)+1,n=Math.ceil((e.H+64)/tn)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/tn)),d=Math.min(t-1,Math.floor((l.x+l.w)/tn)),u=Math.max(0,Math.floor((l.y+64)/tn)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/tn));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(dk,"indexColliders");function ys(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/tn)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/tn)),d=Math.max(0,Math.floor((n.y-8+64)/tn)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/tn));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(ys,"near");function nn(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ys(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ys(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)Et(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)Et(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(nn,"physStep");function uk(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of ys(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of ys(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(uk,"solidAt");var vs=2,pk=1e3/60,zR=150,UR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function jR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/vs),Math.ceil((i.right-n.left)/vs)])}return r}s(jR,"flatSpans");function fk({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,S="",v="",
A="",k=null,w=null,N=null,K=0,E=null,C=null,P=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*vs}px`);let G=s(()=>{k!==null&&l(k),k=null,N=null},"pause"),M=s(H=>{if(k=null,g()||
P()){G();return}K+=Math.min(100,H-(N??H)),N=H;let j=0;for(;K>=pk&&j<4;)x.step(),K-=pk,j++;j&&x.render(),k=i(M)},"frame"),B=s(()=>{if(w=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){G();return}let j=Math.ceil(H.width/vs),ie=Math.ceil(H.height/vs),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=jR(e,t),ee=JSON.stringify(V),te=ql(e,p),ne=UR(te.rgb);if(te.
css!==A&&e.style.setProperty("--cs-at-bg",te.css),A=te.css,!x||x.W!==j||x.H!==ie||S!==ee){let me=x;if(x=n(o),x.build(j,ie,{flat:V}),S=ee,t.style.width=`${j*vs}px`,t.style.height=`${ie*vs}px`,x.attach(
t,ne),P())for(let ce=0;ce<90;ce++)x.step();me&&Object.assign(x,{score:me.score,coinsGot:me.coinsGot}),(Y||me?.arriving)&&(x.arrive(),x.arriving=Y),x.render()}else v!==ne&&(x.setPalette(ne),x.render());
!!x.arriving!==Y&&(Y&&x.arrive(),x.arriving=Y,x.render()),v=ne,!P()&&k===null&&(k=i(M))},"sync"),T=s((H,j=!x)=>{g()||w!==null||E||(j?E=u(()=>{E=null,B()}):w=c(B,H))},"schedule"),U=s(()=>{E?.(),E=null,
w!==null&&d(w),w=null},"cancelSync"),L=s(()=>{(g()||P())&&G(),!E&&(U(),T(0))},"motionChanged"),O=s(()=>{if(g())G(),e.style.removeProperty("--cs-at-bg"),A="",C?.(),C=null;else if(!C){let H=m("data-at-f\
lat",()=>T(zR)),j=y(()=>T(0));C=s(()=>{H(),j()},"unwatchPage")}U(),T(0,!0)},"visibilityChanged"),q=b(O);return h?.addEventListener("change",L),O(),()=>{G(),U(),C?.(),q(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",L)}}s(fk,"runAttract");function hk(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of qR(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(hk,"buildSurfaces");function qR(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of ys(e,e.sGrid,d))if(Et(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(qR,"standRuns");function WR(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ys(e,e.sGrid,c))if(Et(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(WR,"trimSpan");function ks(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(ks,"surfaceAt");function zr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=nn(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:ks(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(zr,"simulate");function gk(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=nn(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(gk,"trail");function vm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=nn(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:ks(e,r.x+10/2,r.y+28)}return null}s(vm,"landsFrom");var mk=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function bk(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of mk)r(zr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of mk)r(zr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(zr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(zr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(bk,"edgesFor");function qd(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(qd,"withoutMovers");function xk(e){qd(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,bk(e,t))})}s(xk,"buildEdges");function yk(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of As(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,N)=>N.y-w.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,y=s((w,N)=>{if(w>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let K=N;K<N+3;K++)if(!t(K,w)||e.at(K,w)!==0||e.at(K,w-1)!==0||e.at(K,w-2)!==0||e.
at(K,w+1)!==0||K>0&&e.at(K-1,w)!==0&&K===N||e.at(K+1,w)!==0&&K===N+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let N of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+w,N)){b={r:m+w,c:N};
break}if(b)break}if(!b){i.add(p.id);continue}let{r:x,c:S}=b;for(let w=S;w<S+3;w++)e.grid[x*e.cols+w]=5;let v={x:S*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let A=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/tn));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/tn));w++)for(let N=Math.max(0,Math.floor(v.x/tn));N<=Math.min(A-1,Math.floor((v.x+v.w)/tn));N++)e.oGrid[w*A+N].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!WR(e,k)){i.add(p.id);continue}e.surfaces.push(k),qd(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,bk(e,w))}),l++}return l}s(yk,"connect");function As(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(As,"shortest");function vk(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(vk,"firstEdge");function wk(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(b=>{for(let y of e.solids)if(Et({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Et({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=s(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=s((b,y)=>{let x=[];for(let S of b){
let v={x:S.x,y:S.y,w:12,h:16};if(i(v)||c(v))return null;x.push(S)}for(let S of x)y&&(S.arc=y),e.coinSpots.push(S);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));qd(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of x){
let v=gk(e,S.tx,y.y,S.lx);if(!v)continue;let A=[],k=null;for(let C of v)(!k||Math.hypot(C.x-k.x,C.y-k.y)>=30)&&(A.push({x:Math.round(C.x)-6,y:Math.round(C.y)-8}),k=C);let w=A.slice(1,-1).filter(C=>!i(
{x:C.x,y:C.y,w:12,h:16}));if(w.length<3)continue;let N=Math.floor((w.length-Math.min(4,w.length))/2),K={from:b,to:S.to,tx:S.tx,lx:S.lx,coins:[]},E=d(w.slice(N,N+Math.min(4,w.length)),K);if(E){K.coins=
E,e.arcs.push(K);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(y=>y.length);b++){let y=h[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(S=>S.from===b.id||S.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let S=0;S<y&&e.coinSpots.length<m;S++){let v=b.l+S*x,A=v+x,k=A-v>=90&&t()<.6?3:2,w=30,N=t()<.25?52:0,K=(k-1)*w,E=v+K/2+t()*Math.max(
0,A-v-K);d(Array.from({length:k},(C,P)=>({x:Math.round(E+(P-(k-1)/2)*w)-6,y:b.y-22-N})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let A of e.surfaces)
b.x+6>=A.l-1&&b.x+6<=A.r+1&&A.y>=b.y+16&&(!x||A.y<x.y)&&(x=A);if(!x)return!1;let S={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(Et(S,y))return!0;let v={...S,vy:-6.6};for(let A=0;A<90;A++){if(nn(e,v,
!1),Et(v,y))return!0;if(v.vy===0&&A>2)break}return!1})}s(wk,"placeCoins");function kk(e,t,n,{flat:r=[]}={}){let o=Ud(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((M,B)=>M<0||M>=i||B<0||B>=l?0:d[B*i+M],"at"),p=s((M,B,T)=>{M>=0&&M<i&&
B>=0&&B<l&&(d[B*i+M]=T)},"set"),m=s(M=>c+M*24,"cellY"),h=s((M,B)=>B>=1,"free"),g=l-2;for(let M=0;M<i;M++)p(M,g,1),p(M,g+1,2);let b=new Uint8Array(i),y=s((M,B)=>{for(let T=Math.max(0,M);T<=Math.min(i-1,
B);T++)b[T]=1},"claim"),x=s((M,B)=>{for(let T=M;T<=B;T++)if(T<2||T>i-3||b[T])return!1;return!0},"open"),S=[],v=s((M,B,T)=>{for(let U=1;U<=T;U++)p(M,g-U,6),p(M+1,g-U,6);S.push({c:M,dir:B,h:T,x:M*24,y:m(
g-T),timer:60+Math.floor(o()*300)}),y(M-1,M+2)},"pipe");for(let[M,B]of r)y(Math.floor(M/24)-1,Math.ceil(B/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let M=Math.floor(i/26);for(let B=0;B<M*3&&S.length<2+M;B++){let T=4+Math.floor(o()*(i-8));x(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let A=[];if(i>=14){let M=Math.max(1,Math.round(i/18));for(let B=0;B<M*6&&A.length<
M;B++){let U=3+Math.floor(o()*(i-6-2));if(x(U-2,U+2+1)){for(let L=U;L<U+2;L++)p(L,g,0),p(L,g+1,0);A.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(l>=9){let M=Math.floor(i/22);for(let B=0,T=0;B<M*6&&T<M;B++){
let U=2+Math.floor(o()*2),L=3+Math.floor(o()*(i-6-2*U));if(x(L-1,L+2*U)){for(let O=0;O<U;O++)for(let q=0;q<=O;q++)p(L+O,g-1-q,8),p(L+2*U-1-O,g-1-q,8);y(L-1,L+2*U),T++}}}if(l>=18){let M=Math.floor(i/30);
for(let B=0,T=0;B<M*8&&T<M;B++){let U=4+Math.floor(o()*Math.min(6,l/4)),L=4+Math.floor(o()*(i-9)),O=x(L-1,L+2);for(let q=1;q<=U+2&&O;q++)for(let H=L-1;H<=L+2;H++)(!h(H,g-q)||u(H,g-q)!==0)&&(O=!1);if(O){
for(let q=1;q<=U;q++)p(L,g-q,8),p(L+1,g-q,8);p(L-1,g-U,5),p(L+2,g-U,5),y(L-1,L+2),T++}}}let k=[],w=s((M,B,T=3)=>{for(let U=0;U<=T;U++)if(u(M,B+U)!==0&&U>0)return!1;return u(M,B)===0},"clear");{let M=[];
for(let B=g-3;B>=1;B-=3)M.push(B);M[M.length-1]>1&&M.push(1),M.forEach((B,T)=>{let U=T===M.length-1,L=(T%2?0:3)+Math.floor(o()*2),O="";for(;L<i;){let q=U?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let ne=L;ne<
Math.min(i,L+q);ne++)H.push(ne);let j=s(ne=>u(ne,B-1)===0&&(B<2||u(ne,B-2)===0),"head"),ie=H.filter(ne=>h(ne,B)&&u(ne,B)===0&&j(ne)&&w(ne,B,2)),Y=H.filter(ne=>h(ne,B)&&u(ne,B)===0&&j(ne)&&w(ne,B,2)),V=o();
(U||T===0)&&(V=0);let ee=V<.52?"ledge":V<.84?"brick":"qline";ee===O&&ee!=="ledge"&&(ee="ledge"),ee==="island"&&(B>g-4||Y.length<3||Y.some(ne=>!h(ne,B+1)||u(ne,B+1)!==0))&&(ee="ledge"),(ee==="brick"||ee===
"qline")&&Y.length<3&&(ee="ledge");let te=!1;if(ee==="ledge")for(let ne of ie)p(ne,B,5),te=!0;else if(ee==="brick"){for(let me of Y)p(me,B,3);let ne=Y[1+Math.floor(o()*(Y.length-2))];p(ne,B,4),te=!0}else if(ee===
"island"){for(let ne of Y)p(ne,B,1),p(ne,B+1,2);te=!0}else{for(let ne=0;ne<Y.length;ne+=2)p(Y[ne],B,4);te=!0}te&&(O=ee),L+=q+(te?2+Math.floor(o()*2):1)}})}let N=[];if(e>=300&&l>=8)for(let M of[1,-1]){
let B=Math.max(4,Math.floor(i/4)),T=[];for(let O=3;O<g-3;O++)for(let q=0;q<B;q++){let H=M>0?i-1-q:q;(u(H,O)===5||u(H,O)===3)&&u(H,O-1)===0&&u(H-M,O-1)===0&&h(H,O-1)&&T.push([H,O])}if(!T.length)continue;
let[U,L]=T[Math.floor(o()*T.length)];p(U,L-1,7),N.push({c:U,r:L-1,x:U*24,y:m(L-1),timer:100+Math.floor(o()*200),dir:-M})}let K=null;if(i>=18){for(let M=i-5;M>i-11;M--)if(u(M,g)===1&&u(M,g-1)===0&&u(M+
1,g-1)===0){K={x:M*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let M of A){let B=g-3,T=M.c0*24-40,U=(M.c1+1)*24-8+48;for(let L=Math.floor(T/24)-1;L<=Math.ceil(U/24);L++)for(let O of[B,B-1])u(L,O)===
5&&p(L,O,0);for(let L=Math.floor(T/24)-2;L<=Math.ceil(U/24)+1;L++)for(let O of[B-2,B-3])(u(L,O)===3||u(L,O)===4)&&p(L,O,5)}let E=[],C=[];for(let M=0;M<l;M++){let B=0;for(;B<i;){let T=u(B,M);if(T===1||
T===2||T===3||T===6||T===7||T===8){let U=B;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,M));)U++;E.push({x:B*24,y:m(M),w:(U-B+1)*24,h:24,kind:"tile"}),B=U+1}else if(T===4){let U={c:B,r:M,x:B*24,y:m(M),active:!0,
bump:0,reset:0};k.push(U),E.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),B++}else if(T===5){let U=B;for(;U+1<i&&u(U+1,M)===5;)U++;C.push({x:B*24,y:m(M),w:(U-B+1)*24,h:8,kind:"ledge"}),B=U+1}else B++}}
let P=[];for(let M of A){let B=m(g-3);if(B<48)continue;let T=M.c0*24-40,U=(M.c1+1)*24-8,L={x:T,y:B,w:48,h:8,x0:T,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};P.push(L),C.push(L)}let G={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:E,oneways:C,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:P,cannons:N,flag:K,rng:o,groundY:m(g)};dk(G),hk(G),xk(G),G.steps=yk(G,h),wk(G,o),G.decos=[];for(let M=0;M<
i;M++){if(u(M,g)!==1||u(M,g-1)!==0)continue;let B=o();B<.22?G.decos.push({type:"bush",x:M*24,y:G.groundY}):B<.36?G.decos.push({type:"flower",x:M*24+4,y:G.groundY,ph:Math.floor(o()*60)}):B<.42&&G.decos.
push({type:"tree",x:M*24,y:G.groundY})}return G}s(kk,"buildLevel");var Ak={pickGoal(e){let t=this.L,n=this.girl,r=As(t,e.id),o=[],i=s((m,h,g)=>{let b=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=nn(i,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&Et(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,y=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Et(l,y))&&!!ks(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(vm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(vm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:ks(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?ks(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=zr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=As(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:ks(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=zr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=As(t,c.id),e.pathsFrom=c.id);let m=vk(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let y=zr(t,r,o,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let y=zr(t,r,o,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=nn(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Et(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Et(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var HR=[-1,1],$R=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],YR={bug:[20,15],spiny:[20,14],blob:[18,13]},Sk={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=nn(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=nn(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=YR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:nn(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;uk(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Et(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!Et(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};Et(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,Et(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of HR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of $R)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Ek={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Wd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Ek,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Ek,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var VR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],wm=VR.map(e=>[...e].reverse().join("")),QR=22,Hd=12,$d=15,km=s(([e,t])=>[QR-1-e,t],"ngM"),Am={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(km),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(km),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(km)},Ck=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],JR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Rk(){return Array.from({length:40},()=>Array(30).fill("."))}s(Rk,"ngGrid");function Ur(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Ur,"ngPut");function rl(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Ur(e,n+l,r+i,o[l])})}s(rl,"ngStamp");function Sm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Ur(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(Sm,"ngLine");function ol(e,t,n,r,o,i){
Sm(e,t,n,r,o,i),Sm(e,t+1,n,r+1,o,i)}s(ol,"ngThick");var Yd=s(e=>e*Math.PI/180,"ngRad");function Nk(e,t,n,r,o,i){let l=e+Math.sin(Yd(n))*o,c=t+Math.cos(Yd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Yd(
d))*i,ey:c+Math.cos(Yd(d))*i}}s(Nk,"ngLimb");function Bk(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Bk,"ngOutline");function Vd(e,t,n=()=>!0){let r=Rk();t(r),Bk(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Vd,"n\
gLayer");var Ss={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Kk(e){let t=Rk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(E=>{let[C,P]=e.legs[E];return{k:E,...Nk(n+(E==="f"?1:-2),i,C,-P,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(E=>E.ey)):-e.lift;i+=c;for(let E of l)E.ky+=c,E.ey+=c;let d=e.lean||0,u=i-2,p=u-Ck.length,m=p+1,h=n-Hd+d,g=p-wm.length+1+(e.lag||0),b=s(E=>{let C=n+d+(E==="\
f"?Ss.dx:-Ss.dx),[P,G]=e.arms[E];return{sx:C,...Nk(C,m+1,P,G,Ss.upper,Ss.fore)}},"arm"),y=s((E,C)=>{let P=Ss.thick?ol:Sm,G=Ss.ink||"W";P(E,C.sx,m+1,C.kx,C.ky,G),P(E,C.kx,C.ky,C.ex,C.ey,G),Ss.hand&&Ur(
E,C.ex,C.ey+1,"W")},"drawArm"),x=s((E,C,P)=>{let G=Math.round(C.ex),M=Math.round(C.ey)+1;for(let B=-1;B<=(P?2:1);B++)Ur(E,G+B,M,"K");Ur(E,G,M-1,"K"),Ur(E,G+1,M-1,"K")},"shoe"),S=wm.slice($d),v=S.map(E=>E.
slice(0,Hd-1)),A=S.map(E=>".".repeat(Hd-1)+E.slice(Hd-1));rl(t,v,h,g+$d);let k=b("b");Vd(t,E=>y(E,k));let w=l[0];Vd(t,E=>{ol(E,n-2,i,w.kx,w.ky,"W"),ol(E,w.kx,w.ky,w.ex,w.ey,"W")}),x(t,w,!1),rl(t,JR[e.
skirt||"still"],n-6,u),rl(t,Ck,n-5+d,p);let N=l[1];if(Vd(t,E=>{ol(E,n+1,i+1,N.kx,N.ky,"W"),ol(E,N.kx,N.ky,N.ex,N.ey,"W")},(E,C,P)=>!(P==="K"&&C<i+1)),x(t,N,!0),rl(t,wm.slice(0,$d),h,g),rl(t,A,h,g+$d),
e.blink)for(let[E,C]of Am.open)Ur(t,h+E,g+C,"W");if(e.eyes==="x"){for(let[E,C]of Am.hurtW)Ur(t,h+E,g+C,"W");for(let[E,C]of Am.hurtK)Ur(t,h+E,g+C,"K")}let K=b("f");return Vd(t,E=>y(E,K)),Bk(t),t.map(E=>E.
join(""))}s(Kk,"ngDraw");var ZR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Mk(){let e={};for(let[t,n]of Object.entries(ZR))e[t]=Array.isArray(n)?n.
map(Kk):Kk(n);return e}s(Mk,"ngFrames");var Pk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Tk=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],_k=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Em=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Ik=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Dk=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Cm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Ok=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Gk=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Lk=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Fk=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],zk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Uk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],jk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Wr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Wr,"canvas");function qr(e,t){let n=Wr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(qr,"sprite");function XR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(XR,"outlined");function jr(e,t){let n=qr(e,t);return[n,qk(n)]}s(jr,"pair");function qk(e){let t=Wr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(qk,"flipped");var eB=Mk();function Wk(e){let t=Wd[e],n=s((i,l)=>{let c=i[0].length+2,d=qr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
XR(d,t.girlLine),[d,qk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(eB).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:Gk.map(i=>jr(i,t.bug)),bugFlat:jr(Lk,t.bug),spiny:Fk.map(i=>jr(i,t.spiny)),blob:zk.map(i=>jr(i,t.blob)),blobFlat:jr(Uk,t.blob),bat:jk.map(i=>jr(i,t.bat)),bullet:jr(Tk,t.bullet),cannon:jr(
Ik,t.cannon),coin:Pk.map(i=>qr(i,t.coin)),coinHud:qr(Dk,t.coin),wing:jr(_k,t.wing),heart:qr(Cm,{K:t.hud[0],R:t.hud[2]}),heartOff:qr(Cm,{K:t.hud[0],R:t.hud[4]}),spark:Ok.map(i=>qr(i,{W:t.spark})),q:qr(
Em,{K:t.block[3]}),qHi:qr(Em,{K:t.block[2]})}}s(Wk,"makeSprites");var tB={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},nB={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},sl=new Map;function Hk(e,t){return sl.has(e)||(sl.size>300&&sl.clear(),sl.set(e,t())),
sl.get(e)}s(Hk,"remember");function Qd(e,t){return Hk(`t|${e}|${t}`,()=>{let n=Wr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(tB[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Qd,"pixelText");function $k(e,t){return Hk(`s|${e}|${t}`,()=>{let n=Wr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=nB[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s($k,"smal\
lText");function Yk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Qd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Qd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Qd("DEMO PLAY",n.hud[3]),p=Qd("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(Yk,"drawHud");var rB=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),oB=[[3,3],[20,3],[3,20],[20,20]],sB=[[4,4],[19,4],[4,19],[19,19]],iB=[0,0,1,2,3],aB=[-6,-2,2,6],lB=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Vk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Wd[e],this.spr=Wk(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Wr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Wr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(rB);for(let y=0;y<r;y++){let x=y/r*h,S=Math.min(
h-1,Math.floor(x)),v=x-S;for(let A=0;A<n;A++){let k=S;S<h-1&&v>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&v>.9&&(k=S+1-((A+y*3)%4===0?1:0));let w=(y*n+A)*4,N=b[k];g.data[w]=N[0],g.data[w+1]=N[1],g.data[w+2]=N[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let x=y/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,y,1,1);if(t.moon){let y=Math.round(n*.84),x=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let v=-9;v<=9;v++)v*v+S*S<=81&&(v+4)**2+(S-2)**2>40&&i.fillRect(y+v,x+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let b=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,b,y,x,S)=>{i.fillStyle=S;for(let v=0;v<n;v++){let A=Math.round(g+h*(.5+.5*Math.sin(v*b+x))+h*.35*Math.sin(v*y+x*2));i.fillRect(v,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Wr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let b=e.at(g,h),y=g*24,x=e.oy+h*24;b===1?this.drawGround(p,y,x,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):b===2?this.drawDirt(p,y,x,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):b===3?this.drawBrick(p,y,x):b===5?this.drawLedge(p,y,x,e.at(g-1,h)!==5,e.at(g+1,h)!==5):b===8&&this.drawStone(p,y,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of oB)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of sB)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=iB[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage($k(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of aB)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||Yk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of lB)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var il=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ud(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=kk(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=As(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(nn(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(il.prototype,Ak,Sk,Vk);var Qk={id:"platformer",css:[ck],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=fk({host:e,canvasEl:r,
makeWorld:s(i=>new il(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Jd=[Qk];var Jk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Zk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Xk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Q};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:22px
34px 18px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 34px/1 ${$e};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-subhead{align-it\
ems:center;
display:grid;grid-template-columns:1fr minmax(0,4fr) 1fr;margin-bottom:18px}.cs-opt-subhead h2{margin:0;overflow-wrap:anywhere}.cs-opt-subhead button{appearance:none;background:none;border:0;color:var\
(--ui-accent);
cursor:pointer;font:700 16px/1 ${Q};justify-self:start;padding:6px;text-transform:uppercase}.cs-opt-subhead button:hover{color:var(--ui-text-primary)}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:24px;\

justify-content:center;margin:20px 0 26px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;font:700 16px/1 ${$e};padding:0;text-transform:upper\
case}
.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-underline-offset:6px}.cs-opt-tabs.at button[aria-se\
lected=true]{
background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(\
0,1fr)}
.cs-opt-body.aside{align-items:center;grid-template-columns:minmax(0,1fr) 190px}.cs-opt-heading{align-items:center;color:var(--ui-accent);display:flex;font:700 11px/1.3 ${Q};gap:12px;letter-spacing:.0\
95em;
margin:20px 9px 6px;text-transform:uppercase}.cs-opt-heading:first-child{margin-top:0}.cs-opt-heading::after{background:var(--ui-stroke-secondary);content:"";flex:1;height:1px}.cs-opt-list:has(.cs-opt\
-heading){
max-height:max(205px,100cqh - 320px);scroll-snap-type:none}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:auto;overscroll-behavior:contain;position:relative\
;
scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 16px;align-items:center;cursor:pointer;display:grid;font:700 18px/1 ${$e};grid-template-columns\
:var(--cs-opt-mark)
minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.preview{grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) max-content 190px;h\
eight:auto;
padding-block:4px}.cs-opt-row.pick{grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-se\
condary);
font-weight:700;overflow:hidden;text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 \
10.5px/1.3
${Q};letter-spacing:.12em;margin-top:4px;white-space:normal}.cs-opt-row>span{align-items:center;color:var(--ui-text-primary);display:inline-flex;gap:14px;padding-left:14px}.cs-opt-row>span:has(button+\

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
h3{color:var(--ui-text-primary);font:700 26px/1 ${$e};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${Q};margin:0}.cs-opt-dlg form{display:grid;gap:14px}\

.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${$e};letter-spacing:.12em;outline:none;
padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${Q};letter-spacing:\
normal;
text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:pointer;font:700 19px/\
1
${$e};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}.cs-opt-dlg butto\
n.danger{
color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{border-top:1px solid var(--ui-stroke-secondary);padding-top:18px;color:var(--ui-text-tertiary);display:flex;flex\
-wrap:wrap;
font:700 10.5px/1 ${Q};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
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
span:has(button+button){min-width:100px}.cs-opt-row>span{gap:8px;padding-left:6px}}`;var eA=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function tA(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[dc,eA,Cp,Xk,Zk,...Jd.flatMap(n=>n.css??[]),...e.flatMap(t),Jk].join("")}s(tA,"composeStyles");var cB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),dB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),nA=/^[a-z][a-z0-9-]*$/,uB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Mi=s(e=>typeof e=="function","isFunction");function pB(e,t=ak){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!nA.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!Mi(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...rA(l,d,
cB,n,t,p).map(h=>({...h,owner:l.id}))),!Mi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!nA.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Mi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...rA(h??{},g,dB,n,t,p||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!uB.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Mi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Mi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(pB,"pageProblems");function rA(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Mi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(rA,"describe");function fB(e,{events:t,slots:n}){let r=pB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(fB,"wirePages");var Nm=fB(xm,{events:Ii,slots:rp});Yw(tA(xm));var oA=Nm.pages,Km=s(e=>oA.find(t=>t.id===e)??null,"pageById");function sA(e,t=oA){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(sA,"visiblePages");var mB=kn();function iA(e){let t=mB(e);for(let n of Nm.
registers)n(e);for(let{name:n,fn:r}of Nm.listeners)t.add(Ii.on(n,o=>{t.active()&&r(o,e)}))}s(iA,"startPages");var Zd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Es=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],hB=["games","benchmark"],Xd=Object.fromEntries(Es.map(e=>[e.id,hB.includes(e.id)?"keep":"delete"])),Pm=s(
e=>Es.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ll(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(ll,"connectionOf");function Tm(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(Tm,"appProfile");var al="resetDone",Bm=["history","logs","games","benchmark","chats","settings","toolchain"],gB=6e5,Mm=s(e=>Es.find(t=>t.id===e)?.label??
e,"label");function aA(e,t={},n=Es){let r={...e},o={};for(let{id:c}of Es)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(aA,"settleChoices");function _m(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Bm.filter(t).map(n=>({id:n,label:Mm(n)})),...t("profile")?[{id:"profile",label:Mm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(_m,"resetSteps");
async function bB(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Ae),Gh(
t,e.route)}s(bB,"deleteStudioProfile");async function Rm(e,t,n={}){let r=await Cn(e,Th,{part:t,...n},gB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Mm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Rm,"backendPart");function lA(e){let t=Ge(e,al);return t&&typeof t=="object"?t:null}s(lA,"pendingReset");function Im(e){Te(
e,al,null)}s(Im,"forgetReset");function xB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ll(t)}s(xB,"sameInstall");async function Dm(e){try{return ei(await Cn(e,Mn,{action:"status"},15e3))}catch{
return ei(null)}}s(Dm,"installIdle");async function cA({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:l,root:c,version:d,parts:u,owner:p,onStep:m=s(()=>{},"onStep")}){let h=p,g=_m(t),b=new Set,
y=s(()=>Pm(u).filter(v=>!b.has(v.id)).map(v=>v.label),"kept"),x={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:l},S=t.profile==="delete";for(let[v,A]of g.entries()){m(v);try{
if(A.id!=="update"&&!b.has("profile")){let k=await Zt(i);if(k.length)throw new Error(Qn(k,"reset hermretro"))}if(A.id==="stop")await Rm(o,"stop",{parts:g.map(k=>k.id).filter(k=>Bm.includes(k))});else if(Bm.
includes(A.id))x.deleted+=await Rm(o,A.id);else if(A.id==="profile"){let k=pe();await bB(i,p);let w=pe();k===p&&p.profile===Ae&&w.profile==="default"&&w.connectionId===p.connectionId&&w.id===p.id+1&&(h=
w),b.add("profile").add("chats").add("history").add("settings"),x.kept=y(),x.ambient===Ae&&(x.ambient="default"),l&&await Rm(l,"links")}else if(l){let k={profile:l.profile,connectionId:n},w=Qs(e,k),N=Ge(
e,w),K=Ge(e,Jo);if(K&&!xB(K,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let E=s(C=>Te(e,w,{at:Date.now(),...C,connectionId:ll(l),profile:l.profile}),
"mark");Te(e,al,x),x.update=await pa({install:l,pending:N,version:d,root:c,owner:h,studio:!S&&i?{...i,owner:h}:null,busy:s(()=>Zt(S?null:i),"busy"),confirmInstallIdle:s(()=>Dm(S?l:i??l),"confirmInstal\
lIdle"),mark:E,refused:s(()=>Te(e,w,null),"refused"),remember:s(C=>{Nn(e,k,{...C,root:c,from:d})&&Te(e,w,null),Te(e,al,{...x,update:{kind:"updated",restart:C.restart}})},"remember")}),x.update.kind===
"partial"&&E({...Ge(e,w),error:x.update.error??null})}}catch(k){x.failed={step:A.label,error:String(k?.message??k)},x.deleted+=k?.removed??0,k?.partly&&(b.add(A.id),x.kept=y());break}A.id!=="stop"&&A.
id!=="update"&&(b.add(A.id),x.kept=y())}return x.update&&Te(e,al,x),x}s(cA,"runReset");var Om=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],uA="reset",eu=s(e=>e.typed.trim().toLowerCase()===uA,"typedReset");function yB(e,t){let n=t[e]??{},r=n.bytes>0?Kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(yB,"detail");function vB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[yB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a($m,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Om,sizing:"equal",value:e.choices[n]})})]},n))})}s(vB,"Choose");function dA({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Es.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Kt(r[i].bytes):
"")})]},i))})]})}s(dA,"Column");function wB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(dA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(dA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:uA})]}),a(ul,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(wB,"Confirm");function kB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(kB,"Steps");function AB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(AB,"versionLine");function SB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",AB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(SB,"Done");function EB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(vB,{reset:e});case"confirm":return a(wB,{reset:e});case"running":return a(kB,{
reset:e});default:return a(SB,{reset:e})}}s(EB,"body");function CB(e){let t=a(W,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(W,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(W,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(W,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(W,{disabled:!eu(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(W,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(CB,"footer");var NB={running:"Resetting hermretro",done:"hermretro is reset"};function tu({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(yt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(vt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":NB[e.phase]??"Factory reset hermretro"})}),EB(e),a(Ft,{className:"cs-rst-foot",children:CB(e)})]})})}s(tu,"ResetDialog");var KB="No studio profile",RB="Not made by hermretro";async function nu(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>at(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(nu,"profileOn");async function pA(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(at),
i=[...new Set([Ae,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await nu(l,e);if(c)try{let d=await Cn(c,Nt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(pA,"\
statusOn");async function fA(e){let t;try{t=await Cn(e,pu,{},12e4)}catch(n){throw Re(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(fA,"readPlan");async function BB(){let e=pe(),t=ll({route:null}),n=Tm(),r=await pA(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,l=o.profile?.studio??{},c=!!(o.profile?.is_studio||l.exists&&l.ours&&l.installed),d=c?i.profile===Ae?i:await nu(Ae,t):null;if(c&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await fA(u),m=!c&&!!l.exists;if(d&&!p.parts.profile?.ours){let v=await pA(t,n,[Ae]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,m=!0,{status:o,answered:i}=v,u=i,p=await fA(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,b=g?await nu(g,t):null;if(g&&
!b)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=b?await Cn(b,pu,{},12e4).then(v=>!!v?.ok,()=>!1):!1,x=d?null:m?RB:KB,S=!!h?.linked||h?.profile===
Ae;return{owner:e,here:t,ambient:n,target:u,studio:d,install:b,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(S?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof F.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(BB,"readContext");function ru(e){let t=je(),[n,r]=R(()=>{let S=lA(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(Xd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,m=Pm(p?.parts),h=aA(o,
p?.locked,m);_(()=>{if(n.phase!=="loading")return;let S=!0;return BB().then(v=>S&&r({phase:"choose",context:v}),v=>S&&r({phase:"failed",error:String(v?.message??v)})),()=>{S=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&Cn(S,Nt,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(A=>({...A,version:v.plugin.version})),()=>{})},
[g]);let b=s(async()=>{let S=_m(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),On(!0);let v;try{v=await cA({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{
On(!1),h.choices.toolchain==="delete"&&(wl(),t.resetQueries({queryKey:Lo}))}r(A=>({...A,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Im(e),i(Xd),u(""),r({phase:"closed"}))},"close"),
x=s(async()=>{c(!0);try{let S=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(S&&ll({route:null})!==S||v&&Tm()!==v)throw new Error("Hermes is on another connection now.");
let A=pe(),k=await nu(v,S);if(!k)throw new Error("The gateway is unavailable.");let w=await Zt(k);if(w.length)throw new Error(Qn(w,"restart"));let N=await Dm(k);if(N)throw new Error(N);if(A!==pe())throw new Error(
"The active Hermes profile changed.");await F.restartGateway()===!0&&Im(e)}catch(S){F.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");
return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((S,v)=>{u(""),i(A=>({...A,[S]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Xd).
map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(
()=>{b()},"run"),canRestart:typeof F.restartGateway=="function",restarting:l,restart:s(()=>{x()},"restart")}}s(ru,"useReset");function mA({ctx:e}){let t=ru(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Zd}),a(Op,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(jm,{title:"Factory reset",action:a(W,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(tu,{reset:t})]})}s(mA,"SettingsPage");var hA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var gA={hermes:hA};var xA="background",ou=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],bA=xe(null);function MB(e){let t=Ge(e,xA);return ou.some(n=>n.id===t)?t:ou[0].id}s(MB,"storedLook");function su(e){
let t=oe(bA)??MB(e),n=De(r=>{e.storage.set(xA,r),bA.set(r)},[]);return[t,n]}s(su,"useLook");var iu=new Map(Jd.map(e=>[e.id,e]));function PB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(PB,"browserEnv");function yA({background:e,shown:t}){let n=I(null);return ue(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:PB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(yA,"BackgroundSlot");var TB=1230;function vA({id:e}){let t=I(null),[n,r]=R(0);return ue(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/TB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(yA,{background:iu.get(e),shown:!0})})})}s(vA,"BackgroundPreview");function wA({ctx:e}){let[t]=su(e),[n,r]=R(np),o=t==="blank"?null:n,[i,l]=R([]);ue(
()=>{let d=s(()=>r(np()),"update");return d(),Xg(d)},[]),o&&!iu.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&iu.has(o)&&!i.includes(o)?[...i,
o]:i;return ue(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(yA,{background:iu.get(d),shown:d===o},d))}s(wA,"BackgroundLayer");var _B=[{id:!0,label:"On"},{id:!1,label:"Off"}];function cl({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i,heading:l,preview:c}){return{id:e,label:t,value:n,gap:r,tone:o,note:i,heading:l,preview:c}}s(
cl,"row");function rn({choices:e,current:t,choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...cl({...o,value:e[i]?.label}),
change:r||e.length<2?null:l}}s(rn,"choiceRow");function au({on:e,set:t,...n}){return rn({...n,choices:_B,current:e,choose:t})}s(au,"toggleRow");function Tt({run:e,...t}){return{...cl(t),open:e??null}}
s(Tt,"actionRow");function ir({screen:e,...t}){return{...cl(t),screen:e}}s(ir,"screenRow");function jn(e){return cl(e)}s(jn,"infoRow");function kA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,
current:i,switchTo:l,...c}){let{change:d}=o?rn({...c,choices:o,current:i,choose:l}):{};return{...cl(c),title:n,picked:e,pick:t,verb:r,change:d}}s(kA,"itemRow");function Hr({studio:e,setting:t,label:n,heading:r,forcedOn:o=!1,choices:i}){let{status:l,statusKey:c}=e,d=je(),u=l?.[t],p=s(async g=>{let b=await ve(ml,{key:t,value:g}).catch(y=>({ok:!1,error:et(y,"ch\
ange this setting")}));if(!b?.ok){F.notify({kind:"error",message:b?.error||"The setting could not be changed."});return}d.setQueryData(c,y=>y&&{...y,...b.settings}),d.invalidateQueries({queryKey:mn})},
"set"),m={id:t,label:n,heading:r,locked:o};if(!o&&typeof u!="boolean")return jn(m);let h=o||u;return i?rn({...m,choices:i,current:h,choose:p}):au({...m,on:h,set:p})}s(Hr,"useHermesSetting");var IB=[{id:!1,label:"Build now"},{id:!0,label:"Plan first"}];function DB(e){let t=fr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:zo("")},...t]}s(DB,"efforts");function OB({ctx:e,back:t}){let{
pick:n,providers:r,pending:o,slug:i,chooseModel:l}=Tl(e),c=r.flatMap(d=>d.models.map(u=>kA({id:`${d.slug}:${u}`,label:Ps(u),title:u,value:d.name,picked:d.slug===i&&u===n.model,choose:s(()=>{l(d,u),t()},
"choose")})));return!o&&!c.length&&c.push(ir({id:"providers",label:"Model providers",screen:AA})),{rows:c,start:Math.max(0,c.findIndex(d=>d.picked))}}s(OB,"useModelRows");var GB={title:"Model",useRows:OB};
function LB(){let e=po({checks:!1}),t=e.binding.current,n=t?.data.completed&&t.data.studio_route&&tt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=wa(n?t:null),d=e.error||i;_(()=>{d&&F.notify({kind:"\
error",message:d})},[d]);let p=(n?r?.providers??[]:[]).filter(m=>m?.authenticated).map(m=>jn({id:`provider:${m.slug}`,label:m.name||m.slug,value:"Connected",tone:"good"}));if(!p.length){let h=i||e.error||
t&&!n?"Unavailable":o||!n?"…":"None";p.push(jn({id:"providers",label:"Connected providers",value:h}))}return{start:p.length,rows:[...p,Tt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),
Tt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(LB,"useProvidersRows");var AA={title:"Providers",useRows:LB};function FB({ctx:e,studio:t}){let[n,r]=Iu(),o=Tl(e),i=Hr({studio:t,
setting:"live_player",heading:"After each successful build",label:"Refresh playable copy"}),l=o.pick.effort??"";return{rows:[rn({id:"start",heading:"New games",label:"First step",choices:IB,current:n,
choose:r}),ir({id:"model",heading:"AI models",label:"New chat model",value:o.pick.model?Ps(o.pick.model):"Choose model",screen:GB}),o.effortOpen&&!pr(o.caps)&&rn({id:"effort",label:"Reasoning effort",
choices:DB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}),o.fastOffered&&au({id:"fast",label:"Fast mode",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),ir({id:"providers",label:"\
Model providers",value:o.connected==null?"":`${o.connected} connected`,screen:AA}),i]}}s(FB,"useBuildRows");var SA={id:"build",label:"Build",useRows:FB};var Lm="HermRetro Recorder",zB="https://github.com/HermRetro/hermretro-recorder",EA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},Gm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function CA(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=I(null),
c=I(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await it(m,Mh,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&tt(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=ut();if(!u){t({state:"unreleased"});return}return l.current={owner:pe(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(CA,"useRecorder");function UB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=CA(),[l,c]=R(!1),d=t?.release&&Gm[t.state],u=t?.installed?.version??t?.release?.version,p=s(b=>{c(b),o("prepare")},"ask"),m=l?"Uninstall":r&&Gm[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
ts,{title:`${m} ${Lm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&jn({id:"\
version",label:"Version",value:u}),jn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),jn({id:"status",label:"Status",value:EA[t?.state]??"…"}),d&&Tt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Tt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Tt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Tt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(zB)},"run")})],dialog:g}}s(UB,"useRecorderRows");var jB={title:Lm,useRows:UB};function NA(){let{plan:e}=CA(),t=e?.release&&Gm[e.state]||
EA[e?.state]||"…";return ir({id:"recorder",heading:"Recording",label:Lm,value:t,screen:jB})}s(NA,"useRecorderRow");var qB=["loading","choose","confirm"];function KA(e){_(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(KA,"useNotifyError");function WB(){let e=po({checks:!1});return KA(e.error),{rows:[],below:a(ba,
{binding:e.binding.current})}}s(WB,"useImageRows");var HB={title:"Image generation",useRows:WB};function $B({reset:e}){let t=s(()=>eu(e)&&e.run(),"go");return a(ts,{title:"Type reset",onCancel:e.back,
onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!eu(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"\
onChange"),spellCheck:!1,value:e.typed})})}s($B,"TypeReset");function YB({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>qB.includes(r.current.
phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>rn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Om,current:n.
choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),Tt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Tt({id:"reset",label:"Reset",tone:"danger",run:n.phase===
"choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a($B,{reset:n})}}s(YB,"useResetRows");var VB={title:"Reset",useRows:YB};function QB({removal:e}){return a(ts,{title:"Remove downloaded tools",onCancel:e.
cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("p",{children:lc})})}s(QB,"RemoveDialog");function JB({studio:e}){let t=po({checks:!1}),
n=I(null),r=cc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&
void t.act(()=>t.request(d,{},u)),"run");return KA(t.error),{rows:[Tt({id:"tools",label:"Game tools",value:l?"Repair":o?.completed?"Ready":"",tone:l?"warn":"good",heading:"Installation",run:l?c("retry\
_install"):i?c("verify"):null}),wr(o)&&Tt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Tt({id:"remove",heading:"Removal & reset",label:"Remove down\
loaded tools",tone:"danger",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),ir({id:"reset",label:"Factory reset",tone:"danger",screen:VB})],dialog:r.state==="confirm"&&a(QB,{removal:r})}}
s(JB,"useToolsRows");var ZB={title:"Tools & reset",useRows:JB};function XB({ctx:e,studio:t}){let[n,r]=su(e),o=Hr({studio:t,setting:"image_generation",heading:"AI artwork",label:"Allow image generation"}),
i=a("div",{className:n==="blank"?"cs-opt-preview blank":"cs-opt-preview",children:n!=="blank"&&a(vA,{id:n},n)});return{rows:[rn({id:"background",heading:"Appearance",label:"Background",choices:ou,current:n,
choose:r,preview:i}),o,t.status?.image_generation&&ir({id:"images",label:"Image provider & model",screen:HB}),jn({id:"version",heading:"Installation",label:"Studio version",value:t.status?.plugin?.version??
""}),ir({id:"tools",label:"Tools & reset",screen:ZB})]}}s(XB,"useStudioRows");var RA={id:"studio",label:"Studio",useRows:XB};var eM=[{id:"screen",label:"Screen only"},{id:"device",label:"Chromatic"}],tM=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],nM=Zr.map(e=>({id:e,label:Gl(e)}));async function rM(e){let t=await jt(_h).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await bn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(rM,"openSkinsFolder");function oM({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(oM,"SkinArt");function sM({ctx:e,studio:t}){let[n,r]=ta(e),o=n.view==="devic\
e",i=ke({queryKey:[$,"optionSkins",t.scope],queryFn:s(u=>t.read(u,p=>p(Hn,{})),"queryFn"),enabled:t.ready&&o,staleTime:0,retry:!1}),l=gn(t.games.find(u=>u.imageVersion)??null,t.ready),c=(i.data?.skins??
[]).map(u=>({id:u.id,label:u.name})),d=c.some(u=>u.id===n.finish)?n.finish:i.data?.skin??"";return{rows:[rn({id:"view",heading:"Emulator",label:"Player view",choices:eM,current:n.view,choose:s(u=>r({view:u}),
"choose")}),o&&rn({id:"skin",label:"Device skin",choices:c,current:d,choose:s(u=>r({finish:u}),"choose")}),o&&Tt({id:"skins",label:"Open skins folder",run:s(()=>{rM(e)},"run")}),!o&&rn({id:"scale",label:"\
Screen scale",choices:nM,current:n.scale,choose:s(u=>r({scale:u}),"choose")}),rn({id:"panel",heading:"When the player opens",label:"Playtest panel",choices:tM,current:n.panel,choose:s(u=>r({panel:u}),
"choose")})],beside:o?a(oM,{screen:l?.thumb??null,skin:d,url:i.data?.ok?i.data.url:null}):l?.thumb&&a("img",{alt:"",className:"cs-opt-game",src:l.thumb,"data-scale":n.scale})}}s(sM,"usePlayerRows");var iM={
id:"player",label:"Player",useRows:sM};function aM({ctx:e,studio:t}){let n=t.deviceSetup,r=ga(t.status?.deps?.device_cli);return{rows:[Hr({studio:t,setting:"hardware_enabled",heading:"Device access",label:"\
Allow hardware tools"}),Tt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?()=>{n.start()}:null}),Tt({id:"firmware",label:"Firmware & activation",value:"Open guide",run:s(()=>{e.
os.openExternal(En.quickstart)},"run")}),NA()],dialog:n.dialog}}s(aM,"useChromaticRows");var lM={id:"chromatic",label:"Chromatic",useRows:aM},cM=[{id:!1,label:"Standard"},{id:!0,label:"Full Custom"}];
function dM({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Hr({studio:e,setting:"flag_custom_games",heading:"New games",label:"Game development",choices:cM,forcedOn:t(
"custom_games")}),Hr({studio:e,setting:"flag_discover",heading:"Experimental pages",label:"Show Discover",forcedOn:t("discover")}),Hr({studio:e,setting:"flag_benchmark",label:"Show Benchmark",forcedOn:t(
"benchmark")})]}}s(dM,"useLabsRows");var uM={id:"labs",label:"Labs",useRows:dM},BA=[SA,iM,lM,RA,uM];var pM=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function PA(e,t=!1,n=!1){return pM.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(PA,"footHints");function fM({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(fM,"Value");var MA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function TA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return ue(()=>{let l=i.current,c=l?.querySelector(".on"),d=c?.previousElementSibling,u=d?.classList.contains("cs-opt-heading")?d.offsetTop:c?.offsetTop;c&&u<l.scrollTop?l.scrollTop=u:c&&c.offsetTop+
c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-l.clientHeight)},[t,e.length,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[
l.heading?a("div",{className:"cs-opt-heading",role:"heading","aria-level":3,children:l.heading},`${l.id}-heading`):null,l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-curren\
t":c===t||void 0,className:["cs-opt-row",l.preview?"preview":"",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===
t?void 0:MA(["Enter"," "]),onKeyUp:c===t?void 0:MA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(
d.currentTarget),"onPointerLeave"),role:"listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(fM,{row:l}),l.preview]},l.id)])})}
s(TA,"OptionRows");var Bo=-1;function mM(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(mM,"nextTab");function hM({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:y,beside:x,below:S,dialog:v,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((P,G)=>{let M=P.screen?()=>m(P.screen):P.open,B=P.change&&
(T=>{K(G),P.change(T)});return{...P,change:B,open:M&&(()=>{K(G),M(),h()})}}),w=o===Bo?Bo:o==null?A:Math.max(0,k.findIndex(P=>P.id===o)),N=k[w],K=s(P=>{i(P===Bo?Bo:k[P]?.id),c(!0)},"point"),E=s(P=>Math.
max(u?Bo:0,Math.min(k.length-1,w+P)),"next"),C=s(P=>E(P)!==w&&K(E(P)),"move");return d.current=(P,G)=>{if(P==="Escape")p();else if(l)if(P==="ArrowUp")C(-1);else if(P==="ArrowDown")C(1);else if(P==="Ar\
rowLeft"||P==="ArrowRight"){let M=P==="ArrowLeft"?-1:1;w===Bo?u(M):N?.change?.(M)}else if(P==="Enter"&&G)(N?.pick??N?.open)?.();else return!1;else return P==="ArrowUp"||P==="ArrowDown";return!0},[f("d\
iv",{className:"cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(TA,{at:l?w:null,onHover:s((P,G)=>{K(P),g(G)},"onH\
over"),onLeave:s(P=>{c(!1),b(P)},"onLeave"),onPoint:K,rows:k}),x&&a("div",{className:"cs-opt-aside",children:x}),S]}),a("div",{className:"cs-opt-foot",children:PA(k,!!u,!l).map(([P,G])=>f("span",{children:[
a("kbd",{children:P}),G]},G))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(P=>P.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(hM,"OptionsBody");function _A({ctx:e,studio:t,
onClose:n,tabs:r=BA}){let[o,i]=R(r[0].id),[l,c]=R(null),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),m=I(null),h=I(null),g=I(!1),b=I(!1),y=I(null),x=r.find(E=>E.id===o),S=d.at(-1);_(()=>{let E=m.current,
C=E.ownerDocument,P=C.activeElement,G=new C.defaultView.MutationObserver(()=>{let M=C.activeElement;(M===C.body||E.contains(M)&&M.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return G.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{G.disconnect(),P?.focus?.({preventScroll:!0})}},[]),_(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((E,C)=>{i(E),c(C),A(!1),m.current?.focus?.({preventScroll:!0})},"pick"),A=s(E=>p(C=>({...C,lit:E})),"setLit"),k=s(E=>p(C=>({...C,screens:E(C.screens)})),"setScreens"),w=s(E=>{let C=!g.
current;p(P=>{let G=E(P.screens);return G===P.screens?P:{screens:G,lit:C}})},"turn"),N=S?{at:S.at,onBack:s(()=>w(E=>E.at(-1)?.key===S.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(C=>[...C.slice(0,-1),{
...C.at(-1),at:E}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(E=>v(mM(r,o,E),Bo),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Settings",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{y.current=b.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,b.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(A(!0),E.preventDefault(),E.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||Kp(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(hM,{...N,bar:S?f("div",{className:"cs-opt-subhead",children:[a("button",{type:"button",onClick:N.onBack,children:"◀︎ Back"}),a("h2",{children:S.title})]}):[a("h2",{children:"Settings"},"title"),
a("div",{"aria-label":"Settings tabs",className:u&&l===Bo?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===o,onClick:s(()=>v(E.id,null),"onClick"),role:"\
tab",type:"button",children:E.label},E.id))},"tabs")],ctx:e,keys:h,lit:u,onHover:s(E=>{let C=m.current?.querySelector("button:focus");C&&!E.contains(C)&&m.current.focus({preventScroll:!0})},"onHover"),
onLeave:s(E=>{let C=E.ownerDocument.activeElement;C===y.current&&E.contains(C)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>w(
C=>[...C,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(E=>E.title).join("/"):o)]})})}s(_A,"OptionsMenu");function IA({open:e,onToggle:t}){return f("button",{"aria-label":"S\
ettings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-label",children:"Settings"})]})}s(IA,"SettingsB\
utton");function Fm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(zt,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&c?a(kp,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(IA,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Fm,"StudioNav");function DA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(W,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(rt,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(rt,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(_n,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Re(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Re(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(_n,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(W,{onClick:s(()=>F.navigate(Po),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Eg,{command:Zm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(DA,"NotRunning");function gM(e,t){let n=Ge(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(gM,"storedTab");function bM({page:e,shell:t}){let[n,r]=R(()=>gM(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Te(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(bM,"TabbedPage");function zm({page:e,shell:t}){return Array.isArray(e.tabs)?a(bM,{page:e,shell:t}):a(e.Page,{shell:t})}
s(zm,"PageView");var xM=["failed","running","done"];function OA({reset:e}){return xM.includes(e.phase)&&[a("style",{children:Zd},"style"),a(tu,{reset:e},"dialog")]}s(OA,"ResetRun");var GA=s(e=>[mn[1],Lo[1]].includes(e.queryKey[1]),"backendQuery");async function LA(e,t,n){if(!n())return;let r=pe(),o=Oh({rescan:!0}),i=s(()=>ft()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:GA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&fn(r,c.route,
d)&&Al(r,c),"routeCurrent");e.prefetchQuery(bu(l.data)),Qu(e,c,u)}e.invalidateQueries({queryKey:[$],predicate:s(c=>!GA(c)&&c.queryKey[1]!=="player","predicate")})}}s(LA,"refreshStudio");function Um(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Gu():null}}s(Um,"pageVisit");function FA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=Gp(e),o=r.workspace,i=Ru(o,r.awaiting),l=he(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Qh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Hs.Provider,{value:c.backend==="ok",children:a(El.Provider,{value:c.canOpenPlayer,children:a(yM,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(FA,"StudioPage");function yM({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=je(),[l,c]=R(()=>{let fe=Ge(e,"page","build");return Um(Km(fe)?fe:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:b,statusKey:y}=n,x=b.isFetching||m.isFetching,S=u==="ok",v=zp({backend:u,doctor:m,status:b}),A=ft(),k=S?b.data.via_profile??null:null,w=S?!k&&
!!b.data.profile?.is_studio:null;ue(()=>{w!==null&&Lh(A,w)},[A,w]);let N=I(null);(N.current===null||b.data&&!b.isFetching)&&(N.current=lk(b.data));let K=sA(N.current),E=K.find(fe=>fe.id===d)??K[0],C=E.
id,P=he(()=>C===d&&l.workspace===t.workspace?l:Um(C,l.visit+1,t.workspace),[C,d,l,t.workspace]);ue(()=>{S&&P!==l&&c(fe=>fe===l?P:fe)},[S,P,l]);let{buildSelection:G,buildPending:M,buildPlayer:B,visit:T}=P,
U=De(fe=>{c(Je=>Je.page==="build"&&Je.visit===T?fe(Je):Je)},[T]),L=De(fe=>{U(Je=>Je.buildSelection===fe?Je:{...Je,buildSelection:fe})},[U]),O=s(fe=>{U(Je=>({...Je,buildPending:fe(Je.buildPending)}))},
"changeBuildPending"),q=!!b.data?.hardware_enabled,H=S&&(!!(m.data||m.verified)||m.isError),[j,ie]=R(null),Y=I(null),V=!!j&&j.session===o.data?.session&&j.installation===o.data.installation&&j.owner===
o.binding?.owner&&j.revision===o.binding.revision,ee=rs(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{j&&(!V||!ee)&&ie(null)},[j,V,ee]);
let te=ee||o.state!=="ready"&&!o.buildReady&&!o.reconciling,ne=V?"emulator":"build",me=v.find(fe=>fe.id==="toolchain"),ce=S&&me?.state==="todo",z=o.state==="ready"&&S,J=Ip({ctx:e,enabled:z,polling:z&&
ce}),se=Np({ctx:e,installing:J.starting||J.busy,installError:J.updateBlock,confirmInstallIdle:J.confirmIdle,running:z,status:b}),Ne=Uo(S?jt:null);jp({doctor:m,install:J,setPolling:r,studioActive:z,toolchainStep:me});
let Be=s((fe,Je=null)=>{if(!K.some(Ct=>Ct.id===fe))return;let ct=s(()=>{c(Ct=>fe===Ct.page&&Je===null?Ct:Um(fe,Ct.visit+1,t.workspace,Je)),Te(e,"page",fe)},"visitPage");B&&(fe!==d||Je!==null)?B.leave(
ct):ct()},"go"),He=I(Be);He.current=Be,_(()=>Jh((fe,Je)=>He.current(fe,Je)),[]);let ge=I(null);ue(()=>{if(!o.arrived)return;let fe="buildHandoff:"+o.data.installation,Je=o.data.session;ge.current===fe+
Je||Ge(e,fe)===Je||(ge.current=fe+Je,Te(e,to(t,"buildSelected"),"new"),Te(e,fe,Je),He.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let de=s(()=>LA(i,b,g),"refresh"),re=Du(
{backend:u,canOpenPlayer:p,status:b,statusKey:y,page:C,buildPlayer:B}),{pageLive:le,frameRef:we,readMetadata:Le,retainingBuild:Ve,actionsReady:Oe,canUseBackend:Ke,canHandoff:ae,canMovePlayer:ye}=re,[Fe,
Me]=R(!1),qe=String(oe(An).id),bt=!te&&Fe,be=ru(e),nt=co(e,{options:!0,softwareOnly:!0,visible:bt}),Ce=ep({...re,returning:o.returning,canOpenPlayer:p,ctx:e,gated:te,go:Be,isCurrentGateway:g,optionsOpen:Fe,
page:C,running:S}),_t=Ve||!S&&Ce.playerVisible,It={ambientStudio:!!w,draftFocus:Y,preparing:ee?o.data:null,setupModel:o.setupModel,ctx:ee||C==="build"?t:e,page:C,go:Be,refresh:de,refreshing:x,backend:u,
doctor:m,gateway:h,status:b,viaProfile:k,install:J,pluginUpdate:se,hardwareOn:q,buildSelection:G,buildPending:M,buildPlayer:B,retainingBuild:Ve,changeBuildPending:O,selectBuild:L,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(fe=>({id:Ce.game.id,reload:fe.reload+1})),"reload"),refresh:s(()=>{de(),Ce.setEmu(fe=>({id:fe.id,reload:fe.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
fe=>!fe),"toggleCaptures")}},wt=!te&&(S||_t),Qe=he(()=>({key:re.playerTarget,actionsReady:Oe,canUseBackend:Ke}),[re.playerTarget,Oe,Ke]),X=S?null:a(DA,{backend:u,gateway:h,onRefresh:de,refreshing:x,status:b},
"off"),Ue=wt?a(yr.Provider,{value:Qe,children:a(zm,{page:E,shell:It},C==="build"?C+t.workspace:C)},"page"):ee?V?a(Rp,{flow:o,ctx:e},o.data.session):a(zm,{page:Km("build"),shell:It},"draft"):te?a(Dp,{flow:o,
ctx:e},"first-run"):X,st=ee?V?"flush":"build":te?"cs-fr-pad":wt?E.pad??null:null,Xe=z&&H&&!te?v.find(fe=>!fe.complete):null,Rt=wt&&E.OverPlayer?a(E.OverPlayer,{shell:It},"over"):null,un=Ce.showPlayerStage||
Ce.frameKey?le?a(Dn,{ctx:e,frameKey:Ce.frameKey,frameRef:we,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:Rt},"player"):Ce.onEmulator?a(xr,{onBring:s(()=>qt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${bt?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":ee?ne:C,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${gA.hermes}")`,"--cs-cart":Ne?`url("${Ne.cart}")`:void 0},children:[a(Rd,{},"style"),!te&&a(Ep,{update:se},"update-dialog"),a(OA,{reset:be},"reset-run"),ee?a(Fm,{pages:K.filter(fe=>["build",
"games","emulator"].includes(fe.id)),nav:{page:ne},progress:a(oc,{flow:o,onBuild:V?()=>ie(null):null},o.data.operation),onGo:s(fe=>ie(fe==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):te?null:a(Fm,{nav:{page:C,playing:!!(un&&Ce.game&&Ce.player.data?.url)},onGo:s(fe=>{Me(!1),Be(fe)},"onGo"),onRefresh:de,progress:o.
buildReady?a(oc,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Fe&&m.verified&&m.refetch(),Me(fe=>!fe)},"toggle"),menu:Fe?a(_A,{ctx:t,onClose:s(()=>Me(!1),"onClose"),studio:{games:Ce.gameList,
read:Le,ready:Oe,scope:re.metadataScope,status:b.data,statusKey:y,reset:be,deviceSetup:nt}},qe):null},pages:K,update:se,viaProfile:k},"nav"),f("div",{className:st?`cs-pad ${st}`:"cs-pad",inert:bt||void 0,
children:[a(wA,{ctx:e},"background"),Xe?a(Up,{step:Xe},"repair"):null,a(ff.Provider,{value:N.current,children:Ue}),te?null:un,!te&&st&&ae&&Ce.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:It,canMovePlayer:ye},
"side"):null,!te&&_t?X:null,st?null:a(Cg,{ctx:e},"foot")]},"pad")]})})}s(yM,"StudioContents");var yle={id:$,name:"hermretro",register(e){Vh(e),iA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(mA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Wm,data:{
path:Cs},render:s(()=>a(FA,{ctx:e}),"render")},{id:"nav",area:Ym,order:60,data:{codicon:"game",label:"HermRetro",path:Cs}},{id:"open",area:qm,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(Cs),"run")}}])}};export{yle as default};
