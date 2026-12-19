/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 d2f0099da40ecf671fe4e603f1aac4cf7fbbcd836ad662a51c0d22e2affaa06e
 * body: sha256 9a5eb8361e8630f2bda4fd478cef94bfc406f6339412cd45163cbe7b6512f06d
 */
var wA=Object.defineProperty;var s=(e,t)=>wA(e,"name",{value:t,configurable:!0});import{atom as ye,Button as j,Codicon as O,CopyButton as sl,Dialog as xt,DialogContent as yt,DialogFooter as It,DialogHeader as mt,DialogTitle as ht,host as F,Input as il,ListRow as Tm,MessageTextContent as Ki,
PALETTE_AREA as _m,randomUuid as nr,ROUTES_AREA as Im,SandboxedFrame as Dm,ScrollArea as VB,SegmentedControl as Om,SIDEBAR_NAV_AREA as Gm,Tip as Dt,ToolsetConfigPanel as Lm,useQuery as ve,useQueryClient as ze,
useTheme as Fm,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as JB,memo as Ur,useCallback as _e,useContext as et,useEffect as _,useId as al,useLayoutEffect as de,useMemo as fe,
useRef as I,useState as R,useSyncExternalStore as zm}from"react";import{Fragment as He,jsx as a,jsxs as f}from"react/jsx-runtime";var H="hermretro",ws="/hermretro",Mt="demo",Ko={id:Mt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",Um=`hermes plugins enable ${H}`,jm=`/settings?tab=plugins&agent=${H}&profi\
le=${ke}`,No=`/capabilities?tab=plugins&plugin=${H}`,Ke="HermRetro";function jr(e="accounts",t=ke,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(jr,"providerSettings");function vA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(vA,"createEv\
ents");var Ni=vA(),vs=s((e,t)=>Ni.on(e,t),"on"),rr=s((e,t)=>Ni.emit(e,t),"emit");function bn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(bn,"createRegistration");var Ae=Object.freeze({asset:`plugin.${H}.asset`,asset_info:`plugin.${H}.asset_info`,asset_restore:`plugin.${H}.asset_restore`,assets:`plugin.${H}.assets`,benchmark:`plugin.${H}.benchmark`,benchmark_batch_delete:`\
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
ugin.${H}.status`,studio_profile:`plugin.${H}.studio_profile`}),qm=Ae.asset,Wm=Ae.asset_info,$m=Ae.asset_restore,Hm=Ae.assets,Ym=Ae.benchmark,Vm=Ae.benchmark_batch_delete,Qm=Ae.benchmark_compare,Jm=Ae.
benchmark_cover,Xm=Ae.benchmark_export,Zm=Ae.benchmark_keep,eh=Ae.benchmark_lineup_delete,th=Ae.benchmark_lineup_save,nh=Ae.benchmark_play,rh=Ae.benchmark_prompt_delete,oh=Ae.benchmark_prompt_save,sh=Ae.
benchmark_rate,ih=Ae.benchmark_run,ll=Ae.benchmark_run_start,ah=Ae.benchmark_run_stop,lh=Ae.benchmark_runs,ch=Ae.benchmark_setup_save,dh=Ae.benchmark_timeline,Zd=Ae.benchmark_transcript,eu=Ae.build,uh=Ae.
build_restore,ph=Ae.builds,fh=Ae.capture_image,mh=Ae.captures,ks=Ae.device_install,tu=Ae.device_software,Ri=Ae.doctor,Fn=Ae.first_run,hh=Ae.game_build_status,gh=Ae.game_check_updates,Ro=Ae.game_contributions,
Bi=Ae.game_delete,As=Ae.game_go_back,bh=Ae.game_image,or=Ae.game_inspect,Ot=Ae.game_install,nu=Ae.game_jobs,Bo=Ae.game_share,sr=Ae.game_share_setup,xh=Ae.game_thumb,Mi=Ae.game_update,oM=Ae.game_updates,
yh=Ae.games,Kn=Ae.install,wh=Ae.page_art,zn=Ae.player,cl=Ae.plugin_setting,dl=Ae.presentations,vh=Ae.recorder,kh=Ae.releases,Pi=Ae.remove_tools,Ah=Ae.reset,ru=Ae.reset_plan,Sh=Ae.skins_folder,Et=Ae.status,
ul=Ae.studio_profile;var kA=bn(),Mo,AA=0,pl,dt=ye(0),Po=ye(0),Ss=new Map,ir=new Map;function Eh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Eh,"newDiscovery");function Es(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(Es,"activeProfile");var sn=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function ue(){let e=sn(),t=Es();
if(Mo?.connectionId!==e||Mo?.profile!==t){let n=Mo,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?Ss.set(n.key,o):Ss.delete(n.key)}Mo=
{connectionId:e,profile:t,key:r,id:++AA,stamp:Symbol(),discovery:Eh(Ss.get(r))},n&&pl?.(n)}return Mo}s(ue,"routingVisit");var xn={get:ue,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Ch(e,t){pl=t;let n=kA(e,()=>{let r=Mo;Mo=void 0,pl=void 0,Ss.clear();for(let{pending:o}of ir.values())for(let i of o)i();ir.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(ue)),n.add(F.state.profile?.listen?.(ue))}s(Ch,"watchRouting");var ut=s(()=>ue().discovery,"currentRouting");function Kh({owner:e=ue(),rescan:t=!1}={}){if(e!==ue())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Eh(null,t?0:r,n),pl?.(e),e.discovery}s(Kh,"forgetRoute");var ou=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),fl=s((e,t)=>ou(t?.connectionId??
e.connectionId,lt(t)??e.profile),"targetRouteKey"),ml=s((e,t)=>(ir.get(e)?.deletedAt??0)>t,"deletedAfter"),an=s((e,t,n=0)=>!ml(fl(e,t),n),"routeStillPresent");async function Ti(e,t,n={},r,o=dt.get()){
let i=fl(e,t),l=s(()=>!ml(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=ir.get(i)??{deletedAt:0,pending:new Set};ir.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=gt(t,Et,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&ir.get(i)===c&&ir.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Ti,"readRouteStatus");function gt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(gt,"requestRoute");function Nh(e,t){let n=ue(),r=ou(t?.connectionId??e.connectionId,lt(t)??ke),o=ir.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,ir.set(r,o);let i=s(
(c,d)=>c?.route&&ou(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Ss)i(d)&&Ss.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(Nh,"forgetDeletedStudio");var Un=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Rh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Po.set(Po.get()+1))}s(Rh,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=ut();
return e?.profile===ke?e:t||Es()===ke?{route:null,profile:null}:null}s(pt,"studioTarget");var yn=s(()=>pt()?.route?.connectionId??sn(),"studioConnection"),Bh=3e4;function lt(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(lt,"routeProfile");async function SA(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(lt(o)===ke)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(SA,"profileRoutes");async function*Mh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await SA(e,t),c=n?l.filter(d=>lt(d)===ke):l.filter(d=>(d?.profile??lt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=fl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Ti(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:lt(d),stillPresent:m,revision:r})}catch{}if(n&&!ml(u,r))return}}if(!c.some(d=>ml(fl(e,d),i)))return}}s(Mh,"probeRoutes");async function su(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=su(e),"resume")}}s(su,"nextCandidate");function Ph(e,t){return su(Mh(e,t,!1))}s(Ph,"findRoute");function Th(e,t){return su(Mh(e,t,!0))}s(Th,"readStudioRoute");var hl=ye(0),gl=s(()=>hl.set(hl.get()+1),"toolsChanged"),To=15e4;function _o(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||lt(e.route)===ke))}s(_o,"verifiedStudio");function _h(e){if(!_o(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?ke:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===ue()&&r===dt.get()&&d===ut(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>gt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Ti(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(_h,"returningStudio");var wl=Bt(()=>!0);function Ee(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ee,"describeRequestError");var Ih=ye(
null);function Oh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Es(),connectionId:sn()}}s(Oh,"backendTarget");async function iu(e,t,n,r,o=null,i=null){let l=Oh(
o,i);return t===Et?{...await Ti(e,o,n,r),profile:i,target:l}:{data:await gt(o,t,n,r),profile:i,target:l}}s(iu,"requestBackend");function Zt(e,t={},n){let r=ue(),o=r.discovery;return Gh(r,o,()=>ut()===
o,e,t,n)}s(Zt,"callBackend");function Dh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Dh,"keepFallbackProbe");async function EA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Bh)return;t.scannedAt=Date.now(),Dh(t,Ph(e,()=>ut()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Dh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(EA,"discoverFallback");async function Gh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===ke)try{return await iu(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ee(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await iu(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Et&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ee(d).notLoaded||!n()||!t.selection?.route&&(await EA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await iu(e,r,o,i,u.route,u.profile)}catch(p){throw Ee(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Gh,"callDiscoveredBackend");async function CA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Gh(e,t,n,Et,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){let u=t.adoption??=
{first:Th(e,()=>ut()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:p.route,profile:ke}),t.selection.route===p.route))return{data:{...p.data,via_profile:ke,doctorTarget:Oh(p.route,ke)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(CA,"fetchStatus");var ln=[H,"status"],Io=[H,"doctor"],KA=bn(),bl;
function au(e,t){return!t?.doctorTarget||an(e,t.doctorTarget.route,t.routeRevision)}s(au,"statusTargetPresent");function xl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(xl,"statusMatchesSelection");function Lh(e){Ch(e,n=>{bl?.cancelQueries(
{queryKey:ln,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),KA(e,()=>{bl=void 0}).add(dt.listen(()=>{bl?.invalidateQueries({queryKey:ln,predicate:s(({queryKey:n,state:r})=>!au(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Lh,"startBackend");function yl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(yl,"\
cancelQuery");async function NA(e,t,n,r){let o=ue();if(o.profile!==t||o.connectionId!==n)return yl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ut()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await CA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(NA,"fetchStatusForQuery");async function Do(e,t,n){
if(!t())return yl(e),null;try{let r=await n();return t()?r:null}finally{t()||yl(e)}}s(Do,"fetchWhileCurrent");async function RA(e,t){if(e?.route)return F.requestProfile(e.route,Ri,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Do(t,()=>e.profile===Es()&&e.connectionId===sn(),()=>F.request(Ri,{},6e4))}s(RA,"fetchDoctor");function lu(e,t=Es()){let n=e?.doctorTarget;return{queryKey:[
...Io,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>RA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(lu,"doctorQueryOptions");function BA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:ln}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(BA,"lastStatus");function Fh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=ze();_(()=>{bl=l},[l]);let c=oe(F.state.gateway);oe(F.state.connectionId??Ih),oe(F.state.
profile??Ih),oe(dt);let d=ue(),{connectionId:u,profile:p}=d,m=oe(F.state.focusedSessionId),h=c==="open",g=s(()=>d===ue(),"isCurrentGateway"),x=[...ln,m??null,p,u];o&&x.push(o.key);let y=ve({queryKey:x,
queryFn:s(P=>NA(P,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(P=>e?4e3:o&&P.state?.data?.ok&&!P.state.error?To:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>BA(l,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,S=!!b?.ok,w=b?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&au(d,b)&&(!w||xl(d,w)&&(b.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),k=!!(w&&au(d,b)&&(w.route||w.connectionId===
u&&w.profile===p)),v=o&&k&&S&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,E=lu(y.data,p),N=l.getQueryState?.(E.queryKey),C=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),M={...ve({...E,enabled:n&&r&&(!v||t||!!C)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:v},
U="checking";return h?i?U="checking":y.isError?U=Ee(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?U="error":S&&(!o||k&&xl(d,w))&&(U="ok"):U="offline",{backend:U,canOpenPlayer:A,connected:h,
doctor:M,gateway:c,isCurrentGateway:g,status:y,statusKey:x}}s(Fh,"useBackend");async function Gt(e,t={},n){let r=ut().selection?.route;return gt(r,e,t,n)}s(Gt,"callStudio");function vl(e,t){let n=ue();
return r=>n!==ue()||!t()?(yl(r),null):Gt(zn,{id:e},3e4)}s(vl,"studioPlayerRequest");async function cu(e=Gt,{catalog:t=!1}={}){let n=await e(yh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(cu,"readGamesShelf");async function we(e,t={},n,r){let o=pt();if(!o)throw new Un;return gt(o.route,e,t,n,r)}s(
we,"callStudioOnly");function tt(e,t){let{message:n,notLoaded:r}=Ee(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(tt,"studioEr\
ror");function Ge(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Ge,"stored");function Me(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Me,"remember");var _i=null;function zh(e){return _i=e,()=>{_i===e&&(_i=null)}}s(zh,"lendGo");async function uu(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(uu,"insertText");
async function MA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await uu(t,n))return!0}return!1}s(MA,"insertWhenMount\
ed");var du=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function PA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await uu(null,t)){du();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await uu(c,t)){du();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await MA(e,"new",t,o)){du();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(PA,"\
sendPromptToChat");var Ut=s(e=>!!e&&e.id!==Mt&&e.source!==!0,"chatless");function en(e,t,n=null,r=()=>!0){if(r()){if(t.id===Mt)return n?PA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Ut(t)){if(n&&rr("g\
ames.chatPromptRequested",{game:t,prompt:n}),_i){_i("build",t.id);return}Me(e,"page","build")&&Me(e,"buildSelected",t.id),F.navigate(ws)}}}s(en,"openGameChat");var ar=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],lr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function cr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...ar,["ultra","Ultra","Maximum reasoning"]]:ar).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(cr,"effort\
Levels");var Oo=s(e=>ar.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function vt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(vt,"modelName");
var Cs=s(e=>{let{name:t,tags:n}=vt(e);return[t,...n].join(" ")},"modelTitle"),pu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function qr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(qr,
"providerMarks");var TA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},_A={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},IA=new Map(Object.entries(_A).flatMap(([e,t])=>t.map(n=>[n,e]))),Uh=s(e=>TA[IA.get(String(e??"").toLowerCase())]??null,"providerBrand");var DA=[`${H}-session`,"page-art"];function Go(e=null){let{data:t}=ve({queryKey:DA,queryFn:s(()=>e(wh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Go,"usePageArt");function jh(e){let t=Go()?.logos,n=Uh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(jh,"useProvider\
Logo");function cn({slug:e,letters:t,className:n,fallback:r}){let o=jh(e),i=Fm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(cn,"ProviderMark");var Lo="*starred",dr=s((e,t)=>`${e}:${t}`,"starKey");function qh(e,t,n,r){return fe(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||vt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Lo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(dr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(qh,"useModelRows");function Wh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Lo,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(cn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(Wh,"ProviderRail");function OA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=vt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(cn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(OA,"ModelRow");function $h({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:x}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!c(y))&&(b.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(S=>a(OA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:m,onStar:h,row:S,starred:p.has(dr(S.provider,S.model)),withProvider:x},dr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s($h,"ModelList");
var Ks=s(e=>()=>{e(),F.navigate?.(jr("accounts",void 0,yn()))},"connectProvider");function Ii(e){let[t,n]=R(()=>{let o=Ge(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Me(e,"buildModelStars",[...i])},
"toggle")]}s(Ii,"useModelStars");function Di(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===Lo||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=qh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(Di,"useModelBrowse");function GA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Lo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(GA,"listHead");function LA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Lo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(LA,"\
listEmpty");function Oi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:S,needle:w,openTab:A,query:k,setQuery:v}=e,E=t.find(N=>N.slug===b)??null;return[a(Wh,{marks:n,onConnect:d,onTab:A,providers:t,tab:w?null:b},"rail"),a($h,{empty:LA(e,p,m,h),full:y,groups:S,
head:GA(e,E,g,u),many:x,marks:n,onChoose:c,onStar:s(N=>o(dr(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&b===Lo},"list")]}s(
Oi,"ModelBrowser");var Hh=5e3,Yh="modelCatalogs",FA=4,fu=new Map,mu=null,Gi=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),kl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),hu=s((e,t)=>kl(e).find(n=>n?.slug===
t.slug),"rowOf");function gu(e){mu=e??null,fu.clear()}s(gu,"keepCatalogs");function Vh(){let e=Ge(mu,Yh);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Vh,"saved");var Qh=s(e=>fu.get(e)??{providers:Vh().
find(([t])=>t===e)?.[1]},"settledOn");function Jh(e,t){let n=Gi(e),r=Gi(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Jh,"keepListed");function zA(e,t){let n=Qh(e),r=kl(t).map(o=>o.total_models>Gi(o).length?Jh(hu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));fu.set(e,{providers:r}),Me(mu,Yh,[...Vh().filter(([o])=>o!==e).slice(1-FA),[e,r]])}s(zA,"settle");var UA=s((e,t)=>kl(
t).length?{...t,providers:t.providers.map(n=>Jh(hu(e,n),n))}:t,"keepModels"),jA=s((e,t)=>kl(t).some(n=>Gi(hu(e,n)).some(r=>!Gi(n).includes(r))),"leavesOut");function Li(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Qh(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<Hh;return h&&!g&&!jA(p.first,m)?(i?.promise===l&&o()&&zA(c,m),{answer:m,source:c,since:null}):{answer:UA(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?Hh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Li,"catalogRead");var Al=new Set(["openai-codex","openai-api"]),Wr=s((e,t)=>Al.has(e)&&t?.fast===!0,"hasFastMode"),Ns=s((e,t)=>({model:t.model,provider:t.provider,...e&&!Wr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Sl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(Sl,"confirmedProvider");function bu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Sl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(bu,"allowedDraft");function xu(e,t){if(!pt()||!e?.latest()||e.owner!==ue()||e.source!==yn()||e.revision!==dt.get()||e.studio!==Po.get()||!bu(e,t))throw new Error("Choose \
an available studio model.")}s(xu,"requireDraftRoute");function Fi(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Fi,"useModelReturn");var yu=0,Xh=ye(0);function wu(e,t){let n=fe(()=>ye(++yu),
[e,t]);return Fi(!0,()=>n.set(++yu)),de(()=>()=>n.set(++yu),[n]),n}s(wu,"useDraftCatalogVisit");function Fo(e,t=!0,n=Xh){let r=oe(xn),o=oe(F.state.gateway),i=oe(dt),l=oe(Po),c=pt(),d=yn(),u=ze(),p=oe(
n),m=[H,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&yn()===d&&ue()===r&&dt.get()===i&&Po.get()===l,"current"),x=Li(u,m,()=>d,()=>we("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>Do(A,g,x.queryFn),"queryFn"),b=ve({...x,select:e?x.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Fi(h&&
n===Xh,()=>b.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(m)?.dataUpdateCount,w=fe(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!c)return null;let A=s((v,E)=>({...v,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(m);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===E},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let v=u.getQueryState(m);return!g()||!v?.
data?null:A(v.data.latest??v.data.answer,v.dataUpdateCount)},"afterInstall");return{...A(b.data,S),afterInstall:k}},[e,b.data,b.isError,b.isPending,c,r,i,l,d,S,n,p]);return{...b,data:w}}s(Fo,"useModel\
Options");var eg="buildModel",vu=ye({saves:0,unsaved:null});function El(e){let t=Ge(e,eg);return t&&typeof t=="object"?t:{}}s(El,"savedDraftModel");function Cl(e,t){vu.set({saves:vu.get().saves+1,unsaved:Me(e,eg,
t)?null:t})}s(Cl,"saveDraftModel");var qA=s((e,t)=>!e||!lr(e)&&cr(e).some(([n])=>n===t),"effortAllowed");function Zh({effort:e,...t},n){return e&&qA(n,e)?{...t,effort:e}:t}s(Zh,"withEffort");var zo=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),zi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),ku=s((e,t,n)=>zi(e,t)?.capabilities?.[n]??null,"modelCaps"),Ui=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Kl(e,t){let{unsaved:n}=oe(vu),r=Fo(null,t,e.modelVisit),o=n??El(e),i=o.provider||o.model?o:r.data,l=bu(r.data,i)?i:null,c=zo(r.data),d=ku(c,l?.provider,
l?.model),u=Zh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Ui(m,r)||Cl(e,Zh(m,ku(c,m.provider,m.model)))},"update"),r]}s(Kl,"useDraftPick");
function Nl(e){let[t,n,r]=Kl(e,!0),o=fe(()=>zo(r.data),[r.data]),i=zi(o,t.provider)?.slug??t.provider,l=ku(o,t.provider,t.model);return{pick:t,providers:o,connected:r.data?.providers?.filter(c=>c?.authenticated).
length,pending:r.isPending,slug:i,caps:l,fastOffered:Wr(i,l),effortOpen:Ui(t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Ns(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??
null})}),"chooseModel")}}s(Nl,"useNewChatModel");var tg="buildStartWith",$r=ye(!1),Au=null,ng=null;function Su(e){ng=e}s(Su,"setStartPlanListener");function Eu(e){Au=e??null;try{$r.set(Au?.storage?.get(tg,null)==="plan")}catch{}}s(Eu,"restoreStartPl\
an");function Cu(){let e=s(t=>{$r.set(t),Me(Au,tg,t?"plan":"build"),ng?.(t)},"choose");return[oe($r),e]}s(Cu,"useStartPlan");async function ji(e,t){let n=await e(hh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(ji,"readGameBuildStatus");async function ur(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Gt(fh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:tt(n,"save screenshots")}}}s(ur,"saveCapture");function WA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(WA,"annotationText");async function qi(e,t,n,r=()=>!0){if(!t||Ut(t)||!r())return;let{path:o,failure:i}=await ur(t,typeof n.image=="string"?n.image:"");r()&&(await en(e,t,WA(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(qi,"annotateGame");async function Wi(e,t,n,r=()=>!0){if(!t||Ut(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await ur(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await en(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Wi,"askAboutGame");var jt=ye(null),Rs=new Set,$i=new Map;function Rl(e,t=()=>{}){let n=[...Rs].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Rl,"afterSaves");var Lt=s((e,t=()=>{})=>{if(jt.get()!==e&&!$i.has(e)){let n=s(o=>()=>{$i.delete(e),o()},
"settled"),r=Rl(n(()=>jt.set(e)),n(t));r&&$i.set(e,r)}},"claimLive"),wn=s(e=>{$i.get(e)?.(),$i.delete(e),jt.get()===e&&jt.set(null)},"releaseLive"),Bs=s((e,t)=>jt.get()===e?Rl(t):t(),"leaveLive");var $A=ye(null),Ml="emulatorGame";function rg(e){let t=Ge(e,Ml);return typeof t=="string"&&t?t:null}s(rg,"pickedGame");function og({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return de(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(og,"useMountedGame");function Hi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Hi,"playerBackend");var Bl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Ku({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=ze(),c=I(null),d=I(!1),u=I(null),p=ue(),m=ut().selection,h=Hi(p,m),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&an(p,h.route,g),b=x||e==="checking",S=c.current,w=S&&an(S.owner,S.route,S.revision),
A=w&&S.key===h.key,k=A||w&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,v=w&&(b&&S.owner===p||(m?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
E=y?{...h,owner:p,revision:g,frameKey:k?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(b||e==="failed")&&v?S:null,N=y;de(()=>(c.current=E,d.current=N,()=>{d.current=!1}),[E,N]);let C=oe(jt),
K=C==="page",M=I(null),U=oe(i?.mountedGame??$A),P=!N&&!!(E&&K&&M.current),B=!N&&!!(E&&o==="build"&&i&&(U||u.current===i));de(()=>{u.current=B?i:null},[B,i]);let T=s(()=>!!(E&&p===ue()&&c.current?.token===
E.token&&an(E.owner,E.route,E.revision)),"stillCurrent"),z=s(()=>Hi(p,ut().selection).key===E.key,"onServingBackend"),G=I(null);de(()=>{G.current=()=>d.current&&T()&&t()&&z()});let D=E?.token,q=_e(()=>!!(D&&
p===ue()&&D===c.current?.token&&G.current?.()),[p,D]),$=s(()=>{if(!T()||!Bl(E,c.current))return!1;let Y=F.state.focusedSessionId.get()??null,V=l.getQueryData([...ln,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||Bl(E,Hi(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:K,frameRef:M,buildFrame:U,retainingEmulator:P,retainingBuild:B,canUseBackend:q,actionsReady:N,
canMovePlayer:s(()=>$()&&Bl(E,Hi(p,ut().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>Do(Y,$,()=>V((re,ee)=>{let ne=Hi(p,ut().selection),ge=Bl(E,ne)?ne.route:E.route;return gt(ge,re,ee)})),"readM\
etadata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}s(Ku,"usePlayerContinuity");var pr=ye({});function Nu({gameId:e,...t}){pr.set({...pr.get(),[e]:t})}s(Nu,"notePresented");function sg(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=we(
dl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ee(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:pr.get(),since:n,
capture:o,startedChat:e}}s(sg,"selectionState");async function Pl(e,t){let n=sg(e,t);return await n.capture(),n}s(Pl,"playerSelection");function Ru(){let e=ye(sg()),t=ye(null),n=null,r=s(i=>Bs(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Pl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(Ru,"createBuildPlayerVisit");var At=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),qt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),bT=Object.freeze(["full","screen","device"]),xT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Uo=160,Nn=144,ig=850/1440,ag=.621177;var Hr=Object.freeze(["fit",2,3,4]),Tl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),HA=s(e=>({width:Uo*e,height:Nn*e}),"screenAt"),YA=s(e=>{let t=Uo*e/ag;return{width:t,height:t/ig}},"deviceAt");function VA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(VA,"largestStep");function lg(e,t,n){let r=e==="device"?YA:HA,o=VA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:Hr.filter(l=>l==="fit"||l<=o)}}s(lg,"playerSize");var ug="inlinePlayer",cg={view:"screen",scale:"fit",finish:"",panel:!1},Bu=ye(null);function pg(e){let t={...cg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Hr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:cg.finish,panel:t.panel===!0}}s(pg,"clean");var dg=s(e=>Bu.get()??pg(e.storage.get(ug,null)),"current");function Yi(e){
let t=oe(Bu)??dg(e),n=_e(r=>{let o=pg({...dg(e),...r});e.storage.set(ug,o),Bu.set(o)},[]);return[t,n]}s(Yi,"usePlayerPrefs");var _l=new Map,Vi;function QA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Vi??=new IntersectionObserver(n=>{for(let r of n)_l.get(r.target)?.(r.isIntersecting)}),_l.set(e,t),Vi.
observe(e),()=>{_l.delete(e),Vi.unobserve(e),_l.size||(Vi.disconnect(),Vi=null)}}s(QA,"observe");function jo(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?QA(t.current,r):void 0,[e]),[t,n]}
s(jo,"useOnScreen");var JA={get:s(()=>null,"get")};function fg(e,t){let n=oe(F.state.profile??JA),r=ut().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ve({queryKey:[H,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Gt(
bh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(fg,"useGameImageQuery");function dn(e,t){return fg(e,t).image}s(dn,"useGameImage");function fr(e){let[t,n]=jo(!!e?.imageVersion),{image:r,pending:o}=fg(
e,n);return[t,r,o]}s(fr,"useVisibleGameImage");function qo({game:e,...t}){let[n,r,o]=fr(e);return a(Ft,{...t,image:r,imageRef:n,pending:o})}s(qo,"Cartridge");function Ft({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=I(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(Ft,"CartridgeButton");var Mu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ms(e){return`Build ${Mu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ms,"buildPrompt");function Pu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[H,"games",t.profile,t.scope,t.key]:[H,"games",o,i],u=ut(),p=s((N,C)=>t?
Do(N,()=>t.current(u),()=>C(t.request)):l(N,C),"read"),m=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let x=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?C=>t&&C.state?.data&&
!C.state.error?To:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=ve({...x(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,C=>cu(C,{catalog:!0})),"queryFn")}),b=ve({...x(r&&!n),queryKey:d,
queryFn:s(N=>p(N,cu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&b.data?{...y,data:b.data}:y,w=Array.isArray(b.data?.games)?b.data.games:[],A=(b.data??y.data)?.demo,k={...Ko,
...A&&typeof A=="object"?A:{},id:Mt},v=h?.scope===m&&h.id===c?y.data?.games.find(N=>N.id===c):null;return{games:b,demo:k,gameList:w,shelf:n?S:b,catalogPick:v,seedPlay:s(N=>g({id:N,scope:m}),"seedPlay")}}
s(Pu,"useGamesShelf");function Ct(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Ct,"formatBytes");function mg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(mg,"ago");function Tu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Tu,"useVisibleInterval");function Rn(e,t=1e3){let[n,r]=R(()=>Date.now());return Tu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Rn,"useNow");function Ps(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Ps,"spanWords");function Qi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Qi,"clock");function Ts(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ts,"timeOfDay");function _s({since:e}){let t=Rn(!!e);return e?Qi(t-e):""}s(_s,"Elapsed");function Il(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Il,"useVisibleRefresh");var Dl={gbstudio:"GB Studio",gbdk:"GBDK"},Is={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function _u(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Dl[e.kind]??e.kind??null:null,e.rom?.size?Ct(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${mg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(_u,"gameMeta");function Iu(e){return`The last build of ${Mu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Iu,"fixPrompt");function Du({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=ze();_(()=>vs("games.removed",l=>{let c={queryKey:[H,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[H,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Du,"useRemovedGames");var Ou={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",$e="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var vn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function zt({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(zt,"ExternalLink");function hg({command:e}){return f("div",{style:{...Ou.row,gap:4},children:[a("code",{className:"font-mono",style:Ou.code,children:e}),a(sl,{appearance:"icon",label:"Copy command",
text:e})]})}s(hg,"CommandLine");async function un(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(un,
"revealOrCopy");function gg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(zt,{ctx:e,href:vn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(gg,"Footer");function Ds({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Ds,"PageHead");function Os({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Dt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Os,"AsyncButton");function Bn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Bn,"Lede");function Ji({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(Ji,
"Small");var bg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:bg,pathLength:100}),a("path",{className:"run",d:bg,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function Ol(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Ol,"playableSha");function Gl(e){return e?.web?.buildId??Ol(e)}s(Gl,"playableIdentity");function Wo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Gl(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Wo,"playableUpdate");function yg(e,t){return t?.isError?Ee(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":tt(t.error,"run the player"):e?.
id===Mt&&t?.data?.error?String(t.data.error):null}s(yg,"playerFailure");function Mn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||yg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Mn,"PlayerNotice");function xg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(xg,"Starting");
var XA=8e3;function ZA(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),XA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(ZA,"useFrameShown");function Pn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=ZA(c??null,o),g=null;if(e){let x=n?.data;yg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Bn,{children:x.error}),Ut(e)?null:a(Os,{icon:"comme\
nt-discussion",run:s(()=>en(u,e,Ms(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[h?null:a(xg,{game:e},"starting"),a(Dm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(xg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Pn,"PlayerStage");function mr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Bn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(mr,"PlayerAway");var Ls=ye(new Map),Gs=null;function wg(e){return oe(Ls).get(e)??{}}s(wg,"useInstallation");function vg(e,t){de(()=>{if(t)return Gs=e,()=>{Gs===e&&(Gs=null)}},[e,t])}s(vg,"usePlayingRequest");function Gu(e,t){
Ls.set(new Map(Ls.get()).set(e,t))}s(Gu,"update");function Lu(e,t){return Ls.get().get(e)?.pending?!1:(Gu(e,{pending:t,held:null,saving:[]}),!0)}s(Lu,"restoreSwap");async function Fu(e,t){let n=Ls.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Gs?.id===e?Gs:null,o=r?[...Rs].map(l=>l()).filter(Boolean):[];if(Gu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Xi(e,t,!1),"Could not save the game. Try again."}s(Fu,"holdForSwap");function Xi(e,t,n){let r=Ls.get().get(e);if(r?.pending===t){if(!n&&r.held===Gs)for(let o of r.
saving)o.resume();Gu(e,{revision:n?t:r.revision})}}s(Xi,"finishSwap");var kg=0,Fs=Bt(!0),hr=Bt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Ag=ye(null),Eg=ye(null),Cg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function eS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||Cg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>gt(i.route,zn,c,d),"queryFn")}).catch(()=>{})}s(eS,"recoverOpen");function zu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[H,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:Cg(l)+ +(l.state.fetchStatus!=="idle")}]));Eg.set({target:t,isCurrent:n,attempts:i})}s(zu,"recoverPlayerOpens");function Sg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Sg,"unavailable");function $o({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=et(Fs),{revision:p,
pending:m,held:h}=wg(t),g=u&&d&&!m,x=ze(),y=oe(Eg);oe(F.state.connectionId??Ag),oe(F.state.profile??Ag);let b=ue(),[S,w]=R(null),[A,k]=R(()=>({target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:Sg(
o,null),key:++kg})),[v,E]=R(null),N=S?.key===A.key?S:null,C=Sg(o,N),K=l&&g?Wo(o,N):null,M=A.visit!==b&&(!N||c===null&&A.visit.connectionId!==b.connectionId),U=A.id===t&&A.revision!==p,P=U||M||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==C||K&&K!==A.build,B=P&&!U&&r&&!!N&&v!==A.key,T=P&&!B?{target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:C,build:K,key:++kg}:A;T!==A&&k(T),_(
()=>{B&&Rl(()=>E(A.key))},[B,A.key,c,t,n,K]);let z=fe(()=>[H,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),G=ve({queryKey:z,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),D=m&&T!==h?{isPending:!0}:G,{url:q,buildId:$,romSha256:W,builtAt:ae}=D.data??{};return vg(T,r&&!!q),_(()=>{if(!r||!g||!y)return;let Y=x.getQueryCache().find({queryKey:z,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),eS(x,Y,T.id,V,y))},[r,g,y,x,z,T.id]),_(()=>{r&&q&&w({key:T.key,url:q,buildId:$,romSha256:W,builtAt:ae})},[T.key,r,q,$,W,ae]),{player:D,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s($o,"usePlayerQuery");function Kg(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Kg,"shrinkFrame");function Zi({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=I(null),p=I(new Set),m=ze();return de(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,x,y=s(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),b=s(async w=>{
if(!y(w))return;let A=await i(),k=y(w)?await Kg(A):"";if(y(w)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await Gt(xh,{id:r,png:k}),m.invalidateQueries({queryKey:[H,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",Ee(v).message)}}},"capture"),S=s(()=>{let w=++g;x?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(w)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",S),S(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,m,i,l]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(Zi,"useTitleScreen");function Ll(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Ll,"backgroundOf");var tS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,nS=/^#[0-9a-f]{6}$/i;var Yr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ea=s(e=>typeof e=="string"&&e.length<=4e6&&tS.test(e)?e:"","cleanImage"),Ng=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&nS.test(t)):null,"cleanColors");function Rg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Yr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Yr(
n,600)]))}s(Rg,"cleanMetadata");function rS(e,t){let n=Ng(e?.colors),r=Ng(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Yr(e?.id,200),name:Yr(e?.name,120),role:Yr(e?.role,40),
metadata:Rg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ea(e?.image)}}s(rS,"cleanMark");var Uu=s(e=>Array.isArray(e)?e.slice(0,20).map(rS).filter(t=>t.id):[],"cleanMarks");function Bg(e){
return{target:{name:Yr(e?.target?.name,120),role:Yr(e?.target?.role,40),metadata:Rg(e?.target?.metadata)},note:Yr(e?.note,2e3),image:ea(e?.image)}}s(Bg,"cleanNote");var Mg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Pg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Tg=s(e=>Object.hasOwn(Pg,e)?Pg[e]:e.length===1?e.toUpperCase():e,"cap"),oS=new Set(["shift","control","alt","meta","tab","escape"]);function ju(e){
let t=new Map;for(let[r,o]of Object.entries(Mg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!oS.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Mg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(Tg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(ju,"bindingsFor");var _g=ju(),ta=_g.buttons;function Ig(e,t=_g){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Tg(n):null}
s(Ig,"gameKey");var iS="input, textarea, select, [contenteditable]",aS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",lS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Dg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),cS=2500;function dS(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ll(e.parentElement,getComputedStyle).css,ink:t.color}}s(dS,"appColours");function uS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(uS,"themeCss");function qu(e,t){let n=e.target;return!Ig(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(iS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(aS):!e.key.startsWith("Arrow")||!n?.closest?.(lS)}s(qu,"forwardsGameKey");function jn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(Dg),[p,m]=R([]),h=I(new Map),g=I(0),x=I({}),y=I(),b=I(!o),S=I(!1),w=I(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let A=_e(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=_e((T,z={})=>A({cs:"cmd",...z,type:T}),[]),v=_e(()=>k(x.current.visible?At.RELEASE:At.HOLD),[]),E=I(""),N=_e(T=>{let z=t.current?uS(dS(t.current)):"";z&&!(T&&z===E.current)&&(E.current=z,k(At.THEME,
{css:z}))},[]),C=_e(()=>{for(let{key:T,code:z}of w.current.values())k(At.KEY,{key:T,code:z,down:!1});w.current.clear()},[]),K=_e(()=>{y.current=void 0,u(Dg),m([]),w.current.clear(),S.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let T=s(z=>{b.current=!!(o.current&&z.target&&o.current.contains(z.target)),b.current||C()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let M=_e((T,z,G=cS)=>new Promise(D=>{let q=++g.
current;h.current.set(q,($=z)=>D($)),k(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),D(z))},G)}),[]);_(()=>{let T=s((D,q)=>{let $=h.current.get(D);$&&(h.current.delete(D),$(q))},"\
answer"),z={[qt.LISTENING]:D=>{K(),S.current=D.saves===!0,v(),N(!1)},[qt.FOCUS]:D=>c(!!D.value),[qt.SNAP]:D=>T(D.id,ea(D.url)),[qt.STATE]:D=>{N(!1),y.current=ju(D.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.recording})},[qt.MARKS]:D=>m(Uu(D.marks)),[qt.TAKEN]:D=>T(D.id,{image:ea(D.image),marks:Uu(D.marks)}),
[qt.FLUSHED]:D=>T(D.id,D.kept===!0),[qt.NOTE]:D=>{x.current.onAnnotate?.(Bg(D))},[qt.LOG]:D=>D.level==="error"&&console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},G=s(D=>{let q=t.current,
$=D.data;q&&D.source===q.contentWindow&&$&&typeof $=="object"&&z[$.cs]?.($)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),_(()=>{if(!n)return;
let T=s(z=>{let G=z.type==="keydown",D=z.code||z.key,q=w.current.get(D);if(!G&&q){w.current.delete(D),k(At.KEY,{...q,down:!1});return}!t.current||!b.current||!qu(z,y.current)||(z.preventDefault(),z.repeat||
(G&&w.current.set(D,{key:z.key,code:z.code}),k(At.KEY,{key:z.key,code:z.code,down:G})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",C),C()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let T=new MutationObserver(()=>N(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
_(v,[n,i]),_(()=>{let T=s(()=>S.current?{kept:M(At.FLUSH,!1),resume:s(()=>k(At.RESUME),"resume")}:null,"save");return Rs.add(T),()=>Rs.delete(T)},[]);let U=_e(T=>k(At.PRESS,{action:T}),[]),P=_e(()=>M(
At.SNAP,""),[]),B=_e(()=>M(At.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:U},marks:p,snap:P,send:k,press:U,takeMarks:B}}s(jn,"usePlayerBridge");function Wu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:S,retainingBuild:w,retainingEmulator:A,running:k}){let v=g==="emulator",[E,N]=R(()=>({id:rg(o),reload:0})),[C,K]=R(!1),[M,U]=R(null),[P,B]=R(!1),T=!!(E.id&&E.id!==Mt),z=e&&T,G=ve(
{queryKey:[H,"gameBuildStatus",c,E.id,m],queryFn:s(Oe=>b(Oe,rt=>ji(rt,E.id)),"queryFn"),enabled:z,refetchInterval:z&&v&&x?5e3:!1,refetchOnWindowFocus:v&&x,retry:!1}),D=G.data?.game,{games:q,shelf:$,demo:W,
gameList:ae,catalogPick:Y,seedPlay:V}=Pu({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:b,selectedId:E.
id});Du({emulator:A?E.id:null,inline:w?t:null,refetchBuild:G.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let re=$.isError?tt($.error,"list your games"):null,ee=ae.find(Oe=>Oe.id===E.id),ne=G.data?.
code==="NO_GAME"&&!G.isFetching&&!G.isError,ge=T&&(k||A)&&ne,pe=ge||E.id===Mt||!E.id?W:D?{...Y??ee,...D}:Y??ee??null,L=og({frameRef:x?i:null,target:y,profile:c,selection:E,game:pe}),Z=L?null:G.isError?
tt(G.error,"read the game build"):re;_(()=>{ge&&(N(Oe=>({id:null,reload:Oe.reload})),Me(o,Ml,null))},[ge,E.id]),_(()=>{v&&L&&K(!0)},[v,L?.id]),_(()=>{v&&k&&p===null&&Lt("page")},[v,k,p]),_(()=>()=>wn(
"page"),[]);let{player:se,opened:Re}=$o({id:L?.id??null,reload:E.reload,game:D,queryFn:vl(L?.id,()=>!!pe&&n()),enabled:(k||A)&&C&&!!L&&x,canRequest:e&&!!pe,target:y}),Se=I(null),Ze=Wo(G.isError?null:D,
se.data),te=!!(x&&Ze&&M!==Ze),he=k&&!l&&(C||v),le=(he||A)&&x&&L&&se.data?.url&&!se.isError&&!se.data.error?`${Re}:${se.data.url}`:null,ce=!!(he||le)&&x&&v,be=jn({ctx:o,frameKey:le,frameRef:i,onAnnotate:s(
Oe=>qi(o,L,Oe,r),"onAnnotate"),visible:ce&&!h}),We=s(()=>Wi(o,L,be.snap,r),"ask"),Je=G.isError?null:D,Ie=dn(Je,e&&v&&x),X=e&&v&&x&&Je?.id===L?.id&&Ie&&!Ie.thumb?Je?.id:null,xe=ce&&be.frame.ready&&!be.
frame.paused,Ue=Zi({ctx:o,frameKey:le,frameRef:i,gameId:X,playing:xe,snap:be.snap,canUseBackend:r});return{ask:We,bridge:be,capturesOpen:P,currentBuild:Ze,frameKey:le,game:L,gameError:Z,gameList:ae,games:q,
libraryError:re,onEmulator:v,onFrameLoad:Ue,play:s(Oe=>{Bs("page",()=>{V(Oe),N(rt=>({id:Oe,reload:rt.reload+1})),Me(o,Ml,Oe)}),d("emulator")},"play"),player:se,playerVisible:ce,rebuilt:te,selected:pe,
setCapturesOpen:B,setDismissed:U,setEmu:N,shelf:$,showPlayerStage:he,stageRef:Se}}s(Wu,"useStudioEmulator");var Og="96px",Gg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
-ui-yellow)}`,Lg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Fg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${Og}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Og}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,zg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var zs=[],$u=new Set,Ug=s(()=>{for(let e of $u)e()},"changed");function Hu(){return zs.length?zs[zs.length-1].id:null}s(Hu,"wantedBackground");function jg(e){return $u.add(e),()=>$u.delete(e)}s(jg,"on\
BackgroundChange");function Vr({id:e}){return de(()=>{let t={id:e};return zs.push(t),Ug(),()=>{zs.splice(zs.indexOf(t),1),Ug()}},[e]),null}s(Vr,"Background");function pS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(pS,"noProviderReady");function qg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!pS(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${Ke} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${ke}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(jr("accounts",void 0,yn())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(qg,"ProviderNoti\
ce");function Wg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",ke,t.installation,t.session])}s(Wg,"studioWorkspace");function Qr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Qr,"workspaceKey");function $g(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Ge(e,t);if(n==null)continue;let r=Qr(e,t);Me(e,r,n)&&Me(e,
t,null)}}s($g,"restoreWorkspace");var na=new Map;function Hg(e){na.clear(),Eu(e),Su(t=>{for(let n of na.values())n.value.get().idea||n.edit({plan:t})})}s(Hg,"registerDrafts");function Yg(e){let t=Qr(e,"buildNewGame");if(!na.has(t)){let n=Ge(
e,t),r=ye({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:$r.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Me(e,t,c.idea||c.plan!==$r.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:$r.get()})},"clear");na.set(t,{value:r,starting:ye(!1),edit:o,clear:i})}return na.get(t)}s(Yg,"newGameDraft");var fS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Fl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Yg(e),m=oe(c),h=m.idea,g=m.plan?"plan":"build",x=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),b=oe(d),S=I(null);de(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),de(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:v,end:E,direction:N}=t.current;t.current=null,k.focus(),k.setSelectionRange(
v,E,N)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let w=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let v=g===
"build"?"plan":"build";y(v),k.currentTarget.parentElement?.querySelector(`[data-mode="${v}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(k=>x(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||b||l||!h.trim(),onClick:s(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(qg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:fS.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Fl,"BuildNewGame");function mS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(mS,"createSlots");var Yu=mS();
function Jr({name:e,props:t={},slots:n=Yu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Jr,"Slot");var pn=Bt(null),ep=Bt(!1),gr=new Map,qn=new Map,Ul=new Set,Xr=new Set,Ju=ye(0),Vg=200,Vu=32*1024*1024,hS=15e3,ra={state:"loading"},Qg={state:"none"},zl=0,Qu=0,Xu=!1,Jg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Zu=s(e=>gr.get(e)??qn.get(e),"findAsset"),Xg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>hS,"expired");function tp(e){let t=qn.get(e);t&&(zl-=t.bytes,qn.delete(e),Ul.delete(e))}s(tp,"dropCac\
hedAsset");function gS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=qn.size<Vg&&zl+r<=Vu;if(!(r>Vu||!e.listeners.size&&!o))for(e.bytes=r,qn.set(e.
key,e),e.listeners.size||Ul.add(e.key),zl+=r;qn.size>Vg||zl>Vu;)tp(Ul.values().next().value??qn.keys().next().value)}s(gS,"keepCachedAsset");async function bS(e){let{path:t,version:n,root:r}=e,o=Qg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await we(qm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(gr.get(e.key)===e&&!(!e.listeners.size&&(gr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),gS(e);for(let i of e.listeners)i(o)}}s(bS,"loadAsset");
function xS(){for(Xu=!1;Qu<4&&Xr.size;){let e=Xr.values().next().value;if(Xr.delete(e),!e.listeners.size){gr.delete(e.key);continue}Qu+=1,bS(e).finally(()=>{Qu-=1,Zg()})}}s(xS,"pumpAssets");function Zg(){
!Xu&&Xr.size&&(Xu=!0,queueMicrotask(xS))}s(Zg,"scheduleAssetPump");function np(e,t,n,r){let o=Jg(e,t,n),i=Zu(o),l=Xg(i);if(i?l?(tp(o),i.result=ra,i.failedAt=0,Xr.add(i)):qn.delete(o)&&(qn.set(o,i),Ul.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:ra,failedAt:0},Xr.add(i)),gr.set(o,i),i.listeners.add(r),Zg(),l)for(let c of i.listeners)c(i.result);else i.result!==ra&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||gr.get(o)!==i||(Xr.delete(i)||i.result!==ra)&&gr.delete(o)})}}s(np,"subscribeAsset");function jl(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of qn)n(o)&&tp(r);for(let[r,o]of gr)n(o)&&(gr.delete(r),Xr.delete(o));Ju.set(Ju.get()+1)}s(jl,"forgetAsset");
function rp(){return oe(Ju)}s(rp,"usePutBack");function Wt(e,t){let n=rp(),r=et(pn),o=et(ep),i=e?Jg(e,t,r):null,l=i&&!o?Xg(Zu(i)):!1,c=_e(d=>e&&!o?np(e,t,r,d):()=>{},[e,t,r,n,l,o]);return zm(c,()=>i?Zu(
i)?.result??ra:Qg)}s(Wt,"useAsset");function Zr(e,t){let n=et(pn),r=Wt(e,t),{state:o,asset:i}=r,l=I(null);de(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Zr,"useAssetPreview");function ql(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(ql,"parts");function tn(e,t){let[n,r]=[ql(e),ql(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(tn,"isNewer");function op(e,t,n){return ql(n)?(Array.isArray(e)?e:[]).filter(r=>tn(r.version,t)&&!tn(r.version,n)):[]}s(op,"releasesBetween");function $t(e){
return ql(e)?.join(".")??null}s($t,"stable");async function oa(e){let n=(await gt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===H);return n?.catalog_name&&n.update_available&&(await gt(e.route,Et,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(oa,"readPlugin");function sp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=$t(n?e.catalog_version:r);return o&&t&&!tn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(sp,"offerFor");function Us(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(Us,"sameOffer");var Wl=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function ip(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||($t(r)?null:r),expected:n??e?.latest}}s(ip,"activationTarget");function eb({revision:e,sha:t}){return e&&!$t(e)&&t&&e!==t}s(eb,"conflictingCommits");function ap(e,t){
let n=$t(t.version);return e.source&&Wl(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||eb(e)||e.expected&&n&&e.expected!==n&&n!==$t(e.from)}s(ap,"differentInstall");function tb(e,t){return!e.
sha||e.source!==Wl(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&eb(e)}s(tb,"sameReply");function nb(e,t){let n=$t(t.version);if(!t.installed_sha&&!tn(n,e.from))return null;let r=tb(e,
t);return{external:!0,replaced:!0,source:Wl(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(nb,"replacementFor");async function rb(e,t,n,r){let o=await oa(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=sp(o,t);if(r){
let l=ip(r.offer,r.sha,r.expected),c=l.sha,d=tn(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(ap({...l,from:r.from},o)&&!(r.confirmed&&tb(l,o)))return{changed:o};if(r.confirmed||
c&&o.installed_sha===c||!c&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:Wl(o),expected:$t(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!Us(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!Us(n,i)?{changed:o}:{offer:i}}s(rb,"checkOffer");var $l=s(e=>gt(e.route,Et,{sync:!1,activation_only:!0},15e3),"identity");async function lp(e,t,n){let r=await $l(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(lp,"installedProcess");async function Hl(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let l=await lp(i,e,n);return[i.profile,l]}));return Object.fromEntries(o)}s(Hl,"checkInstallation");var Yl=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],eo="update",Ho="updatePending",yS=3e5;function kn(e,t,n,r){return gt(e.route,t,n,r)}s(
kn,"requestOn");async function Yo(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")
return null;let i=(await F.profileRoutes().catch(()=>[])??[]).find(l=>lt(l)===n&&(l.connectionId??"local")===r);return i&&t===ue()?{route:i,profile:n}:null}s(Yo,"installTarget");async function js(e=!1){
let t=ue(),n=pt();if(n?.route?.connectionId===(t.connectionId??"local")&&lt(n.route)===ke)return{route:n.route,profile:ke,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>lt(i)===ke&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==ue())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(js,"studioReloadTarget");var wS=new Set(["starting","working","waiting","streaming"]);async function Ht(e){if(!e)return[];let t=await kn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>wS.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Ht,"busyChats");function Wn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(Wn,"busySentence");function cp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(cp,"activationProblem");async function vS(e){if(e.owner&&e.owner!==ue())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!=
"function")return!1;let i=lt(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&lt(c)===i),!t||o!==ue())return!1}let n=s(o=>F.requestProfile(t,
"plugins.manage",{action:"toggle",name:H,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!cp(r)}s(vS,"reloadStudio");async function ob({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:l=2e3,checkTries:c=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(m){if(u+=1,u>=c)return{ok:!1,error:`Could not check whether a game is being built (${String(m?.message??m)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(m=>globalThis.setTimeout(m,l))}if(i(null),e&&t.profile===ke&&e.profile!==ke){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==ue())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await kn(e,ul,{},24e4)}catch(m){p={ok:!1,error:String(m?.message??m)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let m=await r();if(m.length)return{ok:!1,error:Wn(m,"reload")}}catch(m){return{ok:!1,error:String(m.message??m)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await lp(t,e,n):void 0;return{ok:!0,reloaded:await vS(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(ob,"loadIntoStudio");async function sa({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:l,owner:c,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:m=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:S=5}){let w,A={...d?.processes};try{if(d?.root&&d.root!==l)throw new Error("The HermRetro installation changed.");if(w=await rb(
e,r,o,d),l&&!w.changed&&(w.offer||w.reload)){A=await Hl(e,t,l);let P=d?.processes?.[e.profile];d?.restart&&P&&(A[e.profile]=P)}}catch(P){return{kind:d?"partial":"failed",error:String(P.message??P)}}if(w.
changed)return d&&x(),{kind:"changed",row:w.changed,error:"Check for updates again on the hermretro page."};if(!w.reload&&!w.offer)return{kind:"current"};let k;try{k=await u()}catch(P){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(P?.message??P)})`}}if(k.length)return{kind:"busy",chats:k};let v=await p();if(v)return{kind:"failed",error:v};if(c&&c!==ue())return{
kind:"failed",error:"The active Hermes profile changed."};m(0);let E;if(w.reload)E={ok:!0,restart_required:w.restart};else{if(g({root:l,processes:A,offer:w.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let P=s(B=>(d||x(),B),"refuse");try{E=await kn(e,"plugins.manage",{action:"update",name:H,...n},yS)}catch(B){let T=String(B?.message??B??"The update di\
d not finish.");return typeof B?.code=="number"?P({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(E?.scan_blocked){let B=Array.
isArray(E.scan_findings)?E.scan_findings:[];return P(E.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${E.scan_verdict??"blocked"}).`})}if(E?.consent_required)return P(n.accept_capabilities?{kind:"failed",error:E.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(E.delta_lines)?E.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!E?.ok)return P({kind:"failed",error:E?.error??"The update did not finish."});if(E.unchanged)return P({kind:"current"});
if(g({root:l,processes:A,offer:w.offer,expected:i,from:r,confirmed:!0,restart:cp(E),sha:E.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(c&&c!==ue())return{kind:"partial",
error:"The active Hermes profile changed."};let C=(w.reload?w.restart:cp(E))?[e.profile]:[];if(m(1),t&&t.profile!==e.profile){let P=await ob({install:e,studio:t,root:l,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:b,checkTries:S});if(!P.ok)return{kind:"partial",error:P.error};P.reloaded||(C.push(t.profile),A[t.profile]=P.process)}m(2);let K=w.offer??d?.offer,M=C.length>0,U=w.external??ip(K,E.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:M,gateways:C,processes:A,at:Date.now(),...U}),{kind:"updated",restart:M}}s(sa,"runUpdate");async function ia({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:l,waitMs:c,checkTries:d}){let u;try{u=await r()}catch(m){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(m?.message??m)})`}}if(u.length)return{kind:"busy",chats:u};let p=await ob({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:l,waitMs:c,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??ke,process:p.process}:{kind:"failed",error:p.error}}s(ia,"runReload");var dp="0.28.2:d2f0099da40ecf671fe4e603f1aac4cf7fbbcd836ad662a51c0d22e2affaa06e";async function sb(e,t,n){let r=ue(),o=await Yo(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
ke?await Yo({profile:ke},r):null;if(n&&e.profile!==ke&&!i)throw new Error("Studio unavailable.");let l=t.source||t.sha||t.expected,[c,d,u]=await Promise.all([$l(o),i&&$l(i),l&&oa(o)]);if(r!==ue())throw new Error(
"The Hermes profile changed.");let p=[[c,e.profile]];if(i&&p.push([d,ke]),l){if(!u)return{restartFor:"manager"};if(ap(t,u)){let g=nb(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let m=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,x]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==c.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let b=h[x]??t.process,S=b?!!(g.process&&g.process!==b):!t.gateways&&tn(y.
version,t.from);if(g.restart_needed||m.includes(x)&&!S)return h[x]??=b??g.process,{restartFor:"hermes",gateway:x,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==c.plugin.
version||g.desktop_build!==c.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==c.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==$t(c.plugin.version)?{restartFor:"\
manager"}:c.desktop_build!==dp?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:c.plugin.version}}s(sb,"verifyActivation");function up(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof F.restartGateway=="function")}s(up,"canRestart");async function ib(e,t,n,r){if(e!==ue()||!up(e,t))return!1;let o=await js(n),i=await Yo({profile:t},e);if(!i||(await Ht(i)).length||o&&t!==
ke&&(await Ht(o)).length)throw new Error("Check that all chats are idle before restarting.");let l=await r();if(l)throw new Error(l);return e!==ue()?!1:await F.restartGateway()===!0}s(ib,"restartHere");function pp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(pp,"belongs");var Vl=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function qs(e,t){let n=Ge(
e,Ho);return n&&pp(n,t)?Ho:Ho+Vl(t)}s(qs,"pendingKey");function An(e,t,n){return Me(e,eo+Vl(t),n?{...n,...t}:null)}s(An,"saveActivation");function kS(e,t){let n=Ge(e,eo+Vl(t));if(n)return n;let r=Ge(e,
eo);return!r||!pp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(An(e,t,r)&&Me(e,eo,null),r)}s(kS,"receipt");function ab({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:l,
resolving:c,state:d,setState:u,offer:p,latest:m}){let h=Vl(t),g=ue(),x=I(null),[y,b]=R(null),[S,w]=R(null),A=S?.key===h?S:Ge(e,"updateLater"+h)??Ge(e,"updateLater"),k=!!(p&&(A?.target===p.revision||m&&
A?.version===m)),v=JSON.stringify([h,p?.source,p?.revision]),E=d.phase==="idle"&&!d.queued,N=x.current?.key===h&&x.current.visit===g,C=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",K=E?!!(p&&(y===v||!c&&!k)):y===h,M=r?.desktop_build;_(()=>{if(!l)return;let P=Ge(e,"updateVersion"+h),B=!N;if(x.current={key:h,visit:g,connectionId:t.connectionId},!B&&!E)return;if(B){b(null);
let z=Ge(e,qs(e,t));if(z&&pp(z,t)){u({phase:"partial",step:0,error:z.error??null});return}u({phase:"idle",step:0})}let T=kS(e,t);!T&&!i&&(tn(o,P)||M&&M!==dp)&&(T={result:"updated",from:P,external:!0,at:Date.
now(),root:r.plugin.root},An(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&$t(o)&&!$t(P)&&Me(e,"updateVersion"+h,o)},[h,g,o,M,i,l]),_(()=>{if(d.phase!=="verify"||!N)return;let P=ue(),B=d.marker,T=!0,
z=s(G=>{if(!T||P!==ue())return;let D=Ge(e,eo+h);if(D&&D.at!==B.at)return;if(G.replacement&&!d.followed&&An(e,t,G.replacement)){u({phase:"verify",step:2,marker:G.replacement,followed:!0});return}G.replacement&&
(G={restartFor:"manager"});let q={step:2,from:B.from,external:B.external};if(!G.version){let $={...B,restart:G.restartFor==="hermes"||B.restart};G.gateway&&Object.assign($,{gateway:G.gateway,processes:G.
processes}),An(e,t,$),u({...q,...G,phase:"restart",marker:$});return}if(!Me(e,"updateVersion"+h,G.version)||!An(e,t,null)){u({...q,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!tn(G.version,B.from)){u({phase:"idle",step:0}),b(null);return}u({...q,phase:"done",activated:G.version,revision:B.revision??B.sha}),!B.deferred&&!D?.deferred&&b(h)},"finish");return sb(t,B,n).then(z,
()=>z({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,N]),_(()=>{d.phase==="done"&&!K&&p&&p.revision!==d.revision&&(!m||tn(m,d.activated))&&u({phase:"idle",step:0})},[d.phase,K,p?.revision,m]);
let U=s(()=>{if(p){let P={key:h,version:m,target:p.revision};w(P),Me(e,"updateLater"+h,P)}b(null)},"later");return{open:(N||C)&&K,initializedHere:N,later:U,show:s(()=>b(h),"show"),hide:s(()=>b(null),"\
hide"),setOpen(P){if(P)b(E?v:h);else if(E)U();else{if(d.phase==="restart"&&N){let B={...d.marker,deferred:!0};Ge(e,eo+h)?.at===B.at&&(An(e,t,B),Me(e,"updateLater"+h,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(ab,"useNotices");var lb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function fp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=lb[n]??lb.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(fp,"UpdateChip");var mp=ye(!1);function Pt(){return!!mp.get()}s(Pt,"isUpdating");function aa(){return!!oe(mp)}s(aa,"useUpdating");function Tn(e){mp.set(!!e)}s(Tn,"setUpdating");var fn="hermretro is updating. You can s\
tart again in a moment.";var AS=[["new","New"],["fixed","Fixed"]];function SS({release:e,dated:t}){let n=AS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(SS,
"Release");function hp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(SS,{dated:t.length>1,release:n},n.version))}):null}s(
hp,"ReleaseNotes");function ES(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(ES,"ridge");var CS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:ES(t)}));function cb(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),CS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(cb,"Sunset");function gp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(hp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(O,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(O,{name:"chevron-down",size:16})]}),a(hp,{releases:t})]})]})}s(gp,"Highlights");function to({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(cb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(O,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(to,"UpdateHead");var no=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),Vo=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function Ql({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(O,
{name:"clock",size:13}),e]}):null}s(Ql,"WaitLine");function db({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(db,"UpdateButton");function KS({step:e,waiting:t}){let n=t?.length?Yl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Yl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(KS,"Steps");function NS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(NS,"Findings");var la=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function RS(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(to,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Yl.length*100}%`}})},"bar"),a(KS,{step:e.step,waiting:e.waiting},"s"),a(no,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(to,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[la(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(NS,{review:e.review},"f"):null]},"b"),a(no,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(Vo,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(to,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:la(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
no,{children:[r,a(Vo,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(to,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?la(e.error||"Hermes could not confirm the installation."):la(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(Ql,{text:e.blocked},"w"),a(no,{children:[r,a(Vo,{},"fill"),e.uncertain&&a(j,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",l=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",c=o&&e.commands?a(j,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(j,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(to,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:la(l)},"b"),a(Ql,{text:e.restartError||i&&e.blocked},"w"),a(no,{children:[a(j,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(Vo,{},"fill"),!o&&a(j,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),c]},"f")]}case"done":return[a(to,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(gp,{releases:e.installedNotes},"n"),a(no,{children:[f("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),
"Ready to use"]},"ok"),a(Vo,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(to,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
gp,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(Ql,{text:e.
blocked},"w"),a(no,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(Vo,{},"fill"),a(db,{update:e},"go")]},"f")]}}s(RS,"content");var BS='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function bp({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",l=s(()=>r(!1),"close"),c=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...c.current?.querySelectorAll(BS)??[]],"inside");(p()[0]??c.current)?.
focus();let m=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let x=g.indexOf(document.activeElement),y=h.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:RS(e,i?l:null)})}):
null}s(bp,"UpdateDialog");var xp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var Jl=30*6e4,MS=5e3,PS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function TS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
TS,"queuedSentence");function yp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=ze(),c=t.data?.plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,
u=t.data?.plugin?.version??null,p=ue(),m={connectionId:p.connectionId??"local",profile:d},h=qs(e,m),g=[H,"plugin-update",d,m.connectionId],x=ve({queryKey:g,queryFn:s(async()=>{let te=await Yo(c,p);return te?
{target:te,row:await oa(te)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:Jl,staleTime:Jl/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=R({phase:"idle",step:0}),S=!!t.data?.restart_needed,
w=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,A=x.data?.target??null,k=x.data?.row??null,v=n&&d&&A&&!S&&!x.isError?sp(k,u):null,E=!!(v&&!v.latest),N=ve({queryKey:[H,"releases",E],queryFn:s(
async()=>(await Zt(kh,{tags:E},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!v||y.phase==="done"),refetchInterval:Jl,staleTime:Jl/2,refetchOnWindowFocus:!1,retry:!1}),C=N.data?.ok?N.data.releases:[],K=v?.latest??
(E?$t(C.find(te=>te.sha===v.revision)?.version):null),M=!!v&&(!K||tn(K,u)),U=op(C,u,K),P=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:T,later:z,show:G,hide:D,initializedHere:q}=ab(
{ctx:e,scope:m,version:u,stale:S,state:y,setState:b,settled:w,studioExists:P,status:t.data,resolving:E&&N.isFetching&&!N.data,offer:M?v:null,latest:K}),$=I(!1),W=I({tried:!1,after:-1}),ae=w&&q&&S,Y=M&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||ae,V=ve({queryKey:[H,"update-busy",m.connectionId],queryFn:s(async()=>Ht(await js(P)),"queryFn"),enabled:n&&Y,refetchInterval:MS,retry:!1}),re=y.
raced&&(V.dataUpdatedAt??0)>y.racedAt,ee=!re&&y.raced||(Array.isArray(V.data)?V.data:[]);_(()=>{re&&b(te=>({...te,raced:void 0,racedAt:void 0}))},[re]);let ne=s(te=>r?PS(te):o||(ee.length?Wn(ee,te):null),
"blockedFor"),ge=ne("update"),pe=s(async(te={options:{},offer:v,latest:K,owner:p,profile:d})=>{if($.current||!A)return;let he=Ge(e,h),le=!!he,{options:ce}=te;if(te.owner!==ue()||te.profile!==d||!le&&!Us(
te.offer,v)){b({phase:"idle",step:0}),D();return}if(G(),ge){o||b(Ie=>({...Ie,queued:te}));return}$.current=!0,Tn(!0),b({phase:"updating",step:0});let be,We;try{let Ie=null;try{Ie=await js(P)}catch(X){
be={kind:"failed",error:`Could not reach the hermretro profile (${String(X?.message??X)})`}}be??=await sa({install:A,studio:Ie,options:ce,expected:te.offer,latest:te.latest,root:t.data?.plugin?.root,owner:p,
pending:he,version:u,busy:s(()=>Ht(Ie),"busy"),confirmInstallIdle:i,onStep:s(X=>b(xe=>({...xe,step:X})),"onStep"),onWaiting:s(X=>b(xe=>({...xe,waiting:X})),"onWaiting"),mark:s(X=>Me(e,h,{...m,...X,at:Date.
now()}),"mark"),refused:s(()=>Me(e,h,null),"refused"),remember:s(X=>{We={...X,from:he?.from??u,root:t.data?.plugin?.root},An(e,m,We)&&Me(e,h,null)},"remember")})}finally{$.current=!1,Tn(!1)}if(p!==ue())
return;if(be.kind==="changed"){l.setQueryData(g,{target:A,row:be.row}),b({phase:"idle",step:0}),D();return}l.invalidateQueries({queryKey:[H]}),be.kind==="partial"||Ge(e,h)&&["failed","blocked"].includes(
be.kind)?(Me(e,h,{...Ge(e,h),at:Date.now(),error:be.error??null}),b({phase:"partial",step:0,error:be.error??null})):be.kind==="updated"?b({phase:"verify",step:2,marker:We}):be.kind==="current"?(b({phase:"\
idle",step:0}),z(),F.notify({kind:"success",message:"hermretro is already up to date."})):be.kind==="busy"?b(Ie=>({phase:le?"partial":"idle",step:0,error:le?Ie.error??null:null,queued:le?!1:te,raced:be.
chats,racedAt:V.dataUpdatedAt??0})):be.kind==="review"?b({phase:"review",step:0,review:be,attempt:te}):b({phase:"failed",step:0,error:be.error,attempt:te})},"start"),L=s(async()=>{if($.current)return;
$.current=!0,Tn(!0),b({phase:"updating",step:1});let te;try{let he=null;try{let ce=ue();he=await js(P)??{...ce.discovery.selection,owner:ce}}catch(ce){te={kind:"failed",error:`Could not reach the herm\
retro profile (${String(ce?.message??ce)})`}}let le=await Yo(c,p);if(!te&&!le&&d&&d!==ke&&(te={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is installed`}),!te&&le&&t.data?.plugin?.
root)try{await Hl(le,he,t.data.plugin.root)}catch(ce){te={kind:"failed",error:String(ce.message??ce)}}te??=await ia({root:t.data?.plugin?.root,install:le,studio:he,busy:s(()=>Ht(he),"busy"),confirmInstallIdle:i})}finally{
$.current=!1,Tn(!1)}if(p===ue()){if(te.kind==="busy")W.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(te.kind==="failed")b({phase:"partial",step:0,error:te.error,reloadOnly:!0});else{
let he=te.kind==="restart",le={result:"updated",external:!0,restart:he,gateways:he?[te.gateway]:[],processes:he?{[te.gateway]:te.process}:{},from:u,at:Date.now(),root:t.data?.plugin?.root};An(e,m,le),
b({phase:"verify",step:2,marker:le})}l.invalidateQueries({queryKey:[H]})}},"reload"),Z=ae&&["idle","failed"].includes(y.phase)&&Array.isArray(V.data)&&(V.dataUpdatedAt??0)>W.current.after&&!ne("reload");
_(()=>{w&&q&&!S&&(W.current={tried:!1,after:-1})},[w,q,S]),_(()=>{Z&&!W.current.tried&&!$.current&&(W.current={...W.current,tried:!0},L())},[Z]),_(()=>{let te=y.queued||y.attempt;te&&(!Us(te.offer,v)||
te.owner!==p||te.profile!==d)?(b({phase:"idle",step:0}),D()):y.queued&&y.phase==="idle"&&!ge&&!$.current&&pe(y.queued)},[y.queued,y.attempt,y.phase,p,d,ge,v?.revision,v?.source,v?.latest]);let se=s(async()=>{
if(!($.current||ge)){$.current=!0,Tn(!0),b({...y,restarting:!0});try{let te=await ib(p,y.gateway,P,i);if(p!==ue())return;te?(l.invalidateQueries({queryKey:[H]}),b(he=>({phase:"verify",step:2,marker:he.
marker}))):b(he=>({...he,restarting:!1}))}catch(te){p===ue()&&b(he=>({...he,restarting:!1,restartError:String(te.message??te)}))}finally{$.current=!1,Tn(!1)}}},"restart"),Re=s(()=>{D(),e.runAction?.("\
nav.commandPalette")?.ok||F.navigate(No)},"commands"),Se=y.phase==="verify"?"updating":y.phase,Ze=y.activated??u;return{visible:Se!=="idle"||q&&M,ready:M,external:y.external,from:y.from,checked:!!k,linked:!!c?.
linked,phase:Se,step:y.step,blocked:y.queued&&ge&&!o?TS(ee,r):ge,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(()=>{$.current||p!==ue()||!q||!w||Ge(e,h)?.confirmed||
Me(e,h,null)&&(D(),b({phase:"idle",step:0}),l.invalidateQueries({queryKey:g}))},"discard"),uncertain:Se==="partial"&&!y.reloadOnly&&!Ge(e,h)?.confirmed,review:y.review??null,version:Ze,latest:K,notes:U,
installedNotes:y.from?op(C,y.from,Ze):C.filter(te=>te.version===Ze),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,restart:up(p,y.gateway)?se:null,commands:typeof e.
runAction=="function"?Re:null,recheck:s(()=>b({phase:"verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:T,start:s(()=>{pe()},"start"),canFinish:w&&q&&(y.reloadOnly||!!A),finish:s(()=>{y.reloadOnly?
L():pe()},"finish"),agree:s(()=>{pe({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||Us(y.attempt.offer,v)?z():D()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(
vn.releases)},"whatsNew"),openPlugins:s(()=>{D(),F.navigate(No)},"openPlugins")}}s(yp,"usePluginUpdate");function wp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(wp,"containTab");function Qo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),wp(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Qo,"Opt\
ionsDialog");var ro="Restart Hermes to load the updated plugin.";function _S(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(_S,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===ue()&&an(e,t,n)}s(nt,"bindingCurrent");function br(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(br,"repairable");async function ub(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await gt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(ub,"readAt");async function at(e,t,n,r){return _S(await ub(
e,t,n,r))}s(at,"requestAt");async function Ws(e){return!!(await at(e,Et,{sync:!1,restart_only:!0})).restart_needed}s(Ws,"restartNeeded");function IS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ut();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!_o(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return at(l,Fn,{},5e3).then(c=>!nt(
l)||i!==ut()||i.selection?.route!==o||r!==dt.get()||!_o({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(IS,"returningProbe");function pb(e,t,n){let{owner:r,route:o}=e,i=lt(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(pb,"legacy");
async function ca(e,t){let n=await DS(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await at(n,Et,{sync:!1}),o=typeof F.profileRoutes=="function"?await F.profileRoutes():[];return pb(
n,o??[],r)}s(ca,"readFirstRun");async function DS(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},o=IS(r,t),i;try{if(i=await at(r,Fn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ee(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&nt(u)&&ut().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes=="function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(lt(p)===ke)-+(lt(u)===ke)),d=!1;for(let u of c){if(i&&lt(u)!==ke)continue;let p={owner:e,revision:n,route:u},m;try{m=await at(p,Fn)}catch(h){if(Ee(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&lt(u)===ke};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>lt(p)===ke),null,...c.filter(p=>lt(p)!==ke)]){let p={owner:e,revision:n,route:u};try{let m=await at(p,Et,{sync:!1});if(m.plugin?.id==="hermretro")return pb(p,c,m)}catch(m){if(!Ee(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(DS,"readBinding");async function fb(e,t=!1){let n=await ca(ue());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await ub(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(fb,"studi\
oModels");function da(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(da,"deviceSoftware");function OS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Ct(n.bytes)]}),n&&a(zt,{ctx:e,href:vn.terms,children:"ModRetro’s terms"}),!t&&a(zt,{ctx:e,href:vn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Qo,{title:u,
onCancel:i,actions:m,children:h}):a(xt,{open:!0,onOpenChange:g=>{g||i()},children:f(yt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(It,{children:m.map(({label:g,run:x,disabled:y},b)=>a(j,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(OS,"SetupDialog");function oo(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=ze(),c=I(null),
[d,u]=R(null),[p,m]=R(!1),h=oe(xn);_(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(v=>{c.current===v&&(c.current=null,u(null),m(!1))},"finish");_(()=>{let v=c.current;!i&&v&&!v.submitted&&g(v)},
[i]);let x=s(v=>{if(c.current!==v||!nt(v.target)||(n?n.current!==v.target:pt()?.route!==v.target.route))throw new Error("The studio connection changed.")},"check"),y=s((v,E)=>{c.current===v&&(g(v),v.submitted&&
l.invalidateQueries({queryKey:ln}),F.notify({kind:"error",message:tt(E,"set up your Chromatic")}))},"failed"),b=s(v=>{x(v),g(v),l.invalidateQueries({queryKey:ln}),r?.(),v.ready?.(v.target)},"done"),S=s(
async(v,E)=>{if(c.current)return;let N=n?n.current:{owner:ue(),revision:dt.get(),route:pt()?.route},C={target:N,ready:E};c.current=C,m(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");x(C);let K=v?await at(N,ks,{action:"prepare",game:v.id}):await at(N,tu,{action:"prepare"});x(C);let{download:M,hardware_enabled:U}=K;if(typeof U!="boolean"||M!==null&&M?.terms!==vn.
terms)throw new Error("Could not verify the Chromatic setup.");let P=!o&&!U;if(!M&&!P)return b(C);m(!1),u({task:C,download:M,enable:P})}catch(K){y(C,K)}},"start"),k=d&&a(OS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:v,download:E,enable:N}=d;if(!v.submitted){v.submitted=!0,m(!0);try{if(x(v),E){let C=await at(v.target,tu,{action:"install",reviewed:E,acceptVendorTerms:!0},24e4);if(x(v),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await at(v.target,cl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(v)}catch(C){y(v,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(oo,"u\
seDeviceSetup");function vp({ctx:e,flow:t}){let n=oe(jt),r=n==="setup",o=I(null);_(()=>{n===null&&Lt("setup")},[n]),_(()=>()=>wn("setup"),[]);let i=ve({queryKey:[H,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(zn,{id:Mt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=jn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(Mn,{game:Ko,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Pn,{ctx:e,game:Ko,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(mr,{onBring:s(()=>Lt("setup"),"onBring"),where:"Playing beside the chat"})}s(vp,"SetupDemo");function ua({binding:e}){let t=e?.route?.connectionId??sn(),n=fe(()=>({profile:ke,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(Lm,{toolset:"image_gen",profile:n},
t)}s(ua,"ImageSettings");var kp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Xl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):kp[e.key]&&r.length?r[(o+kp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Xl,"moveFocus");function pa(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=kp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(pa,"radioProps");var $s="[role^=menuitem]";function xr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let m=i??window,h=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(c&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(xr,"useDismiss");function Ap(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return xr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector($s))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(Ap,
"usePop");var Sp=s(e=>e.target.matches($s)?Xl(e,e.currentTarget,$s):null,"menuKeys");var Jo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},GS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function mb(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(mb,"componentState");var hb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Ep(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Jo[u.id]).join(" + "),detail:Ct(l)+(c?" / "+Ct(c):"")+(d?" · "+Ct(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=hb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Jo[r.id]}}s(Ep,"instal\
lActivity");function LS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(LS,"statusLabel");function Zl({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=I(null),{data:u,progress:p,retry:m}=e,h=Object.keys(Jo).find(E=>mb(p,E)==="failed"),g=Ep(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=LS(e,h,x,g);xr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async E=>{i(!0),c("");try{await E(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),w=s((E,N,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{S(N)},"onClick"),children:E},E),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
v=l||e.error||m&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(E=>{E.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Jo).map(([E,N])=>{let C=mb(p,E);return f(
"div",{children:[N,a("span",{"data-state":C,children:C==="running"&&hb[p.run?.components?.[E]?.activity?.stage]||GS[C]})]},E)}),v&&a("p",{role:"alert",children:v}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?w(h&&!A?"Retry "+Jo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&w("Pause",e.cancel,!!p.cancel_requested_at),br(u)&&
w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Zl,"InstallStatus");var gb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var bb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var tc=[H,"install"],fa="installStartPending",xb="start_admitted",FS=6e4,zS=new Set(["idle","running","done","failed","cancelled","interrupted"]),$n="The install status could not be confirmed.",wb="Th\
e game tools are being installed.";function ma(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&zS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(ma,"confirmedInstall");function Hs(e){return ma(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?wb:null:$n}s(
Hs,"installBlock");function _n(e){return e.storage.get(fa,null)}s(_n,"pendingStart");function vb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(vb,"val\
idAdmission");function so(e,t){return vb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(so,"sameAdmission");function Cp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Cp,"installBusy");async function yb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await Zt(Kn,o,3e4);if(ma(i))return i;n=i}catch(o){let{message:i,
notLoaded:l}=Ee(o);n={error:i,unsupported:l}}let r=e.getQueryData(tc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||$n}}s(
yb,"fetchInstall");function ec(e,t){return e&&t?.ok===!0&&so(e.admission,t.expired_admission)}s(ec,"expired");function Kp({ctx:e,enabled:t,polling:n}){let r=ze(),o=I(!1),[i,l]=R(null),c=_n(e),d=ve({queryKey:tc,
queryFn:s(()=>yb(r,_n(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let A=w?.state?w.state.data:w;return _n(e)||A?.ok===!1||Cp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&ma(d.data),p=Cp(
d.data),m=c&&!ec(c,d.data),h=i===!0||!!m&&so(i,c.admission),g=d.isError?Ee(d.error).message:d.data?.error,x=m&&(c.error||$n)||!u&&(g||d.data&&$n)||null,y=!m&&!p&&u;return _(()=>{ec(c,d.data)&&so(c.admission,
_n(e)?.admission)&&e.storage.set(fa,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||_n(e)||Pt())return null;o.current=!0,l(!0);let w=null;try{let{data:A}=await Zt(
Kn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!vb(A.admission))return{ok:!1,error:A?.error||$n};if(_n(e)||Pt())return null;if(e.storage.set(fa,{admission:A.admission}),!so(A.admission,_n(e)?.admission))
return{ok:!1,error:$n};w=A.admission}catch(A){return{ok:!1,error:Ee(A).message||$n}}finally{o.current=!1,l(w)}try{let A;try{A=(await Zt(Kn,{action:xb,admission:w},FS)).data}catch(E){A={error:Ee(E).message}}
let k=so(w,A?.admission)&&ma(A,!0),v=A?.ok===!1&&(so(w,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAVAILABLE"||A.error===`Unknown action '${xb}'.`);if(!so(w,_n(e)?.admission))return null;
if(k){if(await r.cancelQueries({queryKey:tc}),!so(w,_n(e)?.admission))return null;r.setQueryData(tc,A)}if(k||v)e.storage.set(fa,null);else{let E=A?.error||$n;e.storage.set(fa,{admission:w,error:E}),A=
{...A,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),A}finally{l(A=>A===w?null:A)}},"start"),starting:h,unavailable:x,confirmIdle:s(async()=>{let w=_n(e),A=await yb(r,w),k=_n(e);return o.current||
Cp(A)?wb:w&&!ec(w,A)||k&&!ec(k,A)?k?.error||w?.error||$n:ma(A)?null:A.error},"confirmIdle"),updateBlock:x||(u?null:$n)}}s(Kp,"useInstall");async function US(e){let{status:t}=e.data,n=lt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(ro);let o={profile:n,route:r,owner:e.owner},i=await ia({install:null,studio:o,busy:s(()=>Ht(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await at({...e,route:r},Kn,{action:"status"});return Hs(l)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
Wn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(ro)}s(US,"activate");function kb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{
r(!0);try{await US(e),nt(e)&&t()}catch(c){nt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(No),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(kb,"LegacyGateway");function ha(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=ze(),p=I(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??sn(),x=s(()=>u.invalidateQueries(
{queryKey:[H,"models",g]}),"invalidate"),y=s(()=>F.navigate(jr("accounts",void 0,g)),"manage"),b=s(async S=>{let w={again:!1};p.current=w;let A=s(()=>p.current===w,"current");l(!0),d("");try{if(n&&!await n(
A)){w.again=!1;return}if(!h&&!S)return;let k=await fb(m,S);if(!A()||!nt(e))return;w.again||o(k),S&&x()}catch(k){A()&&!w.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,w.again&&nt(e)?b(!1):
l(!1))}},"load");return Fi(!t&&h,()=>{p.current?p.current.again=!0:b(!1)}),de(()=>(o(null),e&&b(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(ha,"useProviderCatalog");function Ab({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),m=Sl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],x=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],S=!y||lr(b)?[]:cr(b),w=u?.effort??"",A=y&&(!w||S.some(([E])=>E===w)),k=s(
()=>{if(!A)return;let E={provider:g.slug,model:y,...w?{effort:w}:{}};p(E),n(E)},"submit"),v=s(E=>{let N=e.find(C=>C.slug===E);p({provider:E,model:N.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(He,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:E=>v(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:E=>p(
{provider:g.slug,model:E.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:Cs(E)},E))]})]}),!!y&&(!!S.length||!A)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([E,N])=>a("button",{"ari\
a-pressed":E===w,onClick:()=>p({provider:g.slug,model:y,effort:E}),children:N},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(Ab,"ProviderDefaults");function nc({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),m=!n,h=s(async v=>n&&await Ws(t)?(v()&&d(!0),!1):v(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:S,refresh:w}=ha(t,{paused:c,beforeLoad:h}),A=I(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async v=>{if(!nt(t))return;let E=++A.current,N=s(()=>E===A.current,"current");l(!0),p("");
try{if(r?.(v),v&&(Cl(e,v),m&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!nt(t))return;o()}catch(C){N()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:ro}):f("section",{className:"cs-fr-providers",onKeyDown:v=>{v.key!=="Escape"&&v.key!=="Tab"&&v.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(Ab,{saved:El(e),saving:i,options:zo(g),catalog:g,busy:x,
save:k,settings:m,refresh:()=>{p(""),w()},manage:b})]})}s(nc,"ProviderPicker");var ga=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var jS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Sb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function qS({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...jS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Ct(e.bytes,
{approx:!0})} download · ${Ct(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(qS,"Welcome");function Np({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=Ep(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ga}),a(st,{quiet:!0,children:Sb.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:ga}),a(Vr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${bb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:gb,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(qS,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(kb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(nc,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Sb[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),br(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(x=>Jo[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Np,
"FirstRunScreen");var rc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function oc({status:e,removeTools:t}){let n=ze(),[r,o]=R("idle"),i=aa(),l=s(async()=>{if(Pt()){
F.notify({kind:"error",message:fn}),o("idle");return}o("working");try{let c=t?await t():(await Zt(Pi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Ct(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ee(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),gl(),n.resetQueries({queryKey:Io})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(oc,"useRemoveTools");function Eb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=oc(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:rc}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Eb,"RemoveTools");function Cb(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return at(e,Fn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Cb,"sender");function io({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=oe(F.state.connectionId),d=oe(F.state.profile),u=I(null),p=I(0),m=_e(async()=>{let w=++p.current;try{let A=await ca(ue()),k,v;e&&A.data.completed&&A.data.studio_route&&
(k=await at(A,Et,{sync:!1}),v=await at(A,Ri)),w===p.current&&(u.current=A,n({first:A.data,data:k,report:v}),o(""))}catch(A){w===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=_e((...w)=>Cb(u.current)(...w),[]),g=s(async w=>{l(!0);try{await w(),await m()}catch(A){o(A.message)}finally{l(!1)}},"act"),x=_e(()=>Ws(u.current),[]),y=_e(()=>at(u.current,
Pi,{},12e4),[]),b=_e((w,A,k)=>at(u.current,w,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:b,act:g,removeTools:y,hold:s(()=>{let w=u.current;return{request:Cb(
w),removeTools:s(()=>at(w,Pi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(io,"useStudioSetup");var Kb=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var sc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Kb}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Rp({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:x}=io({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=oo(e,{softwareOnly:!0,binding:d,refresh:m}),S=i?.data?.deps?.device_cli,w=da(S),A={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(v=>v.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:sc+ga}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(v=>`${v.label??v.id} ${v.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),br(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(nc,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ua,{binding:y}),
a(Eb,{status:A,removeTools:x}),f("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a(Ji,{tone:"warn",children:S.detail}):a(j,{disabled:c||!w.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:w.missing?"Install device software":`Device software · ${w.value}`}),a(zt,{ctx:e,href:vn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Rp,"Setu\
pSettings");var WS=new Set(["failed","cancelled","interrupted"]),Nb="Restart Hermes to finish.",Ys=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),$S={state:"checking"},yr=null;function Xo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Xo,"canDraft");function ic(e,t){let n=!!(Xo(
e)&&e.studio_route&&e.build_ready&&!Ys(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(ic,"buildAccess");function ac(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(ac,"sameOperation");function HS(e,t,n){if(Ys(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(HS,"nextDelay");function Bp(e){let t=oe(F.state.gateway),n=oe(dt),r=oe(xn),o=oe(hl),i=I(null),[l,c]=R(null),d=I(null),[u,p]=R(null),[m,h]=R(0),g=_e(()=>h(P=>P+1),[]),x=_e(async(P,B={},T)=>{let z=i.
current;if(!z||z.owner!==r)throw new Error("Reconnect to the current studio.");let{session:G,operation:D,snapshot:q}=z.data;return at(z,Fn,{session:G,operation:D,snapshot:q,...B,action:P},T)},[r]),y=_e(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Ws(i.current)},[r]),b=I(null),S=I(null),w=I(null),A=I({}),k=I(null),v=I(null);_(()=>{let P=s(()=>{k.current=
v.current},"online"),B=s(()=>{k.current=null},"offline");return window.addEventListener("online",P),window.addEventListener("offline",B),()=>{window.removeEventListener("online",P),window.removeEventListener(
"offline",B)}},[]),_(()=>{let P=!0,B,T,z=!1,G=!1,D="",q=s(ee=>{if(P){if(ee.state==="ready"){let ne=JSON.stringify([r,n,ee.arrived??!1,ee.data]);if(ne===D)return;D=ne}else D="";p({owner:r,revision:n,tools:o,
...ee})}},"publish"),$=s(ee=>{P&&(clearTimeout(B),G=ee===3e4||ee===To,B=setTimeout(re,ee))},"later"),W=s(()=>{if(P){if(document.visibilityState==="hidden"){G&&(clearTimeout(B),z=!0);return}z&&(z=!1,$(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",W);function ae(ee){yr={owner:r,revision:n,route:i.current.route,data:ee,workspace:d.current};let ne=!!(ee.session&&
b.current===ee.session);q({data:ee,state:"ready",returning:ne?null:_h(i.current),arrived:ne}),typeof document<"u"&&document.visibilityState==="hidden"?z=!0:$(_o(i.current)?To:3e4)}s(ae,"ready");async function Y(ee,ne){
let pe=await x(ne?"verify_build":"verify");if(P){if(pe?.studio_route&&nt(ee)&&ac(ee.data,pe)&&ee.data.snapshot===pe.snapshot&&!Ys(pe)){if(!ne&&pe.completed&&pe.state==="ready"){i.current={...ee,data:pe},
ae(pe);return}if(ne?.state==="running"&&pe.build_ready&&pe.state==="installing"){i.current={...ee,data:pe},q({data:pe,state:pe.state,progress:ne,...ic(pe)}),$(500);return}}$(0)}}s(Y,"verify");let V=!u&&
!v.current?yr:null;async function re(){G=!1;let ee=V;V=null;let ne=!1,ge=!1;try{let pe=T?{...T,data:await at(T,Fn)}:await ca(r,ee);if(!P)return;i.current=pe,d.current=Wg(pe),$g({storage:e.storage,workspace:d.
current});let L=pe.data;if(v.current={installation:L.installation,session:L.session,operation:L.operation},ac(k.current,L)||(k.current=null),T){let ce=T.data;if(pe.data.installation===ce.installation&&
pe.data.state===ce.state&&pe.data.snapshot===ce.snapshot&&pe.data.studio_route===ce.studio_route&&pe.data.session===ce.session&&pe.data.operation===ce.operation){q({state:"error",data:L,...ic(L),error:T.
problem||"Studio verification could not be confirmed."}),$(4e3);return}T=null}let Z=L.state;if((Z!=="ready"||!L.studio_route)&&(yr=null),Z==="ready"&&L.studio_route){ae(L);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(Z)){q({data:L,state:Z,shown:pe}),$(4e3);return}if(!L.completed&&L.session&&L.provider_decision!=="legacy"&&(b.current=L.session),Z==="recover"||Z==="installing"&&
L.profile_state==="missing"){q({data:L,state:"profile"}),await x("profile"),$(0);return}if(Z==="verify"||Z==="connect"){if(pe.stale){q({data:L,state:"error",error:Nb}),$(1800);return}q({data:L,state:"\
connect"}),L.studio_route?(ne=!0,await Y(pe)):$(1800);return}if(!["installing","repair"].includes(Z))throw new Error("Reconnect to the updated HermRetro plugin.");Z==="installing"&&L.profile_state==="\
owned"&&!L.completed&&!L.build_ready&&(L.provider_decision==="pending"||Xo(L))&&p(ce=>ce?.owner===r&&ce.revision===n&&ce.state===Z&&ac(ce.data,L)&&ce.data.snapshot===L.snapshot&&ce.data.studio_route===
L.studio_route&&ce.data.provider_decision===L.provider_decision&&ce.data.image_decision===L.image_decision&&!ce.buildReady?ce:{owner:r,revision:n,state:Z,data:L});let se=(await at(pe,Kn,{action:"statu\
s",progress_only:!0})).install;if(!P)return;if(!se||typeof se.state!="string")throw new Error("The installer could not be reached.");let Re=se.state==="running"||se.elsewhere||se.worker_left,Se=se.state===
"interrupted"&&se.resumable,Ze=se.state==="failed"&&se.code==="NETWORK"&&se.retry_network&&ac(k.current,L)&&window.navigator.onLine!==!1,te=L.admitted&&se.run_id===L.operation&&(Se||Ze),he=Z==="repair"&&
!["cancelled","interrupted"].includes(se.state);if(!Re&&(he||te)&&!se.cancel_requested_at&&!L.repair_paused&&S.current!==L.operation){k.current=null,S.current=L.operation;let ce=await x("retry_install",
{automatic:!0});S.current=ce.operation??L.operation,$(0);return}if(!Re&&Z==="installing"&&(!L.admitted||se.run_id!==L.operation)&&(se=(await x("install")).install,!P))return;let le=!Re&&(WS.has(se.state)||
Z==="repair");if(pe.stale&&se.state==="done"&&!Re&&!le&&!Ys(L)){q({data:L,state:"error",error:Nb}),$(1500);return}if(q({data:L,state:"installing",progress:se,retry:le,...ic(L)}),Xo(L)&&L.image_decision===
"pending"){ge=!0,await x("skip_image"),$(0);return}if(Xo(L)&&L.studio_route&&L.build_ready===!1&&!Ys(L)&&se.state!=="done"&&se.run_id===L.operation&&!se.worker_left&&w.current!==L.operation&&["gbdk","\
cli"].every(ce=>se.run?.components?.[ce]?.state==="done")){await Y(pe,se),P&&(w.current=L.operation);return}if(le){$(4e3);return}se.state==="done"&&L.studio_route&&!Ys(L)&&!Re?(ne=!0,await Y(pe)):$(HS(
L,se,A.current))}catch(pe){if(pe.code==="SETUP_CHANGED"||pe.code==="INSTALL_IN_PROGRESS")$(1500);else if(P){yr=null,D="";let L=i.current,Z=L?.owner===r&&L.revision===n?L.data:null,se=ic(Z,pe.code),Re=!ne&&
!ge&&Z?.state==="installing"&&Z.profile_state==="owned"&&Z.provider_decision==="pending";q({state:Re?"installing":"error",error:pe.message,data:Z,...se}),ne&&(!pe.answered||se.buildReady)&&(T={...L,problem:pe.
message}),(!ne||T)&&$(4e3)}}}return s(re,"tick"),t==="open"?re():(i.current=null,p(null)),()=>{P=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",W)}},[t,r,n,o,m,
x]);let E=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&yr?.owner===r&&yr.revision===n,C=E?u:N?{data:yr.data,state:"ready"}:$S,K=!E&&u?.state==="ready",M=E?i.current:null,U=N?_o({data:yr.
data}):K&&!!u.returning;return{...C,workspace:N?yr.workspace:d.current,awaiting:U,reconciling:K,state:t==="open"||C.state==="ready"?C.state:"offline",request:x,reload:g,restartNeeded:y,binding:M,selectModel:s(
P=>c({owner:r,session:C.data.session,pick:P}),"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:M?(P,B,T)=>at(M,P,B,T):null,adopt:s(()=>at(C.shown,Fn,{action:"adopt",
session:C.data.session,snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let P=i.current;if(!P||C.progress?.run_id!==P.data.operation)throw new Error("This install chan\
ged.");await at(P,Kn,{action:"cancel",run_id:P.data.operation}),g()},"cancel")}}s(Bp,"useFirstRun");async function YS(e){if(Pt())throw new Error(fn);let{data:t}=await Zt(ul,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(YS,"createStudioProf\
ile");var Mp=null;function Pp(e){return Mp??=YS(e).finally(()=>{Mp=null}),Mp}s(Pp,"createStudioProfileOnce");function VS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(VS,"nodeState");var Rb={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function QS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(QS,"toolchainState");function Tp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?VS(r.node).ok?QS(r,n):"blocked":"waiting"};return Object.keys(
Rb).map(i=>({id:i,title:Rb[i],state:o[i],complete:o[i]==="done"}))}s(Tp,"computeSteps");var Bb={profile:"Studio profile",toolchain:"Game toolchain"};function _p({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${Bb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(jm),"onClick"),children:"Repair"})]})}s(_p,"RepairBanner");function Ip({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=I(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),m=I(!1),h=I({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=h.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!S&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,l])}s(Ip,"useInstallVerification");var ba=new WeakMap;async function Mb(e){if(!e)return null;let{owner:t}=e;try{if(!await Dp()&&!ba.has(t))return e;let r=Symbol();ba.set(t,r);let o=await e.afterInstall();return o?.latest()&&ba.get(t)===
r&&ba.delete(t),o}catch(n){throw ba.set(t,Symbol()),n}}s(Mb,"prepareBuildChat");async function Dp(){let e=await we(eu,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(ro):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(Dp,"waitForPlugins");async function Hn(e){let t=await we(eu,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Hn,"buildRpc");var ao=s(e=>e.key??e.path,"attachmentKey");function Op(e,t){let n=new Set(e.map(ao));return[...e,...t.filter(r=>!n.has(ao(r)))]}s(Op,"mergeAttachments");var Pb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var xa="chromatic_present_game",Zo="chromatic_rom_build",Tb=new Set([Zo,"chromatic_web_preview"]),lc="chromatic_build_report",lo="delegate_task";var cc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Lp="async_delegation_complete",JS=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var ct=s(e=>typeof e=="string"?e:"","text"),In=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),wr=s((e,t=220)=>{let n=ct(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function ya(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(ya,"helperStatus");var Ib=s(e=>e.status!=="working","settled");function XS(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(XS,"withTail");
function ZS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(ZS,"activityOf");function Db(e={},t,n=Date.now()){let r=t.payload??{},o=ct(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Ib(i))return e;let c=t.type==="subagent.complete",d=c?ya(ct(r.status),!0):
"working",u=t.type==="subagent.tool"&&ct(r.tool_name)?{name:r.tool_name,text:wr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&wr(r.text)?{text:wr(r.
text)}:null,m=In(r.duration_seconds),h={id:o,parentId:ct(r.parent_id)||i?.parentId||null,depth:In(r.depth)??i?.depth??1,goal:ct(r.goal)||i?.goal||"",model:ct(r.model)||i?.model||null,delegationId:ct(r.
delegation_id)||i?.delegationId||null,childSession:ct(r.child_session_id)||i?.childSession||null,taskIndex:In(r.task_index)??i?.taskIndex??0,taskCount:In(r.task_count)??i?.taskCount??1,status:d,activity:ZS(
i?.activity??null,t.type,u,p),tail:u?XS(i?.tail??[],u):i?.tail??[],summary:c&&wr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(Db,"reduceHelpers");function Ob(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=ct(o?.subagent_id),l=r[i];
if(!i||l&&Ib(l))continue;let c=ya(ct(o.status)),d=In(o.started_at),u=ct(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:ct(o.parent_id)||l?.parentId||null,depth:In(o.depth)??l?.depth??1,goal:ct(o.goal)||l?.goal||"",model:ct(o.model)||l?.model||null,delegationId:ct(o.delegation_id)||l?.delegationId||null,childSession:ct(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(Ob,"rosterHelpers");function _b(e,t){return{
index:In(e.task_index)??t,status:ya(ct(e.status)||(e.error?"failed":"completed"),!0),summary:wr(e.summary||e.error,400)||null,duration:In(e.duration_seconds),subagentId:ct(e.subagent_id)||null,model:ct(
e.model)||null}}s(_b,"outcomeOf");var Gp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Gb(e){if(!e||typeof e!="object")return null;let t=Gp(e.results),n=ct(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>wr(d,400)):[],o=Gp(e.refused).map(_b),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>ct(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Gp(e.units).
map(d=>({delegationId:ct(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>In(u)!=null):[]})),results:t.map(_b)}}s(Gb,"delegationOf");var eE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},tE=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,nE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function rE(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(rE,"metadataOf");function oE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(nE)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:ya(l[2],!0),summary:wr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:ya(t,!0),summary:wr(
r,400)||null,duration:o?Number(o):null}]:[]}s(oE,"noticeTasks");function dc(e){return e?.display_kind?e.display_kind===Lp:JS.test(ct(e?.text??e?.content))}s(dc,"isHelperNotice");function uc(e,t=ct(e?.
text)||ct(e?.content)){let n=rE(e),r=ct(e?.display_text)||ct(n.display_text),o=tE.exec(r.trim()),i=oE(t),l=In(n.task_count)??(i.length||1),d=(In(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?eE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:ct(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:wr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(uc,"helperNotice");function pc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(pc,"noticesOf");function fc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(fc,"noticedTask");var sE=new Set(["added","changed","removed"]),iE=new Set(["passed","failed","not run","blocked","needs review"]),aE=100,lE=9,cE=160,mn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Vs=s((e,t,n)=>Array.isArray(e)?e.map(r=>mn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Fp(e,t,n=null){let r=mn(e,cE);return r?{reason:r,notVerified:Vs(t,8,300),notCurrent:mn(n,300)}:null}
s(Fp,"normalizeUnfinished");function zp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(zp,"mergeUnfinished");function Up(e){if(!e||typeof e!="object")return null;let t=mn(e.title,60),n=mn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:mn(o?.id,lE),text:mn(o?.text,100),result:iE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,aE);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:sE.has(o?.kind)?o.kind:"changed",text:mn(o?.text,140),asset:mn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:mn(o?.
check,80),question:mn(o?.question,140),works:mn(o?.works,32),issues:Vs(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:Vs(e.tested,6,100),untested:Vs(e.untested,6,100),
checks:r,difficulty:mn(e.difficulty,240),notes:Vs(e.notes,3,200),suggestions:Vs(e.suggestions,4,60),unfinished:Fp(e.unfinished,e.notVerified)}}s(Up,"normalizeReport");var wa=s(e=>`${e.id} · ${e.text}`,
"checkLine");function Lb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(wa)],failed:t.filter(r=>r.result==="failed").map(
wa),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${wa(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(Lb,"reportLines");var Qs=s((e,t)=>String(e??"")===lc?Up(t):null,"rep\
ortOf");function Yn(e){if(e&&typeof e=="object")return e._multimodal?Yn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Yn,"toolResultObject");function zb(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(zb,"toolBuildRef");function Ub(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Ub,"jsonValue");function Fb(e){let t=Ub(e);return t&&typeof t=="object"?t:null}s(Fb,"callArgs");function Dn(e,t,n){let r=Fb(n);if(t==="to\
ol_call"){let o=Ub(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Fb(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Dn,"unwrapCalls");function mc(e){let t=Yn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(mc,"toolFailed");function dE(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(dE,
"engineError");var uE=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
pE=16;function es(e){if(!e||typeof e!="object")return null;let t={};for(let n of uE){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,pE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(es,"stepArgs");function hc(e,t,n=!0){let r=Yn(t),o=n&&e===Zo?zb(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===lc&&i.ok===!0?
Up(i.report):null,p=String(e??"")===xa&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===lo?Gb(i):null;return{error:(c(i.error)??dE(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Fp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(hc,"step\
Info");function vr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(vr,"withInfo");var gc=ye(null),jp=s(()=>gc.get(),"buildShowing"),co=ye({});function Xs(e,t){let n=co.get();co.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Xs,"injectBuildDraft");var je=ye({}),bc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),uo=ye(new Set),hn=new Map,va=s(e=>hn.has(e),"isBuildSession"),Js=new Map,jb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...cc],Zs=ye(null),qp=s((e,{key:t,id:n,origin:r})=>Zs.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),xc=s(()=>Zs.set(null),
"closeHelperPanel"),qb=s(()=>typeof nr=="function"?nr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Wp(){let e=pt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??sn(),lt(e)??"default"]),n=Js.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{Js.get(t)===r&&Js.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ee(o).message)});Js.set(t,r),await r}s(Wp,"retainChatRoute");function yc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(yc,"detachedChat");function Wb(){for(let n of Js.values())n.then(r=>r?.()).catch(
()=>{});Js.clear(),hn.clear();let e=je.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=yc(o);je.set(n)}}s(Wb,"releaseBuildChats");async function ft(e,t={},n){
let r=pt();if(!r)throw new Un;return gt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function $b(e=[]){let t=new Set(e);for(let[n,r]of hn)t.has(r)&&hn.delete(n);for(let n of t)je.get()[n]&&
qe(n,r=>({...yc(r),busy:!1,missing:!0,deleted:!0}))}s($b,"forgetDeletedChats");function qe(e,t){let n=je.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&je.set({...n,[e]:o})}s(qe,"\
patchChat");function Hb(e,t){return xu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Al.has(e?.provider)?{fast:e.fast}:
{}}}s(Hb,"newChatChoice");var Yb=new Map;async function wc(e,t){let n=je.get()[e];return n?.runtime?(qe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:kr(e)):{ok:!1}}s(wc,"pic\
kBuildModel");async function kr(e,{confirmed:t=!1}={}){let n=je.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};qe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return qe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};qe(e,c=>vr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),qe(e,l=>vr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),qe(e,l=>vr(l,{fast:o}))),qe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=je.get()[e];return i?.
heldPick&&!i.busy&&kr(e),{ok:!0}}catch(o){let{message:i}=Ee(o);return Yb.set(e,Date.now()),qe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(kr,"applyBuildPick");async function Vb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=je.get()[e];if((Yb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await kr(e)}return{ok:!0}}s(Vb,"settleBuildPick");function Qb(e){qe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Qb,"cancelBuildPick");var fE=200;function mE(e){let t=pc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===lo&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!fc(t,
o,i)))}))}s(mE,"helpersMayRun");async function Jb(e){let t=je.get()[e];if(!(!t?.runtime||!mE(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&qe(e,
r=>({...r,helpers:Ob(r.helpers,n.subagents)}))}catch{}}s(Jb,"refreshHelpers");async function vc(e,t){let n=je.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ee(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(vc,"stopHelpers");async function Xb(e,t,n=null){let r=je.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:fE,...n?{cursor:n}:{}}):
null}s(Xb,"readHelperTranscript");var hE=new Set(["signature","projection","data","type"]);function $p(e,t){if(Array.isArray(e))e.forEach(n=>$p(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))hE.has(n)||$p(r,t)}}s($p,"nestedReasoning");function gE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),$p(o,r);return n.join(`

`)}s(gE,"detailsText");function Zb(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Zb,"displayRows");function ex(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??gE(n?.reasoning_details)}s(ex,"storedThough\
t");function Hp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Hp,"settledThoughts");function tx({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(tx,"thoughtBeforeWords");function bE(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(bE,"messageText");function xE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(xE,"matchingStep");function Ar(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Zb(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((b,S,w,A,k)=>{let v={id:`history-${p++}`,gatewayId:b.
id,name:b.name,args:es(b.args),report:Qs(b.name,b.args),state:b.name===Zo?"unknown":"done",startedAt:S},E=i[i.length-1];return r&&Object.assign(v,{sent:b.args,call:`${A}:${w}`,member:k}),E?.kind==="to\
ols"?E.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let b of Array.isArray(e)?e:[]){if(!b||b.display_kind==="hidden")continue;let S=bE(b),w=Number.isFinite(b.timestamp)&&b.timestamp>
0?b.timestamp:null,A=w===null?null:w*1e3;if(b.role==="user"){if(!S.trim())continue;if(dc({...b,text:S})){let v=uc(b,S);x(),i.push({kind:"user",text:v.title,at:A,notice:v});continue}let k=b.display_kind===
"steer";k||x(),i.push({kind:"user",text:S,at:A,followup:k})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:A,took:A&&h?(A-h)/1e3:null});let k=ex(b,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:A}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:A});for(let v of Array.isArray(b.tool_calls)?b.tool_calls:[]){let E=v?.id??null,N=v?.function?.name??v?.name,C=g?.get(
E)??0,K=Dn(E,N,v?.function?.arguments??v?.args).map((M,U)=>y(M,A,E,C,U));g?.set(E,C+1),E&&c.set(E,{name:N,steps:K,finished:new Set})}}else if(b.role==="tool"){d=!0;let k=b.tool_call_id??null,v=b.name??
b.tool_name,E=c.get(k),N=Dn(k,v,b.args),C=S||b.content,K=Yn(C),M=mc({result:K})?Symbol():null,U=N.length===1&&(!E||E.steps.length===1),P=E?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(
N[0].name),B;P&&(U||M)?B=E.steps.filter(T=>!E.finished.has(T)):B=N.map((T,z)=>{let G=xE(E,T,z,N.length)??y(T,A,k,(g?.get(k)??0)-1);return G.args=G.args??es(T.args),r&&(G.sent=G.sent??T.args),G});for(let T of B)
T.finishedAt=A,A&&T.startedAt&&(T.duration=Math.max(0,(A-T.startedAt)/1e3)),U&&typeof k=="string"&&w!==null&&(T.resultCall={id:k,timestamp:w}),C&&(r&&(T.returned=C),T.info=hc(T.name,C,U)??T.info,M?(T.
state="failed",T.failureId=M):T.state==="unknown"&&(T.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(T.state="done")),E?.steps.includes(T)&&E.finished.add(T);E&&(P||E.finished.size===
E.steps.length)&&c.delete(k)}A&&(u=A),o&&(h=A)}if(t)for(let[b,{steps:S,finished:w}]of c)for(let A of S.filter(k=>!w.has(k)))Object.assign(A,{state:"running",callId:b,turn:null});else x();return i}s(Ar,
"historyItems");async function kc(e,t){let n=await we(ph,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(kc,"requestBuildSnapshots");function Ac(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(Ac,"snapshotFor");var yE=400;async function nx(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(nx,"thoughtsShown");async function wE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Zo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await kc(t,e).catch(()=>!1);return new Set(
r.filter(i=>Ac(i,o)))}s(wE,"confirmedBuilds");function rx(e,t,n,r){return[r.some(o=>o.held)?nx(n).then(o=>({shown:o,confirmed:new Set})):null,wE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(rx,"historyAnswers");function ox(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=je.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,yE);Promise.all(t).then(r)})}s(ox,"answersSo\
on");function sx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Hp(r,t)}s(
sx,"answered");async function ix(e,t){if(!je.get()[e]?.items.some(r=>r.held))return;let n=await nx(t);n!==null&&qe(e,r=>({...r,items:Hp(r.items,n)}))}s(ix,"settleThoughts");var ei=s(e=>e.items[e.items.length-1],"lastItem");function Sc(e){let t=ei(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(Sc,"closeThought");function bt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:Sc(e)}s(bt,"sealText");function vE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...Sc(
e),reply:{text:t,at:n}}}s(vE,"holdWords");function kE(e,t,n){let r=ei(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=bt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(kE,"appendThought");function Yp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(Yp,"updateTool");function ts(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(ts,"touched");function AE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===lo&&r.state==="running"))return!0}return!1}s(AE,"waitsOnHelpers");function ka(e,t){
return e.activity===t?e:{...e,activity:t}}s(ka,"withActivity");function ti(e,t,n=Date.now()){let r=bt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(ti,"endTurn");function Ec(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(Ec,"lostTurns");function ax(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>dc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(ax,"queuedTurns");var Vp=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function lx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ei(e)?.kind==="end"&&!e.reply))return e;if(cc.includes(t.type)){let i=Db(e.helpers,t,o);return i===e.helpers?e:AE(e)?ts({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||ei(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Lp){let d=uc(n);e={...bt(e),items:[...bt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...bt(e),items:[...bt(e).items,d],queued:c}}return{...bt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return bt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?ts(ka({...vE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?ts(ka(i?kE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?ts({...e,items:tx(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?ts(ka(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?ka(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?bt(e):{...bt(e),items:[...bt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?ts(ka(bt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&Yp(e,n.tool_id,u=>u)!==
e)return e;let i=bt(e),l=Dn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:es(u.args),report:Qs(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=ei(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return ts(Yp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Dn(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=mc(n)?Symbol():null,c=s(p=>({...p,args:p.args??es(n.args),report:p.report??Qs(p.name,i[0]?.args),state:l?"failed":"done",failureId:l,summary:n.summary??
null,finishedAt:o,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(o-p.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:hc(p.name,n.result,(p.gatewayId??p.
id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),d=Yp(e,n.tool_id,c);return{...d!==e?d:{...bt(e),items:[...bt(e).items,{kind:"tools",tools:i.map(p=>c({id:p.id,name:p.name,args:es(p.args),
report:Qs(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&ei(e)?.kind==="end"&&!e.reply)return e;let i=bt(e),l=typeof n.text=="string"?n.text:
"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&
(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),ti(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??
null;return i&&e.items.some(l=>l.requestId===i)?e:{...bt(e),waiting:!0,lastEventAt:o,items:[...bt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval\
.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&
!c.answered)}}case"session.info":{let i=vr(e,n);if(!Array.isArray(n.pending))return i;let l=Ec(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&
u.busy&&n.running===!1?{...bt(u),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:u}case"error":{let i={...bt(e),items:[...bt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};
return e.busy?ti(i,"error",o):{...i,busy:!1,waiting:!1}}default:return e}}s(lx,"reduceChat");var Sr=null;function cx(){Sr??=new Map}s(cx,"startPromptChecks");function dx(){for(let e of Sr.values())clearTimeout(e);Sr=null}s(dx,"stopPromptChecks");function SE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(SE,"toolRunning");function EE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?bt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(EE,"mergeOpenRequests");async function CE(e,t){
if(Sr!==t)return;t.delete(e);let n=je.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(Sr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));qe(e,i=>{let l=EE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
ti(l,"complete"):l}),Sr===t&&!je.get()[e]?.busy&&je.get()[e]?.heldPick&&kr(e)}catch{if(Sr!==t)return;qe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Sr===t&&je.get()[e]?.busy&&ni(e,SE(je.get()[e])?
2500:4e3)}}s(CE,"checkOpenRequests");function ni(e,t=1200){let n=Sr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{CE(e,n)},t))}s(ni,"schedulePromptCheck");var Aa={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function Cc(e,t){let n=je.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=ue(),o=yn(),i=s(()=>ue()===r&&yn()===o,"sameRoute"),l=!1,c=Symbol(),d=s(()=>je.get()[e]?.openId===c,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),qe(e,p=>({...p,game:t,openId:c,opening:!0,failure:null}));try{if(await Wp(),!u()||(await Dp(),
!u()))return;l=!0;let p=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let m=p?.session_id;m&&hn.set(m,e);let h=typeof p?.running=="boolean"?p.running:!!je.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,x=Date.now(),y=Ar(p?.messages,h,p?.display_messages),b=!h&&!n?.items?.length;if(qe(e,w=>({...vr(w,p?.info),runtime:m,opening:b,unsettled:b,items:w.failedTurn?
[...y,...w.failedTurn]:y,reply:null,queued:ax(g,x),lost:Ec(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?w.activity??"thinking":null,turnStartedAt:h?w.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;m&&h&&ni(e),Jb(e);let S=rx(e,t,m,y);for(let w of S)w.then(A=>{d()&&qe(e,k=>({...k,items:sx(k.items,A)}))});if(b){if(await ox(e,S),!d())return;qe(e,w=>({...w,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:m}=Ee(p),h=l&&i()&&(p?.code===4007||/^session not found$/i.test(m.trim()));qe(e,g=>({...g,opening:!1,unsettled:!1,failure:m,missing:h}))}}s(Cc,"ope\
nBuildChat");async function Sa(e){if(!je.get()[e]?.opening){for(let[t,n]of hn)n===e&&hn.delete(t);qe(e,yc),await Cc(e)}}s(Sa,"reopenBuildChat");async function Qp(e,t,n){await Wp();let r=await Mb(n);if(Pt())
throw new Error(fn);let o=Hb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("Hermes did n\
ot return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==o.
provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return hn.set(c,l),qe(l,u=>({...vr(u,d),runtime:c,title:e,items:[]})),
l}s(Qp,"createBuildChat");async function ns(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Pt())return F.notify({kind:"warning",message:fn}),!1;if(!je.get()[e]?.
runtime&&(await Cc(e),Pt()))return F.notify({kind:"warning",message:fn}),!1;let d=je.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await Vb(e):{ok:!0},p=je.get()[e];if(i&&(p?.assetChange!==i||!bc(p)))return!1;
let m=Date.now(),h=!!p?.runtime,g=!!p?.lost?.length,x=!!p?.busy||g,y=qb(),b={kind:"user",text:n,at:m,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};qe(e,w=>({...w,busy:h&&!g,activity:h&&!g?"thinking":w.activity,turnStartedAt:h&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:m:w.turnStartedAt,lastEventAt:m,
failedTurn:null,items:[...Sc(w).items,b]})),c?.();function S(w){let A={kind:"error",text:w};l||(A.resend={text:t,shown:n,attachments:r}),qe(e,k=>{let v=ti({...k,items:[...k.items,A]},"error");return{...v,
failedTurn:[{...b,followup:!1},A,v.items.at(-1)]}})}if(s(S,"failed"),!p?.runtime)return S("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return S("The model change \
did not go through, so the message was not sent."),!o;ni(e);try{let w=r.length?`${r.map(Pb).join(`
`)}
${t}`:t,A=await ft("prompt.submit",{session_id:p.runtime,submission_id:y,text:w});x&&(A?.status==="queued"||A?.status==="streaming")&&qe(e,k=>{let v=k.items.findIndex(M=>M.submission===y);if(v===-1)return k;
let E={...k.items[v],followup:!1},N=k.items.filter(M=>M.submission!==y);if(A.status==="queued")return{...k,items:N,queued:[...k.queued??[],E]};let C=N.findIndex((M,U)=>U>=v&&M.kind==="end"),K=C===-1?v:
C+1;return{...k,items:[...N.slice(0,K),E,...N.slice(K)]}})}catch(w){let{message:A}=Ee(w);return S(A),/not.?found|4007|unknown session/i.test(A)&&Sa(e),!o}return!0}s(ns,"sendBuildChat");async function Jp(e){
let t=je.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Jp,"stopBuildChat");async function ux(e){let t=je.get()[e];if(!(!t?.runtime||t.resuming)){if(Pt()){F.
notify({kind:"warning",message:fn});return}qe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of Ec(o)){if(Pt()){qe(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:fn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");qe(e,l=>({...l,lost:[],resuming:!1})),i||await ns(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){qe(e,r=>({...r,resuming:!1,lostFailure:Ee(n).message}))}}}s(ux,"resumeBuildChat");async function Xp(e,t,n){let r=je.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ee(l).notLoaded)throw l;if((await ft(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Aa[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));qe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${Ee(l).message}`})}}s(Xp,"answerBuildPrompt");function Vn(e){let t=pt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${Ee(n).message}`}))}s(Vn,"openInFullChat");var Zp=s(e=>bc(e)&&!e.assetChange,"canSendAssetChange");async function px(e,t,n,r){if(!Zp(je.get()[e]))return!1;let o={path:r[0].path,text:n};qe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=je.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&jl(o.path),qe(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=je.
listen(d);try{return c=await ns(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(px,"sendAssetChange");async function fx(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await we(uh,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ee(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ee(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(fx,"restoreProjectBuild");function mx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(_s,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(mx,"BuildPill");var KE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function hx({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),x=I(null);xr(l,
x,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){m(null);return}let k=!0;return u(null),kc(n.id,r).then(v=>k&&u(v)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(k=>({build:k,snapshot:Ac(k,d),key:k.key})),S=b.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(b.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let v=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,N=k.reason==="before-restore"||Number.isFinite(k.backup?.at),C=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,K=new Date(C);(N||E&&!w.has(v))&&Number.isFinite(C)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${v}`,snapshot:{id:v},at:C,savedAt:KE.format(K),backup:N})}return b.push(...A.sort((k,v)=>v.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:x,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:k,snapshot:v,key:E,savedAt:N,backup:C})=>{let K=k===
y,M=k===S,U=!k||k.state!=="failed"&&!(M&&K&&n.state!=="changed"),P=v?.id===p?.snapshot.id&&v?.buildRef===p?.snapshot.buildRef,B=k?.title??(C?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${B.toLowerCase()} from ${N}`,z=k?[k.endAt?Ts(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":M?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${N} · ${v.id}`:N;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(O,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:z})]}),p?.key===E?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!P||!U,onClick:s(async()=>{g(!0);try{await i(v,T,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,U?a(Dt,{label:t?`Wait until ${Ke} finishes`:v?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:s(()=>m({key:E,snapshot:v}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(hx,"BuildsMenu");function Kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Kt,"watchSize");function gx({game:e}){let[t,n]=fr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(gx,"SwitcherThumb");function bx(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ke} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Is[i.state]??Is.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(bx,"switcherEntries");var ef=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ke} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),NE=s(e=>(Is[e.state]??Is.unbuilt)[1],"libraryWhen");function xx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[x,y]=R(""),[b,S]=R(null),w=I(null),A=I(null),k=e.filter(W=>W.key!==n),v=k.filter(W=>W.state?.waiting).length,E=k.filter(W=>W.state?.busy&&!W.
state?.waiting).length,N=k.some(W=>W.state?.unread),C=x.trim().toLowerCase(),K=C?t.filter(W=>W.title.toLowerCase().includes(C)):t,M=s(()=>{m(!1),g("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let W=s(
()=>[...w.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=s(V=>{w.current&&!w.current.contains(V.target)?M():b&&!V.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),b?S(null):h==="library"?(g("menu"),y("")):(M(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let re=W(),ee=re.indexOf(document.activeElement);V.preventDefault(),re[(ee+(V.key==="ArrowDown"?1:-1)+re.length)%re.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",Y)}},[p,h,!!b]),_(()=>{if(p)if(b)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let W=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(W.find(ae=>ae.
getAttribute("aria-current")==="true")??W[0])?.focus?.()}},[p,h,b?.key]);let U=s(W=>{M(),o(W)},"pick"),P=s((W,ae,Y)=>{if(!W.stored)return;let V=A.current?.getBoundingClientRect?.();S({key:W.key,x:V?ae-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),B=b?e.find(W=>W.key===b.key):null,T=B?f("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[
f("button",{onClick:s(()=>{M(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!B.
state?.busy,onClick:s(()=>{M(),B.pending?c(B.pending):l(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${Ke} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,G=e.filter(W=>W.game).map(W=>W.title),D=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>U("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((W,ae)=>f("button",{"aria-current":n===W.key?"true":void 0,className:`cs-b-game${W.
state?.waiting?" wait":""}`,onClick:s(()=>U(W.key),"onClick"),onContextMenu:s(Y=>{W.stored&&(Y.preventDefault(),P(W,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(W.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();P(W,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(gx,{game:W.game}),
f("span",{className:"nm",children:[a("b",{children:W.title}),a("small",{children:W.sub})]}),ef(W.state),ae<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},W.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],$=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(W=>y(W.target.value),"onChange"),onKeyDown:s(W=>{W.key==="Enter"&&K[0]&&(W.preventDefault(),U(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(W=>f("button",{className:"cs-b-game",onClick:s(()=>U(W.id),"onClick"),role:"menuitem",type:"button",children:[a(gx,{game:W}),f("span",{className:"nm",children:[a("b",{children:W.
title}),a("small",{children:NE(W)})]}),a("span",{className:"go",children:"Start editing"})]},W.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),D?a("p",{className:"cs-b-sw-foot",children:D},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?M():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter(W=>W.state?.waiting).map(W=>W.title).join(", "),type:"button",children:`${v} needs you`}):E?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?$:q,T]}):null]})}s(xx,"BuildSwitcher");var tf=126,yx=560;function RE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(RE,"shelfOrder");function BE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(BE,"labelNote");function ME(e,t,n){let r=Math.max(1,Math.floor((e+26)/tf));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(ME,"shelfFit");function wx({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,l]=R({width:5*tf,height:yx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*tf),height:p.clientHeight}),
"measure");return m(),Kt(m,p)},[]);let c=RE(e);if(!c.length||i.height<yx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,ME(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(qo,{game:p.game,label:`${p.title}, ${p.sub}`,note:BE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[ef(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(wx,"CartShelf");var nf=Bt(new Set),Sn=s(e=>et(nf).has(e),"useFlag");var Kc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function vx(e,t,n){try{let r=await we(Bo,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:tt(r,"reach Discover")}}}s(vx,"discover");function PE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),de(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(PE,"useGallery");function kx(e,t,n,r,o,i){let l=Sn("discover_hosting"),[c,d]=R(!1),u=t?.github?.login,
p=t?.published?.commit,m=o&&c&&!!u,h=t?.card||e.card,g=m&&t.hasGallery,{gallery:x,loading:y,retry:b}=PE(e.id,u,g?p:null,n.verify),S=x?.listing||(n.commit&&n.commit!==p?null:n.listing),[w,A]=R(!1),[k,v]=R(
{}),[E,N]=R(null),C=e.rom?.sha256,K=E?.build===C?E?.answer:null,[M,U]=R(0),P=I(null);de(()=>{u&&(P.current?.account!==u||P.current.commit!==p)&&(v({}),A(!1),P.current={account:u,commit:p})},[u,p]),de(
()=>{o||(c&&r(),d(!1),v({}),N(null),A(!1))},[o]),_(()=>{if(!m)return;let W=!0;return vx("discoverCheck",e.id).then(ae=>{W&&N({build:C,answer:ae})}),()=>{W=!1}},[m,M,e.id,C]);function B(W){r(),v(ae=>({
...ae,...W}))}s(B,"edit"),de(()=>{o&&!l&&(k.mirror||i?.mirror)&&B({mirror:!1})},[o,l,k.mirror,i?.mirror]);function T(W){d(W),N(null),B({rights:!1,mirror:!1})}s(T,"toggle");function z(){r(),N(null),U(W=>W+
1)}s(z,"recheck");let G=[...new Set([...x?.screenshots||[],...K?.screenshots||[]])],D=p?x?.screenshots||[]:G.slice(0,1),q={title:k.title??(S?.title||h?.title||e.displayTitle||e.title||K?.title||""),description:k.
description??(S?.description||h?.description||K?.description||h?.tagline||""),genre:k.genre??(S?.genre||h?.genres?.find(W=>Kc.includes(W))||"Other"),screenshots:k.screenshots??D,rights:k.rights||!1,...l&&
k.mirror===!0?{mirror:!0}:{}},$=!y&&!w&&K?.ok&&!K.checks.some(W=>W.status==="failed")&&q.title.trim()&&q.title.length<=64&&q.description.trim()&&q.description.length<=500&&Kc.includes(q.genre)&&q.screenshots.
length&&q.screenshots.length<=3&&q.rights;return{enabled:m,hosting:l,toggle:T,reading:w,setReading:A,edit:B,captured:G,local:K,recheck:z,listing:q,ready:$,loading:y,galleryError:!k.screenshots&&x?.error,
retry:b}}s(kx,"useListing");function Nc(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=I(0),d=I(null),u=I(null);de(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=_e(async(x,y)=>{let b=u.current,S=++b.started,w=b.renamed,A=await vx(x,e,y);return b!==u.current||(A.code==="REPO_RENAMED"&&S>b.
verified&&(b.renamed=S,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(b.verified=Math.max(b.verified,S)),S<b.renamed||!A.ok&&b.renamed!==w)?null:A},[e]);function m(){
if(d.current)return d.current;let x=h("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.current=x,x}s(m,"checkStatus");async function h(x,y,b=!1){let S=++c.current;b||i(A=>x===
"discoverSubmit"?{busy:x,listing:y.commit===n?A.listing:null}:{...A,busy:x,error:null,backoff:0});let w=await p(x,{account:t,...y});if(S===c.current){if(!w||w.code==="REPO_RENAMED"){b||i(A=>({...A,busy:null}));
return}if(b&&(w.error||w.status===o.status&&w.number===o.number)){i(A=>({...w.error?A:{...w,listing:w.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>w.error?{...A,busy:null,error:w.
error,failed:x}:{...w,listing:w.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,
checkStatus:m,verify:p,submit:s(x=>h("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(Nc,"useSubmission");var TE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function rf({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(rf,"Rights");function Rc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:m,error:h,busy:g,number:x,feedback:y,url:b,listing:S,failed:w}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(m),k=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),v=k&&c===x;Il(A&&!g&&!v&&(!h||w==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=w===
"discoverSubmit",C=!r&&m==="changesRequested",K=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),M=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",U={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function P(B){p(!1),d(B)}return s(P,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!S)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",U[g]||TE[m]||(N?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?f(zt,{ctx:e,href:b,children:["#",x]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{P(null),t.refresh()},children:[
a(O,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&v?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>P(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{P(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&c==="submit"?f(He,{children:[f("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(rf,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>P(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{P(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(C||N||K||k)?f("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:l,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?f("button",{type:"button",onClick:()=>P(
"submit"),children:[M," v",n]}):null,k?a("button",{type:"button",onClick:()=>P(x),children:"Withdraw"}):null]}):null]})}s(Rc,"DiscoverStatus");function _E({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Nc(t,n.account,n.commit,n.submission);return Sn("discover")?a(Rc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(_E,"SubmissionResult");function Ax({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(_E,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,f("div",{className:"cs-share-ac\
tions",children:[i.url?a(zt,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{un(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(j,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(Ax,"ShareResult");var sf="gameJobs",Ea=ye(null),Mc=new Set,po=ye({}),Bc=new Map,of=0,rs=ye(0),IE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},ho=s(e=>IE[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function Sx(e){for(let[n,r]of Object.entries(e.storage.get(sf,{})??{})){let o=po.get()[n];if(o&&!it(o))continue;
let i=Ex(r?.method,r?.params??{});i&&Lu(i,n)&&Cx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Pc(e,n.
payload)}),t("plugin.hermretro.updates",()=>rs.set(rs.get()+1)))}s(Sx,"watchJobs");function Pc(e,t){let n=po.get()[t.id];n&&!it(n)||(po.set({...po.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(rs.set(
rs.get()+1),lf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),DE(t),OE(e,t)))}s(Pc,"record");function DE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";rr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&rr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(DE,"removed");function OE(e,t){fo(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&mo(e,t.id))}s(OE,"settle");function fo(e){return Ea.get()===null&&Ea.set(e.storage.get(sf,{})??{}),Ea.get()}s(fo,"started");function af(e,t){e.storage.set(sf,t),Ea.set(
t)}s(af,"keep");function mo(e,t){let{[t]:n,...r}=fo(e);lf(t,!1),af(e,r)}s(mo,"forget");function En(e){return fo(e),oe(Ea)}s(En,"useStarted");function Ex(e,t){if(e===Mi)return t.updateId;if(e===As)return t.
id;if(e===Ot)return t.holder}s(Ex,"swapTarget");function Cx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(of||r||Mc.has(n))){r=!0;try{let i=await we(nu,{ids:[n]});if(!Bc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Pc(e,l):Kx(e,n)}catch{}finally{r=!1}}},2e3);Bc.set(n,{id:t,stop:o})}s(Cx,"followSwap");function lf(e,t){let n=Bc.get(e);n&&(Bc.delete(e),n.stop(),Xi(n.id,
e,t))}s(lf,"endSwap");function Kx(e,t){lf(t,!0),mo(e,t)}s(Kx,"lostSwap");async function Yt(e,t,n){let r=nr(),o=Ex(t,n);if(o){let l=ue(),c=await Fu(o,r);if(c)return{error:c};if(l!==ue())return Xi(o,r,!1),
{error:"The connection changed. Try again."};Cx(e,o,r)}af(e,{...fo(e),[r]:{method:t,params:n}}),Mc.add(r);let i;try{i=await we(t,{...n,requestId:r})}catch(l){return l instanceof Un||Ee(l).notLoaded?(mo(
e,r),{error:tt(l,"install games")}):{requestId:r}}finally{GE(e,r)}return i?.ok===!0&&i.job?(Pc(e,i.job),{job:i.job}):(mo(e,r),{error:i?.error||"The change could not start."})}s(Yt,"startJob");function GE(e,t){
Mc.delete(t);let n=fo(e)[t];n&&af(e,{...fo(e),[t]:{...n,sentAt:Date.now()}})}s(GE,"sent");function LE(e,t,n){return!Mc.has(t)&&(fo(e)[t]?.sentAt??0)<n}s(LE,"couldSee");function Er(e,t,n){let r=ze(),o=oe(
po),i=oe(rs),l=En(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>(of++,()=>{of--}),[]);let u=ve({queryKey:[H,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await we(nu,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(x=>x.id)),m=u.data.askedAt??0,h=s(x=>!p.has(x)&&LE(e,x,m),"gone");for(let x of u.data.jobs)Pc(e,x);for(let x of Object.keys(fo(e)))h(x)&&Kx(e,x);let g=Object.values(
po.get()).filter(x=>it(x)&&h(x.id));g.length&&(po.set(Object.fromEntries(Object.entries(po.get()).filter(([x])=>!g.some(y=>y.id===x)))),rs.set(rs.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
H,"games"]}),r.invalidateQueries({queryKey:[H,"gameBuildStatus"]}))},[i]),o}s(Er,"useJobs");function go(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(go,"jobFor");var Tc=s(e=>"data:image/png;base64,"+e,"png");async function FE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Tc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(FE,"readScr\
eenshot");function zE({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(FE));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");l({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(O,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:Tc(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(zE,"Screenshots");function UE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(O,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(UE,"Checks");function Nx({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=I(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Kc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(zE,{editor:e}),a(UE,{local:i,recheck:l}),a(rf,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&f("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(Nx,"DiscoverListing");function Rx({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),f("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Tc(n)}),f("div",{children:[a("h3",{children:e.
title}),f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Tc(i)},l))})]})}s(Rx,"DiscoverPreview");function Ca({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(He,{children:[a("cod\
e",{children:o}),a(sl,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(He,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(zt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(He,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(zt,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Ca,"GithubSetup");function _c({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=I(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(He,{children:[a(O,{name:"\
link-external",size:r?14:13}),"Share"]});return f(He,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(xt,{open:o,onOpenChange:i,children:a($E,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(_c,"ShareButton");function Bx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(Bx,"size");function cf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(cf,"Choices");function Cr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Cr,"Row");function jE({game:e,report:t,github:n}){let r=dn(e,!0),o=Go(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&Bx(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(Ft,{disabled:!0,
image:r,title:l}):a(O,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(O,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(jE,"GameSummary");function df(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(df,"setupProblem");function qE({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Cr,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",Bx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(qE,"ReviewDetails");var WE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function $E({ctx:e,game:t,close:n,
opener:r}){let o=Er(e,"share",[t]),i=En(e),[l,c]=R(()=>Object.keys(i||{}).find(ie=>i[ie].params.id===t.id&&[Bo,sr].includes(i[ie].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===sr?
"publish":"export")),m=u==="publish",[h,g]=R(()=>["ready","unchecked"].includes(t.state)),[x,y]=R(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[b,S]=R(null),[w,A]=R(!1),[k,v]=R(
null),[E,N]=R(!1),[C,K]=R(""),[M,U]=R(null),P=M!==null,[B,T]=R(0),[z,G]=R(null),D=I(0),q=s(()=>T(ie=>ie+1),"refresh"),$=!!(l&&(!d||it(d))),W=["installCli","installGit"].includes(d?.kind),ae=d?.result&&
!W?d.result:b?.settled?b:null,Y=m&&b?.github?.signedIn?b.github.login:null,V=Sn("discover"),re=Nc(t.id,V&&!ae?Y:null,b?.published?.commit),ee=kx(t,b,re,pe,V,z),ne=Y&&ee.enabled?ee.listing:null;_(()=>{
d?.state==="failed"?(G(null),K(d.error?.error||"Try again."),c(null),A(!1),S(ie=>z&&ie?{...ie,review:null}:null)):W&&d?.state==="succeeded"?(c(null),q()):l&&!d&&!i?.[l]&&(G(null),c(null),A(!1),S(null),
K("Connection lost. Check the destination before retrying."))},[l,d,i,W]);async function ge(ie){let Ve=++D.current;U("review"),K("");try{if(m&&!ie){let Te=await we(sr,{action:"status"});if(Ve!==D.current)
return;if(!Te?.ok)throw new Error(Te?.error||"Could not check GitHub setup.");if(v(Te),!Te.git||!Te.gh){S(null);return}}let Xe=ie&&ne?{...ne,title:ne.title.trim(),description:ne.description.trim()}:null,
Ne=await we(Bo,{...x,id:t.id,kind:u,action:"review",...Xe?{account:Y,discover:Xe}:{}},Xe?12e4:void 0);if(Ve!==D.current)return;if(!Ne||Ne.error){K(Ne?.error||"Could not review the game."),S(Te=>Te&&{...Te,
review:null});return}let Qe=Ne.warnings?.some(Te=>Te.code==="ROM_OMITTED"),Fe=Ne.blocking?.some(Te=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(Te.code));if(Ne.rom?g(!0):(Qe||Fe)&&g(!1),
!m&&!B&&!ie&&x.mode==="source"){let Te=Ne.blocking?.some(gn=>gn.code==="NO_SOURCE");if(Te||x.format==="zip"&&Qe){y(Te?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),q();return}}m&&Ne.blocking?.
some(df)?N(!0):m&&Ne.github?.signedIn&&N(!1),S(Ne),G(ie&&Ne.review?Xe:null),A(!!(ie&&Ne.review&&(!ee.enabled||Xe)))}catch(Xe){Ve===D.current&&K(tt(Xe,"review the game"))}finally{Ve===D.current&&U(null)}}
s(ge,"review"),_(()=>(l||ge(!1),()=>{D.current+=1}),[u,B]);function pe(){D.current+=1,G(null),U(ie=>ie==="review"?null:ie),K(""),A(!1),S(ie=>ie&&{...ie,review:null,blocking:[],warnings:[],manifest:null,
removed:[]})}s(pe,"invalidate");function L(ie,Ve){ie==="account"?(ee.toggle(!1),S(null)):pe(),y(Xe=>({...Xe,[ie]:Ve,...ie==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","b\
ump"].includes(ie)&&q()}s(L,"change");function Z(){N(!1),S(ie=>ie&&{...ie,blocking:ie.blocking?.filter(Ve=>!df(Ve))}),q()}s(Z,"signedIn");function se(ie){ie!==u&&(ee.enabled&&ee.toggle(!1),G(null),S(null),
v(null),N(!1),A(!1),p(ie))}s(se,"tab");async function Re(ie){if(z&&!V)return;U(ie),K("");let Ve=ie!=="confirm",Xe=await Yt(e,Ve?sr:Bo,Ve?{action:ie,id:t.id}:{action:ie,id:t.id,kind:u,review:b.review,...z?
{submit:!0}:{}});U(null),Xe.error?(G(null),K(Xe.error),A(!1),S(Ne=>z&&Ne?{...Ne,review:null}:null)):c(Xe.job?.id||Xe.requestId)}s(Re,"begin");function Se(){ee.toggle(!0),c(null),S(null),y({account:ae.
account,mode:ae.mode||x.mode,format:x.format,destination:x.destination,name:x.name}),q()}s(Se,"editPublished");async function Ze(){try{let ie=await we(Bo,{action:"cancel",id:t.id,requestId:l});ie?.ok||
K(ie?.error)}catch(ie){K(tt(ie,"cancel sharing"))}}s(Ze,"cancel");async function te(){let ie=await e.os.pickOpenPath({directories:!0,title:"Export destination"});ie&&L("destination",ie)}s(te,"browse");
function he(ie,Ve,Xe,Ne){let Qe=(w&&Ve!=="bump"?Xe:x[Ve])??Xe??"",Fe=Ve==="changes"&&kt;return a(Cr,{name:Fe?ie+" *":ie,children:Ve==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":ie,value:Qe,onChange:Te=>L(Ve,Te.target.value)}),f("button",{type:"button",onClick:()=>{te()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):w?a("strong",{children:Qe}):
Ne?a("select",{"aria-label":ie,value:Qe,onChange:Te=>L(Ve,Te.target.value),children:Ne.map(Te=>a("option",{value:Te,children:Te},Te))}):a("input",{"aria-label":ie,value:Qe,required:Fe,maxLength:Ve==="\
changes"?300:void 0,onChange:Te=>L(Ve,Te.target.value)})})}s(he,"field");let le=b?.manifest,ce=h?"Game + Source":"Source only",be=[...new Set([b?.github?.login,...k?.accounts||[]].filter(Boolean))],We=b?.
blocking||[],Je=m&&k&&(!k.gh||!k.git||E),Ie=Je?We.filter(ie=>!df(ie)):We,X=b?.warnings?.find(ie=>ie.code==="PUBLIC_HISTORY"),xe=(b?.warnings||[]).filter(ie=>ie.code!=="PUBLIC_HISTORY"),Ue=b?.repo?.state===
"missing"?"Create & publish":b?.published?"Publish update":"Publish",De=x.format==="zip"?"Export ZIP":"Export folder",Oe=b?.review&&(!m||w)&&(!z||V),rt=m&&Y&&!w,kt=!!rt&&(!ne||!!b.published),me=P||kt&&
!x.changes?.trim()||rt&&ne&&!ee.ready||m&&V&&["discoverSubmit","discoverWithdraw"].includes(re.busy),wt=$||M==="confirm";function Ce(ie){r.current?.isConnected&&(ie.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Ce,"restoreFocus"),f(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Ce,children:[f(mt,{className:"c\
s-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!ae&&!wt?f(He,{children:[a(cf,{label:"Destination",value:u,change:se,choices:[["export","Export","desktop-download"],
["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),ae?a(Ax,
{onEdit:Se,ctx:e,result:ae,close:n,game:t.id}):wt?f("div",{className:"cs-share-result",role:"status",children:[WE[d?.step]||"Connecting…",d&&!W&&["starting","checking"].includes(d.step)?a(j,{variant:"\
outline",onClick:()=>{Ze()},children:"Cancel"}):null,C]}):f(He,{children:[f("div",{className:"cs-share-body",children:[a(jE,{game:t,report:b,github:m}),a(Cr,{name:"Contents",children:w?a("strong",{children:x.
mode==="source"?ce:"Game only"}):a(cf,{label:"Contents",value:x.mode,change:ie=>L("mode",ie),choices:[["source",ce],["game","Game only"]]})}),le?a(Cr,{name:"ROM",children:a("code",{children:b.rom||"No\
t included"})}):null,m?Je?f(He,{children:[k.git&&k.gh&&be.length?a(Cr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:ie=>L("account",ie.target.value),children:[a("option",
{value:"",disabled:!0,children:"Choose account"}),be.map(ie=>a("option",{value:ie,children:ie},ie))]})}):null,a(Ca,{ctx:e,setup:k,install:Re,refresh:Z})]}):b?.github?.signedIn?f(He,{children:[be.length>
1&&!w?he("Account","account",b.github.login,be):f(Cr,{name:"Account",children:["@",b.github.login]}),b.published||w?a(Cr,{name:"Repository",children:a("code",{children:b.repo.name})}):he("Repository",
"repo",b.repo.name),he("License","license",b.licence,b.licenses),he("Copyright","copyright",b.copyright),b.published?he("Version bump","bump","patch",["patch","minor","major"]):null,he("Changelog","ch\
anges",b.changes||x.changes),V&&!w&&b.published?a(Rc,{ctx:e,submission:re,version:b.published.version,commit:b.published.commit,editing:ee.enabled,onEdit:()=>ee.toggle(!0)},Y):null,V&&(w?z&&a(Rx,{listing:z,
report:b}):a(Nx,{editor:ee})),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(ie=>a(Cr,{name:"v"+ie.version,children:f("code",
{children:[ie.commit.slice(0,8)," · ",ie.source?"Source":"Game only"]})},ie.commit))]}):null]}):null:f(He,{children:[a(Cr,{name:"Format",children:a(cf,{label:"Format",value:x.format,change:ie=>L("for\
mat",ie),choices:[["folder","Folder"],["zip","ZIP"]]})}),he("Destination","destination",b?.destination),he("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,Ie.map((ie,Ve)=>a("div",{
role:"alert",children:ie.message},Ve)),X?a("div",{className:"cs-share-warn",children:X.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this versio\
n (",b.removed.length,")"]}),b.removed.map(ie=>a("div",{children:ie},ie))]}):null,le||xe.length?a(qE,{files:le,changed:m&&b.changed,warnings:xe}):null]},u+w),f("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:w?()=>A(!1):n,children:w?"Back":"Cancel"}),Je?a("button",{type:"button",disabled:P,onClick:q,children:"Check again"}):f("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!me,onClick:()=>Oe?void Re("confirm"):void ge(!0),children:[a(O,{name:m?"cloud-upload":"desktop-download",size:15}),P?"Checking…":Oe?z?"Publish & submit":m?Ue:De:ne?"Preview listing":
m?"Review upload":"Review export"]})]})]})]})}s($E,"SharePanel");var Mx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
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
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var Px=Mx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Tx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
text-overflow:ellipsis;white-space:nowrap}`;var _x=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Q};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Na=new Map,HE=bn();function Ka(e){clearTimeout(Na.get(e)?.timer),Na.delete(e)}s(Ka,"forget");function Ix(e){let t=HE(e,()=>Na.forEach((r,o)=>Ka(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Na)
an(o.owner,null,o.revision)?ue().key===o.owner.key&&(Ka(r),Qn("cancel",{session:r},o)):Ka(r)},"resume");t.add(xn.listen(n)),t.add(dt.listen(n))}s(Ix,"watchDeviceCleanup");async function Qn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await we(ks,o,r);if(!an(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,ks,o,r);
if(e==="cancel"&&ue().key!==n.owner.key){let{session:i}=t;return Ka(i),Na.set(i,{target:n,timer:setTimeout(()=>Ka(i),12e4)}),{ok:!1}}return await F.request(ks,o,r)}catch(o){return{ok:!1,error:tt(o,"in\
stall on your Chromatic")}}}s(Qn,"askDevice");var uf=ye(0),pf=ye(0),Ra=new Map,YE=["scanning","dispatching","flashing"],VE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},QE=s(
()=>uf.set(uf.get()+1),"followFlashes"),Dx=s(()=>pf.set(pf.get()+1),"forgetDeviceStatus");function Ox(e){e?.requestId&&Ra.set(e.requestId,On(e)?"following":"told"),QE()}s(Ox,"followFlash");var On=s(e=>!!e&&
e.phase!=="settled","writing");function Ic(e){return On(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":VE[e?.outcome]??null}s(Ic,"flashLabel");function Gx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Gx,"tell");function JE(e){for(let t of e){let n=Ra.get(t.requestId);On(t)?n!=="told"&&Ra.set(t.requestId,"following"):n==="following"&&(Ra.set(t.requestId,"told"),Gx(t))}}s(JE,
"observe");function ff(e){let t=ze(),n=oe(uf),r=oe(pf),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ve({queryKey:[H,"deviceInstall",r],queryFn:s(()=>Qn("status"),"queryFn"),enabled:n>
0||o.some(On),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(On)||YE.includes(p?.session?.state)||o.some(On)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{JE(l),l.some(u=>u.phase==="\
settled"&&Ra.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[H,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Qn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Gx(p.record),t.invalidateQueries({queryKey:[
H,"games"]}),i.refetch?.()},"check")}}s(ff,"useDeviceOps");function Lx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(Lx,"Art");function Fx({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{un(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Fx,"GamesFolder");var Kr=ye(null);function zx(){let e=oe(Kr),t=oe(xn),n=oe(dt);return _(()=>{e&&e===Kr.get()&&!nt(e.target)&&Ma()},[e,t,n]),e&&nt(e.target)?e:null}s(zx,"useFlash");var XE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function Oc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?XE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(Oc,"installBlocked");var Dc=s(e=>Kr.get()===e&&nt(e.target),"current");function ri(e,t){let n={...e,...t};return Kr.set(n),
n}s(ri,"show");async function Ba(e,t,n){if(!nt(n))return;let r=ri({surface:t,game:e,target:n},{step:"finding"}),o=await Qn("devices",{game:e.id},n,12e4);if(!Dc(r)){o.session&&Qn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?ri(r,{step:"none",diagnostics:o.diagnostics??[]}):(Kr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=ri(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await mf(l,i[0].choice)}s(Ba,"startFlash");
async function mf(e,t){if(!Dc(e))return;let n=ri(e,{step:"reading"}),r=await Qn("confirm",{session:e.session,choice:t},e.target);if(Dc(n)){if(r.ok!==!0){Ma(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}ri(n,{step:"confirm",facts:r})}}s(mf,"chooseDevice");async function Ux(e){if(!Dc(e))return;let t=ri(e,{step:"sending"}),n=await Qn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Kr.get()===t&&Kr.set(null),nt(e.target)&&(Ox(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(Ux,"confirmFlash");function Ma(){let e=Kr.get();
!e||e.step==="sending"||(Kr.set(null),e.session&&Qn("cancel",{session:e.session},e.target))}s(Ma,"closeFlash");var ZE=36e5,Gc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Lc=s(e=>!e?.local&&Gc(e?.origin),"fromDiscover");function jx(e){let t=Sn("discover"),n=ze();ve({queryKey:[H,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await we(gh,{});return r&&n.invalidateQueries({queryKey:[H,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:ZE,refetchOnWindowFocus:!1,retry:!1})}s(
jx,"useUpdateCheck");function qx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(qx,"updateLabel");var $x="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Wx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function eC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Ut(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>en(e,t,Iu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>en(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>en(e,t,Ms(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ke}\
 shows it beside the chat when it is built.`,run:s(()=>en(e,t,Ms(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(eC,"prim\
aryAction");function tC(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(tC,"changeRows");function nC({title:e,children:t}){let n=I(
null);return de(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(nC,"GameMenu");function rC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,x]=R(!1),[y,b]=R(!1),S=I(null),w=I(
null),A=t.displayTitle||t.title,k=eC(e,t,m),v=!["failed","unbuilt","romChanged"].includes(t.state),E=t.card??null,N=n?.cover??t.cover,C=E?.complete&&(t.imageVersion?N:!0),K=!Ut(t),M=K&&t.section!=="do\
wnloaded",U=Oc(t,{busy:r});_(()=>{if(!g)return;if(r){x(!1);return}let D=s(()=>[...w.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(W=>{w.current&&!w.current.contains(
W.target)&&x(!1)},"onDown"),$=s(W=>{if(W.key==="Escape")x(!1),S.current?.focus();else if(W.key==="ArrowDown"||W.key==="ArrowUp"){let ae=D(),Y=ae.indexOf(document.activeElement);W.preventDefault(),ae[(Y+
(W.key==="ArrowDown"?1:ae.length-1))%ae.length]?.focus?.()}},"onKey");return D()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",$),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",$)}},[g,r]);let P=s(async D=>{x(!1),b(!0);try{await D()}finally{b(!1)}},"run"),B=s((D,q,$,{disabled:W=!1,why:ae,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:W,onClick:s(()=>{P($)},"onClick"),role:"menuitem",title:ae,type:"button",children:[a(O,{name:D,size:13}),a("span",{children:q}),ae&&W?a("em",{children:ae}):null]},q),"item"),T=s(
()=>(S.current?.focus({preventScroll:!0}),un(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),z=[...tC(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>m(t.id)):null,v?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!U,why:U??void 0}):null,l?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,K&&
!M?B("comment-discussion","Open its chat",()=>en(e,t)):null,K&&!C&&h?B("sparkle",N?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?B("folder-opened","Show in folder",T):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Jr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:B}},"more")].filter(Boolean),G=k.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:w,onBlur:s(D=>{D.relatedTarget&&!D.currentTarget.contains(D.relatedTarget)&&x(!1)},"onBlur"),children:[a(Dt,{label:k.title,children:f("button",
{className:`main ${G}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{P(k.run)},"onClick"),type:"button",children:[!M||v?a(O,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:S,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${G}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(O,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
nC,{title:A,children:z})]}),M&&!k.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>en(e,t),"onClick"),type:"button",children:[a(O,{name:"edit",size:14}),"Edit"]}),a(_c,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(rC,"GameActions");function oC({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(oC,"LayoutTag");function sC({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(sC,"DuplicateTag");var iC={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function aC({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),ho(t)]});let o=Ic(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return On(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",qx(e.install.update)):o?i(iC[n.outcome]??"bad",o):null}s(aC,"ChangeTag");function Hx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let m=Sn("discover")||!Lc(t.install),[h,g,x]=fr(t),y=t.displayTitle||t.title,b=t.card??null,S=b?.tagline||b?.description,w=it(n)||
On(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!w,[v,E]=Wx[t.state]??(t.state==="unchecked"?[]:Wx.unbuilt),N=E?_u(t,{kind:!1}):[],C=N[N.length-1];return f("article",{className:"cs-g\
card",children:[a(Ft,{disabled:!k,image:g,imageRef:h,pending:x,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:N.join(" · "),children:[E?f("span",{className:`cs-gst ${v}`,children:[a("i",{}),E]}):
null,a("span",{children:C}),a(aC,{deviceOp:o,game:t,job:n,canUpdate:m}),a(oC,{layout:t.layout}),a(sC,{folders:t.duplicateId})]})]}),a(rC,{ctx:e,game:t,image:g,busy:w,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(Hx,"GameCard");var bo=ye(null),lC={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Vx(e){let t={
game:e,plan:null};bo.set(t);let n;try{n=await we(Bi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:tt(r,"delete games")}}if(bo.get()===t){if(n?.ok!==!0){bo.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}bo.set({game:e,plan:n})}}s(Vx,"askDelete");var Yx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function cC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:lC[e.code]??"Not now"}s(cC,"why");function Qx({ctx:e}){let t=oe(bo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{bo.
set(null);let c=await Yt(e,Bi,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=cC(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Yx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Yx(l.part,
n.choices.length===1)},l.part)}):[];return a(xt,{open:!!t,onOpenChange:s(l=>{l||bo.set(null)},"onOpenChange"),children:t?f(yt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(It,{children:[...i,a(j,{onClick:s(()=>bo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Qx,
"DeleteDialog");var Jx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function dC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(dC,"lastFlashedLine");function Fc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Fc,"Fact");function zc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(zc,"Notes");function uC(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(zc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{mf(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Jx(t)},t.choice))}),a(zc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Fc,{label:"Version",value:t.version??"—"}),a(Fc,{label:"Device",value:Jx(t.device)}),
a(Fc,{label:"ROM size",value:Ct(t.sizeBytes,{unit:"KB"})}),a(Fc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:dC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(zc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(zc,{diagnostics:e.diagnostics})]})}s(uC,"body");function pC(e){let t=a(j,{disabled:e.step==="sending",onClick:Ma,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{Ba(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{Ux(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(pC,"actions");function hf({surface:e}){let t=zx(),n=!!(t&&t.surface===e);return a(xt,{open:n,
onOpenChange:s(r=>{r||Ma()},"onOpenChange"),children:n?f(yt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),uC(t),a(It,{children:pC(
t)})]}):null})}s(hf,"FlashDialog");var fC=64*1024*1024,gf=192*1024;function Xx(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Xx,"selected");function bf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>mC(t);let n=Xx(e.files);return()=>n}s(bf,"gameDrop");async function mC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(mC,"folderFiles");async function hC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(hC,"encode");async function Zx(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>fC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await we(or,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let x=0;x<h.size||x===0;x+=gf){if(!n())return null;let y=h.slice(x,x+gf);(u+y.size>gf||
d.length>=64)&&await m(),d.push({path:g,offset:x,data:await hC(y)}),u+=y.size}return d.length&&await m(),n()?await we(or,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&we(or,{action:"discard",requestId:t}).catch(()=>{})}}s(Zx,"transferFiles");function ey({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(Xx(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(bf(i.dataTransfer)())},children:[!t&&a(O,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(He,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(O,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(O,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(ey,"Import");function gC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(gC,"blocker");var bC=60,ty=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function xC(e,t){return[...e].length>bC?"Too long":t.some(n=>ty(n)===ty(e))?"Taken":null}s(xC,"titleBlocker");var yC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function xf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(xf,"List");function wC({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(xf,{items:[...e.deleted,...n?[yC(n,"chat")]:[]],title:"Deleted"}),a(xf,{items:e.replaced,title:"Replaced"}),a(xf,{items:e.added,title:"Added"})]})}
s(wC,"Changes");function ny({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=R(()=>new Set);_(()=>m(new Set),[e]),_(()=>vs("game\
s.removed",A=>{A?.left&&m(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),x=s(async()=>{let A={plan:null};i(A);let k;try{k=await we(Bi,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:tt(v,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===A?{plan:k}:v)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${l.title}`})},"head"),a(It,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let A=u?gC(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${l.title}?`})},"head"),u?a(wC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(It,{children:[a(j,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=xC(A,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),v=!!A&&!k,E=s(()=>{v&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(il,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),E())},"onKeyDown"),value:o.title},"\
title"),a(It,{children:[a(j,{disabled:!v,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():b(),"shown")()}):null})}s(ny,"ConflictDialog");var Nr="game+source",ry=s(e=>e.version&&"v"+e.version,"version"),wf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),oy=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),yf=s(e=>e.filter(Boolean).join(" · "),"join"),Uc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function sy({game:e,library:t}){let n=Go(),
r=dn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Ft,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(sy,"Cart");function os({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(os,"Row");function iy({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(sy,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:yf([e.author,ry(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:yf([oy(e),wf(e),e.licence])})]})]})}s(iy,"Hero");function vC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return f(He,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Uc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Uc(o.size)})]},o.path))}):
null]})}s(vC,"Files");function ay({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Nr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Nr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],x=l.url.startsWith("https://github.com/");return f(He,{children:[f("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(iy,{game:e}),m.length?a(os,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(os,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Uc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Nr&&e.project?a(os,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(os,{name:x?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(O,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Nr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(vC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(ay,"PackageDetails");function ly({answer:e,mode:t,
result:n}){let r=t===Nr;return f("div",{className:"dl-hero",children:[a(sy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:yf([ry(e),r?wf(e):oy(e),Uc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(ly,"Ready");function cy({game:e,approval:t}){return f(He,
{children:[a(iy,{game:{...e,...t},library:e}),a(os,{name:"Imported from",children:a("code",{children:t.origin})}),a(os,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(os,{name:"\
Build tools",children:a("div",{className:"dl-label",children:wf(t)})}),f("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(cy,"BuildDetails");function kC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(kC,"origin");var dy=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),uy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Pa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(Pa,"Primary");function py({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=R(()=>kC(t.game)),[h,g]=R(null),[x,y]=R(null),[b,S]=R(null),[w,A]=R(
"game"),[k,v]=R(!1),[E,N]=R(null),[C,K]=R(null),[M,U]=R(!1),[P,B]=R(!1),[T,z]=R(null),[G,D]=R(t.build?t.game:null),[q,$]=R(null),W=I(0),ae=En(e),Y=r[T],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,re=dy(b),ee=o.find(me=>me.id===(re?.id??b?.conflict?.holder.id)),ne=Object.values(r).find(me=>me.kind==="install"&&me.game===b?.id&&it(me)),ge=P||it(Y)||!!(T&&!Y&&ae[T]),pe=ge||!!ne||ee&&it(go(r,
ee)),L=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),Z=re&&re.commit===b.commit&&(b.local||re.ref===b.source.ref)&&re.mode===w,se=Z&&(re.repair??ee?.install?.repair),Re=Z&&!se,Se=u?"Impo\
rt":"Download",Ze=w==="game"?"game":b?.rom?"game + source":"source",te=se?"Restore ROM":Re?"Installed":re?.mode===w?"Update":Se+" "+Ze,he=V&&!G,le=V?.playable===!0,ce=G?"Allow build?":he?(le?"Game":"S\
ource")+(u?" imported":" downloaded"):t.game?"Download game":"Add game";function be(){W.current++,v(!1),N(null),S(null),g(null),y(null),K(null),z(null),l(null)}s(be,"reset");async function We({selection:me,
access:wt=null,build:Ce,chooseAccount:ie=!1}={}){be();let Ve=W.current,Xe=s(()=>Ve===W.current,"active");v(!0),g(wt);try{if(ie){let Fe=await we(or,{action:"accounts"});if(!Xe())return;Fe?.accounts?.length?
y(Fe.accounts):K({message:Fe?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Ne=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...wt?{account:wt}:{}},Qe=me?await Zx(
me,nr(),Xe,N):await we(or,Ne,66e4);if(!Xe())return;if(Qe?.ok)if(Ce)$(Qe.approval);else{let Fe=dy(Qe),gn=t.source&&Fe&&Fe.id===t.game.id&&!Qe.local?Nr:Fe?.mode??Nr;A(Qe.modes[gn]?.ok?gn:Qe.modes.game?.
ok?"game":Nr),S(Qe),l(Qe.id)}else{let Fe=Ne.previewLink&&Ne.previewLink.length<=2048&&Qe?.code==="BAD_PARAMS";K({message:Fe?"Reload HermRetro to preview this game.":uy(Qe),code:Qe?.code})}}catch(Ne){Xe()&&
K({message:me?Ne.message:tt(Ne,"read game links")})}finally{Xe()&&v(!1)}}s(We,"preview"),_(()=>(t.build?We({build:t.game}):t.drop?We({selection:t.drop()}):p&&We(),()=>{W.current++}),[]),_(()=>{(Y?.state===
"needsChoice"||Y?.state==="succeeded"&&(!V||G))&&n()},[Y?.state]);async function Je(me){if(ge)return;if(!G&&b.conflict&&!me){U(!0);return}U(!1),B(!0),K(null);let wt=G?{action:"build",id:G.id,approval:q}:
{reviewedSource:b.source,commit:b.commit,mode:w,title:b.title,identity:b.id,...re?{holder:re.id,reviewedMode:!0}:{},...me?{conflict:me}:{}},Ce=await Yt(e,Ot,wt);B(!1),Ce.error?K({message:Ce.error}):z(
Ce.job?.id??Ce.requestId)}s(Je,"start");async function Ie(){if(!ge||G)return n();if(it(Y))try{let me=await we(Ot,{action:"cancel",requestId:Y.id,game:Y.game});me?.ok?n():K({message:uy(me)})}catch(me){
K({message:tt(me,"cancel download")})}}s(Ie,"cancel");function X(me){be(),d(me)}s(X,"tab");function xe(me){be(),m(me)}s(xe,"change");function Ue(){n(),le?i(V.id):en(e,{id:V.id,source:!0})}s(Ue,"finish");
function De(){let me=o.find(wt=>wt.id===V.id)??{...b,id:V.id};D(me),We({build:me})}s(De,"build");let Oe=C?.message||Y?.error?.error,rt=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),kt=k&&E!==null&&E<100?"Import\
ing "+E+"%":"Reading…";return a(xt,{open:!0,onOpenChange:me=>{me||n()},children:f(yt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal \
cs-share-overlay",onCloseAutoFocus:me=>{t.opener?.isConnected&&(me.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:ce})}),
f("div",{className:"cs-share-body",children:[!he&&!G&&f("div",{className:"dl-sources",children:[f("button",{disabled:ge,"aria-pressed":u,onClick:()=>X("local"),children:[a(O,{name:"folder-opened",size:16}),
"Import from computer"]}),f("button",{disabled:ge,"aria-pressed":c==="github",onClick:()=>X("github"),children:[a(O,{name:"github",size:16}),"Download from GitHub"]})]}),G?q?a(cy,{game:G,approval:q}):
null:he?a(ly,{answer:b,mode:w,result:V}):b?a(ay,{answer:b,mode:w,setMode:A,edit:be,account:h,busy:ge}):c!=="github"?k?null:a(ey,{compact:!c,select:me=>{d("local"),We({selection:me})}}):f("div",{className:"\
dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(O,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/ga\
me",spellCheck:!1,value:p,onChange:me=>xe(me.target.value),onKeyDown:me=>{me.key==="Enter"&&p.trim()&&!k&&We()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>xe(""),children:a(O,{name:"close",
size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),rt?"SSH":h?"@"+h:"No GitHub account access"]}),x?f("div",{className:"cs-share-row",children:[a("span",{
children:"GitHub account"}),a("div",{className:"dl-buttons",children:x.map(me=>f("button",{className:"dl-browse",onClick:()=>We({access:me}),children:["@",me]},me))})]}):null]}),k&&(u||G)?a("p",{role:"\
status",children:kt}):null,ne&&!ge?a("p",{role:"status",children:ho(ne)}):null,Oe?a("p",{role:"alert",children:Oe}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:ge&&!it(
Y),onClick:Ie,children:he?"Done":G?ge?"Close":"Not now":"Cancel"}),ge&&!G?a("button",{onClick:n,children:"Hide"}):null,G?a(Pa,{icon:"tools",disabled:!q||ge,onClick:()=>Je(),children:ge?"Building…":"\
Allow build"}):he?f("div",{className:"dl-buttons",children:[le?null:f("button",{onClick:De,children:[a(O,{name:"tools",size:15}),"Build ROM"]}),a(Pa,{icon:le?"play":"folder-opened",onClick:Ue,children:le?
"Play":"Open project"})]}):L?a(Pa,{icon:"refresh",onClick:()=>u?be():We(),children:u?"Choose again":"Preview again"}):b?a(Pa,{icon:"cloud-download",disabled:pe||Re||!b.modes[w]?.ok,onClick:()=>Je(),children:ge?
ho(Y):te}):c==="github"?f("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>We({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Pa,{icon:"arrow-right",
disabled:k||!p.trim(),onClick:()=>We(),children:k?kt:"Preview"})]}):null]}),b?.conflict?a(ny,{conflict:b.conflict,mode:M?w:null,onChoose:Je,onClose:()=>U(!1)}):null]})})}s(py,"DownloadDialog");var AC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function SC(e,t,n){let r=t.expect?.baseline??{},o=e?go(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(SC,"changedSince");var EC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function CC(e){if(!e?.saveWarning)return AC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(CC,"choices");function KC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${EC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(KC,"choiceTitle");function Ta({ctx:e,jobs:t,games:n}){let r=En(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,l=Sn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==As&&(Lc(i?.install)||Gc(o.expect?.source?.url)||Gc(c.params?.reviewedSource?.url)),u=o?d||SC(i,o,t):!1;_(()=>{o&&u&&mo(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(mo(e,o.id),m==="keep_mine"||!c))return;let h=await Yt(e,c.method,{...c.params,choice:m,expect:o.expect});h.error&&F.notify({kind:"error",message:h.error})},"choose");return a(xt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&mo(e,o.id)},"onOpenChange"),children:f(yt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:KC(o?.expect,i)})}),a(It,{children:CC(o?.expect).map(([m,h])=>a(
j,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ta,"ChoiceDialog");async function jc(e,t,n){let r=await Yt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(jc,"changeGame");var fy=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>jc(e,Ot,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return jc(e,Mi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>jc(e,As,{id:n.id}),"goBack"),reinstall:s(n=>jc(e,Mi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function NC({job:e}){return f("article",{className:"cs-gcard",children:[
a(qo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),ho(e)]})})]})]})}s(NC,"Installing");function RC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>go(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${ho(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(RC,"Announcer");function my({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(NC,{job:l},l.id))]}):null,a(Ta,{ctx:e,games:n,jobs:r}),
a(RC,{games:n,jobs:r})]})}s(my,"Downloaded");function BC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(BC,"DeviceStrip");function hy({ctx:e,game:t,label:n="Install"}){let r=oo(e),{ops:o}=ff([t]),i=Oc(t,{busy:it(t.job)||On(o[t.id]??t.deviceOp)});return[a(Os,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Ba(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(hf,{surface:"bar"},"dialog"),r.dialog]}s(hy,"InstallButton");function MC({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(MC,"DeviceChip");function PC({games:e,ops:t}){let n=e.map(r=>[r,Ic(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(PC,"FlashAnnouncer");function TC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(TC,"NewGameCard");function _C({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=oo(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(Fx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=R(null),[y,b]=R(null),S=fy(e,x),w=f(j,{onClick:s(K=>x({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Add game"]},"add"),A=f(j,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),k=[g?a(py,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(hf,{surface:"shelf"},"flash"),u.dialog,a(Qx,{ctx:e},"delete"),a(PC,{games:m??[],ops:r.ops},"\
announce")],v=s(K=>a(Hx,{ctx:e,game:K,job:go(n,K),changes:S,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Vx,onInstall:s(M=>u.start(M,U=>Ba(M,"shelf",U)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),E=a(my,{ctx:e,reviewing:y,cards:(m??[]).filter(K=>K.section==="downloaded").map(v),games:m??[],jobs:n},"downloaded"),N=o?a(Bn,{children:o}):null;if(o&&!m?.length)return[a(Ds,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:A})]},"err")];if(!m)return[a(Ds,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(K=>a("div",{className:"cs-library",onDragOver:s(M=>{M.dataTransfer.types.includes("Files")&&M.preventDefault()},"onDragOver"),onDrop:s(
M=>{M.dataTransfer.types.includes("Files")&&(M.preventDefault(),!g&&M.currentTarget.contains(M.target)&&x({drop:bf(M.dataTransfer),opener:M.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return m.length?C([a(Ds,{title:"Your games",children:[a(MC,{hardwareOn:i,onSetUpDevice:p},"hw"),w,a("span",{style:{display:"contents"},children:A},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(K=>K.section!==
"downloaded").map(v),a(TC,{onNewGame:c},"new")]})]},"mine"),E,h,...k]):C([a(BC,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Bn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[w,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(Lx,{})]},"empty"),E,...k])}s(_C,"GamesPage");function gy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Er(
e.ctx,e.viaProfile,e.games.data?.games),o=ff(e.games.data?.games);return jx(e.viaProfile),a(_C,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{rr("games.coverRequested",{game:i,prompt:$x}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(gy,"Games");var by=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var xy={id:"games",label:"Games",Page:gy,css:[Tx,by,_x,Px],register(e){Sx(e),Ix(e)},listens:{"games.removed":Dx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[_c],"emulator.barActions":[hy]}};var IC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),wy=s(e=>new Date(e).toLocaleString(),"date"),vf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),DC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function vy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?vf(t,"commit")+" · ":"",vf(e.length,"file"),e.some(r=>r.added||r.removed)?f(He,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(vy,"Files");function OC({ctx:e,game:t,pull:n}){let r=dn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(zt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:wy(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(vy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(He,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(OC,"PullCard");function GC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(He,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(vy,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",vf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:DC[r.kind]})]})]})}s(GC,"Review");function LC({ctx:e,act:t}){let n=ve(
{queryKey:[H,"contributionSetup"],queryFn:s(()=>we(sr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Ca,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(LC,"Connect");function FC({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await we(Ro,{id:e.id,local:!0,account:m}));else{let h=await we(or,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:tt(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(He,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(FC,"Comparison");function yy({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Er(e,"contributions",[t]),u=En(e),[p,m]=R(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Ro,sr].includes(u[C].method))),[h,g]=R(""),
[x,y]=R(!1),b=d[p],S=x||!!(p&&(!b||it(b)));_(()=>{!p||it(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),m(null),r())},[p,
b,u]);async function w(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let K=C==="installCli",M=await Yt(e,K?sr:Ro,K?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
M.error?g(M.error):m(M.job?.id||M.requestId)}else{let K=await we(Ro,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(tt(K,"update cont\
ributions"))}finally{y(!1)}}s(w,"act");let A=n.pulls.filter(C=>C.state==="open"),k=n.pulls.filter(C=>C.state==="merged").sort((C,K)=>String(K.mergedAt).localeCompare(String(C.mergedAt))),v=n.pulls.filter(
C=>C.state==="closed"),E=s(C=>a(OC,{ctx:e,game:t,pull:C},C.number),"card"),N=f(He,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let C=o.filter(B=>A.some(T=>T.number===B.number)&&(B.kind!=="offline"||n.error)),K=C.filter(B=>["opened","updated"].includes(B.kind)).at(-1),M=C.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),U=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),P=K&&A.find(B=>B.number===K.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!P&&!M.length&&
!U.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,P?E(P):null,M.slice(-4).map(B=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",B.number]})," ",B.text]},
B.id)),U.map(B=>B.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{un(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(C.length||
U.length)?a(j,{size:"inline",variant:"link",disabled:S,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(LC,{ctx:e,act:w}):null,n.draft?a(GC,{draft:n.draft,act:w,waiting:S||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!A.length&&v.length?a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?f(He,{children:[f("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+wy(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{w("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",A.length,")"]}),A.map(E)]}):null,a(FC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
un(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(E)]},"merged"):null,v.length?f(
"details",{children:[f("summary",{children:["Closed (",v.length,")"]}),v.map(E)]},"closed"):null]})}s(yy,"Contributions");function ky(e,t,n,r){let o=ze(),i=s(()=>{o.invalidateQueries({queryKey:[H,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[H,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[H,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=ve({queryKey:[H,"contributions",t?.id,n],queryFn:s(()=>we(Ro,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=ve({queryKey:[
H,"contributionFiles",t?.id,n],queryFn:s(()=>we(Ro,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(w=>w.state==="open"),x=h.events.slice(h.events.findIndex(w=>w.id===h.ack)+1),y=x.some(w=>w.kind==="comment"&&g.some(A=>A.number===w.number)),b={game:t,ctx:e,data:h,unread:x,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?f(He,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(w=>w.state==="merged")?"History":"Contributions",y||g.some(IC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(xt,{open:u,
onOpenChange:w=>d(w?t.id:null),children:u?f(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(yy,{...b,modal:!0,local:m},S)]}):null})]}):null,inline:a(yy,{...b},S)}}s(ky,"useContributions");var Ay="buildDrafts",oi=new Map;function kf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(kf,"key");function Sy(e){let t=Ge(e,Ay);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(Sy,"history");function Ey(e,t,n){if(!e.workspace||!t.persistent)return;let r=Sy(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Me(e,Ay,r.slice(0,20))}s(Ey,"save");function Cy(e,t,n,r){let o=kf(e,t,n),i=oi.get(o);i&&(oi.delete(o),i.key=kf(e,r),i.persistent=!0,oi.set(
i.key,i),Ey(e,i,o))}s(Cy,"bindDraft");function zC(e,t,n){let r=kf(e,t,n);if(!oi.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&Sy(e).find(l=>l.key===r);oi.set(r,{key:r,persistent:o,value:ye({text:i?.
text??"",attachments:[]})})}return oi.get(r)}s(zC,"messageDraft");function UC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Ey(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(UC,"editMessage");
function Ky(e,t,n){let r=zC(e,t,n);return UC(e,r,oe(r.value))}s(Ky,"useMessageDraft");var Nt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),si=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ii=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function qc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Nt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(qc,"AttachmentCh\
ip");var ai=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Ny=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Ry=new WeakMap;function xo(e,t){let n=t?t.join(","):"plain",r=Ry.get(e);if(r||(r=new Map,Ry.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Ny.has(p)){let m=d[Ny.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(xo,"paintSheet");function Af(e){return e<16?0:e/2-8}s(Af,"spriteOriginX");function Rr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=Af(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(x+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Rr,"drawSpriteFrame");function Wc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Wc,"spriteAnimations");function li(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(li,"spriteFrameMs");function _a({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Zr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(yo,{animate:n==="lg",loaded:i})})}s(_a,"AssetThumb");function Ef(e,t){let[n,r]=R(0);return Tu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Ef,"useSpriteTick");function jC({loaded:e,
animate:t=!1}){let n=I(null),r=ss(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Ef(!!l,li(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return de(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=m*x;h.width!==y&&(h.width=y),
h.height!==b&&(h.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=xo(r,o.palette??null);d?.length?Rr(g,S,d,{flip:u,height:m,left:0,scale:x,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*x,m*x)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(jC,"SpriteImage");function yo({
loaded:e,animate:t=!1}){return e.sprite?a(jC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(yo,"SheetFrame");function ci({asset:e}){let{state:t,asset:n}=Wt(e.path,e.version);return t===
"ok"?a(yo,{loaded:n}):null}s(ci,"AssetImage");function By({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(_a,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
By,"AssetStrip");var Sf=new WeakMap;function ss(e,t=null){let[n,r]=R(()=>(t&&Sf.get(t))??null);return _(()=>{let o=(t&&Sf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&Sf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(ss,"useImage");function My({image:e,frame:t,scale:n}){let r=I(null);return de(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(My,"FrameCanvas");var $c={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Py=/(^|\s)@([^\s@]{0,40})$/;function Ty({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(qC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:$c[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ke} draws them.`}):null]})}s(Ty,"MentionPicker");function di(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return we(Hm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(di,"useProjectAssets");function qC({asset:e}){let{state:t,
asset:n}=Wt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(yo,{loaded:n}):null})}s(qC,"AssetTile");function Hc(e,t,n=""){let r=co.get(),o=r[e];co.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Hc,"attachToBuild");function _y({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:S,setAttachments:w,submit:A}=Ky(g,x,p),[k,v]=R(
null),[E,N]=R(0),C=oe(co)[c??""]??null,K=I(null),M=di(k&&p?p.id:null,k?"open":"closed"),U=(k?.query??"").toLowerCase(),P=Array.isArray(M)?M.filter(D=>!U||String(D.name).toLowerCase().includes(U)||String(
D.file??"").toLowerCase().includes(U)).slice(0,8):M===!1?[]:null;_(()=>{C&&!C.used&&(co.set({...co.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&w(D=>Op(D,C.attach)),C.text&&b(D=>D.trim()?`${D.trimEnd()}\

${C.text}`:C.text),ai(()=>K.current?.focus?.()))},[C?.seq,c]),de(()=>{let D=K.current;D&&(D.style.height="auto",D.style.height=`${Math.min(D.scrollHeight,200)}px`)},[y]),de(()=>{n&&v(null)},[n]);let B=s(
(D,q)=>{let $=p?Py.exec(D.slice(0,q??D.length)):null;$?(v({start:(q??D.length)-$[2].length-1,query:$[2]}),N(0)):v(null)},"track"),T=s(D=>{if(!D||!k||t)return;let q=K.current,$=q?.selectionStart??y.length,
W=`${y.slice(0,k.start)}${y.slice($)}`.replace(/^\s+$/,"");b(W),w(ae=>Op(ae,[{path:D.path,name:D.name}])),v(null),ai(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),z=s(()=>{let D=K.
current,q=D?.selectionStart??y.length,$=y.slice(0,q),W=$&&!/\s$/.test($)?" @":"@",ae=`${$}${W}${y.slice(q)}`;b(ae),v({start:q+W.length-1,query:""}),N(0),ai(()=>{D?.focus?.(),D?.setSelectionRange?.(q+W.
length,q+W.length)})},"openPicker"),G=s(async()=>{!y.trim()&&!S.length||t||r||(v(null),await A(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Dt,{label:`Stop ${Ke}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(Ty,{index:E,items:P,onHover:N,onPick:T,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(D=>a(qc,{item:D,disabled:t,onRemove:s(q=>w($=>$.filter(W=>ao(W)!==ao(q))),"onRemove")},ao(D)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>v(null),
"onBlur"),onChange:s(D=>{b(D.target.value),t||B(D.target.value,D.target.selectionStart)},"onChange"),onKeyDown:s(D=>{if(!t&&k&&p){let q=P?.length??0;if(D.key==="Escape"){D.preventDefault(),v(null);return}
if(q&&(D.key==="ArrowDown"||D.key==="ArrowUp")){D.preventDefault(),N($=>($+(D.key==="ArrowDown"?1:q-1))%q);return}if(q&&(D.key==="Enter"||D.key==="Tab")&&!D.shiftKey){D.preventDefault(),T(P[Math.min(E,
q-1)]);return}}D.key==="Enter"&&!D.shiftKey&&!D.nativeEvent?.isComposing&&(D.preventDefault(),G())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Dt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:z,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Dt,{label:`Stop ${Ke}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:G,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(_y,"BuildComposer");var WC="Quicker replies. Uses more of your plan";function Iy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=lr(e),l=cr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:vt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...pa(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Iy,"EffortColumn");function Dy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],WC]].map(([c,d,u,p],m)=>a("button",{...pa(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ke} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s(Dy,"SpeedBar");var $C=560,HC=500,YC=440;function VC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(VC,"panelArea");function Oy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:x=!1}){let[y,b]=R(!1),[S,w]=Ii(e),A=I(null),k=I(null),v=i?.data,E=fe(()=>zo(v),[v]),N=x?null:v,
C={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=fe(()=>qr(E),[E]),M=zi(E,C.provider),U=M?.
slug??C.provider,P=!!(v&&C.provider&&!M&&Array.isArray(v.providers)),B=x&&!i?.isError&&!i?.isPending&&!C.model&&E.length>0,T=M?.capabilities?.[C.model]??null,z=Di(E,S,M?.slug),G=!z.needle&&z.activeTab===
U&&Wr(U,T),D=C.model?vt(C.model).name:"Default model",[q,$]=R(null),W=!!(q&&q.width<HC),ae=!!(q&&q.width<YC);de(()=>{if(!y||!A.current?.getBoundingClientRect){$(null);return}let re=s(()=>{if(!A.current)
return null;let ge=A.current.getBoundingClientRect().left,{start:pe,end:L,clip:Z}=VC(A.current),se=Math.min($C,L-pe-24),Re=Math.max(pe+12-ge,Math.min(0,L-12-ge-se));return $(Se=>Se&&Se.left===Re&&Se.width===
se?Se:{left:Re,width:se}),Z},"measure"),ee=re(),ne=ee?Kt(re,ee):null;return window.addEventListener("resize",re),()=>{ne?.(),window.removeEventListener("resize",re)}},[y]),xr(y,A,()=>b(!1),{event:"mou\
sedown",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(z.openTab(null),ai(()=>k.current?.focus?.()))},[y]),_(()=>{o&&b(!0)},[o?.message]);let Y=s(re=>{b(!1),!m&&(x||re.model!==C.model||re.provider!==
U)&&l(Ns(C.fast,re),re)},"choose"),V=s(()=>b(!1),"close");return f("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:A,children:[B&&f("span",{className:"cs-b-model-warning",children:[a(O,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:C.model?`${C.model} · ${M?.name??C.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[P?a(O,{name:"war\
ning",size:12}):a(cn,{className:"cs-b-mp-mark",letters:K.get(M?.slug)??pu(U),slug:U}),a("span",{className:"cs-b-mp-name",children:P?`${C.provider} is signed out`:D}),P?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Oo(C.effort)}),!P&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ke} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${W?" narrow":""}${ae?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(Oi,{browse:z,failed:i?.isError,known:!!v,marks:K,narrow:W,onChoose:Y,onConnect:Ks(V),onStar:w,picked:s(re=>re.model===C.model&&re.provider===U,"picked"),providers:E,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Iy,{caps:T,disabled:m||h,narrow:W,onEffort:c,shown:C})]}),a(Dy,{disabled:m||!!o,fast:C.fast,held:r,narrow:W,
onFast:s(re=>d(re,{model:C.model,provider:C.provider}),"onFast"),onManage:Ks(V),speed:G})]}):null]})}s(Oy,"ModelPicker");function Gy({ctx:e,stored:t,chat:n,disabled:r}){let o=Fo(n?.runtime??null,!!n?.
runtime);return a(Oy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Qb(t),"onCancelConfirm"),onConfirm:s(
()=>{kr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{wc(t,{effort:i})},"onEffort"),onFast:s(i=>{wc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{wc(t,{...i,fastOk:Wr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(Gy,"ChatModelPicker");function Cf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Oy,{ctx:e,draft:!0,disabled:i,effortLocked:!Ui(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Cf,"DraftModelPicker");var Kf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var Ly=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Nf=s((e,t,n="a file")=>r=>{let o=Nt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
QC={music:"music",sound:"sound","music sound":"music and sound"},JC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?QC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),XC={...Kf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:JC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Ly(e)} guide`,`Read the ${Ly(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Nf("Writing","Wro\
te"),patch:Nf("Editing","Edited"),read_file:Nf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Nt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Fy=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Kf))t===null&&Fy.add(e);var Rf=new Set(["rom_build","web_build","web_preview","present_game"]),Bf=/\.(png|gif|jpe?g|webp)$/i,
Tt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Yc(e=!1){let t=new Set;return n=>{let r=Tt(n.name);return Fy.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(Yc,"stepFilter");function Vt(e){let t=Tt(e.name),n=XC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Vt,"stepWords");function zy(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(Tt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(zy,"stepDetail");function Uy(e,t){return typeof e!="string"||!Bf.test(e)?null:si(e)?e.replace(/^file:\/\//,""):ii(t,e)}s(Uy,"image\
Path");function jy(e,t){return e.state!=="done"||!Tt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Uy(n,t)).filter(n=>n&&Br(n)==="Playtest frame")}s(jy,"capturedFrames");function qy(e,t){
let n=[],r=s(o=>{let i=Uy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(qy,"stepImages");function Br(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Br,"assetKind");var ZC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Wy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(ZC)){let i=o[2].trim().replace(/^file:\/\//,""),l=si(i)?
i:ii(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Wy,"replySegments");function Ia(e,t){return e.flatMap(n=>Wy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Br(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ia,"replyAssets");function eK({asset:e,line:t,onOpen:n,featured:r}){let o=al(),{state:i,code:l,asset:c}=Zr(e.path,e.version);if(i==="none")return Ki?a(Ki,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(yo,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(eK,"ReplyImage");var Cn=Ur(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Wy(e.text,t),i=Ia(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(eK,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(Ki?a(Ki,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Qc=Bt(!1),ui=Bt({aside:null,tail:null}),Vc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],wo=Object.fromEntries(Vc),pi=["style","title","cover"],Jc="Approved: ",tK=new RegExp(`^${Jc}(${Vc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),$y=s(e=>tK.test(e),"isApproval");function nK(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(nK,"planStep");var rK=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Hy({plan:e,work:t,onWork:n}){let r=Vc.findIndex(([o])=>o===nK(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Vc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(Hy,"PlanTrack");function oK(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(oK,"sections");function Yy({plan:e}){let t=pi.map(
n=>[n,e.approved.includes(n)?rK(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...oK(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:wo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Ke}`})]})]})}s(Yy,"PlanSheet");function Mr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Mr,"deriveTurns");function Da(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=[],u=Yc(e.items.some(E=>E.kind==="clarify"));for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",
item:E});else if(E.kind==="tools")for(let N of E.tools){let C=Tt(N.name),K=C==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(l=K,c=N.info?.reportedAt??N.finishedAt??N.startedAt??
null),Rf.has(C)&&d.push(N),u(N)&&n.push({type:"step",tool:N})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&
(i=E);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let m=n.findIndex(E=>E.type!=="text"),h=m===-1||m>=p?p:m,g=Math.max(h,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),x=n.slice(0,h),y=n.
slice(g,p),b=[...n.slice(h,g),...n.slice(p)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),S=b.filter(E=>E.type==="step").map(E=>E.tool),w=[],A=[];for(let E of S){let N=jy(E,t),C=new Map;for(let K of qy(
E,t)){let M=w.findIndex(B=>B.path===K),U=iK.test(Tt(E.name))&&(M===-1||w[M].looked);M!==-1&&w.splice(M,1);let P={path:K,version:E.id,kind:Br(K),step:Vt(E)[1],at:E.startedAt??null,looked:U};w.push(P),C.
set(K,P),!N.length&&!U&&P.kind==="Playtest frame"&&A.push(P)}for(let K of N)A.push(C.get(K))}let k=d[d.length-1]??null,v=[...S].reverse().find(E=>Tt(E.name)==="present_game"&&E.state==="done")??null;return{
intro:x.map(E=>E.item),outro:y.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:b,steps:S,prompts:r,errors:o,end:i,assets:w,frames:A,built:d.some(E=>E.state==="done"),buildFailed:k?.
state==="failed"?k.info?.error??"The build failed.":null,buildState:Pf(Mf(e)),report:l,reportAt:c,note:v?.info?.note??null,delivery:v?.args?.unfinished?null:v?.info?.delivery??null,unfinished:zp(l?.unfinished,
v?.info?.unfinished),running:S.find(E=>E.state==="running")??null}}s(Da,"turnParts");var sK=new Set(["rom_build","web_build"]);function Mf(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.
tools)sK.has(Tt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(Mf,"lastCompile");function Pf(e){return e?e.state==="done"?"built":e.state:null}s(Pf,"compileState");function Vy(e){
return Tt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(Vy,"isGameBuild");function Xc(e){let t=[];return e.forEach((n,r)=>{let o=Mf(n),i=Pf(o);if(!i)return;let l=null,c=null,d=null,
u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Tt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Tt(g.name)==="prese\
nt_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let x of g.state==="failed"?[]:g.info?.images??[])Br(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.
user?.text??"").trim(),m=$y(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!zp(l?.unfinished,c),buildRef:Vy(o)?o.info?.buildRef??
null:null,resultCall:Vy(o)?o.resultCall??null:null,thumb:u})}),t}s(Xc,"buildHistory");function Qy(e){let t=Pf(Mf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Rf.has(Tt(r.name))))}s(Qy,"turnBuilt");var iK=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Zc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ia(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(Zc,"madeAssets");var aK={failed:"error",stopped:"debug-stop",unknown:"question"},lK=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),is=Ur(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Vt(t),d=t.state==="running",u=zy(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:aK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Tt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(By,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Ps(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),lK);var cK=[];function Jy(e,t){let n=[],r=Yc(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(l=>a(is,{assets:cK,tool:l},l.id))},`s${n.length}`)),o=[])},"endRun");for(let l of e)
l.kind==="assistant"?(i(),n.push(a(Cn,{featuredPaths:[],item:l,onOpenAsset:null,root:t},`a${n.length}`))):l.kind==="tools"&&o.push(...l.tools.filter(r));return i(),n}s(Jy,"workBlocks");var dK=s(e=>e.name===lo&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Zy=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(dK):[]),"spawnSteps"),ed=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Xy=s((e,t)=>!!ed(e)&&ed(e).slice(0,400)===ed(t).slice(0,400),"sameGoal");function e0(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:ed(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(e0,"helperOf");function uK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let x=i?.refused.find(E=>E.index===g)??null,y=i?.results.find(E=>E.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",w=s(E=>b?E.id===b:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?Xy(E.goal,S):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&Xy(E.goal,S)),"matc\
hes"),A=x?null:t.find(E=>!n.has(E.id)&&w(E))??null;A&&n.add(A.id);let k=i?fc(o,i,g):null,v={delegationId:u,callId:p,index:g,goal:S};m.push(e0(`${e.id}:${g}`,g,S,{found:A,task:k,result:y,id:b,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(uK,"spawnHelpers");function pK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(pK,"noticedHelper");function fK(e){let t=e.flatMap(Zy).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(fK,"namedIds");function td(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:fK(e),notices:pc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=Zy(d).reverse().map(p=>uK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>e0(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:pK(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
td,"helperGroups");var mK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function nd(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&mK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(nd,"findHelper");function t0(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(t0,
"withoutHelperSteps");var hK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function gK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return hK.find(([l])=>l.test(i))?.[1]??null}s(gK,"helperProvider");var bK=s(()=>null,"NO\
NE"),Oa=Bt(bK);function rd(e){let n=Fo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return fe(()=>{let i={model:r,provider:o};return l=>gK(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(rd,"useHelperProviders");var n0=s(e=>et(Oa)(e),"useHelperProvider");var od={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function r0({name:e,text:t},n){let r=Vt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Nt(t))?`${r} · ${t}`:r}s(r0,"toolLine");function o0(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?r0(t,!t.done):t?.text??""}s(o0,"helperLine");function s0(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>r0(n,t&&r===e.tail.length-1))}s(s0,"helperTail");function vo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(vo,"helperElapsed");function i0(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>vo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&vo(l,t)!=null?l.startedAt+vo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(i0,"groupElapsed");var fi=s(e=>e==null?"":Ps(e),"elapsedWords");function Ga({status:e,model:t=null}){let n=n0(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(cn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Ga,"HelperAvatar");function xK({helper:e,now:t}){let n=vo(e,t),r=s0(e),o=[e.model?["Model",vt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",fi(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(xK,"HelperCard");function a0({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=o0(e),time:c=null}){let[d,u]=R(!1),p=od[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Ga,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??fi(vo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(xK,{helper:e,now:t}):null]})}s(a0,"HelperRow");function yK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(yK,"Summary");function l0({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=Rn(i),c=e.
map(d=>a(a0,{helper:d,now:l,onOpen:s(()=>qp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Ga,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(yK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:fi(i0(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(l0,"HelperGroup");function c0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(a0,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>qp(n,e.helper):null,time:Ts(t),title:o})})}s(c0,"HelperNotice");function d0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await vc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(d0,"HelperWaiting");var u0="buildHelperWidth",sd=320,h0=420,p0=16,f0=s(e=>Number.isInteger(e)&&e>=sd?e:null,"saved"),m0=s((e,t)=>Math.round(Math.max(sd,Math.min(e,t-h0))),"fitWidth");function g0(e){let[t,n]=R(()=>f0(Ge(e,
u0))),r=_e((o,i=!0)=>{let l=f0(o);n(l),i&&Me(e,u0,l)},[]);return[t,r]}s(g0,"useHelperWidth");var b0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function wK(e){let[t,n]=R({now:null,max:null});return de(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(sd,i.clientWidth-h0);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Kt(l,o,i)},[]),t}s(wK,"useBounds");function x0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),l=wK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":sd,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?p0:u.key==="ArrowRight"?-p0:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=m0(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=m0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(x0,"PanelEdge");var vK=2500,kK=10;function AK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<kK;h++){let g=await Xb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Ee(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
vK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(AK,"useHelperTranscript");function y0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=et(pn),l=e?.items,c=e?.helpers,d=fe(()=>Mr(
l??[]),[l]),u=fe(()=>nd(td(d,c),n),[d,c,n]),p=u?.status==="working",m=Rn(p),h=rd(e),g=AK(t,e?.runtime??null,u?.id??null,p),x=fe(()=>Ar(g,p).filter(A=>A.kind!=="user"),[g,p]),y=I(null),b=I(!0);if(de(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),_(()=>{u||xc()},[u]),!u)return null;let S=od[u.status],w=fi(vo(u,m));return a(Oa.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(x0,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Ga,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${vt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:xc,type:"button",children:a(O,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;b.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Jy(x,i),!p&&u.summary&&!x.some(A=>A.kind==="assistant")?a(Cn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Ga,{model:u.model,status:u.status}),a("span",{children:[S,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{vc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:xc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(y0,"HelperPanel");function id(e,t){let n=et(pn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return we(Wm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(id,"useAssetInfo");function w0(e,t){let n=et(pn),r=rp(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>np(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(w0,"useImages");var Tf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],SK=["Right","Left","Up","Down"],EK=/^(.*?)\s*\b(right|left|up|down)$/i,ad=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function v0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Tf.some(([u])=>u===d.kind)).map(d=>i(ad(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Tf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(v0,"pieceSections");function ld(e){let t=[];for(let n of e){let r=n.name.match(EK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(ld,"spriteStates");var cd=s(e=>SK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),mi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function k0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(k0,"livelyState");var A0=s(e=>Tf.find(([t])=>t===e)?.[1]??null,"sectionName");function S0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(S0,"isCurrent");var as=Bt(()=>{}),E0=[1,2,3,4,6,8,12,16],dd=s(e=>E0.find(t=>t>e)??16,"zoomIn"),ud=s(e=>[...E0].reverse().find(t=>t<e)??1,"zoomOut");function C0(e){let[t,n]=R({width:0,height:0});return de(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Kt(o,r)},[]),t}s(C0,"useBoxSize");function K0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(K0,"fitScale");function N0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(My,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(N0,"ImageStage");function hi({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return de(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let x=xo(e,i);l&&(m.globalAlpha=.28,Rr(m,x,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Rr(m,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(hi,"SpriteFrameCanvas");function CK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(ud(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(dd(e)),"onClick"),type:"button",children:"+"})]})}s(CK,
"ZoomControl");function R0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=I(null);return _(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?dd(o):ud(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(CK,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ke} is working on it`})]}):null]})}s(R0,"StageViewport");function ls(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(ls,"useInList");function KK({piece:e}){let{asset:t}=Wt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Nt(e.path)})}s(KK,"PieceName");function _f({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(ci,{asset:e}):null})}s(_f,"PieceThumb");function NK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=ls();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(_f,{near:l||
t,piece:e}),l||t?a(KK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Nt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(NK,"P\
ieceRow");function RK({sprite:e,state:t,position:n}){let r=mi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(hi,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(RK,"StateRow");function B0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
NK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(RK,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(B0,"PieceList");var If=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],BK=["all","new","noted"],MK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],M0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),P0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function PK(e,t,n){let r=(e||[]).filter(o=>If.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(If.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(PK,"artFilters");function T0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(T0,"artMarks");function TK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:MK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(TK,"ArtRail");function _0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=ls(),l=et(as),c=ad(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(ci,{asset:c}):null,...T0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(_0,"ArtTile");function _K({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=mi(e,cd(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(hi,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(_K,"StateTile");function IK({asset:e,awake:t}){let n=et(as),r=ad(e),
[o,i]=R(t);t&&!o&&i(!0);let l=id(o?e.path:null,e.modifiedAt),{asset:c}=Wt(t?r.path:null,r.version),d=ss(c?.dataUrl,c),u=l?.sprite??null,p=fe(()=>ld(Wc(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),h=Ef(m,li(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(_K,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},x)):a(_0,{asset:e,awake:t})})}s(IK,"SpriteSet");function DK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=ls();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...T0({fresh:n,noted:r})]},"name"),i?a(IK,{asset:e,awake:t},"states"):null]})}s(DK,"SpriteRow");function I0({game:e,notes:t,
since:n}){let r=di(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=ls(()=>null),d=I(null),u=PK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(TK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:If.
flatMap(([h,g])=>{let x=u[o].filter(y=>y.kind===h);return x.length?[BK.includes(o)?a("small",{children:g},`h:${h}`):null,...x.map(y=>a(h==="sprite"?DK:_0,m(y),y.path))]:[]})})]}):null]})}s(I0,"ArtCard");function D0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(D0,"Screen");function Jn(e,t=!1){return!!(e?.webExport&&Ol(e)||t&&e?.rom)}s(Jn,"canPlayInBuild");function OK({game:e}){let[t,n]=fr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(D0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(OK,"PlayScreen");function cs({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(OK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(cs,"PlayCard");var GK={done:"Done",now:"Building",next:"Next"};function LK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Vt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(LK,"doing");function FK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(qo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Jn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Jr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(FK,"Ready");function O0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(FK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:LK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:GK[u.state]})]},p))})]})}s(O0,"BuildProgress");var zK={...ta,"D-pad":["←","↑","↓","→"]},UK="ABCDEFGHIJKL",G0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),L0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function jK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:G0(zK[t.button]??[])}),a("td",{children:G0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(jK,"Controls");function qK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),L0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?L0("Controls",a(jK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(qK,"BriefCard");function WK({stage:e,option:t}){return e==="cover"?a(Ft,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(WK,"Picture");function $K({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:wo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(WK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:UK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s($K,"OptionsCard");function HK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${wo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),wo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(HK,"SkipDialog");function F0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:wo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(HK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(F0,"ReviewBar");function Df({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Df,"LevelCard");function z0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(qK,{brief:c}):null:l==="art"?a(I0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(Df,{tuning:c.tuning}):null:c.options?.length?a($K,{onPick:pi.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(z0,"StageCard");function U0({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(U0,"PlanTail");var YK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function j0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=I(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(YK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(j0,"QuestionForm");function VK(e,t,n){let r=pi.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${wo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Jc}${o}. Skip the rest of the reviews and build the\
 game.`:`${Jc}${o}.`}s(VK,"approvalMessage");var QK=150;function JK(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=fe(()=>({key:i,seq:0}),[i]),c=I(null);de(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?Hn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},QK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(JK,"usePlan");function q0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=JK(u,p,u&&p?r?.items?.length??0:0),[g,x]=R(!1),[y,b]=R(
null),[S,w]=R({}),A=m?.shown??null;_(()=>{b(null),w({})},[A]),_(()=>{u&&!p&&c()},[p]);let k=m,v=k&&pi.includes(A)?k.cards[A]?.options??[]:[],E=!!(k&&A)&&!p,N=Object.keys(S).length,C=E&&A==="art",K=E&&
A==="level"?k.cards.level?.tuning??[]:null,M=fe(()=>K?.length?a(Df,{tuning:K}):null,[K]),U=k&&E&&!k.building?P0(r?.items):null,P=fe(()=>{if(!k)return null;let z=null;return k.building?z=a(O0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&K?.length)&&(z=a(z0,{game:t,notes:S,onPick:b,pick:y,plan:k,since:U})),z?a(U0,{children:z},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,E,l,K,S,y,U,A]),B=fe(()=>({aside:M,tail:P}),[M,P]);if(!k)return null;let T=s(async z=>{let G=await Hn({action:"approve",...u,pick:y,rest:z,review:k.review,stage:A}).catch(()=>null);G?.ok?o(VK(k,y,z)):
F.notify({kind:"error",message:G?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(j0,{onSend:s(z=>{o(z)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:C?S:null,onNotes:C?w:null,placeholder:E?"Or say what to change…":null,review:E?a(F0,{notes:N,onApprove:s(z=>{T(z)},"onApprove"),onNotes:s(()=>{o(M0(S)),w({})},"onNotes"),plan:k,ready:!v.
length||y!=null}):null,sheet:a(Yy,{plan:k}),track:a(Hy,{onWork:s(()=>x(!g),"onWork"),plan:k,work:g}),quiet:!g,view:B}}s(q0,"usePlanSession");var XK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Of(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Of,"targetKind");function pd(e,t){let n=Of(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":XK[n]??"Part of the screen"}s(pd,"targetLabel");function W0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(W0,"targetRect");function $0(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:_e((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(At.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(At.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(At.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(At.MARK_REMOVE,{id:o}),"remove")}}s($0,"useA\
nnotate");function H0(e){let t=W0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(H0,"markPosition");function ZK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Of(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(ZK,"markDetail");async function Y0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await ur(t,d.image)),!!l())){if(!i()){c(p);return}eN({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(Y0,"sendMarks");function eN({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${pd(p.
name,p.role)}`,image:p.image,detail:ZK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Hc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(eN,"attachMarks");function Gf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=I(null),u=I(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return xr(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector($s)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):Xl(m,m.currentTarget,$s),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(O,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(O,{name:"check",size:12}):null]},m.id))}):null]})}s(Gf,"BarMenu");function Xn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Xn,"BarButton");function V0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:g,onClose:x}){let y=o.find(b=>b.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
Gf,{icon:"symbol-color",items:o.map(b=>({id:b.id,label:b.name,swatch:b.swatch,checked:b.id===y.id})),label:"Chromatic finish",onPick:s(b=>r({finish:b}),"onPick"),text:y.name}):null,a(Xn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Xn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ke}`,onClick:p}),a(Xn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Xn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Xn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Gf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Hr.map(b=>({id:b,checked:n.scale===b,disabled:!l.includes(b),label:Tl(b)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ke}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(b=>{Hr.includes(b)?r({scale:b}):b==="ask"?u():h(b)},"onPick")}),a(Xn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Xn,{icon:"close",label:"\
Close the game",local:!0,onClick:x})]})}s(V0,"ControlBar");function Q0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Xn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Xn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(Q0,"AnnotateBar");function tN({mark:e,onColor:t}){let n=I(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(tN,"Colors");function nN({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:pd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:H0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(tN,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(nN,"MarkCard");function J0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(nN,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ke}. Change its colours here to try them on the frozen frame.`})]})}s(
J0,"AnnotatePanel");var rN=12,X0=s(e=>String(e).trim().toLowerCase(),"keyOf"),oN={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Z0={failed:0,untested:1,review:1,todo:2};function sN(e){
let t=s((o,i)=>(o??[]).map(l=>({key:X0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${X0(o.id)}`,text:wa(o),state:oN[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>Z0[o.state]-Z0[i.state])}s(sN,"reportChecks");var Lf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function ew(e,t,n={}){
let r=n[t]??Lf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of sN(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(ew,"checklist");function tw(e,t,n,r){let o=e[t]??Lf(),i={...o.ticks};return r?i[n]=!0:delete i[n],rw(
{...e,[t]:{...o,ticks:i}})}s(tw,"withTick");function nw(e,t,n,r){let o=e[t]??Lf(),i={...o.ticks};return delete i[n],rw({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(nw,"withReport");function rw(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,rN).map(n=>[n,e[n]]))}s(rw,"trim");function ow(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(ow,"promptFor");function sw(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(sw,"messageFor");var iw="playtest",iN=40,aw=s(e=>{let t=e.storage.get(iw,null);return t&&typeof t=="object"?t:{}},"readAll"),Pr=new Map,Ff=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function lw(e,t,n){for(let[
r,o]of[...Pr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Pr.delete(r),Pr.set(Ff(e,t,n,d,u),o))}}s(lw,"bindPlaytest");function aN(e){let t=Pr.get(e)??ye({entries:[],sending:!1});return Pr.delete(
e),Pr.set(e,t),Pr.size>6&&Pr.delete(Pr.keys().next().value),t}s(aN,"sessionFor");function lN(e,t,n,r){let o=aw(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?tw(i,n,c.key,!0):nw(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(iw,Object.fromEntries([...l.slice(-(iN-1)),[t,i]]))}s(lN,"remember");function cw({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>aN(o)),{entries:u,sending:p}=oe(d),m=I(!1);_(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,w])=>w).filter(w=>w.text.trim()),g=aw(e)[t.id],
x=fe(()=>ew(r,n,n?g:{}),[r,n,g]),y=x.filter(w=>["fixed","failed","untested","review"].includes(w.state)),b=s((w,A)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);A?v.set(w,A):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,A=s(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[N,C]of h.entries()){if(!C.image)continue;if(!A())return!1;let{path:K,failure:M}=await ur(t,C.image);if(!K)return F.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let U="F\
rame "+(N+1);k.push({path:K,name:U,image:C.image,detail:U+" for item "+(N+1)+": "+K})}if(!A())return!1;let v=sw(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&lN(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:S}}s(cw,"usePlaytest");var La=s((e,t)=>({x:Math.max(0,Math.min(Uo-1,Math.floor(e))),y:Math.max(0,Math.min(Nn-1,Math.floor(t)))}),"position");function zf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Uo*100+"%",top:(e.y+.5)/Nn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(zf,"Pin");function dw({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??La(80,72);r(La(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??La(80,72):La(Uo*(c.clientX-d.left)/d.width,Nn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(zf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:La(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(dw,"PinEditor");var Zn={key:null,text:"Report issue"},uw={text:"",image:"",pin:null},cN=s(e=>e.state!=="done"&&e.state!=="reported","available");function pw({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(zf,{point:e.pin})]}):null}s(pw,"Thumbnail");function dN({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(He,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(pw,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Zn),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s(dN,"Review");function uN({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(cN(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(uN,"CheckList");function fw(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:x,update:y,send:b,sending:S}=cw(e),[w,A]=R("question"),[k,v]=R(null),[E,N]=R(!1),C=I(null),[K,M]=R(!1),U=I(null),P=I(null),B=x.filter(le=>!h.get(le.key)?.text.trim()),T=k??B[0]??
x[0]??Zn,z=T===Zn,G=h.get(T.key)??uw,D=z?{text:Zn.text,replies:[]}:ow(T,o),q=w==="review"&&m.length>0,$=w==="list"||!q&&!k&&!x.length&&g.length>0,W=x.findIndex(le=>le.key===T.key),ae=!E&&!z&&x.slice(W+
1).find(le=>!h.get(le.key)?.text.trim()),Y=m.length,V=S||K,re=c&&z&&!$&&!q;de(()=>{re&&(C.current=h.get(null))},[re]);let ee=s((le,ce=!1)=>{v(le),N(ce),A("question"),d(!0)},"select"),ne=s(()=>{A("revi\
ew"),d(!0)},"showReview"),ge=s(le=>{v(T);let ce={item:z?null:T,question:D.text,...G,...le},be=ce.choice==="Other"?"":ce.choice;ce.text=[be,ce.note?.trim()].filter(Boolean).join(" · "),y(T.key,ce)},"c\
hange"),pe=s(()=>{ae?ee(ae):Y?ne():(v(null),d(!1))},"next"),L=s(async(le,ce=T)=>{let be=u.current,We=h.get(ce.key);M(!0);try{let Je=le&&We?.image||await t.snap();if(!be||u.current!==be)return;if(!Je){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Ie=s(X=>y(ce.key,{...uw,item:ce===Zn?null:ce,question:ce===Zn?Zn.text:D.text,...We,image:Je,pin:X}),"apply");v(ce),
le?l({image:Je,pin:We?.pin,apply:Ie}):Ie(null)}finally{M(!1)}},"capture"),Z=s(()=>{ee(Zn),n&&!h.get(null)?.image&&L(!1,Zn)},"reportIssue"),se=s(()=>{y(null,C.current),v(null),E?ne():d(!1)},"cancelIssu\
e"),Re=s(async()=>{await b()&&(v(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!P.current)return;let le=P.current,ce=le.closest(".cs-ip"),be=le.closest(".cs-b-tx"),We=ce.offsetHeight;return Kt(Je=>{
let Ie=ce.offsetHeight-We;if(We=ce.offsetHeight,!Je.some(X=>X.target===le)){if(Ie<=0)return;let X=le.getBoundingClientRect(),xe=be.getBoundingClientRect();if(X.top-Ie>=xe.bottom||X.bottom-Ie<=xe.top)return}
le.scrollIntoView?.({block:"nearest"})},le,ce)},[c]);let Se=z||G.choice==="Other"||G.addNote||G.image||E;_(()=>{c&&Se&&!V&&!q&&!$&&U.current?.focus()},[c,Se,V,q,$,T.key]);let Ze=Y?f("button",{type:"bu\
tton",className:"cs-b-link",onClick:ne,children:[a(O,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b\
-pm-btn","aria-label":"Playtest",onClick:()=>ee(null),children:[a(O,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Ze,f("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:Z,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let te=s(()=>{B.length?ee(B[0]):g.length?A("list"):d(!1)},"back"),he=s(le=>{y(le.item?.key??null,null),Y===1&&ee(le.item??Zn)},"remove");return f("fieldset",{ref:P,className:"cs-pt-panel",disabled:V,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":$?"All checks":z?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!$&&!q&&W>=0?f("span",{className:"cs-pt-progress",children:[W+1," of ",x.length]}):null,a("span",{className:"cs-grow"}),!q&&!$&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,q?null:Ze,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),q?a(dN,{answers:m,edit:le=>ee(le,!0),remove:he,send:Re,enabled:p,back:te}):$?a(uN,{items:g,choose:le=>ee(le)}):f(He,{children:[z?null:f(He,{children:[a("div",{className:"c\
s-pt-question",children:D.text}),a("div",{className:"cs-pt-row",children:[...D.replies,"Other"].map((le,ce)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===le,onClick:()=>ge(
{choice:le,outcome:le==="Other"?null:ce===0?"works":"issue"}),children:le},le))})]}),Se?f("div",{className:"cs-pt-entry",children:[a(pw,{answer:G}),a("textarea",{ref:U,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:le=>ge({note:le.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>ge({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
L(!0)},children:[a(O,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{L(!1)},
children:a(O,{name:"device-camera",size:14})}),!Se&&G.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>ge({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),z?a("button",{type:"button",className:"cs-ip-btn",onClick:se,children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:pe,children:"Skip"}),G.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:pe,children:[ae?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}s(fw,"PlaytestPanel");var pN=["Left","Up","Down","Right"],fN=["A","B","Start","Select"];function mN(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of pN){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===ta[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...fN.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(mN,"rows");function mw({controls:e,bindings:t=ta,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===qt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
qt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),mN(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(mw,"PcControls");async function hN({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await ur(e,n);o()&&(i?Hc(t,[{key:i,path:i,name:"this frame"}],r):(Xs(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(hN,"attachFrame");async function hw({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await hN({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(hw,"askAboutMoment");var gN=300,bN=220,gw=176,Uf=16,xN=40,yN=760,wN=.74;function vN(e,t,n){let[r,o]=R({width:0,height:Nn});return de(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:wN));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),x=c.clientHeight-g-h-2*Uf-xN,y=Math.min(m,3*Nn);m=Math.max(y,Math.min(x,4*Nn))}o({width:i.clientWidth,height:m})},"measure"),p=Kt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(vN,"useRoom");function kN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(kN,"useFullScreen");function gi({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:l,onSend:c,
onClose:d,onFrame:u}){let p=`build:${t.id}`,m=oe(jt),h=m===p,g=et(wl);_(()=>{(m===null||m==="page")&&Lt(p)},[m,p]),_(()=>()=>wn(p),[p]);let[x,y]=R(0),[b,S]=Yi(e),w=g(),A=et(Fs)&&w,{key:k,actionsReady:v,
canUseBackend:E}=et(hr),{player:N,opened:C}=$o({scope:"build",id:t.id,reload:x,game:t,queryFn:vl(t.id,g),enabled:h,canRequest:w,followBuild:!0,target:k}),K=I(null),M=I(null),U=_e(Fe=>{M.current=Fe,u(Fe)},
[u]),P=I(null),B=`${C}:${N.data?.buildId??N.data?.romSha256}`,T=h&&N.data?.url?`${B}:${N.data.url}`:null,z=I([]);_(()=>{let Fe=z.current.filter(Te=>Te.frame===M.current);if(z.current=A?[]:Fe,A)for(let Te of Fe)
Te.submit()},[T,A]);let[G,D]=R(null),q=G&&G.frame===T&&h?G:null,$=jn({ctx:e,frameKey:T,frameRef:M,scopeRef:K,visible:h&&!q}),W=$0($),{aside:ae}=et(ui),[Y,V]=R(()=>!ae&&b.panel),[re,ee]=R(!1),ne=Y&&!q&&
!W.active,ge=vN(K,ne,b.view),pe=kN(P),L=!!ae&&!W.active&&!Y,Z=ge.width<(W.active?yN:gw+320+2*Uf),se=Ff(k,t.id,n,i?.n,N.data?.buildId??N.data?.romSha256),Re=I(b.panel);_(()=>{Re.current!==b.panel&&(Re.
current=b.panel,V(b.panel))},[b.panel]),_(()=>D(null),[T,se]),_(()=>{if(!W.active)return;let Fe=s(Te=>{Te.key==="Escape"&&!Te.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.
addEventListener("keydown",Fe),()=>window.removeEventListener("keydown",Fe)},[W.active]);let Se=N.data?.skins??[],Ze=I(null),te=s(Fe=>Se.some(Te=>Te.id===Fe),"has"),he=Ze.current?.frame===T?Ze.current.
id:null,le=te(b.finish)?b.finish:he??N.data?.skin??"";te(le)&&(Ze.current={frame:T,id:le});let ce=fe(()=>`view=${b.view}&color=${le}`,[T]),be=!!N.data?.url&&$.frame.ready,We=t.state==="ready"&&t.rom?.
sha256&&t.rom.sha256===N.data?.romSha256&&Gl(t)===(N.data.buildId??N.data.romSha256),Je=h&&be&&v&&A&&!$.frame.paused&&!q&&!W.active,Ie=oe(pr)[t.id],xe=l?.gameId===t.id&&l.at===t.presentedAt&&(!Ie||Ie.
t===l.at)&&We&&t.imageVersion!==void 0?t:null,Ue=dn(xe,Je),De=Zi({ctx:e,frameKey:T,frameRef:M,snap:$.snap,canUseBackend:E,gameId:Ue&&!Ue.thumb?xe.id:null,playing:Je}),Oe=s(()=>{$.send(At.VIEW,{view:b.
view}),$.send(At.FINISH,{id:le})},"sync");_(()=>{be&&Oe()},[be,b.view,le]);let rt=Z?0:L?bN:W.active?gN:gw,kt=pe?{width:screen.width,height:screen.height}:{width:Math.max(160,ge.width-rt-2*Uf),height:Math.
max(Nn,ge.height)},me=lg(b.view,b.scale,kt);_(()=>{L&&K.current?.scrollIntoView?.({block:"end"})},[L,me.height]);let wt={onAsk:s(()=>{hw({bridge:$,game:t,stored:n,canUseBackend:E})},"onAsk"),onAnnotate:W.
start,onShot:s(()=>$.press("screenshot"),"onShot")},Ce=s(async()=>{let Fe=M.current;if(Fe){ee(!0);try{await Y0({bridge:$,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:E,sameFrame:s(()=>M.
current===Fe,"sameFrame"),defer:s(Te=>z.current.push({frame:Fe,submit:Te}),"defer")})}finally{ee(!1)}}},"done"),ie=a(mw,{controls:t.card?.controls,bindings:$.frame.buttons,frameRef:M,active:be&&!q&&!$.
frame.paused,stacked:ne&&!Z},B),Ve=W.active?a(J0,{annotate:W,layout:Z?"tabs":"side"}):L?f("div",{className:"cs-ip-aside",children:[ie,ae]}):ie,Xe=N.data?.url&&a(fw,{bridge:$,build:i?.n,canUseBackend:E,
ctx:e,enabled:A&&be,frameRef:M,game:t,note:r,onSend:c,open:Y,ready:be,report:o,sessionKey:se,setOpen:V,onPin:s(Fe=>D({...Fe,frame:T}),"onPin")},se),Ne=W.active?a(Q0,{busy:re,count:W.marks.length,onCancel:W.
cancel,onDone:s(()=>{Ce()},"onDone"),title:t.title}):a(V0,{...wt,fits:me.fits,finish:le,frame:$.frame,build:i?.n,onClose:d,onFull:s(()=>{P.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(
Fe=>Fe==="restart"?$.press("restart"):$.press("record-video"),"onMore"),prefs:b,ready:be,setPrefs:S,skins:Se,title:t.title}),Qe=h?f("div",{className:q?"cs-ip-stage marking":"cs-ip-stage",children:[a(Mn,
{game:t,onRefresh:s(()=>y(Fe=>Fe+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:q?!0:void 0,ref:P,children:a("div",{className:"cs-ip-fit",
style:{width:`${me.width}px`,height:`${me.height}px`},children:a(Pn,{ctx:e,frameKey:B,frameRef:U,game:t,onLoad:De,player:N,query:ce,ready:be,visible:!0})})}),q?a(dw,{capture:q,cancel:s(()=>D(null),"ca\
ncel")}):null]}):a(mr,{onBring:s(()=>Lt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Z?" narrow":""}${ne?" testing":""}`,ref:K,children:[
q?null:Ne,f("div",{className:"cs-ip-body",children:[Qe,Z?null:Ve]}),Z?Ve:null,a("div",{hidden:!!(q||W.active||!h),children:Xe})]})}s(gi,"InlinePlayer");var AN=new Set(["project_create","project_create_blank","project_select"]);function bw(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(AN.has(Tt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(bw,"rootOf");var fd=/\s*\((recommended|suggested)\)\s*$/i;function SN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(x=>o[x.qid]),m=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),h=I(null);_(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let S=Number(y.key),w=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(w?.choices)?w.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),m(w.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await Xp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((x,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,S)=>{let w=fd.test(b),A=b.replace(fd,"");return f("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>m(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let S=b.target.value;c(w=>({...w,[x.qid]:S})),m(x.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[x.qid]??""})]},x.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ke} is waiting for you`}),a(j,{onClick:s(()=>Vn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(SN,"BuildQuestions");function xw({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Aa[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ke} needs your OK`:`${Ke} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Xp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Aa[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>Vn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(SN,{item:t,stored:e})]})}s(xw,"BuildPromptCard");function yw({chat:e,onStop:t}){let n=Rn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Ke} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ke} is ${Vt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Ke} is writing`:e.activity==="compacting"?`${Ke} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ke} is getting the next step ready`:`${Ke} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ke} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Qi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>Vn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(yw,"BuildStatus");var EN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function ww(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(ww,"firstVisibleTurn");function vw(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(EN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(vw,"placeFromTurns");function kw(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return vw(r,ww(r,t),t,n)}s(kw,"readingPlace");var Fa=new Map;function Aw(e,t,n){if(n)return Fa.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=ww(i,r);return e&&l?Fa.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Fa.delete(e),vw(i,l,r,o)}s(Aw,"trackScrollPlace");function jf(e,t,n){let r=t.findIndex(o=>o.key===Fa.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(jf,"placeLimit");function Sw(e,t){let n=Fa.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(Sw,"returnToPlace");function Ew(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(Ew,"firstSend");function Cw(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(Cw,"settleEntries");var CN={added:"+",changed:"~",removed:"−"};function Kw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(si(r)?r:ii(t,r));return o?{path:o,version:n,kind:Br(o),step:e.text}:null}s(Kw,"changeImage");
function Nw(e,t){let n=Zc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Kw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Bf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Nt(p),unlisted:!0,image:Kw({asset:p,text:Nt(p)},t,c)}))],edited:l,primary:i}}s(Nw,"buildCardArt");function KN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Zr(t?e:null,c),p=Zr(e,d),m=et(pn),[h,g]=R(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=s(async()=>{g("busy");try{let A=await we($m,{path:e,root:m,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");jl(e,A.path),g("undone")}catch(A){g(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${Ee(A).message}`})}},"undo"),S=s((A,k,v)=>a("button",{"aria-label":x?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(E=>i?.({path:e,version:v?d:c,kind:Br(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(yo,{loaded:A})}),"side"),w=x&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[x?S(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,x?"A\
fter":y,!0),x?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{b()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Nt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(KN,"BeforeAfter");function Rw({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:CN[e.kind]??"~"}),e.image?a(_a,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(Rw,"ChangeRow");function NN({change:e,onOpen:t}){let{state:n}=Zr(e.image.path,
e.image.version);return n==="none"?null:a(Rw,{change:e,onOpen:t})}s(NN,"UnlistedRow");function RN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?NN:
Rw,{change:n,onOpen:t},r))})}s(RN,"ChangeList");function Bw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(Bw,"Mark");function qf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(Bw,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(qf,"Lines");function bi({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(bi,"Section");function Mw({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:g}){let[x,y]=R(!1),b=o?.state==="failed",{changes:S,edited:w}=e,{tested:A,failed:k,untested:v}=Lb(l),E=l?.notes??
[],N=l?.difficulty,C=i.unfinished,K=b?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Nt(t):"Done"),M=l?.summary,U=[...new Set([t,...w])].filter(Boolean),P=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([G])=>G),B=M||S.length||P.length||N||C||n,T=U.map(G=>a(KN,
{actions:d&&!p,alone:!o&&G===t,from:i.startedAt,onOpen:m,onSend:h,path:G,to:i.endedAt},G)),z=u&&!b;return f("div",{className:b?"cs-b-bc bad":z?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
b?null:r,...z?T:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:z?K:void 0,children:K}),b?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Ts(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),b&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...z?[]:T,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([G,D,q,$])=>f("li",{children:[a(Bw,{icon:D,tone:q}),a("b",{children:G}),a("span",{children:$})]},$))}):null,b&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null,B?f("button",{"aria-expanded":x,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!x),"onClick"),type:"button",children:["Details",a(O,{name:x?"chevron-down":"chevron-right",size:11})]}):null]}),x?f("div",{className:"cs-b-bc-details",children:[M?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:M}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((G,D)=>a("p",{children:G},D))]}):null,S.length?a(bi,{heading:S.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(RN,{changes:S,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(bi,{heading:"Play-tested",wide:!0,children:a(qf,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(bi,{heading:"Failed",wide:!0,children:a(qf,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(bi,{heading:"Not tested",children:a(qf,{icon:"circle-large",lines:v,one:!0})}):null,E.length?a(bi,{heading:"You might notice",children:E.map((G,D)=>a("p",{children:G},
D))}):null,N?a(bi,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(Mw,"BuildCard");function Pw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Xs(e,n),"onClick"),type:"button",children:n},n))})}s(Pw,"NextSteps");function Tw({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Wt(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(_a,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Tw,"FrameReplay");var BN="800px 0px",_w=new WeakMap;function MN(e,t){let n=e.closest(".cs-b-tx"),r=_w.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:BN})},_w.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(MN,"whenNear");function Iw(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:MN(e.current,()=>n(!0)),[t]),[e,t]}s(Iw,"useNearView");var Wf=new Map;function Dw(e,t){let[n,r]=R(()=>e!=null&&Wf.has(e)?Wf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Wf.set(e,c),c}),"set")]}s(Dw,"useKeptState");var PN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Ow(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
PN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(Ow,"useFoldBody");var md="cs-b-fold";function TN({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),l=I(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");de(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),de(()=>Kt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(md,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(TN,"Thought");function hd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(TN,{text:e.text.trim()}):
a(Cn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(hd,"Said");function _N({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(fd,"")},r))}):null]})}s(_N,"Answered");function ds({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Qi(e-t):""}),n]})}s(ds,
"TraceRow");function IN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ci,{asset:n})},`${n.path}\
#${n.version}`))})}s(IN,"AssetStack");function za({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=al(),[p,m]=Dw(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=Ow(h&&e.entries.length>0),x=I(null),y=I(!1);de(()=>{let K=x.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,x.current.focus()),K&&(K.inert=!h)},[h]);let b=e.steps.
length,S=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?Ps(r-n):null,k=t?e.running?Vt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,v=b?`${b} ${b===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",E=new Map;for(let K of e.assets){let M=E.get(K.version)??
[];M.push(K),E.set(K.version,M)}let N=Zc(e,i),C=g.drawn?e.entries.map((K,M)=>K.type==="step"?a(ds,{at:K.tool.startedAt,since:n,children:a(is,{assets:E.get(K.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${M}`):a(ds,{at:K.item.at,since:n,children:K.type==="asked"?a(_N,{item:K.item}):a(hd,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${M}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:x,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(_s,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(O,{name:h?"chevron-down":"chevron-right",size:12})]}),N.length&&!h?f("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(N[0],K.currentTarget),"onClick"),type:"button",children:[a(IN,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(za,"Worked");function Gw({user:e,notice:t=null,stored:n}){return e.notice?a(c0,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(qc,{item:r},ao(r)))}):null,a("span",{children:e.text})]})}s(Gw,"UserMessage");function DN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:x,onOpenAsset:y,onSend:b,isLast:S,helpers:w=null,pickedHelper:A=null}){let k=w?.helpers??[],v=t0(Da(e,d),w?.stepIds??
[]),E=k.filter(te=>te.status==="working"&&(te.waited||!t)),N=e.user,C=v.end,K=C?.at??null,M=t||e.items.length>0,U=N?.at??C?.startedAt??null,P=et(Qc),B=t||!P&&v.entries.length>0,T=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,z=v.report,G=!t&&(l||z),D=t?null:Nw(v,d),q=l?.state==="failed"?null:D?.primary,$=v.frames,W=$.at(-1)??null,ae=[...v.assets];for(let te of[...$,...Ia(v.replies,
d),...D?.changes.map(he=>he.image)??[]])te&&!ae.some(he=>he.path===te.path&&he.version===te.version)&&ae.push(te);let Y=I(null);Y.current=ae;let V=_e((te,he)=>{let le=Y.current,ce=le.findIndex(be=>be.
path===te.path&&be.version===te.version);ce===-1?y([...le,te],le.length,he):y(le,ce,he)},[y]),re=m&&!o,[ee,ne]=Iw(),ge=!t&&l?.state!=="failed"&&!q&&W?a(Tw,{frames:$,onOpen:V}):null,pe=q?l?[]:[q]:ge?$.
map(te=>te.path):[],L=null,Z=null;i&&c&&(o?Z=G?a("span",{children:`Playable again when ${Ke} finishes`}):null:re?L=a(gi,{onSend:b,build:l,ctx:u,game:c,note:v.note,onClose:g,onFrame:x,report:z,stored:p,
delivery:v.unfinished?null:v.delivery},`player:${c.id}`):Jn(c)?L=a(cs,{game:c,onPlay:h,state:"ready"}):L=a(cs,{game:c,state:"unplayable"}));let se=re||G||q?null:L,Re=G||q?a(Mw,{art:D,primary:q,replay:ge,
play:re?null:L,at:K,build:l,chatBusy:o,isLast:S,line:!!l&&!i,onOpenAsset:V,onSend:b,parts:{...v,startedAt:U??null,endedAt:C?.at??null},playLabel:Z,report:z}):ge,Se=v.outro.map((te,he)=>a(Cn,{item:te,featuredPaths:pe,
onOpenAsset:V,root:d},`o${he}`)),Ze=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ee,children:[N?a(Gw,{notice:w?.notice,stored:p,user:N}):null,...e.items.filter(te=>te.
kind==="user"&&te.followup).map((te,he)=>a(Gw,{user:te},te.submission??`followup${he}`)),M?f("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("\
div",{className:"cs-b-who",children:`${vt(N.model).name}${N.effort?` · ${Oo(N.effort)}`:""}`}):null,...v.intro.map((te,he)=>a(Cn,{item:te,featuredPaths:pe,onOpenAsset:V,root:d},`i${he}`)),B?a(za,{endedAt:C?.
at??null,folded:P,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:V,parts:v,root:d,startedAt:U??n??(t?Date.now():null),status:T},"worked"):null,k.length?a(l0,{helpers:k,picked:A,stored:p},"helpers"):null,
E.length?a(d0,{helpers:E,stored:p},"waiting"):null,...Se,Re,re?L:null,se&&v.note?f("div",{className:"cs-b-bc",children:[se,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.
note})})]}):se,...v.errors.map((te,he)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",
{className:"cs-small",children:te.text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(te.text)&&a(j,{size:"sm",variant:"outline",onClick:s(
()=>F.navigate(jr(/api key/i.test(te.text)?"keys":"accounts",void 0,sn())),"onClick"),children:"Reconnect provider"}),S&&!o&&te.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>b(te.resend.
text,te.resend.shown,te.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${he}`)),v.buildFailed&&!t&&!G?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(
j,{onClick:s(()=>b("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null]}):null,C?.status==="interrupted"&&S&&!o?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>b("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,S&&!o&&!t?a(Pw,{stored:p,suggestions:z?.suggestions}):null]}):null]});return a(ep.Provider,{value:!ne,children:Ze})}s(DN,"TurnView");var ON=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Lw=Ur(DN,(e,t)=>ON(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var xi=40,Fw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function zw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=et(ui),x=t?.items??[],y=!!t?.busy,b=fe(()=>Mr(x,y),[x,y]),S=I(new Map),w=fe(()=>{let L=new Map;for(let Z of Xc(b)){let se=JSON.stringify(Z),Re=S.current.get(Z.key),Se=Re&&Re.sig===
se?Re.build:Z;S.current.set(Z.key,{sig:se,build:Se}),L.set(Z.index,Se)}return L},[b]),A=I(new Map),k=fe(()=>{let L=new Map;for(let[Z,se]of td(b,t?.helpers)){let Re=JSON.stringify(se),Se=A.current.get(
Z);A.current.set(Z,Se&&Se.sig===Re?Se:{sig:Re,bundle:se}),L.set(Z,A.current.get(Z).bundle)}return L},[b,t?.helpers]),v=oe(Zs),E=fe(()=>v?.stored===r?nd(k,v):null,[k,v,r]),N=et(pn),C=I(null),K=I(!0),[M,
U]=R(!1),[P,B]=R(()=>jf(r,b,xi)??xi),T=I(!1);de(()=>{let L=jf(r,b,xi);T.current=L!==null,K.current=L===null,B(L??xi),U(L!==null)},[r]),de(()=>{Ew(x)||Cw(C.current)},[r,P]);let z=I(null);de(()=>{let L=C.
current;L&&(T.current?(T.current=!1,Sw(r,L),D()):z.current!=null?(L.scrollTop=L.scrollHeight-z.current,z.current=null):K.current?L.scrollTop=L.scrollHeight:U(!0))},[x,t?.queued,P]);let G=I(null),D=s(()=>{
G.current=kw(C.current)},"noteReading");_(()=>{let L=C.current,Z=L?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let se=new ResizeObserver(()=>{let Se=G.current;z.current==null&&(K.
current?L.scrollTop=L.scrollHeight:Se?.node.isConnected&&(L.scrollTop+=Se.node.getBoundingClientRect().top-L.getBoundingClientRect().top-Se.offset,K.current=!!Se.closing&&Fw(L),U(Ze=>Ze&&!K.current)))}),
Re=s(Se=>{K.current=!1,G.current={...Se.detail,node:Se.target,offset:Se.target.getBoundingClientRect().top-L.getBoundingClientRect().top}},"hold");return se.observe(Z),L.addEventListener(md,Re),()=>{se.
disconnect(),L.removeEventListener(md,Re)}},[r]);let q=s(()=>{let L=C.current;L&&(K.current=Fw(L),G.current=Aw(r,L,K.current),K.current&&M&&U(!1))},"onScroll"),$=s(()=>{let L=C.current;K.current=!0,U(
!1),L?.scrollTo?.({behavior:"smooth",top:L.scrollHeight})},"jump"),[W,ae]=R(null);_(()=>{if(!m)return;let L=b.findIndex(se=>se.key===m.key);if(L===-1)return;if(L<b.length-P){B(b.length-L);return}let Z=C.
current?.querySelector?.(`[data-turn="${m.key}"]`);Z&&(h(null),K.current=!1,Z.scrollIntoView?.({block:"start"}),D(),ae({node:Z}))},[m,P,b,h]),_(()=>{if(!W)return;let{node:L}=W;L.setAttribute("data-fla\
sh","true");let Z=setTimeout(()=>L.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),L.removeAttribute("data-flash")}},[W]);let Y=et(as),V=_e((L,Z,se)=>Y({assets:L,index:Z,opener:se}),[Y]),
re=fe(()=>{for(let L=b.length-1;L>=0;L-=1)if(Qy(b[L]))return L;return-1},[b]),ee=Math.max(0,b.length-P),ne=b.length-1,ge=fe(()=>{let L=[],Z=null;return b.forEach((se,Re)=>{L[Re]=Z,se.user?.model&&(Z={
model:se.user.model,effort:se.user.effort??""})}),L},[b]),pe=rd(t);return a(Oa.Provider,{value:pe,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:C,children:f(
"div",{className:"cs-b-col",children:[ee>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let L=C.current;z.current=L?L.scrollHeight-L.scrollTop:null,B(Z=>Z+xi)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(ee,xi)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ee).map((L,Z)=>{let se=ee+Z;return a(Lw,{build:w.get(se)??null,chatBusy:y,ctx:e,game:se===re?o:
null,isLast:se===ne,helpers:k.get(L.key)??null,pickedHelper:k.get(L.key)?.helpers.includes(E)?E:null,latestBuild:se===re,live:y&&se===ne,turnStartedAt:y&&se===ne?t?.turnStartedAt??null:null,previousModel:ge[se]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:V,onPlay:l,onSend:u,playerOpen:se===re&&i,root:N,stored:r,turn:L},L.key)}),n,...Vp(t).map((L,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Ke} reads this when it finishes`}),a("span",{children:L.text})]},`q${Z}`)),t?.lost?.length&&!y?a(GN,{chat:t,stored:r},
"lost"):null,re===-1&&(i||Jn(o))&&b.length&&!y?a("div",{className:"cs-b-her",children:i?a(gi,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(cs,{game:o,
onPlay:l,state:"ready"})}):null,g.tail]})}),M?f("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(zw,"Transcript");function GN({
chat:e,stored:t}){let n=Vp(e).length,r=aa();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Ke} stopped \
partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Ke} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?
"waiting message":`${n} waiting messages`}.`:`Continue to have ${Ke} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",
children:a(j,{disabled:!!(e.resuming||r),onClick:s(()=>{ux(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(GN,"LostTurnCard");function Uw({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=et(hr),u=oe(t),p=_e(v=>t.set(v?c:null),[t,c]),{openFor:m,since:h,capture:g}=oe(e),x=oe(h),y=oe(pr),b=y[c],S=b?.fromHistory?b:null;
_(()=>{g()},[g,S]),_(()=>{if(!c||o?.busy||o?.opening)return;let v=e.get(),E=b&&b.seq>(v.seen[c]?.seq??0),N=v.startedChat&&[b?.sessionId,b?.conversationId].some(K=>K===v.startedChat||hn.get(K)===v.startedChat),
C=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!S&&x!==void 0;v.since===h&&E&&(N||C)&&(e.set({...v,openFor:c,seen:y}),l())},[e,c,y,b,S,h,x,o?.busy,o?.opening,l]);let w=x!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(w&&A&&c&&m===c&&Jn(r,u===c)),onBound:s(v=>lw(d,c,v),"onBound"),onFrame:p,onPlay:_e(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:pr.get()})),"onClosePlayer")}}s(Uw,"useInlinePlayer");function jw(e,t,n){let[r]=R(()=>t!==null?t:Ge(e,Qr(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Me(e,Qr(e,"buildSelected"),t)},[e,n,o,t]),o}s(jw,"useBuildSelection");function qw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=oe(je),g=oe(uo),[x,y]=R({
bound:{},released:{}}),b=jw(n,p,c),S=fe(()=>r.map(X=>{let xe=X.session&&x.released[X.id]!==X.session.storedId?X.session:null,Ue=x.bound[X.id],De=xe?.storedId,Oe=(!De||De===Ue?.replaces?Ue?.stored:null)??
De??null;return{...X,session:xe,title:X.displayTitle||X.title,buildSession:Oe}}),[r,x.bound,x.released]),w=fe(()=>[...Array.isArray(d)?d:[],...i.filter(X=>!(d??[]).some(xe=>xe.storedId===X.storedId))].
filter(X=>!S.some(xe=>xe.buildSession===X.storedId)),[d,i,S]),A=b.startsWith("pending:")?b.slice(8):null,k=A?S.find(X=>X.buildSession===A):null;_(()=>{k&&c(k.id)},[k?.id]),_(()=>{w.some(X=>h[X.storedId]?.
busy===!1)&&l()},[w.map(X=>h[X.storedId]?.busy).join(",")]);let v=k??S.find(X=>X.id===b)??null,E=w.find(X=>X.storedId===A)??null,N=b!=="new"&&!v&&!E,C=o&&N&&!A&&m.includes(b),K=o&&N&&(A?!h[A]?.busy:!C),
M=N&&(!o||!A),U=s(X=>{e&&u.choose(X===b?null:()=>c(X))},"select");_(()=>{K&&U("new")},[K,b]),_(()=>(gc.set(v?.id??null),()=>gc.set(null)),[v?.id]);let P=!!(v?.session&&v.session.thisProfile===!1),B=P?
null:v?.buildSession??E?.storedId??null,T=B?h[B]:null,[z,G]=R({}),D=v&&B&&z[v.id]===B?B:null,q=!!(v&&!P&&(!B||D));_(()=>{G(X=>{let xe=Object.entries(X).filter(([Ue,De])=>S.some(Oe=>Oe.id===Ue&&Oe.buildSession===
De));return xe.length===Object.keys(X).length?X:Object.fromEntries(xe)})},[S]);let[$,W,ae]=Kl(n,b==="new"||q),Y=g.has(v?.id),V=!!(T?.opening||B&&!q&&!T?.runtime&&!T?.failure&&!T?.missing&&!T?.deleted);
_(()=>{B&&T?.runtime&&ix(B,T.runtime)},[B]),_(()=>{!B||T?.runtime||T?.opening||T?.failure||T?.deleted||(v?.session?.storedId===B&&v.session.exists===!1?qe(B,X=>X.missing?X:{...X,missing:!0}):Cc(B,v?.id))},
[B,T?.runtime]),_(()=>{B&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&qe(B,X=>({...X,seenAt:Date.now()}))},[B,T?.lastCompleteAt,T?.busy]);let re=Uw(u,v,T,!M&&!P,l),ee=s(()=>Pt()?(F.notify({kind:"\
warning",message:fn}),!0):!1,"refuseWhileUpdating"),ne=s(async({idea:X,name:xe,plan:Ue})=>{if(ee())return!1;let De=null;try{De=await Qp(xe.trim()||"New game",$,ae.data);let Oe=await Hn({action:"start",
stored:De,name:xe.trim()||null,plan:Ue}),rt=await Pl(De,Oe?.pending?.createdAt);if(!await ns(De,X.trim(),X.trim(),[],{mustLand:!0}))return Hn({action:"cancel",stored:De}).catch(()=>{}),Pt()||F.notify(
{kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let kt={storedId:De,name:xe.trim()||null,createdAt:Date.now()/1e3};return t(me=>[...me,kt]),u.accept(
rt,()=>c(`pending:${De}`)),l(),!0}catch(Oe){return F.notify({kind:"error",message:`Could not start the conversation: ${Ee(Oe).message}`}),De&&Hn({action:"cancel",stored:De}).catch(()=>{}),!1}},"startG\
ame"),ge=s(async X=>{try{await Hn({action:"cancel",stored:X.storedId})}catch(xe){F.notify({kind:"error",message:`Could not discard it: ${Ee(xe).message}`});return}t(xe=>xe.filter(Ue=>Ue.storedId!==X.storedId)),
U("new"),l()},"discard"),pe=q?null:B,L=pe?T:null,Z=L?.unsettled?null:L?.items??null,se=x.bound[v?.id],Re=se&&se.stored===B?se.replaces??v.id:B??v?.id??"",Se=I(null);(!L?.busy||Se.current===null)&&(Se.
current=Z);let Ze=fe(()=>Xc(Mr(Se.current??[])),[Se.current]),te=s(async(X,xe=[],Ue=X,De)=>{if(ee())return!1;let Oe=u.state.get().capture();if(!q)return Oe&&await Oe,B?ns(B,X,Ue,xe,De):!1;let{id:rt,title:kt}=v;
if(uo.get().has(rt))return!1;uo.set(new Set([...uo.get(),rt]));try{let me=await Qp(kt,$,ae.data);return ee()?!1:(await Promise.all([Hn({action:"bind",game:rt,stored:me,...D?{replace:D}:{}}),Oe]),re.onBound(
me),Cy(n,B,v,me),y(wt=>({...wt,bound:{...wt.bound,[rt]:{stored:me,replaces:B}}})),l(),await ns(me,X,Ue,xe,De))}catch(me){return F.notify({kind:"error",message:`Could not start the conversation: ${Ee(me).
message}`}),!1}finally{uo.set(new Set([...uo.get()].filter(me=>me!==rt)))}},"send"),he=s(()=>{v&&B&&T?.missing&&!uo.get().has(v.id)&&G(X=>({...X,[v.id]:B}))},"startOver"),le=s(async X=>{let xe=X?.buildSession;
if(xe){try{await Hn({action:"unbind",game:X.id,stored:xe})}catch(Ue){F.notify({kind:"error",message:`Could not stop editing ${X.title}: ${Ee(Ue).message}`});return}ft("session.set_hidden",{session_id:xe,
hidden:!1}).catch(Ue=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ee(Ue).message)),y(Ue=>{let De={...Ue.bound};return delete De[X.id],{...Ue,bound:De,released:{...Ue.
released,[X.id]:xe}}}),b===X.id&&U("new"),l()}},"stopEditing"),ce=I({key:"",value:{}}),be=fe(()=>{let X={};for(let[Ue,De]of Object.entries(h))X[Ue]={busy:!!De?.busy,waiting:!!De?.items?.some(Oe=>(Oe.kind===
"clarify"||Oe.kind==="approval")&&!Oe.answered),unread:Ue!==B&&(De?.lastCompleteAt??0)>(De?.seenAt??0)};let xe=JSON.stringify(X);return xe!==ce.current.key&&(ce.current={key:xe,value:X}),ce.current.value},
[h,B]),We=v?.title??E?.name??(M?"Build":"New game"),Je=fe(()=>bx(S,w,be,b),[S,w,be,b]),Ie=fe(()=>S.filter(X=>!X.buildSession&&X.id!==b),[S,b]);return _(()=>{if(!e)return;let X=s(xe=>{if(!(xe.ctrlKey||
xe.metaKey)||xe.altKey||xe.shiftKey||!/^[1-9]$/.test(xe.key))return;let Ue=Je[Number(xe.key)-1];Ue&&(xe.preventDefault(),U(Ue.key))},"onKey");return window.addEventListener("keydown",X),()=>window.removeEventListener(
"keydown",X)},[Je,e]),{builds:Ze,composerKey:Re,discard:ge,draftOptions:ae,draftPick:$,elsewhere:P,entries:Je,fresh:q,game:v,inlinePlayer:re,library:Ie,opening:V,pendingItem:E,refuseWhileUpdating:ee,select:U,
selected:b,send:te,setDraftPick:W,shownChat:L,shownStored:pe,startGame:ne,startingGame:Y,startOver:he,stopEditing:le,stored:B,title:We,unreadable:C,waitingForSelection:M}}s(qw,"useBuildConversation");function Ww({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=w0(o,`scene:${r}`),l=I(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return de(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let x=(Number(h.x)||0)*8-Af(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Rr(p,xo(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:x*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(Ww,"SceneCanvas");function $w({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s($w,"CoverInGame");var LN=[["½×",.5],["1×",1],["2×",2]];function Hw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(Hw,"HintBar");function $f({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s($f,"NoteBar");function FN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(FN,"Scrubber");function Yw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(FN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:LN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(Yw,"PlaybackBar");var Gn={width:160,height:144};function Vw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=I(null),{asset:d}=Wt(e.path,e.version),u=ss(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return de(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=Gn.width*l,h.height=Gn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Gn.width,Gn.height,
0,0,Gn.width*l,Gn.height*l),n&&i)){let x=Math.floor((Gn.width-p)/2),y=Math.floor((Gn.height-m)/2);Rr(g,xo(n,r),i,{flip:o?.flip,height:m,left:x*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(Vw,"OnBackground");function zN({background:e,on:t,onPick:n}){let[r,o]=ls();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(_f,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(zN,"BackgroundChoice");function Qw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(zN,{background:r,on:r===t,onPick:n},r.key))]})}s(Qw,"BackgroundStrip");var UN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Jw(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=UN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Jw,"usePopupKeys");var er="On a background";function gd({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(gd,"Segment");function Xw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=di(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=R(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let x=fe(()=>v0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=x.flatMap(
([,Pe])=>Pe),[b,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=y.find(Pe=>Pe.key===b.key)??y.find(Pe=>Pe.path===b.path)??null,A=b.path,{state:k,asset:v}=Wt(A,h.paths.
has(A)?null:b.version),E=ss(v?.dataUrl,v),N=o?.lastCompleteAt??0,C=id(A,N),K=C?.kind??(v?.sprite?"sprite":v?.kind)??"image",M=K==="sprite"?C?.sprite??null:null,U=fe(()=>ld(Wc(M)),[M]),P=C?.scenes??[],
B=y.filter(Pe=>Pe.kind==="background"),T=K==="sprite"?["Alone",...M&&B.length?[er]:[],...P.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...P.length?["In game"]:[]]:
[],[z,G]=R(null),D=T.includes(z)?z:T[0]??"Image",[q,$]=R(null),[W,ae]=R(null),[Y,V]=R(0),[re,ee]=R(!0),[ne,ge]=R(1),[pe,L]=R("fit"),[Z,se]=R(null),[Re,Se]=R(0),Ze=I(null),te=I(null),he=I(null),le=C0(he),
ce=U[q]??U.find(Pe=>Pe.name===b.state)??U[k0(U)]??null,be=cd(ce),We=be.includes(W)?W:be[0]??"",Je=mi(ce,We),Ie=Je?.frames??[],X=Ie.length?Y%Ie.length:0,xe=(D==="Alone"||D===er)&&Ie.length>1,Ue=D==="Al\
one"&&Ie.length>1,De=C?.palette?.colors??null,Oe=B.find(Pe=>Pe.key===Z)??B[0]??null,rt=P[Re]??P[0]??null,kt=o?.assetChange?.path===A,me=!!c,Ce=S0(v,C)&&(me||!!(d&&Zp(o))),ie=w?.name??v?.name??Nt(A),Ve=M?.
name||ie,Xe=K==="sprite"?[Ve,U.length>1?ce?.name:""].filter(Boolean).join(" "):ie;_(()=>{G(null),L("fit"),V(0),$(null),Se(0),ee(!0)},[A,b.version]),_(()=>V(0),[q,We]),_(()=>{if(!xe||!re)return;let Pe=setInterval(
()=>V(Ei=>(Ei+1)%Ie.length),li(M?.animSpeed)/ne);return()=>clearInterval(Pe)},[xe,re,Ie.length,M?.animSpeed,ne]),de(()=>{let Pe=r??document.activeElement,Ei=Ze.current;return Ei?.focus({preventScroll:!0}),
()=>{let Ci=document.activeElement;Pe?.isConnected&&(Ei?.contains(Ci)||Ci===document.body)&&Pe.focus({preventScroll:!0})}},[r]);let Ne=[E?.naturalWidth??0,E?.naturalHeight??0,48];D===er?Ne=[Gn.width,Gn.
height,48]:D==="In game"&&rt?Ne=[(Number(rt.width)||20)*8,(Number(rt.height)||18)*8,48]:Je&&(Ne=[M.canvasWidth,M.canvasHeight,140]);let Qe=pe==="fit"?K0(le,...Ne):pe,Fe=D!=="In game"||K!=="cover",Te=s(
Pe=>{G(Pe),L("fit")},"showView"),gn=s(Pe=>S({key:Pe.key,path:Pe.path,version:Pe.version}),"pick"),Ai=s(Pe=>gn(y[(y.indexOf(w)+Pe+y.length)%y.length]),"stepPiece"),Si=s(Pe=>{ee(!1),V((X+Pe+Ie.length)%Ie.
length)},"stepFrame"),Be=y.length>1&&w;Jw({background:T.includes(er)?()=>Te(D===er?"Alone":er):null,close:u,note:Ce?()=>te.current?.focus():null,piece:Be?Ai:null,play:xe?()=>ee(Pe=>!Pe):null,side:Ue?Si:
Be?Ai:null,zoom:Fe?Pe=>L(Pe>0?dd(Qe):ud(Qe)):null},te);let ot;k==="loading"||!E&&k!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):E?D===er?ot=a(Vw,{animation:Je,background:Oe,colors:De,image:E,
scale:Qe,sprite:M,tiles:Ie[X]}):D==="In game"&&K==="cover"?ot=a($w,{game:i,image:E}):D==="In game"&&rt?ot=a(Ww,{highlight:M?.id??null,refresh:N,scale:Qe,scene:rt}):Je?ot=a(hi,{colors:De,flip:Je.flip,image:E,
scale:Qe,sprite:M,tiles:Ie[X]}):ot=a(N0,{image:E,scale:Qe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Co=null;D==="In game"&&K!=="cover"&&P.length>1?Co=a(gd,{labels:P.
map(Pe=>Pe.name),onPick:Se,value:P.indexOf(rt)}):D!=="In game"&&be.length>1&&(Co=a(gd,{labels:be,onPick:s(Pe=>ae(be[Pe]),"onPick"),value:be.indexOf(We)}));let zr=D!=="In game"&&U.length>1?a(gd,{className:"\
cs-v-states",labels:U.map(Pe=>Pe.name||Ve),onPick:$,value:U.indexOf(ce)}):null,yA=s(Pe=>{let{[A]:Ei,...Ci}=l;return c(Pe?{...Ci,[A]:{name:ie,text:Pe}}:Ci),!1},"saveNote");return a("div",{className:"cs\
-b-dim",onClick:u,children:f("div",{"aria-label":Xe,"aria-modal":"true",className:"cs-v",onClick:s(Pe=>Pe.stopPropagation(),"onClick"),ref:Ze,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs\
-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Ve}`:A0(K)??$c[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:Xe}),a("span",{className:"cs-grow"}),a(
"button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(B0,{notes:l,onPick:gn,sections:x,selected:w,
sprite:M&&U.length?{colors:De,direction:We,image:E,info:M,onState:$,stateIndex:U.indexOf(ce),states:U}:null}),f("div",{className:"cs-v-main",children:[T.length>1||Co||zr?f("div",{className:"cs-v-views",
children:[T.length>1?a(gd,{labels:T,onPick:s(Pe=>Te(T[Pe]),"onPick"),value:T.indexOf(D)}):null,zr,a("span",{className:"cs-grow"}),Co]}):null,a(R0,{dark:D===er,frameTag:Ue?`Frame ${X+1} / ${Ie.length}`:
null,onStep:Be?Ai:null,scale:Qe,setZoom:L,stageRef:he,working:kt,zoomable:Fe,children:ot}),D===er?a(Qw,{backgrounds:B,onPick:s(Pe=>se(Pe.key),"onPick"),picked:Oe}):null,Ue?a(Yw,{frame:X,frames:Ie.length,
onFrame:s(Pe=>{ee(!1),V(Pe)},"onFrame"),onPlaying:ee,onSpeed:ge,onStep:Si,playing:re,speed:ne}):null,me?a($f,{action:"Save note",disabled:!Ce,initial:l[A]?.text??"",inputRef:te,onSubmit:yA,placeholder:"\
Note on this piece"},A):a($f,{action:"Send",disabled:!Ce,inputRef:te,onSubmit:s(Pe=>!!Pe&&d(Pe,Pe,[{path:A,name:v?.name??Nt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(Hw,{hints:[Be?["↑ ↓",
"Pieces"]:null,Ue?["← →","Frames"]:Be?["← →","Pieces"]:null,xe?["Space","Play"]:null,Fe?["+ −","Zoom"]:null,T.includes(er)?["B","Background"]:null,Ce?["N",me?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(Xw,"AssetPopup");function Zw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:x=!0,
updating:y=!1}){let b=oe(Zs),[S,w]=g0(e),[A,k]=R(null),[v,E]=R(null),N=qw({backendReady:x,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:C,composerKey:K,discard:M,draftOptions:U,draftPick:P,elsewhere:B,entries:T,fresh:z,game:G,inlinePlayer:{onClosePlayer:D,onFrame:q,onPlay:$,playerOpen:W},library:ae,
opening:Y,pendingItem:V,refuseWhileUpdating:re,select:ee,selected:ne,send:ge,setDraftPick:pe,shownChat:L,shownStored:Z,startGame:se,startingGame:Re,startOver:Se,stopEditing:Ze,stored:te,title:he,unreadable:le,
waitingForSelection:ce}=N,[be,We]=R(null);_(()=>We(null),[Z,G?.id]);let Je=s((Ne,Qe,Fe,Te)=>ge(Ne,Fe??[],Qe??Ne,Te),"sendFromTurn"),Ie=a(xx,{entries:T,library:ae,onRequestSeen:s(()=>E(null),"onRequest\
Seen"),request:v,onDiscard:s(Ne=>M(Ne),"onDiscard"),onOpenChat:Vn,onSelect:ee,onStop:Ze,selected:ne,title:he}),X=q0({chat:L,ctx:e,game:G,hardwareOn:g,onLibraryChanged:m,onPlay:$,pending:V,playing:W,send:s(
Ne=>ge(Ne),"send")}),xe=ky(e,!B&&x&&!y?G:null,Z,L?.busy),Ue=ne==="new"?a("header",{className:"cs-b-head",children:Ie}):f("header",{className:"cs-b-head",children:[Ie,xe.header,X?X.track:a(mx,{builds:C,
chat:L,game:G}),X?null:a("span",{className:"cs-grow"}),G&&!B?a(Jr,{name:"build.gameActions",props:{ctx:e,game:G,busy:!!(y||L?.busy)}}):null,G&&!B?a(hx,{builds:C,busy:!!(L?.busy||L?.opening||L?.missing||
L?.failure||Re||y),game:G,stored:Z,onRestore:s((Ne,Qe,Fe)=>!re()&&fx(G.id,Ne,Qe,Fe,(Te,gn)=>ge(Te,[],gn,{mustLand:!0}),m),"onRestore"),onShow:s(Ne=>k({key:Ne,stored:Z}),"onShow")},G.id):null,V&&!L?.busy?
a(j,{onClick:s(()=>{M(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),De=L?.runtime&&L.busy?L.items?.find(Ne=>(Ne.kind==="clarify"||Ne.kind==="approval")&&!Ne.answered):null,Oe=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Ke} what to make or change in ${he}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),rt=u||(le?"Could not read the selected game.":null),kt=rt?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:rt},"library-error"):null,me;ce?me=rt?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):B?me=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):L?.missing?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(j,{disabled:Re,
onClick:Se,size:"sm",children:"Start a new conversation"}):null]}):L?.failure?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${L.failure}`}),
a(j,{onClick:s(()=>{Sa(Z)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!L?.items?.length||L.unsettled)&&!L?.busy?me=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[Oe,xe.inline,(W||Jn(G))&&!Y?a("div",{className:"cs-b-her",children:W?a(gi,{delivery:null,ctx:e,game:G,onSend:Je,note:null,onClose:D,onFrame:q,stored:Z},`player:${G.id}`):a(cs,{game:G,onPlay:$,
state:"ready"})}):null]})}):me=a(zw,{chat:L,contributions:xe.inline,ctx:e,empty:Oe,game:G,onClosePlayer:D,onFrame:q,onPlay:$,onSend:Je,focusTurn:A?.stored===Z?A:null,onFocusHandled:k,playerOpen:W,stored:Z},
Z??"none");let wt=!!(P.model&&!U.isFetching),Ce=!x||y||Re||B||L?.missing||L?.failure||L?.deleted,ie=!ce&&a(_y,{busy:!!L?.busy,game:G,disabled:!!(Ce||L?.opening||!z&&!L?.runtime),awaitingModel:z&&!wt,draftOnly:!!(!Ce&&
Z&&Y&&G?.session?.exists!==!1),onSend:ge,onStop:s(()=>{Jp(Z)},"onStop"),picker:B||L?.missing?null:z?a(Cf,{ctx:e,disabled:Re||y,onPick:pe,options:U,pick:P}):Z?a(Gy,{chat:L,ctx:e,disabled:!L?.runtime,stored:Z}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":Re?"Starting the conversation…":L?.busy?`Reply to ${Ke}…`:X?.placeholder??`Tell ${Ke} what to change in ${he}…`,status:L?
a(yw,{chat:{...L,stored:Z},onStop:s(()=>{Jp(Z)},"onStop")}):null,ask:De&&Z?a(xw,{item:De,stored:Z},De.requestId??"prompt"):X?.ask??null,review:X?.review??null,stored:Z,ctx:e,conversation:te},`composer\
:${K}`),Ve=ne==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Vr,{id:"platformer"},"level"),Ue,kt,a(Fl,{ctx:e,draftFocus:t,onStart:se,modelReady:wt,options:U,updating:y,picker:a(Cf,{ctx:e,
onPick:pe,options:U,pick:P,up:!1})},"new"),a(wx,{entries:T,onAll:s(Ne=>E(Qe=>({view:Ne,seq:(Qe?.seq??0)+1})),"onAll"),onSelect:ee,others:ae},"shelf")]}):f("div",{className:"cs-b-chat",children:[Ue,kt,
f("div",{className:"cs-b-body",children:[...X?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(ui.Provider,{value:X.view,children:a(Qc.Provider,{value:X.quiet,
children:me})},"body"),ie]},"main"),X.sheet]},"plan")]:[me,ie],be?a(Xw,{...be,chat:L,game:G,notes:X?.notes,onClose:s(()=>We(null),"onClose"),onNotes:X?.onNotes,onSend:Z?(...Ne)=>px(Z,...Ne):null},"pop\
up"):null]})]}),Xe=ne!=="new"&&L&&b?.stored===Z?a(y0,{chat:L,onWidth:w,picked:b,stored:Z,width:S},`helper:${Z}:${b.key}`):null;return a(pn.Provider,{value:bw(G,L?.items??[]),children:a(as.Provider,{value:We,
children:f("div",{className:"cs-b","data-helper":Xe?"true":void 0,style:Xe?b0(S):void 0,children:[Ve,Xe]})})})}s(Zw,"BuildPage");function ev({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Pp(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Bn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(ev,"StudioNeeded");function tv(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(tv,"blockRetainedControls");function jN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&qu(e)||tv(e)}s(jN,"blockRetainedKeys");function nv({shell:e}){if(!e.preparing)return a(qN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Vr,{id:"platformer"}),a(Fl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(nv,"Build");function qN({shell:e}){let t=fe(()=>e.gameList.filter(o=>!Ut(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
ev,{status:e.status},"studio-needed");let n=a(Zw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
tv:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?jN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(qN,"ConnectedBuild");var Ua=new Map,ko=null,WN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Hf(){ko=null;let e=[...Ua];Ua.clear();
for(let[t,n]of e){qe(t,o=>n.reduce(lx,o));let r=je.get()[t];r&&!r.busy&&r.heldPick&&kr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&ni(t)}}s(Hf,"flushChat\
Events");function $N(e,t){let n=Ua.get(e);if(n?n.push(t):Ua.set(e,[t]),!WN.has(t.type)){ko&&ko.cancel(),Hf();return}if(!ko)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(Hf);ko={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(Hf,50);ko={cancel:s(()=>clearTimeout(o),"cancel")}}}s($N,"queueChatEvent");var HN=bn();
function rv(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;cx();let n=HN(e,()=>{dx(),ko?.cancel(),ko=null,Ua.clear(),Wb()});if(t)for(let r of jb)n.add(t(r,
o=>{if(!n.active())return;let i=hn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Sa(i);return}$N(i,o)}}))}s(rv,"watchBuildChats");var ov=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,sv=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var YN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",iv=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
align-items:center;aspect-ratio:1;background:${YN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var av=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,lv=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var cv=50,dv=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${cv}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
opacity:.45}}`,uv=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{anima\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,pv=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,fv=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${cv}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var mv="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",hv=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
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
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${mv} / 6px 6px;box-shadow:inset 0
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
round:${mv}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function gv({game:e,prompt:t}){if(Ut(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Xs(n?e.session.storedId:"",t)}s(gv,"coverRequested");var bv={id:"build",label:"Build",
Page:nv,pad:"build",css:[Gg,dv,hv,av,uv,ov,pv,Lg,sv,Fg,fv,iv,lv,zg],register:s(e=>{rv(e),Hg(e),gu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":gv,"games.chatPromptRequested":gv,"emulator.presented":s(e=>Nu(e),"emulator.presented"),"games.removed":s(e=>$b(e?.deleted),"games.removed")}};var Yf=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function xv(e,t){let[n,r]=R(()=>({base:3e4,delay:Yf(3e4)})),o=ze(),i=ve({queryKey:[H,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await we(Ot,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function m(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[H,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:Yf(y)}),x}s(m,"refetch"),Il(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[H,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:l}}s(xv,"useCatalogue");function ja(e,t,n,r=!0,o){let i=ze();return ve({queryKey:[H,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await we(Ot,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>Yf(2e3*2**l),"retryDelay")})}s(ja,"useImag\
e");function yv(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(yv,"results");function wv(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)VN(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(wv,"coverLoader");async function VN(e){let t=e.map(r=>r.file),n;try{let r=await we(Ot,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(VN,"read");function QN({viaProfile:e,game:t,shot:n,index:r}){let o=ja(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(QN,"Screenshot");function JN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[m,h]=R(null),[g,x]=R(null),y=I(!1),b=En(r),S=n[g],w=u||it(S)||!!(g&&!S&&b[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function v(){if(!w){if(A)return t.go("games");p(!0),x(null),h(null);
try{let N=await we(Ot,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let C=N.alreadyInstalled?.find(M=>M.sameSource),K=await Yt(r,Ot,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);x(K.job?.id??K.requestId)}catch(N){h(N.message||"Could not add this game.")}finally{p(!1)}}}s(v,"add");let E=m||S?.error?.error;return f(He,
{children:[f(j,{size:"sm",variant:"outline",disabled:w,onClick:v,children:[a(O,{name:w?"loading":A?"check":"add",size:15,spinning:w}),u?"Verifying…":w?"Installing…":k]}),E?a("p",{className:"cs-err\
or",role:"alert",children:E}):null]})}s(JN,"AddGame");function vv({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=ve({queryKey:[H,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await we(Ot,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,m=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?c:p;return de(()=>{m||d(p)},[m,p]),h?a(XN,{game:h,shell:n,jobs:r,back:o},h.commit):f(He,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(O,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(vv,"ListingDetail");function XN({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=ja(o,e.id,e.cover.sha256),l=I(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),f(He,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(Ft,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(JN,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(QN,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(XN,"GameDetail");var qa=20;function ZN({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=jo(),l=ja(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(ZN,"Cover");function kv({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Er(t,n,r),[i,l]=R(""),c=xv(n,!!i.trim()),d=c.data?.games??[],u=fe(wv,[]),[p,m]=R(""),[h,g]=R("title"),[x,y]=R(qa),[b,S]=R(null),[w,A]=R(!1),k=I(null),v=I(null),E=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),N=fe(()=>yv(d,i,p,h),[d,i,p,h]),C=c.isPending||c.needsDescriptions&&!c.isError,K=d.find(T=>T.id===b);de(()=>{if(K||!k.current)return;let T=N.findIndex(D=>D.id===
k.current);if(T>=x){y(Math.ceil((T+1)/qa)*qa);return}let G=[...v.current?.querySelectorAll("button")||[]].find(D=>D.dataset.game===k.current);G?.focus(),G?.scrollIntoView?.({block:"nearest"}),k.current=
null},[K,x,N]),de(()=>{c.isError||A(!1)},[c.isError]);async function M(){c.retryImages();let T=await c.refetch({cancelRefetch:!1});A(T.isError)}s(M,"refresh");function U(T){k.current=T.id,S(T.id)}s(U,
"open");function P(){k.current=N[x].id,y(x+qa)}s(P,"more");function B(T){return z=>{T(z.target.value),y(qa)}}return s(B,"filter"),f("section",{className:"cs-dis",children:[K?a(vv,{entry:K,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,K.id])):f(He,{children:[a(Ds,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{M()},children:[a(O,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(l)})]}),f("select",{"aria-label":"Genre",value:p,onChange:B(m),children:[a("option",{value:"",children:"All genres"}),E.map(T=>a("option",{children:T},T))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||w||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:C?a(st,{quiet:!0,children:"Loading games…"}):!N.length&&c.needsDescriptions?null:N.length?a("div",{ref:v,className:"cs-dis-grid",children:N.slice(0,x).map(T=>a(ZN,{game:T,viaProfile:n,
open:U,batch:c.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&x<N.length?a(j,{size:"sm",variant:"outline",onClick:P,children:"Show \
more"}):null]}),e.games.data?a(Ta,{ctx:t,jobs:o,games:r}):null]})}s(kv,"DiscoverPage");var Av=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var Sv={id:"discover",label:"Discover",Page:kv,flag:"discover",css:[Av]};function e2({game:e,open:t}){let n=ve({queryKey:[H,"captures",e?.id??null],queryFn:s(()=>Gt(mh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Ji,{children:tt(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(Ji,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(e2,"Captures");function bd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Mt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Dt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Jr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Ut(t)?null:a(Os,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Dt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Dt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(e2,{game:t,
open:u&&i},"caps")]}s(bd,"EmulatorBar");function xd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(xd,"OverPlayer");var yd="",Vf=new WeakMap,Ev="hermretro-page-style";function Cv(e){yd=e}s(Cv,"installPageStyles");function wd(){return de(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Vf.get(e);
if(!t){let n=e.getElementById(Ev);n||(n=e.createElement("style"),n.id=Ev,e.head.appendChild(n)),t={count:0,node:n},Vf.set(e,t)}return t.node.textContent!==yd&&(t.node.textContent=yd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),Vf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:yd}):null}s(wd,"PageStyle");var Kv=ye(!0),Tr=ye(0),Wa=ye({}),vd=ye({}),yi=new Map,kd=new Set,Qf=s(e=>`side:${e}`,"sideSurface"),Nv=s(e=>`${H}.emulator.${e}`,"sideKey");var Ad=s((e,t)=>vd.set({...vd.get(),[e]:t}),"wait");function Sd(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=Nv(t.id),r=Qf(t.id),o=document.documentElement.dataset.shell==="portal";o?
Ad(t.id,!0):Lt(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(n2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{yi.delete(t.id),Ad(t.id,!1),wn(r)},"onClose")});return yi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Ad(t.id,!1),wn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Sd,"openSideEmulator");function t2(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(t2,"useOnScreen");function n2({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Mt,i=Qf(r),l=oe(jt),c=oe(Tr),[d]=R(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):Kv),u=I(null),p=t2(u),m=oe(d)!==!1&&p,h=!!oe(vd)[r],g=l===i,x=g&&m&&!o;_(()=>{m&&(h||l===null)&&(Ad(r,!1),Lt(i))},[l,m,h]),_(()=>()=>wn(i),[]);let y=ve({
queryKey:[H,"gameBuildStatus","side",r],queryFn:s(()=>ji(Gt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=I({checking:x,tick:c}),S=y.data?.code==="NO_GAME";_(()=>vs("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&yi.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let V=b.current;b.current={checking:x,tick:c},x&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[x,c]);let w=o?Ko:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[v,E]=R(null),[N,C]=R(!1),K=oe(Wa)[r]??null,M=I(K?.seq??
0),[U,P]=R(null);_(()=>{let V=K?.seq??0;V!==M.current&&(M.current=V,E(null),k(re=>re+1))},[K?.seq]);let B=K?.note&&U!==K.seq?K.note:null,{player:T,opened:z}=$o({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Zt(zn,{id:r},3e4)).data,"queryFn"),enabled:g}),G=I(null),D=I(null),q=y.isError?null:Wo(y.data?.game,T.data),$=!!(g&&q&&v!==q),W=g&&T.data?.url?`${z}:${T.data.url}`:null,
ae=jn({ctx:e,frameKey:W,frameRef:G,onAnnotate:s(V=>qi(e,w,V),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(wd,{},"style"),...g?[a(bd,{capturesOpen:N,ctx:e,focused:ae.focused,game:w,hardwareOn:Y,onAsk:s(()=>Wi(e,w,ae.snap),"onAsk"),onFull:s(()=>{D.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(V=>!V),"onToggleCaptures"),player:T},"bar"),B?f("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>P(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Mn,{game:w,onRefresh:s(()=>k(V=>V+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Pn,{ctx:e,frameKey:W,frameRef:G,game:w,player:T,ready:ae.frame.ready,stageRef:D,visible:!0,
over:a(xd,{game:w,onLater:s(()=>E(q),"onLater"),onReload:s(()=>k(V=>V+1),"onReload"),rebuilt:$},"over")},"player")]:[a(mr,{onBring:s(()=>Lt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(n2,
"SideEmulator");function Rv({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&Sd(e,t)&&document.documentElement.dataset.shell==="portal"&&Bs("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(Rv,"SideEmulatorRow");function r2(e){let t=e?.name==="tool_call"?Dn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==xa||e.error)return null;let n=Yn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(r2,"presentedGame");function Bv(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
kd.has(u))return!1;kd.add(u);let p=Wa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Wa.set(
{...p,[t]:h}),rr("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Tr.set(Tr.get()+1),i||jp()===t?!1:Sd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Bv,"presentGame");
var o2=bn();function Mv(e){let t=o2(e,()=>{kd.clear();for(let l of[...yi.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Dn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Tb.has(u))Tr.set(Tr.get()+1);else if(u===xa){let p=r2(c);p&&Bv(e,p,{fromBuild:p.buildConversation===!0||va(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Tr.set(Tr.get()+1);let u,p=o;try{u=(await Zt(dl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of h)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>m&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||va(x.sessionId)||va(x.conversationId);Bv(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(Mv,"watchBuilds");function Pv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=et(hr);return[a(bd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Mn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(Pv,"Emulator");function Tv({shell:e}){let{player:t}=e;return a(xd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(Tv,"EmulatorOverPlayer");var _v=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function s2({shell:e,canMovePlayer:t}){return a(Rv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(s2,"BelowPlayer");function i2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(i2,"EmulatorBadge");var Iv={id:"emulator",label:"Emulator",Page:Pv,Badge:i2,pad:"flush",BelowPlayer:s2,OverPlayer:Tv,css:[_v],register:Mv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Ha={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Ao=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function us(e){if(!Ao(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(us,"d\
uration");var Ya=s(e=>Ao(e)?`$${e.toFixed(2)}`:"—","usd"),_t=s(e=>Ao(e)?e.toLocaleString("en-US"):"—","count");function Ed(e){return Ao(e)?e<1e4?_t(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Ed,"compact");function rn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(rn,"batchTitle");var Xf={gbdk:"GBDK",gbstudio:"GB Studio"},_r=s(e=>Ao(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),nn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:us},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Ya},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:_t},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:_t},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:_t}],$a=s((e,t)=>Ao(e.of(t))?e.of(t):null,"reported"),Jf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Cd=s(e=>Jf(e)===0,"isRanked");
function Zf(e,t){let n=t.filter(r=>Cd(r)&&$a(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Zf,"best");function Dv(e,t,n){let r=Math.max(0,...n.map(i=>$a(e,i)??0)),o=$a(e,t);
return o===null||r===0?0:o/r}s(Dv,"share");function Ov(e,t,n){let r=s(o=>$a(t,o),"value");return[...e].sort((o,i)=>Jf(o)-Jf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(Ov,"boardOrder");
var Gv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Ao(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Lv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>$a(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(nn[0]),usd:n(nn[1])}}s(Lv,"totals");var a2=[{label:"\
Fastest",metric:nn[0]},{label:"Cheapest to finish",metric:nn[1]},{label:"Fewest mistakes",metric:nn[3]}],Fv=s(e=>a2.map(({label:t,metric:n})=>({label:t,run:Zf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function zv(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Ao(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(zv,"toolRows");function on({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(on,"useStoreChange");function em({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ve({enabled:o,queryKey:[H,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Jm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(em,"useCover");function Kd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>vt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Kd,"run\
Labels");function wi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=em({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Ft,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Ha[r.state]:"No game"})}s(wi,"RunCart");function vi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(cn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(vi,"RunName");var Nd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Ha[e.state]??e.state}),"RunState");var l2=5,Uv=212,c2=40,d2=6,u2=s(e=>Math.max(0,Math.min(d2,Math.floor((e+c2)/Uv)-1)),"stacksThatFit");function jv(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Ha.stopped:`${t} of ${e.runs.length} finished`}}s(jv,"batchState");function qv({batch:e}){let{state:t,told:n}=jv(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(qv,"BatchState");function Wv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=em({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=vt(r.model);return a(Ft,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(Wv,"StripCart");function $v({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=jo(),d=rn(n),u=_r(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(Wv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(qv,{batch:n})]})}s($v,"BatchRow");function p2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=jo(),l=rn(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,l2).map(c=>a(Wv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${_r(n)}, ${jv(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(qv,{batch:n})]})]})}
s(p2,"BatchStack");function Hv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[l,c]=R(5*Uv);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Kt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,u2(l)).map(d=>a(p2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(Hv,"BatchShelf");var f2=8;function tm({target:e,store:t,reread:n,onDeleted:r}){let o=on({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(Vm,{batches:u});p&&r(p.deleted)},
"remove"),d=a(xt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(yt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(It,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(tm,"useDeleteBatches");function Yv({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),h=tm({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;h.ask(p,y?rn(y):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>f2,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a($v,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(Yv,"AllBatches");var nm="benchmark",m2=2e4,h2=3e3,Vv=s(e=>Lt(nm,e),"takePlayer"),Va=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function Qv({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(jt)===nm,[d,u]=R(0),[p,m]=R(null),h=I(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>wn(nm),[]);
let x=I(c);_(()=>{c?x.current=!0:x.current&&l()},[c]);let[y,b]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let C=c;return C&&t.call(nh,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>C&&b({attempt:d,...K})),()=>{C=!1}},[d,c]);let w=c&&S.data?.url?`${d}:${S.data.url}`:null,k=jn({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=s(()=>u(C=>C+1),"again"),E=I({heard:!1,wait:null});_(()=>{let C=E.current={heard:!1,wait:null},K=s(M=>{h.current&&M.source===h.current.contentWindow&&M.data?.cs===
qt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(C.wait)}},[w]);let N=s(()=>{let C=E.current,K=s(()=>{C.heard||
m(w),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?K():C.wait=setTimeout(K,h2)},"onLoad");return _(()=>{if(!w||k)return;let C=setTimeout(()=>m(w),m2);return()=>clearTimeout(C)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Mn,{game:g,onRefresh:v,
player:S,refreshing:S.isFetching}),w&&p===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Va,{onClick:v})]})}):a(Pn,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:N,player:S,ready:k,visible:!0})]})}s(Qv,"PlayView");var g2=[1,2,3,4,5];function Rd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=on({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(sh,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:g2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(Rd,"Stars");var Jv=s(e=>e.stopPropagation(),"keep"),b2={key:"time",down:!1};function x2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Dv(e,t,n)*100)}%`}})})]})}s(x2,"Measure");function y2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...nn.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(y2,"Head");function w2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:Jv,role:"cell",children:!i&&r.result?a(Rd,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Jv,role:"cell",children:r.game?.playable?a(Va,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(w2,"After");function Xv({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=b2,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let x=nn.
find(w=>w.key===d.key),y=c?r:Ov(r,x,d.down),b=new Map(nn.map(w=>[w.key,c?null:Zf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(y2,{onSort:s(w=>u({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,A)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:s(()=>p(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Cd(w)?A+1:""}),a("span",{role:"cell",children:a(wi,{batch:n.id,label:o.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(vi,{catalog:i,label:o.
get(w.folder),marks:l,run:w}),a(Nd,{run:w})]}),...nn.map(k=>a(x2,{metric:k,off:!c&&!Cd(w),run:w,runs:r,top:b.get(k.key)===w},k.key)),a(w2,{batch:n,label:o.get(w.folder),onPlay:m,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}s(Xv,"Board");var Zv="Other",e1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],v2=s(e=>e1.find(([,t])=>t.test(e))?.[0]??Zv,"kindOf"),k2=s(e=>e.reduce((t,n)=>t+n,0),"total");function t1(e){let t=zv(e);return[...e1.map(([n])=>n),Zv].map(n=>({name:n,tools:t.
filter(r=>v2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>k2(n.tools.map(i=>i.counts[o])))}))}s(t1,"toolKinds");var A2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function S2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:A2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(S2,"kindRows");function n1({runs:e,labels:t,open:n=[],onOpen:r}){let o=t1(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>S2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(n1,"ToolTable");function E2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=Fv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(wi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(E2,"Verdicts");
function C2({batch:e,runs:t}){let n=Lv(t),r=e.effort?ar.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",us(n.seconds)],["Cost",
Ya(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(C2,"Asked");function r1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:x,reread:y,again:b}){let S=on(
{call:t.call,store:n,reread:y}),w=tm({target:t,store:n,reread:y,onDeleted:m}),A=S.busy||w.busy,k=S.problem||w.problem,v=r.state==="running",E=Rn(v),{runs:N}=r,C=N.filter(B=>!["waiting","running"].includes(
B.state)).length,K=v?N.map(B=>Gv(B,E)):N,M=s(async()=>{await S.ask(ah,{batch:r.id}),x()},"stop"),U=s(async()=>{let B=await S.ask(Xm,{batch:r.id});B&&await un(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=s(async()=>{let B=await S.ask(ll,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:T,model:z})=>({provider:T,model:z})),effort:r.effort,turns:r.turns});B?b.started(B.batch):x()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:rn(
r)}),a("span",{className:"cs-bm-note",children:_r(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(C+1,N.length)}\
 of ${N.length}`:r.state}),v?a(j,{disabled:A,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:A,onClick:U,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:A,
onClick:s(()=>w.ask([r.id],rn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:A||b.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(C2,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(E2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(Xv,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:x,reread:y,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(n1,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:c.open,runs:N}),w.dialog]})}s(r1,"BatchView");var K2="custom";function Bd(e){let t=ve({...Li(ze(),[H,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return fe(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==K2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(Bd,"useCatalog");var s1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),i1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function N2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(nn.map(c=>[c.key,
s1(l.map(c.of).filter(i1))])),rating:s1(i.map(c=>c.rating).filter(i1))}})}s(N2,"modelRows");var R2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function a1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ve({queryKey:[H,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Qm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=fe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=fe(()=>N2(c??[]),[c]),u=fe(()=>Kd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:rn(h)}),a("span",{className:"cs-bm-note",children:_r(h)}),a("span",{className:"cs-bm-note",children:Xf[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...nn.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(vi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Xf[h.kind]},"kind")]})}),a("td",{children:`${_t(h.finished)} of ${_t(
h.runs)}`}),...nn.map(g=>a("td",{className:R2(d.filter(x=>x.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(a1,"CompareVie\
w");var l1=s((e,t)=>e.map((n,r)=>a(Cn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function c1({items:e,running:t}){let n=Mr(e);return n.flatMap((r,o)=>{let i=Da(r,null),l=t&&
o===n.length-1;return[...l1(i.intro,`i${r.key}`),i.entries.length||l?a(za,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...l1(i.outro,`o${r.key}`)]})}s(c1,"SimpleChat");var B2=6,M2=600,P2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,rm=s(e=>e<10?`${e.toFixed(1)} s`:us(e),"stepSeconds");function T2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(T2,"sentCode");function _2(e){let t=Yn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(_2,"returnedCode");function I2(e){let t=e.split(P2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(I2,"colored");function d1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,B2).join(`
`).slice(0,M2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?I2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(d1,"Clamped");var u1=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),p1=Ur(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),m=u??{args:t,returned:n},h=T2(e,m.args),g=fe(()=>typeof m.returned=="string"&&m.returned?_2(m.returned):null,
[m.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(_s,{since:c})]}):typeof d=="number"?a("span",{children:`took ${rm(d)}`}):null,g?a("span",{children:`returned ${Ed(r??n.length)} characters`}):null]}),a(u1,
{label:"Sent",children:h?a(d1,{code:h,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(u1,{label:"Returned",children:a(d1,{bad:l==="failed",code:g,more:x})}):null]})});var D2=[];function O2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ds,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(is,{assets:D2,named:!0,tool:e}),a(p1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(O2,"stepView");function G2(e){return a(ds,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${rm(e.took)}`}):null]})},`call${e.number}`)}s(G2,"callView");function L2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>O2(o,n,r)):e.kind==="call"?G2(e):e.kind==="thought"||e.
kind==="assistant"?a(ds,{at:e.at,since:n,children:a(hd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(L2,"itemView");function f1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>L2(o,i,n,r))})})}s(f1,"TechnicalChat");var F2=2e3,z2=200,U2=32e3,j2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function q2(e){let{message:t,notLoaded:n}=Ee(e);return n||e?.code===4007||j2.test(t.trim())}s(q2,"ref\
used");function W2(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:z2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(q2(y)){l(!0);return}h+=1}!p&&(n||!x)&&(m=setTimeout(g,Math.min(F2*2**h,U2)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(W2,"useChatRows");var m1=[["s\
imple","Simple"],["technical","Technical"]],$2=m1.map(([e])=>e);function h1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=W2(e,t,n),d=fe(()=>Ar(l,n,null,!0),[l,n]),u=d.
find(x=>x.kind==="user")?.at,[p,m]=R("simple"),h=I(null),g=I(!0);return de(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:m1.map(([x,y],b)=>a("button",{...pa($2,p,b,m,!1),"aria-checked":x===p,onClick:s(
()=>m(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(c1,{items:d,running:n}):a(f1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(h1,"LiveChat");async function H2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(Zd,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(H2,"readStored");function g1({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=fe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[H,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>H2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=fe(()=>c?Ar(c.messages,!1,null,!0,!0):null,[c]),u=_e(async p=>{let m=await o.current(Zd,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:Dn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(g1,"useStoredChat");function Y2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(Y2,"clockAt");var V2=s(e=>Vt({name:e})[1],"words");function b1({target:e,store:t,batch:n,run:r}){let o=ve({enabled:!!r.result,queryKey:[H,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(dh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(b1,"useTimeline");function x1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:Y2(t.at)}),a("span",{children:V2(t.tool)}),t.calls>1?a("small",{children:`×${_t(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${_t(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${_t(e.more)} more`}):null]}):null}s(x1,"Timeline");var Q2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],y1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),_t(n)]),"byUse"),ps=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function om({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(om,"List");function J2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(ps,{label:"Time",value:us(t)}),a(ps,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ya(e.cost?.usd)}),a(ps,{label:"Model calls",value:_t(e.calls)}),a(ps,{label:"Tool calls",value:_t(e.tool_calls)}),a(ps,{bad:e.tool_errors>0,label:"Mistakes",value:_t(e.tool_errors)}),a(ps,
{label:"Builds",value:_t(e.builds)}),e.kind?a(ps,{label:"Made with",value:Dl[e.kind]}):null]})}s(J2,"Facts");function w1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=ze(),h=on({call:e.call,store:t,reread:p}),g=b1({target:e,store:t,batch:n.id,run:r}),x=g1({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",S=y??r.live,w=Rn(b),A=s(
async()=>{await h.ask(Zm,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[H,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=y1(S?.tools),
E=y1(g?.errors),N=a(x1,{data:g}),C=[r.game?.playable?a(Va,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>Vn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${rn(n)} · ${_r(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(wi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(vi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Nd,{run:r}),y?a(Rd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(J2,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(h1,{
fallback:N,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):N,f("aside",{className:"cs-bm-side",children:[S?a(om,{label:"Tokens",rows:Q2.map(([K,M])=>[K,Ed(S.tokens?.[M])])}):
null,v.length?a(om,{label:"Tools",rows:v}):null,E.length?a(om,{label:"Mistakes",rows:E}):null]})]})]})}s(w1,"RunView");var X2=600,Z2=new Set(["STORE_CHANGED","FLAG_OFF"]),Qa={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},v1=s(e=>Object.keys(Qa).find(t=>Qa[t].fields.includes(e)),"groupOf"),eR={prompt:null,text:"",models:[],
effort:"high"},sm=new Map;function tR(e,t){let n=new Set,r=new Set,o={...eR,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,x=0,y=0,b=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:x},n.forEach(v=>v())},"show"),w=s(v=>{let E=JSON.stringify(o.models);for(let[N,{fields:C}]of Object.entries(Qa))r.has(N)||(o={...o,...Object.fromEntries(C.filter(K=>K in v).
map(K=>[K,v[K]]))});g+=JSON.stringify(o.models)===E?0:1},"refresh");async function A(){if(p){m=!0;return}if(u||!c||!r.size)return;let v=[...r],E=Object.fromEntries(v.flatMap(K=>Qa[K].fields.map(M=>[M,
o[M]]))),N=[];r.clear(),p=!0,m=!1;try{let K=await c(ch,{store:e,...E});if(K?.ok){i=null,N=v.filter(U=>!Qa[U].kept(K.setup,E));let M=g;w(Object.fromEntries(Object.entries(K.setup).filter(([U])=>!v.includes(
v1(U))))),x=g===M?x:Date.now()}else N=v,Z2.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";S()}catch{N=v}finally{p=!1,y=Date.now()}let C=r.size>0||m;N.forEach(K=>r.add(K)),C&&A()}
s(A,"send");let k=s(()=>{clearTimeout(b),b=setTimeout(()=>{A()},X2)},"later");return{get:s(()=>l,"get"),listen:s(v=>(n.add(v),()=>n.delete(v)),"listen"),change:s(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(E=>r.add(v1(E))),o={...o,...v},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(b),A()},"flush"),reach:s((v,E)=>{c=v,d=E},"reach"),answered:s((v,E)=>{u=!1,!p&&E>y&&(w(v),
S()),r.size&&k()},"answered")}}s(tR,"makeDraft");function k1(e,t){let n=JSON.stringify([e,t.store]);return sm.has(n)||sm.set(n,tR(t.store,t.setup)),sm.get(n)}s(k1,"draftFor");var nR=80;function im({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(im,"MenuChoice");function A1({effort:e,onChange:t}){let n=Ap(),r=ar.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Sp,role:"menu",children:ar.map(([i,l])=>a(im,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(A1,"EffortMenu");function Md({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=Ap(),[g,x]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(x(null),m())},[h.open]);let w=s(async N=>{let C=h.opening(),K=await N;C()?K&&h.close():m()},"answered"),A=s((N,C)=>{
w(u(N,C))},"save"),k=s(N=>{h.close(),d(N)},"choose"),v=s((N,C,K)=>f("button",{disabled:C,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),E=g===
null?[n?v("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,v("Save as new",S||!r,()=>x("")),n?v("Delete",S,()=>{w(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:nR,onChange:s(N=>x(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(O,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:Sp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(N=>a(im,{disabled:S,on:N.id===n?.id,onClick:s(()=>k(N.id),"onClick"),children:N.name},N.
id)),a(im,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Md,"SavedMenu");var S1=24,rR=6,C1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),E1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function oR({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Ii(e),d=I(null),{providers:u}=t,
p=fe(()=>qr(u),[u]),m=fe(()=>new Set(n.map(g=>dr(g.provider,g.model))),[n]),h=Di(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Oi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Ks(()=>{}):null,onStar:c,picked:s(g=>m.has(dr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(oR,"ModelPanel");function sR({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=vt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(C1,{}):a(cn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(sR,"ModelChip");function K1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=on({call:l,store:n.store,reread:c}),[h,g]=R(!1),x=I(null),[y,b]=R(null),S=n.lineups!==null&&n.asked>=o.alone,w=S?u.find(M=>y?M.id===y.id:E1(M.models,
p))??null:null;_(()=>{b(null),n.asked<o.alone&&c()},[o.taken]);let A=fe(()=>qr(i.providers),[i.providers]),k=s(M=>{let U=p.filter(P=>P.provider!==M.provider||P.model!==M.model);(U.length<p.length||p.length<
S1)&&(b({id:w?.id??null}),r.change({models:U.length<p.length?U:[...p,M]}))},"toggle"),v=s(async(M,U)=>{let P=await m.ask(th,{id:U,name:M,models:p});return P&&(d({lineups:P.lineups}),b({id:P.lineup})),
!!P},"save"),E=s(async()=>{let M=await m.ask(eh,{id:w.id});return M&&(d({lineups:M.lineups}),b({id:null})),!!M},"remove"),N=s(M=>{let U=u.find(P=>P.id===M);b({id:U?.id??null}),U&&r.change({models:U.models})},
"choose"),C=s(M=>A.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),K=s(M=>`${M.provider}:${M.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,rR).map(M=>a("i",{children:a(cn,{className:"cs-bm-chip-mark",letters:C(M),slug:M.
provider})},K(M)))},"marks"):null,p.every(i.available)?null:a(C1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:h,onOpenChange:g,children:h?f(yt,{className:"cs-bm-sheet",onCloseAutoFocus:s(M=>{M.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Md,{busy:m.busy,changed:w?!E1(w.models,p):!0,chosen:w,items:u,off:!S,onChoose:N,onClosed:m.forget,onDelete:E,onSave:v,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(sR,{mark:C(M),missing:!i.available(M),onRemove:s(()=>k(M),"onRemove"),pair:M,provider:i.providers.find(U=>U.slug===M.provider)},K(M)))}),a(
oR,{catalog:i,ctx:e,full:p.length>=S1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(K1,"ModelsBox");var iR=8e3;function N1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=on({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let x=t.choices(),y=await c.
ask(oh,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(rh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(x=>x.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Md,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:iR,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(N1,"PromptBox");function aR({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ll,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(aR,"RunBox");function R1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=k1(t.key,n),c=oe(l),d=Bd(t),u=on({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(N1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(K1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(A1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(aR,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(R1,"Setup");function B1(){let e=ue(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Un;if(ue()!==e)throw new Error(
"The connection changed.");return gt(n,o,i)},"call")}}s(B1,"benchmarkTarget");var M1=2e3,Pd="plugin.hermretro.benchmark";function P1({target:e,store:t,open:n}){let r=ve({queryKey:[H,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(lh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?M1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ve({enabled:!!n,queryKey:[H,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(ih,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?M1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof F.
onEvent=="function"?F.onEvent(Pd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(P1,"useWatch");var lR=s(()=>nr().replaceAll("-","").slice(0,16),"requestId");function cR({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),[x,y]=R({}),b=I(
null),[S]=R(()=>Date.now()),w=Bd(t),A=fe(()=>qr(w.providers),[w.providers]),{history:k,batch:v,refresh:E}=P1({target:t,store:n.store,open:l?.batch??null}),N=k.data?.ok?k.data.batches:null,C=N?.find(Y=>Y.
state==="running")??null,K=!!N&&k.dataUpdatedAt>=S;_(()=>{l===void 0&&K&&c(C?{batch:C.id}:null)},[l,K,C]);let M=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,U=M&&l.run?M.runs.find(Y=>Y.folder===
l.run):null,P={catalog:w,marks:A,store:n.store,target:t},B=s(Y=>(b.current?.asked!==Y&&(b.current={asked:Y,request:lR()}),b.current.request),"requestFor"),T=s(Y=>{b.current=null,E(),c({batch:Y.id})},"\
started"),z=s(Y=>{c(null),m(Y)},"compare"),G=s(Y=>{c(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),m(V=>V?.some(re=>Y.includes(re))?null:V)},"close"),D=s(Y=>{E(),G(Y)},"left");
_(()=>typeof F.onEvent=="function"?F.onEvent(Pd,Y=>Y?.payload?.deleted&&G(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&g(!1)},[N]);let q=fe(()=>Kd(M?.runs??[],w),[M,w]),$=h?"\
All batches":"Benchmark",W=d&&M?.id===d.batch?M.runs.find(Y=>Y.folder===d.run):null,ae=s(Y=>{Vv(()=>u(null)),u({batch:M.id,run:Y})},"onPlay");if(W)return a(Qv,{...P,back:U?q.get(U.folder):rn(M),batch:M,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:W},`play ${W.folder}`);if(U)return a(w1,{...P,batch:M,label:q.get(U.folder),onBack:s(()=>c({batch:M.id}),"onBack"),onPlay:ae,refresh:E,reread:r,run:U},"run");
if(M)return a(r1,{...P,again:{off:!!C,requestFor:B,started:T},arranged:x.batch===M.id?x:{},back:$,batch:M,ctx:e.ctx,labels:q,onArrange:s(Y=>y(V=>({...V.batch===M.id?V:{},...Y,batch:M.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:D,onPlay:ae,onRun:s(Y=>c({batch:M.id,run:Y}),"onRun"),refresh:E,reread:r},"batch");if(p&&!l)return a(a1,{...P,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let Y=v.data?.error||v.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${$}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&N?.length?a(Yv,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:z,onDeleted:D,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Vr,{id:"platformer"},"level"),i,a(R1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!C,requestFor:B,started:T,refresh:E}},"setup"),N?.length?a(Hv,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(cR,"Views");var am=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function T1({shell:e}){let t=ze(),n=B1(),r=[H,"benchmark",n.key],o=ve({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Ym),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof F.onEvent=="function"?F.onEvent(Pd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return am(a(cR,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?am([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):am([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(T1,"Benchmark");var _1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var I1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var D1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var dR="96px",uR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",pR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",O1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${uR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${pR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${dR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var G1={id:"benchmark",label:"Benchmark",Page:T1,pad:"flush",css:[_1,O1,I1,D1],flag:"benchmark"};var lm=[bv,xy,Sv,Iv,G1];var L1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),F1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var z1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Td(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Td,"rngOf");var St=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Qt=32;function U1(e){let t=Math.ceil(e.W/Qt)+1,n=Math.ceil((e.H+64)/Qt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Qt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Qt)),u=Math.max(0,Math.floor((l.y+64)/Qt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Qt));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(U1,"indexColliders");function fs(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Qt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Qt)),d=Math.max(0,Math.floor((n.y-8+64)/Qt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Qt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(fs,"near");function Jt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
fs(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?fs(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)St(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)St(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Jt,"physStep");function j1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of fs(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of fs(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(j1,"solidAt");var ms=2,q1=1e3/60,fR=150,mR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function hR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ms),Math.ceil((i.right-n.left)/ms)])}return r}s(hR,"flatSpans");function W1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,S="",w="",
A="",k=null,v=null,E=null,N=0,C=null,K=null,M=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ms}px`);let U=s(()=>{k!==null&&l(k),k=null,E=null},"pause"),P=s($=>{if(k=null,g()||
M()){U();return}N+=Math.min(100,$-(E??$)),E=$;let W=0;for(;N>=q1&&W<4;)b.step(),N-=q1,W++;W&&b.render(),k=i(P)},"frame"),B=s(()=>{if(v=null,g())return;let $={width:e.offsetWidth,height:e.offsetHeight};
if($.width<40||$.height<40){U();return}let W=Math.ceil($.width/ms),ae=Math.ceil($.height/ms),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=hR(e,t),re=JSON.stringify(V),ee=Ll(e,p),ne=mR(ee.rgb);if(ee.
css!==A&&e.style.setProperty("--cs-at-bg",ee.css),A=ee.css,!b||b.W!==W||b.H!==ae||S!==re){let ge=b;if(b=n(o),b.build(W,ae,{flat:V}),S=re,t.style.width=`${W*ms}px`,t.style.height=`${ae*ms}px`,b.attach(
t,ne),M())for(let pe=0;pe<90;pe++)b.step();ge&&Object.assign(b,{score:ge.score,coinsGot:ge.coinsGot}),(Y||ge?.arriving)&&(b.arrive(),b.arriving=Y),b.render()}else w!==ne&&(b.setPalette(ne),b.render());
!!b.arriving!==Y&&(Y&&b.arrive(),b.arriving=Y,b.render()),w=ne,!M()&&k===null&&(k=i(P))},"sync"),T=s(($,W=!b)=>{g()||v!==null||C||(W?C=u(()=>{C=null,B()}):v=c(B,$))},"schedule"),z=s(()=>{C?.(),C=null,
v!==null&&d(v),v=null},"cancelSync"),G=s(()=>{(g()||M())&&U(),!C&&(z(),T(0))},"motionChanged"),D=s(()=>{if(g())U(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let $=m("data-at-f\
lat",()=>T(fR)),W=y(()=>T(0));K=s(()=>{$(),W()},"unwatchPage")}z(),T(0,!0)},"visibilityChanged"),q=x(D);return h?.addEventListener("change",G),D(),()=>{U(),z(),K?.(),q(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",G)}}s(W1,"runAttract");function H1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of gR(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(H1,"buildSurfaces");function gR(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of fs(e,e.sGrid,d))if(St(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(gR,"standRuns");function bR(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of fs(e,e.sGrid,c))if(St(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(bR,"trimSpan");function gs(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(gs,"surfaceAt");function Ir(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=Jt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:gs(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Ir,"simulate");function Y1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Jt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(Y1,"trail");function dm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Jt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:gs(e,r.x+10/2,r.y+28)}return null}s(dm,"landsFrom");var $1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function V1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of $1)r(Ir(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of $1)r(Ir(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Ir(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Ir(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(V1,"edgesFor");function Id(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Id,"withoutMovers");function Q1(e){Id(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,V1(e,t))})}s(Q1,"buildEdges");function J1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of bs(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,E)=>E.y-v.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((v,E)=>{if(v>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let N=E;N<E+3;N++)if(!t(N,v)||e.at(N,v)!==0||e.at(N,v-1)!==0||e.at(N,v-2)!==0||e.
at(N,v+1)!==0||N>0&&e.at(N-1,v)!==0&&N===E||e.at(N+1,v)!==0&&N===E+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let E of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+v,E)){x={r:m+v,c:E};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:S}=x;for(let v=S;v<S+3;v++)e.grid[b*e.cols+v]=5;let w={x:S*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let A=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Qt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Qt));v++)for(let E=Math.max(0,Math.floor(w.x/Qt));E<=Math.min(A-1,Math.floor((w.x+w.w)/Qt));E++)e.oGrid[v*A+E].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!bR(e,k)){i.add(p.id);continue}e.surfaces.push(k),Id(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,V1(e,v))}),l++}return l}s(J1,"connect");function bs(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(bs,"shortest");function X1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(X1,"firstEdge");function Z1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(St({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&St({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),l=n*r>38e4?56:42,c=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<l),"crowded"),d=s((x,y)=>{let b=[];for(let S of x){
let w={x:S.x,y:S.y,w:12,h:16};if(i(w)||c(w))return null;b.push(S)}for(let S of b)y&&(S.arc=y),e.coinSpots.push(S);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Id(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of b){
let w=Y1(e,S.tx,y.y,S.lx);if(!w)continue;let A=[],k=null;for(let K of w)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let v=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let E=Math.floor((v.length-Math.min(4,v.length))/2),N={from:x,to:S.to,tx:S.tx,lx:S.lx,coins:[]},C=d(v.slice(E,E+Math.min(4,v.length)),N);if(C){N.coins=
C,e.arcs.push(N);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&h[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of h)x.sort(()=>t()-
.5);let g=[];for(let x=0;h.some(y=>y.length);x++){let y=h[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(S=>S.from===x.id||S.to===x.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let S=0;S<y&&e.coinSpots.length<m;S++){let w=x.l+S*b,A=w+b,k=A-w>=90&&t()<.6?3:2,v=30,E=t()<.25?52:0,N=(k-1)*v,C=w+N/2+t()*Math.max(
0,A-w-N);d(Array.from({length:k},(K,M)=>({x:Math.round(C+(M-(k-1)/2)*v)-6,y:x.y-22-E})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let A of e.surfaces)
x.x+6>=A.l-1&&x.x+6<=A.r+1&&A.y>=x.y+16&&(!b||A.y<b.y)&&(b=A);if(!b)return!1;let S={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(St(S,y))return!0;let w={...S,vy:-6.6};for(let A=0;A<90;A++){if(Jt(e,w,
!1),St(w,y))return!0;if(w.vy===0&&A>2)break}return!1})}s(Z1,"placeCoins");function ek(e,t,n,{flat:r=[]}={}){let o=Td(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((P,B)=>P<0||P>=i||B<0||B>=l?0:d[B*i+P],"at"),p=s((P,B,T)=>{P>=0&&P<i&&
B>=0&&B<l&&(d[B*i+P]=T)},"set"),m=s(P=>c+P*24,"cellY"),h=s((P,B)=>B>=1,"free"),g=l-2;for(let P=0;P<i;P++)p(P,g,1),p(P,g+1,2);let x=new Uint8Array(i),y=s((P,B)=>{for(let T=Math.max(0,P);T<=Math.min(i-1,
B);T++)x[T]=1},"claim"),b=s((P,B)=>{for(let T=P;T<=B;T++)if(T<2||T>i-3||x[T])return!1;return!0},"open"),S=[],w=s((P,B,T)=>{for(let z=1;z<=T;z++)p(P,g-z,6),p(P+1,g-z,6);S.push({c:P,dir:B,h:T,x:P*24,y:m(
g-T),timer:60+Math.floor(o()*300)}),y(P-1,P+2)},"pipe");for(let[P,B]of r)y(Math.floor(P/24)-1,Math.ceil(B/24));if(i>=10&&l>=6){!x[1]&&!x[2]&&(w(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let B=0;B<P*3&&S.length<2+P;B++){let T=4+Math.floor(o()*(i-8));b(T-1,T+2)&&w(T,o()<.5?-1:1,2)}}let A=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let B=0;B<P*6&&A.length<
P;B++){let z=3+Math.floor(o()*(i-6-2));if(b(z-2,z+2+1)){for(let G=z;G<z+2;G++)p(G,g,0),p(G,g+1,0);A.push({c0:z,c1:z+2-1}),y(z-2,z+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let B=0,T=0;B<P*6&&T<P;B++){
let z=2+Math.floor(o()*2),G=3+Math.floor(o()*(i-6-2*z));if(b(G-1,G+2*z)){for(let D=0;D<z;D++)for(let q=0;q<=D;q++)p(G+D,g-1-q,8),p(G+2*z-1-D,g-1-q,8);y(G-1,G+2*z),T++}}}if(l>=18){let P=Math.floor(i/30);
for(let B=0,T=0;B<P*8&&T<P;B++){let z=4+Math.floor(o()*Math.min(6,l/4)),G=4+Math.floor(o()*(i-9)),D=b(G-1,G+2);for(let q=1;q<=z+2&&D;q++)for(let $=G-1;$<=G+2;$++)(!h($,g-q)||u($,g-q)!==0)&&(D=!1);if(D){
for(let q=1;q<=z;q++)p(G,g-q,8),p(G+1,g-q,8);p(G-1,g-z,5),p(G+2,g-z,5),y(G-1,G+2),T++}}}let k=[],v=s((P,B,T=3)=>{for(let z=0;z<=T;z++)if(u(P,B+z)!==0&&z>0)return!1;return u(P,B)===0},"clear");{let P=[];
for(let B=g-3;B>=1;B-=3)P.push(B);P[P.length-1]>1&&P.push(1),P.forEach((B,T)=>{let z=T===P.length-1,G=(T%2?0:3)+Math.floor(o()*2),D="";for(;G<i;){let q=z?3+Math.floor(o()*3):3+Math.floor(o()*2),$=[];for(let ne=G;ne<
Math.min(i,G+q);ne++)$.push(ne);let W=s(ne=>u(ne,B-1)===0&&(B<2||u(ne,B-2)===0),"head"),ae=$.filter(ne=>h(ne,B)&&u(ne,B)===0&&W(ne)&&v(ne,B,2)),Y=$.filter(ne=>h(ne,B)&&u(ne,B)===0&&W(ne)&&v(ne,B,2)),V=o();
(z||T===0)&&(V=0);let re=V<.52?"ledge":V<.84?"brick":"qline";re===D&&re!=="ledge"&&(re="ledge"),re==="island"&&(B>g-4||Y.length<3||Y.some(ne=>!h(ne,B+1)||u(ne,B+1)!==0))&&(re="ledge"),(re==="brick"||re===
"qline")&&Y.length<3&&(re="ledge");let ee=!1;if(re==="ledge")for(let ne of ae)p(ne,B,5),ee=!0;else if(re==="brick"){for(let ge of Y)p(ge,B,3);let ne=Y[1+Math.floor(o()*(Y.length-2))];p(ne,B,4),ee=!0}else if(re===
"island"){for(let ne of Y)p(ne,B,1),p(ne,B+1,2);ee=!0}else{for(let ne=0;ne<Y.length;ne+=2)p(Y[ne],B,4);ee=!0}ee&&(D=re),G+=q+(ee?2+Math.floor(o()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let P of[1,-1]){
let B=Math.max(4,Math.floor(i/4)),T=[];for(let D=3;D<g-3;D++)for(let q=0;q<B;q++){let $=P>0?i-1-q:q;(u($,D)===5||u($,D)===3)&&u($,D-1)===0&&u($-P,D-1)===0&&h($,D-1)&&T.push([$,D])}if(!T.length)continue;
let[z,G]=T[Math.floor(o()*T.length)];p(z,G-1,7),E.push({c:z,r:G-1,x:z*24,y:m(G-1),timer:100+Math.floor(o()*200),dir:-P})}let N=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(u(P,g)===1&&u(P,g-1)===0&&u(P+
1,g-1)===0){N={x:P*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let P of A){let B=g-3,T=P.c0*24-40,z=(P.c1+1)*24-8+48;for(let G=Math.floor(T/24)-1;G<=Math.ceil(z/24);G++)for(let D of[B,B-1])u(G,D)===
5&&p(G,D,0);for(let G=Math.floor(T/24)-2;G<=Math.ceil(z/24)+1;G++)for(let D of[B-2,B-3])(u(G,D)===3||u(G,D)===4)&&p(G,D,5)}let C=[],K=[];for(let P=0;P<l;P++){let B=0;for(;B<i;){let T=u(B,P);if(T===1||
T===2||T===3||T===6||T===7||T===8){let z=B;for(;z+1<i&&[1,2,3,6,7,8].includes(u(z+1,P));)z++;C.push({x:B*24,y:m(P),w:(z-B+1)*24,h:24,kind:"tile"}),B=z+1}else if(T===4){let z={c:B,r:P,x:B*24,y:m(P),active:!0,
bump:0,reset:0};k.push(z),C.push({x:z.x,y:z.y,w:24,h:24,kind:"block",ref:z}),B++}else if(T===5){let z=B;for(;z+1<i&&u(z+1,P)===5;)z++;K.push({x:B*24,y:m(P),w:(z-B+1)*24,h:8,kind:"ledge"}),B=z+1}else B++}}
let M=[];for(let P of A){let B=m(g-3);if(B<48)continue;let T=P.c0*24-40,z=(P.c1+1)*24-8,G={x:T,y:B,w:48,h:8,x0:T,x1:z,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(G),K.push(G)}let U={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:C,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:M,cannons:E,flag:N,rng:o,groundY:m(g)};U1(U),H1(U),Q1(U),U.steps=J1(U,h),Z1(U,o),U.decos=[];for(let P=0;P<
i;P++){if(u(P,g)!==1||u(P,g-1)!==0)continue;let B=o();B<.22?U.decos.push({type:"bush",x:P*24,y:U.groundY}):B<.36?U.decos.push({type:"flower",x:P*24+4,y:U.groundY,ph:Math.floor(o()*60)}):B<.42&&U.decos.
push({type:"tree",x:P*24,y:U.groundY})}return U}s(ek,"buildLevel");var tk={pickGoal(e){let t=this.L,n=this.girl,r=bs(t,e.id),o=[],i=s((m,h,g)=>{let x=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(x=>x.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let x=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(x?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Jt(i,l,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&St(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,y=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!St(l,y))&&!!gs(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(dm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(dm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:gs(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?gs(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Ir(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=bs(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:gs(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Ir(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=bs(t,c.id),e.pathsFrom=c.id);let m=X1(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let x of h){let y=Ir(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
m*40,-m*40,m*70,-m*70]){let y=Ir(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Jt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&St(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)St(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var xR=[-1,1],yR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],wR={bug:[20,15],spiny:[20,14],blob:[18,13]},nk={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Jt(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Jt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=wR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Jt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;j1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),St(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!St(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};St(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,St(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of xR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of yR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var rk={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Dd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:rk,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:rk,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var vR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],um=vR.map(e=>[...e].reverse().join("")),kR=22,Od=12,Gd=15,pm=s(([e,t])=>[kR-1-e,t],"ngM"),fm={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(pm),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(pm),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(pm)},ok=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],AR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function ak(){return Array.from({length:40},()=>Array(30).fill("."))}s(ak,"ngGrid");function Dr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Dr,"ngPut");function Xa(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Dr(e,n+l,r+i,o[l])})}s(Xa,"ngStamp");function mm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Dr(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(mm,"ngLine");function Za(e,t,n,r,o,i){
mm(e,t,n,r,o,i),mm(e,t+1,n,r+1,o,i)}s(Za,"ngThick");var Ld=s(e=>e*Math.PI/180,"ngRad");function sk(e,t,n,r,o,i){let l=e+Math.sin(Ld(n))*o,c=t+Math.cos(Ld(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Ld(
d))*i,ey:c+Math.cos(Ld(d))*i}}s(sk,"ngLimb");function lk(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(lk,"ngOutline");function Fd(e,t,n=()=>!0){let r=ak();t(r),lk(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Fd,"n\
gLayer");var xs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function ik(e){let t=ak(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[K,M]=e.legs[C];return{k:C,...sk(n+(C==="f"?1:-2),i,K,-M,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-ok.length,m=p+1,h=n-Od+d,g=p-um.length+1+(e.lag||0),x=s(C=>{let K=n+d+(C==="\
f"?xs.dx:-xs.dx),[M,U]=e.arms[C];return{sx:K,...sk(K,m+1,M,U,xs.upper,xs.fore)}},"arm"),y=s((C,K)=>{let M=xs.thick?Za:mm,U=xs.ink||"W";M(C,K.sx,m+1,K.kx,K.ky,U),M(C,K.kx,K.ky,K.ex,K.ey,U),xs.hand&&Dr(
C,K.ex,K.ey+1,"W")},"drawArm"),b=s((C,K,M)=>{let U=Math.round(K.ex),P=Math.round(K.ey)+1;for(let B=-1;B<=(M?2:1);B++)Dr(C,U+B,P,"K");Dr(C,U,P-1,"K"),Dr(C,U+1,P-1,"K")},"shoe"),S=um.slice(Gd),w=S.map(C=>C.
slice(0,Od-1)),A=S.map(C=>".".repeat(Od-1)+C.slice(Od-1));Xa(t,w,h,g+Gd);let k=x("b");Fd(t,C=>y(C,k));let v=l[0];Fd(t,C=>{Za(C,n-2,i,v.kx,v.ky,"W"),Za(C,v.kx,v.ky,v.ex,v.ey,"W")}),b(t,v,!1),Xa(t,AR[e.
skirt||"still"],n-6,u),Xa(t,ok,n-5+d,p);let E=l[1];if(Fd(t,C=>{Za(C,n+1,i+1,E.kx,E.ky,"W"),Za(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,K,M)=>!(M==="K"&&K<i+1)),b(t,E,!0),Xa(t,um.slice(0,Gd),h,g),Xa(t,A,h,g+Gd),
e.blink)for(let[C,K]of fm.open)Dr(t,h+C,g+K,"W");if(e.eyes==="x"){for(let[C,K]of fm.hurtW)Dr(t,h+C,g+K,"W");for(let[C,K]of fm.hurtK)Dr(t,h+C,g+K,"K")}let N=x("f");return Fd(t,C=>y(C,N)),lk(t),t.map(C=>C.
join(""))}s(ik,"ngDraw");var SR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function ck(){let e={};for(let[t,n]of Object.entries(SR))e[t]=Array.isArray(n)?n.
map(ik):ik(n);return e}s(ck,"ngFrames");var dk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],uk=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],pk=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],hm=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],fk=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],mk=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],gm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],hk=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var gk=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],bk=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],xk=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],yk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],wk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],vk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Lr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Lr,"canvas");function Gr(e,t){let n=Lr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Gr,"sprite");function ER(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(ER,"outlined");function Or(e,t){let n=Gr(e,t);return[n,kk(n)]}s(Or,"pair");function kk(e){let t=Lr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(kk,"flipped");var CR=ck();function Ak(e){let t=Dd[e],n=s((i,l)=>{let c=i[0].length+2,d=Gr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
ER(d,t.girlLine),[d,kk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(CR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:gk.map(i=>Or(i,t.bug)),bugFlat:Or(bk,t.bug),spiny:xk.map(i=>Or(i,t.spiny)),blob:yk.map(i=>Or(i,t.blob)),blobFlat:Or(wk,t.blob),bat:vk.map(i=>Or(i,t.bat)),bullet:Or(uk,t.bullet),cannon:Or(
fk,t.cannon),coin:dk.map(i=>Gr(i,t.coin)),coinHud:Gr(mk,t.coin),wing:Or(pk,t.wing),heart:Gr(gm,{K:t.hud[0],R:t.hud[2]}),heartOff:Gr(gm,{K:t.hud[0],R:t.hud[4]}),spark:hk.map(i=>Gr(i,{W:t.spark})),q:Gr(
hm,{K:t.block[3]}),qHi:Gr(hm,{K:t.block[2]})}}s(Ak,"makeSprites");var KR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},NR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},el=new Map;function Sk(e,t){return el.has(e)||(el.size>300&&el.clear(),el.set(e,t())),
el.get(e)}s(Sk,"remember");function zd(e,t){return Sk(`t|${e}|${t}`,()=>{let n=Lr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(KR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(zd,"pixelText");function Ek(e,t){return Sk(`s|${e}|${t}`,()=>{let n=Lr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=NR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(Ek,"smal\
lText");function Ck(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=zd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=zd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=zd("DEMO PLAY",n.hud[3]),p=zd("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(Ck,"drawHud");var RR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),BR=[[3,3],[20,3],[3,20],[20,20]],MR=[[4,4],[19,4],[4,19],[19,19]],PR=[0,0,1,2,3],TR=[-6,-2,2,6],_R=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Kk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Dd[e],this.spr=Ak(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Lr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Lr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(RR);for(let y=0;y<r;y++){let b=y/r*h,S=Math.min(
h-1,Math.floor(b)),w=b-S;for(let A=0;A<n;A++){let k=S;S<h-1&&w>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&w>.9&&(k=S+1-((A+y*3)%4===0?1:0));let v=(y*n+A)*4,E=x[k];g.data[v]=E[0],g.data[v+1]=E[1],g.data[v+2]=E[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let w=-9;w<=9;w++)w*w+S*S<=81&&(w+4)**2+(S-2)**2>40&&i.fillRect(y+w,b+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,x,y,b,S)=>{i.fillStyle=S;for(let w=0;w<n;w++){let A=Math.round(g+h*(.5+.5*Math.sin(w*x+b))+h*.35*Math.sin(w*y+b*2));i.fillRect(w,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Lr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let x=e.at(g,h),y=g*24,b=e.oy+h*24;x===1?this.drawGround(p,y,b,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,h)!==5,e.at(g+1,h)!==5):x===8&&this.drawStone(p,y,b)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of BR)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of MR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=PR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(Ek(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of TR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||Ck(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of _R)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var tl=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Td(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=ek(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=bs(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Jt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(tl.prototype,tk,nk,Kk);var Nk={id:"platformer",css:[z1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=W1({host:e,canvasEl:r,
makeWorld:s(i=>new tl(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Ud=[Nk];var Rk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Bk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Mk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
span:has(button+button){min-width:100px}.cs-opt-row>span{gap:8px;padding-left:6px}}`;var Pk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function Tk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[sc,Pk,xp,Mk,Bk,...Ud.flatMap(n=>n.css??[]),...e.flatMap(t),Rk].join("")}s(Tk,"composeStyles");var IR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),DR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),_k=/^[a-z][a-z0-9-]*$/,OR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,ki=s(e=>typeof e=="function","isFunction");function GR(e,t=L1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!_k.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!ki(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Ik(l,d,
IR,n,t,p).map(h=>({...h,owner:l.id}))),!ki(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!_k.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),ki(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...Ik(h??{},g,DR,n,t,p||h?.flag!=null).
map(x=>({...x,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!OR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!ki(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(ki))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(GR,"pageProblems");function Ik(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!ki(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(Ik,"describe");function LR(e,{events:t,slots:n}){let r=GR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(LR,"wirePages");var bm=LR(lm,{events:Ni,slots:Yu});Cv(Tk(lm));var Dk=bm.pages,xm=s(e=>Dk.find(t=>t.id===e)??null,"pageById");function Ok(e,t=Dk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(Ok,"visiblePages");var FR=bn();function Gk(e){let t=FR(e);for(let n of bm.
registers)n(e);for(let{name:n,fn:r}of bm.listeners)t.add(Ni.on(n,o=>{t.active()&&r(o,e)}))}s(Gk,"startPages");var jd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ys=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],zR=["games","benchmark"],qd=Object.fromEntries(ys.map(e=>[e.id,zR.includes(e.id)?"keep":"delete"])),km=s(
e=>ys.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function rl(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(rl,"connectionOf");function Am(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(Am,"appProfile");var nl="resetDone",wm=["history","logs","games","benchmark","chats","settings","toolchain"],UR=6e5,vm=s(e=>ys.find(t=>t.id===e)?.label??
e,"label");function Lk(e,t={},n=ys){let r={...e},o={};for(let{id:c}of ys)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(Lk,"settleChoices");function Sm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...wm.filter(t).map(n=>({id:n,label:vm(n)})),...t("profile")?[{id:"profile",label:vm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Sm,"resetSteps");
async function jR(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??ke),Nh(
t,e.route)}s(jR,"deleteStudioProfile");async function ym(e,t,n={}){let r=await kn(e,Ah,{part:t,...n},UR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${vm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(ym,"backendPart");function Fk(e){let t=Ge(e,nl);return t&&typeof t=="object"?t:null}s(Fk,"pendingReset");function Em(e){Me(
e,nl,null)}s(Em,"forgetReset");function qR(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===rl(t)}s(qR,"sameInstall");async function Cm(e){try{return Hs(await kn(e,Kn,{action:"status"},15e3))}catch{
return Hs(null)}}s(Cm,"installIdle");async function zk({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:l,root:c,version:d,parts:u,owner:p,onStep:m=s(()=>{},"onStep")}){let h=p,g=Sm(t),x=new Set,
y=s(()=>km(u).filter(w=>!x.has(w.id)).map(w=>w.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:l},S=t.profile==="delete";for(let[w,A]of g.entries()){m(w);try{
if(A.id!=="update"&&!x.has("profile")){let k=await Ht(i);if(k.length)throw new Error(Wn(k,"reset hermretro"))}if(A.id==="stop")await ym(o,"stop",{parts:g.map(k=>k.id).filter(k=>wm.includes(k))});else if(wm.
includes(A.id))b.deleted+=await ym(o,A.id);else if(A.id==="profile"){let k=ue();await jR(i,p);let v=ue();k===p&&p.profile===ke&&v.profile==="default"&&v.connectionId===p.connectionId&&v.id===p.id+1&&(h=
v),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===ke&&(b.ambient="default"),l&&await ym(l,"links")}else if(l){let k={profile:l.profile,connectionId:n},v=qs(e,k),E=Ge(
e,v),N=Ge(e,Ho);if(N&&!qR(N,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let C=s(K=>Me(e,v,{at:Date.now(),...K,connectionId:rl(l),profile:l.profile}),
"mark");Me(e,nl,b),b.update=await sa({install:l,pending:E,version:d,root:c,owner:h,studio:!S&&i?{...i,owner:h}:null,busy:s(()=>Ht(S?null:i),"busy"),confirmInstallIdle:s(()=>Cm(S?l:i??l),"confirmInstal\
lIdle"),mark:C,refused:s(()=>Me(e,v,null),"refused"),remember:s(K=>{An(e,k,{...K,root:c,from:d})&&Me(e,v,null),Me(e,nl,{...b,update:{kind:"updated",restart:K.restart}})},"remember")}),b.update.kind===
"partial"&&C({...Ge(e,v),error:b.update.error??null})}}catch(k){b.failed={step:A.label,error:String(k?.message??k)},b.deleted+=k?.removed??0,k?.partly&&(x.add(A.id),b.kept=y());break}A.id!=="stop"&&A.
id!=="update"&&(x.add(A.id),b.kept=y())}return b.update&&Me(e,nl,b),b}s(zk,"runReset");var Km=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],jk="reset",Wd=s(e=>e.typed.trim().toLowerCase()===jk,"typedReset");function WR(e,t){let n=t[e]??{},r=n.bytes>0?Ct(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(WR,"detail");function $R({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[WR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Om,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Km,sizing:"equal",value:e.choices[n]})})]},n))})}s($R,"Choose");function Uk({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ys.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Ct(r[i].bytes):
"")})]},i))})]})}s(Uk,"Column");function HR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(Uk,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Uk,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:jk})]}),a(il,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(HR,"Confirm");function YR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(YR,"Steps");function VR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(VR,"versionLine");function QR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Ct(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",VR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(QR,"Done");function JR(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a($R,{reset:e});case"confirm":return a(HR,{reset:e});case"running":return a(YR,{
reset:e});default:return a(QR,{reset:e})}}s(JR,"body");function XR(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Wd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(XR,"footer");var ZR={running:"Resetting hermretro",done:"hermretro is reset"};function $d({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":ZR[e.phase]??"Factory reset hermretro"})}),JR(e),a(It,{className:"cs-rst-foot",children:XR(e)})]})})}s($d,"ResetDialog");var eB="No studio profile",tB="Not made by hermretro";async function Hd(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>lt(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(Hd,"profileOn");async function qk(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(lt),
i=[...new Set([ke,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Hd(l,e);if(c)try{let d=await kn(c,Et,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(qk,"\
statusOn");async function Wk(e){let t;try{t=await kn(e,ru,{},12e4)}catch(n){throw Ee(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(Wk,"readPlan");async function nB(){let e=ue(),t=rl({route:null}),n=Am(),r=await qk(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,l=o.profile?.studio??{},c=!!(o.profile?.is_studio||l.exists&&l.ours&&l.installed),d=c?i.profile===ke?i:await Hd(ke,t):null;if(c&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await Wk(u),m=!c&&!!l.exists;if(d&&!p.parts.profile?.ours){let w=await qk(t,n,[ke]);if(!w)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,m=!0,{status:o,answered:i}=w,u=i,p=await Wk(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,x=g?await Hd(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await kn(x,ru,{},12e4).then(w=>!!w?.ok,()=>!1):!1,b=d?null:m?tB:eB,S=!!h?.linked||h?.profile===
ke;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(S?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof F.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(nB,"readContext");function Yd(e){let t=ze(),[n,r]=R(()=>{let S=Fk(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(qd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,m=km(p?.parts),h=Lk(o,
p?.locked,m);_(()=>{if(n.phase!=="loading")return;let S=!0;return nB().then(w=>S&&r({phase:"choose",context:w}),w=>S&&r({phase:"failed",error:String(w?.message??w)})),()=>{S=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&kn(S,Et,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(A=>({...A,version:w.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let S=Sm(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),Tn(!0);let w;try{w=await zk({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{
Tn(!1),h.choices.toolchain==="delete"&&(gl(),t.resetQueries({queryKey:Io}))}r(A=>({...A,phase:"done",summary:w}))},"run"),y=s(()=>{n.phase!=="running"&&(Em(e),i(qd),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{c(!0);try{let S=n.summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(S&&rl({route:null})!==S||w&&Am()!==w)throw new Error("Hermes is on another connection now.");
let A=ue(),k=await Hd(w,S);if(!k)throw new Error("The gateway is unavailable.");let v=await Ht(k);if(v.length)throw new Error(Wn(v,"restart"));let E=await Cm(k);if(E)throw new Error(E);if(A!==ue())throw new Error(
"The active Hermes profile changed.");await F.restartGateway()===!0&&Em(e)}catch(S){F.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");
return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((S,w)=>{u(""),i(A=>({...A,[S]:w}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(qd).
map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof F.restartGateway=="function",restarting:l,restart:s(()=>{b()},"restart")}}s(Yd,"useReset");function $k({ctx:e}){let t=Yd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:jd}),a(Rp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Tm,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a($d,{reset:t})]})}s($k,"SettingsPage");var Hk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Yk={hermes:Hk};var Qk="background",Vd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Vk=ye(null);function rB(e){let t=Ge(e,Qk);return Vd.some(n=>n.id===t)?t:Vd[0].id}s(rB,"storedLook");function Qd(e){
let t=oe(Vk)??rB(e),n=_e(r=>{e.storage.set(Qk,r),Vk.set(r)},[]);return[t,n]}s(Qd,"useLook");var Jd=new Map(Ud.map(e=>[e.id,e]));function oB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(oB,"browserEnv");function Jk({background:e,shown:t}){let n=I(null);return de(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:oB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(Jk,"BackgroundSlot");var sB=1230;function Xk({id:e}){let t=I(null),[n,r]=R(0);return de(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/sB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Jk,{background:Jd.get(e),shown:!0})})})}s(Xk,"BackgroundPreview");function Zk({ctx:e}){let[t]=Qd(e),[n,r]=R(Hu),o=t==="blank"?null:n,[i,l]=R([]);de(
()=>{let d=s(()=>r(Hu()),"update");return d(),jg(d)},[]),o&&!Jd.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Jd.has(o)&&!i.includes(o)?[...i,
o]:i;return de(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Jk,{background:Jd.get(d),shown:d===o},d))}s(Zk,"BackgroundLayer");var iB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ol({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i,heading:l,preview:c}){return{id:e,label:t,value:n,gap:r,tone:o,note:i,heading:l,preview:c}}s(
ol,"row");function Xt({choices:e,current:t,choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ol({...o,value:e[i]?.label}),
change:r||e.length<2?null:l}}s(Xt,"choiceRow");function Xd({on:e,set:t,...n}){return Xt({...n,choices:iB,current:e,choose:t})}s(Xd,"toggleRow");function Rt({run:e,...t}){return{...ol(t),open:e??null}}
s(Rt,"actionRow");function tr({screen:e,...t}){return{...ol(t),screen:e}}s(tr,"screenRow");function Ln(e){return ol(e)}s(Ln,"infoRow");function eA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,
current:i,switchTo:l,...c}){let{change:d}=o?Xt({...c,choices:o,current:i,choose:l}):{};return{...ol(c),title:n,picked:e,pick:t,verb:r,change:d}}s(eA,"itemRow");function Fr({studio:e,setting:t,label:n,heading:r,forcedOn:o=!1,choices:i}){let{status:l,statusKey:c}=e,d=ze(),u=l?.[t],p=s(async g=>{let x=await we(cl,{key:t,value:g}).catch(y=>({ok:!1,error:tt(y,"ch\
ange this setting")}));if(!x?.ok){F.notify({kind:"error",message:x?.error||"The setting could not be changed."});return}d.setQueryData(c,y=>y&&{...y,...x.settings}),d.invalidateQueries({queryKey:ln})},
"set"),m={id:t,label:n,heading:r,locked:o};if(!o&&typeof u!="boolean")return Ln(m);let h=o||u;return i?Xt({...m,choices:i,current:h,choose:p}):Xd({...m,on:h,set:p})}s(Fr,"useHermesSetting");var aB=[{id:!1,label:"Build now"},{id:!0,label:"Plan first"}];function lB(e){let t=cr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Oo("")},...t]}s(lB,"efforts");function cB({ctx:e,back:t}){let{
pick:n,providers:r,pending:o,slug:i,chooseModel:l}=Nl(e),c=r.flatMap(d=>d.models.map(u=>eA({id:`${d.slug}:${u}`,label:Cs(u),title:u,value:d.name,picked:d.slug===i&&u===n.model,choose:s(()=>{l(d,u),t()},
"choose")})));return!o&&!c.length&&c.push(tr({id:"providers",label:"Model providers",screen:tA})),{rows:c,start:Math.max(0,c.findIndex(d=>d.picked))}}s(cB,"useModelRows");var dB={title:"Model",useRows:cB};
function uB(){let e=io({checks:!1}),t=e.binding.current,n=t?.data.completed&&t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=ha(n?t:null),d=e.error||i;_(()=>{d&&F.notify({kind:"\
error",message:d})},[d]);let p=(n?r?.providers??[]:[]).filter(m=>m?.authenticated).map(m=>Ln({id:`provider:${m.slug}`,label:m.name||m.slug,value:"Connected",tone:"good"}));if(!p.length){let h=i||e.error||
t&&!n?"Unavailable":o||!n?"…":"None";p.push(Ln({id:"providers",label:"Connected providers",value:h}))}return{start:p.length,rows:[...p,Rt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),
Rt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(uB,"useProvidersRows");var tA={title:"Providers",useRows:uB};function pB({ctx:e,studio:t}){let[n,r]=Cu(),o=Nl(e),i=Fr({studio:t,
setting:"live_player",heading:"After each successful build",label:"Refresh playable copy"}),l=o.pick.effort??"";return{rows:[Xt({id:"start",heading:"New games",label:"First step",choices:aB,current:n,
choose:r}),tr({id:"model",heading:"AI models",label:"New chat model",value:o.pick.model?Cs(o.pick.model):"Choose model",screen:dB}),o.effortOpen&&!lr(o.caps)&&Xt({id:"effort",label:"Reasoning effort",
choices:lB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}),o.fastOffered&&Xd({id:"fast",label:"Fast mode",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),tr({id:"providers",label:"\
Model providers",value:o.connected==null?"":`${o.connected} connected`,screen:tA}),i]}}s(pB,"useBuildRows");var nA={id:"build",label:"Build",useRows:pB};var Rm="HermRetro Recorder",fB="https://github.com/HermRetro/hermretro-recorder",rA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},Nm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function oA(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=I(null),
c=I(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await at(m,vh,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&nt(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:ue(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(oA,"useRecorder");function mB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=oA(),[l,c]=R(!1),d=t?.release&&Nm[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{c(x),o("prepare")},"ask"),m=l?"Uninstall":r&&Nm[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
Qo,{title:`${m} ${Rm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&Ln({id:"\
version",label:"Version",value:u}),Ln({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),Ln({id:"status",label:"Status",value:rA[t?.state]??"…"}),d&&Rt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Rt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Rt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Rt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(fB)},"run")})],dialog:g}}s(mB,"useRecorderRows");var hB={title:Rm,useRows:mB};function sA(){let{plan:e}=oA(),t=e?.release&&Nm[e.state]||
rA[e?.state]||"…";return tr({id:"recorder",heading:"Recording",label:Rm,value:t,screen:hB})}s(sA,"useRecorderRow");var gB=["loading","choose","confirm"];function iA(e){_(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(iA,"useNotifyError");function bB(){let e=io({checks:!1});return iA(e.error),{rows:[],below:a(ua,
{binding:e.binding.current})}}s(bB,"useImageRows");var xB={title:"Image generation",useRows:bB};function yB({reset:e}){let t=s(()=>Wd(e)&&e.run(),"go");return a(Qo,{title:"Type reset",onCancel:e.back,
onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Wd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"\
onChange"),spellCheck:!1,value:e.typed})})}s(yB,"TypeReset");function wB({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>gB.includes(r.current.
phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>Xt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Km,current:n.
choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),Rt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Rt({id:"reset",label:"Reset",tone:"danger",run:n.phase===
"choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(yB,{reset:n})}}s(wB,"useResetRows");var vB={title:"Reset",useRows:wB};function kB({removal:e}){return a(Qo,{title:"Remove downloaded tools",onCancel:e.
cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("p",{children:rc})})}s(kB,"RemoveDialog");function AB({studio:e}){let t=io({checks:!1}),
n=I(null),r=oc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&
void t.act(()=>t.request(d,{},u)),"run");return iA(t.error),{rows:[Rt({id:"tools",label:"Game tools",value:l?"Repair":o?.completed?"Ready":"",tone:l?"warn":"good",heading:"Installation",run:l?c("retry\
_install"):i?c("verify"):null}),br(o)&&Rt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Rt({id:"remove",heading:"Removal & reset",label:"Remove down\
loaded tools",tone:"danger",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),tr({id:"reset",label:"Factory reset",tone:"danger",screen:vB})],dialog:r.state==="confirm"&&a(kB,{removal:r})}}
s(AB,"useToolsRows");var SB={title:"Tools & reset",useRows:AB};function EB({ctx:e,studio:t}){let[n,r]=Qd(e),o=Fr({studio:t,setting:"image_generation",heading:"AI artwork",label:"Allow image generation"}),
i=a("div",{className:n==="blank"?"cs-opt-preview blank":"cs-opt-preview",children:n!=="blank"&&a(Xk,{id:n},n)});return{rows:[Xt({id:"background",heading:"Appearance",label:"Background",choices:Vd,current:n,
choose:r,preview:i}),o,t.status?.image_generation&&tr({id:"images",label:"Image provider & model",screen:xB}),Ln({id:"version",heading:"Installation",label:"Studio version",value:t.status?.plugin?.version??
""}),tr({id:"tools",label:"Tools & reset",screen:SB})]}}s(EB,"useStudioRows");var aA={id:"studio",label:"Studio",useRows:EB};var CB=[{id:"screen",label:"Screen only"},{id:"device",label:"Chromatic"}],KB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],NB=Hr.map(e=>({id:e,label:Tl(e)}));async function RB(e){let t=await Gt(Sh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await un(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(RB,"openSkinsFolder");function BB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(BB,"SkinArt");function MB({ctx:e,studio:t}){let[n,r]=Yi(e),o=n.view==="devic\
e",i=ve({queryKey:[H,"optionSkins",t.scope],queryFn:s(u=>t.read(u,p=>p(zn,{})),"queryFn"),enabled:t.ready&&o,staleTime:0,retry:!1}),l=dn(t.games.find(u=>u.imageVersion)??null,t.ready),c=(i.data?.skins??
[]).map(u=>({id:u.id,label:u.name})),d=c.some(u=>u.id===n.finish)?n.finish:i.data?.skin??"";return{rows:[Xt({id:"view",heading:"Emulator",label:"Player view",choices:CB,current:n.view,choose:s(u=>r({view:u}),
"choose")}),o&&Xt({id:"skin",label:"Device skin",choices:c,current:d,choose:s(u=>r({finish:u}),"choose")}),o&&Rt({id:"skins",label:"Open skins folder",run:s(()=>{RB(e)},"run")}),!o&&Xt({id:"scale",label:"\
Screen scale",choices:NB,current:n.scale,choose:s(u=>r({scale:u}),"choose")}),Xt({id:"panel",heading:"When the player opens",label:"Playtest panel",choices:KB,current:n.panel,choose:s(u=>r({panel:u}),
"choose")})],beside:o?a(BB,{screen:l?.thumb??null,skin:d,url:i.data?.ok?i.data.url:null}):l?.thumb&&a("img",{alt:"",className:"cs-opt-game",src:l.thumb,"data-scale":n.scale})}}s(MB,"usePlayerRows");var PB={
id:"player",label:"Player",useRows:MB};function TB({ctx:e,studio:t}){let n=t.deviceSetup,r=da(t.status?.deps?.device_cli);return{rows:[Fr({studio:t,setting:"hardware_enabled",heading:"Device access",label:"\
Allow hardware tools"}),Rt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?()=>{n.start()}:null}),Rt({id:"firmware",label:"Firmware & activation",value:"Open guide",run:s(()=>{e.
os.openExternal(vn.quickstart)},"run")}),sA()],dialog:n.dialog}}s(TB,"useChromaticRows");var _B={id:"chromatic",label:"Chromatic",useRows:TB},IB=[{id:!1,label:"GB Studio"},{id:!0,label:"GBDK (C)"}];function DB({
studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Fr({studio:e,setting:"flag_custom_games",heading:"New games",label:"Game engine",choices:IB,forcedOn:t("custom_games")}),
Fr({studio:e,setting:"flag_discover",heading:"Experimental pages",label:"Show Discover",forcedOn:t("discover")}),Fr({studio:e,setting:"flag_benchmark",label:"Show Benchmark",forcedOn:t("benchmark")})]}}
s(DB,"useLabsRows");var OB={id:"labs",label:"Labs",useRows:DB},lA=[nA,PB,_B,aA,OB];var GB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function dA(e,t=!1,n=!1){return GB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(dA,"footHints");function LB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(LB,"Value");var cA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function uA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return de(()=>{let l=i.current,c=l?.querySelector(".on"),d=c?.previousElementSibling,u=d?.classList.contains("cs-opt-heading")?d.offsetTop:c?.offsetTop;c&&u<l.scrollTop?l.scrollTop=u:c&&c.offsetTop+
c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-l.clientHeight)},[t,e.length,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[
l.heading?a("div",{className:"cs-opt-heading",role:"heading","aria-level":3,children:l.heading},`${l.id}-heading`):null,l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-curren\
t":c===t||void 0,className:["cs-opt-row",l.preview?"preview":"",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===
t?void 0:cA(["Enter"," "]),onKeyUp:c===t?void 0:cA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(
d.currentTarget),"onPointerLeave"),role:"listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(LB,{row:l}),l.preview]},l.id)])})}
s(uA,"OptionRows");var Eo=-1;function FB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(FB,"nextTab");function zB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:x}){let{rows:y,beside:b,below:S,dialog:w,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((M,U)=>{let P=M.screen?()=>m(M.screen):M.open,B=M.change&&
(T=>{N(U),M.change(T)});return{...M,change:B,open:P&&(()=>{N(U),P(),h()})}}),v=o===Eo?Eo:o==null?A:Math.max(0,k.findIndex(M=>M.id===o)),E=k[v],N=s(M=>{i(M===Eo?Eo:k[M]?.id),c(!0)},"point"),C=s(M=>Math.
max(u?Eo:0,Math.min(k.length-1,v+M)),"next"),K=s(M=>C(M)!==v&&N(C(M)),"move");return d.current=(M,U)=>{if(M==="Escape")p();else if(l)if(M==="ArrowUp")K(-1);else if(M==="ArrowDown")K(1);else if(M==="Ar\
rowLeft"||M==="ArrowRight"){let P=M==="ArrowLeft"?-1:1;v===Eo?u(P):E?.change?.(P)}else if(M==="Enter"&&U)(E?.pick??E?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[f("d\
iv",{className:"cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(uA,{at:l?v:null,onHover:s((M,U)=>{N(M),g(U)},"onH\
over"),onLeave:s(M=>{c(!1),x(M)},"onLeave"),onPoint:N,rows:k}),b&&a("div",{className:"cs-opt-aside",children:b}),S]}),a("div",{className:"cs-opt-foot",children:dA(k,!!u,!l).map(([M,U])=>f("span",{children:[
a("kbd",{children:M}),U]},U))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(M=>M.stopPropagation(),"onKeyDown"),children:w},"dialog")]}s(zB,"OptionsBody");function pA({ctx:e,studio:t,
onClose:n,tabs:r=lA}){let[o,i]=R(r[0].id),[l,c]=R(null),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),m=I(null),h=I(null),g=I(!1),x=I(!1),y=I(null),b=r.find(C=>C.id===o),S=d.at(-1);_(()=>{let C=m.current,
K=C.ownerDocument,M=K.activeElement,U=new K.defaultView.MutationObserver(()=>{let P=K.activeElement;(P===K.body||C.contains(P)&&P.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return U.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{U.disconnect(),M?.focus?.({preventScroll:!0})}},[]),_(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let w=s((C,K)=>{i(C),c(K),A(!1),m.current?.focus?.({preventScroll:!0})},"pick"),A=s(C=>p(K=>({...K,lit:C})),"setLit"),k=s(C=>p(K=>({...K,screens:C(K.screens)})),"setScreens"),v=s(C=>{let K=!g.
current;p(M=>{let U=C(M.screens);return U===M.screens?M:{screens:U,lit:K}})},"turn"),E=S?{at:S.at,onBack:s(()=>v(C=>C.at(-1)?.key===S.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>k(K=>[...K.slice(0,-1),{
...K.at(-1),at:C}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(C=>w(FB(r,o,C),Eo),"onTab"),setAt:c,view:b};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Settings",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=x.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,x.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(A(!0),C.preventDefault(),C.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||wp(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(zB,{...E,bar:S?f("div",{className:"cs-opt-subhead",children:[a("button",{type:"button",onClick:E.onBack,children:"◀︎ Back"}),a("h2",{children:S.title})]}):[a("h2",{children:"Settings"},"title"),
a("div",{"aria-label":"Settings tabs",className:u&&l===Eo?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",{"aria-selected":C.id===o,onClick:s(()=>w(C.id,null),"onClick"),role:"\
tab",type:"button",children:C.label},C.id))},"tabs")],ctx:e,keys:h,lit:u,onHover:s(C=>{let K=m.current?.querySelector("button:focus");K&&!C.contains(K)&&m.current.focus({preventScroll:!0})},"onHover"),
onLeave:s(C=>{let K=C.ownerDocument.activeElement;K===y.current&&C.contains(K)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>v(
K=>[...K,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(C=>C.title).join("/"):o)]})})}s(pA,"OptionsMenu");function fA({open:e,onToggle:t}){return f("button",{"aria-label":"S\
ettings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-label",children:"Settings"})]})}s(fA,"SettingsB\
utton");function Bm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Dt,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&c?a(fp,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(fA,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Bm,"StudioNav");function mA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Bn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ee(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ee(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Bn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(No),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(hg,{command:Um})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(mA,"NotRunning");function UB(e,t){let n=Ge(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(UB,"storedTab");function jB({page:e,shell:t}){let[n,r]=R(()=>UB(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Me(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(jB,"TabbedPage");function Mm({page:e,shell:t}){return Array.isArray(e.tabs)?a(jB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(Mm,"PageView");var qB=["failed","running","done"];function hA({reset:e}){return qB.includes(e.phase)&&[a("style",{children:jd},"style"),a($d,{reset:e},"dialog")]}s(hA,"ResetRun");var gA=s(e=>[ln[1],Io[1]].includes(e.queryKey[1]),"backendQuery");async function bA(e,t,n){if(!n())return;let r=ue(),o=Kh({rescan:!0}),i=s(()=>ut()===o,"current");if(await e.invalidateQueries({queryKey:[
H],predicate:gA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&an(r,c.route,
d)&&xl(r,c),"routeCurrent");e.prefetchQuery(lu(l.data)),zu(e,c,u)}e.invalidateQueries({queryKey:[H],predicate:s(c=>!gA(c)&&c.queryKey[1]!=="player","predicate")})}}s(bA,"refreshStudio");function Pm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Ru():null}}s(Pm,"pageVisit");function xA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=Bp(e),o=r.workspace,i=wu(o,r.awaiting),l=fe(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Fh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Fs.Provider,{value:c.backend==="ok",children:a(wl.Provider,{value:c.canOpenPlayer,children:a(WB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(xA,"StudioPage");function WB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=ze(),[l,c]=R(()=>{let Be=Ge(e,"page","build");return Pm(xm(Be)?Be:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||m.isFetching,S=u==="ok",w=Tp({backend:u,doctor:m,status:x}),A=ut(),k=S?x.data.via_profile??null:null,v=S?!k&&
!!x.data.profile?.is_studio:null;de(()=>{v!==null&&Rh(A,v)},[A,v]);let E=I(null);(E.current===null||x.data&&!x.isFetching)&&(E.current=F1(x.data));let N=Ok(E.current),C=N.find(Be=>Be.id===d)??N[0],K=C.
id,M=fe(()=>K===d&&l.workspace===t.workspace?l:Pm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);de(()=>{S&&M!==l&&c(Be=>Be===l?M:Be)},[S,M,l]);let{buildSelection:U,buildPending:P,buildPlayer:B,visit:T}=M,
z=_e(Be=>{c(ot=>ot.page==="build"&&ot.visit===T?Be(ot):ot)},[T]),G=_e(Be=>{z(ot=>ot.buildSelection===Be?ot:{...ot,buildSelection:Be})},[z]),D=s(Be=>{z(ot=>({...ot,buildPending:Be(ot.buildPending)}))},
"changeBuildPending"),q=!!x.data?.hardware_enabled,$=S&&(!!(m.data||m.verified)||m.isError),[W,ae]=R(null),Y=I(null),V=!!W&&W.session===o.data?.session&&W.installation===o.data.installation&&W.owner===
o.binding?.owner&&W.revision===o.binding.revision,re=Xo(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{W&&(!V||!re)&&ae(null)},[W,V,re]);
let ee=re||o.state!=="ready"&&!o.buildReady&&!o.reconciling,ne=V?"emulator":"build",ge=w.find(Be=>Be.id==="toolchain"),pe=S&&ge?.state==="todo",L=o.state==="ready"&&S,Z=Kp({ctx:e,enabled:L,polling:L&&
pe}),se=yp({ctx:e,installing:Z.starting||Z.busy,installError:Z.updateBlock,confirmInstallIdle:Z.confirmIdle,running:L,status:x}),Re=Go(S?Gt:null);Ip({doctor:m,install:Z,setPolling:r,studioActive:L,toolchainStep:ge});
let Se=s((Be,ot=null)=>{if(!N.some(zr=>zr.id===Be))return;let Co=s(()=>{c(zr=>Be===zr.page&&ot===null?zr:Pm(Be,zr.visit+1,t.workspace,ot)),Me(e,"page",Be)},"visitPage");B&&(Be!==d||ot!==null)?B.leave(
Co):Co()},"go"),Ze=I(Se);Ze.current=Se,_(()=>zh((Be,ot)=>Ze.current(Be,ot)),[]);let te=I(null);de(()=>{if(!o.arrived)return;let Be="buildHandoff:"+o.data.installation,ot=o.data.session;te.current===Be+
ot||Ge(e,Be)===ot||(te.current=Be+ot,Me(e,Qr(t,"buildSelected"),"new"),Me(e,Be,ot),Ze.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let he=s(()=>bA(i,x,g),"refresh"),le=Ku(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:K,buildPlayer:B}),{pageLive:ce,frameRef:be,readMetadata:We,retainingBuild:Je,actionsReady:Ie,canUseBackend:X,canHandoff:xe,canMovePlayer:Ue}=le,[De,
Oe]=R(!1),rt=String(oe(xn).id),kt=!ee&&De,me=Yd(e),wt=oo(e,{options:!0,softwareOnly:!0,visible:kt}),Ce=Wu({...le,returning:o.returning,canOpenPlayer:p,ctx:e,gated:ee,go:Se,isCurrentGateway:g,optionsOpen:De,
page:K,running:S}),ie=Je||!S&&Ce.playerVisible,Ve={ambientStudio:!!v,draftFocus:Y,preparing:re?o.data:null,setupModel:o.setupModel,ctx:re||K==="build"?t:e,page:K,go:Se,refresh:he,refreshing:b,backend:u,
doctor:m,gateway:h,status:x,viaProfile:k,install:Z,pluginUpdate:se,hardwareOn:q,buildSelection:U,buildPending:P,buildPlayer:B,retainingBuild:Je,changeBuildPending:D,selectBuild:G,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[H,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(Be=>({id:Ce.game.id,reload:Be.reload+1})),"reload"),refresh:s(()=>{he(),Ce.setEmu(Be=>({id:Be.id,reload:Be.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
Be=>!Be),"toggleCaptures")}},Xe=!ee&&(S||ie),Ne=fe(()=>({key:le.playerTarget,actionsReady:Ie,canUseBackend:X}),[le.playerTarget,Ie,X]),Qe=S?null:a(mA,{backend:u,gateway:h,onRefresh:he,refreshing:b,status:x},
"off"),Fe=Xe?a(hr.Provider,{value:Ne,children:a(Mm,{page:C,shell:Ve},K==="build"?K+t.workspace:K)},"page"):re?V?a(vp,{flow:o,ctx:e},o.data.session):a(Mm,{page:xm("build"),shell:Ve},"draft"):ee?a(Np,{flow:o,
ctx:e},"first-run"):Qe,Te=re?V?"flush":"build":ee?"cs-fr-pad":Xe?C.pad??null:null,gn=L&&$&&!ee?w.find(Be=>!Be.complete):null,Ai=Xe&&C.OverPlayer?a(C.OverPlayer,{shell:Ve},"over"):null,Si=Ce.showPlayerStage||
Ce.frameKey?ce?a(Pn,{ctx:e,frameKey:Ce.frameKey,frameRef:be,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:Ai},"player"):Ce.onEmulator?a(mr,{onBring:s(()=>Lt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${kt?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":re?ne:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${Yk.hermes}")`,"--cs-cart":Re?`url("${Re.cart}")`:void 0},children:[a(wd,{},"style"),!ee&&a(bp,{update:se},"update-dialog"),a(hA,{reset:me},"reset-run"),re?a(Bm,{pages:N.filter(Be=>["build",
"games","emulator"].includes(Be.id)),nav:{page:ne},progress:a(Zl,{flow:o,onBuild:V?()=>ae(null):null},o.data.operation),onGo:s(Be=>ae(Be==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(Bm,{nav:{page:K,playing:!!(Si&&Ce.game&&Ce.player.data?.url)},onGo:s(Be=>{Oe(!1),Se(Be)},"onGo"),onRefresh:he,progress:o.
buildReady?a(Zl,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!De&&m.verified&&m.refetch(),Oe(Be=>!Be)},"toggle"),menu:De?a(pA,{ctx:t,onClose:s(()=>Oe(!1),"onClose"),studio:{games:Ce.gameList,
read:We,ready:Ie,scope:le.metadataScope,status:x.data,statusKey:y,reset:me,deviceSetup:wt}},rt):null},pages:N,update:se,viaProfile:k},"nav"),f("div",{className:Te?`cs-pad ${Te}`:"cs-pad",inert:kt||void 0,
children:[a(Zk,{ctx:e},"background"),gn?a(_p,{step:gn},"repair"):null,a(nf.Provider,{value:E.current,children:Fe}),ee?null:Si,!ee&&Te&&xe&&Ce.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:Ve,canMovePlayer:Ue},
"side"):null,!ee&&ie?Qe:null,Te?null:a(gg,{ctx:e},"foot")]},"pad")]})})}s(WB,"StudioContents");var aae={id:H,name:"hermretro",register(e){Lh(e),Gk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a($k,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Im,data:{
path:ws},render:s(()=>a(xA,{ctx:e}),"render")},{id:"nav",area:Gm,order:60,data:{codicon:"game",label:"HermRetro",path:ws}},{id:"open",area:_m,data:{id:`${H}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(ws),"run")}}])}};export{aae as default};
