/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 752df338f42668deb5dc7be88ee99c62851bdfae2be15e9f100c21105a8e5eed
 * body: sha256 11c5c09478916e8aa30086250687265715624da6428125e83800ae204849aa0f
 */
var Hk=Object.defineProperty;var s=(e,t)=>Hk(e,"name",{value:t,configurable:!0});import{atom as me,Button as j,Codicon as G,CopyButton as Xa,Dialog as xt,DialogContent as yt,DialogFooter as _t,DialogHeader as ht,DialogTitle as gt,host as F,Input as Za,ListRow as hm,MessageTextContent as yi,
PALETTE_AREA as gm,randomUuid as Zn,ROUTES_AREA as bm,SandboxedFrame as xm,ScrollArea as ym,SegmentedControl as wm,SIDEBAR_NAV_AREA as vm,Tip as It,ToolsetConfigPanel as km,useQuery as ve,useQueryClient as Oe,
useTheme as Am,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Rt,createElement as SB,memo as zr,useCallback as Me,useContext as Xe,useEffect as I,useId as el,useLayoutEffect as ce,useMemo as ue,
useRef as D,useState as N,useSyncExternalStore as Sm}from"react";import{Fragment as je,jsx as a,jsxs as f}from"react/jsx-runtime";var W="hermretro",ms="/hermretro",Bt="demo",ko={id:Bt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Be="hermretro",Em=`hermes plugins enable ${W}`,Cm=`/settings?tab=plugins&agent=${W}&profi\
le=${Be}`,hs=`/capabilities?tab=plugins&plugin=${W}`,Se="HermRetro";function Ur(e="accounts",t=Be,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Ur,"providerSettings");function Yk(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(Yk,"createEv\
ents");var wi=Yk(),gs=s((e,t)=>wi.on(e,t),"on"),er=s((e,t)=>wi.emit(e,t),"emit");function mn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(mn,"createRegistration");var xe=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
plugin.${W}.benchmark_batch_delete`,benchmark_compare:`plugin.${W}.benchmark_compare`,benchmark_cover:`plugin.${W}.benchmark_cover`,benchmark_export:`plugin.${W}.benchmark_export`,benchmark_keep:`plug\
in.${W}.benchmark_keep`,benchmark_lineup_delete:`plugin.${W}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${W}.benchmark_lineup_save`,benchmark_play:`plugin.${W}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${W}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${W}.benchmark_prompt_save`,benchmark_rate:`plugin.${W}.benchmark_rate`,benchmark_run:`plugin.${W}.benchmark_run`,benchmark_run_start:`\
plugin.${W}.benchmark_run_start`,benchmark_run_stop:`plugin.${W}.benchmark_run_stop`,benchmark_runs:`plugin.${W}.benchmark_runs`,benchmark_setup_save:`plugin.${W}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${W}.benchmark_timeline`,benchmark_transcript:`plugin.${W}.benchmark_transcript`,build:`plugin.${W}.build`,build_restore:`plugin.${W}.build_restore`,builds:`plugin.${W}.builds`,capture_image:`p\
lugin.${W}.capture_image`,captures:`plugin.${W}.captures`,device_install:`plugin.${W}.device_install`,device_software:`plugin.${W}.device_software`,doctor:`plugin.${W}.doctor`,first_run:`plugin.${W}.f\
irst_run`,game_build_status:`plugin.${W}.game_build_status`,game_check_updates:`plugin.${W}.game_check_updates`,game_contributions:`plugin.${W}.game_contributions`,game_delete:`plugin.${W}.game_delete`,
game_go_back:`plugin.${W}.game_go_back`,game_image:`plugin.${W}.game_image`,game_inspect:`plugin.${W}.game_inspect`,game_install:`plugin.${W}.game_install`,game_jobs:`plugin.${W}.game_jobs`,game_share:`\
plugin.${W}.game_share`,game_share_setup:`plugin.${W}.game_share_setup`,game_thumb:`plugin.${W}.game_thumb`,game_update:`plugin.${W}.game_update`,game_updates:`plugin.${W}.game_updates`,games:`plugin.${W}\
.games`,install:`plugin.${W}.install`,page_art:`plugin.${W}.page_art`,player:`plugin.${W}.player`,plugin_setting:`plugin.${W}.plugin_setting`,presentations:`plugin.${W}.presentations`,recorder:`plugin\
.${W}.recorder`,releases:`plugin.${W}.releases`,remove_tools:`plugin.${W}.remove_tools`,reset:`plugin.${W}.reset`,reset_plan:`plugin.${W}.reset_plan`,skins_folder:`plugin.${W}.skins_folder`,status:`pl\
ugin.${W}.status`,studio_profile:`plugin.${W}.studio_profile`}),Km=xe.asset,Nm=xe.asset_info,Rm=xe.asset_restore,Bm=xe.assets,Pm=xe.benchmark,Mm=xe.benchmark_batch_delete,Tm=xe.benchmark_compare,_m=xe.
benchmark_cover,Im=xe.benchmark_export,Dm=xe.benchmark_keep,Om=xe.benchmark_lineup_delete,Gm=xe.benchmark_lineup_save,Lm=xe.benchmark_play,Fm=xe.benchmark_prompt_delete,zm=xe.benchmark_prompt_save,Um=xe.
benchmark_rate,jm=xe.benchmark_run,tl=xe.benchmark_run_start,qm=xe.benchmark_run_stop,Wm=xe.benchmark_runs,$m=xe.benchmark_setup_save,Hm=xe.benchmark_timeline,Fd=xe.benchmark_transcript,zd=xe.build,Ym=xe.
build_restore,Vm=xe.builds,Qm=xe.capture_image,Jm=xe.captures,bs=xe.device_install,Ud=xe.device_software,vi=xe.doctor,On=xe.first_run,Xm=xe.game_build_status,Zm=xe.game_check_updates,Ao=xe.game_contributions,
ki=xe.game_delete,xs=xe.game_go_back,eh=xe.game_image,tr=xe.game_inspect,en=xe.game_install,jd=xe.game_jobs,So=xe.game_share,nr=xe.game_share_setup,th=xe.game_thumb,Ai=xe.game_update,PB=xe.game_updates,
nh=xe.games,rr=xe.install,rh=xe.page_art,Gn=xe.player,nl=xe.plugin_setting,rl=xe.presentations,oh=xe.recorder,sh=xe.releases,Si=xe.remove_tools,ih=xe.reset,qd=xe.reset_plan,ah=xe.skins_folder,Yt=xe.status,
ol=xe.studio_profile;var Vk=mn(),Eo,Qk=0,sl,dt=me(0),Co=me(0),ys=new Map,or=new Map;function lh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(lh,"newDiscovery");function ws(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(ws,"activeProfile");var tn=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function Ee(){let e=tn(),t=ws();
if(Eo?.connectionId!==e||Eo?.profile!==t){let n=Eo,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?ys.set(n.key,o):ys.delete(n.key)}Eo=
{connectionId:e,profile:t,key:r,id:++Qk,stamp:Symbol(),discovery:lh(ys.get(r))},n&&sl?.(n)}return Eo}s(Ee,"routingVisit");var hn={get:Ee,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function ch(e,t){sl=t;let n=Vk(e,()=>{let r=Eo;Eo=void 0,sl=void 0,ys.clear();for(let{pending:o}of or.values())for(let i of o)i();or.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(Ee)),n.add(F.state.profile?.listen?.(Ee))}s(ch,"watchRouting");var ut=s(()=>Ee().discovery,"currentRouting");function dh({owner:e=Ee(),rescan:t=!1}={}){if(e!==Ee())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=lh(null,t?0:r,n),sl?.(e),e.discovery}s(dh,"forgetRoute");var Wd=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),il=s((e,t)=>Wd(t?.connectionId??
e.connectionId,ct(t)??e.profile),"targetRouteKey"),al=s((e,t)=>(or.get(e)?.deletedAt??0)>t,"deletedAfter"),nn=s((e,t,n=0)=>!al(il(e,t),n),"routeStillPresent");async function Ei(e,t,n={},r,o=dt.get()){
let i=il(e,t),l=s(()=>!al(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=or.get(i)??{deletedAt:0,pending:new Set};or.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=St(t,Yt,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&or.get(i)===c&&or.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Ei,"readRouteStatus");function St(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(St,"requestRoute");function uh(e,t){let n=Ee(),r=Wd(t?.connectionId??e.connectionId,ct(t)??Be),o=or.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,or.set(r,o);let i=s(
(c,d)=>c?.route&&Wd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of ys)i(d)&&ys.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(uh,"forgetDeletedStudio");var Ln=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function ph(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Co.set(Co.get()+1))}s(ph,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=ut();
return e?.profile===Be?e:t||ws()===Be?{route:null,profile:null}:null}s(pt,"studioTarget");var sr=s(()=>pt()?.route?.connectionId??tn(),"studioConnection"),fh=3e4;function ct(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(ct,"routeProfile");async function Jk(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(ct(o)===Be)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(Jk,"profileRoutes");async function*mh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await Jk(e,t),c=n?l.filter(d=>ct(d)===Be):l.filter(d=>(d?.profile??ct(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=il(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Ei(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:ct(d),stillPresent:m,revision:r})}catch{}if(n&&!al(u,r))return}}if(!c.some(d=>al(il(e,d),i)))return}}s(mh,"probeRoutes");async function $d(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=$d(e),"resume")}}s($d,"nextCandidate");function hh(e,t){return $d(mh(e,t,!1))}s(hh,"findRoute");function gh(e,t){return $d(mh(e,t,!0))}s(gh,"readStudioRoute");var ll=me(0),cl=s(()=>ll.set(ll.get()+1),"toolsChanged"),Ko=15e4;function No(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||ct(e.route)===Be))}s(No,"verifiedStudio");function bh(e){if(!No(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Be:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===Ee()&&r===dt.get()&&d===ut(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>St(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Ei(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(bh,"returningStudio");var fl=Rt(()=>!0);function ke(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(ke,"describeRequestError");var xh=me(
null);function wh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ws(),connectionId:tn()}}s(wh,"backendTarget");async function Hd(e,t,n,r,o=null,i=null){let l=wh(
o,i);return t===Yt?{...await Ei(e,o,n,r),profile:i,target:l}:{data:await St(o,t,n,r),profile:i,target:l}}s(Hd,"requestBackend");function Vt(e,t={},n){let r=Ee(),o=r.discovery;return vh(r,o,()=>ut()===
o,e,t,n)}s(Vt,"callBackend");function yh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(yh,"keepFallbackProbe");async function Xk(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<fh)return;t.scannedAt=Date.now(),yh(t,hh(e,()=>ut()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){yh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(Xk,"discoverFallback");async function vh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Be)try{return await Hd(e,r,
o,i,l.route,l.profile)}catch(d){if(!ke(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Hd(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Yt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ke(d).notLoaded||!n()||!t.selection?.route&&(await Xk(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await Hd(e,r,o,i,u.route,u.profile)}catch(p){throw ke(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(vh,"callDiscoveredBackend");async function Zk(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await vh(e,t,n,Yt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Be){let u=t.adoption??=
{first:gh(e,()=>ut()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Be&&(t.scan=null,t.selection={route:p.route,profile:Be}),t.selection.route===p.route))return{data:{...p.data,via_profile:Be,doctorTarget:wh(p.route,Be)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(Zk,"fetchStatus");var rn=[W,"status"],Ro=[W,"doctor"],eA=mn(),dl;
function Yd(e,t){return!t?.doctorTarget||nn(e,t.doctorTarget.route,t.routeRevision)}s(Yd,"statusTargetPresent");function ul(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(ul,"statusMatchesSelection");function kh(e){ch(e,n=>{dl?.cancelQueries(
{queryKey:rn,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),eA(e,()=>{dl=void 0}).add(dt.listen(()=>{dl?.invalidateQueries({queryKey:rn,predicate:s(({queryKey:n,state:r})=>!Yd(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(kh,"startBackend");function pl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(pl,"\
cancelQuery");async function tA(e,t,n,r){let o=Ee();if(o.profile!==t||o.connectionId!==n)return pl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ut()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await Zk(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(tA,"fetchStatusForQuery");async function Bo(e,t,n){
if(!t())return pl(e),null;try{let r=await n();return t()?r:null}finally{t()||pl(e)}}s(Bo,"fetchWhileCurrent");async function nA(e,t){if(e?.route)return F.requestProfile(e.route,vi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Bo(t,()=>e.profile===ws()&&e.connectionId===tn(),()=>F.request(vi,{},6e4))}s(nA,"fetchDoctor");function Vd(e,t=ws()){let n=e?.doctorTarget;return{queryKey:[
...Ro,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>nA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(Vd,"doctorQueryOptions");function rA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:rn}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(rA,"lastStatus");function Ah({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=Oe();I(()=>{dl=l},[l]);let c=oe(F.state.gateway);oe(F.state.connectionId??xh),oe(F.state.
profile??xh),oe(dt);let d=Ee(),{connectionId:u,profile:p}=d,m=oe(F.state.focusedSessionId),h=c==="open",g=s(()=>d===Ee(),"isCurrentGateway"),b=[...rn,m??null,p,u];o&&b.push(o.key);let y=ve({queryKey:b,
queryFn:s(B=>tA(B,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(B=>e?4e3:o&&B.state?.data?.ok&&!B.state.error?Ko:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>rA(l,p,u,o),"placeholderD\
ata"),retry:!1}),x=y.data,A=!!x?.ok,w=x?.doctorTarget,S=s(()=>g()&&n&&h&&A&&!y.isError&&Yd(d,x)&&(!w||ul(d,w)&&(x.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),k=!!(w&&Yd(d,x)&&(w.route||w.connectionId===
u&&w.profile===p)),v=o&&k&&A&&!y.isError&&!x.restart_needed&&x.engine?.present&&x.engine.verified&&x.engine.identity?o.operation:null,C=Vd(y.data,p),R=l.getQueryState?.(C.queryKey),E=R?.status==="erro\
r"||R?.data&&(!R.data.ok||R.data.missing_required?.length!==0),P={...ve({...C,enabled:n&&r&&(!v||t||!!E)&&h&&A&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:v},
z="checking";return h?i?z="checking":y.isError?z=ke(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?z="error":A&&(!o||k&&ul(d,w))&&(z="ok"):z="offline",{backend:z,canOpenPlayer:S,connected:h,
doctor:P,gateway:c,isCurrentGateway:g,status:y,statusKey:b}}s(Ah,"useBackend");async function Dt(e,t={},n){let r=ut().selection?.route;return St(r,e,t,n)}s(Dt,"callStudio");function ml(e,t){let n=Ee();
return r=>n!==Ee()||!t()?(pl(r),null):Dt(Gn,{id:e},3e4)}s(ml,"studioPlayerRequest");async function Qd(e=Dt,{catalog:t=!1}={}){let n=await e(nh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(Qd,"readGamesShelf");async function ye(e,t={},n,r){let o=pt();if(!o)throw new Ln;return St(o.route,e,t,n,r)}s(
ye,"callStudioOnly");function et(e,t){let{message:n,notLoaded:r}=ke(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(et,"studioEr\
ror");function tt(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(tt,"stored");function Pe(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Pe,"remember");var Ci=null;function Sh(e){return Ci=e,()=>{Ci===e&&(Ci=null)}}s(Sh,"lendGo");async function Xd(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(Xd,"insertText");
async function oA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await Xd(t,n))return!0}return!1}s(oA,"insertWhenMount\
ed");var Jd=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function sA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Xd(null,t)){Jd();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await Xd(c,t)){Jd();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await oA(e,"new",t,o)){Jd();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(sA,"\
sendPromptToChat");var Ft=s(e=>!!e&&e.id!==Bt&&e.source!==!0,"chatless");function Qt(e,t,n=null,r=()=>!0){if(r()){if(t.id===Bt)return n?sA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Ft(t)){if(n&&er("g\
ames.chatPromptRequested",{game:t,prompt:n}),Ci){Ci("build",t.id);return}Pe(e,"page","build")&&Pe(e,"buildSelected",t.id),F.navigate(ms)}}}s(Qt,"openGameChat");var ir=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ar=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function lr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...ir,["ultra","Ultra","Maximum reasoning"]]:ir).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(lr,"effort\
Levels");var Po=s(e=>ir.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function wt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(wt,"modelName");
var vs=s(e=>{let{name:t,tags:n}=wt(e);return[t,...n].join(" ")},"modelTitle"),Zd=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function jr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(jr,
"providerMarks");var iA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},aA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},lA=new Map(Object.entries(aA).flatMap(([e,t])=>t.map(n=>[n,e]))),Eh=s(e=>iA[lA.get(String(e??"").toLowerCase())]??null,"providerBrand");var cA=[`${W}-session`,"page-art"];function Mo(e=null){let{data:t}=ve({queryKey:cA,queryFn:s(()=>e(rh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Mo,"usePageArt");function Ch(e){let t=Mo()?.logos,n=Eh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Ch,"useProvider\
Logo");function on({slug:e,letters:t,className:n,fallback:r}){let o=Ch(e),i=Am().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(on,"ProviderMark");var To="*starred",cr=s((e,t)=>`${e}:${t}`,"starKey");function Kh(e,t,n,r){return ue(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||wt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===To)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(cr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(Kh,"useModelRows");function Nh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(To,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(on,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}s(Nh,"ProviderRail");function dA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=wt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(on,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(G,{name:i?"star-full":"star-empty",size:12})})]})}s(dA,"ModelRow");function Rh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(x=>i(x.target.value),"onChange"),onKeyDown:s(x=>{x.key==="Ente\
r"&&y&&!(u&&!c(y))&&(x.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(A=>a(dA,{closed:u&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:m,onStar:h,row:A,starred:p.has(cr(A.provider,A.model)),withProvider:b},cr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(Rh,"ModelList");
var ks=s(e=>()=>{e(),F.navigate?.(Ur("accounts",void 0,sr()))},"connectProvider");function Ki(e){let[t,n]=N(()=>{let o=tt(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Pe(e,"buildModelStars",[...i])},
"toggle")]}s(Ki,"useModelStars");function Ni(e,t,n=null){let[r,o]=N(null),[i,l]=N(""),c=r===To||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=Kh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(Ni,"useModelBrowse");function uA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===To)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(uA,"listHead");function pA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===To?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(pA,"\
listEmpty");function Ri({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:A,needle:w,openTab:S,query:k,setQuery:v}=e,C=t.find(R=>R.slug===x)??null;return[a(Nh,{marks:n,onConnect:d,onTab:S,providers:t,tab:w?null:x},"rail"),a(Rh,{empty:pA(e,p,m,h),full:y,groups:A,
head:uA(e,C,g,u),many:b,marks:n,onChoose:c,onStar:s(R=>o(cr(R.provider,R.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&x===To},"list")]}s(
Ri,"ModelBrowser");var Bh=5e3,Ph="modelCatalogs",fA=4,eu=new Map,tu=null,Bi=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),hl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),nu=s((e,t)=>hl(e).find(n=>n?.slug===
t.slug),"rowOf");function ru(e){tu=e??null,eu.clear()}s(ru,"keepCatalogs");function Mh(){let e=tt(tu,Ph);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Mh,"saved");var Th=s(e=>eu.get(e)??{providers:Mh().
find(([t])=>t===e)?.[1]},"settledOn");function _h(e,t){let n=Bi(e),r=Bi(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(_h,"keepListed");function mA(e,t){let n=Th(e),r=hl(t).map(o=>o.total_models>Bi(o).length?_h(nu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));eu.set(e,{providers:r}),Pe(tu,Ph,[...Mh().filter(([o])=>o!==e).slice(1-fA),[e,r]])}s(mA,"settle");var hA=s((e,t)=>hl(
t).length?{...t,providers:t.providers.map(n=>_h(nu(e,n),n))}:t,"keepModels"),gA=s((e,t)=>hl(t).some(n=>Bi(nu(e,n)).some(r=>!Bi(n).includes(r))),"leavesOut");function Pi(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Th(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<Bh;return h&&!g&&!gA(p.first,m)?(i?.promise===l&&o()&&mA(c,m),{answer:m,source:c,since:null}):{answer:hA(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?Bh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Pi,"catalogRead");var gl=new Set(["openai-codex","openai-api"]),qr=s((e,t)=>gl.has(e)&&t?.fast===!0,"hasFastMode"),As=s((e,t)=>({model:t.model,provider:t.provider,...e&&!qr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function bl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(bl,"confirmedProvider");function ou(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=bl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(ou,"allowedDraft");function su(e,t){if(!pt()||!e?.latest()||e.owner!==Ee()||e.source!==sr()||e.revision!==dt.get()||e.studio!==Co.get()||!ou(e,t))throw new Error("Choose \
an available studio model.")}s(su,"requireDraftRoute");function Mi(e,t){let n=D(t);n.current=t,I(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Mi,"useModelReturn");var iu=0,Ih=me(0);function au(e,t){let n=ue(()=>me(++iu),
[e,t]);return Mi(!0,()=>n.set(++iu)),ce(()=>()=>n.set(++iu),[n]),n}s(au,"useDraftCatalogVisit");function _o(e,t=!0,n=Ih){let r=oe(hn),o=oe(F.state.gateway),i=oe(dt),l=oe(Co),c=pt(),d=sr(),u=Oe(),p=oe(
n),m=[W,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&sr()===d&&Ee()===r&&dt.get()===i&&Co.get()===l,"current"),b=Pi(u,m,()=>d,()=>ye("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(S=>Bo(S,g,b.queryFn),"queryFn"),x=ve({...b,select:e?b.select:S=>S.latest??S.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Mi(h&&
n===Ih,()=>x.refetch?.({cancelRefetch:!1}));let A=u.getQueryState?.(m)?.dataUpdateCount,w=ue(()=>{if(e)return x.data;if(x.isError||x.isPending||!x.data||!c)return null;let S=s((v,C)=>({...v,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let R=u.getQueryState?.(m);return!u.getQueryState||R?.status==="success"&&R.fetchStatus==="idle"&&!R.isInvalidated&&R.dataUpdateCount===C},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let v=u.getQueryState(m);return!g()||!v?.
data?null:S(v.data.latest??v.data.answer,v.dataUpdateCount)},"afterInstall");return{...S(x.data,A),afterInstall:k}},[e,x.data,x.isError,x.isPending,c,r,i,l,d,A,n,p]);return{...x,data:w}}s(_o,"useModel\
Options");var Oh="buildModel",lu=me({saves:0,unsaved:null});function xl(e){let t=tt(e,Oh);return t&&typeof t=="object"?t:{}}s(xl,"savedDraftModel");function yl(e,t){lu.set({saves:lu.get().saves+1,unsaved:Pe(e,Oh,
t)?null:t})}s(yl,"saveDraftModel");var bA=s((e,t)=>!e||!ar(e)&&lr(e).some(([n])=>n===t),"effortAllowed");function Dh({effort:e,...t},n){return e&&bA(n,e)?{...t,effort:e}:t}s(Dh,"withEffort");var Io=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Ti=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),cu=s((e,t,n)=>Ti(e,t)?.capabilities?.[n]??null,"modelCaps"),_i=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function wl(e,t){let{unsaved:n}=oe(lu),r=_o(null,t,e.modelVisit),o=n??xl(e),i=o.provider||o.model?o:r.data,l=ou(r.data,i)?i:null,c=Io(r.data),d=cu(c,l?.provider,
l?.model),u=Dh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!_i(m,r)||yl(e,Dh(m,cu(c,m.provider,m.model)))},"update"),r]}s(wl,"useDraftPick");
function vl(e){let[t,n,r]=wl(e,!0),o=ue(()=>Io(r.data),[r.data]),i=Ti(o,t.provider)?.slug??t.provider,l=cu(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:qr(i,l),effortOpen:_i(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...As(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(vl,"useNewChatModel");var Gh="buildStartWith",Wr=me(!1),du=null,Lh=null;function uu(e){Lh=e}s(uu,"setStartPlanListener");function pu(e){du=e??null;try{Wr.set(du?.storage?.get(Gh,null)==="plan")}catch{}}s(pu,"restoreStartPl\
an");function fu(){let e=s(t=>{Wr.set(t),Pe(du,Gh,t?"plan":"build"),Lh?.(t)},"choose");return[oe(Wr),e]}s(fu,"useStartPlan");async function Ii(e,t){let n=await e(Xm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Ii,"readGameBuildStatus");async function dr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Dt(Qm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:et(n,"save screenshots")}}}s(dr,"saveCapture");function xA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(xA,"annotationText");async function Di(e,t,n,r=()=>!0){if(!t||Ft(t)||!r())return;let{path:o,failure:i}=await dr(t,typeof n.image=="string"?n.image:"");r()&&(await Qt(e,t,xA(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Di,"annotateGame");async function Oi(e,t,n,r=()=>!0){if(!t||Ft(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await dr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Qt(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Oi,"askAboutGame");var zt=me(null),Ss=new Set,Gi=new Map;function kl(e,t=()=>{}){let n=[...Ss].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(kl,"afterSaves");var Ot=s((e,t=()=>{})=>{if(zt.get()!==e&&!Gi.has(e)){let n=s(o=>()=>{Gi.delete(e),o()},
"settled"),r=kl(n(()=>zt.set(e)),n(t));r&&Gi.set(e,r)}},"claimLive"),gn=s(e=>{Gi.get(e)?.(),Gi.delete(e),zt.get()===e&&zt.set(null)},"releaseLive"),Es=s((e,t)=>zt.get()===e?kl(t):t(),"leaveLive");var yA=me(null),Sl="emulatorGame";function Fh(e){let t=tt(e,Sl);return typeof t=="string"&&t?t:null}s(Fh,"pickedGame");function zh({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=D(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ce(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(zh,"useMountedGame");function Li(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Li,"playerBackend");var Al=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function mu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=Oe(),c=D(null),d=D(!1),u=D(null),p=Ee(),m=ut().selection,h=Li(p,m),g=n.data?.routeRevision??0,b=e==="ok",y=b&&t()&&nn(p,h.route,g),x=b||e==="checking",A=c.current,w=A&&nn(A.owner,A.route,A.revision),
S=w&&A.key===h.key,k=S||w&&A.owner===p&&A.connection===h.connection&&!!A.route!=!!h.route,v=w&&(x&&A.owner===p||(m?.route?S:p.connectionId===A.owner.connectionId&&(A.route||p.profile===A.owner.profile))),
C=y?{...h,owner:p,revision:g,frameKey:k?A.frameKey:JSON.stringify([h.key,g]),token:S?A.token:{}}:(x||e==="failed")&&v?A:null,R=y;ce(()=>(c.current=C,d.current=R,()=>{d.current=!1}),[C,R]);let E=oe(zt),
K=E==="page",P=D(null),z=oe(i?.mountedGame??yA),B=!R&&!!(C&&K&&P.current),M=!R&&!!(C&&o==="build"&&i&&(z||u.current===i));ce(()=>{u.current=M?i:null},[M,i]);let T=s(()=>!!(C&&p===Ee()&&c.current?.token===
C.token&&nn(C.owner,C.route,C.revision)),"stillCurrent"),U=s(()=>Li(p,ut().selection).key===C.key,"onServingBackend"),L=D(null);ce(()=>{L.current=()=>d.current&&T()&&t()&&U()});let O=C?.token,q=Me(()=>!!(O&&
p===Ee()&&O===c.current?.token&&L.current?.()),[p,O]),H=s(()=>{if(!T()||!Al(C,c.current))return!1;let Y=F.state.focusedSessionId.get()??null,V=l.getQueryData([...rn,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||Al(C,Li(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:K,frameRef:P,buildFrame:z,retainingEmulator:B,retainingBuild:M,canUseBackend:q,actionsReady:R,
canMovePlayer:s(()=>H()&&Al(C,Li(p,ut().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>Bo(Y,H,()=>V((ne,ee)=>{let re=Li(p,ut().selection),fe=Al(C,re)?re.route:C.route;return St(fe,ne,ee)})),"readM\
etadata"),canHandoff:!!(C&&h.key===C.key),playerTarget:C?.frameKey??"null",gamesProfile:C?.viaProfile??null,metadataScope:C?.key??null}}s(mu,"usePlayerContinuity");var Do=me({});function hu({gameId:e,...t}){Do.set({...Do.get(),[e]:t})}s(hu,"notePresented");function Uh(e=null,t=void 0){let n=me(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ye(
rl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ke(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Do.get(),since:n,
capture:o,startedChat:e}}s(Uh,"selectionState");async function El(e,t){let n=Uh(e,t);return await n.capture(),n}s(El,"playerSelection");function gu(){let e=me(Uh()),t=me(null),n=null,r=s(i=>Es(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?El():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(gu,"createBuildPlayerVisit");var vt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Ut=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),qM=Object.freeze(["full","screen","device"]),WM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Oo=160,Sn=144,jh=850/1440,qh=.621177;var $r=Object.freeze(["fit",2,3,4]),Cl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),wA=s(e=>({width:Oo*e,height:Sn*e}),"screenAt"),vA=s(e=>{let t=Oo*e/qh;return{width:t,height:t/jh}},"deviceAt");function kA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(kA,"largestStep");function Wh(e,t,n){let r=e==="device"?vA:wA,o=kA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:$r.filter(l=>l==="fit"||l<=o)}}s(Wh,"playerSize");var Yh="inlinePlayer",$h={view:"screen",scale:"fit",finish:"",panel:!1},bu=me(null);function Vh(e){let t={...$h,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:$r.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:$h.finish,panel:t.panel===!0}}s(Vh,"clean");var Hh=s(e=>bu.get()??Vh(e.storage.get(Yh,null)),"current");function Fi(e){
let t=oe(bu)??Hh(e),n=Me(r=>{let o=Vh({...Hh(e),...r});e.storage.set(Yh,o),bu.set(o)},[]);return[t,n]}s(Fi,"usePlayerPrefs");var Kl=new Map,zi;function AA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return zi??=new IntersectionObserver(n=>{for(let r of n)Kl.get(r.target)?.(r.isIntersecting)}),Kl.set(e,t),zi.
observe(e),()=>{Kl.delete(e),zi.unobserve(e),Kl.size||(zi.disconnect(),zi=null)}}s(AA,"observe");function Go(e=!0){let t=D(null),[n,r]=N(!1);return I(()=>e&&t.current?AA(t.current,r):void 0,[e]),[t,n]}
s(Go,"useOnScreen");var SA={get:s(()=>null,"get")};function Qh(e,t){let n=oe(F.state.profile??SA),r=ut().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ve({queryKey:[W,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Dt(
eh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(Qh,"useGameImageQuery");function En(e,t){return Qh(e,t).image}s(En,"useGameImage");function ur(e){let[t,n]=Go(!!e?.imageVersion),{image:r,pending:o}=Qh(
e,n);return[t,r,o]}s(ur,"useVisibleGameImage");function Lo({game:e,...t}){let[n,r,o]=ur(e);return a(Gt,{...t,image:r,imageRef:n,pending:o})}s(Lo,"Cartridge");function Gt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=D(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(G,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",
size:22})})},"hov"):null]})}s(Gt,"CartridgeButton");var xu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Cs(e){return`Build ${xu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Cs,"buildPrompt");function yu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[W,"games",t.profile,t.scope,t.key]:[W,"games",o,i],u=ut(),p=s((R,E)=>t?
Bo(R,()=>t.current(u),()=>E(t.request)):l(R,E),"read"),m=JSON.stringify(d),[h,g]=N(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let b=s(R=>({enabled:(e||!!t)&&R,refetchInterval:R?E=>t&&E.state?.data&&
!E.state.error?Ko:3e4:!1,refetchOnWindowFocus:R,staleTime:2e3,retry:!1}),"rules"),y=ve({...b(n),queryKey:[...d,"catalog"],queryFn:s(R=>p(R,E=>Qd(E,{catalog:!0})),"queryFn")}),x=ve({...b(r&&!n),queryKey:d,
queryFn:s(R=>p(R,Qd),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),A=!y.data&&x.data?{...y,data:x.data}:y,w=Array.isArray(x.data?.games)?x.data.games:[],S=(x.data??y.data)?.demo,k={...ko,
...S&&typeof S=="object"?S:{},id:Bt},v=h?.scope===m&&h.id===c?y.data?.games.find(R=>R.id===c):null;return{games:x,demo:k,gameList:w,shelf:n?A:x,catalogPick:v,seedPlay:s(R=>g({id:R,scope:m}),"seedPlay")}}
s(yu,"useGamesShelf");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Et,"formatBytes");function Jh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(Jh,"ago");function wu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=D(n);i.current=n,I(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(wu,"useVisibleInterval");function Cn(e,t=1e3){let[n,r]=N(()=>Date.now());return wu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Cn,"useNow");function Ks(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Ks,"spanWords");function Ui(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Ui,"clock");function Ns(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ns,"timeOfDay");function Rs({since:e}){let t=Cn(!!e);return e?Ui(t-e):""}s(Rs,"Elapsed");function Nl(e,t,n){let r=D(n),o=D(!1);r.current=n,I(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Nl,"useVisibleRefresh");var Rl={gbstudio:"GB Studio",gbdk:"GBDK"},Bs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function vu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Rl[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Jh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(vu,"gameMeta");function ku(e){return`The last build of ${xu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(ku,"fixPrompt");function Au({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=Oe();I(()=>gs("games.removed",l=>{let c={queryKey:[W,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Au,"useRemovedGames");var Su={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",ze="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var bn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Lt({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(G,{name:"link-external",size:12})]})}
s(Lt,"ExternalLink");function Xh({command:e}){return f("div",{style:{...Su.row,gap:4},children:[a("code",{className:"font-mono",style:Su.code,children:e}),a(Xa,{appearance:"icon",label:"Copy command",
text:e})]})}s(Xh,"CommandLine");async function sn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(sn,
"revealOrCopy");function Zh({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Lt,{ctx:e,href:bn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Zh,"Footer");function Ps({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Ps,"PageHead");function Ms({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=N(!1);return a(It,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(G,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Ms,"AsyncButton");function Kn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Kn,"Lede");function ji({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(ji,
"Small");var eg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function it({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:eg,pathLength:100}),a("path",{className:"run",d:eg,pathLength:100})]}),a("span",{children:e})]})}
s(it,"Working");function Bl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Bl,"playableSha");function EA(e){return e?.web?.buildId??Bl(e)}s(EA,"playableIdentity");function Fo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=EA(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Fo,"playableUpdate");function ng(e,t){return t?.isError?ke(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":et(t.error,"run the player"):e?.
id===Bt&&t?.data?.error?String(t.data.error):null}s(ng,"playerFailure");function Nn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||ng(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Nn,"PlayerNotice");function tg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(it,{children:`Starting the player for ${e.title}…`})})}s(tg,"Starting");
var CA=8e3;function KA(e,t){let[n,r]=N(null);return I(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),CA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(KA,"useFrameShown");function Rn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=KA(c??null,o),g=null;if(e){let b=n?.data;ng(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Kn,{children:b.error}),Ft(e)?null:a(Ms,{icon:"comme\
nt-discussion",run:s(()=>Qt(u,e,Cs(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(tg,{game:e},"starting"),a(xm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(tg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(it,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Rn,"PlayerStage");function pr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Kn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(pr,"PlayerAway");var _s=me(new Map),Ts=null;function rg(e){return oe(_s).get(e)??{}}s(rg,"useInstallation");function og(e,t){ce(()=>{if(t)return Ts=e,()=>{Ts===e&&(Ts=null)}},[e,t])}s(og,"usePlayingRequest");function Eu(e,t){
_s.set(new Map(_s.get()).set(e,t))}s(Eu,"update");function Cu(e,t){return _s.get().get(e)?.pending?!1:(Eu(e,{pending:t,held:null,saving:[]}),!0)}s(Cu,"restoreSwap");async function Ku(e,t){let n=_s.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Ts?.id===e?Ts:null,o=r?[...Ss].map(l=>l()).filter(Boolean):[];if(Eu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return qi(e,t,!1),"Could not save the game. Try again."}s(Ku,"holdForSwap");function qi(e,t,n){let r=_s.get().get(e);if(r?.pending===t){if(!n&&r.held===Ts)for(let o of r.
saving)o.resume();Eu(e,{revision:n?t:r.revision})}}s(qi,"finishSwap");var sg=0,Is=Rt(!0),fr=Rt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),ig=me(null),lg=me(null),cg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function NA(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||cg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>St(i.route,Gn,c,d),"queryFn")}).catch(()=>{})}s(NA,"recoverOpen");function Nu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[W,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:cg(l)+ +(l.state.fetchStatus!=="idle")}]));lg.set({target:t,isCurrent:n,attempts:i})}s(Nu,"recoverPlayerOpens");function ag(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(ag,"unavailable");function zo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=Xe(Is),{revision:p,
pending:m,held:h}=rg(t),g=u&&d&&!m,b=Oe(),y=oe(lg);oe(F.state.connectionId??ig),oe(F.state.profile??ig);let x=Ee(),[A,w]=N(null),[S,k]=N(()=>({target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:ag(
o,null),key:++sg})),[v,C]=N(null),R=A?.key===S.key?A:null,E=ag(o,R),K=l&&g?Fo(o,R):null,P=S.visit!==x&&(!R||c===null&&S.visit.connectionId!==x.connectionId),z=S.id===t&&S.revision!==p,B=z||P||S.target!==
c||S.id!==t||S.reload!==n||S.enabled!==r||S.empty!==E||K&&K!==S.build,M=B&&!z&&r&&!!R&&v!==S.key,T=B&&!M?{target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:E,build:K,key:++sg}:S;T!==S&&k(T),I(
()=>{M&&kl(()=>C(S.key))},[M,S.key,c,t,n,K]);let U=ue(()=>[W,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),L=ve({queryKey:U,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),O=m&&T!==h?{isPending:!0}:L,{url:q,buildId:H,romSha256:$,builtAt:ie}=O.data??{};return og(T,r&&!!q),I(()=>{if(!r||!g||!y)return;let Y=b.getQueryCache().find({queryKey:U,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),NA(b,Y,T.id,V,y))},[r,g,y,b,U,T.id]),I(()=>{r&&q&&w({key:T.key,url:q,buildId:H,romSha256:$,builtAt:ie})},[T.key,r,q,H,$,ie]),{player:O,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(zo,"usePlayerQuery");function Pl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Pl,"backgroundOf");var RA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,BA=/^#[0-9a-f]{6}$/i;var Hr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Wi=s(e=>typeof e=="string"&&e.length<=4e6&&RA.test(e)?e:"","cleanImage"),dg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&BA.test(t)):null,"cleanColors");function ug(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Hr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Hr(
n,600)]))}s(ug,"cleanMetadata");function PA(e,t){let n=dg(e?.colors),r=dg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Hr(e?.id,200),name:Hr(e?.name,120),role:Hr(e?.role,40),
metadata:ug(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Wi(e?.image)}}s(PA,"cleanMark");var Ru=s(e=>Array.isArray(e)?e.slice(0,20).map(PA).filter(t=>t.id):[],"cleanMarks");function pg(e){
return{target:{name:Hr(e?.target?.name,120),role:Hr(e?.target?.role,40),metadata:ug(e?.target?.metadata)},note:Hr(e?.note,2e3),image:Wi(e?.image)}}s(pg,"cleanNote");var fg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},mg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},hg=s(e=>Object.hasOwn(mg,e)?mg[e]:e.length===1?e.toUpperCase():e,"cap"),MA=new Set(["shift","control","alt","meta","tab","escape"]);function Bu(e){
let t=new Map;for(let[r,o]of Object.entries(fg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!MA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(fg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(hg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Bu,"bindingsFor");var gg=Bu(),$i=gg.buttons;function bg(e,t=gg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?hg(n):null}
s(bg,"gameKey");var _A="input, textarea, select, [contenteditable]",IA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",DA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",xg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),OA=2500;function GA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Pl(e.parentElement,getComputedStyle).css,ink:t.color}}s(GA,"appColours");function LA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(LA,"themeCss");function Pu(e,t){let n=e.target;return!bg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(_A)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(IA):!e.key.startsWith("Arrow")||!n?.closest?.(DA)}s(Pu,"forwardsGameKey");function Fn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=N(!1),[
d,u]=N(xg),[p,m]=N([]),h=D(new Map),g=D(0),b=D({}),y=D(),x=D(!o),A=D(!1),w=D(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let S=Me(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=Me((T,U={})=>S({cs:"cmd",...U,type:T}),[]),v=Me(()=>k(b.current.visible?vt.RELEASE:vt.HOLD),[]),C=D(""),R=Me(T=>{let U=t.current?LA(GA(t.current)):"";U&&!(T&&U===C.current)&&(C.current=U,k(vt.THEME,
{css:U}))},[]),E=Me(()=>{for(let{key:T,code:U}of w.current.values())k(vt.KEY,{key:T,code:U,down:!1});w.current.clear()},[]),K=Me(()=>{y.current=void 0,u(xg),m([]),w.current.clear(),A.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);I(K,[i,K]),I(()=>{if(!o)return;let T=s(U=>{x.current=!!(o.current&&U.target&&o.current.contains(U.target)),x.current||E()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let P=Me((T,U,L=OA)=>new Promise(O=>{let q=++g.
current;h.current.set(q,(H=U)=>O(H)),k(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),O(U))},L)}),[]);I(()=>{let T=s((O,q)=>{let H=h.current.get(O);H&&(h.current.delete(O),H(q))},"\
answer"),U={[Ut.LISTENING]:O=>{K(),A.current=O.saves===!0,v(),R(!1)},[Ut.FOCUS]:O=>c(!!O.value),[Ut.SNAP]:O=>T(O.id,Wi(O.url)),[Ut.STATE]:O=>{R(!1),y.current=Bu(O.controls),u({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!O.paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[Ut.MARKS]:O=>m(Ru(O.marks)),[Ut.TAKEN]:O=>T(O.id,{image:Wi(O.image),marks:Ru(O.marks)}),
[Ut.FLUSHED]:O=>T(O.id,O.kept===!0),[Ut.NOTE]:O=>{b.current.onAnnotate?.(pg(O))},[Ut.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},L=s(O=>{let q=t.current,
H=O.data;q&&O.source===q.contentWindow&&H&&typeof H=="object"&&U[H.cs]?.(H)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),I(()=>{if(!n)return;
let T=s(U=>{let L=U.type==="keydown",O=U.code||U.key,q=w.current.get(O);if(!L&&q){w.current.delete(O),k(vt.KEY,{...q,down:!1});return}!t.current||!x.current||!Pu(U,y.current)||(U.preventDefault(),U.repeat||
(L&&w.current.set(O,{key:U.key,code:U.code}),k(vt.KEY,{key:U.key,code:U.code,down:L})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",E),E()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
R(!0);let T=new MutationObserver(()=>R(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
I(v,[n,i]),I(()=>{let T=s(()=>A.current?{kept:P(vt.FLUSH,!1),resume:s(()=>k(vt.RESUME),"resume")}:null,"save");return Ss.add(T),()=>Ss.delete(T)},[]);let z=Me(T=>k(vt.PRESS,{action:T}),[]),B=Me(()=>P(
vt.SNAP,""),[]),M=Me(()=>P(vt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:z},marks:p,snap:B,send:k,press:z,takeMarks:M}}s(Fn,"usePlayerBridge");function yg(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(yg,"shrinkFrame");function wg({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=N(null),u=D(null),p=D(new Set),m=Oe();return ce(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,b,y=s(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=s(async w=>{
if(!y(w))return;let S=await i(),k=y(w)?await yg(S):"";if(y(w)){if(!k){h.attempts+=1,A();return}p.current.add(r);try{await Dt(th,{id:r,png:k}),m.invalidateQueries({queryKey:[W,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ke(v).message)}}},"capture"),A=s(()=>{let w=++g;b?.(),y(w)&&h.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(w)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,o,m,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}s(
wg,"useTitleScreen");function Mu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:y,
readMetadata:x,returning:A,retainingBuild:w,retainingEmulator:S,running:k}){let v=g==="emulator",[C,R]=N(()=>({id:Fh(o),reload:0})),[E,K]=N(!1),[P,z]=N(null),[B,M]=N(!1),T=!!(C.id&&C.id!==Bt),U=e&&T,L=ve(
{queryKey:[W,"gameBuildStatus",c,C.id,m],queryFn:s(_e=>x(_e,rt=>Ii(rt,C.id)),"queryFn"),enabled:U,refetchInterval:U&&v&&b?5e3:!1,refetchOnWindowFocus:v&&b,retry:!1}),O=L.data?.game,{games:q,shelf:H,demo:$,
gameList:ie,catalogPick:Y,seedPlay:V}=yu({enabled:e,returning:A,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:C.
id});Au({emulator:S?C.id:null,inline:w?t:null,refetchBuild:L.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let ne=H.isError?et(H.error,"list your games"):null,ee=ie.find(_e=>_e.id===C.id),re=L.data?.
code==="NO_GAME"&&!L.isFetching&&!L.isError,fe=T&&(k||S)&&re,ae=fe||C.id===Bt||!C.id?$:O?{...Y??ee,...O}:Y??ee??null,_=zh({frameRef:b?i:null,target:y,profile:c,selection:C,game:ae}),J=_?null:L.isError?
et(L.error,"read the game build"):ne;I(()=>{fe&&(R(_e=>({id:null,reload:_e.reload})),Pe(o,Sl,null))},[fe,C.id]),I(()=>{v&&_&&K(!0)},[v,_?.id]),I(()=>{v&&k&&p===null&&Ot("page")},[v,k,p]),I(()=>()=>gn(
"page"),[]);let{player:Z,opened:we}=zo({id:_?.id??null,reload:C.reload,game:O,queryFn:ml(_?.id,()=>!!ae&&n()),enabled:(k||S)&&E&&!!_&&b,canRequest:e&&!!ae,target:y}),ge=D(null),We=Fo(L.isError?null:O,
Z.data),he=!!(b&&We&&P!==We),Ae=k&&!l&&(E||v),de=(Ae||S)&&b&&_&&Z.data?.url&&!Z.isError&&!Z.data.error?`${we}:${Z.data.url}`:null,pe=!!(Ae||de)&&b&&v,Ge=Fn({ctx:o,frameKey:de,frameRef:i,onAnnotate:s(_e=>Di(
o,_,_e,r),"onAnnotate"),visible:pe&&!h}),Ye=s(()=>Oi(o,_,Ge.snap,r),"ask"),$e=L.isError?null:O,Ve=En($e,e&&v&&b),te=e&&v&&b&&$e?.id===_?.id&&Ve&&!Ve.thumb?$e?.id:null,be=pe&&Ge.frame.ready&&!Ge.frame.
paused,De=wg({ctx:o,frameKey:de,frameRef:i,gameId:te,playing:be,snap:Ge.snap,canUseBackend:r});return{ask:Ye,bridge:Ge,capturesOpen:B,currentBuild:We,frameKey:de,game:_,gameError:J,gameList:ie,games:q,
libraryError:ne,onEmulator:v,onFrameLoad:De,play:s(_e=>{Es("page",()=>{V(_e),R(rt=>({id:_e,reload:rt.reload+1})),Pe(o,Sl,_e)}),d("emulator")},"play"),player:Z,playerVisible:pe,rebuilt:he,selected:ae,setCapturesOpen:M,
setDismissed:z,setEmu:R,shelf:H,showPlayerStage:Ae,stageRef:ge}}s(Mu,"useStudioEmulator");var vg="96px",kg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${ze};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Q};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${ze};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${ze};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
-ui-yellow)}`,Ag=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Sg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${vg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${vg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,Eg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Ds=[],Tu=new Set,Cg=s(()=>{for(let e of Tu)e()},"changed");function _u(){return Ds.length?Ds[Ds.length-1].id:null}s(_u,"wantedBackground");function Kg(e){return Tu.add(e),()=>Tu.delete(e)}s(Kg,"on\
BackgroundChange");function Yr({id:e}){return ce(()=>{let t={id:e};return Ds.push(t),Cg(),()=>{Ds.splice(Ds.indexOf(t),1),Cg()}},[e]),null}s(Yr,"Background");function FA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(FA,"noProviderReady");function Ng({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!FA(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Be} profile yet.`}),` ${Se} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Be}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(Ur("accounts",void 0,sr())),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(Ng,"ProviderNoti\
ce");function Rg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Be,t.installation,t.session])}s(Rg,"studioWorkspace");function Vr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Vr,"workspaceKey");function Bg(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=tt(e,t);if(n==null)continue;let r=Vr(e,t);Pe(e,r,n)&&Pe(e,
t,null)}}s(Bg,"restoreWorkspace");var Hi=new Map;function Pg(e){Hi.clear(),pu(e),uu(t=>{for(let n of Hi.values())n.value.get().idea||n.edit({plan:t})})}s(Pg,"registerDrafts");function Mg(e){let t=Vr(e,"buildNewGame");if(!Hi.has(t)){let n=tt(
e,t),r=me({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Wr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Pe(e,t,c.idea||c.plan!==Wr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Wr.get()})},"clear");Hi.set(t,{value:r,starting:me(!1),edit:o,clear:i})}return Hi.get(t)}s(Mg,"newGameDraft");var zA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ml({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Mg(e),m=oe(c),h=m.idea,g=m.plan?"plan":"build",b=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),x=oe(d),A=D(null);ce(()=>{let k=A.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),ce(()=>{let k=A.current;if(!(!k||!t)){if(t.current){let{start:v,end:C,direction:R}=t.current;t.current=null,k.focus(),k.setSelectionRange(
v,C,R)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let w=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),S=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let v=g===
"build"?"plan":"build";y(v),k.currentTarget.parentElement?.querySelector(`[data-mode="${v}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:s(k=>b(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:A,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||x||l||!h.trim(),onClick:s(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a(Ng,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:zA.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:S,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Ml,"BuildNewGame");function UA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(UA,"createSlots");var Iu=UA();
function Qr({name:e,props:t={},slots:n=Iu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Qr,"Slot");var an=Rt(null),zu=Rt(!1),mr=new Map,zn=new Map,_l=new Set,Jr=new Set,Gu=me(0),Tg=200,Du=32*1024*1024,jA=15e3,Yi={state:"loading"},_g={state:"none"},Tl=0,Ou=0,Lu=!1,Ig=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Fu=s(e=>mr.get(e)??zn.get(e),"findAsset"),Dg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>jA,"expired");function Uu(e){let t=zn.get(e);t&&(Tl-=t.bytes,zn.delete(e),_l.delete(e))}s(Uu,"dropCac\
hedAsset");function qA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=zn.size<Tg&&Tl+r<=Du;if(!(r>Du||!e.listeners.size&&!o))for(e.bytes=r,zn.set(e.
key,e),e.listeners.size||_l.add(e.key),Tl+=r;zn.size>Tg||Tl>Du;)Uu(_l.values().next().value??zn.keys().next().value)}s(qA,"keepCachedAsset");async function WA(e){let{path:t,version:n,root:r}=e,o=_g;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ye(Km,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(mr.get(e.key)===e&&!(!e.listeners.size&&(mr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),qA(e);for(let i of e.listeners)i(o)}}s(WA,"loadAsset");
function $A(){for(Lu=!1;Ou<4&&Jr.size;){let e=Jr.values().next().value;if(Jr.delete(e),!e.listeners.size){mr.delete(e.key);continue}Ou+=1,WA(e).finally(()=>{Ou-=1,Og()})}}s($A,"pumpAssets");function Og(){
!Lu&&Jr.size&&(Lu=!0,queueMicrotask($A))}s(Og,"scheduleAssetPump");function ju(e,t,n,r){let o=Ig(e,t,n),i=Fu(o),l=Dg(i);if(i?l?(Uu(o),i.result=Yi,i.failedAt=0,Jr.add(i)):zn.delete(o)&&(zn.set(o,i),_l.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:Yi,failedAt:0},Jr.add(i)),mr.set(o,i),i.listeners.add(r),Og(),l)for(let c of i.listeners)c(i.result);else i.result!==Yi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||mr.get(o)!==i||(Jr.delete(i)||i.result!==Yi)&&mr.delete(o)})}}s(ju,"subscribeAsset");function Il(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of zn)n(o)&&Uu(r);for(let[r,o]of mr)n(o)&&(mr.delete(r),Jr.delete(o));Gu.set(Gu.get()+1)}s(Il,"forgetAsset");
function qu(){return oe(Gu)}s(qu,"usePutBack");function jt(e,t){let n=qu(),r=Xe(an),o=Xe(zu),i=e?Ig(e,t,r):null,l=i&&!o?Dg(Fu(i)):!1,c=Me(d=>e&&!o?ju(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Sm(c,()=>i?Fu(
i)?.result??Yi:_g)}s(jt,"useAsset");function Xr(e,t){let n=Xe(an),r=jt(e,t),{state:o,asset:i}=r,l=D(null);ce(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Xr,"useAssetPreview");var Gg={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Wu({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=Gg[n]??Gg.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(G,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Wu,"UpdateChip");var Dl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],hr="update",xn="updatePending",HA=3e5;function ln(e,t,n,r){return St(e.route,t,n,r)}s(
ln,"requestOn");async function $u(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=F.state.profile?.get?.()??null}catch{n=null}if(t===n)return{route:null,profile:t};if(typeof F.
profileRoutes!="function"||typeof F.requestProfile!="function")return null;let o=(await F.profileRoutes().catch(()=>[])??[]).find(i=>ct(i)===t);return o?{route:o,profile:t}:null}s($u,"installTarget");
async function Ol(e=!1){let t=Ee(),n=pt();if(n)return{route:n.route,profile:Be,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function"){if(e)throw new Error("this Hermes ca\
nnot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>ct(i)===Be&&(i.connectionId??"local")===(t.connectionId??"local"));if(o)return{route:o,profile:Be,owner:t};
if(e)throw new Error("the hermretro profile is not reachable right now");return null}s(Ol,"studioReloadTarget");var YA=new Set(["starting","working","waiting","streaming"]);async function yn(e){if(!e)
return[];let t=await ln(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>YA.has(n?.status)).map(
n=>String(n.title||n.preview||"a chat").trim())}s(yn,"busyChats");function Uo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You ca\
n ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}s(Uo,"busySentence");function Lg(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}s(Lg,"pluginRow");async function Vi(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}s(Vi,"refreshDesktopHalf");async function VA(e){if(e.owner&&e.owner!==Ee())return!1;let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!="function")return!1;
let i=ct(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&ct(c)===i),!t||o!==Ee())return!1}let n=s(o=>F.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}s(VA,"reloadStudio");async function Fg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Be&&e.profile!==Be){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await ln(e,ol,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}o(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await VA(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(Fg,"loadIntoStudio");async function Qi({install:e,studio:t,options:n={},resume:r=!1,busy:o=s(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=s(()=>{},"onStep"),onWaiting:c=s(()=>{},"onWaiting"),installed:d=s(()=>{},"installed"),refused:u=s(()=>{},"refused"),remember:p=s(()=>{},"remember"),waitMs:m=2e3,checkTries:h=5}){
let g;try{g=await o()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=s(w=>(r||u(),w),"refuse"),x;try{x=await ln(e,"plugins.manage",{action:"update",name:W,...n},HA)}catch(w){let S=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?y({kind:"failed",error:S}):{kind:"partial",error:`Hermes's answer was lost (${S}), so the update may not have finished`}}if(x?.scan_blocked){let w=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let A=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Fg({install:e,studio:t,busy:o,confirmInstallIdle:i,onWaiting:c,waitMs:m,checkTries:h});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),p({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await Vi()}}s(Qi,"runUpdate");async function Ji({install:e,studio:t,busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await Fg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.ok?u.reloaded?(o(),{kind:"reloaded",pageRefreshed:await Vi()}):
{kind:"restart"}:{kind:"failed",error:u.error}}s(Ji,"runReload");var Hu=me(!1);function Pt(){return!!Hu.get()}s(Pt,"isUpdating");function Xi(){return!!oe(Hu)}s(Xi,"useUpdating");function wn(e){Hu.set(!!e)}s(wn,"setUpdating");var cn="hermretro is updating. You can s\
tart again in a moment.";var Yu={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Gl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Yu[e.key]&&r.length?r[(o+Yu[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Gl,"moveFocus");function Zi(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Yu[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(Zi,"radioProps");var Os="[role^=menuitem]";function Bn(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=D({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},I(()=>{if(!e)return;let m=i??window,h=s(b=>{t.current&&!t.current.contains(b.target)&&p.current.onClose()},"away"),g=s(b=>{b.key==="Escape"&&(c&&b.stopPropagation(),d&&b.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(Bn,"useDismiss");function Vu(){let[e,t]=N(!1),n=D(null),r=D(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return Bn(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
I(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Os))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(Vu,
"usePop");var Qu=s(e=>e.target.matches(Os)?Gl(e,e.currentTarget,Os):null,"menuKeys");var QA=[["new","New"],["fixed","Fixed"]];function JA({release:e,dated:t}){let n=QA.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(JA,
"Release");function ea({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(JA,{dated:t.length>1,release:n},n.version))}):null}s(
ea,"ReleaseNotes");function Un({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(G,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,o?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:o,type:"button",children:a(G,{name:"close",size:16})}):null]})}s(Un,"UpdateHead");var jn=s(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),gr=s(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function ta({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(G,{name:"clock",size:13}),e]}):null}s(ta,"WaitLine");function Ll({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
s(Ll,"UpdateButton");function Ju({update:e}){let t=D(null),{card:n,later:r}=e;return Bn(!!n,t,r),n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dial\
og",children:[a(Un,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.latest},"h"),a(ea,{releases:e.notes},"n"),a(ta,{text:e.blocked},"w"),a(jn,{children:[a(j,{onClick:r,size:"sm",variant:"g\
host",children:"Later"},"later"),a(gr,{},"fill"),a(Ll,{update:e},"go")]},"f")]})}):null}s(Ju,"UpdateCard");function XA({step:e,waiting:t}){let n=t?.length?Dl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Dl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(G,{name:"check",size:13}):o===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(XA,"Steps");function ZA({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(ZA,"Findings");var Fl=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function eS(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Un,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Dl.length*100}%`}})},"bar"),a(XA,{step:e.step,waiting:e.waiting},"s"),a(jn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Un,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Fl(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(ZA,{review:e.review},"f"):null]},"b"),a(jn,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(gr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Un,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Fl(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
jn,{children:[r,a(gr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Un,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Fl(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(ta,{text:e.blocked},"w"),a(jn,{children:[r,a(gr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Un,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Fl(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(jn,{children:[a(gr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Un,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ea,{releases:e.
installedNotes},"n"),a(jn,{children:[f("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),"Ready to use"]},"ok"),a(gr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Un,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ea,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(ta,{text:e.blocked},"w"),a(jn,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(gr,{},"fill"),a(Ll,{update:e},"go")]},"f")]}}s(eS,"content");var tS='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Xu({
update:e}){let{open:t,phase:n,setOpen:r}=e,o=n!=="updating",i=s(()=>r(!1),"close"),l=D(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,u=s(()=>[...l.current?.
querySelectorAll(tS)??[]],"inside");(u()[0]??l.current)?.focus();let p=s(m=>{if(m.key!=="Tab")return;let h=u();if(!h.length){m.preventDefault();return}let g=h.indexOf(document.activeElement),b=m.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;m.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!o)return;let d=s(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,o]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:s(d=>{o&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:eS(e,o?i:null)})}):null}s(Xu,"UpdateDialog");var Zu=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${Q};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${Q};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${Q}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${Q};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${Q};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${Q};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;function zg({maintain:e,running:t,ready:n,revision:r,enabled:o,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let m=D(null),[h,g]=N(0);return I(()=>{!e||!t||!n||!r||!o||i||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,wn(!0),(async()=>{let b=null;try{if(await u()){m.current=null;return}b=[W,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[W]:null}catch{m.current=null}finally{l.current=!1,wn(!1),g(y=>y+1),b&&p.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,o]),h}s(zg,"useMaintenance");function Ug(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Ug,"parts");function jg(e,t){let[n,r]=[Ug(e),Ug(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(jg,"isNewer");function ep(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>jg(r.version,t)&&(!n||!jg(r.version,n)))}s(ep,"releasesBetween");var zl=30*6e4,nS=15*6e4,rS=5e3,oS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),qg="updateLater";function tp(e){let t=tt(e,xn);return t&&typeof t=="\
object"?t:null}s(tp,"pendingUpdate");function sS(e){let t=tt(e,hr);return t&&Pe(e,hr,null),t&&Date.now()-Number(t.at??0)<nS?t:null}s(sS,"takeMarker");function iS(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}s(iS,"queuedSentence");var np={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function rp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i,
maintain:l}){let c=Oe(),d=t.data?.plugin?.installed_in??null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,m=ve({queryKey:[W,"plugin-update",u],queryFn:s(async()=>{let _=await $u(
d);return _?{target:_,row:Lg(await ln(_,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:zl,staleTime:zl/2,refetchOnWindowFocus:!1,retry:!1}),h=ve(
{queryKey:[W,"releases"],queryFn:s(async()=>(await Vt(sh,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:zl,staleTime:zl/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let _=sS(e);if(_)return{
phase:_.restart?"restart":"done",step:0,announce:!!_.restart,restartFor:"hermes",from:_.from??null};let J=tp(e);return J?{phase:"partial",step:0,error:J.error??null}:{phase:"idle",step:0}}),[y,x]=N(()=>g.
phase==="done"),[A,w]=N(()=>tt(e,qg)),S=!!t.data?.restart_needed,k=D(!1),v=D({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&F.notify({kind:"w\
arning",message:`hermretro was updated. ${np.hermes} to finish loading it.`})},[]);let R=m.data?.row??null,E=m.data?.target??null,K=h.data?.ok?h.data.releases:[],P=ep(K,p),z=P[0]?.version??null,B=!!E&&
(R?.update_available===!0||P.length>0&&!!R&&!R.pinned_sha),M=R?.update_target??null,T=!!(A&&(z&&A.version===z||M&&A.target===M||!z&&!M&&A.version===null)),U=n&&S&&!!d&&!d.linked,L=B&&g.phase==="idle"&&
(!T||y||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||U,O=ve({queryKey:[W,"update-busy"],queryFn:s(async()=>yn(await Ol(C)),"queryFn"),enabled:n&&L,refetchInterval:rS,retry:!1}),q=g.raced&&
(O.dataUpdatedAt??0)>g.racedAt,H=!q&&g.raced||(Array.isArray(O.data)?O.data:[]);I(()=>{q&&b(_=>({..._,raced:void 0,racedAt:void 0}))},[q]);let $=s(_=>r?oS(_):o||(H.length?Uo(H,_):null),"blockedFor"),ie=$(
"update"),Y=zg({maintain:l,running:n,ready:B,revision:M??z,blocked:ie,busy:k,phase:g.phase,enabled:!S&&t.data?.auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(O.data),sampledAt:O.dataUpdatedAt,
confirmInstallIdle:i,queryClient:c}),V=s(()=>{let _={version:z,target:M};w(_),Pe(e,qg,_)},"later"),ne=s(async(_={})=>{if(k.current||!E)return;if(x(!0),ie){o||b(ge=>({...ge,queued:_}));return}k.current=
!0,wn(!0),b({phase:"updating",step:0});let J=!!tp(e),Z;try{let ge=null;try{ge=await Ol(C)}catch(We){Z={kind:"failed",error:`Could not reach the hermretro profile (${String(We?.message??We)})`}}Z??=await Qi(
{install:E,studio:ge,options:_,resume:J,busy:s(()=>yn(ge),"busy"),confirmInstallIdle:i,onStep:s(We=>b(he=>({...he,step:We})),"onStep"),onWaiting:s(We=>b(he=>({...he,waiting:We})),"onWaiting"),installed:s(
()=>Pe(e,xn,{at:Date.now(),error:null}),"installed"),refused:s(()=>Pe(e,xn,null),"refused"),remember:s(We=>{Pe(e,xn,null),Pe(e,hr,{...We,from:p})},"remember")})}finally{k.current=!1,wn(!1)}c.invalidateQueries(
{queryKey:[W]}),Z.kind==="partial"||tp(e)&&["failed","blocked"].includes(Z.kind)?(Pe(e,xn,{at:Date.now(),error:Z.error??null}),b({phase:"partial",step:0,error:Z.error??null})):Z.kind==="updated"?b({phase:Z.
restart||!Z.pageRefreshed?"restart":"done",step:2,restartFor:Z.restart?"hermes":"app",from:p}):Z.kind==="current"?(b({phase:"idle",step:0}),x(!1),V(),F.notify({kind:"success",message:"hermretro is alr\
eady up to date."})):Z.kind==="busy"?b(ge=>({phase:J?"partial":"idle",step:0,error:J?ge.error??null:null,queued:J?!1:_,raced:Z.chats,racedAt:O.dataUpdatedAt??0})):Z.kind==="review"?b({phase:"review",step:0,
review:Z}):b({phase:"failed",step:0,error:Z.error})},"start"),ee=s(async()=>{if(k.current)return;k.current=!0,wn(!0),b({phase:"updating",step:1});let _;try{let J=null;try{let we=Ee();J=await Ol(C)??{...we.
discovery.selection,owner:we}}catch(we){_={kind:"failed",error:`Could not reach the hermretro profile (${String(we?.message??we)})`}}let Z=await $u(d);!_&&!Z&&u&&u!==Be&&(_={kind:"failed",error:`Could\
 not reach the ${u} profile, where hermretro is installed`}),_??=await Ji({install:Z,studio:J,busy:s(()=>yn(J),"busy"),confirmInstallIdle:i,loadedNow:s(()=>Pe(e,hr,{result:"updated",restart:!1,at:Date.
now(),from:p}),"loadedNow")})}finally{k.current=!1,wn(!1)}(_.kind!=="reloaded"||!_.pageRefreshed)&&Pe(e,hr,null),_.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):_.kind===
"failed"?b({phase:"partial",step:0,error:_.error,reloadOnly:!0}):b({phase:_.kind==="reloaded"&&_.pageRefreshed?"done":"restart",step:2,restartFor:_.kind==="restart"?"hermes":"app",from:p}),c.invalidateQueries(
{queryKey:[W]})},"reload"),re=U&&["idle","failed"].includes(g.phase)&&Array.isArray(O.data)&&(O.dataUpdatedAt??0)>v.current.after&&!$("reload");I(()=>{S||(v.current={tried:!1,after:-1})},[S]),I(()=>{re&&
!v.current.tried&&!k.current&&(v.current={...v.current,tried:!0},ee())},[re,Y]),I(()=>{g.queued&&g.phase==="idle"&&!ie&&!k.current&&ne(g.queued)},[g.queued,g.phase,ie]);let fe=g.phase,ae=s(()=>b(_=>_.
phase==="done"?{phase:"idle",step:0}:_),"finished");return{visible:fe!=="idle"||B,ready:B,card:B&&fe==="idle"&&!g.queued&&!y&&!T,checked:!!R,linked:!!d?.linked,phase:fe,step:g.step,blocked:g.queued&&ie&&
!o?iS(H,r):ie,queued:!!g.queued,queueable:!o,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:p,latest:z,notes:P,installedNotes:g.from?ep(K,g.from,p):K.filter(_=>_.version===p),
restartAdvice:np[g.restartFor]??np.hermes,open:y,setOpen:s(_=>{x(_),_||ae()},"setOpen"),start:s(()=>{ne()},"start"),finish:s(()=>{g.reloadOnly?ee():ne()},"finish"),agree:s(()=>{ne(g.review?.retry??{})},
"agree"),cancel:s(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:V,whatsNew:s(()=>{e.os?.openExternal?.(bn.releases)},"whatsNew"),openPlugins:s(()=>F.navigate(hs),"openPlugins")}}s(rp,"usePlugin\
Update");function op(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(op,"containTab");function jo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=D(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),op(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(jo,"Opt\
ionsDialog");var Zr="Restart Hermes to load the updated plugin.";function aS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(aS,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===Ee()&&nn(e,t,n)}s(nt,"bindingCurrent");function br(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(br,"repairable");async function Wg(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await St(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(Wg,"readAt");async function at(e,t,n,r){return aS(await Wg(
e,t,n,r))}s(at,"requestAt");async function Gs(e){return!!(await at(e,Yt,{sync:!1,restart_only:!0})).restart_needed}s(Gs,"restartNeeded");function lS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ut();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!No(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return at(l,On,{},5e3).then(c=>!nt(
l)||i!==ut()||i.selection?.route!==o||r!==dt.get()||!No({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(lS,"returningProbe");async function na(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},
o=lS(r,t),i;try{if(i=await at(r,On),i.studio_route||["welcome","conflict"].includes(i.state))return{...r,data:i}}catch(u){if(!ke(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state===
"owned"){let u=await o;if(u&&nt(u)&&ut().selection?.route===u.route&&["installation","session","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes==
"function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===(e.connectionId??"local")).sort((u,p)=>+(ct(p)===Be)-+(ct(u)===Be)),d=!1;for(let u of c){if(i&&ct(u)!==Be)continue;
let p={owner:e,revision:n,route:u},m;try{m=await at(p,On)}catch(h){if(ke(h).notLoaded)continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&
ct(u)===Be};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[...c.filter(p=>ct(p)===Be),null,...c.filter(p=>ct(p)!==Be)]){let p={owner:e,revision:n,route:u};try{let m=await at(
p,Yt,{sync:!1});if(m.plugin?.id==="hermretro"){let h=ct(u)??m.profile?.name??e.profile,g=c.find(b=>b.connectionId===(e.connectionId??"local")&&b.targetProfile===h&&b.profile===(u?.profile??e.profile));
return{...p,activationRoute:g,data:{state:"legacy",status:m}}}}catch(m){if(!ke(m).notLoaded)throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(na,"readFirstRun");async function $g(e,t=!1){
let n=await na(Ee());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Wg(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r}s($g,"studioModels");function ra(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(ra,"deviceSoftware");function cS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=N(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Et(n.bytes)]}),n&&a(Lt,{ctx:e,href:bn.terms,children:"ModRetro’s terms"}),!t&&a(Lt,{ctx:e,href:bn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(jo,{title:u,
onCancel:i,actions:m,children:h}):a(xt,{open:!0,onOpenChange:g=>{g||i()},children:f(yt,{children:[a(ht,{children:a(gt,{children:u})}),h,a(_t,{children:m.map(({label:g,run:b,disabled:y},x)=>a(j,{size:"\
sm",variant:x?"default":"outline",disabled:y,onClick:b,children:g},x))})]})})}s(cS,"SetupDialog");function eo(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=Oe(),c=D(null),
[d,u]=N(null),[p,m]=N(!1),h=oe(hn);I(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(v=>{c.current===v&&(c.current=null,u(null),m(!1))},"finish");I(()=>{let v=c.current;!i&&v&&!v.submitted&&g(v)},
[i]);let b=s(v=>{if(c.current!==v||!nt(v.target)||(n?n.current!==v.target:pt()?.route!==v.target.route))throw new Error("The studio connection changed.")},"check"),y=s((v,C)=>{c.current===v&&(g(v),v.submitted&&
l.invalidateQueries({queryKey:rn}),F.notify({kind:"error",message:et(C,"set up your Chromatic")}))},"failed"),x=s(v=>{b(v),g(v),l.invalidateQueries({queryKey:rn}),r?.(),v.ready?.(v.target)},"done"),A=s(
async(v,C)=>{if(c.current)return;let R=n?n.current:{owner:Ee(),revision:dt.get(),route:pt()?.route},E={target:R,ready:C};c.current=E,m(!0);try{if(!R||!n&&R.route===void 0)throw new Error("Check the st\
udio connection.");b(E);let K=v?await at(R,bs,{action:"prepare",game:v.id}):await at(R,Ud,{action:"prepare"});b(E);let{download:P,hardware_enabled:z}=K;if(typeof z!="boolean"||P!==null&&P?.terms!==bn.
terms)throw new Error("Could not verify the Chromatic setup.");let B=!o&&!z;if(!P&&!B)return x(E);m(!1),u({task:E,download:P,enable:B})}catch(K){y(E,K)}},"start"),k=d&&a(cS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:v,download:C,enable:R}=d;if(!v.submitted){v.submitted=!0,m(!0);try{if(b(v),C){let E=await at(v.target,Ud,{action:"install",reviewed:C,acceptVendorTerms:!0},24e4);if(b(v),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(R&&(await at(v.target,nl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");x(v)}catch(E){y(v,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:A,pending:p,dialog:k}}s(eo,"u\
seDeviceSetup");function sp({ctx:e,flow:t}){let n=oe(zt),r=n==="setup",o=D(null);I(()=>{n===null&&Ot("setup")},[n]),I(()=>()=>gn("setup"),[]);let i=ve({queryKey:[W,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Gn,{id:Bt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Fn({ctx:e,frameRef:o,frameKey:l,visible:r});
return r?i.isError?a(Nn,{game:ko,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Rn,{ctx:e,game:ko,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(pr,{onBring:s(()=>Ot("setu\
p"),"onBring"),where:"Playing beside the chat"})}s(sp,"SetupDemo");function oa({binding:e}){let t=e?.route?.connectionId??tn(),n=ue(()=>({profile:Be,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(km,{toolset:"image_gen",profile:n},
t)}s(oa,"ImageSettings");var qo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},dS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Hg(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Hg,"componentState");var Yg={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function ip(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>qo[u.id]).join(" + "),detail:Et(l)+(c?" / "+Et(c):"")+(d?" · "+Et(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Yg[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+qo[r.id]}}s(ip,"instal\
lActivity");function uS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(uS,"statusLabel");function Ul({flow:e,onBuild:t}){
let[n,r]=N(!1),[o,i]=N(!1),[l,c]=N(""),d=D(null),{data:u,progress:p,retry:m}=e,h=Object.keys(qo).find(C=>Hg(p,C)==="failed"),g=ip(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",x=uS(e,h,b,g);Bn(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let A=s(async C=>{i(!0),c("");try{await C(),e.reload()}catch(R){c(R.
message)}finally{i(!1)}},"act"),w=s((C,R,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{A(R)},"onClick"),children:C},C),"action"),S=p?.state==="cancelled",k=h&&p.run.components[h].error,
v=l||e.error||m&&(k||!S&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(C=>{C.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(G,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(G,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(qo).map(([C,R])=>{let E=Hg(p,C);return f(
"div",{children:[R,a("span",{"data-state":E,children:E==="running"&&Yg[p.run?.components?.[C]?.activity?.stage]||dS[E]})]},C)}),v&&a("p",{role:"alert",children:v}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?w(h&&!S?"Retry "+qo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&w("Pause",e.cancel,!!p.cancel_requested_at),br(u)&&
w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Ul,"InstallStatus");var Vg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Qg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var ql=[W,"install"],sa="installStartPending",Jg="start_admitted",pS=6e4,fS=new Set(["idle","running","done","failed","cancelled","interrupted"]),Mn="The install status could not be confirmed.",mS="Th\
e game tools are being installed.";function Ls(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&fS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Ls,"confirmedInstall");function Pn(e){return e.storage.get(sa,null)}s(Pn,"pendingStart");function Zg(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Zg,"validAdmission");function to(e,t){return Zg(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(to,"sameAdmission");function ap(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}s(ap,"installBusy");async function Xg(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);
let{data:i}=await Vt(rr,o,3e4);if(Ls(i))return i;n=i}catch(o){let{message:i,notLoaded:l}=ke(o);n={error:i,unsupported:l}}let r=e.getQueryData(ql);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Mn}}s(Xg,"fetchInstall");function jl(e,t){return e&&t?.ok===!0&&to(e.admission,t.expired_admission)}s(jl,"expired");function lp({ctx:e,
enabled:t,polling:n}){let r=Oe(),o=D(!1),[i,l]=N(null),c=Pn(e),d=ve({queryKey:ql,queryFn:s(()=>Xg(r,Pn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let S=w?.state?w.state.data:w;return Pn(e)||S?.ok===
!1||ap(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Ls(d.data),p=ap(d.data),m=c&&!jl(c,d.data),h=i===!0||!!m&&to(i,c.admission),g=d.isError?ke(d.error).message:d.data?.error,b=m&&(c.error||
Mn)||!u&&(g||d.data&&Mn)||null,y=!m&&!p&&u;return I(()=>{jl(c,d.data)&&to(c.admission,Pn(e)?.admission)&&e.storage.set(sa,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||
Pn(e)||Pt())return null;o.current=!0,l(!0);let w=null;try{let{data:S}=await Vt(rr,{action:"prepare_start"},3e4);if(S?.ok!==!0||!Zg(S.admission))return{ok:!1,error:S?.error||Mn};if(Pn(e)||Pt())return null;
if(e.storage.set(sa,{admission:S.admission}),!to(S.admission,Pn(e)?.admission))return{ok:!1,error:Mn};w=S.admission}catch(S){return{ok:!1,error:ke(S).message||Mn}}finally{o.current=!1,l(w)}try{let S;try{
S=(await Vt(rr,{action:Jg,admission:w},pS)).data}catch(C){S={error:ke(C).message}}let k=to(w,S?.admission)&&Ls(S,!0),v=S?.ok===!1&&(to(w,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAV\
AILABLE"||S.error===`Unknown action '${Jg}'.`);if(!to(w,Pn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:ql}),!to(w,Pn(e)?.admission))return null;r.setQueryData(ql,S)}if(k||v)e.storage.
set(sa,null);else{let C=S?.error||Mn;e.storage.set(sa,{admission:w,error:C}),S={...S,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),S}finally{l(S=>S===w?null:S)}},"start"),starting:h,unavailable:b,
confirmIdle:s(async()=>{let w=Pn(e),S=await Xg(r,w),k=Pn(e);return o.current||ap(S)?mS:w&&!jl(w,S)||k&&!jl(k,S)?k?.error||w?.error||Mn:Ls(S)?null:S.error},"confirmIdle"),updateBlock:b||(u?null:Mn)}}s(
lp,"useInstall");async function hS(e){let{status:t}=e.data,n=ct(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Be)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Zr);let o={profile:n,route:r},i=await Ji({install:null,studio:o,busy:s(()=>yn(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await at({...e,route:r},rr,{action:"status"});return Ls(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:Mn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Uo(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Zr)}s(hS,"activate");function eb({binding:e,reload:t}){let[n,r]=N(!1),[o,i]=N(""),l=s(async()=>{r(!0);try{await hS(e),nt(e)&&t()}catch(c){nt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a("p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(hs),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(eb,"LegacyGateway");function ia(e,{paused:t,beforeLoad:n}={}){let[r,o]=N(null),[i,l]=N(!1),[c,d]=N(""),u=Oe(),p=D(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??tn(),b=s(()=>u.invalidateQueries(
{queryKey:[W,"models",g]}),"invalidate"),y=s(()=>F.navigate(Ur("accounts",void 0,g)),"manage"),x=s(async A=>{let w={again:!1};p.current=w;let S=s(()=>p.current===w,"current");l(!0),d("");try{if(n&&!await n(
S)){w.again=!1;return}if(!h&&!A)return;let k=await $g(m,A);if(!S()||!nt(e))return;w.again||o(k),A&&b()}catch(k){S()&&!w.again&&(o(null),d(k.message))}finally{S()&&(p.current=null,w.again&&nt(e)?x(!1):
l(!1))}},"load");return Mi(!t&&h,()=>{p.current?p.current.again=!0:x(!1)}),ce(()=>(o(null),e&&x(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:b,refresh:s(()=>x(!0),"re\
fresh")}}s(ia,"useProviderCatalog");function tb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=N(d?.provider?d:null),m=bl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],b=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":b,x=g?.capabilities?.[y],A=!y||ar(x)?[]:lr(x),w=u?.effort??"",S=y&&(!w||A.some(([C])=>C===w)),k=s(
()=>{if(!S)return;let C={provider:g.slug,model:y,...w?{effort:w}:{}};p(C),n(C)},"submit"),v=s(C=>{let R=e.find(E=>E.slug===C);p({provider:C,model:R.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(je,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:C=>v(C.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(C=>a("option",{value:C.slug,children:C.name||C.slug},C.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:C=>p(
{provider:g.slug,model:C.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(C=>a("option",{value:C,children:vs(C)},C))]})]}),!!y&&(!!A.length||!S)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...A].map(([C,R])=>a("button",{"ari\
a-pressed":C===w,onClick:()=>p({provider:g.slug,model:y,effort:C}),children:R},C))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!S,onClick:k,children:"Use for new games"})]})]})}s(tb,"ProviderDefaults");function Wl({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=N(!1),[c,d]=N(!1),[u,p]=N(""),m=!n,h=s(async v=>n&&await Gs(t)?(v()&&d(!0),!1):v(),"beforeLoad"),{catalog:g,busy:b,error:y,manage:x,
invalidate:A,refresh:w}=ia(t,{paused:c,beforeLoad:h}),S=D(0);I(()=>()=>{S.current++},[t.data.session]);let k=s(async v=>{if(!nt(t))return;let C=++S.current,R=s(()=>C===S.current,"current");l(!0),p("");
try{if(r?.(v),v&&(yl(e,v),m&&A()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!R()||!nt(t))return;o()}catch(E){R()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{R()&&l(!1)}},"save");return c?a("p",{role:"alert",children:Zr}):f("section",{className:"cs-fr-providers",onKeyDown:v=>{v.key!=="Escape"&&v.key!=="Tab"&&v.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),b&&a("p",{role:"status",children:"Checking models…"}),a(tb,{saved:xl(e),saving:i,options:Io(g),catalog:g,busy:b,
save:k,settings:m,refresh:()=>{p(""),w()},manage:x})]})}s(Wl,"ProviderPicker");var aa=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var gS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],nb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function bS({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...gS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Et(e.bytes,
{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(bS,"Welcome");function cp({flow:e,
ctx:t}){let[n,r]=N(!1),[o,i]=N(""),l=s(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=ip(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:aa}),a(it,{quiet:!0,children:nb.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:aa}),a(Yr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Qg}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Vg,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(bS,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(eb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Wl,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:nb[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),br(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(b=>qo[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(cp,
"FirstRunScreen");var $l="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Hl({status:e,removeTools:t}){let n=Oe(),[r,o]=N("idle"),i=Xi(),l=s(async()=>{if(Pt()){
F.notify({kind:"error",message:cn}),o("idle");return}o("working");try{let c=t?await t():(await Vt(Si,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=ke(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),cl(),n.resetQueries({queryKey:Ro})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(Hl,"useRemoveTools");function rb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=Hl(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:$l}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(rb,"RemoveTools");function ob(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return at(e,On,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(ob,"sender");function Wo({checks:e=!0}={}){let[t,n]=N(
null),[r,o]=N(""),[i,l]=N(!1),c=oe(F.state.connectionId),d=oe(F.state.profile),u=D(null),p=D(0),m=Me(async()=>{let w=++p.current;try{let S=await na(Ee()),k,v;e&&S.data.completed&&S.data.studio_route&&
(k=await at(S,Yt,{sync:!1}),v=await at(S,vi)),w===p.current&&(u.current=S,n({first:S.data,data:k,report:v}),o(""))}catch(S){w===p.current&&o(S.message)}},[e]);I(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=Me((...w)=>ob(u.current)(...w),[]),g=s(async w=>{l(!0);try{await w(),await m()}catch(S){o(S.message)}finally{l(!1)}},"act"),b=Me(()=>Gs(u.current),[]),y=Me(()=>at(u.current,
Si,{},12e4),[]),x=Me((w,S,k)=>at(u.current,w,S,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:x,act:g,removeTools:y,hold:s(()=>{let w=u.current;return{request:ob(
w),removeTools:s(()=>at(w,Si,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}s(Wo,"useStudioSetup");var sb=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Yl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${sb}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Q};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${ze};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function dp({ctx:e}){let[t,n]=N(!1),[r,o]=N(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:b}=Wo({ctx:e});I(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
x=eo(e,{softwareOnly:!0,binding:d,refresh:m}),A=i?.data?.deps?.device_cli,w=ra(A),S={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(v=>v.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Yl+aa}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(v=>`${v.label??v.id} ${v.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),br(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Wl,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(oa,{binding:y}),
a(rb,{status:S,removeTools:b}),f("details",{children:[a("summary",{children:"Chromatic"}),A?.state==="unsupported"?a(ji,{tone:"warn",children:A.detail}):a(j,{disabled:c||!w.missing||x.pending,onClick:s(
()=>{x.start()},"onClick"),children:w.missing?"Install device software":`Device software · ${w.value}`}),a(Lt,{ctx:e,href:bn.quickstart,children:"Firmware & activation"}),x.dialog]})]})]})}s(dp,"Setu\
pSettings");var xS=new Set(["failed","cancelled","interrupted"]),ib="Restart Hermes to finish.",Fs=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),yS={state:"checking"},xr=null;function $o(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s($o,"canDraft");function Vl(e,t){let n=!!($o(
e)&&e.studio_route&&e.build_ready&&!Fs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(Vl,"buildAccess");function Ql(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Ql,"sameOperation");function wS(e,t,n){if(Fs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(wS,"nextDelay");function up(e){let t=oe(F.state.gateway),n=oe(dt),r=oe(hn),o=oe(ll),i=D(null),[l,c]=N(null),d=D(null),[u,p]=N(null),[m,h]=N(0),g=Me(()=>h(B=>B+1),[]),b=Me(async(B,M={},T)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:L,operation:O,snapshot:q}=U.data;if(B==="maintain"&&(!U.data.studio_route||!U.data.completed||(await yn(U)).length))
throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return at(U,On,{session:L,operation:O,snapshot:q,...M,action:B},T)},[r]),y=Me(async()=>{if(i.current?.owner!==r)throw new Error(
"Reconnect to the current studio.");return Gs(i.current)},[r]),x=D(null),A=D(null),w=D(null),S=D({}),k=D(null),v=D(null);I(()=>{let B=s(()=>{k.current=v.current},"online"),M=s(()=>{k.current=null},"of\
fline");return window.addEventListener("online",B),window.addEventListener("offline",M),()=>{window.removeEventListener("online",B),window.removeEventListener("offline",M)}},[]),I(()=>{let B=!0,M,T,U=!1,
L=!1,O="",q=s(ee=>{if(B){if(ee.state==="ready"){let re=JSON.stringify([r,n,ee.arrived??!1,ee.data]);if(re===O)return;O=re}else O="";p({owner:r,revision:n,tools:o,...ee})}},"publish"),H=s(ee=>{B&&(clearTimeout(
M),L=ee===3e4||ee===Ko,M=setTimeout(ne,ee))},"later"),$=s(()=>{if(B){if(document.visibilityState==="hidden"){L&&(clearTimeout(M),U=!0);return}U&&(U=!1,H(0))}},"onVisibility");typeof document<"u"&&document.
addEventListener("visibilitychange",$);function ie(ee){xr={owner:r,revision:n,route:i.current.route,data:ee,workspace:d.current};let re=!!(ee.session&&x.current===ee.session);q({data:ee,state:"ready",
returning:re?null:bh(i.current),arrived:re}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:H(No(i.current)?Ko:3e4)}s(ie,"ready");async function Y(ee,re){let ae=await b(re?"verify_build":
"verify");if(B){if(ae?.studio_route&&nt(ee)&&Ql(ee.data,ae)&&ee.data.snapshot===ae.snapshot&&!Fs(ae)){if(!re&&ae.completed&&ae.state==="ready"){i.current={...ee,data:ae},ie(ae);return}if(re?.state==="\
running"&&ae.build_ready&&ae.state==="installing"){i.current={...ee,data:ae},q({data:ae,state:ae.state,progress:re,...Vl(ae)}),H(500);return}}H(0)}}s(Y,"verify");let V=!u&&!v.current?xr:null;async function ne(){
L=!1;let ee=V;V=null;let re=!1,fe=!1;try{let ae=T?{...T,data:await at(T,On)}:await na(r,ee);if(!B)return;i.current=ae,d.current=Rg(ae),Bg({storage:e.storage,workspace:d.current});let _=ae.data;if(v.current=
{installation:_.installation,session:_.session,operation:_.operation},Ql(k.current,_)||(k.current=null),T){let pe=T.data;if(ae.data.installation===pe.installation&&ae.data.state===pe.state&&ae.data.snapshot===
pe.snapshot&&ae.data.studio_route===pe.studio_route&&ae.data.session===pe.session&&ae.data.operation===pe.operation){q({state:"error",data:_,...Vl(_),error:T.problem||"Studio verification could not be\
 confirmed."}),H(4e3);return}T=null}let J=_.state;if((J!=="ready"||!_.studio_route)&&(xr=null),J==="ready"&&_.studio_route){ie(_);return}if(["welcome","conflict","legacy","repair_profile"].includes(J)){
q({data:_,state:J,shown:ae}),H(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(x.current=_.session),J==="recover"||J==="installing"&&_.profile_state==="missing"){q({data:_,state:"\
profile"}),await b("profile"),H(0);return}if(J==="verify"||J==="connect"){if(ae.stale){q({data:_,state:"error",error:ib}),H(1800);return}q({data:_,state:"connect"}),_.studio_route?(re=!0,await Y(ae)):
H(1800);return}if(!["installing","repair"].includes(J))throw new Error("Reconnect to the updated HermRetro plugin.");J==="installing"&&_.profile_state==="owned"&&!_.completed&&!_.build_ready&&(_.provider_decision===
"pending"||$o(_))&&p(pe=>pe?.owner===r&&pe.revision===n&&pe.state===J&&Ql(pe.data,_)&&pe.data.snapshot===_.snapshot&&pe.data.studio_route===_.studio_route&&pe.data.provider_decision===_.provider_decision&&
pe.data.image_decision===_.image_decision&&!pe.buildReady?pe:{owner:r,revision:n,state:J,data:_});let Z=(await at(ae,rr,{action:"status",progress_only:!0})).install;if(!B)return;if(!Z||typeof Z.state!=
"string")throw new Error("The installer could not be reached.");let we=Z.state==="running"||Z.elsewhere||Z.worker_left,ge=Z.state==="interrupted"&&Z.resumable,We=Z.state==="failed"&&Z.code==="NETWORK"&&
Z.retry_network&&Ql(k.current,_)&&window.navigator.onLine!==!1,he=_.admitted&&Z.run_id===_.operation&&(ge||We),Ae=J==="repair"&&!["cancelled","interrupted"].includes(Z.state);if(!we&&(Ae||he)&&!Z.cancel_requested_at&&
!_.repair_paused&&A.current!==_.operation){k.current=null,A.current=_.operation;let pe=await b("retry_install",{automatic:!0});A.current=pe.operation??_.operation,H(0);return}if(!we&&J==="installing"&&
(!_.admitted||Z.run_id!==_.operation)&&(Z=(await b("install")).install,!B))return;let de=!we&&(xS.has(Z.state)||J==="repair");if(ae.stale&&Z.state==="done"&&!we&&!de&&!Fs(_)){q({data:_,state:"error",error:ib}),
H(1500);return}if(q({data:_,state:"installing",progress:Z,retry:de,...Vl(_)}),$o(_)&&_.image_decision==="pending"){fe=!0,await b("skip_image"),H(0);return}if($o(_)&&_.studio_route&&_.build_ready===!1&&
!Fs(_)&&Z.state!=="done"&&Z.run_id===_.operation&&!Z.worker_left&&w.current!==_.operation&&["gbdk","cli"].every(pe=>Z.run?.components?.[pe]?.state==="done")){await Y(ae,Z),B&&(w.current=_.operation);return}
if(de){H(4e3);return}Z.state==="done"&&_.studio_route&&!Fs(_)&&!we?(re=!0,await Y(ae)):H(wS(_,Z,S.current))}catch(ae){if(ae.code==="SETUP_CHANGED"||ae.code==="INSTALL_IN_PROGRESS")H(1500);else if(B){xr=
null,O="";let _=i.current,J=_?.owner===r&&_.revision===n?_.data:null,Z=Vl(J,ae.code),we=!re&&!fe&&J?.state==="installing"&&J.profile_state==="owned"&&J.provider_decision==="pending";q({state:we?"insta\
lling":"error",error:ae.message,data:J,...Z}),re&&(!ae.answered||Z.buildReady)&&(T={..._,problem:ae.message}),(!re||T)&&H(4e3)}}}return s(ne,"tick"),t==="open"?ne():(i.current=null,p(null)),()=>{B=!1,
clearTimeout(M),typeof document<"u"&&document.removeEventListener("visibilitychange",$)}},[t,r,n,o,m,b]);let C=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),R=!u&&xr?.owner===r&&xr.revision===
n,E=C?u:R?{data:xr.data,state:"ready"}:yS,K=!C&&u?.state==="ready",P=C?i.current:null,z=R?No({data:xr.data}):K&&!!u.returning;return{...E,workspace:R?xr.workspace:d.current,awaiting:z,reconciling:K,state:t===
"open"||E.state==="ready"?E.state:"offline",request:b,reload:g,restartNeeded:y,binding:P,selectModel:s(B=>c({owner:r,session:E.data.session,pick:B}),"selectModel"),setupModel:l?.owner===r&&l.session===
E.data?.session?l.pick:null,read:P?(B,M,T)=>at(P,B,M,T):null,adopt:s(()=>at(E.shown,On,{action:"adopt",session:E.data.session,snapshot:E.data.snapshot,adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{
let B=i.current;if(!B||E.progress?.run_id!==B.data.operation)throw new Error("This install changed.");await at(B,rr,{action:"cancel",run_id:B.data.operation}),g()},"cancel")}}s(up,"useFirstRun");async function vS(e){if(Pt())throw new Error(cn);let{data:t}=await Vt(ol,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(vS,"createStudioProf\
ile");var pp=null;function fp(e){return pp??=vS(e).finally(()=>{pp=null}),pp}s(fp,"createStudioProfileOnce");function kS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(kS,"nodeState");var ab={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function AS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(AS,"toolchainState");function mp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?kS(r.node).ok?AS(r,n):"blocked":"waiting"};return Object.keys(
ab).map(i=>({id:i,title:ab[i],state:o[i],complete:o[i]==="done"}))}s(mp,"computeSteps");var lb={profile:"Studio profile",toolchain:"Game toolchain"};function hp({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("span",{children:`${lb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Cm),"onClick"),children:"Repair"})]})}s(hp,"RepairBanner");function gp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=D(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=D(null),m=D(!1),h=D({fetching:!1,at:0,answerAt:0});I(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),I(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,b=h.current,y=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?b.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let A=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!A&&(!g||!x)&&e.refetch?.()},[u,i,e.isFetching]),I(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===b.fast&&y.pollDoctor===b.pollDoctor?y:
b)},[o?.state,l])}s(gp,"useInstallVerification");var la=new WeakMap;async function cb(e){if(!e)return null;let{owner:t}=e;try{if(!await SS()&&!la.has(t))return e;let r=Symbol();la.set(t,r);let o=await e.afterInstall();return o?.latest()&&la.get(t)===
r&&la.delete(t),o}catch(n){throw la.set(t,Symbol()),n}}s(cb,"prepareBuildChat");async function SS(){let e=await ye(zd,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(Zr):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(SS,"waitForPlugins");async function qn(e){let t=await ye(zd,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(qn,"buildRpc");var no=s(e=>e.key??e.path,"attachmentKey");function bp(e,t){let n=new Set(e.map(no));return[...e,...t.filter(r=>!n.has(no(r)))]}s(bp,"mergeAttachments");var db=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ca="chromatic_present_game",Ho="chromatic_rom_build",ub=new Set([Ho,"chromatic_web_preview"]),Jl="chromatic_build_report",ro="delegate_task";var Xl=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],yp="async_delegation_complete",ES=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var lt=s(e=>typeof e=="string"?e:"","text"),Tn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),yr=s((e,t=220)=>{let n=lt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function da(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(da,"helperStatus");var fb=s(e=>e.status!=="working","settled");function CS(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(CS,"withTail");
function KS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(KS,"activityOf");function mb(e={},t,n=Date.now()){let r=t.payload??{},o=lt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&fb(i))return e;let c=t.type==="subagent.complete",d=c?da(lt(r.status),!0):
"working",u=t.type==="subagent.tool"&&lt(r.tool_name)?{name:r.tool_name,text:yr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&yr(r.text)?{text:yr(r.
text)}:null,m=Tn(r.duration_seconds),h={id:o,parentId:lt(r.parent_id)||i?.parentId||null,depth:Tn(r.depth)??i?.depth??1,goal:lt(r.goal)||i?.goal||"",model:lt(r.model)||i?.model||null,delegationId:lt(r.
delegation_id)||i?.delegationId||null,childSession:lt(r.child_session_id)||i?.childSession||null,taskIndex:Tn(r.task_index)??i?.taskIndex??0,taskCount:Tn(r.task_count)??i?.taskCount??1,status:d,activity:KS(
i?.activity??null,t.type,u,p),tail:u?CS(i?.tail??[],u):i?.tail??[],summary:c&&yr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}s(mb,"reduceHelpers");function hb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=lt(o?.subagent_id),l=r[i];
if(!i||l&&fb(l))continue;let c=da(lt(o.status)),d=Tn(o.started_at),u=lt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:lt(o.parent_id)||l?.parentId||null,depth:Tn(o.depth)??l?.depth??1,goal:lt(o.goal)||l?.goal||"",model:lt(o.model)||l?.model||null,delegationId:lt(o.delegation_id)||l?.delegationId||null,childSession:lt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(hb,"rosterHelpers");function pb(e,t){return{
index:Tn(e.task_index)??t,status:da(lt(e.status)||(e.error?"failed":"completed"),!0),summary:yr(e.summary||e.error,400)||null,duration:Tn(e.duration_seconds),subagentId:lt(e.subagent_id)||null,model:lt(
e.model)||null}}s(pb,"outcomeOf");var xp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function gb(e){if(!e||typeof e!="object")return null;let t=xp(e.results),n=lt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>yr(d,400)):[],o=xp(e.refused).map(pb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>lt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:xp(e.units).
map(d=>({delegationId:lt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Tn(u)!=null):[]})),results:t.map(pb)}}s(gb,"delegationOf");var NS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},RS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,BS=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function PS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(PS,"metadataOf");function MS(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(BS)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:da(l[2],!0),summary:yr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:da(t,!0),summary:yr(
r,400)||null,duration:o?Number(o):null}]:[]}s(MS,"noticeTasks");function Zl(e){return e?.display_kind?e.display_kind===yp:ES.test(lt(e?.text??e?.content))}s(Zl,"isHelperNotice");function ec(e,t=lt(e?.
text)||lt(e?.content)){let n=PS(e),r=lt(e?.display_text)||lt(n.display_text),o=RS.exec(r.trim()),i=MS(t),l=Tn(n.task_count)??(i.length||1),d=(Tn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?NS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:lt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:yr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(ec,"helperNotice");function tc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(tc,"noticesOf");function nc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(nc,"noticedTask");var TS=new Set(["added","changed","removed"]),_S=new Set(["passed","failed","not run","blocked","needs review"]),IS=100,DS=9,OS=160,dn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),zs=s((e,t,n)=>Array.isArray(e)?e.map(r=>dn(r,n)).filter(Boolean).slice(0,t):[],"lines");function wp(e,t,n=null){let r=dn(e,OS);return r?{reason:r,notVerified:zs(t,8,300),notCurrent:dn(n,300)}:null}
s(wp,"normalizeUnfinished");function vp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(vp,"mergeUnfinished");function kp(e){if(!e||typeof e!="object")return null;let t=dn(e.title,60),n=dn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:dn(o?.id,DS),text:dn(o?.text,100),result:_S.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,IS);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:TS.has(o?.kind)?o.kind:"changed",text:dn(o?.text,140),asset:dn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:dn(o?.
check,80),question:dn(o?.question,140),works:dn(o?.works,32),issues:zs(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:zs(e.tested,6,100),untested:zs(e.untested,6,100),
checks:r,difficulty:dn(e.difficulty,240),notes:zs(e.notes,3,200),suggestions:zs(e.suggestions,4,60),unfinished:wp(e.unfinished,e.notVerified)}}s(kp,"normalizeReport");var ua=s(e=>`${e.id} · ${e.text}`,
"checkLine");function bb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ua)],failed:t.filter(r=>r.result==="failed").map(
ua),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ua(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(bb,"reportLines");var Us=s((e,t)=>String(e??"")===Jl?kp(t):null,"rep\
ortOf");function Wn(e){if(e&&typeof e=="object")return e._multimodal?Wn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Wn,"toolResultObject");function yb(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(yb,"toolBuildRef");function wb(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(wb,"jsonValue");function xb(e){let t=wb(e);return t&&typeof t=="object"?t:null}s(xb,"callArgs");function _n(e,t,n){let r=xb(n);if(t==="to\
ol_call"){let o=wb(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:xb(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(_n,"unwrapCalls");function rc(e){let t=Wn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(rc,"toolFailed");function GS(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(GS,
"engineError");var LS=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],FS=16;function Yo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of LS){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,FS).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
s(Yo,"stepArgs");function oc(e,t,n=!0){let r=Wn(t),o=n&&e===Ho?yb(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=s(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Jl&&i.ok===!0?kp(i.report):null,
p=String(e??"")===ca&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===ro?gb(i):null;return{error:(c(i.error)??GS(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,unfinished:p?wp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(oc,"stepInfo");function wr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}s(wr,"withInfo");var sc=me(null),Ap=s(()=>sc.get(),"buildShowing"),oo=me({});function qs(e,t){let n=oo.get();oo.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(qs,"injectBuildDraft");var Le=me({}),ic=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),so=me(new Set),un=new Map,pa=s(e=>un.has(e),"isBuildSession"),js=new Map,vb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Xl],Ws=me(null),Sp=s((e,{key:t,id:n,origin:r})=>Ws.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),ac=s(()=>Ws.set(null),
"closeHelperPanel"),kb=s(()=>typeof Zn=="function"?Zn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Ep(){let e=pt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??tn(),ct(e)??"default"]),n=js.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{js.get(t)===r&&js.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ke(o).message)});js.set(t,r),await r}s(Ep,"retainChatRoute");function lc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(lc,"detachedChat");function Ab(){for(let n of js.values())n.then(r=>r?.()).catch(
()=>{});js.clear(),un.clear();let e=Le.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=lc(o);Le.set(n)}}s(Ab,"releaseBuildChats");async function ft(e,t={},n){
let r=pt();if(!r)throw new Ln;return St(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function Sb(e=[]){let t=new Set(e);for(let[n,r]of un)t.has(r)&&un.delete(n);for(let n of t)Le.get()[n]&&
Fe(n,r=>({...lc(r),busy:!1,missing:!0,deleted:!0}))}s(Sb,"forgetDeletedChats");function Fe(e,t){let n=Le.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Le.set({...n,[e]:o})}s(Fe,"\
patchChat");function Eb(e,t){return su(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&gl.has(e?.provider)?{fast:e.fast}:
{}}}s(Eb,"newChatChoice");var Cb=new Map;async function cc(e,t){let n=Le.get()[e];return n?.runtime?(Fe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:vr(e)):{ok:!1}}s(cc,"pic\
kBuildModel");async function vr(e,{confirmed:t=!1}={}){let n=Le.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Fe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Fe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Fe(e,c=>wr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Fe(e,l=>wr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Fe(e,l=>wr(l,{fast:o}))),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=Le.get()[e];return i?.
heldPick&&!i.busy&&vr(e),{ok:!0}}catch(o){let{message:i}=ke(o);return Cb.set(e,Date.now()),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(vr,"applyBuildPick");async function Kb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Le.get()[e];if((Cb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await vr(e)}return{ok:!0}}s(Kb,"settleBuildPick");function Nb(e){Fe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Nb,"cancelBuildPick");var zS=200;function US(e){let t=tc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===ro&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!nc(t,
o,i)))}))}s(US,"helpersMayRun");async function Rb(e){let t=Le.get()[e];if(!(!t?.runtime||!US(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Fe(e,
r=>({...r,helpers:hb(r.helpers,n.subagents)}))}catch{}}s(Rb,"refreshHelpers");async function dc(e,t){let n=Le.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ke(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(dc,"stopHelpers");async function Bb(e,t,n=null){let r=Le.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:zS,...n?{cursor:n}:{}}):
null}s(Bb,"readHelperTranscript");var jS=new Set(["signature","projection","data","type"]);function Cp(e,t){if(Array.isArray(e))e.forEach(n=>Cp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))jS.has(n)||Cp(r,t)}}s(Cp,"nestedReasoning");function qS(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Cp(o,r);return n.join(`

`)}s(qS,"detailsText");function Pb(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Pb,"displayRows");function Mb(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??qS(n?.reasoning_details)}s(Mb,"storedThough\
t");function Kp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Kp,"settledThoughts");function Tb({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Tb,"thoughtBeforeWords");function WS(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(WS,"messageText");function $S(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s($S,"matchingStep");function kr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Pb(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,b=s(()=>{if(d){let x=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((x,A,w,S,k)=>{let v={id:`history-${p++}`,gatewayId:x.
id,name:x.name,args:Yo(x.args),report:Us(x.name,x.args),state:x.name===Ho?"unknown":"done",startedAt:A},C=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${S}:${w}`,member:k}),C?.kind==="to\
ols"?C.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let A=WS(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,S=w===null?null:w*1e3;if(x.role==="user"){if(!A.trim())continue;if(Zl({...x,text:A})){let v=ec(x,A);b(),i.push({kind:"user",text:v.title,at:S,notice:v});continue}let k=x.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:S,followup:k})}else if(x.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:S,took:S&&h?(S-h)/1e3:null});let k=Mb(x,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:S}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:S});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let C=v?.id??null,R=v?.function?.name??v?.name,E=g?.get(
C)??0,K=_n(C,R,v?.function?.arguments??v?.args).map((P,z)=>y(P,S,C,E,z));g?.set(C,E+1),C&&c.set(C,{name:R,steps:K,finished:new Set})}}else if(x.role==="tool"){d=!0;let k=x.tool_call_id??null,v=x.name??
x.tool_name,C=c.get(k),R=_n(k,v,x.args),E=A||x.content,K=Wn(E),P=rc({result:K}),z=R.length===1&&(!C||C.steps.length===1),B=C?.name==="tool_call"&&R.length===1&&["tool_call","tool"].includes(R[0].name),
M;B&&(z||P)?M=C.steps.filter(T=>!C.finished.has(T)):M=R.map((T,U)=>{let L=$S(C,T,U,R.length)??y(T,S,k,(g?.get(k)??0)-1);return L.args=L.args??Yo(T.args),r&&(L.sent=L.sent??T.args),L});for(let T of M)T.
finishedAt=S,S&&T.startedAt&&(T.duration=Math.max(0,(S-T.startedAt)/1e3)),z&&typeof k=="string"&&w!==null&&(T.resultCall={id:k,timestamp:w}),E&&(r&&(T.returned=E),T.info=oc(T.name,E,z)??T.info,P?T.state=
"failed":T.state==="unknown"&&(T.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(T.state="done")),C?.steps.includes(T)&&C.finished.add(T);C&&(B||C.finished.size===C.steps.length)&&c.
delete(k)}S&&(u=S),o&&(h=S)}if(t)for(let[x,{steps:A,finished:w}]of c)for(let S of A.filter(k=>!w.has(k)))Object.assign(S,{state:"running",callId:x,turn:null});else b();return i}s(kr,"historyItems");async function uc(e,t){let n=await ye(Vm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(uc,"requestBuildSnapshots");function pc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(pc,"snapshotFor");var HS=400;async function _b(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(_b,"thoughtsShown");async function YS(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Ho&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await uc(t,e).catch(()=>!1);return new Set(
r.filter(i=>pc(i,o)))}s(YS,"confirmedBuilds");function Ib(e,t,n,r){return[r.some(o=>o.held)?_b(n).then(o=>({shown:o,confirmed:new Set})):null,YS(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Ib,"historyAnswers");function Db(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Le.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,HS);Promise.all(t).then(r)})}s(Db,"answersSo\
on");function Ob(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Kp(r,t)}s(
Ob,"answered");async function Gb(e,t){if(!Le.get()[e]?.items.some(r=>r.held))return;let n=await _b(t);n!==null&&Fe(e,r=>({...r,items:Kp(r.items,n)}))}s(Gb,"settleThoughts");var $s=s(e=>e.items[e.items.length-1],"lastItem");function fc(e){let t=$s(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(fc,"closeThought");function bt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:fc(e)}s(bt,"sealText");function VS(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...fc(
e),reply:{text:t,at:n}}}s(VS,"holdWords");function QS(e,t,n){let r=$s(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=bt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(QS,"appendThought");function Np(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(Np,"updateTool");function Vo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Vo,"touched");function JS(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===ro&&r.state==="running"))return!0}return!1}s(JS,"waitsOnHelpers");function fa(e,t){
return e.activity===t?e:{...e,activity:t}}s(fa,"withActivity");function Hs(e,t,n=Date.now()){let r=bt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Hs,"endTurn");function mc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(mc,"lostTurns");function Lb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Zl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(Lb,"queuedTurns");var Rp=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Fb(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&$s(e)?.kind==="end"&&!e.reply))return e;if(Xl.includes(t.type)){let i=mb(e.helpers,t,o);return i===e.helpers?e:JS(e)?Vo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||$s(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===yp){let d=ec(n);e={...bt(e),items:[...bt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...bt(e),items:[...bt(e).items,d],queued:c}}return{...bt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return bt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Vo(fa({...VS(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Vo(fa(i?QS(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Vo({...e,items:Tb(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Vo(fa(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?fa(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?bt(e):{...bt(e),items:[...bt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Vo(fa(bt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&Np(e,n.tool_id,u=>u)!==
e)return e;let i=bt(e),l=_n(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Yo(u.args),report:Us(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=$s(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Vo(Np(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=_n(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??Yo(n.args),report:u.report??Us(u.name,i[0]?.args),state:rc(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:oc(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=Np(e,n.tool_id,l);return{...c!==e?c:{...bt(e),items:[...bt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:Yo(u.args),report:Us(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&$s(e)?.kind==="end"&&!e.reply)return e;let i=bt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Hs(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...bt(e),waiting:!0,lastEventAt:o,items:[...bt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=wr(e,n);if(!Array.
isArray(n.pending))return i;let l=mc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...bt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...bt(e),items:[...bt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Hs(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(Fb,"reduceChat");var Ar=null;function zb(){Ar??=new Map}s(zb,"startPromptChecks");function Ub(){for(let e of Ar.values())clearTimeout(e);Ar=null}s(Ub,"stopPromptChecks");function XS(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(XS,"toolRunning");function ZS(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?bt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(ZS,"mergeOpenRequests");async function eE(e,t){
if(Ar!==t)return;t.delete(e);let n=Le.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(Ar!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Fe(e,i=>{let l=ZS(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Hs(l,"complete"):l}),Ar===t&&!Le.get()[e]?.busy&&Le.get()[e]?.heldPick&&vr(e)}catch{if(Ar!==t)return;Fe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Ar===t&&Le.get()[e]?.busy&&Ys(e,XS(Le.get()[e])?
2500:4e3)}}s(eE,"checkOpenRequests");function Ys(e,t=1200){let n=Ar;n&&!n.has(e)&&n.set(e,setTimeout(()=>{eE(e,n)},t))}s(Ys,"schedulePromptCheck");var ma={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function hc(e,t){let n=Le.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>Le.get()[e]?.openId===r,"active");Fe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Ep(),!o())return;let i=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&un.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Le.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=kr(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Fe(e,g=>({...wr(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:Lb(d,u),lost:mc(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&Ys(e),Rb(e);let h=Ib(e,t,l,p);for(let g of h)g.then(b=>{o()&&Fe(e,y=>({...y,items:Ob(y.items,b)}))});if(m){if(await Db(e,h),!o())return;Fe(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=ke(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Fe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(hc,"openBuildChat");async function ha(e){if(!Le.get()[e]?.opening){for(let[n,r]of un)r===e&&un.delete(n);Fe(e,lc),await hc(e)}}s(ha,"reopenBuildChat");async function Bp(e,t,n){await Ep();let r=await cb(
n);if(Pt())throw new Error(cn);let o=Eb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==
o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return un.set(c,l),Fe(l,u=>({...wr(u,d),runtime:c,title:e,items:[]})),
l}s(Bp,"createBuildChat");async function Qo(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Pt())return F.notify({kind:"warning",message:cn}),!1;if(!Le.get()[e]?.
runtime&&(await hc(e),Pt()))return F.notify({kind:"warning",message:cn}),!1;let d=Le.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await Kb(e):{ok:!0},p=Le.get()[e];if(i&&(p?.assetChange!==i||!ic(p)))return!1;
let m=Date.now(),h=!!p?.runtime,g=!!p?.lost?.length,b=!!p?.busy||g,y=kb(),x={kind:"user",text:n,at:m,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};Fe(e,w=>({...w,busy:h&&!g,activity:h&&!g?"thinking":w.activity,turnStartedAt:h&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:m:w.turnStartedAt,lastEventAt:m,
failedTurn:null,items:[...fc(w).items,x]})),c?.();function A(w){let S={kind:"error",text:w};l||(S.resend={text:t,shown:n,attachments:r}),Fe(e,k=>{let v=Hs({...k,items:[...k.items,S]},"error");return{...v,
failedTurn:[{...x,followup:!1},S,v.items.at(-1)]}})}if(s(A,"failed"),!p?.runtime)return A("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return A("The model change \
did not go through, so the message was not sent."),!o;Ys(e);try{let w=r.length?`${r.map(db).join(`
`)}
${t}`:t,S=await ft("prompt.submit",{session_id:p.runtime,submission_id:y,text:w});b&&(S?.status==="queued"||S?.status==="streaming")&&Fe(e,k=>{let v=k.items.findIndex(P=>P.submission===y);if(v===-1)return k;
let C={...k.items[v],followup:!1},R=k.items.filter(P=>P.submission!==y);if(S.status==="queued")return{...k,items:R,queued:[...k.queued??[],C]};let E=R.findIndex((P,z)=>z>=v&&P.kind==="end"),K=E===-1?v:
E+1;return{...k,items:[...R.slice(0,K),C,...R.slice(K)]}})}catch(w){let{message:S}=ke(w);return A(S),/not.?found|4007|unknown session/i.test(S)&&ha(e),!o}return!0}s(Qo,"sendBuildChat");async function Pp(e){
let t=Le.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Pp,"stopBuildChat");async function jb(e){let t=Le.get()[e];if(!(!t?.runtime||t.resuming)){if(Pt()){F.
notify({kind:"warning",message:cn});return}Fe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of mc(o)){if(Pt()){Fe(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:cn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Fe(e,l=>({...l,lost:[],resuming:!1})),i||await Qo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Fe(e,r=>({...r,resuming:!1,lostFailure:ke(n).message}))}}}s(jb,"resumeBuildChat");async function Mp(e,t,n){let r=Le.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ke(l).notLoaded)throw l;if((await ft(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ma[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Fe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${ke(l).message}`})}}s(Mp,"answerBuildPrompt");function $n(e){let t=pt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${ke(n).message}`}))}s($n,"openInFullChat");var Tp=s(e=>ic(e)&&!e.assetChange,"canSendAssetChange");async function qb(e,t,n,r){if(!Tp(Le.get()[e]))return!1;let o={path:r[0].path,text:n};Fe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Le.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Il(o.path),Fe(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Le.
listen(d);try{return c=await Qo(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(qb,"sendAssetChange");async function Wb(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ye(Ym,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ke(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ke(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Wb,"restoreProjectBuild");function $b({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Rs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s($b,"BuildPill");var tE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Hb({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=N(!1),[d,u]=N(null),[p,m]=N(null),[h,g]=N(!1),b=D(null);Bn(l,
b,()=>c(!1),{event:"mousedown",capture:!1}),I(()=>{if(!l){m(null);return}let k=!0;return u(null),uc(n.id,r).then(v=>k&&u(v)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,x=[
...e].reverse().map(k=>({build:k,snapshot:pc(k,d),key:k.key})),A=x.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(x.map(k=>k.snapshot?.id)),S=[];for(let k of Array.
isArray(d)?d:[]){let v=String(k.id),C=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,R=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,K=new Date(E);(R||C&&!w.has(v))&&Number.isFinite(E)&&Number.isFinite(K.getTime())&&S.push({key:`snapshot:${v}`,snapshot:{id:v},at:E,savedAt:tE.format(K),backup:R})}return x.push(...S.sort((k,v)=>v.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(G,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:k,snapshot:v,key:C,savedAt:R,backup:E})=>{let K=k===
y,P=k===A,z=!k||k.state!=="failed"&&!(P&&K&&n.state!=="changed"),B=v?.id===p?.snapshot.id&&v?.buildRef===p?.snapshot.buildRef,M=k?.title??(E?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${M.toLowerCase()} from ${R}`,U=k?[k.endAt?Ns(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":P?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${R} · ${v.id}`:R;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(G,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:M}),a("small",{children:U})]}),p?.key===C?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!B||!z,onClick:s(async()=>{g(!0);try{await i(v,T,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,z?a(It,{label:t?`Wait until ${Se} finishes`:v?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:s(()=>m({key:C,snapshot:v}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Hb,"BuildsMenu");function Kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Kt,"watchSize");function Yb({game:e}){let[t,n]=ur(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}s(Yb,"SwitcherThumb");function Vb(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Bs[i.state]??Bs.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(Vb,"switcherEntries");var _p=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),nE=s(e=>(Bs[e.state]??Bs.unbuilt)[1],"libraryWhen");function Qb({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=N(!1),[h,g]=N("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,y]=N(""),[x,A]=N(null),w=D(null),S=D(null),k=e.filter($=>$.key!==n),v=k.filter($=>$.state?.waiting).length,C=k.filter($=>$.state?.busy&&!$.
state?.waiting).length,R=k.some($=>$.state?.unread),E=b.trim().toLowerCase(),K=E?t.filter($=>$.title.toLowerCase().includes(E)):t,P=s(()=>{m(!1),g("menu"),y(""),A(null)},"close");I(()=>{if(!p)return;let $=s(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ie=s(V=>{w.current&&!w.current.contains(V.target)?P():x&&!V.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),x?A(null):h==="library"?(g("menu"),y("")):(P(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let ne=$(),ee=ne.indexOf(document.activeElement);V.preventDefault(),ne[(ee+(V.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ie),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ie),window.removeEventListener("keydown",Y)}},[p,h,!!x]),I(()=>{if(p)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(ie=>ie.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[p,h,x?.key]);let z=s($=>{P(),o($)},"pick"),B=s(($,ie,Y)=>{if(!$.stored)return;let V=S.current?.getBoundingClientRect?.();A({key:$.key,x:V?ie-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),M=x?e.find($=>$.key===x.key):null,T=M?f("div",{"aria-label":`${M.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:s(()=>{P(),i(M.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!M.
state?.busy,onClick:s(()=>{P(),M.pending?c(M.pending):l(M.game)},"onClick"),role:"menuitem",title:M.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(G,{name:"close",size:12}),
M.pending?"Discard":"Stop editing"]})]}):null,L=e.filter($=>$.game).map($=>$.title),O=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>z("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,ie)=>f("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:s(()=>z($.key),"onClick"),onContextMenu:s(Y=>{$.stored&&(Y.preventDefault(),B($,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if($.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();B($,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Yb,{game:$.game}),
f("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),_p($.state),ie<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ie+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s($=>y($.target.value),"onChange"),onKeyDown:s($=>{$.key==="Enter"&&K[0]&&($.preventDefault(),z(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map($=>f("button",{className:"cs-b-game",onClick:s(()=>z($.id),"onClick"),role:"menuitem",type:"button",children:[a(Yb,{game:$}),f("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:nE($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),O?a("p",{className:"cs-b-sw-foot",children:O},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?P():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(G,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${v} needs you`}):C?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:S,role:"menu",children:[...h==="library"?H:q,T]}):null]})}s(Qb,"BuildSwitcher");var Ip=126,Jb=560;function rE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(rE,"shelfOrder");function oE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(oE,"labelNote");function sE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Ip));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(sE,"shelfFit");function Xb({entries:e,others:t,onSelect:n,onAll:r}){let o=D(
null),[i,l]=N({width:5*Ip,height:Jb});I(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*Ip),height:p.clientHeight}),
"measure");return m(),Kt(m,p)},[]);let c=rE(e);if(!c.length||i.height<Jb)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,sE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Lo,{game:p.game,label:`${p.title}, ${p.sub}`,note:oE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[_p(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Xb,"CartShelf");var Dp=Rt(new Set),Hn=s(e=>Xe(Dp).has(e),"useFlag");var gc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Op(e,t,n){try{let r=await ye(So,{action:e,game:t,...n},12e4);return r?.ok?r:{error:r?.
error||"Discover is unavailable. Try again."}}catch(r){return{error:et(r,"reach Discover")}}}s(Op,"discover");function iE(e,t,n){let[r,o]=N(null),[i,l]=N(0);I(()=>{if(!n)return;let d=!0;return Op("dis\
coverGallery",e,{account:t,commit:n}).then(u=>{if(!d)return;let p=u.commit===n&&u.screenshots?.length;o(p?u:{error:"Could not load published screenshots."})}),()=>{d=!1}},[e,t,n,i]);function c(){o(null),
l(d=>d+1)}return s(c,"retry"),ce(()=>{o(null)},[e,t,n]),{gallery:r,loading:!!n&&!r,retry:c}}s(iE,"useGallery");function Zb(e,t,n,r,o){let[i,l]=N(!1),c=t?.github?.login,d=t?.published?.commit,u=o&&i&&!!c,
p=t?.card||e.card,m=u&&t.hasGallery,{gallery:h,loading:g,retry:b}=iE(e.id,c,m?d:null),y=h?.listing||(n.commit&&n.commit!==d?null:n.listing),[x,A]=N(!1),[w,S]=N({}),[k,v]=N(null),C=e.rom?.sha256,R=k?.build===
C?k?.answer:null,[E,K]=N(0),P=D(null);ce(()=>{c&&(P.current?.account!==c||P.current.commit!==d)&&(S({}),A(!1),P.current={account:c,commit:d})},[c,d]),ce(()=>{o||(i&&r(),l(!1),S({}),v(null),A(!1))},[o]),
I(()=>{if(!u)return;let q=!0;return Op("discoverCheck",e.id).then(H=>{q&&v({build:C,answer:H})}),()=>{q=!1}},[u,E,e.id,C]);function z(q){r(),S(H=>({...H,...q}))}s(z,"edit");function B(q){l(q),v(null),
z({rights:!1})}s(B,"toggle");function M(){r(),v(null),K(q=>q+1)}s(M,"recheck");let T=[...new Set([...h?.screenshots||[],...R?.screenshots||[]])],U=d?h?.screenshots||[]:T.slice(0,1),L={title:w.title??(y?.
title||p?.title||e.displayTitle||e.title||R?.title||""),description:w.description??(y?.description||p?.description||R?.description||p?.tagline||""),genre:w.genre??(y?.genre||p?.genres?.find(q=>gc.includes(
q))||"Other"),screenshots:w.screenshots??U,rights:w.rights||!1},O=!g&&!x&&R?.ok&&!R.checks.some(q=>q.status==="failed")&&L.title.trim()&&L.title.length<=64&&L.description.trim()&&L.description.length<=
500&&gc.includes(L.genre)&&L.screenshots.length&&L.screenshots.length<=3&&L.rights;return{enabled:u,toggle:B,reading:x,setReading:A,edit:z,captured:T,local:R,recheck:M,listing:L,ready:O,loading:g,galleryError:!w.
screenshots&&h?.error,retry:b}}s(Zb,"useListing");function bc(e,t,n,r){let[o,i]=N(()=>r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=D(0),d=D(null);function u(){if(d.current)return d.current;let h=p(
"discoverStatus",{},!0).finally(()=>{d.current===h&&(d.current=null)});return d.current=h,h}s(u,"checkStatus");async function p(h,g,b=!1){let y=++c.current;b||i(A=>h==="discoverSubmit"?{busy:h,listing:g.
commit===n?A.listing:null}:{...A,busy:h,error:null,backoff:0});let x=await Op(h,e,{account:t,...g});if(y===c.current){if(b&&(x.error||x.status===o.status&&x.number===o.number)){i(A=>({...x.error?A:{...x,
listing:x.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>x.error?{...A,busy:null,error:x.error,failed:h}:{...x,listing:x.listing||A.listing})}}s(p,"run");let m=s(()=>p("discov\
erStatus"),"refresh");return I(()=>(l||(i({}),t&&n&&m()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:m,checkStatus:u,submit:s(h=>p("discoverSubmit",{rights:!0,...h?{commit:h}:{}}),"sub\
mit"),withdraw:s(()=>p("discoverWithdraw",{number:o.number}),"withdraw")}}s(bc,"useSubmission");var aE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Gp({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Gp,"Rights");function xc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=N(null),[u,p]=N(!1),{status:m,error:h,busy:g,number:b,feedback:y,url:x,listing:A,failed:w}=t,S=["checking","inReview","publishing","awaitingApproval"].includes(m),k=!!b&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),v=k&&c===b;Nl(S&&!g&&!v&&(!h||w==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let R=w===
"discoverSubmit",E=!r&&m==="changesRequested",K=!r&&(A||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),P=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",z={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function B(M){p(!1),d(M)}return s(B,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!A)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",z[g]||aE[m]||(R?"Submission failed":"Status unavailabl\
e")]}),x&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(x)?f(Lt,{ctx:e,href:x,children:["#",b]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{B(null),t.refresh()},children:[
a(G,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&v?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",b,"?"]}),a("button",{type:"button",onClick:()=>B(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{B(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&c==="submit"?f(je,{children:[f("strong",{children:[A?.title&&A.title+" · ","v",n]}),a(Gp,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>B(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{B(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(E||R||K||k)?f("div",{className:"c\
s-share-bar",children:[E?a("button",{type:"button",onClick:l,children:"Edit listing"}):R?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?f("button",{type:"button",onClick:()=>B(
"submit"),children:[P," v",n]}):null,k?a("button",{type:"button",onClick:()=>B(b),children:"Withdraw"}):null]}):null]})}s(xc,"DiscoverStatus");function lE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=bc(t,n.account,n.commit,n.submission);return Hn("discover")?a(xc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(lE,"SubmissionResult");function ex({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(lE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,f("div",{className:"cs-share-ac\
tions",children:[i.url?a(Lt,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{sn(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(j,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(ex,"ShareResult");var Fp="gameJobs",ga=me(null),wc=new Set,io=me({}),yc=new Map,Lp=0,Jo=me(0),cE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},co=s(e=>cE[e?.kind]??"Working…","jobLabel"),st=s(e=>e?.state==="running","running");function tx(e){for(let[n,r]of Object.entries(e.storage.get(Fp,{})??{})){let o=io.get()[n];if(o&&!st(o))continue;
let i=nx(r?.method,r?.params??{});i&&Cu(i,n)&&rx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&vc(e,n.
payload)}),t("plugin.hermretro.updates",()=>Jo.set(Jo.get()+1)))}s(tx,"watchJobs");function vc(e,t){let n=io.get()[t.id];n&&!st(n)||(io.set({...io.get(),[t.id]:t}),!st(t)&&n?.state!==t.state&&(Jo.set(
Jo.get()+1),Up(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),dE(t),uE(e,t)))}s(vc,"record");function dE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";er("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&er("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(dE,"removed");function uE(e,t){ao(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&lo(e,t.id))}s(uE,"settle");function ao(e){return ga.get()===null&&ga.set(e.storage.get(Fp,{})??{}),ga.get()}s(ao,"started");function zp(e,t){e.storage.set(Fp,t),ga.set(
t)}s(zp,"keep");function lo(e,t){let{[t]:n,...r}=ao(e);Up(t,!1),zp(e,r)}s(lo,"forget");function vn(e){return ao(e),oe(ga)}s(vn,"useStarted");function nx(e,t){if(e===Ai)return t.updateId;if(e===xs)return t.
id;if(e===en)return t.holder}s(nx,"swapTarget");function rx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(Lp||r||wc.has(n))){r=!0;try{let i=await ye(jd,{ids:[n]});if(!yc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?vc(e,l):ox(e,n)}catch{}finally{r=!1}}},2e3);yc.set(n,{id:t,stop:o})}s(rx,"followSwap");function Up(e,t){let n=yc.get(e);n&&(yc.delete(e),n.stop(),qi(n.id,
e,t))}s(Up,"endSwap");function ox(e,t){Up(t,!0),lo(e,t)}s(ox,"lostSwap");async function qt(e,t,n){let r=Zn(),o=nx(t,n);if(o){let l=Ee(),c=await Ku(o,r);if(c)return{error:c};if(l!==Ee())return qi(o,r,!1),
{error:"The connection changed. Try again."};rx(e,o,r)}zp(e,{...ao(e),[r]:{method:t,params:n}}),wc.add(r);let i;try{i=await ye(t,{...n,requestId:r})}catch(l){return l instanceof Ln||ke(l).notLoaded?(lo(
e,r),{error:et(l,"install games")}):{requestId:r}}finally{pE(e,r)}return i?.ok===!0&&i.job?(vc(e,i.job),{job:i.job}):(lo(e,r),{error:i?.error||"The change could not start."})}s(qt,"startJob");function pE(e,t){
wc.delete(t);let n=ao(e)[t];n&&zp(e,{...ao(e),[t]:{...n,sentAt:Date.now()}})}s(pE,"sent");function fE(e,t,n){return!wc.has(t)&&(ao(e)[t]?.sentAt??0)<n}s(fE,"couldSee");function Sr(e,t,n){let r=Oe(),o=oe(
io),i=oe(Jo),l=vn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(st)||(n??[]).some(p=>st(p.job));I(()=>(Lp++,()=>{Lp--}),[]);let u=ve({queryKey:[W,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await ye(jd,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(b=>b.id)),m=u.data.askedAt??0,h=s(b=>!p.has(b)&&fE(e,b,m),"gone");for(let b of u.data.jobs)vc(e,b);for(let b of Object.keys(ao(e)))h(b)&&ox(e,b);let g=Object.values(
io.get()).filter(b=>st(b)&&h(b.id));g.length&&(io.set(Object.fromEntries(Object.entries(io.get()).filter(([b])=>!g.some(y=>y.id===b)))),Jo.set(Jo.get()+1))},[u.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[
W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),o}s(Sr,"useJobs");function uo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&st(r))??
n}s(uo,"jobFor");var kc=s(e=>"data:image/png;base64,"+e,"png");async function mE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=kc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(mE,"readScr\
eenshot");function hE({editor:e}){let t=D(null),[n,r]=N(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(mE));if(!t.current)return;let b=[...i,...g];if(new Set(
b).size!==b.length)throw new Error("Choose different screenshots.");l({screenshots:b})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(G,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:kc(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(hE,"Screenshots");function gE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(G,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(G,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(gE,"Checks");function sx({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=D(null);return I(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:gc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(hE,{editor:e}),a(gE,{local:i,recheck:l}),a(Gp,{checked:r.rights,onChange:d=>o({rights:d})})]}):null]})}s(sx,"DiscoverListing");function ix({listing:e,report:t}){
let{cover:n,screenshots:r}=t.discoverPreview,o=D(null);return I(()=>{o.current?.scrollIntoView?.({block:"nearest"})},[]),f("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,
children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:kc(n)}),f("div",{children:[a("h3",{children:e.title}),f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),
a("div",{className:"cs-share-feedback",children:e.description}),a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:kc(i)},l))})]})}s(ix,"DiscoverPreview");function ba({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(je,{children:[a("cod\
e",{children:o}),a(Xa,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(je,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Lt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(je,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Lt,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(ba,"GithubSetup");function Ac({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=N(!1),l=D(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(je,{children:[a(G,{name:"\
link-external",size:r?14:13}),"Share"]});return f(je,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(xt,{open:o,onOpenChange:i,children:a(wE,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Ac,"ShareButton");function ax(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(ax,"size");function jp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(G,{name:l,size:14}):null,i]},o))})}s(jp,"Choices");function Er({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Er,"Row");function bE({game:e,report:t,github:n}){let r=En(e,!0),o=Mo(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&ax(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(Gt,{disabled:!0,
image:r,title:l}):a(G,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(G,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(G,{name:"shield",size:14}),"No GitHub access"]})]})}s(bE,"GameSummary");function qp(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(qp,"setupProblem");function xE({files:e,changed:t,warnings:n}){let[r,o]=N(null),i=D(null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(G,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(G,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Er,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",ax(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(xE,"ReviewDetails");var yE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function wE({ctx:e,game:t,close:n,
opener:r}){let o=Sr(e,"share",[t]),i=vn(e),[l,c]=N(()=>Object.keys(i||{}).find(se=>i[se].params.id===t.id&&[So,nr].includes(i[se].method))),d=o[l],[u,p]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===nr?
"publish":"export")),m=u==="publish",[h,g]=N(()=>["ready","unchecked"].includes(t.state)),[b,y]=N(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[x,A]=N(null),[w,S]=N(!1),[k,v]=N(
null),[C,R]=N(!1),[E,K]=N(""),[P,z]=N(null),B=P!==null,[M,T]=N(0),[U,L]=N(null),O=D(0),q=s(()=>T(se=>se+1),"refresh"),H=!!(l&&(!d||st(d))),$=["installCli","installGit"].includes(d?.kind),ie=d?.result&&
!$?d.result:x?.settled?x:null,Y=m&&x?.github?.signedIn?x.github.login:null,V=Hn("discover"),ne=bc(t.id,V&&!ie?Y:null,x?.published?.commit),ee=Zb(t,x,ne,ae,V),re=Y&&ee.enabled?ee.listing:null;I(()=>{d?.
state==="failed"?(L(null),K(d.error?.error||"Try again."),c(null),S(!1),A(se=>U&&se?{...se,review:null}:null)):$&&d?.state==="succeeded"?(c(null),q()):l&&!d&&!i?.[l]&&(L(null),c(null),S(!1),A(null),K(
"Connection lost. Check the destination before retrying."))},[l,d,i,$]);async function fe(se){let Je=++O.current;z("review"),K("");try{if(m&&!se){let He=await ye(nr,{action:"status"});if(Je!==O.current)
return;if(!He?.ok)throw new Error(He?.error||"Could not check GitHub setup.");if(v(He),!He.git||!He.gh){A(null);return}}let Ze=se&&re?{...re,title:re.title.trim(),description:re.description.trim()}:null,
Ne=await ye(So,{...b,id:t.id,kind:u,action:"review",...Ze?{account:Y,discover:Ze}:{}},Ze?12e4:void 0);if(Je!==O.current)return;if(!Ne||Ne.error){K(Ne?.error||"Could not review the game."),A(He=>He&&{...He,
review:null});return}let Qe=Ne.warnings?.some(He=>He.code==="ROM_OMITTED"),mt=Ne.blocking?.some(He=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(He.code));if(Ne.rom?g(!0):(Qe||mt)&&g(!1),
!m&&!M&&!se&&b.mode==="source"){let He=Ne.blocking?.some(fn=>fn.code==="NO_SOURCE");if(He||b.format==="zip"&&Qe){y(He?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),q();return}}m&&Ne.blocking?.
some(qp)?R(!0):m&&Ne.github?.signedIn&&R(!1),A(Ne),L(se&&Ne.review?Ze:null),S(!!(se&&Ne.review&&(!ee.enabled||Ze)))}catch(Ze){Je===O.current&&K(et(Ze,"review the game"))}finally{Je===O.current&&z(null)}}
s(fe,"review"),I(()=>(l||fe(!1),()=>{O.current+=1}),[u,M]);function ae(){O.current+=1,L(null),z(se=>se==="review"?null:se),K(""),S(!1),A(se=>se&&{...se,review:null,blocking:[],warnings:[],manifest:null,
removed:[]})}s(ae,"invalidate");function _(se,Je){se==="account"?(ee.toggle(!1),A(null)):ae(),y(Ze=>({...Ze,[se]:Je,...se==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","b\
ump"].includes(se)&&q()}s(_,"change");function J(){R(!1),A(se=>se&&{...se,blocking:se.blocking?.filter(Je=>!qp(Je))}),q()}s(J,"signedIn");function Z(se){se!==u&&(ee.enabled&&ee.toggle(!1),L(null),A(null),
v(null),R(!1),S(!1),p(se))}s(Z,"tab");async function we(se){if(U&&!V)return;z(se),K("");let Je=se!=="confirm",Ze=await qt(e,Je?nr:So,Je?{action:se,id:t.id}:{action:se,id:t.id,kind:u,review:x.review,...U?
{submit:!0}:{}});z(null),Ze.error?(L(null),K(Ze.error),S(!1),A(Ne=>U&&Ne?{...Ne,review:null}:null)):c(Ze.job?.id||Ze.requestId)}s(we,"begin");function ge(){ee.toggle(!0),c(null),A(null),y({account:ie.
account,mode:ie.mode||b.mode,format:b.format,destination:b.destination,name:b.name}),q()}s(ge,"editPublished");async function We(){try{let se=await ye(So,{action:"cancel",id:t.id,requestId:l});se?.ok||
K(se?.error)}catch(se){K(et(se,"cancel sharing"))}}s(We,"cancel");async function he(){let se=await e.os.pickOpenPath({directories:!0,title:"Export destination"});se&&_("destination",se)}s(he,"browse");
function Ae(se,Je,Ze,Ne){let Qe=(w&&Je!=="bump"?Ze:b[Je])??Ze??"",mt=Je==="changes"&&Ue;return a(Er,{name:mt?se+" *":se,children:Je==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":se,value:Qe,onChange:He=>_(Je,He.target.value)}),f("button",{type:"button",onClick:()=>{he()},children:[a(G,{name:"folder",size:14}),"Browse"]})]}):w?a("strong",{children:Qe}):
Ne?a("select",{"aria-label":se,value:Qe,onChange:He=>_(Je,He.target.value),children:Ne.map(He=>a("option",{value:He,children:He},He))}):a("input",{"aria-label":se,value:Qe,required:mt,maxLength:Je==="\
changes"?300:void 0,onChange:He=>_(Je,He.target.value)})})}s(Ae,"field");let de=x?.manifest,pe=h?"Game + Source":"Source only",Ge=[...new Set([x?.github?.login,...k?.accounts||[]].filter(Boolean))],Ye=x?.
blocking||[],$e=m&&k&&(!k.gh||!k.git||C),Ve=$e?Ye.filter(se=>!qp(se)):Ye,te=x?.warnings?.find(se=>se.code==="PUBLIC_HISTORY"),be=(x?.warnings||[]).filter(se=>se.code!=="PUBLIC_HISTORY"),De=x?.repo?.state===
"missing"?"Create & publish":x?.published?"Publish update":"Publish",Te=b.format==="zip"?"Export ZIP":"Export folder",_e=x?.review&&(!m||w)&&(!U||V),rt=m&&Y&&!w,Ue=!!rt&&(!re||!!x.published),le=B||Ue&&
!b.changes?.trim()||rt&&re&&!ee.ready||m&&V&&["discoverSubmit","discoverWithdraw"].includes(ne.busy),At=H||P==="confirm";function Ce(se){r.current?.isConnected&&(se.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Ce,"restoreFocus"),f(yt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:Ce,children:[f(ht,{children:[a(gt,{children:"Share game"}),!ie&&
!At?f(je,{children:[a(jp,{label:"Destination",value:u,change:Z,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public rep\
ository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),ie?a(ex,{onEdit:ge,ctx:e,result:ie,close:n,game:t.id}):At?f("div",{className:"cs-share-result",role:"\
status",children:[yE[d?.step]||"Connecting…",d&&!$&&["starting","checking"].includes(d.step)?a(j,{variant:"outline",onClick:()=>{We()},children:"Cancel"}):null,E]}):f(je,{children:[f("div",{className:"\
cs-share-body",children:[a(bE,{game:t,report:x,github:m}),a(Er,{name:"Contents",children:w?a("strong",{children:b.mode==="source"?pe:"Game only"}):a(jp,{label:"Contents",value:b.mode,change:se=>_("mod\
e",se),choices:[["source",pe],["game","Game only"]]})}),de?a(Er,{name:"ROM",children:a("code",{children:x.rom||"Not included"})}):null,m?$e?f(je,{children:[k.git&&k.gh&&Ge.length?a(Er,{name:"Account",
children:f("select",{"aria-label":"Account",value:"",onChange:se=>_("account",se.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),Ge.map(se=>a("option",{value:se,children:se},
se))]})}):null,a(ba,{ctx:e,setup:k,install:we,refresh:J})]}):x?.github?.signedIn?f(je,{children:[Ge.length>1&&!w?Ae("Account","account",x.github.login,Ge):f(Er,{name:"Account",children:["@",x.github.login]}),
x.published||w?a(Er,{name:"Repository",children:a("code",{children:x.repo.name})}):Ae("Repository","repo",x.repo.name),Ae("License","license",x.licence,x.licenses),Ae("Copyright","copyright",x.copyright),
x.published?Ae("Version bump","bump","patch",["patch","minor","major"]):null,Ae("Changelog","changes",x.changes||b.changes),V&&!w&&x.published?a(xc,{ctx:e,submission:ne,version:x.published.version,commit:x.
published.commit,editing:ee.enabled,onEdit:()=>ee.toggle(!0)},Y):null,V&&(w?U&&a(ix,{listing:U,report:x}):a(sx,{editor:ee})),x.published?f("details",{children:[a("summary",{children:"Publish history"}),
[x.published,...x.published.history||[]].map(se=>a(Er,{name:"v"+se.version,children:f("code",{children:[se.commit.slice(0,8)," · ",se.source?"Source":"Game only"]})},se.commit))]}):null]}):null:f(je,
{children:[a(Er,{name:"Format",children:a(jp,{label:"Format",value:b.format,change:se=>_("format",se),choices:[["folder","Folder"],["zip","ZIP"]]})}),Ae("Destination","destination",x?.destination),Ae(
"Name","name",x?.name)]}),E?a("div",{role:"alert",children:E}):null,Ve.map((se,Je)=>a("div",{role:"alert",children:se.message},Je)),te?a("div",{className:"cs-share-warn",children:te.message}):null,x?.
removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",x.removed.length,")"]}),x.removed.map(se=>a("div",{children:se},se))]}):null,de||be.length?a(xE,{files:de,
changed:m&&x.changed,warnings:be}):null]},u+w),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:w?()=>S(!1):n,children:w?"Back":"Cancel"}),$e?a("button",{type:"button",
disabled:B,onClick:q,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:!!le,onClick:()=>_e?void we("confirm"):void fe(!0),children:[a(G,{name:m?"cloud-upload":"d\
esktop-download",size:15}),B?"Checking…":_e?U?"Publish & submit":m?De:Te:re?"Preview listing":m?"Review upload":"Review export"]})]})]})]})}s(wE,"SharePanel");var lx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${ze};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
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
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${ze};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var cx=lx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root [data-slot=dialog-overlay].cs-share-overlay{backdrop-filter:bl\
ur(2px);background:color-mix(in
srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto \
50%;
translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in\

srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0\
}
.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share [da\
ta-slot=dialog-header]
h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${ze};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;
margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-strok\
e-secondary)}
.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11\
px/1.3
${Q};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options butt\
on:not([aria-pressed=true]):hover,
.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share [data-slot=dialog-header] .cs-share-opt\
ions{
gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${ze};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share [data-slot=dialog\
-header]
.cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:n\
one}
.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Q};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var\
(--ui-green)}
.cs-share code{font:12px/1.6 ${Q};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;
justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700\

17px/1.2 ${ze};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}\

.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:0;font:12px/1.4 ${Q};color:var(--ui-tex\
t-primary)}
.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:sticky;top:0;background:var(--ui-bg-editor);border-top:1px solid va\
r(--ui-stroke-secondary);
justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var(--ui-accent)}.cs-share-review button[aria-expanded=true]{text-decoration:underline;t\
ext-underline-offset:4px}
.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${Q}}.cs-share-actions{justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid
var(--ui-stroke-secondary)}.cs-share-actions button,.cs-share-path button{color:var(--ui-text-secondary);border:1px solid var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.\
cs-share-path
button{height:32px;padding:0 8px}.cs-share-actions button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700\

16px/1 ${ze};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-actions .cs-share-primary:hover{background:color-mix(in srgb,var(--ui-accent)\

85%,var(--ui-text-primary));color:var(--ui-bg-editor)}.cs-share-actions button:disabled{opacity:.5;cursor:default;pointer-events:none}.cs-share :is(button,select,input,summary):focus-visible{outline:2\
px
solid var(--ui-accent);outline-offset:2px}.cs-share-setup,.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share .cs-share-warn{color:var(--ui-yellow)}.cs-share [role=alert]{color:var(--ui-red)\
}
.cs-share-result{display:grid;gap:16px;padding:20px var(--share-pad);overflow:auto;overflow-wrap:anywhere}.cs-share-result .cs-share-actions{padding:14px 0 0}@media(max-width:566px),(max-height:580px)\
{
:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 14px;--share-heading: 26px}.cs-share [data-slot=dialog-header]{padding:14px 16px 12px;gap:6px;font-size:12px}.cs-share-game{padding:\
10px
0;gap:10px}.cs-share-game .cs-cart{width:45px}.cs-share-actions{padding-block:10px}.cs-share-actions button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-\
width:480px){
.cs-share-row input,.cs-share-path{width:100%}}`;var dx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
font:700 20px/1 ${ze};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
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
text-overflow:ellipsis;white-space:nowrap}`;var ux=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Q};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var ya=new Map,vE=mn();function xa(e){clearTimeout(ya.get(e)?.timer),ya.delete(e)}s(xa,"forget");function px(e){let t=vE(e,()=>ya.forEach((r,o)=>xa(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of ya)
nn(o.owner,null,o.revision)?Ee().key===o.owner.key&&(xa(r),Yn("cancel",{session:r},o)):xa(r)},"resume");t.add(hn.listen(n)),t.add(dt.listen(n))}s(px,"watchDeviceCleanup");async function Yn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ye(bs,o,r);if(!nn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,bs,o,r);
if(e==="cancel"&&Ee().key!==n.owner.key){let{session:i}=t;return xa(i),ya.set(i,{target:n,timer:setTimeout(()=>xa(i),12e4)}),{ok:!1}}return await F.request(bs,o,r)}catch(o){return{ok:!1,error:et(o,"in\
stall on your Chromatic")}}}s(Yn,"askDevice");var Wp=me(0),$p=me(0),wa=new Map,kE=["scanning","dispatching","flashing"],AE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},SE=s(
()=>Wp.set(Wp.get()+1),"followFlashes"),fx=s(()=>$p.set($p.get()+1),"forgetDeviceStatus");function mx(e){e?.requestId&&wa.set(e.requestId,In(e)?"following":"told"),SE()}s(mx,"followFlash");var In=s(e=>!!e&&
e.phase!=="settled","writing");function Sc(e){return In(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":AE[e?.outcome]??null}s(Sc,"flashLabel");function hx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(hx,"tell");function EE(e){for(let t of e){let n=wa.get(t.requestId);In(t)?n!=="told"&&wa.set(t.requestId,"following"):n==="following"&&(wa.set(t.requestId,"told"),hx(t))}}s(EE,
"observe");function Hp(e){let t=Oe(),n=oe(Wp),r=oe($p),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ve({queryKey:[W,"deviceInstall",r],queryFn:s(()=>Yn("status"),"queryFn"),enabled:n>
0||o.some(In),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(In)||kE.includes(p?.session?.state)||o.some(In)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{EE(l),l.some(u=>u.phase==="\
settled"&&wa.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Yn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&hx(p.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}s(Hp,"useDeviceOps");function gx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(gx,"Art");function bx({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{sn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(bx,"GamesFolder");var Cr=me(null);function xx(){let e=oe(Cr),t=oe(hn),n=oe(dt);return I(()=>{e&&e===Cr.get()&&!nt(e.target)&&ka()},[e,t,n]),e&&nt(e.target)?e:null}s(xx,"useFlash");var CE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function Cc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?CE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(Cc,"installBlocked");var Ec=s(e=>Cr.get()===e&&nt(e.target),"current");function Vs(e,t){let n={...e,...t};return Cr.set(n),
n}s(Vs,"show");async function va(e,t,n){if(!nt(n))return;let r=Vs({surface:t,game:e,target:n},{step:"finding"}),o=await Yn("devices",{game:e.id},n,12e4);if(!Ec(r)){o.session&&Yn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?Vs(r,{step:"none",diagnostics:o.diagnostics??[]}):(Cr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=Vs(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await Yp(l,i[0].choice)}s(va,"startFlash");
async function Yp(e,t){if(!Ec(e))return;let n=Vs(e,{step:"reading"}),r=await Yn("confirm",{session:e.session,choice:t},e.target);if(Ec(n)){if(r.ok!==!0){ka(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}Vs(n,{step:"confirm",facts:r})}}s(Yp,"chooseDevice");async function yx(e){if(!Ec(e))return;let t=Vs(e,{step:"sending"}),n=await Yn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Cr.get()===t&&Cr.set(null),nt(e.target)&&(mx(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(yx,"confirmFlash");function ka(){let e=Cr.get();
!e||e.step==="sending"||(Cr.set(null),e.session&&Yn("cancel",{session:e.session},e.target))}s(ka,"closeFlash");var KE=36e5,Kc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Nc=s(e=>!e?.local&&Kc(e?.origin),"fromDiscover");function wx(e){let t=Hn("discover"),n=Oe();ve({queryKey:[W,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ye(Zm,{});return r&&n.invalidateQueries({queryKey:[W,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:KE,refetchOnWindowFocus:!1,retry:!1})}s(
wx,"useUpdateCheck");function vx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(vx,"updateLabel");var Ax="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",kx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function NE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Ft(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>Qt(e,t,ku(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>Qt(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>Qt(e,t,Cs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se}\
 shows it beside the chat when it is built.`,run:s(()=>Qt(e,t,Cs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(NE,"prim\
aryAction");function RE(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(RE,"changeRows");function BE({title:e,children:t}){let n=D(
null);return ce(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(BE,"GameMenu");function PE({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,b]=N(!1),[y,x]=N(!1),A=D(null),w=D(
null),S=t.displayTitle||t.title,k=NE(e,t,m),v=!["failed","unbuilt","romChanged"].includes(t.state),C=t.card??null,R=n?.cover??t.cover,E=C?.complete&&(t.imageVersion?R:!0),K=!Ft(t),P=K&&t.section!=="do\
wnloaded",z=Cc(t,{busy:r});I(()=>{if(!g)return;if(r){b(!1);return}let O=s(()=>[...w.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s($=>{w.current&&!w.current.contains(
$.target)&&b(!1)},"onDown"),H=s($=>{if($.key==="Escape")b(!1),A.current?.focus();else if($.key==="ArrowDown"||$.key==="ArrowUp"){let ie=O(),Y=ie.indexOf(document.activeElement);$.preventDefault(),ie[(Y+
($.key==="ArrowDown"?1:ie.length-1))%ie.length]?.focus?.()}},"onKey");return O()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",H),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",H)}},[g,r]);let B=s(async O=>{b(!1),x(!0);try{await O()}finally{x(!1)}},"run"),M=s((O,q,H,{disabled:$=!1,why:ie,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:$,onClick:s(()=>{B(H)},"onClick"),role:"menuitem",title:ie,type:"button",children:[a(G,{name:O,size:13}),a("span",{children:q}),ie&&$?a("em",{children:ie}):null]},q),"item"),T=s(
()=>(A.current?.focus({preventScroll:!0}),sn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...RE(e,t,i,M,o),t.state==="changed"&&t.webExport?
M("play","Play last build",()=>m(t.id)):null,v?M("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!z,why:z??void 0}):null,l?.outcome==="unknown"&&u?M("question","Check",()=>u(t)):null,K&&
!P?M("comment-discussion","Open its chat",()=>Qt(e,t)):null,K&&!E&&h?M("sparkle",R?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?M("folder-opened","Show in folder",T):null,p?M("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Qr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:M}},"more")].filter(Boolean),L=k.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:w,onBlur:s(O=>{O.relatedTarget&&!O.currentTarget.contains(O.relatedTarget)&&b(!1)},"onBlur"),children:[a(It,{label:k.title,children:f("button",
{className:`main ${L}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{B(k.run)},"onClick"),type:"button",children:[!P||v?a(G,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:A,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${S}`,className:`caret ${L}`,disabled:r,onClick:s(()=>b(!g),"onClick"),type:"button",children:a(G,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
BE,{title:S,children:U})]}),P&&!k.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>Qt(e,t),"onClick"),type:"button",children:[a(G,{name:"edit",size:14}),"Edit"]}),a(Ac,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(PE,"GameActions");function ME({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(ME,"LayoutTag");function TE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(TE,"DuplicateTag");var _E={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function IE({game:e,job:t,deviceOp:n,canUpdate:r}){if(st(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),co(t)]});let o=Sc(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return In(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",vx(e.install.update)):o?i(_E[n.outcome]??"bad",o):null}s(IE,"ChangeTag");function Sx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let m=Hn("discover")||!Nc(t.install),[h,g,b]=ur(t),y=t.displayTitle||t.title,x=t.card??null,A=x?.tagline||x?.description,w=st(n)||
In(o),S=!["unbuilt","failed","romChanged"].includes(t.state),k=S&&!w,[v,C]=kx[t.state]??(t.state==="unchecked"?[]:kx.unbuilt),R=C?vu(t,{kind:!1}):[],E=R[R.length-1];return f("article",{className:"cs-g\
card",children:[a(Gt,{disabled:!k,image:g,imageRef:h,pending:b,label:k?`Play ${y}`:y,note:S?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):A?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.
genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:A}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:R.join(" · "),children:[C?f("span",{className:`cs-gst ${v}`,children:[a("i",{}),C]}):
null,a("span",{children:E}),a(IE,{deviceOp:o,game:t,job:n,canUpdate:m}),a(ME,{layout:t.layout}),a(TE,{folders:t.duplicateId})]})]}),a(PE,{ctx:e,game:t,image:g,busy:w,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(Sx,"GameCard");var po=me(null),DE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Cx(e){let t={
game:e,plan:null};po.set(t);let n;try{n=await ye(ki,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:et(r,"delete games")}}if(po.get()===t){if(n?.ok!==!0){po.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}po.set({game:e,plan:n})}}s(Cx,"askDelete");var Ex=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function OE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:DE[e.code]??"Not now"}s(OE,"why");function Kx({ctx:e}){let t=oe(po),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{po.
set(null);let c=await qt(e,ki,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=OE(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Ex(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Ex(l.part,
n.choices.length===1)},l.part)}):[];return a(xt,{open:!!t,onOpenChange:s(l=>{l||po.set(null)},"onOpenChange"),children:t?f(yt,{className:"cs-delete",children:[a(ht,{children:a(gt,{children:`Delete ${r}\
?`})}),n?null:a(it,{quiet:!0,children:"Reading the game…"}),a(_t,{children:[...i,a(j,{onClick:s(()=>po.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Kx,
"DeleteDialog");var Nx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function GE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(GE,"lastFlashedLine");function Rc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Rc,"Fact");function Bc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Bc,"Notes");function LE(e){if(e.step==="finding")return a(it,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Bc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{Yp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Nx(t)},t.choice))}),a(Bc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Rc,{label:"Version",value:t.version??"—"}),a(Rc,{label:"Device",value:Nx(t.device)}),
a(Rc,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(Rc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:GE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Bc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(it,{children:"Re\
ading the game…"}),a(Bc,{diagnostics:e.diagnostics})]})}s(LE,"body");function FE(e){let t=a(j,{disabled:e.step==="sending",onClick:ka,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{va(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{yx(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(FE,"actions");function Vp({surface:e}){let t=xx(),n=!!(t&&t.surface===e);return a(xt,{open:n,
onOpenChange:s(r=>{r||ka()},"onOpenChange"),children:n?f(yt,{className:"cs-flash",children:[a(ht,{children:a(gt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),LE(t),a(_t,{children:FE(
t)})]}):null})}s(Vp,"FlashDialog");var zE=64*1024*1024,Qp=192*1024;function Rx(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Rx,"selected");function Jp(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>UE(t);let n=Rx(e.files);return()=>n}s(Jp,"gameDrop");async function UE(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(UE,"folderFiles");async function jE(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(jE,"encode");async function Bx(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>zE||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await ye(tr,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let b=0;b<h.size||b===0;b+=Qp){if(!n())return null;let y=h.slice(b,b+Qp);(u+y.size>Qp||
d.length>=64)&&await m(),d.push({path:g,offset:b,data:await jE(y)}),u+=y.size}return d.length&&await m(),n()?await ye(tr,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ye(tr,{action:"discard",requestId:t}).catch(()=>{})}}s(Bx,"transferFiles");function Px({select:e,compact:t=!1}){let n=D(null),r=D(null),o=s(i=>{i.target.files.length&&e(Rx(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(Jp(i.dataTransfer)())},children:[!t&&a(G,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(je,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(G,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(G,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Px,"Import");function qE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(qE,"blocker");var WE=60,Mx=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function $E(e,t){return[...e].length>WE?"Too long":t.some(n=>Mx(n)===Mx(e))?"Taken":null}s($E,"titleBlocker");var HE=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Xp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Xp,"List");function YE({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Xp,{items:[...e.deleted,...n?[HE(n,"chat")]:[]],title:"Deleted"}),a(Xp,{items:e.replaced,title:"Replaced"}),a(Xp,{items:e.added,title:"Added"})]})}
s(YE,"Changes");function Tx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=N(()=>new Set);I(()=>m(new Set),[e]),I(()=>gs("game\
s.removed",S=>{S?.left&&m(k=>new Set(k).add(S.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(S=>{i(null),n(S)},"choose"),b=s(async()=>{let S={plan:null};i(S);let k;try{k=await ye(ki,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:et(v,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===S?{plan:k}:v)},"overwrite"),y=s(()=>[
a(ht,{children:a(gt,{children:`You already have ${l.title}`})},"head"),a(_t,{children:[a(j,{onClick:s(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=s(()=>{let S=u?qE(
u):null;return[a(ht,{children:a(gt,{children:`Overwrite ${l.title}?`})},"head"),u?a(YE,{changes:d,plan:u},"changes"):a(it,{quiet:!0,children:"Reading the game…"},"reading"),a(_t,{children:[a(j,{disabled:!u||
!!S,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=s(()=>{let S=o.title.trim(),k=$E(S,c.taken.filter(R=>!p.
has(R.id)).map(R=>R.title)),v=!!S&&!k,C=s(()=>{v&&g({choice:"rename",holder:l.id,title:S})},"submit");return[a(ht,{children:a(gt,{children:"Rename"})},"head"),a(Za,{"aria-label":"Title",autoFocus:!0,onChange:s(
R=>i({title:R.target.value}),"onChange"),onFocus:s(R=>R.target.select(),"onFocus"),onKeyDown:s(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),C())},"onKeyDown"),value:o.title},"\
title"),a(_t,{children:[a(j,{disabled:!v,onClick:C,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:s(S=>{S||h()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?A():x(),"shown")()}):null})}s(Tx,"ConflictDialog");var Kr="game+source",_x=s(e=>e.version&&"v"+e.version,"version"),ef=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Ix=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Zp=s(e=>e.filter(Boolean).join(" · "),"join"),Pc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Dx({game:e,library:t}){let n=Mo(),
r=En(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Gt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Dx,"Cart");function Xo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Xo,"Row");function Ox({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Dx,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Zp([e.author,_x(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Zp([Ix(e),ef(e),e.licence])})]})]})}s(Ox,"Hero");function VE({report:e}){let[t,n]=N(!1);if(!e?.ok)return null;let r=e.files??[];return f(je,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(G,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Pc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(G,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Pc(o.size)})]},o.path))}):
null]})}s(VE,"Files");function Gx({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Kr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Kr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],b=l.url.startsWith("https://github.com/");return f(je,{children:[f("div",{className:"\
dl-origin",children:[a(G,{name:u?"file-zip":b?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(Ox,{game:e}),m.length?a(Xo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(Xo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(G,{name:"check",size:15}),d.path," · ",Pc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Kr&&e.project?a(Xo,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(Xo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(G,{name:"shield",size:15}),b?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Kr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(VE,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(Gx,"PackageDetails");function Lx({answer:e,mode:t,
result:n}){let r=t===Kr;return f("div",{className:"dl-hero",children:[a(Dx,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Zp([_x(e),r?ef(e):Ix(e),Pc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(G,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(Lx,"Ready");function Fx({game:e,approval:t}){return f(je,
{children:[a(Ox,{game:{...e,...t},library:e}),a(Xo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Xo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Xo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:ef(t)})}),f("div",{className:"dl-warn",children:[a(G,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Fx,"BuildDetails");function QE(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(QE,"origin");var zx=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Ux=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Aa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(G,{name:e,size:16}),t]})}s(Aa,"Primary");function jx({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=N(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=N(()=>QE(t.game)),[h,g]=N(null),[b,y]=N(null),[x,A]=N(null),[w,S]=N(
"game"),[k,v]=N(!1),[C,R]=N(null),[E,K]=N(null),[P,z]=N(!1),[B,M]=N(!1),[T,U]=N(null),[L,O]=N(t.build?t.game:null),[q,H]=N(null),$=D(0),ie=vn(e),Y=r[T],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,ne=zx(x),ee=o.find(le=>le.id===(ne?.id??x?.conflict?.holder.id)),re=Object.values(r).find(le=>le.kind==="install"&&le.game===x?.id&&st(le)),fe=B||st(Y)||!!(T&&!Y&&ie[T]),ae=fe||!!re||ee&&st(uo(r,
ee)),_=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),J=ne&&ne.commit===x.commit&&(x.local||ne.ref===x.source.ref)&&ne.mode===w,Z=J&&(ne.repair??ee?.install?.repair),we=J&&!Z,ge=u?"Import":
"Download",We=w==="game"?"game":x?.rom?"game + source":"source",he=Z?"Restore ROM":we?"Installed":ne?.mode===w?"Update":ge+" "+We,Ae=V&&!L,de=V?.playable===!0,pe=L?"Allow build?":Ae?(de?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function Ge(){$.current++,v(!1),R(null),A(null),g(null),y(null),K(null),U(null),l(null)}s(Ge,"reset");async function Ye({selection:le,access:At=null,
build:Ce,chooseAccount:se=!1}={}){Ge();let Je=$.current,Ze=s(()=>Je===$.current,"active");v(!0),g(At);try{if(se){let mt=await ye(tr,{action:"accounts"});if(!Ze())return;mt?.accounts?.length?y(mt.accounts):
K({message:mt?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Ne=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...At?{account:At}:{}},Qe=le?await Bx(le,Zn(),
Ze,R):await ye(tr,Ne,66e4);if(!Ze())return;if(Qe?.ok)if(Ce)H(Qe.approval);else{let mt=zx(Qe),fn=t.source&&mt&&mt.id===t.game.id&&!Qe.local?Kr:mt?.mode??Kr;S(Qe.modes[fn]?.ok?fn:Qe.modes.game?.ok?"game":
Kr),A(Qe),l(Qe.id)}else{let mt=Ne.previewLink&&Ne.previewLink.length<=2048&&Qe?.code==="BAD_PARAMS";K({message:mt?"Reload HermRetro to preview this game.":Ux(Qe),code:Qe?.code})}}catch(Ne){Ze()&&K({message:le?
Ne.message:et(Ne,"read game links")})}finally{Ze()&&v(!1)}}s(Ye,"preview"),I(()=>(t.build?Ye({build:t.game}):t.drop?Ye({selection:t.drop()}):p&&Ye(),()=>{$.current++}),[]),I(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!V||L))&&n()},[Y?.state]);async function $e(le){if(fe)return;if(!L&&x.conflict&&!le){z(!0);return}z(!1),M(!0),K(null);let At=L?{action:"build",id:L.id,approval:q}:{reviewedSource:x.
source,commit:x.commit,mode:w,title:x.title,identity:x.id,...ne?{holder:ne.id,reviewedMode:!0}:{},...le?{conflict:le}:{}},Ce=await qt(e,en,At);M(!1),Ce.error?K({message:Ce.error}):U(Ce.job?.id??Ce.requestId)}
s($e,"start");async function Ve(){if(!fe||L)return n();if(st(Y))try{let le=await ye(en,{action:"cancel",requestId:Y.id,game:Y.game});le?.ok?n():K({message:Ux(le)})}catch(le){K({message:et(le,"cancel d\
ownload")})}}s(Ve,"cancel");function te(le){Ge(),d(le)}s(te,"tab");function be(le){Ge(),m(le)}s(be,"change");function De(){n(),de?i(V.id):Qt(e,{id:V.id,source:!0})}s(De,"finish");function Te(){let le=o.
find(At=>At.id===V.id)??{...x,id:V.id};O(le),Ye({build:le})}s(Te,"build");let _e=E?.message||Y?.error?.error,rt=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),Ue=k&&C!==null&&C<100?"Importing "+C+"%":"Reading…";
return a(xt,{open:!0,onOpenChange:le=>{le||n()},children:f(yt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:le=>{t.opener?.isConnected&&
(le.preventDefault(),t.opener.focus())},children:[a(ht,{children:a(gt,{children:pe})}),f("div",{className:"cs-share-body",children:[!Ae&&!L&&f("div",{className:"dl-sources",children:[f("button",{disabled:fe,
"aria-pressed":u,onClick:()=>te("local"),children:[a(G,{name:"folder-opened",size:16}),"Import from computer"]}),f("button",{disabled:fe,"aria-pressed":c==="github",onClick:()=>te("github"),children:[
a(G,{name:"github",size:16}),"Download from GitHub"]})]}),L?q?a(Fx,{game:L,approval:q}):null:Ae?a(Lx,{answer:x,mode:w,result:V}):x?a(Gx,{answer:x,mode:w,setMode:S,edit:Ge,account:h,busy:fe}):c!=="gith\
ub"?k?null:a(Px,{compact:!c,select:le=>{d("local"),Ye({selection:le})}}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(G,{name:"\
link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:le=>be(le.target.value),onKeyDown:le=>{le.key==="Enter"&&p.trim()&&!k&&Ye()}}),
p?a("button",{"aria-label":"Clear link",onClick:()=>be(""),children:a(G,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(G,{name:"shield",size:15}),rt?"SSH":h?"@"+h:
"No GitHub account access"]}),b?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:b.map(le=>f("button",{className:"dl-browse",onClick:()=>Ye(
{access:le}),children:["@",le]},le))})]}):null]}),k&&(u||L)?a("p",{role:"status",children:Ue}):null,re&&!fe?a("p",{role:"status",children:co(re)}):null,_e?a("p",{role:"alert",children:_e}):null]}),f("\
div",{className:"cs-share-actions",children:[a("button",{disabled:fe&&!st(Y),onClick:Ve,children:Ae?"Done":L?fe?"Close":"Not now":"Cancel"}),fe&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(Aa,
{icon:"tools",disabled:!q||fe,onClick:()=>$e(),children:fe?"Building…":"Allow build"}):Ae?f("div",{className:"dl-buttons",children:[de?null:f("button",{onClick:Te,children:[a(G,{name:"tools",size:15}),
"Build ROM"]}),a(Aa,{icon:de?"play":"folder-opened",onClick:De,children:de?"Play":"Open project"})]}):_?a(Aa,{icon:"refresh",onClick:()=>u?Ge():Ye(),children:u?"Choose again":"Preview again"}):x?a(Aa,
{icon:"cloud-download",disabled:ae||we||!x.modes[w]?.ok,onClick:()=>$e(),children:fe?co(Y):he}):c==="github"?f("div",{className:"dl-buttons",children:[E?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>Ye(
{chooseAccount:!0}),children:"Use GitHub account"}):null,a(Aa,{icon:"arrow-right",disabled:k||!p.trim(),onClick:()=>Ye(),children:k?Ue:"Preview"})]}):null]}),x?.conflict?a(Tx,{conflict:x.conflict,mode:P?
w:null,onChoose:$e,onClose:()=>z(!1)}):null]})})}s(jx,"DownloadDialog");var JE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function XE(e,t,n){let r=t.expect?.baseline??{},o=e?uo(n,e):null;return!e||st(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(XE,"changedSince");var ZE={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function eC(e){if(!e?.saveWarning)return JE;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(eC,"choices");function tC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${ZE[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(tC,"choiceTitle");function Sa({ctx:e,jobs:t,games:n}){let r=vn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,l=Hn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==xs&&(Nc(i?.install)||Kc(o.expect?.source?.url)||Kc(c.params?.reviewedSource?.url)),u=o?d||XE(i,o,t):!1;I(()=>{o&&u&&lo(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(lo(e,o.id),m==="keep_mine"||!c))return;let h=await qt(e,c.method,{...c.params,choice:m,expect:o.expect});h.error&&F.notify({kind:"error",message:h.error})},"choose");return a(xt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&lo(e,o.id)},"onOpenChange"),children:f(yt,{className:"cs-dl-choice",children:[a(ht,{children:a(gt,{children:tC(o?.expect,i)})}),a(_t,{children:eC(o?.expect).map(([m,h])=>a(
j,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Sa,"ChoiceDialog");async function Mc(e,t,n){let r=await qt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Mc,"changeGame");var qx=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Mc(e,en,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Mc(e,Ai,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Mc(e,xs,{id:n.id}),"goBack"),reinstall:s(n=>Mc(e,Ai,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function nC({job:e}){return f("article",{className:"cs-gcard",children:[
a(Lo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),co(e)]})})]})]})}s(nC,"Installing");function rC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>uo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(st).map(o=>`${n[o.game]??o.title}: ${co(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(rC,"Announcer");function Wx({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&st(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(nC,{job:l},l.id))]}):null,a(Sa,{ctx:e,games:n,jobs:r}),
a(rC,{games:n,jobs:r})]})}s(Wx,"Downloaded");function oC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(oC,"DeviceStrip");function $x({ctx:e,game:t,label:n="Install"}){let r=eo(e),{ops:o}=Hp([t]),i=Cc(t,{busy:st(t.job)||In(o[t.id]??t.deviceOp)});return[a(Ms,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>va(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Vp,{surface:"bar"},"dialog"),r.dialog]}s($x,"InstallButton");function sC({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(sC,"DeviceChip");function iC({games:e,ops:t}){let n=e.map(r=>[r,Sc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(iC,"FlashAnnouncer");function aC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(aC,"NewGameCard");function lC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=eo(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(bx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,b]=N(null),[y,x]=N(null),A=qx(e,b),w=f(j,{onClick:s(K=>b({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(G,{name:"cloud-download",size:14}),"Add game"]},"add"),S=f(j,{onClick:c,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),k=[g?a(jx,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:x,close:s(()=>{b(null),x(null)},"close")},"download"):null,a(Vp,{surface:"shelf"},"flash"),u.dialog,a(Kx,{ctx:e},"delete"),a(iC,{games:m??[],ops:r.ops},"\
announce")],v=s(K=>a(Sx,{ctx:e,game:K,job:uo(n,K),changes:A,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Cx,onInstall:s(P=>u.start(P,z=>va(P,"shelf",z)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),C=a(Wx,{ctx:e,reviewing:y,cards:(m??[]).filter(K=>K.section==="downloaded").map(v),games:m??[],jobs:n},"downloaded"),R=o?a(Kn,{children:o}):null;if(o&&!m?.length)return[a(Ps,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:R}),a("div",{children:S})]},"err")];if(!m)return[a(Ps,{title:"Your games"},"hea\
d"),a(it,{quiet:!0,children:"Reading your games…"},"wait")];let E=s(K=>a("div",{className:"cs-library",onDragOver:s(P=>{P.dataTransfer.types.includes("Files")&&P.preventDefault()},"onDragOver"),onDrop:s(
P=>{P.dataTransfer.types.includes("Files")&&(P.preventDefault(),!g&&P.currentTarget.contains(P.target)&&b({drop:Jp(P.dataTransfer),opener:P.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return m.length?E([a(Ps,{title:"Your games",children:[a(sC,{hardwareOn:i,onSetUpDevice:p},"hw"),w,a("span",{style:{display:"contents"},children:S},"new")]},"head"),R?a("div",{role:"alert",children:R},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(K=>K.section!==
"downloaded").map(v),a(aC,{onNewGame:c},"new")]})]},"mine"),C,h,...k]):E([a(oC,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Kn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[w,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(gx,{})]},"empty"),C,...k])}s(lC,"GamesPage");function Hx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Sr(
e.ctx,e.viaProfile,e.games.data?.games),o=Hp(e.games.data?.games);return wx(e.viaProfile),a(lC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{er("games.coverRequested",{game:i,prompt:Ax}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Hx,"Games");var Yx=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Vx={id:"games",label:"Games",Page:Hx,css:[dx,Yx,ux,cx],register(e){tx(e),px(e)},listens:{"games.removed":fx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Ac],"emulator.barActions":[$x]}};var cC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),Jx=s(e=>new Date(e).toLocaleString(),"date"),tf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),dC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function Xx({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?tf(t,"commit")+" · ":"",tf(e.length,"file"),e.some(r=>r.added||r.removed)?f(je,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(Xx,"Files");function uC({ctx:e,game:t,pull:n}){let r=En(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(G,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Lt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:Jx(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(Xx,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(je,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(uC,"PullCard");function pC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(je,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(Xx,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",tf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:dC[r.kind]})]})]})}s(pC,"Review");function fC({ctx:e,act:t}){let n=ve(
{queryKey:[W,"contributionSetup"],queryFn:s(()=>ye(nr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(ba,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(fC,"Connect");function mC({game:e,local:t}){let[n,r]=N([]),[o,i]=N(null),[l,c]=N(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await ye(Ao,{id:e.id,local:!0,account:m}));else{let h=await ye(tr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:et(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(je,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(mC,"Comparison");function Qx({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Sr(e,"contributions",[t]),u=vn(e),[p,m]=N(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[Ao,nr].includes(u[E].method))),[h,g]=N(""),
[b,y]=N(!1),x=d[p],A=b||!!(p&&(!x||st(x)));I(()=>{!p||st(x)||!x&&u?.[p]||(x||g("Connection interrupted. Check the latest status."),x?.state==="failed"&&g(x.error?.error||"Try again."),m(null),r())},[p,
x,u]);async function w(E){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let K=E==="installCli",P=await qt(e,K?nr:Ao,K?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
P.error?g(P.error):m(P.job?.id||P.requestId)}else{let K=await ye(Ao,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(et(K,"update cont\
ributions"))}finally{y(!1)}}s(w,"act");let S=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,K)=>String(K.mergedAt).localeCompare(String(E.mergedAt))),v=n.pulls.filter(
E=>E.state==="closed"),C=s(E=>a(uC,{ctx:e,game:t,pull:E},E.number),"card"),R=f(je,{children:[A?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let E=o.filter(M=>S.some(T=>T.number===M.number)&&(M.kind!=="offline"||n.error)),K=E.filter(M=>["opened","updated"].includes(M.kind)).at(-1),P=E.filter(M=>!["opened","updated","retired",
"adopted"].includes(M.kind)),z=o.filter(M=>["synced","patch","build","retired","adopted"].includes(M.kind)),B=K&&S.find(M=>M.number===K.number);return!A&&!h&&!n.draft&&!n.setup&&!n.pending&&!B&&!P.length&&
!z.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[R,B?C(B):null,P.slice(-4).map(M=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",M.number]})," ",M.text]},
M.id)),z.map(M=>M.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{sn(e,M.text,"Patch path copied.")},children:"Show patch in folder"},M.id):a("span",{children:M.text},M.id)),o.length&&(E.length||
z.length)?a(j,{size:"inline",variant:"link",disabled:A,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!A&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!A?a(fC,{ctx:e,act:w}):null,n.draft?a(pC,{draft:n.draft,act:w,waiting:A||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,R,!S.length&&v.length?a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,S.length?f(je,{children:[f("div",{className:"cs-pr-line",children:[a(G,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+Jx(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:A,onClick:()=>{w("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",S.length,")"]}),S.map(C)]}):null,a(mC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
sn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(C)]},"merged"):null,v.length?f(
"details",{children:[f("summary",{children:["Closed (",v.length,")"]}),v.map(C)]},"closed"):null]})}s(Qx,"Contributions");function Zx(e,t,n,r){let o=Oe(),i=s(()=>{o.invalidateQueries({queryKey:[W,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[W,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[W,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=N(null),u=l&&c===t.id,p=ve({queryKey:[W,"contributions",t?.id,n],queryFn:s(()=>ye(Ao,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=ve({queryKey:[
W,"contributionFiles",t?.id,n],queryFn:s(()=>ye(Ao,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});I(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(w=>w.state==="open"),b=h.events.slice(h.events.findIndex(w=>w.id===h.ack)+1),y=b.some(w=>w.kind==="comment"&&g.some(S=>S.number===w.number)),x={game:t,ctx:e,data:h,unread:b,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},A=t.id+":"+n;return{header:t.install?f(je,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(G,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(w=>w.state==="merged")?"History":"Contributions",y||g.some(cC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(xt,{open:u,
onOpenChange:w=>d(w?t.id:null),children:u?f(yt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(ht,{children:a(gt,{children:"Contributions"})}),a(Qx,
{...x,modal:!0,local:m},A)]}):null})]}):null,inline:a(Qx,{...x},A)}}s(Zx,"useContributions");var ey="buildDrafts",Qs=new Map;function nf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(nf,"key");function ty(e){let t=tt(e,ey);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(ty,"history");function ny(e,t,n){if(!e.workspace||!t.persistent)return;let r=ty(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Pe(e,ey,r.slice(0,20))}s(ny,"save");function ry(e,t,n,r){let o=nf(e,t,n),i=Qs.get(o);i&&(Qs.delete(o),i.key=nf(e,r),i.persistent=!0,Qs.set(
i.key,i),ny(e,i,o))}s(ry,"bindDraft");function hC(e,t,n){let r=nf(e,t,n);if(!Qs.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&ty(e).find(l=>l.key===r);Qs.set(r,{key:r,persistent:o,value:me({text:i?.
text??"",attachments:[]})})}return Qs.get(r)}s(hC,"messageDraft");function gC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&ny(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(gC,"editMessage");
function oy(e,t,n){let r=hC(e,t,n);return gC(e,r,oe(r.value))}s(oy,"useMessageDraft");var Nt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Js=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Xs=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Tc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Nt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}s(Tc,"AttachmentCh\
ip");var Zs=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var sy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),iy=new WeakMap;function fo(e,t){let n=t?t.join(","):"plain",r=iy.get(e);if(r||(r=new Map,iy.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&sy.has(p)){let m=d[sy.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(fo,"paintSheet");function rf(e){return e<16?0:e/2-8}s(rf,"spriteOriginX");function Nr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=rf(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Nr,"drawSpriteFrame");function _c(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(_c,"spriteAnimations");function ei(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(ei,"spriteFrameMs");function Ea({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Xr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(mo,{animate:n==="lg",loaded:i})})}s(Ea,"AssetThumb");function sf(e,t){let[n,r]=N(0);return wu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(sf,"useSpriteTick");function bC({loaded:e,
animate:t=!1}){let n=D(null),r=Zo(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=sf(!!l,ei(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return ce(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let b=4,y=p*b,x=m*b;h.width!==y&&(h.width=y),
h.height!==x&&(h.height=x),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let A=fo(r,o.palette??null);d?.length?Nr(g,A,d,{flip:u,height:m,left:0,scale:b,top:0,width:p}):g.drawImage(A,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*b,m*b)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(bC,"SpriteImage");function mo({
loaded:e,animate:t=!1}){return e.sprite?a(bC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(mo,"SheetFrame");function ti({asset:e}){let{state:t,asset:n}=jt(e.path,e.version);return t===
"ok"?a(mo,{loaded:n}):null}s(ti,"AssetImage");function ay({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Ea,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
ay,"AssetStrip");var of=new WeakMap;function Zo(e,t=null){let[n,r]=N(()=>(t&&of.get(t))??null);return I(()=>{let o=(t&&of.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&of.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(Zo,"useImage");function ly({image:e,frame:t,scale:n}){let r=D(null);return ce(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(ly,"FrameCanvas");var Ic={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var cy=/(^|\s)@([^\s@]{0,40})$/;function dy({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(xC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Ic[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}s(dy,"MentionPicker");function ni(e,t){let[n,r]=N(null);return I(()=>{if(!e){r(!1);
return}let o=!0;return ye(Bm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(ni,"useProjectAssets");function xC({asset:e}){let{state:t,
asset:n}=jt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(mo,{loaded:n}):null})}s(xC,"AssetTile");function Dc(e,t,n=""){let r=oo.get(),o=r[e];oo.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Dc,"attachToBuild");function uy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:b}){let{text:y,setText:x,attachments:A,setAttachments:w,submit:S}=oy(g,b,p),[k,v]=N(
null),[C,R]=N(0),E=oe(oo)[c??""]??null,K=D(null),P=ni(k&&p?p.id:null,k?"open":"closed"),z=(k?.query??"").toLowerCase(),B=Array.isArray(P)?P.filter(O=>!z||String(O.name).toLowerCase().includes(z)||String(
O.file??"").toLowerCase().includes(z)).slice(0,8):P===!1?[]:null;I(()=>{E&&!E.used&&(oo.set({...oo.get(),[c??""]:{...E,used:!0}}),E.attach?.length&&w(O=>bp(O,E.attach)),E.text&&x(O=>O.trim()?`${O.trimEnd()}\

${E.text}`:E.text),Zs(()=>K.current?.focus?.()))},[E?.seq,c]),ce(()=>{let O=K.current;O&&(O.style.height="auto",O.style.height=`${Math.min(O.scrollHeight,200)}px`)},[y]),ce(()=>{n&&v(null)},[n]);let M=s(
(O,q)=>{let H=p?cy.exec(O.slice(0,q??O.length)):null;H?(v({start:(q??O.length)-H[2].length-1,query:H[2]}),R(0)):v(null)},"track"),T=s(O=>{if(!O||!k||t)return;let q=K.current,H=q?.selectionStart??y.length,
$=`${y.slice(0,k.start)}${y.slice(H)}`.replace(/^\s+$/,"");x($),w(ie=>bp(ie,[{path:O.path,name:O.name}])),v(null),Zs(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),U=s(()=>{let O=K.
current,q=O?.selectionStart??y.length,H=y.slice(0,q),$=H&&!/\s$/.test(H)?" @":"@",ie=`${H}${$}${y.slice(q)}`;x(ie),v({start:q+$.length-1,query:""}),R(0),Zs(()=>{O?.focus?.(),O?.setSelectionRange?.(q+$.
length,q+$.length)})},"openPicker"),L=s(async()=>{!y.trim()&&!A.length||t||r||(v(null),await S(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(It,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(dy,{index:C,items:B,onHover:R,onPick:T,query:k.query}):null,A.length?a("div",{className:"cs-b-ch\
ips",children:A.map(O=>a(Tc,{item:O,disabled:t,onRemove:s(q=>w(H=>H.filter($=>no($)!==no(q))),"onRemove")},no(O)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>v(null),
"onBlur"),onChange:s(O=>{x(O.target.value),t||M(O.target.value,O.target.selectionStart)},"onChange"),onKeyDown:s(O=>{if(!t&&k&&p){let q=B?.length??0;if(O.key==="Escape"){O.preventDefault(),v(null);return}
if(q&&(O.key==="ArrowDown"||O.key==="ArrowUp")){O.preventDefault(),R(H=>(H+(O.key==="ArrowDown"?1:q-1))%q);return}if(q&&(O.key==="Enter"||O.key==="Tab")&&!O.shiftKey){O.preventDefault(),T(B[Math.min(C,
q-1)]);return}}O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent?.isComposing&&(O.preventDefault(),L())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(It,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(It,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!A.length,onClick:L,type:"button",children:[
a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(uy,"BuildComposer");var yC="Quicker replies. Uses more of your plan";function py({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ar(e),l=lr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:wt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...Zi(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(py,"EffortColumn");function fy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],yC]].map(([c,d,u,p],m)=>a("button",{...Zi(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}s(fy,"SpeedBar");var wC=560,vC=500,kC=440;function AC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(AC,"panelArea");function my({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[y,x]=N(!1),[A,w]=Ki(e),S=D(null),k=D(null),v=i?.data,C=ue(()=>Io(v),[v]),R=b?null:v,
E={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=ue(()=>jr(C),[C]),P=Ti(C,E.provider),z=P?.
slug??E.provider,B=!!(v&&E.provider&&!P&&Array.isArray(v.providers)),M=b&&!i?.isError&&!i?.isPending&&!E.model&&C.length>0,T=P?.capabilities?.[E.model]??null,U=Ni(C,A,P?.slug),L=!U.needle&&U.activeTab===
z&&qr(z,T),O=E.model?wt(E.model).name:"Default model",[q,H]=N(null),$=!!(q&&q.width<vC),ie=!!(q&&q.width<kC);ce(()=>{if(!y||!S.current?.getBoundingClientRect){H(null);return}let ne=s(()=>{if(!S.current)
return null;let fe=S.current.getBoundingClientRect().left,{start:ae,end:_,clip:J}=AC(S.current),Z=Math.min(wC,_-ae-24),we=Math.max(ae+12-fe,Math.min(0,_-12-fe-Z));return H(ge=>ge&&ge.left===we&&ge.width===
Z?ge:{left:we,width:Z}),J},"measure"),ee=ne(),re=ee?Kt(ne,ee):null;return window.addEventListener("resize",ne),()=>{re?.(),window.removeEventListener("resize",ne)}},[y]),Bn(y,S,()=>x(!1),{event:"mouse\
down",capture:!1,target:document,preventEscape:!0}),I(()=>{y&&(U.openTab(null),Zs(()=>k.current?.focus?.()))},[y]),I(()=>{o&&x(!0)},[o?.message]);let Y=s(ne=>{x(!1),!m&&(b||ne.model!==E.model||ne.provider!==
z)&&l(As(E.fast,ne),ne)},"choose"),V=s(()=>x(!1),"close");return f("div",{className:M?"cs-b-mp recover":"cs-b-mp",ref:S,children:[M&&f("span",{className:"cs-b-model-warning",children:[a(G,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${B?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),x(!y)},"onClick"),title:E.model?`${E.model} · ${P?.name??E.provider??""}`:"Model and effort",type:"button",children:M?["Choose model"]:[B?a(G,{name:"war\
ning",size:12}):a(on,{className:"cs-b-mp-mark",letters:K.get(P?.slug)??Zd(z),slug:z}),a("span",{className:"cs-b-mp-name",children:B?`${E.provider} is signed out`:O}),B?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),B?null:a("span",{className:"cs-b-mp-effortname",children:Po(E.effort)}),!B&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
G,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,a(G,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${$?" narrow":""}${ie?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(Ri,{browse:U,failed:i?.isError,known:!!v,marks:K,narrow:$,onChoose:Y,onConnect:ks(V),onStar:w,picked:s(ne=>ne.model===E.model&&ne.provider===z,"picked"),providers:C,search:k,stars:A,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(py,{caps:T,disabled:m||h,narrow:$,onEffort:c,shown:E})]}),a(fy,{disabled:m||!!o,fast:E.fast,held:r,narrow:$,
onFast:s(ne=>d(ne,{model:E.model,provider:E.provider}),"onFast"),onManage:ks(V),speed:L})]}):null]})}s(my,"ModelPicker");function hy({ctx:e,stored:t,chat:n,disabled:r}){let o=_o(n?.runtime??null,!!n?.
runtime);return a(my,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Nb(t),"onCancelConfirm"),onConfirm:s(
()=>{vr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{cc(t,{effort:i})},"onEffort"),onFast:s(i=>{cc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{cc(t,{...i,fastOk:qr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(hy,"ChatModelPicker");function af({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(my,{ctx:e,draft:!0,disabled:i,effortLocked:!_i(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(af,"DraftModelPicker");var lf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var gy=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),cf=s((e,t,n="a file")=>r=>{let o=Nt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
SC={music:"music",sound:"sound","music sound":"music and sound"},EC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?SC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),CC={...lf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:EC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${gy(e)} guide`,`Read the ${gy(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:cf("Writing","Wro\
te"),patch:cf("Editing","Edited"),read_file:cf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Nt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Ca=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(lf))t===null&&Ca.add(e);var df=new Set(["rom_build","web_build","web_preview","present_game"]),uf=/\.(png|gif|jpe?g|webp)$/i,
Ct=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Wt(e){let t=Ct(e.name),n=CC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Wt,"stepWords");function by(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(Ct(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(by,"stepDetail");function xy(e,t){return typeof e!="string"||!uf.test(e)?null:Js(e)?e.replace(/^file:\/\//,""):Xs(t,e)}s(xy,"image\
Path");function yy(e,t){return e.state!=="done"||!Ct(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>xy(n,t)).filter(n=>n&&Rr(n)==="Playtest frame")}s(yy,"capturedFrames");function wy(e,t){
let n=[],r=s(o=>{let i=xy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(wy,"stepImages");function Rr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Rr,"assetKind");var KC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function vy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(KC)){let i=o[2].trim().replace(/^file:\/\//,""),l=Js(i)?
i:Xs(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(vy,"replySegments");function Ka(e,t){return e.flatMap(n=>vy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Rr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ka,"replyAssets");function NC({asset:e,line:t,onOpen:n,featured:r}){let o=el(),{state:i,code:l,asset:c}=Xr(e.path,e.version);if(i==="none")return yi?a(yi,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(mo,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(NC,"ReplyImage");var kn=zr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=vy(e.text,t),i=Ka(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(NC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(yi?a(yi,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Gc=Rt(!1),ri=Rt({aside:null,tail:null}),Oc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],ho=Object.fromEntries(Oc),oi=["style","title","cover"],Lc="Approved: ",RC=new RegExp(`^${Lc}(${Oc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),ky=s(e=>RC.test(e),"isApproval");function BC(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(BC,"planStep");var PC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Ay({plan:e,work:t,onWork:n}){let r=Oc.findIndex(([o])=>o===BC(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Oc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(G,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(Ay,"PlanTrack");function MC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(MC,"sections");function Sy({plan:e}){let t=oi.map(
n=>[n,e.approved.includes(n)?PC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...MC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:ho[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Se}`})]})]})}s(Sy,"PlanSheet");function Br(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Br,"deriveTurns");function Na(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.
kind==="tools")for(let R of C.tools){let E=Ct(R.name),K=E==="build_report"&&R.state!=="failed"?R.info?.report??R.report:null;K&&(l=K,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!Ca.has(E)&&
!(E==="clarify"&&d)&&n.push({type:"step",tool:R})}else C.kind==="clarify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?o.push(C):C.kind==="end"&&(i=C);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(C=>C.type!=="text"),m=p===-1||p>=u?u:p,h=Math.max(m,n.slice(0,u).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,u),y=[
...n.slice(m,h),...n.slice(u)].map(C=>C.type==="text"?{type:"note",item:C.item}:C),x=y.filter(C=>C.type==="step").map(C=>C.tool),A=[],w=[];for(let C of x){let R=yy(C,t),E=new Map;for(let K of wy(C,t)){
let P=A.findIndex(M=>M.path===K),z=_C.test(Ct(C.name))&&(P===-1||A[P].looked);P!==-1&&A.splice(P,1);let B={path:K,version:C.id,kind:Rr(K),step:Wt(C)[1],at:C.startedAt??null,looked:z};A.push(B),E.set(K,
B),!R.length&&!z&&B.kind==="Playtest frame"&&w.push(B)}for(let K of R)w.push(E.get(K))}let S=x.filter(C=>df.has(Ct(C.name))),k=S[S.length-1]??null,v=[...x].reverse().find(C=>Ct(C.name)==="present_game"&&
C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:y,steps:x,prompts:r,errors:o,end:i,assets:A,frames:w,built:S.some(
C=>C.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??"The build failed.":null,buildState:ff(pf(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:vp(l?.unfinished,v?.info?.unfinished),
running:x.find(C=>C.state==="running")??null}}s(Na,"turnParts");var TC=new Set(["rom_build","web_build"]);function pf(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)TC.has(
Ct(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(pf,"lastCompile");function ff(e){return e?e.state==="done"?"built":e.state:null}s(ff,"compileState");function Ey(e){return Ct(
e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(Ey,"isGameBuild");function Fc(e){let t=[];return e.forEach((n,r)=>{let o=pf(n),i=ff(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.
items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Ct(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Ct(g.name)==="present_game"&&g.state==="d\
one"&&(c=g.info?.unfinished??null);for(let b of g.state==="failed"?[]:g.info?.images??[])Rr(b)==="Playtest frame"&&(u={path:b,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),
m=ky(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!vp(l?.unfinished,c),buildRef:Ey(o)?o.info?.buildRef??
null:null,resultCall:Ey(o)?o.resultCall??null:null,thumb:u})}),t}s(Fc,"buildHistory");function Cy(e){let t=ff(pf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&df.has(Ct(r.name))))}s(Cy,"turnBuilt");var _C=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function zc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ka(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(zc,"madeAssets");var IC={failed:"error",stopped:"debug-stop",unknown:"question"},DC=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),es=zr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Wt(t),d=t.state==="running",u=by(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(G,{name:IC[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Ct(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(ay,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Ks(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),DC);var OC=[];function Ky(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(es,{assets:OC,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(kn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Ca.has(Ct(l.name))));return o(),n}s(Ky,"workBlo\
cks");var GC=s(e=>e.name===ro&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Ry=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(GC):[]),"spawnSteps"),Uc=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Ny=s((e,t)=>!!Uc(e)&&Uc(e).slice(0,400)===Uc(t).slice(0,400),"sameGoal");function By(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Uc(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(By,"helperOf");function LC(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(C=>C.index===g)??null,y=i?.results.find(C=>C.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,A=c[g]??"",w=s(C=>x?C.id===x:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?Ny(C.goal,A):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&Ny(C.goal,A)),"matc\
hes"),S=b?null:t.find(C=>!n.has(C.id)&&w(C))??null;S&&n.add(S.id);let k=i?nc(o,i,g):null,v={delegationId:u,callId:p,index:g,goal:A};m.push(By(`${e.id}:${g}`,g,A,{found:S,task:k,result:y,id:x,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(LC,"spawnHelpers");function FC(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(FC,"noticedHelper");function zC(e){let t=e.flatMap(Ry).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(zC,"namedIds");function jc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:zC(e),notices:tc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=Ry(d).reverse().map(p=>LC(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>By(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:FC(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
jc,"helperGroups");var UC=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function qc(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&UC(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(qc,"findHelper");function Py(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Py,
"withoutHelperSteps");var jC=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function qC(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return jC.find(([l])=>l.test(i))?.[1]??null}s(qC,"helperProvider");var WC=s(()=>null,"NO\
NE"),Ra=Rt(WC);function Wc(e){let n=_o(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return ue(()=>{let i={model:r,provider:o};return l=>qC(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Wc,"useHelperProviders");var My=s(e=>Xe(Ra)(e),"useHelperProvider");var $c={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Ty({name:e,text:t},n){let r=Wt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Nt(t))?`${r} · ${t}`:r}s(Ty,"toolLine");function _y(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Ty(t,!t.done):t?.text??""}s(_y,"helperLine");function Iy(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Ty(n,t&&r===e.tail.length-1))}s(Iy,"helperTail");function go(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(go,"helperElapsed");function Dy(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>go(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&go(l,t)!=null?l.startedAt+go(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(Dy,"groupElapsed");var si=s(e=>e==null?"":Ks(e),"elapsedWords");function Ba({status:e,model:t=null}){let n=My(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(on,{className:"cs-b-hp-logo",slug:n,fallback:a(G,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Ba,"HelperAvatar");function $C({helper:e,now:t}){let n=go(e,t),r=Iy(e),o=[e.model?["Model",wt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",si(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s($C,"HelperCard");function Oy({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=_y(e),time:c=null}){let[d,u]=N(!1),p=$c[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Ba,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??si(go(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(G,{name:"chevron-right",size:12})})]}),d&&o?a($C,{helper:e,now:t}):null]})}s(Oy,"HelperRow");function HC({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(HC,"Summary");function Gy({helpers:e,stored:t,picked:n=null}){let[r,o]=N(!1),i=e.some(d=>d.status==="working"),l=Cn(i),c=e.
map(d=>a(Oy,{helper:d,now:l,onOpen:s(()=>Sp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Ba,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(HC,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:si(Dy(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(Gy,"HelperGroup");function Ly({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Oy,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Sp(n,e.helper):null,time:Ns(t),title:o})})}s(Ly,"HelperNotice");function Fy({helpers:e,stored:t}){let[n,r]=N(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await dc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(Fy,"HelperWaiting");var zy="buildHelperWidth",Hc=320,Wy=420,Uy=16,jy=s(e=>Number.isInteger(e)&&e>=Hc?e:null,"saved"),qy=s((e,t)=>Math.round(Math.max(Hc,Math.min(e,t-Wy))),"fitWidth");function $y(e){let[t,n]=N(()=>jy(tt(e,
zy))),r=Me((o,i=!0)=>{let l=jy(o);n(l),i&&Pe(e,zy,l)},[]);return[t,r]}s($y,"useHelperWidth");var Hy=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function YC(e){let[t,n]=N({now:null,max:null});return ce(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(Hc,i.clientWidth-Wy);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Kt(l,o,i)},[]),t}s(YC,"useBounds");function Yy({width:e,onWidth:t}){let n=D(null),r=D(null),[o,i]=N(!1),l=YC(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Hc,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?Uy:u.key==="ArrowRight"?-Uy:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=qy(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=qy(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(Yy,"PanelEdge");var VC=2500,QC=10;function JC(e,t,n,r){let[o,i]=N([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<QC;h++){let g=await Bb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!ke(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
VC))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(JC,"useHelperTranscript");function Vy({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Xe(an),l=e?.items,c=e?.helpers,d=ue(()=>Br(
l??[]),[l]),u=ue(()=>qc(jc(d,c),n),[d,c,n]),p=u?.status==="working",m=Cn(p),h=Wc(e),g=JC(t,e?.runtime??null,u?.id??null,p),b=ue(()=>kr(g,p).filter(S=>S.kind!=="user"),[g,p]),y=D(null),x=D(!0);if(ce(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),I(()=>{u||ac()},[u]),!u)return null;let A=$c[u.status],w=si(go(u,m));return a(Ra.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(Yy,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Ba,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${wt(u.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:ac,type:"button",children:a(G,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
S=>{let k=S.currentTarget;x.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Ky(b,i),!p&&u.summary&&!b.some(S=>S.kind==="assistant")?a(kn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Ba,{model:u.model,status:u.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{dc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:ac,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(Vy,"HelperPanel");function Yc(e,t){let n=Xe(an),[r,o]=N(null);return I(()=>{if(!e){o(null);return}let i=!0;return ye(Nm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Yc,"useAssetInfo");function Qy(e,t){let n=Xe(an),r=qu(),[o,i]=N({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(u=>ju(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(Qy,"useImages");var mf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],XC=["Right","Left","Up","Down"],ZC=/^(.*?)\s*\b(right|left|up|down)$/i,Vc=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Jy(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>mf.some(([u])=>u===d.kind)).map(d=>i(Vc(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...mf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(Jy,"pieceSections");function Qc(e){let t=[];for(let n of e){let r=n.name.match(ZC),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(Qc,"spriteStates");var Jc=s(e=>XC.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),ii=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Xy(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(Xy,"livelyState");var Zy=s(e=>mf.find(([t])=>t===e)?.[1]??null,"sectionName");function e0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(e0,"isCurrent");var ts=Rt(()=>{}),t0=[1,2,3,4,6,8,12,16],Xc=s(e=>t0.find(t=>t>e)??16,"zoomIn"),Zc=s(e=>[...t0].reverse().find(t=>t<e)??1,"zoomOut");function n0(e){let[t,n]=N({width:0,height:0});return ce(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Kt(o,r)},[]),t}s(n0,"useBoxSize");function r0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(r0,"fitScale");function o0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(ly,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(o0,"ImageStage");function ai({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=D(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ce(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let b=fo(e,i);l&&(m.globalAlpha=.28,Nr(m,b,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Nr(m,b,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(ai,"SpriteFrameCanvas");function eK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(Zc(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(Xc(e)),"onClick"),type:"button",children:"+"})]})}s(eK,
"ZoomControl");function s0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=D(null);return I(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?Xc(o):Zc(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(G,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(G,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(eK,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}s(s0,"StageViewport");function ns(e=t=>t.parentElement){let t=D(null),[n,r]=N(typeof IntersectionObserver!="function");return I(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(ns,"useInList");function tK({piece:e}){let{asset:t}=jt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Nt(e.path)})}s(tK,"PieceName");function hf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(ti,{asset:e}):null})}s(hf,"PieceThumb");function nK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=ns();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(G,{name:r?"chevron-down":"chevron-right",size:12}):null,a(hf,{near:l||
t,piece:e}),l||t?a(tK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Nt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(nK,"P\
ieceRow");function rK({sprite:e,state:t,position:n}){let r=ii(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(ai,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(rK,"StateRow");function i0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
nK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(rK,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(i0,"PieceList");var gf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],oK=["all","new","noted"],sK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],a0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),l0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function iK(e,t,n){let r=(e||[]).filter(o=>gf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(gf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(iK,"artFilters");function c0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(c0,"artMarks");function aK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:sK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(aK,"ArtRail");function d0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=ns(),l=Xe(ts),c=Vc(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(ti,{asset:c}):null,...c0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(d0,"ArtTile");function lK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=ii(e,Jc(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(ai,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(lK,"StateTile");function cK({asset:e,awake:t}){let n=Xe(ts),r=Vc(e),
[o,i]=N(t);t&&!o&&i(!0);let l=Yc(o?e.path:null,e.modifiedAt),{asset:c}=jt(t?r.path:null,r.version),d=Zo(c?.dataUrl,c),u=l?.sprite??null,p=ue(()=>Qc(_c(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(b=>b.frames.length>1)),h=sf(m,ei(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>a(lK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},b)):a(d0,{asset:e,awake:t})})}s(cK,"SpriteSet");function dK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=ns();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...c0({fresh:n,noted:r})]},"name"),i?a(cK,{asset:e,awake:t},"states"):null]})}s(dK,"SpriteRow");function u0({game:e,notes:t,
since:n}){let r=ni(e?.id,e?.sourceDigest),[o,i]=N("all"),[l,c]=ns(()=>null),d=D(null),u=iK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(aK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:gf.
flatMap(([h,g])=>{let b=u[o].filter(y=>y.kind===h);return b.length?[oK.includes(o)?a("small",{children:g},`h:${h}`):null,...b.map(y=>a(h==="sprite"?dK:d0,m(y),y.path))]:[]})})]}):null]})}s(u0,"ArtCard");function p0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(p0,"Screen");function Vn(e,t=!1){return!!(e?.webExport&&Bl(e)||t&&e?.rom)}s(Vn,"canPlayInBuild");function uK({game:e}){let[t,n]=ur(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(p0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(uK,"PlayScreen");function rs({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(uK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(rs,"PlayCard");var pK={done:"Done",now:"Building",next:"Next"};function fK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Wt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(fK,"doing");function mK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Lo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Vn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Qr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(mK,"Ready");function f0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(mK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:fK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(G,{name:"check",
size:12}):null,a("em",{children:pK[u.state]})]},p))})]})}s(f0,"BuildProgress");var hK={...$i,"D-pad":["←","↑","↓","→"]},gK="ABCDEFGHIJKL",m0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),h0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function bK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:m0(hK[t.button]??[])}),a("td",{children:m0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(bK,"Controls");function xK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),h0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?h0("Controls",a(bK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(xK,"BriefCard");function yK({stage:e,option:t}){return e==="cover"?a(Gt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(yK,"Picture");function wK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:ho[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(yK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:gK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(wK,"OptionsCard");function vK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${ho[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),ho[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(vK,"SkipDialog");function g0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:ho[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(vK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(g0,"ReviewBar");function bf({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(bf,"LevelCard");function b0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(xK,{brief:c}):null:l==="art"?a(u0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(bf,{tuning:c.tuning}):null:c.options?.length?a(wK,{onPick:oi.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(b0,"StageCard");function x0({children:e}){let t=D(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(x0,"PlanTail");var kK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function y0({questions:e,onSend:t}){let[n,r]=N(0),[o,i]=N(()=>e.map(()=>"")),l=D(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(kK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(y0,"QuestionForm");function AK(e,t,n){let r=oi.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${ho[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Lc}${o}. Skip the rest of the reviews and build the\
 game.`:`${Lc}${o}.`}s(AK,"approvalMessage");var SK=150;function EK(e,t,n){let[r,o]=N(null),i=e?JSON.stringify(e):null,l=ue(()=>({key:i,seq:0}),[i]),c=D(null);ce(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=D(""),u=D({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?qn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return I(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},SK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(EK,"usePlan");function w0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=EK(u,p,u&&p?r?.items?.length??0:0),[g,b]=N(!1),[y,x]=N(
null),[A,w]=N({}),S=m?.shown??null;I(()=>{x(null),w({})},[S]),I(()=>{u&&!p&&c()},[p]);let k=m,v=k&&oi.includes(S)?k.cards[S]?.options??[]:[],C=!!(k&&S)&&!p,R=Object.keys(A).length,E=C&&S==="art",K=C&&
S==="level"?k.cards.level?.tuning??[]:null,P=ue(()=>K?.length?a(bf,{tuning:K}):null,[K]),z=k&&C&&!k.building?l0(r?.items):null,B=ue(()=>{if(!k)return null;let U=null;return k.building?U=a(f0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):C&&!(l&&K?.length)&&(U=a(b0,{game:t,notes:A,onPick:x,pick:y,plan:k,since:z})),U?a(x0,{children:U},k.building?"build":S):null},[k,p,k?.building?r:null,e,t,d,
i,C,l,K,A,y,z,S]),M=ue(()=>({aside:P,tail:B}),[P,B]);if(!k)return null;let T=s(async U=>{let L=await qn({action:"approve",...u,pick:y,rest:U,review:k.review,stage:S}).catch(()=>null);L?.ok?o(AK(k,y,U)):
F.notify({kind:"error",message:L?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(y0,{onSend:s(U=>{o(U)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:E?A:null,onNotes:E?w:null,placeholder:C?"Or say what to change…":null,review:C?a(g0,{notes:R,onApprove:s(U=>{T(U)},"onApprove"),onNotes:s(()=>{o(a0(A)),w({})},"onNotes"),plan:k,ready:!v.
length||y!=null}):null,sheet:a(Sy,{plan:k}),track:a(Ay,{onWork:s(()=>b(!g),"onWork"),plan:k,work:g}),quiet:!g,view:M}}s(w0,"usePlanSession");var CK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function xf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(xf,"targetKind");function ed(e,t){let n=xf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":CK[n]??"Part of the screen"}s(ed,"targetLabel");function v0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(v0,"targetRect");function k0(e){let[t,n]=N({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(vt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(vt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(vt.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(vt.MARK_REMOVE,{id:o}),"remove")}}s(k0,"useA\
nnotate");function A0(e){let t=v0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(A0,"markPosition");function KK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${xf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(KK,"markDetail");async function S0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await dr(t,d.image)),!!l())){if(!i()){c(p);return}NK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(S0,"sendMarks");function NK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${ed(p.
name,p.role)}`,image:p.image,detail:KK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Dc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(NK,"attachMarks");function yf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=N(!1),d=D(null),u=D(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return Bn(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),I(()=>{l&&d.current?.querySelector(Os)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):Gl(m,m.currentTarget,Os),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(G,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(G,{name:"check",size:12}):null]},m.id))}):null]})}s(yf,"BarMenu");function Qn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Qn,"BarButton");function E0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:g,onClose:b}){let y=o.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
yf,{icon:"symbol-color",items:o.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:s(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Qn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Qn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:p}),a(Qn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Qn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Qn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(yf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:$r.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:Cl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(x=>{$r.includes(x)?r({scale:x}):x==="ask"?u():h(x)},"onPick")}),a(Qn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Qn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}s(E0,"ControlBar");function C0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Qn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Qn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(C0,"AnnotateBar");function RK({mark:e,onColor:t}){let n=D(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(RK,"Colors");function BK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:ed(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:A0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(RK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(BK,"MarkCard");function K0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(BK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}s(
K0,"AnnotatePanel");var PK=12,N0=s(e=>String(e).trim().toLowerCase(),"keyOf"),MK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},R0={failed:0,untested:1,review:1,todo:2};function TK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:N0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${N0(o.id)}`,text:ua(o),state:MK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>R0[o.state]-R0[i.state])}s(TK,"reportChecks");var wf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function B0(e,t,n={}){
let r=n[t]??wf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of TK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(B0,"checklist");function P0(e,t,n,r){let o=e[t]??wf(),i={...o.ticks};return r?i[n]=!0:delete i[n],T0(
{...e,[t]:{...o,ticks:i}})}s(P0,"withTick");function M0(e,t,n,r){let o=e[t]??wf(),i={...o.ticks};return delete i[n],T0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(M0,"withReport");function T0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,PK).map(n=>[n,e[n]]))}s(T0,"trim");function _0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(_0,"promptFor");function I0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(I0,"messageFor");var D0="playtest",_K=40,O0=s(e=>{let t=e.storage.get(D0,null);return t&&typeof t=="object"?t:{}},"readAll"),Pr=new Map,vf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function G0(e,t,n){for(let[
r,o]of[...Pr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Pr.delete(r),Pr.set(vf(e,t,n,d,u),o))}}s(G0,"bindPlaytest");function IK(e){let t=Pr.get(e)??me({entries:[],sending:!1});return Pr.delete(
e),Pr.set(e,t),Pr.size>6&&Pr.delete(Pr.keys().next().value),t}s(IK,"sessionFor");function DK(e,t,n,r){let o=O0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?P0(i,n,c.key,!0):M0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(D0,Object.fromEntries([...l.slice(-(_K-1)),[t,i]]))}s(DK,"remember");function L0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>IK(o)),{entries:u,sending:p}=oe(d),m=D(!1);I(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,w])=>w).filter(w=>w.text.trim()),g=O0(e)[t.id],
b=ue(()=>B0(r,n,n?g:{}),[r,n,g]),y=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=s((w,S)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);S?v.set(w,S):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),A=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,S=s(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[R,E]of h.entries()){if(!E.image)continue;if(!S())return!1;let{path:K,failure:P}=await dr(t,E.image);if(!K)return F.notify({kind:"warning",message:"Could not attach frame: "+P}),!1;let z="F\
rame "+(R+1);k.push({path:K,name:z,image:E.image,detail:z+" for item "+(R+1)+": "+K})}if(!S())return!1;let v=I0(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&DK(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:b,pending:y,update:x,drafts:new Map(u),sending:p,send:A}}s(L0,"usePlaytest");var Pa=s((e,t)=>({x:Math.max(0,Math.min(Oo-1,Math.floor(e))),y:Math.max(0,Math.min(Sn-1,Math.floor(t)))}),"position");function kf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Oo*100+"%",top:(e.y+.5)/Sn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(kf,"Pin");function F0({capture:e,cancel:t}){let[n,r]=N(e.pin),o=D(null);return I(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??Pa(80,72);r(Pa(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Pa(80,72):Pa(Oo*(c.clientX-d.left)/d.width,Sn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(kf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Pa(80,72)),children:[a(G,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(F0,"PinEditor");var Jn={key:null,text:"Report issue"},z0={text:"",image:"",pin:null},OK=s(e=>e.state!=="done"&&e.state!=="reported","available");function U0({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(kf,{point:e.pin})]}):null}s(U0,"Thumbnail");function GK({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(je,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(U0,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Jn),children:a(G,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(G,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(G,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(G,{name:"send",size:14}),
"Send feedback"]})]})]})}s(GK,"Review");function LK({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(OK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(G,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(LK,"CheckList");function j0(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:b,update:y,send:x,sending:A}=L0(e),[w,S]=N("question"),[k,v]=N(null),[C,R]=N(!1),E=D(null),[K,P]=N(!1),z=D(null),B=D(null),M=b.filter(de=>!h.get(de.key)?.text.trim()),T=k??M[0]??
b[0]??Jn,U=T===Jn,L=h.get(T.key)??z0,O=U?{text:Jn.text,replies:[]}:_0(T,o),q=w==="review"&&m.length>0,H=w==="list"||!q&&!k&&!b.length&&g.length>0,$=b.findIndex(de=>de.key===T.key),ie=!C&&!U&&b.slice($+
1).find(de=>!h.get(de.key)?.text.trim()),Y=m.length,V=A||K,ne=c&&U&&!H&&!q;ce(()=>{ne&&(E.current=h.get(null))},[ne]);let ee=s((de,pe=!1)=>{v(de),R(pe),S("question"),d(!0)},"select"),re=s(()=>{S("revi\
ew"),d(!0)},"showReview"),fe=s(de=>{v(T);let pe={item:U?null:T,question:O.text,...L,...de},Ge=pe.choice==="Other"?"":pe.choice;pe.text=[Ge,pe.note?.trim()].filter(Boolean).join(" · "),y(T.key,pe)},"c\
hange"),ae=s(()=>{ie?ee(ie):Y?re():(v(null),d(!1))},"next"),_=s(async(de,pe=T)=>{let Ge=u.current,Ye=h.get(pe.key);P(!0);try{let $e=de&&Ye?.image||await t.snap();if(!Ge||u.current!==Ge)return;if(!$e){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Ve=s(te=>y(pe.key,{...z0,item:pe===Jn?null:pe,question:pe===Jn?Jn.text:O.text,...Ye,image:$e,pin:te}),"apply");v(pe),
de?l({image:$e,pin:Ye?.pin,apply:Ve}):Ve(null)}finally{P(!1)}},"capture"),J=s(()=>{ee(Jn),n&&!h.get(null)?.image&&_(!1,Jn)},"reportIssue"),Z=s(()=>{y(null,E.current),v(null),C?re():d(!1)},"cancelIssue"),
we=s(async()=>{await x()&&(v(null),S("question"),d(!1))},"submit");I(()=>{if(!c||!B.current)return;let de=B.current,pe=de.closest(".cs-ip"),Ge=de.closest(".cs-b-tx"),Ye=pe.offsetHeight;return Kt($e=>{
let Ve=pe.offsetHeight-Ye;if(Ye=pe.offsetHeight,!$e.some(te=>te.target===de)){if(Ve<=0)return;let te=de.getBoundingClientRect(),be=Ge.getBoundingClientRect();if(te.top-Ve>=be.bottom||te.bottom-Ve<=be.
top)return}de.scrollIntoView?.({block:"nearest"})},de,pe)},[c]);let ge=U||L.choice==="Other"||L.addNote||L.image||C;I(()=>{c&&ge&&!V&&!q&&!H&&z.current?.focus()},[c,ge,V,q,H,T.key]);let We=Y?f("button",
{type:"button",className:"cs-b-link",onClick:re,children:[a(G,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ee(null),children:[a(G,{name:"checklist",size:14}),"Playtest",M.length?a("span",{className:"cs-pt-badge",children:M.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),We,f("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:J,children:[a(G,{name:"flag",size:14}),"Report issue"]})]});
let he=s(()=>{M.length?ee(M[0]):g.length?S("list"):d(!1)},"back"),Ae=s(de=>{y(de.item?.key??null,null),Y===1&&ee(de.item??Jn)},"remove");return f("fieldset",{ref:B,className:"cs-pt-panel",disabled:V,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":H?"All checks":U?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!H&&!q&&$>=0?f("span",{className:"cs-pt-progress",children:[$+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!q&&!H&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>S("list"),children:["All checks (",g.length,")"]}):null,q?null:We,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(G,{name:"\
chevron-down",size:14})})]}),q?a(GK,{answers:m,edit:de=>ee(de,!0),remove:Ae,send:we,enabled:p,back:he}):H?a(LK,{items:g,choose:de=>ee(de)}):f(je,{children:[U?null:f(je,{children:[a("div",{className:"c\
s-pt-question",children:O.text}),a("div",{className:"cs-pt-row",children:[...O.replies,"Other"].map((de,pe)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===de,onClick:()=>fe(
{choice:de,outcome:de==="Other"?null:pe===0?"works":"issue"}),children:de},de))})]}),ge?f("div",{className:"cs-pt-entry",children:[a(U0,{answer:L}),a("textarea",{ref:z,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:de=>fe({note:de.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>fe({image:"",pin:null}),children:a(G,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
_(!0)},children:[a(G,{name:"location",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{_(!1)},
children:a(G,{name:"device-camera",size:14})}),!ge&&L.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>fe({addNote:!0}),children:[a(G,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),U?a("button",{type:"button",className:"cs-ip-btn",onClick:Z,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Cle\
ar"}):a("button",{type:"button",className:"cs-ip-btn",onClick:ae,children:"Skip"}),L.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:ae,children:[ie?"Save & next":"Review",a(G,
{name:"arrow-right",size:14})]}):null]})]})]})}s(j0,"PlaytestPanel");var FK=["Left","Up","Down","Right"],zK=["A","B","Start","Select"];function UK(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of FK){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===$i[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...zK.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(UK,"rows");function q0({controls:e,bindings:t=$i,frameRef:n,active:r,stacked:o}){
let[i,l]=N([]);return I(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Ut.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Ut.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(G,{name:"record-keys",size:16}),"PC controls"]}),UK(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(q0,"PcControls");async function jK({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await dr(e,n);o()&&(i?Dc(t,[{key:i,path:i,name:"this frame"}],r):(qs(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(jK,"attachFrame");async function W0({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await jK({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(W0,"askAboutMoment");var qK=300,WK=220,$0=176,Af=16,$K=40,HK=760,YK=.74;function VK(e,t,n){let[r,o]=N({width:0,height:Sn});return ce(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:YK));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*Af-$K,y=Math.min(m,3*Sn);m=Math.max(y,Math.min(b,4*Sn))}o({width:i.clientWidth,height:m})},"measure"),p=Kt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(VK,"useRoom");function QK(e){let[t,n]=N(!1);return I(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(QK,"useFullScreen");function li({ctx:e,game:t,stored:n,note:r,report:o,build:i,onSend:l,onClose:c,
onFrame:d}){let u=`build:${t.id}`,p=oe(zt),m=p===u,h=Xe(fl);I(()=>{(p===null||p==="page")&&Ot(u)},[p,u]),I(()=>()=>gn(u),[u]);let[g,b]=N(0),[y,x]=Fi(e),A=h(),w=Xe(Is)&&A,{key:S,canUseBackend:k}=Xe(fr),
{player:v,opened:C}=zo({scope:"build",id:t.id,reload:g,game:t,queryFn:ml(t.id,h),enabled:m,canRequest:A,followBuild:!0,target:S}),R=D(null),E=D(null),K=Me(Ue=>{E.current=Ue,d(Ue)},[d]),P=D(null),z=`${C}\
:${v.data?.buildId??v.data?.romSha256}`,B=m&&v.data?.url?`${z}:${v.data.url}`:null,M=D([]);I(()=>{let Ue=M.current.filter(le=>le.frame===E.current);if(M.current=w?[]:Ue,w)for(let le of Ue)le.submit()},
[B,w]);let[T,U]=N(null),L=T&&T.frame===B&&m?T:null,O=Fn({ctx:e,frameKey:B,frameRef:E,scopeRef:R,visible:m&&!L}),q=k0(O),{aside:H}=Xe(ri),[$,ie]=N(()=>!H&&y.panel),[Y,V]=N(!1),ne=$&&!L&&!q.active,ee=VK(
R,ne,y.view),re=QK(P),fe=!!H&&!q.active&&!$,ae=ee.width<(q.active?HK:$0+320+2*Af),_=vf(S,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),J=D(y.panel);I(()=>{J.current!==y.panel&&(J.current=y.panel,ie(
y.panel))},[y.panel]),I(()=>U(null),[B,_]),I(()=>{if(!q.active)return;let Ue=s(le=>{le.key==="Escape"&&!le.target?.closest?.("textarea, input")&&q.cancel()},"escape");return window.addEventListener("k\
eydown",Ue),()=>window.removeEventListener("keydown",Ue)},[q.active]);let Z=v.data?.skins??[],we=D(null),ge=s(Ue=>Z.some(le=>le.id===Ue),"has"),We=we.current?.frame===B?we.current.id:null,he=ge(y.finish)?
y.finish:We??v.data?.skin??"";ge(he)&&(we.current={frame:B,id:he});let Ae=ue(()=>`view=${y.view}&color=${he}`,[B]),de=!!v.data?.url&&O.frame.ready,pe=s(()=>{O.send(vt.VIEW,{view:y.view}),O.send(vt.FINISH,
{id:he})},"sync");I(()=>{de&&pe()},[de,y.view,he]);let Ge=ae?0:fe?WK:q.active?qK:$0,Ye=re?{width:screen.width,height:screen.height}:{width:Math.max(160,ee.width-Ge-2*Af),height:Math.max(Sn,ee.height)},
$e=Wh(y.view,y.scale,Ye);I(()=>{fe&&R.current?.scrollIntoView?.({block:"end"})},[fe,$e.height]);let Ve={onAsk:s(()=>{W0({bridge:O,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:q.start,onShot:s(
()=>O.press("screenshot"),"onShot")},te=s(async()=>{let Ue=E.current;if(Ue){V(!0);try{await S0({bridge:O,build:i?.n??null,game:t,notes:q.notes,stored:n,canUseBackend:k,sameFrame:s(()=>E.current===Ue,"\
sameFrame"),defer:s(le=>M.current.push({frame:Ue,submit:le}),"defer")})}finally{V(!1)}}},"done"),be=a(q0,{controls:t.card?.controls,bindings:O.frame.buttons,frameRef:E,active:de&&!L&&!O.frame.paused,stacked:ne&&
!ae},z),De=q.active?a(K0,{annotate:q,layout:ae?"tabs":"side"}):fe?f("div",{className:"cs-ip-aside",children:[be,H]}):be,Te=v.data?.url&&a(j0,{bridge:O,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&de,frameRef:E,
game:t,note:r,onSend:l,open:$,ready:de,report:o,sessionKey:_,setOpen:ie,onPin:s(Ue=>U({...Ue,frame:B}),"onPin")},_),_e=q.active?a(C0,{busy:Y,count:q.marks.length,onCancel:q.cancel,onDone:s(()=>{te()},
"onDone"),title:t.title}):a(E0,{...Ve,fits:$e.fits,finish:he,frame:O.frame,build:i?.n,onClose:c,onFull:s(()=>{P.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(Ue=>Ue==="restart"?O.
press("restart"):O.press("record-video"),"onMore"),prefs:y,ready:de,setPrefs:x,skins:Z,title:t.title}),rt=m?f("div",{className:L?"cs-ip-stage marking":"cs-ip-stage",children:[a(Nn,{game:t,onRefresh:s(
()=>b(Ue=>Ue+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":y.view,inert:L?!0:void 0,ref:P,children:a("div",{className:"cs-ip-fit",style:{width:`${$e.
width}px`,height:`${$e.height}px`},children:a(Rn,{ctx:e,frameKey:z,frameRef:K,game:t,player:v,query:Ae,ready:de,visible:!0})})}),L?a(F0,{capture:L,cancel:s(()=>U(null),"cancel")}):null]}):a(pr,{onBring:s(
()=>Ot(u),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ae?" narrow":""}${ne?" testing":""}`,ref:R,children:[L?null:_e,f("div",{className:"\
cs-ip-body",children:[rt,ae?null:De]}),ae?De:null,a("div",{hidden:!!(L||q.active||!m),children:Te})]})}s(li,"InlinePlayer");var JK=new Set(["project_create","project_create_blank","project_select"]);function H0(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(JK.has(Ct(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(H0,"rootOf");var td=/\s*\((recommended|suggested)\)\s*$/i;function XK({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=N({}),[l,c]=N({}),[d,u]=N(!1),p=r.every(b=>o[b.qid]),m=s((b,y)=>i(x=>({...x,[b]:y})),"pick"),h=D(null);I(()=>{let b=s(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let A=Number(y.key),w=r.find(k=>!o[k.qid])??r[r.length-1],S=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=S.length&&(y.preventDefault(),m(w.qid,S[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[o]);let g=s(async()=>{u(!0);try{await Mp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,A)=>{let w=td.test(x),S=x.replace(td,"");return f("button",{"aria-pressed":o[b.qid]===x,className:"\
cs-b-choice",onClick:s(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:S}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(x=>{let A=x.target.value;c(w=>({...w,[b.qid]:A})),m(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(j,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(XK,"BuildQuestions");function Y0({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ma[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Mp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ma[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(XK,{item:t,stored:e})]})}s(Y0,"BuildPromptCard");function V0({chat:e,onStop:t}){let n=Cn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Se} is ${Wt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ui(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>$n(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(V0,"BuildStatus");var ZK=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Q0(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(Q0,"firstVisibleTurn");function J0(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(ZK)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(J0,"placeFromTurns");function X0(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return J0(r,Q0(r,t),t,n)}s(X0,"readingPlace");var Ma=new Map;function Z0(e,t,n){if(n)return Ma.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=Q0(i,r);return e&&l?Ma.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Ma.delete(e),J0(i,l,r,o)}s(Z0,"trackScrollPlace");function Sf(e,t,n){let r=t.findIndex(o=>o.key===Ma.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Sf,"placeLimit");function ew(e,t){let n=Ma.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(ew,"returnToPlace");function tw(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(tw,"firstSend");function nw(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(nw,"settleEntries");var eN={added:"+",changed:"~",removed:"−"};function rw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(Js(r)?r:Xs(t,r));return o?{path:o,version:n,kind:Rr(o),step:e.text}:null}s(rw,"changeImage");
function ow(e,t){let n=zc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:rw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&uf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Nt(p),unlisted:!0,image:rw({asset:p,text:Nt(p)},t,c)}))],edited:l,primary:i}}s(ow,"buildCardArt");function tN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Xr(t?e:null,c),p=Xr(e,d),m=Xe(an),[h,g]=N(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
x=s(async()=>{g("busy");try{let S=await ye(Rm,{path:e,root:m,version:u.asset.versionId},2e4);if(!S?.ok)throw new Error(S?.error??"It could not be put back.");Il(e,S.path),g("undone")}catch(S){g(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${ke(S).message}`})}},"undo"),A=s((S,k,v)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(C=>i?.({path:e,version:v?d:c,kind:Rr(e),step:k},C.currentTarget),"onClick"),type:"button",children:a(mo,{loaded:S})}),"side"),w=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(p.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{x()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Nt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(tN,"BeforeAfter");function sw({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:eN[e.kind]??"~"}),e.image?a(Ea,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(sw,"ChangeRow");function nN({change:e,onOpen:t}){let{state:n}=Xr(e.image.path,
e.image.version);return n==="none"?null:a(sw,{change:e,onOpen:t})}s(nN,"UnlistedRow");function rN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?nN:
sw,{change:n,onOpen:t},r))})}s(rN,"ChangeList");function iw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}s(iw,"Mark");function Ef({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(iw,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Ef,"Lines");function ci({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(ci,"Section");function aw({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:g}){let[b,y]=N(!1),x=o?.state==="failed",{changes:A,edited:w}=e,{tested:S,failed:k,untested:v}=bb(l),C=l?.notes??
[],R=l?.difficulty,E=i.unfinished,K=x?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Nt(t):"Done"),P=l?.summary,z=[...new Set([t,...w])].filter(Boolean),B=[[S.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([L])=>L),M=P||A.length||B.length||R||E||n,T=z.map(L=>a(tN,
{actions:d&&!p,alone:!o&&L===t,from:i.startedAt,onOpen:m,onSend:h,path:L,to:i.endedAt},L)),U=u&&!x;return f("div",{className:x?"cs-b-bc bad":U?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
x?null:r,...U?T:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:U?K:void 0,children:K}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Ns(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,E?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...U?[]:T,B.length?a("ul",{className:"cs-b-bc-counts",
children:B.map(([L,O,q,H])=>f("li",{children:[a(iw,{icon:O,tone:q}),a("b",{children:L}),a("span",{children:H})]},H))}):null,x&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,M?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!b),"onClick"),type:"button",children:["Details",a(G,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[P?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:P}):null,E?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].
filter(Boolean).map((L,O)=>a("p",{children:L},O))]}):null,A.length?a(ci,{heading:A.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(rN,{changes:A,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,S.length?a(ci,{heading:"Play-tested",wide:!0,children:a(Ef,{icon:"check",lines:S,tone:"ok"})}):null,k.length?a(ci,{heading:"Failed",wide:!0,children:a(Ef,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(ci,{heading:"Not tested",children:a(Ef,{icon:"circle-large",lines:v,one:!0})}):null,C.length?a(ci,{heading:"You might notice",children:C.map((L,O)=>a("p",{children:L},
O))}):null,R?a(ci,{heading:"Difficulty",children:a("p",{children:R})}):null]}):null]})}s(aw,"BuildCard");function lw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>qs(e,n),"onClick"),type:"button",children:n},n))})}s(lw,"NextSteps");function cw({frames:e,onOpen:t}){let[n,r]=N(0),[o,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=jt(c.path,c.version),u=l===e.length-1;return I(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Ea,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(G,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(cw,"FrameReplay");var oN="800px 0px",dw=new WeakMap;function sN(e,t){let n=e.closest(".cs-b-tx"),r=dw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:oN})},dw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(sN,"whenNear");function uw(){let e=D(null),[t,n]=N(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:sN(e.current,()=>n(!0)),[t]),[e,t]}s(uw,"useNearView");var Cf=new Map;function pw(e,t){let[n,r]=N(()=>e!=null&&Cf.has(e)?Cf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Cf.set(e,c),c}),"set")]}s(pw,"useKeptState");var iN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function fw(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
iN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(fw,"useFoldBody");var nd="cs-b-fold";function aN({text:e}){let t=D(null),[n,r]=N(!1),[o,i]=N(!1),l=D(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ce(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ce(()=>Kt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(nd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(aN,"Thought");function rd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(G,{name:t?"thinking":"comment",size:12})}),t?a(aN,{text:e.text.trim()}):
a(kn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(rd,"Said");function lN({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(td,"")},r))}):null]})}s(lN,"Answered");function os({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ui(e-t):""}),n]})}s(os,
"TraceRow");function cN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ti,{asset:n})},`${n.path}\
#${n.version}`))})}s(cN,"AssetStack");function Ta({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=el(),[p,m]=pw(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=fw(h&&e.entries.length>0),b=D(null),y=D(!1);ce(()=>{let K=b.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,b.current.focus()),K&&(K.inert=!h)},[h]);let x=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(G,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),S=n&&r?Ks(r-n):null,k=t?e.running?Wt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",C=new Map;for(let K of e.assets){let P=C.get(K.version)??
[];P.push(K),C.set(K.version,P)}let R=zc(e,i),E=g.drawn?e.entries.map((K,P)=>K.type==="step"?a(os,{at:K.tool.startedAt,since:n,children:a(es,{assets:C.get(K.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${P}`):a(os,{at:K.item.at,since:n,children:K.type==="asked"?a(lN,{item:K.item}):a(rd,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${P}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Rs,{since:n})}):S?a("span",{className:"cs-b-dur",children:S}):null,a(G,{name:h?"chevron-down":"chevron-right",size:12})]}),R.length&&!h?f("button",{"aria-la\
bel":`See the ${R.length===1?"picture":`${R.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(R[0],K.currentTarget),"onClick"),type:"button",children:[a(cN,{assets:R}),a("\
span",{children:`${R.length} ${R.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:E})})}):null]})}s(Ta,"Worked");function mw({user:e,notice:t=null,stored:n}){return e.notice?a(Ly,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Tc,{item:r},no(r)))}):null,a("span",{children:e.text})]})}s(mw,"UserMessage");function dN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:A,helpers:w=null,pickedHelper:S=null}){let k=w?.helpers??[],v=Py(Na(e,d),w?.stepIds??
[]),C=k.filter(he=>he.status==="working"&&(he.waited||!t)),R=e.user,E=v.end,K=E?.at??null,P=t||e.items.length>0,z=R?.at??E?.startedAt??null,B=Xe(Gc),M=t||!B&&v.entries.length>0,T=E?.status==="complete"&&
l?.state==="failed"?"error":E?.status??null,U=v.report,L=!t&&(l||U),O=t?null:ow(v,d),q=l?.state==="failed"?null:O?.primary,H=v.frames,$=H.at(-1)??null,ie=[...v.assets];for(let he of[...H,...Ka(v.replies,
d),...O?.changes.map(Ae=>Ae.image)??[]])he&&!ie.some(Ae=>Ae.path===he.path&&Ae.version===he.version)&&ie.push(he);let Y=D(null);Y.current=ie;let V=Me((he,Ae)=>{let de=Y.current,pe=de.findIndex(Ge=>Ge.
path===he.path&&Ge.version===he.version);pe===-1?y([...de,he],de.length,Ae):y(de,pe,Ae)},[y]),ne=m&&!o,[ee,re]=uw(),fe=!t&&l?.state!=="failed"&&!q&&$?a(cw,{frames:H,onOpen:V}):null,ae=q?l?[]:[q]:fe?H.
map(he=>he.path):[],_=null,J=null;i&&c&&(o?J=L?a("span",{children:`Playable again when ${Se} finishes`}):null:ne?_=a(li,{onSend:x,build:l,ctx:u,game:c,note:v.note,onClose:g,onFrame:b,report:U,stored:p},
`player:${c.id}`):Vn(c)?_=a(rs,{game:c,onPlay:h,state:"ready"}):_=a(rs,{game:c,state:"unplayable"}));let Z=ne||L||q?null:_,we=L||q?a(aw,{art:O,primary:q,replay:fe,play:ne?null:_,at:K,build:l,chatBusy:o,
isLast:A,line:!!l&&!i,onOpenAsset:V,onSend:x,parts:{...v,startedAt:z??null,endedAt:E?.at??null},playLabel:J,report:U}):fe,ge=v.outro.map((he,Ae)=>a(kn,{item:he,featuredPaths:ae,onOpenAsset:V,root:d},`\
o${Ae}`)),We=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ee,children:[R?a(mw,{notice:w?.notice,stored:p,user:R}):null,...e.items.filter(he=>he.kind==="user"&&he.followup).
map((he,Ae)=>a(mw,{user:he},he.submission??`followup${Ae}`)),P?f("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${wt(
R.model).name}${R.effort?` · ${Po(R.effort)}`:""}`}):null,...v.intro.map((he,Ae)=>a(kn,{item:he,featuredPaths:ae,onOpenAsset:V,root:d},`i${Ae}`)),M?a(Ta,{endedAt:E?.at??null,folded:B,foldKey:p&&`${p}\
:${e.key}`,live:t,onOpenAsset:V,parts:v,root:d,startedAt:z??n??(t?Date.now():null),status:T},"worked"):null,k.length?a(Gy,{helpers:k,picked:S,stored:p},"helpers"):null,C.length?a(Fy,{helpers:C,stored:p},
"waiting"):null,...ge,we,ne?_:null,Z&&v.note?f("div",{className:"cs-b-bc",children:[Z,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):Z,...v.errors.map(
(he,Ae)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:he.
text}),A&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(he.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Ur(/api key/i.
test(he.text)?"keys":"accounts",void 0,tn())),"onClick"),children:"Reconnect provider"}),A&&!o&&he.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>x(he.resend.text,he.resend.shown,he.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Ae}`)),v.buildFailed&&!t&&!L?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(G,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),A&&!o?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>x("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,E?.status==="interrupted"&&A&&!o?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!o&&!t?a(lw,{stored:p,suggestions:U?.suggestions}):null]}):null]});return a(zu.Provider,{value:!re,children:We})}s(dN,"TurnView");var uN=s((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),hw=zr(dN,(e,t)=>uN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var di=40,gw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function bw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=Xe(ri),b=t?.items??[],y=!!t?.busy,x=ue(()=>Br(b,y),[b,y]),A=D(new Map),w=ue(()=>{let _=new Map;for(let J of Fc(x)){let Z=JSON.stringify(J),we=A.current.get(J.key),ge=we&&we.sig===
Z?we.build:J;A.current.set(J.key,{sig:Z,build:ge}),_.set(J.index,ge)}return _},[x]),S=D(new Map),k=ue(()=>{let _=new Map;for(let[J,Z]of jc(x,t?.helpers)){let we=JSON.stringify(Z),ge=S.current.get(J);S.
current.set(J,ge&&ge.sig===we?ge:{sig:we,bundle:Z}),_.set(J,S.current.get(J).bundle)}return _},[x,t?.helpers]),v=oe(Ws),C=ue(()=>v?.stored===r?qc(k,v):null,[k,v,r]),R=Xe(an),E=D(null),K=D(!0),[P,z]=N(
!1),[B,M]=N(()=>Sf(r,x,di)??di),T=D(!1);ce(()=>{let _=Sf(r,x,di);T.current=_!==null,K.current=_===null,M(_??di),z(_!==null)},[r]),ce(()=>{tw(b)||nw(E.current)},[r,B]);let U=D(null);ce(()=>{let _=E.current;
_&&(T.current?(T.current=!1,ew(r,_),O()):U.current!=null?(_.scrollTop=_.scrollHeight-U.current,U.current=null):K.current?_.scrollTop=_.scrollHeight:z(!0))},[b,t?.queued,B]);let L=D(null),O=s(()=>{L.current=
X0(E.current)},"noteReading");I(()=>{let _=E.current,J=_?.firstElementChild;if(!J||typeof ResizeObserver!="function")return;let Z=new ResizeObserver(()=>{let ge=L.current;U.current==null&&(K.current?_.
scrollTop=_.scrollHeight:ge?.node.isConnected&&(_.scrollTop+=ge.node.getBoundingClientRect().top-_.getBoundingClientRect().top-ge.offset,K.current=!!ge.closing&&gw(_),z(We=>We&&!K.current)))}),we=s(ge=>{
K.current=!1,L.current={...ge.detail,node:ge.target,offset:ge.target.getBoundingClientRect().top-_.getBoundingClientRect().top}},"hold");return Z.observe(J),_.addEventListener(nd,we),()=>{Z.disconnect(),
_.removeEventListener(nd,we)}},[r]);let q=s(()=>{let _=E.current;_&&(K.current=gw(_),L.current=Z0(r,_,K.current),K.current&&P&&z(!1))},"onScroll"),H=s(()=>{let _=E.current;K.current=!0,z(!1),_?.scrollTo?.(
{behavior:"smooth",top:_.scrollHeight})},"jump"),[$,ie]=N(null);I(()=>{if(!m)return;let _=x.findIndex(Z=>Z.key===m.key);if(_===-1)return;if(_<x.length-B){M(x.length-_);return}let J=E.current?.querySelector?.(
`[data-turn="${m.key}"]`);J&&(h(null),K.current=!1,J.scrollIntoView?.({block:"start"}),O(),ie({node:J}))},[m,B,x,h]),I(()=>{if(!$)return;let{node:_}=$;_.setAttribute("data-flash","true");let J=setTimeout(
()=>_.removeAttribute("data-flash"),1600);return()=>{clearTimeout(J),_.removeAttribute("data-flash")}},[$]);let Y=Xe(ts),V=Me((_,J,Z)=>Y({assets:_,index:J,opener:Z}),[Y]),ne=ue(()=>{for(let _=x.length-
1;_>=0;_-=1)if(Cy(x[_]))return _;return-1},[x]),ee=Math.max(0,x.length-B),re=x.length-1,fe=ue(()=>{let _=[],J=null;return x.forEach((Z,we)=>{_[we]=J,Z.user?.model&&(J={model:Z.user.model,effort:Z.user.
effort??""})}),_},[x]),ae=Wc(t);return a(Ra.Provider,{value:ae,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:E,children:f("div",{className:"cs-b-col",
children:[ee>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let _=E.current;U.current=_?_.scrollHeight-_.scrollTop:null,M(J=>J+di)},"onClick"),size:"sm",variant:"ghost",children:`Sho\
w ${Math.min(ee,di)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(ee).map((_,J)=>{let Z=ee+J;return a(hw,{build:w.get(Z)??null,chatBusy:y,ctx:e,game:Z===ne?o:null,isLast:Z===re,helpers:k.
get(_.key)??null,pickedHelper:k.get(_.key)?.helpers.includes(C)?C:null,latestBuild:Z===ne,live:y&&Z===re,turnStartedAt:y&&Z===re?t?.turnStartedAt??null:null,previousModel:fe[Z]??null,onClosePlayer:c,onFrame:d,
onOpenAsset:V,onPlay:l,onSend:u,playerOpen:Z===ne&&i,root:R,stored:r,turn:_},_.key)}),n,...Rp(t).map((_,J)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:_.text})]},`q${J}`)),t?.lost?.length&&!y?a(pN,{chat:t,stored:r},"lost"):null,ne===-1&&
(i||Vn(o))&&x.length&&!y?a("div",{className:"cs-b-her",children:i?a(li,{onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(rs,{game:o,onPlay:l,state:"ready"})}):null,g.tail]})}),
P?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(bw,"Transcript");function pN({chat:e,stored:t}){let n=Rp(e).length,r=Xi();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),a("b",{children:`${Se} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:s(
()=>{jb(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(pN,"LostTurnCard");function xw({state:e,mountedGame:t,leave:n},r,o,i){let l=r?.id,{key:c}=Xe(fr),d=oe(t),u=Me(k=>t.set(k?l:null),[t,l]),{openFor:p,since:m,capture:h}=oe(e),g=oe(m),b=oe(Do),y=b[l],x=y?.fromHistory?y:null;
I(()=>{h()},[h,x]),I(()=>{if(!l||o?.busy||o?.opening)return;let k=e.get(),v=y&&y.seq>(k.seen[l]?.seq??0),C=k.startedChat&&[y?.sessionId,y?.conversationId].some(E=>E===k.startedChat||un.get(E)===k.startedChat),
R=Number.isFinite(y?.t)?typeof g=="number"&&y.t>g:!x&&g!==void 0;k.since===m&&v&&(C||R)&&e.set({...k,openFor:l,seen:b})},[e,l,b,y,x,m,g,o?.busy,o?.opening]);let A=g!==void 0,w=i&&!o?.busy&&!o?.opening&&
!o?.missing&&!o?.failure;return{playerOpen:!!(A&&w&&l&&p===l&&Vn(r,d===l)),onBound:s(k=>G0(c,l,k),"onBound"),onFrame:u,onPlay:Me(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Do.get()})),"onClosePlayer")}}s(xw,"useInlinePlayer");function yw(e,t,n){let[r]=N(()=>t!==null?t:tt(e,Vr(e,"buildSelected"),"new")||"new"),o=t??r;return I(()=>{if(t===null){n(o);return}Pe(e,Vr(e,"buildSelected"),t)},[e,n,o,t]),o}s(yw,"useBuildSelection");function ww({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=oe(Le),g=oe(so),[b,y]=N({
bound:{},released:{}}),x=yw(n,p,c),A=ue(()=>r.map(te=>{let be=te.session&&b.released[te.id]!==te.session.storedId?te.session:null,De=b.bound[te.id],Te=be?.storedId,_e=(!Te||Te===De?.replaces?De?.stored:
null)??Te??null;return{...te,session:be,title:te.displayTitle||te.title,buildSession:_e}}),[r,b.bound,b.released]),w=ue(()=>[...Array.isArray(d)?d:[],...i.filter(te=>!(d??[]).some(be=>be.storedId===te.
storedId))].filter(te=>!A.some(be=>be.buildSession===te.storedId)),[d,i,A]),S=x.startsWith("pending:")?x.slice(8):null,k=S?A.find(te=>te.buildSession===S):null;I(()=>{k&&c(k.id)},[k?.id]),I(()=>{w.some(
te=>h[te.storedId]?.busy===!1)&&l()},[w.map(te=>h[te.storedId]?.busy).join(",")]);let v=k??A.find(te=>te.id===x)??null,C=w.find(te=>te.storedId===S)??null,R=x!=="new"&&!v&&!C,E=o&&R&&!S&&m.includes(x),
K=o&&R&&(S?!h[S]?.busy:!E),P=R&&(!o||!S),z=s(te=>{e&&u.choose(te===x?null:()=>c(te))},"select");I(()=>{K&&z("new")},[K,x]),I(()=>(sc.set(v?.id??null),()=>sc.set(null)),[v?.id]);let B=!!(v?.session&&v.
session.thisProfile===!1),M=B?null:v?.buildSession??C?.storedId??null,T=M?h[M]:null,[U,L]=N({}),O=v&&M&&U[v.id]===M?M:null,q=!!(v&&!B&&(!M||O));I(()=>{L(te=>{let be=Object.entries(te).filter(([De,Te])=>A.
some(_e=>_e.id===De&&_e.buildSession===Te));return be.length===Object.keys(te).length?te:Object.fromEntries(be)})},[A]);let[H,$,ie]=wl(n,x==="new"||q),Y=g.has(v?.id),V=!!(T?.opening||M&&!q&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted);I(()=>{M&&T?.runtime&&Gb(M,T.runtime)},[M]),I(()=>{!M||T?.runtime||T?.opening||T?.failure||T?.deleted||(v?.session?.storedId===M&&v.session.exists===!1?Fe(M,te=>te.
missing?te:{...te,missing:!0}):hc(M,v?.id))},[M,T?.runtime]),I(()=>{M&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&Fe(M,te=>({...te,seenAt:Date.now()}))},[M,T?.lastCompleteAt,T?.busy]);let ne=xw(
u,v,T,!P&&!B),ee=s(()=>Pt()?(F.notify({kind:"warning",message:cn}),!0):!1,"refuseWhileUpdating"),re=s(async({idea:te,name:be,plan:De})=>{if(ee())return!1;let Te=null;try{Te=await Bp(be.trim()||"New ga\
me",H,ie.data);let _e=await qn({action:"start",stored:Te,name:be.trim()||null,plan:De}),rt=await El(Te,_e?.pending?.createdAt);if(!await Qo(Te,te.trim(),te.trim(),[],{mustLand:!0}))return qn({action:"\
cancel",stored:Te}).catch(()=>{}),Pt()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ue={storedId:Te,name:be.trim()||null,createdAt:Date.
now()/1e3};return t(le=>[...le,Ue]),u.accept(rt,()=>c(`pending:${Te}`)),l(),!0}catch(_e){return F.notify({kind:"error",message:`Could not start the conversation: ${ke(_e).message}`}),Te&&qn({action:"c\
ancel",stored:Te}).catch(()=>{}),!1}},"startGame"),fe=s(async te=>{try{await qn({action:"cancel",stored:te.storedId})}catch(be){F.notify({kind:"error",message:`Could not discard it: ${ke(be).message}`});
return}t(be=>be.filter(De=>De.storedId!==te.storedId)),z("new"),l()},"discard"),ae=q?null:M,_=ae?T:null,J=_?.unsettled?null:_?.items??null,Z=b.bound[v?.id],we=Z&&Z.stored===M?Z.replaces??v.id:M??v?.id??
"",ge=D(null);(!_?.busy||ge.current===null)&&(ge.current=J);let We=ue(()=>Fc(Br(ge.current??[])),[ge.current]),he=s(async(te,be=[],De=te,Te)=>{if(ee())return!1;let _e=u.state.get().capture();if(!q)return _e&&
await _e,M?Qo(M,te,De,be,Te):!1;let{id:rt,title:Ue}=v;if(so.get().has(rt))return!1;so.set(new Set([...so.get(),rt]));try{let le=await Bp(Ue,H,ie.data);return ee()?!1:(await Promise.all([qn({action:"bi\
nd",game:rt,stored:le,...O?{replace:O}:{}}),_e]),ne.onBound(le),ry(n,M,v,le),y(At=>({...At,bound:{...At.bound,[rt]:{stored:le,replaces:M}}})),l(),await Qo(le,te,De,be,Te))}catch(le){return F.notify({kind:"\
error",message:`Could not start the conversation: ${ke(le).message}`}),!1}finally{so.set(new Set([...so.get()].filter(le=>le!==rt)))}},"send"),Ae=s(()=>{v&&M&&T?.missing&&!so.get().has(v.id)&&L(te=>({
...te,[v.id]:M}))},"startOver"),de=s(async te=>{let be=te?.buildSession;if(be){try{await qn({action:"unbind",game:te.id,stored:be})}catch(De){F.notify({kind:"error",message:`Could not stop editing ${te.
title}: ${ke(De).message}`});return}ft("session.set_hidden",{session_id:be,hidden:!1}).catch(De=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ke(De).message)),y(De=>{
let Te={...De.bound};return delete Te[te.id],{...De,bound:Te,released:{...De.released,[te.id]:be}}}),x===te.id&&z("new"),l()}},"stopEditing"),pe=D({key:"",value:{}}),Ge=ue(()=>{let te={};for(let[De,Te]of Object.
entries(h))te[De]={busy:!!Te?.busy,waiting:!!Te?.items?.some(_e=>(_e.kind==="clarify"||_e.kind==="approval")&&!_e.answered),unread:De!==M&&(Te?.lastCompleteAt??0)>(Te?.seenAt??0)};let be=JSON.stringify(
te);return be!==pe.current.key&&(pe.current={key:be,value:te}),pe.current.value},[h,M]),Ye=v?.title??C?.name??(P?"Build":"New game"),$e=ue(()=>Vb(A,w,Ge,x),[A,w,Ge,x]),Ve=ue(()=>A.filter(te=>!te.buildSession&&
te.id!==x),[A,x]);return I(()=>{if(!e)return;let te=s(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let De=$e[Number(be.key)-1];De&&(be.preventDefault(),z(De.
key))},"onKey");return window.addEventListener("keydown",te),()=>window.removeEventListener("keydown",te)},[$e,e]),{builds:We,composerKey:we,discard:fe,draftOptions:ie,draftPick:H,elsewhere:B,entries:$e,
fresh:q,game:v,inlinePlayer:ne,library:Ve,opening:V,pendingItem:C,refuseWhileUpdating:ee,select:z,selected:x,send:he,setDraftPick:$,shownChat:_,shownStored:ae,startGame:re,startingGame:Y,startOver:Ae,
stopEditing:de,stored:M,title:Ye,unreadable:E,waitingForSelection:P}}s(ww,"useBuildConversation");function vw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=Qy(o,`scene:${r}`),l=D(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ce(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-rf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Nr(p,fo(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(vw,"SceneCanvas");function kw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(kw,"CoverInGame");var fN=[["½×",.5],["1×",1],["2×",2]];function Aw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(Aw,"HintBar");function Kf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=N(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Kf,"NoteBar");function mN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(mN,"Scrubber");function Sw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(G,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(G,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(G,{name:"debug-step-over",size:14})}),a(mN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:fN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(Sw,"PlaybackBar");var Dn={width:160,height:144};function Ew({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=D(null),{asset:d}=jt(e.path,e.version),u=Zo(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return ce(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=Dn.width*l,h.height=Dn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Dn.width,Dn.height,
0,0,Dn.width*l,Dn.height*l),n&&i)){let b=Math.floor((Dn.width-p)/2),y=Math.floor((Dn.height-m)/2);Nr(g,fo(n,r),i,{flip:o?.flip,height:m,left:b*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(Ew,"OnBackground");function hN({background:e,on:t,onPick:n}){let[r,o]=ns();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(hf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(hN,"BackgroundChoice");function Cw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(hN,{background:r,on:r===t,onPick:n},r.key))]})}s(Cw,"BackgroundStrip");var gN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Kw(e,t){let n=D(e);n.current=e,I(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=gN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Kw,"usePopupKeys");var Xn="On a background";function od({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(od,"Segment");function Nw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=ni(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=N(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=ue(()=>Jy(e,e[t],p,h.paths),[e,t,p,h.paths]),y=b.flatMap(
([,Re])=>Re),[x,A]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=y.find(Re=>Re.key===x.key)??y.find(Re=>Re.path===x.path)??null,S=x.path,{state:k,asset:v}=jt(S,h.paths.
has(S)?null:x.version),C=Zo(v?.dataUrl,v),R=o?.lastCompleteAt??0,E=Yc(S,R),K=E?.kind??(v?.sprite?"sprite":v?.kind)??"image",P=K==="sprite"?E?.sprite??null:null,z=ue(()=>Qc(_c(P)),[P]),B=E?.scenes??[],
M=y.filter(Re=>Re.kind==="background"),T=K==="sprite"?["Alone",...P&&M.length?[Xn]:[],...B.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...B.length?["In game"]:[]]:
[],[U,L]=N(null),O=T.includes(U)?U:T[0]??"Image",[q,H]=N(null),[$,ie]=N(null),[Y,V]=N(0),[ne,ee]=N(!0),[re,fe]=N(1),[ae,_]=N("fit"),[J,Z]=N(null),[we,ge]=N(0),We=D(null),he=D(null),Ae=D(null),de=n0(Ae),
pe=z[q]??z.find(Re=>Re.name===x.state)??z[Xy(z)]??null,Ge=Jc(pe),Ye=Ge.includes($)?$:Ge[0]??"",$e=ii(pe,Ye),Ve=$e?.frames??[],te=Ve.length?Y%Ve.length:0,be=(O==="Alone"||O===Xn)&&Ve.length>1,De=O==="A\
lone"&&Ve.length>1,Te=E?.palette?.colors??null,_e=M.find(Re=>Re.key===J)??M[0]??null,rt=B[we]??B[0]??null,Ue=o?.assetChange?.path===S,le=!!c,Ce=e0(v,E)&&(le||!!(d&&Tp(o))),se=w?.name??v?.name??Nt(S),Je=P?.
name||se,Ze=K==="sprite"?[Je,z.length>1?pe?.name:""].filter(Boolean).join(" "):se;I(()=>{L(null),_("fit"),V(0),H(null),ge(0),ee(!0)},[S,x.version]),I(()=>V(0),[q,Ye]),I(()=>{if(!be||!ne)return;let Re=setInterval(
()=>V(bi=>(bi+1)%Ve.length),ei(P?.animSpeed)/re);return()=>clearInterval(Re)},[be,ne,Ve.length,P?.animSpeed,re]),ce(()=>{let Re=r??document.activeElement,bi=We.current;return bi?.focus({preventScroll:!0}),
()=>{let xi=document.activeElement;Re?.isConnected&&(bi?.contains(xi)||xi===document.body)&&Re.focus({preventScroll:!0})}},[r]);let Ne=[C?.naturalWidth??0,C?.naturalHeight??0,48];O===Xn?Ne=[Dn.width,Dn.
height,48]:O==="In game"&&rt?Ne=[(Number(rt.width)||20)*8,(Number(rt.height)||18)*8,48]:$e&&(Ne=[P.canvasWidth,P.canvasHeight,140]);let Qe=ae==="fit"?r0(de,...Ne):ae,mt=O!=="In game"||K!=="cover",He=s(
Re=>{L(Re),_("fit")},"showView"),fn=s(Re=>A({key:Re.key,path:Re.path,version:Re.version}),"pick"),hi=s(Re=>fn(y[(y.indexOf(w)+Re+y.length)%y.length]),"stepPiece"),gi=s(Re=>{ee(!1),V((te+Re+Ve.length)%
Ve.length)},"stepFrame"),Ke=y.length>1&&w;Kw({background:T.includes(Xn)?()=>He(O===Xn?"Alone":Xn):null,close:u,note:Ce?()=>he.current?.focus():null,piece:Ke?hi:null,play:be?()=>ee(Re=>!Re):null,side:De?
gi:Ke?hi:null,zoom:mt?Re=>_(Re>0?Xc(Qe):Zc(Qe)):null},he);let ot;k==="loading"||!C&&k!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):C?O===Xn?ot=a(Ew,{animation:$e,background:_e,colors:Te,image:C,
scale:Qe,sprite:P,tiles:Ve[te]}):O==="In game"&&K==="cover"?ot=a(kw,{game:i,image:C}):O==="In game"&&rt?ot=a(vw,{highlight:P?.id??null,refresh:R,scale:Qe,scene:rt}):$e?ot=a(ai,{colors:Te,flip:$e.flip,
image:C,scale:Qe,sprite:P,tiles:Ve[te]}):ot=a(o0,{image:C,scale:Qe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let vo=null;O==="In game"&&K!=="cover"&&B.length>1?vo=
a(od,{labels:B.map(Re=>Re.name),onPick:ge,value:B.indexOf(rt)}):O!=="In game"&&Ge.length>1&&(vo=a(od,{labels:Ge,onPick:s(Re=>ie(Ge[Re]),"onPick"),value:Ge.indexOf(Ye)}));let Fr=O!=="In game"&&z.length>
1?a(od,{className:"cs-v-states",labels:z.map(Re=>Re.name||Je),onPick:H,value:z.indexOf(pe)}):null,$k=s(Re=>{let{[S]:bi,...xi}=l;return c(Re?{...xi,[S]:{name:se,text:Re}}:xi),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:f("div",{"aria-label":Ze,"aria-modal":"true",className:"cs-v",onClick:s(Re=>Re.stopPropagation(),"onClick"),ref:We,role:"dialog",tabIndex:-1,children:[f("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Je}`:Zy(K)??Ic[K]??"Image"}),a("h2",{className:"cs-v-name",title:S,children:Ze}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(G,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(i0,{notes:l,onPick:fn,sections:b,
selected:w,sprite:P&&z.length?{colors:Te,direction:Ye,image:C,info:P,onState:H,stateIndex:z.indexOf(pe),states:z}:null}),f("div",{className:"cs-v-main",children:[T.length>1||vo||Fr?f("div",{className:"\
cs-v-views",children:[T.length>1?a(od,{labels:T,onPick:s(Re=>He(T[Re]),"onPick"),value:T.indexOf(O)}):null,Fr,a("span",{className:"cs-grow"}),vo]}):null,a(s0,{dark:O===Xn,frameTag:De?`Frame ${te+1} / ${Ve.
length}`:null,onStep:Ke?hi:null,scale:Qe,setZoom:_,stageRef:Ae,working:Ue,zoomable:mt,children:ot}),O===Xn?a(Cw,{backgrounds:M,onPick:s(Re=>Z(Re.key),"onPick"),picked:_e}):null,De?a(Sw,{frame:te,frames:Ve.
length,onFrame:s(Re=>{ee(!1),V(Re)},"onFrame"),onPlaying:ee,onSpeed:fe,onStep:gi,playing:ne,speed:re}):null,le?a(Kf,{action:"Save note",disabled:!Ce,initial:l[S]?.text??"",inputRef:he,onSubmit:$k,placeholder:"\
Note on this piece"},S):a(Kf,{action:"Send",disabled:!Ce,inputRef:he,onSubmit:s(Re=>!!Re&&d(Re,Re,[{path:S,name:v?.name??Nt(S)}]),"onSubmit"),placeholder:"Ask for a change"},S),a(Aw,{hints:[Ke?["↑ ↓",
"Pieces"]:null,De?["← →","Frames"]:Ke?["← →","Pieces"]:null,be?["Space","Play"]:null,mt?["+ −","Zoom"]:null,T.includes(Xn)?["B","Background"]:null,Ce?["N",le?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(Nw,"AssetPopup");function Rw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:y=!1}){let x=oe(Ws),[A,w]=$y(e),[S,k]=N(null),[v,C]=N(null),R=ww({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:E,composerKey:K,discard:P,draftOptions:z,draftPick:B,elsewhere:M,entries:T,fresh:U,game:L,inlinePlayer:{onClosePlayer:O,onFrame:q,onPlay:H,playerOpen:$},library:ie,
opening:Y,pendingItem:V,refuseWhileUpdating:ne,select:ee,selected:re,send:fe,setDraftPick:ae,shownChat:_,shownStored:J,startGame:Z,startingGame:we,startOver:ge,stopEditing:We,stored:he,title:Ae,unreadable:de,
waitingForSelection:pe}=R,[Ge,Ye]=N(null);I(()=>Ye(null),[J,L?.id]);let $e=s((Ne,Qe,mt,He)=>fe(Ne,mt??[],Qe??Ne,He),"sendFromTurn"),Ve=a(Qb,{entries:T,library:ie,onRequestSeen:s(()=>C(null),"onRequest\
Seen"),request:v,onDiscard:s(Ne=>P(Ne),"onDiscard"),onOpenChat:$n,onSelect:ee,onStop:We,selected:re,title:Ae}),te=w0({chat:_,ctx:e,game:L,hardwareOn:g,onLibraryChanged:m,onPlay:H,pending:V,playing:$,send:s(
Ne=>fe(Ne),"send")}),be=Zx(e,!M&&b&&!y?L:null,J,_?.busy),De=re==="new"?a("header",{className:"cs-b-head",children:Ve}):f("header",{className:"cs-b-head",children:[Ve,be.header,te?te.track:a($b,{builds:E,
chat:_,game:L}),te?null:a("span",{className:"cs-grow"}),L&&!M?a(Qr,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(y||_?.busy)}}):null,L&&!M?a(Hb,{builds:E,busy:!!(_?.busy||_?.opening||_?.missing||
_?.failure||we||y),game:L,stored:J,onRestore:s((Ne,Qe,mt)=>!ne()&&Wb(L.id,Ne,Qe,mt,(He,fn)=>fe(He,[],fn,{mustLand:!0}),m),"onRestore"),onShow:s(Ne=>k({key:Ne,stored:J}),"onShow")},L.id):null,V&&!_?.busy?
a(j,{onClick:s(()=>{P(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Te=_?.runtime&&_.busy?_.items?.find(Ne=>(Ne.kind==="clarify"||Ne.kind==="approval")&&!Ne.answered):null,_e=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Se} what to make or change in ${Ae}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),rt=u||(de?"Could not read the selected game.":null),Ue=rt?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:rt},"library-error"):null,le;pe?le=rt?null:a("div",{className:"cs-b-empty",children:a(it,{quiet:!0,children:"Reading your games…"})}):M?le=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):_?.missing?le=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(j,{disabled:we,
onClick:ge,size:"sm",children:"Start a new conversation"}):null]}):_?.failure?le=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${_.failure}`}),
a(j,{onClick:s(()=>{ha(J)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!_?.items?.length||_.unsettled)&&!_?.busy?le=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[_e,be.inline,($||Vn(L))&&!Y?a("div",{className:"cs-b-her",children:$?a(li,{ctx:e,game:L,onSend:$e,note:null,onClose:O,onFrame:q,stored:J},`player:${L.id}`):a(rs,{game:L,onPlay:H,state:"\
ready"})}):null]})}):le=a(bw,{chat:_,contributions:be.inline,ctx:e,empty:_e,game:L,onClosePlayer:O,onFrame:q,onPlay:H,onSend:$e,focusTurn:S?.stored===J?S:null,onFocusHandled:k,playerOpen:$,stored:J},J??
"none");let At=!!(B.model&&!z.isFetching),Ce=!b||y||we||M||_?.missing||_?.failure||_?.deleted,se=!pe&&a(uy,{busy:!!_?.busy,game:L,disabled:!!(Ce||_?.opening||!U&&!_?.runtime),awaitingModel:U&&!At,draftOnly:!!(!Ce&&
J&&Y&&L?.session?.exists!==!1),onSend:fe,onStop:s(()=>{Pp(J)},"onStop"),picker:M||_?.missing?null:U?a(af,{ctx:e,disabled:we||y,onPick:ae,options:z,pick:B}):J?a(hy,{chat:_,ctx:e,disabled:!_?.runtime,stored:J}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":we?"Starting the conversation…":_?.busy?`Reply to ${Se}…`:te?.placeholder??`Tell ${Se} what to change in ${Ae}…`,status:_?
a(V0,{chat:{..._,stored:J},onStop:s(()=>{Pp(J)},"onStop")}):null,ask:Te&&J?a(Y0,{item:Te,stored:J},Te.requestId??"prompt"):te?.ask??null,review:te?.review??null,stored:J,ctx:e,conversation:he},`compos\
er:${K}`),Je=re==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Yr,{id:"platformer"},"level"),De,Ue,a(Ml,{ctx:e,draftFocus:t,onStart:Z,modelReady:At,options:z,updating:y,picker:a(af,{ctx:e,
onPick:ae,options:z,pick:B,up:!1})},"new"),a(Xb,{entries:T,onAll:s(Ne=>C(Qe=>({view:Ne,seq:(Qe?.seq??0)+1})),"onAll"),onSelect:ee,others:ie},"shelf")]}):f("div",{className:"cs-b-chat",children:[De,Ue,
f("div",{className:"cs-b-body",children:[...te?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(ri.Provider,{value:te.view,children:a(Gc.Provider,{value:te.quiet,
children:le})},"body"),se]},"main"),te.sheet]},"plan")]:[le,se],Ge?a(Nw,{...Ge,chat:_,game:L,notes:te?.notes,onClose:s(()=>Ye(null),"onClose"),onNotes:te?.onNotes,onSend:J?(...Ne)=>qb(J,...Ne):null},"\
popup"):null]})]}),Ze=re!=="new"&&_&&x?.stored===J?a(Vy,{chat:_,onWidth:w,picked:x,stored:J,width:A},`helper:${J}:${x.key}`):null;return a(an.Provider,{value:H0(L,_?.items??[]),children:a(ts.Provider,
{value:Ye,children:f("div",{className:"cs-b","data-helper":Ze?"true":void 0,style:Ze?Hy(A):void 0,children:[Je,Ze]})})})}s(Rw,"BuildPage");function Bw({status:e}){let t=e.data?.profile,[n,r]=N(!1),[o,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await fp(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Kn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(it,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(it,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Bw,"StudioNeeded");function Pw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Pw,"blockRetainedControls");function bN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Pu(e)||Pw(e)}s(bN,"blockRetainedKeys");function Mw({shell:e}){if(!e.preparing)return a(xN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Yr,{id:"platformer"}),a(Ml,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Mw,"Build");function xN({shell:e}){let t=ue(()=>e.gameList.filter(o=>!Ft(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
Bw,{status:e.status},"studio-needed");let n=a(Rw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Pw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?bN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(xN,"ConnectedBuild");var _a=new Map,bo=null,yN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Nf(){bo=null;let e=[..._a];_a.clear();
for(let[t,n]of e){Fe(t,o=>n.reduce(Fb,o));let r=Le.get()[t];r&&!r.busy&&r.heldPick&&vr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&Ys(t)}}s(Nf,"flushChat\
Events");function wN(e,t){let n=_a.get(e);if(n?n.push(t):_a.set(e,[t]),!yN.has(t.type)){bo&&bo.cancel(),Nf();return}if(!bo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(Nf);bo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(Nf,50);bo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(wN,"queueChatEvent");var vN=mn();
function Tw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;zb();let n=vN(e,()=>{Ub(),bo?.cancel(),bo=null,_a.clear(),Ab()});if(t)for(let r of vb)n.add(t(r,
o=>{if(!n.active())return;let i=un.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){ha(i);return}wN(i,o)}}))}s(Tw,"watchBuildChats");var _w=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Iw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var kN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Dw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
h3{font:400 20px/1.1 ${ze};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${ze};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${ze};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${ze};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${ze};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
align-items:center;aspect-ratio:1;background:${kN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${ze}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Ow=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,Gw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${ze};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Lw=50,Fw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Lw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
[data-tool-media-paragraph]){margin-block:var(--paragraph-gap, 0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md [data-slot=aui_markdown-image] img{margin:0}@keyframes cs-b-i\
n{from{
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,zw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Uw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,jw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Lw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var qw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Ww=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Q};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${ze};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${qw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${ze};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${qw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function $w({game:e,prompt:t}){if(Ft(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;qs(n?e.session.storedId:"",t)}s($w,"coverRequested");var Hw={id:"build",label:"Build",
Page:Mw,pad:"build",css:[kg,Fw,Ww,Ow,zw,_w,Uw,Ag,Iw,Sg,jw,Dw,Gw,Eg],register:s(e=>{Tw(e),Pg(e),ru(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":$w,"games.chatPromptRequested":$w,"emulator.presented":s(e=>hu(e),"emulator.presented"),"games.removed":s(e=>Sb(e?.deleted),"games.removed")}};var Rf=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function Yw(e){let[t,n]=N(()=>({base:3e4,delay:Rf(3e4)})),r=Oe(),o=ve({queryKey:[W,"discoverList",e],queryFn:s(async({queryKey:c})=>{let d=r.getQueryData(
c),u=d?.revision,p=await ye(en,{action:"discoverList",since:u},12e4);if(p?.ok&&p.unchanged&&u&&u===p.revision)return d;if(!p?.ok||!Array.isArray(p.games))throw new Error(p?.error||"Could not load Disc\
over.");return p},"queryFn"),select:s(c=>c.games,"select"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1});async function i(c){let d=await o.refetch(c),u=d.isError||d.data===o.data?Math.min(
t.base*2,24e4):3e4;return n({base:u,delay:Rf(u)}),d}s(i,"refetch"),Nl(!0,t.delay,()=>i({cancelRefetch:!1}));function l(){r.invalidateQueries({queryKey:[W,"discoverAsset",e],predicate:s(c=>c.state.status===
"error"&&c.isActive(),"predicate")})}return s(l,"retryImages"),{...o,refetch:i,retryImages:l}}s(Yw,"useCatalogue");function Ia(e,t,n,r=!0){return ve({queryKey:[W,"discoverAsset",e,t,n],queryFn:s(async()=>{
let o=await ye(en,{action:"discoverAsset",id:t,sha256:n},3e4);if(!o?.ok||!o.base64)throw new Error(o?.error||"Could not load image.");return"data:image/png;base64,"+o.base64},"queryFn"),enabled:r,staleTime:1/0,
retry:2,retryDelay:s(o=>Rf(2e3*2**o),"retryDelay")})}s(Ia,"useImage");function Vw(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].
toLowerCase().includes(i)||[d.title,d.genre,d.description].some(u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(
u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(Vw,"results");function AN({viaProfile:e,game:t,shot:n,index:r}){let o=Ia(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(AN,"Screenshot");function SN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(R=>R.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=N(!1),[m,h]=N(null),[g,b]=N(null),y=D(!1),x=vn(r),A=n[g],w=u||st(A)||!!(g&&!A&&x[g]),S=!!(d&&!c.repair||A?.
state==="succeeded"),k=S?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";I(()=>(y.current=!0,()=>{y.current=!1}),[]);async function v(){if(!w){if(S)return t.go("games");p(!0),b(null),h(null);
try{let R=await ye(en,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!R?.ok||!R.modes?.game?.ok)throw new Error(R?.error||R?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(R.source?.url!==i||R.commit!==e.commit||R.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(R.conflict)throw new Error(
"Another game in Games has this identity.");let E=R.alreadyInstalled?.find(P=>P.sameSource),K=await qt(r,en,{reviewedSource:R.source,identity:R.id,title:R.title,commit:R.commit,mode:"game",...E?{holder:E.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);b(K.job?.id??K.requestId)}catch(R){h(R.message||"Could not add this game.")}finally{p(!1)}}}s(v,"add");let C=m||A?.error?.error;return f(je,
{children:[f(j,{size:"sm",variant:"outline",disabled:w,onClick:v,children:[a(G,{name:w?"loading":S?"check":"add",size:15,spinning:w}),u?"Verifying…":w?"Installing…":k]}),C?a("p",{className:"cs-err\
or",role:"alert",children:C}):null]})}s(SN,"AddGame");function Qw({game:e,shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=Ia(o,e.id,e.cover.sha256),l=D(null);return I(()=>{l.current?.focus(),l.current?.
scrollIntoView?.({block:"start"})},[]),f(je,{children:[f("button",{type:"button",className:"cs-dis-back",ref:l,onClick:r,children:[a(G,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"\
cs-dis-game",children:[a(Gt,{title:e.title,image:{thumb:i.data,cover:!0},pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre,
" · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),
a("div",{className:"cs-row",children:a(SN,{game:e,shell:t,jobs:n})})]})]}),a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(AN,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?
f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(Qw,"GameDetail");var Da=20;function EN({game:e,viaProfile:t,open:n}){let[r,o]=Go(),i=Ia(t,e.id,e.cover.sha256,o);return f("button",{type:"button",className:"cs-dis-cover",ref:r,"data-game":e.id,onClick:()=>n(e),children:[
i.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:i.data}):a("span",{className:"cs-screen ph",children:i.isError?a(G,{name:"file-media",size:24}):null}),a("strong",{children:e.title}),f("s\
pan",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(EN,"Cover");function Jw({shell:e}){let{ctx:t,viaProfile:n,gameList:r}=e,
o=Yw(n),i=o.data??[],l=Sr(t,n,r),[c,d]=N(""),[u,p]=N(""),[m,h]=N("title"),[g,b]=N(Da),[y,x]=N(null),[A,w]=N(!1),S=D(null),k=D(null),v=[...new Set([...i.map(B=>B.genre),u].filter(Boolean))].sort(),C=ue(
()=>Vw(i,c,u,m),[i,c,u,m]),R=i.find(B=>B.id===y);ce(()=>{if(R||!S.current)return;let B=C.findIndex(U=>U.id===S.current);if(B>=g){b(Math.ceil((B+1)/Da)*Da);return}let T=[...k.current?.querySelectorAll(
"button")||[]].find(U=>U.dataset.game===S.current);T?.focus(),T?.scrollIntoView?.({block:"nearest"}),S.current=null},[R,g,C]),ce(()=>{o.isError||w(!1)},[o.isError]);async function E(){o.retryImages();
let B=await o.refetch({cancelRefetch:!1});w(B.isError)}s(E,"refresh");function K(B){S.current=B.id,x(B.id)}s(K,"open");function P(){S.current=C[g].id,b(g+Da)}s(P,"more");function z(B){return M=>{B(M.target.
value),b(Da)}}return s(z,"filter"),f("section",{className:"cs-dis",children:[R?a(Qw,{game:R,shell:e,jobs:l,back:()=>x(null)},R.commit):f(je,{children:[a(Ps,{title:"Discover",children:f(j,{size:"sm",variant:"\
outline",disabled:o.isFetching,onClick:()=>{E()},children:[a(G,{name:"refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(G,{name:"search",size:16}),a(
"input",{type:"search","aria-label":"Search games",placeholder:"Search games",value:c,onChange:z(d)})]}),f("select",{"aria-label":"Genre",value:u,onChange:z(p),children:[a("option",{value:"",children:"\
All genres"}),v.map(B=>a("option",{children:B},B))]}),f("select",{"aria-label":"Sort by",value:m,onChange:z(h),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",
children:"Title Z–A"}),a("option",{value:"creator",children:"Creator"}),a("option",{value:"genre",children:"Genre"})]})]}),o.isError&&(!o.data||A)?a("p",{role:"alert",className:"cs-error",children:o.
error?.message||"Could not load Discover."}):null,o.isError&&!o.data?null:o.isPending?a(it,{quiet:!0,children:"Loading games…"}):C.length?a("div",{ref:k,className:"cs-dis-grid",children:C.slice(0,g).
map(B=>a(EN,{game:B,viaProfile:n,open:K},B.id))}):a("p",{role:"status",children:i.length?"No matching games":"No games yet"}),g<C.length?a(j,{size:"sm",variant:"outline",onClick:P,children:"Show more"}):
null]}),e.games.data?a(Sa,{ctx:t,jobs:l,games:r}):null]})}s(Jw,"DiscoverPage");var Xw=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${ze};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var Zw={id:"discover",label:"Discover",Page:Jw,flag:"discover",css:[Xw]};function CN({game:e,open:t}){let n=ve({queryKey:[W,"captures",e?.id??null],queryFn:s(()=>Dt(Jm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(ji,{children:et(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(ji,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(CN,"Captures");function sd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Bt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(It,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Qr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Ft(t)?null:a(Ms,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(It,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(It,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(G,{name:"screen-full",size:14})})})})]},"bar"),a(CN,{game:t,
open:u&&i},"caps")]}s(sd,"EmulatorBar");function id({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(G,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(id,"OverPlayer");var ad="",Bf=new WeakMap,ev="hermretro-page-style";function tv(e){ad=e}s(tv,"installPageStyles");function ld(){return ce(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Bf.get(e);
if(!t){let n=e.getElementById(ev);n||(n=e.createElement("style"),n.id=ev,e.head.appendChild(n)),t={count:0,node:n},Bf.set(e,t)}return t.node.textContent!==ad&&(t.node.textContent=ad),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),Bf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:ad}):null}s(ld,"PageStyle");var nv=me(!0),Mr=me(0),Oa=me({}),cd=me({}),ui=new Map,dd=new Set,Pf=s(e=>`side:${e}`,"sideSurface"),rv=s(e=>`${W}.emulator.${e}`,"sideKey");var ud=s((e,t)=>cd.set({...cd.get(),[e]:t}),"wait");function pd(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=rv(t.id),r=Pf(t.id),o=document.documentElement.dataset.shell==="portal";o?
ud(t.id,!0):Ot(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(G,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(NN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{ui.delete(t.id),ud(t.id,!1),gn(r)},"onClose")});return ui.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return ud(t.id,!1),gn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(pd,"openSideEmulator");function KN(e){let[t,n]=N(typeof ResizeObserver!=
"function");return I(()=>Kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(KN,"useOnScreen");function NN({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Bt,i=Pf(r),l=oe(zt),c=oe(Mr),[d]=N(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):nv),u=D(null),p=KN(u),m=oe(d)!==!1&&p,h=!!oe(cd)[r],g=l===i,b=g&&m&&!o;I(()=>{m&&(h||l===null)&&(ud(r,!1),Ot(i))},[l,m,h]),I(()=>()=>gn(i),[]);let y=ve({
queryKey:[W,"gameBuildStatus","side",r],queryFn:s(()=>Ii(Dt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=D({checking:b,tick:c}),A=y.data?.code==="NO_GAME";I(()=>gs("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),I(()=>{A&&!y.isError&&!y.isFetching&&ui.get(r)?.()},[A,y.isError,y.isFetching]),I(()=>{let V=x.current;x.current={checking:b,tick:c},b&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[b,c]);let w=o?ko:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,k]=N(0),[v,C]=N(null),[R,E]=N(!1),K=oe(Oa)[r]??null,P=D(K?.seq??
0),[z,B]=N(null);I(()=>{let V=K?.seq??0;V!==P.current&&(P.current=V,C(null),k(ne=>ne+1))},[K?.seq]);let M=K?.note&&z!==K.seq?K.note:null,{player:T,opened:U}=zo({scope:"side",id:r,reload:S,game:y.data?.
game,queryFn:s(async()=>(await Vt(Gn,{id:r},3e4)).data,"queryFn"),enabled:g}),L=D(null),O=D(null),q=y.isError?null:Fo(y.data?.game,T.data),H=!!(g&&q&&v!==q),$=g&&T.data?.url?`${U}:${T.data.url}`:null,
ie=Fn({ctx:e,frameKey:$,frameRef:L,onAnnotate:s(V=>Di(e,w,V),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(ld,{},"style"),...g?[a(sd,{capturesOpen:R,ctx:e,focused:ie.focused,game:w,hardwareOn:Y,onAsk:s(()=>Oi(e,w,ie.snap),"onAsk"),onFull:s(()=>{O.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>E(V=>!V),"onToggleCaptures"),player:T},"bar"),M?f("div",{className:"cs-side-note",role:"note",children:[a(G,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:M}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>B(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(G,{name:"close",size:12})})]},
"note"):null,a(Nn,{game:w,onRefresh:s(()=>k(V=>V+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Rn,{ctx:e,frameKey:$,frameRef:L,game:w,player:T,ready:ie.frame.ready,stageRef:O,visible:!0,
over:a(id,{game:w,onLater:s(()=>C(q),"onLater"),onReload:s(()=>k(V=>V+1),"onReload"),rebuilt:H},"over")},"player")]:[a(pr,{onBring:s(()=>Ot(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(NN,
"SideEmulator");function ov({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&pd(e,t)&&document.documentElement.dataset.shell==="portal"&&Es("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(ov,"SideEmulatorRow");function RN(e){let t=e?.name==="tool_call"?_n(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ca||e.error)return null;let n=Wn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(RN,"presentedGame");function sv(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
dd.has(u))return!1;dd.add(u);let p=Oa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Oa.set(
{...p,[t]:h}),er("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Mr.set(Mr.get()+1),i||Ap()===t?!1:pd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(sv,"presentGame");
var BN=mn();function iv(e){let t=BN(e,()=>{dd.clear();for(let l of[...ui.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?_n(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(ub.has(u))Mr.set(Mr.get()+1);else if(u===ca){let p=RN(c);p&&sv(e,p,{fromBuild:p.buildConversation===!0||pa(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Mr.set(Mr.get()+1);let u,p=o;try{u=(await Vt(rl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||pa(b.sessionId)||pa(b.conversationId);sv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(iv,"watchBuilds");function av({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Xe(fr);return[a(sd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Nn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(av,"Emulator");function lv({shell:e}){let{player:t}=e;return a(id,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(lv,"EmulatorOverPlayer");var cv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function PN({shell:e,canMovePlayer:t}){return a(ov,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(PN,"BelowPlayer");function MN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(MN,"EmulatorBadge");var dv={id:"emulator",label:"Emulator",Page:av,Badge:MN,pad:"flush",BelowPlayer:PN,OverPlayer:lv,css:[cv],register:iv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var La={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},xo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function ss(e){if(!xo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(ss,"d\
uration");var Fa=s(e=>xo(e)?`$${e.toFixed(2)}`:"—","usd"),Mt=s(e=>xo(e)?e.toLocaleString("en-US"):"—","count");function fd(e){return xo(e)?e<1e4?Mt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(fd,"compact");function Xt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(Xt,"batchTitle");var Tf={gbdk:"GBDK",gbstudio:"GB Studio"},Tr=s(e=>xo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Jt=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:ss},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Fa},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Mt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Mt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Mt}],Ga=s((e,t)=>xo(e.of(t))?e.of(t):null,"reported"),Mf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),md=s(e=>Mf(e)===0,"isRanked");
function _f(e,t){let n=t.filter(r=>md(r)&&Ga(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(_f,"best");function uv(e,t,n){let r=Math.max(0,...n.map(i=>Ga(e,i)??0)),o=Ga(e,t);
return o===null||r===0?0:o/r}s(uv,"share");function pv(e,t,n){let r=s(o=>Ga(t,o),"value");return[...e].sort((o,i)=>Mf(o)-Mf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(pv,"boardOrder");
var fv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:xo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function mv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ga(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Jt[0]),usd:n(Jt[1])}}s(mv,"totals");var TN=[{label:"\
Fastest",metric:Jt[0]},{label:"Cheapest to finish",metric:Jt[1]},{label:"Fewest mistakes",metric:Jt[3]}],hv=s(e=>TN.map(({label:t,metric:n})=>({label:t,run:_f(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function gv(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(xo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(gv,"toolRows");function Zt({call:e,store:t,reread:n}){let[r,o]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(Zt,"useStoreChange");function If({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ve({enabled:o,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(_m,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(If,"useCover");function hd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>wt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(hd,"run\
Labels");function pi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=If({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Gt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?La[r.state]:"No game"})}s(pi,"RunCart");function fi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(on,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(fi,"RunName");var gd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:La[e.state]??e.state}),"RunState");var _N=5,bv=212,IN=40,DN=6,ON=s(e=>Math.max(0,Math.min(DN,Math.floor((e+IN)/bv)-1)),"stacksThatFit");function xv(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?La.stopped:`${t} of ${e.runs.length} finished`}}s(xv,"batchState");function yv({batch:e}){let{state:t,told:n}=xv(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(yv,"BatchState");function wv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=If({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=wt(r.model);return a(Gt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(wv,"StripCart");function vv({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Go(),d=Xt(n),u=Tr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(wv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(yv,{batch:n})]})}s(vv,"BatchRow");function GN({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Go(),l=Xt(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,_N).map(c=>a(wv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Tr(n)}, ${xv(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(yv,{batch:n})]})]})}
s(GN,"BatchStack");function kv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=D(null),[l,c]=N(5*bv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Kt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,ON(l)).map(d=>a(GN,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(kv,"BatchShelf");var LN=8;function Df({target:e,store:t,reread:n,onDeleted:r}){let o=Zt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(Mm,{batches:u});p&&r(p.deleted)},
"remove"),d=a(xt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(yt,{children:[a(ht,{children:a(gt,{children:`Delete ${i.title}?`})}),a(_t,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Df,"useDeleteBatches");function Av({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=N(null),p=(d??
[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(x=>x!==y):[...p,y]),"tick"),h=Df({target:e,store:t,reread:n,onDeleted:s(y=>{u(x=>x?.filter(A=>!y.includes(A))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(x=>x.id===p[0]):null;h.ask(p,y?Xt(y):`${p.length} batches`)},"askDelete"),b=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>LN,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(vv,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(Av,"AllBatches");var Of="benchmark",FN=2e4,zN=3e3,Sv=s(e=>Ot(Of,e),"takePlayer"),za=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(G,{name:"play",size:14}),"Play"]}),"PlayButton");function Ev({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(zt)===Of,[d,u]=N(0),[p,m]=N(null),h=D(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};I(()=>()=>gn(Of),[]);
let b=D(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=N({attempt:-1}),A=y.attempt===d?y:{isFetching:!0};I(()=>{let E=c;return E&&t.call(Lm,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>E&&x({attempt:d,...K})),()=>{E=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,k=Fn({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=s(()=>u(E=>E+1),"again"),C=D({heard:!1,wait:null});I(()=>{let E=C.current={heard:!1,wait:null},K=s(P=>{h.current&&P.source===h.current.contentWindow&&P.data?.cs===
Ut.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(E.wait)}},[w]);let R=s(()=>{let E=C.current,K=s(()=>{E.heard||
m(w),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?K():E.wait=setTimeout(K,zN)},"onLoad");return I(()=>{if(!w||k)return;let E=setTimeout(()=>m(w),FN);return()=>clearTimeout(E)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Nn,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),w&&p===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(za,{onClick:v})]})}):a(Rn,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:R,player:A,ready:k,visible:!0})]})}s(Ev,"PlayView");var UN=[1,2,3,4,5];function bd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=Zt({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(Um,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:UN.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(bd,"Stars");var Cv=s(e=>e.stopPropagation(),"keep"),jN={key:"time",down:!1};function qN({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(uv(e,t,n)*100)}%`}})})]})}s(qN,"Measure");function WN({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Jt.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(G,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(WN,"Head");function $N({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:Cv,role:"cell",children:!i&&r.result?a(bd,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Cv,role:"cell",children:r.game?.playable?a(za,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s($N,"After");function Kv({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=jN,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let b=Jt.
find(w=>w.key===d.key),y=c?r:pv(r,b,d.down),x=new Map(Jt.map(w=>[w.key,c?null:_f(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(WN,{onSort:s(w=>u({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,S)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:s(()=>p(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&md(w)?S+1:""}),a("span",{role:"cell",children:a(pi,{batch:n.id,label:o.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(fi,{catalog:i,label:o.
get(w.folder),marks:l,run:w}),a(gd,{run:w})]}),...Jt.map(k=>a(qN,{metric:k,off:!c&&!md(w),run:w,runs:r,top:x.get(k.key)===w},k.key)),a($N,{batch:n,label:o.get(w.folder),onPlay:m,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}s(Kv,"Board");var Nv="Other",Rv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],HN=s(e=>Rv.find(([,t])=>t.test(e))?.[0]??Nv,"kindOf"),YN=s(e=>e.reduce((t,n)=>t+n,0),"total");function Bv(e){let t=gv(e);return[...Rv.map(([n])=>n),Nv].map(n=>({name:n,tools:t.
filter(r=>HN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>YN(n.tools.map(i=>i.counts[o])))}))}s(Bv,"toolKinds");var VN=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function QN({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(G,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:VN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(QN,"kindRows");function Pv({runs:e,labels:t,open:n=[],onOpen:r}){let o=Bv(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>QN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Pv,"ToolTable");function JN({target:e,store:t,batch:n,labels:r,onRun:o}){let i=hv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(pi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(JN,"Verdicts");
function XN({batch:e,runs:t}){let n=mv(t),r=e.effort?ir.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",ss(n.seconds)],["Cost",
Fa(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(XN,"Asked");function Mv({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:y,again:x}){let A=Zt(
{call:t.call,store:n,reread:y}),w=Df({target:t,store:n,reread:y,onDeleted:m}),S=A.busy||w.busy,k=A.problem||w.problem,v=r.state==="running",C=Cn(v),{runs:R}=r,E=R.filter(M=>!["waiting","running"].includes(
M.state)).length,K=v?R.map(M=>fv(M,C)):R,P=s(async()=>{await A.ask(qm,{batch:r.id}),b()},"stop"),z=s(async()=>{let M=await A.ask(Im,{batch:r.id});M&&await sn(e,M.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),B=s(async()=>{let M=await A.ask(tl,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:T,model:U})=>({provider:T,model:U})),effort:r.effort,turns:r.turns});M?x.started(M.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Xt(
r)}),a("span",{className:"cs-bm-note",children:Tr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(E+1,R.length)}\
 of ${R.length}`:r.state}),v?a(j,{disabled:S,onClick:P,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:S,onClick:z,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:S,
onClick:s(()=>w.ask([r.id],Xt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:S||x.off,onClick:B,size:"sm",variant:"default",children:"Run again"})]})]}),a(XN,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(JN,{batch:r,labels:o,onRun:g,store:n,target:t}),a(Kv,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(M=>u(
{sort:M}),"onSort"),refresh:b,reread:y,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(Pv,{labels:o,onOpen:s(M=>u({open:M}),"onOpen"),open:c.open,runs:R}),w.dialog]})}s(Mv,"BatchView");var ZN="custom";function xd(e){let t=ve({...Pi(Oe(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ue(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==ZN&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(xd,"useCatalog");var _v=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Iv=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function e2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Jt.map(c=>[c.key,
_v(l.map(c.of).filter(Iv))])),rating:_v(i.map(c=>c.rating).filter(Iv))}})}s(e2,"modelRows");var t2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Dv({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ve({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Tm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ue(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=ue(()=>e2(c??[]),[c]),u=ue(()=>hd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:Xt(h)}),a("span",{className:"cs-bm-note",children:Tr(h)}),a("span",{className:"cs-bm-note",children:Tf[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Jt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(fi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Tf[h.kind]},"kind")]})}),a("td",{children:`${Mt(h.finished)} of ${Mt(
h.runs)}`}),...Jt.map(g=>a("td",{className:t2(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(it,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Dv,"CompareVie\
w");var Ov=s((e,t)=>e.map((n,r)=>a(kn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Gv({items:e,running:t}){let n=Br(e);return n.flatMap((r,o)=>{let i=Na(r,null),l=t&&
o===n.length-1;return[...Ov(i.intro,`i${r.key}`),i.entries.length||l?a(Ta,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Ov(i.outro,`o${r.key}`)]})}s(Gv,"SimpleChat");var n2=6,r2=600,o2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Gf=s(e=>e<10?`${e.toFixed(1)} s`:ss(e),"stepSeconds");function s2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(s2,"sentCode");function i2(e){let t=Wn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(i2,"returnedCode");function a2(e){let t=e.split(o2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(a2,"colored");function Lv({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=N(!1),c=e.split(`
`,n2).join(`
`).slice(0,r2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?a2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(Lv,"Clamped");var Fv=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),zv=zr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=N(null),m=u??{args:t,returned:n},h=s2(e,m.args),g=ue(()=>typeof m.returned=="string"&&m.returned?i2(m.returned):null,
[m.returned]),b=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Rs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Gf(d)}`}):null,g?a("span",{children:`returned ${fd(r??n.length)} characters`}):null]}),a(Fv,
{label:"Sent",children:h?a(Lv,{code:h,held:i&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Fv,{label:"Returned",children:a(Lv,{bad:l==="failed",code:g,more:b})}):null]})});var l2=[];function c2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(os,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(es,{assets:l2,named:!0,tool:e}),a(zv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(c2,"stepView");function d2(e){return a(os,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Gf(e.took)}`}):null]})},`call${e.number}`)}s(d2,"callView");function u2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>c2(o,n,r)):e.kind==="call"?d2(e):e.kind==="thought"||e.
kind==="assistant"?a(os,{at:e.at,since:n,children:a(rd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(u2,"itemView");function Uv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>u2(o,i,n,r))})})}s(Uv,"TechnicalChat");var p2=2e3,f2=200,m2=32e3,h2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function g2(e){let{message:t,notLoaded:n}=ke(e);return n||e?.code===4007||h2.test(t.trim())}s(g2,"ref\
used");function b2(e,t,n){let[r,o]=N([]),[i,l]=N(!1),c=D(e.call),d=D({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:f2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=y?.rows??[];u.rows=y?.reset?[...x]:[...u.rows,...x],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,b=!x.length||!y?.next_cursor}}catch(y){
if(p)return;if(g2(y)){l(!0);return}h+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(p2*2**h,m2)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(b2,"useChatRows");var jv=[["s\
imple","Simple"],["technical","Technical"]],x2=jv.map(([e])=>e);function qv({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=b2(e,t,n),d=ue(()=>kr(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=N("simple"),h=D(null),g=D(!0);return ce(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:jv.map(([b,y],x)=>a("button",{...Zi(x2,p,x,m,!1),"aria-checked":b===p,onClick:s(
()=>m(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(Gv,{items:d,running:n}):a(Uv,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(qv,"LiveChat");async function y2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(Fd,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(y2,"readStored");function Wv({target:e,store:t,batch:n,run:r}){
let o=D(e.call);o.current=e.call;let i=ue(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>y2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ue(()=>c?kr(c.messages,!1,null,!0,!0):null,[c]),u=Me(async p=>{let m=await o.current(Fd,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:_n(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(Wv,"useStoredChat");function w2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(w2,"clockAt");var v2=s(e=>Wt({name:e})[1],"words");function $v({target:e,store:t,batch:n,run:r}){let o=ve({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Hm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s($v,"useTimeline");function Hv({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:w2(t.at)}),a("span",{children:v2(t.tool)}),t.calls>1?a("small",{children:`×${Mt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Mt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Mt(e.more)} more`}):null]}):null}s(Hv,"Timeline");var k2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Yv=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Mt(n)]),"byUse"),is=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Lf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(Lf,"List");function A2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(is,{label:"Time",value:ss(t)}),a(is,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Fa(e.cost?.usd)}),a(is,{label:"Model calls",value:Mt(e.calls)}),a(is,{label:"Tool calls",value:Mt(e.tool_calls)}),a(is,{bad:e.tool_errors>0,label:"Mistakes",value:Mt(e.tool_errors)}),a(is,
{label:"Builds",value:Mt(e.builds)}),e.kind?a(is,{label:"Made with",value:Rl[e.kind]}):null]})}s(A2,"Facts");function Vv({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=Oe(),h=Zt({call:e.call,store:t,reread:p}),g=$v({target:e,store:t,batch:n.id,run:r}),b=Wv({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",A=y??r.live,w=Cn(x),S=s(
async()=>{await h.ask(Dm,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[W,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=Yv(A?.tools),
C=Yv(g?.errors),R=a(Hv,{data:g}),E=[r.game?.playable?a(za,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>$n(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Xt(n)} · ${Tr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(pi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(fi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
gd,{run:r}),y?a(bd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(A2,{numbers:A,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(qv,{
fallback:R,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):R,f("aside",{className:"cs-bm-side",children:[A?a(Lf,{label:"Tokens",rows:k2.map(([K,P])=>[K,fd(A.tokens?.[P])])}):
null,v.length?a(Lf,{label:"Tools",rows:v}):null,C.length?a(Lf,{label:"Mistakes",rows:C}):null]})]})]})}s(Vv,"RunView");var S2=600,E2=new Set(["STORE_CHANGED","FLAG_OFF"]),Ua={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},Qv=s(e=>Object.keys(Ua).find(t=>Ua[t].fields.includes(e)),"groupOf"),C2={prompt:null,text:"",models:[],
effort:"high"},Ff=new Map;function K2(e,t){let n=new Set,r=new Set,o={...C2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,b=0,y=0,x=null,A=s(()=>{l=
{...o,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=s(v=>{let C=JSON.stringify(o.models);for(let[R,{fields:E}]of Object.entries(Ua))r.has(R)||(o={...o,...Object.fromEntries(E.filter(K=>K in v).
map(K=>[K,v[K]]))});g+=JSON.stringify(o.models)===C?0:1},"refresh");async function S(){if(p){m=!0;return}if(u||!c||!r.size)return;let v=[...r],C=Object.fromEntries(v.flatMap(K=>Ua[K].fields.map(P=>[P,
o[P]]))),R=[];r.clear(),p=!0,m=!1;try{let K=await c($m,{store:e,...C});if(K?.ok){i=null,R=v.filter(z=>!Ua[z].kept(K.setup,C));let P=g;w(Object.fromEntries(Object.entries(K.setup).filter(([z])=>!v.includes(
Qv(z))))),b=g===P?b:Date.now()}else R=v,E2.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";A()}catch{R=v}finally{p=!1,y=Date.now()}let E=r.size>0||m;R.forEach(K=>r.add(K)),E&&S()}
s(S,"send");let k=s(()=>{clearTimeout(x),x=setTimeout(()=>{S()},S2)},"later");return{get:s(()=>l,"get"),listen:s(v=>(n.add(v),()=>n.delete(v)),"listen"),change:s(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(C=>r.add(Qv(C))),o={...o,...v},A(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(x),S()},"flush"),reach:s((v,C)=>{c=v,d=C},"reach"),answered:s((v,C)=>{u=!1,!p&&C>y&&(w(v),
A()),r.size&&k()},"answered")}}s(K2,"makeDraft");function Jv(e,t){let n=JSON.stringify([e,t.store]);return Ff.has(n)||Ff.set(n,K2(t.store,t.setup)),Ff.get(n)}s(Jv,"draftFor");var N2=80;function zf({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(G,{name:"check",size:13}):null},"tick"),r]})}s(zf,"MenuChoice");function Xv({effort:e,onChange:t}){let n=Vu(),r=ir.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(G,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Qu,role:"menu",children:ir.map(([i,l])=>a(zf,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(Xv,"EffortMenu");function yd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=Vu(),[g,b]=N(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,x=`Unsaved ${e}`,A=i||c;I(()=>{h.open||(b(null),m())},[h.open]);let w=s(async R=>{let E=h.opening(),K=await R;E()?K&&h.close():m()},"answered"),S=s((R,E)=>{
w(u(R,E))},"save"),k=s(R=>{h.close(),d(R)},"choose"),v=s((R,E,K)=>f("button",{disabled:E,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),C=g===
null?[n?v("Save changes",A||!r||!o,()=>S(n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{w(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:N2,onChange:s(R=>b(R.target.value),"onChange"),onKeyDown:s(R=>{R.key==="Enter"&&g.trim()&&!A&&S(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:A||!g.
trim(),onClick:s(()=>S(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??x}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(G,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:Qu,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(R=>a(zf,{disabled:A,on:R.id===n?.id,onClick:s(()=>k(R.id),"onClick"),children:R.name},R.
id)),a(zf,{disabled:A,on:!n,onClick:s(()=>k(null),"onClick"),children:x},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
yd,"SavedMenu");var Zv=24,R2=6,t1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(G,{name:"warning",size:12})}),"NotAvailable"),e1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function B2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Ki(e),d=D(null),{providers:u}=t,
p=ue(()=>jr(u),[u]),m=ue(()=>new Set(n.map(g=>cr(g.provider,g.model))),[n]),h=Ni(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ri,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?ks(()=>{}):null,onStar:c,picked:s(g=>m.has(cr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(B2,"ModelPanel");function P2({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=wt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(t1,{}):a(on,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}s(P2,"ModelChip");function n1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=Zt({call:l,store:n.store,reread:c}),[h,g]=N(!1),b=D(null),[y,x]=N(null),A=n.lineups!==null&&n.asked>=o.alone,w=A?u.find(P=>y?P.id===y.id:e1(P.models,
p))??null:null;I(()=>{x(null),n.asked<o.alone&&c()},[o.taken]);let S=ue(()=>jr(i.providers),[i.providers]),k=s(P=>{let z=p.filter(B=>B.provider!==P.provider||B.model!==P.model);(z.length<p.length||p.length<
Zv)&&(x({id:w?.id??null}),r.change({models:z.length<p.length?z:[...p,P]}))},"toggle"),v=s(async(P,z)=>{let B=await m.ask(Gm,{id:z,name:P,models:p});return B&&(d({lineups:B.lineups}),x({id:B.lineup})),
!!B},"save"),C=s(async()=>{let P=await m.ask(Om,{id:w.id});return P&&(d({lineups:P.lineups}),x({id:null})),!!P},"remove"),R=s(P=>{let z=u.find(B=>B.id===P);x({id:z?.id??null}),z&&r.change({models:z.models})},
"choose"),E=s(P=>S.get(P.provider)??P.provider.slice(0,1).toUpperCase(),"mark"),K=s(P=>`${P.provider}:${P.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,R2).map(P=>a("i",{children:a(on,{className:"cs-bm-chip-mark",letters:E(P),slug:P.
provider})},K(P)))},"marks"):null,p.every(i.available)?null:a(t1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(G,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:h,onOpenChange:g,children:h?f(yt,{className:"cs-bm-sheet",onCloseAutoFocus:s(P=>{P.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ht,{children:a(gt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(yd,{busy:m.busy,changed:w?!e1(w.models,p):!0,chosen:w,items:u,off:!A,onChoose:R,onClosed:m.forget,onDelete:C,onSave:v,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(P=>a(P2,{mark:E(P),missing:!i.available(P),onRemove:s(()=>k(P),"onRemove"),pair:P,provider:i.providers.find(z=>z.slug===P.provider)},K(P)))}),a(
B2,{catalog:i,ctx:e,full:p.length>=Zv,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(n1,"ModelsBox");var M2=8e3;function r1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=Zt({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let b=t.choices(),y=await c.
ask(zm,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(Fm,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(yd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:M2,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(r1,"PromptBox");function T2({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(tl,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(G,{name:"play",size:13}),"Run"]})}s(T2,"RunBox");function o1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=Jv(t.key,n),c=oe(l),d=xd(t),u=Zt({call:t.call,
reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(r1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(n1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(Xv,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(T2,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(o1,"Setup");function s1(){let e=Ee(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Ln;if(Ee()!==e)throw new Error(
"The connection changed.");return St(n,o,i)},"call")}}s(s1,"benchmarkTarget");var i1=2e3,wd="plugin.hermretro.benchmark";function a1({target:e,store:t,open:n}){let r=ve({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Wm,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?i1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ve({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(jm,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?i1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");I(()=>typeof F.
onEvent=="function"?F.onEvent(wd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(a1,"useWatch");var _2=s(()=>Zn().replaceAll("-","").slice(0,16),"requestId");function I2({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=N(void 0),[d,u]=N(null),[p,m]=N(null),[h,g]=N(!1),[b,y]=N({}),x=D(
null),[A]=N(()=>Date.now()),w=xd(t),S=ue(()=>jr(w.providers),[w.providers]),{history:k,batch:v,refresh:C}=a1({target:t,store:n.store,open:l?.batch??null}),R=k.data?.ok?k.data.batches:null,E=R?.find(Y=>Y.
state==="running")??null,K=!!R&&k.dataUpdatedAt>=A;I(()=>{l===void 0&&K&&c(E?{batch:E.id}:null)},[l,K,E]);let P=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,z=P&&l.run?P.runs.find(Y=>Y.folder===
l.run):null,B={catalog:w,marks:S,store:n.store,target:t},M=s(Y=>(x.current?.asked!==Y&&(x.current={asked:Y,request:_2()}),x.current.request),"requestFor"),T=s(Y=>{x.current=null,C(),c({batch:Y.id})},"\
started"),U=s(Y=>{c(null),m(Y)},"compare"),L=s(Y=>{c(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),m(V=>V?.some(ne=>Y.includes(ne))?null:V)},"close"),O=s(Y=>{C(),L(Y)},"left");
I(()=>typeof F.onEvent=="function"?F.onEvent(wd,Y=>Y?.payload?.deleted&&L(Y.payload.batches??[Y.payload.batch])):void 0,[]),I(()=>{R&&!R.length&&g(!1)},[R]);let q=ue(()=>hd(P?.runs??[],w),[P,w]),H=h?"\
All batches":"Benchmark",$=d&&P?.id===d.batch?P.runs.find(Y=>Y.folder===d.run):null,ie=s(Y=>{Sv(()=>u(null)),u({batch:P.id,run:Y})},"onPlay");if($)return a(Ev,{...B,back:z?q.get(z.folder):Xt(P),batch:P,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:$},`play ${$.folder}`);if(z)return a(Vv,{...B,batch:P,label:q.get(z.folder),onBack:s(()=>c({batch:P.id}),"onBack"),onPlay:ie,refresh:C,reread:r,run:z},"run");
if(P)return a(Mv,{...B,again:{off:!!E,requestFor:M,started:T},arranged:b.batch===P.id?b:{},back:H,batch:P,ctx:e.ctx,labels:q,onArrange:s(Y=>y(V=>({...V.batch===P.id?V:{},...Y,batch:P.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:O,onPlay:ie,onRun:s(Y=>c({batch:P.id,run:Y}),"onRun"),refresh:C,reread:r},"batch");if(p&&!l)return a(Dv,{...B,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let Y=v.data?.error||v.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(it,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&R?.length?a(Av,{batches:R,onBack:s(()=>g(!1),"onBack"),onCompare:U,onDeleted:O,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Yr,{id:"platformer"},"level"),i,a(o1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!E,requestFor:M,started:T,refresh:C}},"setup"),R?.length?a(kv,{batches:R,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(I2,"Views");var Uf=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function l1({shell:e}){let t=Oe(),n=s1(),r=[W,"benchmark",n.key],o=ve({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Pm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(I(()=>typeof F.onEvent=="function"?F.onEvent(wd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return Uf(a(I2,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?Uf([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):Uf([i,a(it,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(l1,"Benchmark");var c1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var d1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${ze};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var u1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var D2="96px",O2="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",G2="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",p1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${O2}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${G2}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${D2}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var f1={id:"benchmark",label:"Benchmark",Page:l1,pad:"flush",css:[c1,p1,d1,u1],flag:"benchmark"};var jf=[Hw,Vx,Zw,dv,f1];var m1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new \
game is written in C",setting:!0}}),h1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var g1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function vd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(vd,"rngOf");var kt=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),$t=32;function b1(e){let t=Math.ceil(e.W/$t)+1,n=Math.ceil((e.H+64)/$t)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/$t)),d=Math.min(t-1,Math.floor((l.x+l.w)/$t)),u=Math.max(0,Math.floor((l.y+64)/$t)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/$t));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(b1,"indexColliders");function as(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/$t)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/$t)),d=Math.max(0,Math.floor((n.y-8+64)/$t)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/$t));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(as,"near");function Ht(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
as(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?as(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)kt(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)kt(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Ht,"physStep");function x1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of as(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of as(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(x1,"solidAt");var ls=2,y1=1e3/60,L2=150,F2=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function z2(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ls),Math.ceil((i.right-n.left)/ls)])}return r}s(z2,"flatSpans");function w1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,A="",w="",
S="",k=null,v=null,C=null,R=0,E=null,K=null,P=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ls}px`);let z=s(()=>{k!==null&&l(k),k=null,C=null},"pause"),B=s(H=>{if(k=null,g()||
P()){z();return}R+=Math.min(100,H-(C??H)),C=H;let $=0;for(;R>=y1&&$<4;)x.step(),R-=y1,$++;$&&x.render(),k=i(B)},"frame"),M=s(()=>{if(v=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){z();return}let $=Math.ceil(H.width/ls),ie=Math.ceil(H.height/ls),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=z2(e,t),ne=JSON.stringify(V),ee=Pl(e,p),re=F2(ee.rgb);if(ee.
css!==S&&e.style.setProperty("--cs-at-bg",ee.css),S=ee.css,!x||x.W!==$||x.H!==ie||A!==ne){let fe=x;if(x=n(o),x.build($,ie,{flat:V}),A=ne,t.style.width=`${$*ls}px`,t.style.height=`${ie*ls}px`,x.attach(
t,re),P())for(let ae=0;ae<90;ae++)x.step();fe&&Object.assign(x,{score:fe.score,coinsGot:fe.coinsGot}),(Y||fe?.arriving)&&(x.arrive(),x.arriving=Y),x.render()}else w!==re&&(x.setPalette(re),x.render());
!!x.arriving!==Y&&(Y&&x.arrive(),x.arriving=Y,x.render()),w=re,!P()&&k===null&&(k=i(B))},"sync"),T=s((H,$=!x)=>{g()||v!==null||E||($?E=u(()=>{E=null,M()}):v=c(M,H))},"schedule"),U=s(()=>{E?.(),E=null,
v!==null&&d(v),v=null},"cancelSync"),L=s(()=>{(g()||P())&&z(),!E&&(U(),T(0))},"motionChanged"),O=s(()=>{if(g())z(),e.style.removeProperty("--cs-at-bg"),S="",K?.(),K=null;else if(!K){let H=m("data-at-f\
lat",()=>T(L2)),$=y(()=>T(0));K=s(()=>{H(),$()},"unwatchPage")}U(),T(0,!0)},"visibilityChanged"),q=b(O);return h?.addEventListener("change",L),O(),()=>{z(),U(),K?.(),q(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",L)}}s(w1,"runAttract");function k1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of U2(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(k1,"buildSurfaces");function U2(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of as(e,e.sGrid,d))if(kt(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(U2,"standRuns");function j2(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of as(e,e.sGrid,c))if(kt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(j2,"trimSpan");function ds(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(ds,"surfaceAt");function _r(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=Ht(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:ds(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(_r,"simulate");function A1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Ht(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(A1,"trail");function Wf(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Ht(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:ds(e,r.x+10/2,r.y+28)}return null}s(Wf,"landsFrom");var v1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function S1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of v1)r(_r(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of v1)r(_r(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(_r(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(_r(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(S1,"edgesFor");function Ad(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Ad,"withoutMovers");function E1(e){Ad(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,S1(e,t))})}s(E1,"buildEdges");function C1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of us(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,C)=>C.y-v.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,y=s((v,C)=>{if(v>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let R=C;R<C+3;R++)if(!t(R,v)||e.at(R,v)!==0||e.at(R,v-1)!==0||e.at(R,v-2)!==0||e.
at(R,v+1)!==0||R>0&&e.at(R-1,v)!==0&&R===C||e.at(R+1,v)!==0&&R===C+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let C of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+v,C)){b={r:m+v,c:C};
break}if(b)break}if(!b){i.add(p.id);continue}let{r:x,c:A}=b;for(let v=A;v<A+3;v++)e.grid[x*e.cols+v]=5;let w={x:A*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let S=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/$t));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/$t));v++)for(let C=Math.max(0,Math.floor(w.x/$t));C<=Math.min(S-1,Math.floor((w.x+w.w)/$t));C++)e.oGrid[v*S+C].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!j2(e,k)){i.add(p.id);continue}e.surfaces.push(k),Ad(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,S1(e,v))}),l++}return l}s(C1,"connect");function us(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(us,"shortest");function K1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(K1,"firstEdge");function N1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(b=>{for(let y of e.solids)if(kt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&kt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=s(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=s((b,y)=>{let x=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;x.push(A)}for(let A of x)y&&(A.arc=y),e.coinSpots.push(A);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Ad(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=y.y+4).sort(()=>t()-.5);for(let A of x){
let w=A1(e,A.tx,y.y,A.lx);if(!w)continue;let S=[],k=null;for(let K of w)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(S.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let v=S.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let C=Math.floor((v.length-Math.min(4,v.length))/2),R={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},E=d(v.slice(C,C+Math.min(4,v.length)),R);if(E){R.coins=
E,e.arcs.push(R);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(y=>y.length);b++){let y=h[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let A=0;A<y&&e.coinSpots.length<m;A++){let w=b.l+A*x,S=w+x,k=S-w>=90&&t()<.6?3:2,v=30,C=t()<.25?52:0,R=(k-1)*v,E=w+R/2+t()*Math.max(
0,S-w-R);d(Array.from({length:k},(K,P)=>({x:Math.round(E+(P-(k-1)/2)*v)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let S of e.surfaces)
b.x+6>=S.l-1&&b.x+6<=S.r+1&&S.y>=b.y+16&&(!x||S.y<x.y)&&(x=S);if(!x)return!1;let A={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(kt(A,y))return!0;let w={...A,vy:-6.6};for(let S=0;S<90;S++){if(Ht(e,w,
!1),kt(w,y))return!0;if(w.vy===0&&S>2)break}return!1})}s(N1,"placeCoins");function R1(e,t,n,{flat:r=[]}={}){let o=vd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((B,M)=>B<0||B>=i||M<0||M>=l?0:d[M*i+B],"at"),p=s((B,M,T)=>{B>=0&&B<i&&
M>=0&&M<l&&(d[M*i+B]=T)},"set"),m=s(B=>c+B*24,"cellY"),h=s((B,M)=>M>=1,"free"),g=l-2;for(let B=0;B<i;B++)p(B,g,1),p(B,g+1,2);let b=new Uint8Array(i),y=s((B,M)=>{for(let T=Math.max(0,B);T<=Math.min(i-1,
M);T++)b[T]=1},"claim"),x=s((B,M)=>{for(let T=B;T<=M;T++)if(T<2||T>i-3||b[T])return!1;return!0},"open"),A=[],w=s((B,M,T)=>{for(let U=1;U<=T;U++)p(B,g-U,6),p(B+1,g-U,6);A.push({c:B,dir:M,h:T,x:B*24,y:m(
g-T),timer:60+Math.floor(o()*300)}),y(B-1,B+2)},"pipe");for(let[B,M]of r)y(Math.floor(B/24)-1,Math.ceil(M/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let B=Math.floor(i/26);for(let M=0;M<B*3&&A.length<2+B;M++){let T=4+Math.floor(o()*(i-8));x(T-1,T+2)&&w(T,o()<.5?-1:1,2)}}let S=[];if(i>=14){let B=Math.max(1,Math.round(i/18));for(let M=0;M<B*6&&S.length<
B;M++){let U=3+Math.floor(o()*(i-6-2));if(x(U-2,U+2+1)){for(let L=U;L<U+2;L++)p(L,g,0),p(L,g+1,0);S.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(l>=9){let B=Math.floor(i/22);for(let M=0,T=0;M<B*6&&T<B;M++){
let U=2+Math.floor(o()*2),L=3+Math.floor(o()*(i-6-2*U));if(x(L-1,L+2*U)){for(let O=0;O<U;O++)for(let q=0;q<=O;q++)p(L+O,g-1-q,8),p(L+2*U-1-O,g-1-q,8);y(L-1,L+2*U),T++}}}if(l>=18){let B=Math.floor(i/30);
for(let M=0,T=0;M<B*8&&T<B;M++){let U=4+Math.floor(o()*Math.min(6,l/4)),L=4+Math.floor(o()*(i-9)),O=x(L-1,L+2);for(let q=1;q<=U+2&&O;q++)for(let H=L-1;H<=L+2;H++)(!h(H,g-q)||u(H,g-q)!==0)&&(O=!1);if(O){
for(let q=1;q<=U;q++)p(L,g-q,8),p(L+1,g-q,8);p(L-1,g-U,5),p(L+2,g-U,5),y(L-1,L+2),T++}}}let k=[],v=s((B,M,T=3)=>{for(let U=0;U<=T;U++)if(u(B,M+U)!==0&&U>0)return!1;return u(B,M)===0},"clear");{let B=[];
for(let M=g-3;M>=1;M-=3)B.push(M);B[B.length-1]>1&&B.push(1),B.forEach((M,T)=>{let U=T===B.length-1,L=(T%2?0:3)+Math.floor(o()*2),O="";for(;L<i;){let q=U?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let re=L;re<
Math.min(i,L+q);re++)H.push(re);let $=s(re=>u(re,M-1)===0&&(M<2||u(re,M-2)===0),"head"),ie=H.filter(re=>h(re,M)&&u(re,M)===0&&$(re)&&v(re,M,2)),Y=H.filter(re=>h(re,M)&&u(re,M)===0&&$(re)&&v(re,M,2)),V=o();
(U||T===0)&&(V=0);let ne=V<.52?"ledge":V<.84?"brick":"qline";ne===O&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(M>g-4||Y.length<3||Y.some(re=>!h(re,M+1)||u(re,M+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&Y.length<3&&(ne="ledge");let ee=!1;if(ne==="ledge")for(let re of ie)p(re,M,5),ee=!0;else if(ne==="brick"){for(let fe of Y)p(fe,M,3);let re=Y[1+Math.floor(o()*(Y.length-2))];p(re,M,4),ee=!0}else if(ne===
"island"){for(let re of Y)p(re,M,1),p(re,M+1,2);ee=!0}else{for(let re=0;re<Y.length;re+=2)p(Y[re],M,4);ee=!0}ee&&(O=ne),L+=q+(ee?2+Math.floor(o()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let B of[1,-1]){
let M=Math.max(4,Math.floor(i/4)),T=[];for(let O=3;O<g-3;O++)for(let q=0;q<M;q++){let H=B>0?i-1-q:q;(u(H,O)===5||u(H,O)===3)&&u(H,O-1)===0&&u(H-B,O-1)===0&&h(H,O-1)&&T.push([H,O])}if(!T.length)continue;
let[U,L]=T[Math.floor(o()*T.length)];p(U,L-1,7),C.push({c:U,r:L-1,x:U*24,y:m(L-1),timer:100+Math.floor(o()*200),dir:-B})}let R=null;if(i>=18){for(let B=i-5;B>i-11;B--)if(u(B,g)===1&&u(B,g-1)===0&&u(B+
1,g-1)===0){R={x:B*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let B of S){let M=g-3,T=B.c0*24-40,U=(B.c1+1)*24-8+48;for(let L=Math.floor(T/24)-1;L<=Math.ceil(U/24);L++)for(let O of[M,M-1])u(L,O)===
5&&p(L,O,0);for(let L=Math.floor(T/24)-2;L<=Math.ceil(U/24)+1;L++)for(let O of[M-2,M-3])(u(L,O)===3||u(L,O)===4)&&p(L,O,5)}let E=[],K=[];for(let B=0;B<l;B++){let M=0;for(;M<i;){let T=u(M,B);if(T===1||
T===2||T===3||T===6||T===7||T===8){let U=M;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,B));)U++;E.push({x:M*24,y:m(B),w:(U-M+1)*24,h:24,kind:"tile"}),M=U+1}else if(T===4){let U={c:M,r:B,x:M*24,y:m(B),active:!0,
bump:0,reset:0};k.push(U),E.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),M++}else if(T===5){let U=M;for(;U+1<i&&u(U+1,B)===5;)U++;K.push({x:M*24,y:m(B),w:(U-M+1)*24,h:8,kind:"ledge"}),M=U+1}else M++}}
let P=[];for(let B of S){let M=m(g-3);if(M<48)continue;let T=B.c0*24-40,U=(B.c1+1)*24-8,L={x:T,y:M,w:48,h:8,x0:T,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};P.push(L),K.push(L)}let z={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:E,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:S,movers:P,cannons:C,flag:R,rng:o,groundY:m(g)};b1(z),k1(z),E1(z),z.steps=C1(z,h),N1(z,o),z.decos=[];for(let B=0;B<
i;B++){if(u(B,g)!==1||u(B,g-1)!==0)continue;let M=o();M<.22?z.decos.push({type:"bush",x:B*24,y:z.groundY}):M<.36?z.decos.push({type:"flower",x:B*24+4,y:z.groundY,ph:Math.floor(o()*60)}):M<.42&&z.decos.
push({type:"tree",x:B*24,y:z.groundY})}return z}s(R1,"buildLevel");var B1={pickGoal(e){let t=this.L,n=this.girl,r=us(t,e.id),o=[],i=s((m,h,g)=>{let b=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Ht(i,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&kt(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,y=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!kt(l,y))&&!!ds(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Wf(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Wf(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:ds(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?ds(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=_r(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=us(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:ds(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=_r(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=us(t,c.id),e.pathsFrom=c.id);let m=K1(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let y=_r(t,r,o,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let y=_r(t,r,o,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Ht(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&kt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)kt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var q2=[-1,1],W2=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],$2={bug:[20,15],spiny:[20,14],blob:[18,13]},P1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Ht(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Ht(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=$2[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Ht(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;x1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),kt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!kt(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};kt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,kt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of q2)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of W2)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var M1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Sd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:M1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:M1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var H2=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],$f=H2.map(e=>[...e].reverse().join("")),Y2=22,Ed=12,Cd=15,Hf=s(([e,t])=>[Y2-1-e,t],"ngM"),Yf={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Hf),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Hf),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Hf)},T1=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],V2={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function D1(){return Array.from({length:40},()=>Array(30).fill("."))}s(D1,"ngGrid");function Ir(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Ir,"ngPut");function qa(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Ir(e,n+l,r+i,o[l])})}s(qa,"ngStamp");function Vf(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Ir(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(Vf,"ngLine");function Wa(e,t,n,r,o,i){
Vf(e,t,n,r,o,i),Vf(e,t+1,n,r+1,o,i)}s(Wa,"ngThick");var Kd=s(e=>e*Math.PI/180,"ngRad");function _1(e,t,n,r,o,i){let l=e+Math.sin(Kd(n))*o,c=t+Math.cos(Kd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Kd(
d))*i,ey:c+Math.cos(Kd(d))*i}}s(_1,"ngLimb");function O1(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(O1,"ngOutline");function Nd(e,t,n=()=>!0){let r=D1();t(r),O1(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Nd,"n\
gLayer");var ps={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function I1(e){let t=D1(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(E=>{let[K,P]=e.legs[E];return{k:E,..._1(n+(E==="f"?1:-2),i,K,-P,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(E=>E.ey)):-e.lift;i+=c;for(let E of l)E.ky+=c,E.ey+=c;let d=e.lean||0,u=i-2,p=u-T1.length,m=p+1,h=n-Ed+d,g=p-$f.length+1+(e.lag||0),b=s(E=>{let K=n+d+(E==="\
f"?ps.dx:-ps.dx),[P,z]=e.arms[E];return{sx:K,..._1(K,m+1,P,z,ps.upper,ps.fore)}},"arm"),y=s((E,K)=>{let P=ps.thick?Wa:Vf,z=ps.ink||"W";P(E,K.sx,m+1,K.kx,K.ky,z),P(E,K.kx,K.ky,K.ex,K.ey,z),ps.hand&&Ir(
E,K.ex,K.ey+1,"W")},"drawArm"),x=s((E,K,P)=>{let z=Math.round(K.ex),B=Math.round(K.ey)+1;for(let M=-1;M<=(P?2:1);M++)Ir(E,z+M,B,"K");Ir(E,z,B-1,"K"),Ir(E,z+1,B-1,"K")},"shoe"),A=$f.slice(Cd),w=A.map(E=>E.
slice(0,Ed-1)),S=A.map(E=>".".repeat(Ed-1)+E.slice(Ed-1));qa(t,w,h,g+Cd);let k=b("b");Nd(t,E=>y(E,k));let v=l[0];Nd(t,E=>{Wa(E,n-2,i,v.kx,v.ky,"W"),Wa(E,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),qa(t,V2[e.
skirt||"still"],n-6,u),qa(t,T1,n-5+d,p);let C=l[1];if(Nd(t,E=>{Wa(E,n+1,i+1,C.kx,C.ky,"W"),Wa(E,C.kx,C.ky,C.ex,C.ey,"W")},(E,K,P)=>!(P==="K"&&K<i+1)),x(t,C,!0),qa(t,$f.slice(0,Cd),h,g),qa(t,S,h,g+Cd),
e.blink)for(let[E,K]of Yf.open)Ir(t,h+E,g+K,"W");if(e.eyes==="x"){for(let[E,K]of Yf.hurtW)Ir(t,h+E,g+K,"W");for(let[E,K]of Yf.hurtK)Ir(t,h+E,g+K,"K")}let R=b("f");return Nd(t,E=>y(E,R)),O1(t),t.map(E=>E.
join(""))}s(I1,"ngDraw");var Q2=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function G1(){let e={};for(let[t,n]of Object.entries(Q2))e[t]=Array.isArray(n)?n.
map(I1):I1(n);return e}s(G1,"ngFrames");var L1=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],F1=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],z1=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Qf=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],U1=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],j1=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Jf=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],q1=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var W1=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],$1=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],H1=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Y1=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],V1=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Q1=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Gr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Gr,"canvas");function Or(e,t){let n=Gr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Or,"sprite");function J2(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(J2,"outlined");function Dr(e,t){let n=Or(e,t);return[n,J1(n)]}s(Dr,"pair");function J1(e){let t=Gr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(J1,"flipped");var X2=G1();function X1(e){let t=Sd[e],n=s((i,l)=>{let c=i[0].length+2,d=Or([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
J2(d,t.girlLine),[d,J1(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(X2).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:W1.map(i=>Dr(i,t.bug)),bugFlat:Dr($1,t.bug),spiny:H1.map(i=>Dr(i,t.spiny)),blob:Y1.map(i=>Dr(i,t.blob)),blobFlat:Dr(V1,t.blob),bat:Q1.map(i=>Dr(i,t.bat)),bullet:Dr(F1,t.bullet),cannon:Dr(
U1,t.cannon),coin:L1.map(i=>Or(i,t.coin)),coinHud:Or(j1,t.coin),wing:Dr(z1,t.wing),heart:Or(Jf,{K:t.hud[0],R:t.hud[2]}),heartOff:Or(Jf,{K:t.hud[0],R:t.hud[4]}),spark:q1.map(i=>Or(i,{W:t.spark})),q:Or(
Qf,{K:t.block[3]}),qHi:Or(Qf,{K:t.block[2]})}}s(X1,"makeSprites");var Z2={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},eR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},$a=new Map;function Z1(e,t){return $a.has(e)||($a.size>300&&$a.clear(),$a.set(e,t())),
$a.get(e)}s(Z1,"remember");function Rd(e,t){return Z1(`t|${e}|${t}`,()=>{let n=Gr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(Z2[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Rd,"pixelText");function ek(e,t){return Z1(`s|${e}|${t}`,()=>{let n=Gr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=eR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(ek,"smal\
lText");function tk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Rd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Rd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Rd("DEMO PLAY",n.hud[3]),p=Rd("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(tk,"drawHud");var tR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),nR=[[3,3],[20,3],[3,20],[20,20]],rR=[[4,4],[19,4],[4,19],[19,19]],oR=[0,0,1,2,3],sR=[-6,-2,2,6],iR=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],nk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Sd[e],this.spr=X1(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Gr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Gr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(tR);for(let y=0;y<r;y++){let x=y/r*h,A=Math.min(
h-1,Math.floor(x)),w=x-A;for(let S=0;S<n;S++){let k=A;A<h-1&&w>.78&&(k=(S+y)%2===0?A+1:A),A<h-1&&w>.9&&(k=A+1-((S+y*3)%4===0?1:0));let v=(y*n+S)*4,C=b[k];g.data[v]=C[0],g.data[v+1]=C[1],g.data[v+2]=C[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let x=y/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,y,1,1);if(t.moon){let y=Math.round(n*.84),x=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let w=-9;w<=9;w++)w*w+A*A<=81&&(w+4)**2+(A-2)**2>40&&i.fillRect(y+w,x+A,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let b=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,b,y,x,A)=>{i.fillStyle=A;for(let w=0;w<n;w++){let S=Math.round(g+h*(.5+.5*Math.sin(w*b+x))+h*.35*Math.sin(w*y+x*2));i.fillRect(w,c-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Gr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let b=e.at(g,h),y=g*24,x=e.oy+h*24;b===1?this.drawGround(p,y,x,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):b===2?this.drawDirt(p,y,x,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):b===3?this.drawBrick(p,y,x):b===5?this.drawLedge(p,y,x,e.at(g-1,h)!==5,e.at(g+1,h)!==5):b===8&&this.drawStone(p,y,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of nR)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of rR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=oR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(ek(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of sR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||tk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of iR)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var Ha=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=vd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=R1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=us(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Ht(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(Ha.prototype,B1,P1,nk);var rk={id:"platformer",css:[g1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=w1({host:e,canvasEl:r,
makeWorld:s(i=>new Ha(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Bd=[rk];var ok=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var sk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var ik=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Q};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt-lock,.cs-opt-lock>[data-slot=scroll-\
area-viewport]{
overflow-y:hidden!important}.cs-opt-lock>[data-slot=scroll-area-scrollbar]{display:none}.cs-opt{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:color-mix(in srgb,black 38%,trans\
parent);
height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:color-mix(in srgb,var(--ui-bg-editor) 94%,transparent);\

box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;padding:30px 40px;position:relative;width:calc(1\
00%
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${ze};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${ze};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${ze};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
columns:var(--cs-opt-mark)
minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:hidden;text-overflow:ellipsis}.cs-opt-row:\
has(>
b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${Q};letter-spacing:.12em;margin-top:4px;white-space:normal}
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${ze};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${Q};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${ze};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${Q};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${ze};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1 ${Q};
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var ak=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:\
flex;align-items:center;
gap:7px;padding:7px 10px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-editor);color:var(--ui-text-primary);font:600 12px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowra\
p}
.cs-fr-chip:hover,.cs-fr-install section button:hover{border-color:var(--ui-accent)}.cs-fr-install section{position:absolute;top:calc(100% + 9px);right:0;box-sizing:border-box;width:min(300px,85cqi);m\
ax-height:65svh;
overflow:auto;background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);box-shadow:0 12px 28px color-mix(in srgb,black 26%,transparent);padding:16px;display:grid;gap:12px;font-size:13\
px}
.cs-fr-install progress{width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr-install section div{display:flex;justify-content:space-between;gap:8px}.cs-fr-install section span{color:var(--ui-tex\
t-tertiary)}
.cs-fr-install [data-state=done]{color:var(--ui-green)}.cs-fr-install [data-state=running],.cs-fr-chip .codicon{color:var(--ui-accent)}.cs-fr-install [data-state=failed],.cs-fr-install p,.cs-fr-chip[d\
ata-problem=true]{
color:var(--ui-yellow);overflow-wrap:anywhere;margin:0}.cs-refresh{border:0;background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(-\
-ui-bg-editor);
border-bottom:1px solid var(--ui-stroke-tertiary);display:grid;gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;\

top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primary);cursor:pointer;font:700 18px/.9 ${ze};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-a\
ccent)}
.cs-brand:hover span{text-decoration:underline;text-underline-offset:4px}.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-strok\
e-secondary);
display:inline-flex;min-width:0;overflow-x:auto;scrollbar-width:none}.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;disp\
lay:inline-flex;
font:700 10.5px/1 ${Q};gap:7px;letter-spacing:.12em;padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg butto\
n:hover{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-seg button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:-2px}.cs-seg button[aria-current]{background:var(--ui-acc\
ent);
box-shadow:none;color:var(--ui-bg-editor)}.cs-seg button[aria-current]:focus-visible{outline-color:var(--ui-bg-editor)}.cs-seg .live{background:var(--ui-green);border-radius:50%;box-shadow:0 0 0 3px c\
olor-mix(in
srgb,var(--ui-green) 25%,transparent);height:6px;width:6px}.cs-seg button[aria-current] .live{background:var(--ui-bg-editor);box-shadow:none}.cs-top-start{align-items:center;display:flex;min-width:0}.\
cs-top-end{
align-items:center;display:flex;gap:8px;justify-content:flex-end;justify-self:end;margin-right:var(--window-controls-right, 0px)}.cs-pad{display:flex;flex:1;flex-direction:column;gap:28px;isolation:is\
olate;
padding:26px clamp(16px,3.5cqi,64px) 36px;position:relative}.cs-bg{inset:0;overflow:hidden;pointer-events:none;position:absolute;z-index:-1}.cs-bg[hidden]{display:none!important}.cs-pad.flush{gap:0;pa\
dding:0}
.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:inline-flex;font:400 11px/1 ${Q};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:\
var(--ui-text-quaternary);
display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{background:var(--ui-green)}.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background\
:var(--ui-accent)}
.cs-tag{font:700 9.5px/1 ${Q};letter-spacing:.1em;padding:4px 6px;text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui-\
green)}
.cs-tag.warn{background:color-mix(in srgb,var(--ui-yellow) 12%,transparent);color:var(--ui-yellow)}.cs-tag.bad{background:color-mix(in srgb,var(--ui-red) 13%,transparent);color:var(--ui-red)}.cs-tag.q\
uiet{
box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);color:var(--ui-text-tertiary)}.cs-tag.accent{background:var(--ui-bg-secondary);color:var(--ui-accent)}.cs-art{aspect-ratio:3 / 4;background:var(--u\
i-accent);
flex:none;justify-self:center;max-width:440px;pointer-events:none;width:100%;-webkit-mask:var(--cs-hermes) center top / contain no-repeat,linear-gradient(currentColor 0 74%,transparent);-webkit-mask-c\
omposite:source-in;
mask:var(--cs-hermes) center top / contain no-repeat,linear-gradient(currentColor 0 74%,transparent);mask-composite:intersect}.cs-page-head{align-items:end;display:grid;gap:16px 28px;grid-template-col\
umns:minmax(0,1fr)
auto}.cs-page-head>.cs-col{gap:12px}.cs-tabs{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:4px;margin-top:-10px}.cs-tabs button{appearance:none;background:none;border:0;border-bot\
tom:2px
solid transparent;color:var(--ui-text-tertiary);cursor:pointer;font:700 10.5px/1 ${Q};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}\

.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function lk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Yl,ak,Zu,ik,sk,...Bd.flatMap(n=>n.css??[]),...e.flatMap(t),ok].join("")}s(lk,"composeStyles");var aR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),lR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),ck=/^[a-z][a-z0-9-]*$/,cR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,mi=s(e=>typeof e=="function","isFunction");function dR(e,t=m1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!ck.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!mi(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...dk(l,d,
aR,n,t,p).map(h=>({...h,owner:l.id}))),!mi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!ck.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),mi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...dk(h??{},g,lR,n,t,p||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!cR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!mi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(mi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(dR,"pageProblems");function dk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!mi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(dk,"describe");function uR(e,{events:t,slots:n}){let r=dR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(uR,"wirePages");var Xf=uR(jf,{events:wi,slots:Iu});tv(lk(jf));var uk=Xf.pages,Zf=s(e=>uk.find(t=>t.id===e)??null,"pageById");function pk(e,t=uk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(pk,"visiblePages");var pR=mn();function fk(e){let t=pR(e);for(let n of Xf.
registers)n(e);for(let{name:n,fn:r}of Xf.listeners)t.add(wi.on(n,o=>{t.active()&&r(o,e)}))}s(fk,"startPages");var Pd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var fs=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],fR=["games","benchmark"],Md=Object.fromEntries(fs.map(e=>[e.id,fR.includes(e.id)?"keep":"delete"])),rm=s(
e=>fs.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Va(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(Va,"connectionOf");function om(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(om,"appProfile");var Ya="resetDone",tm=["history","logs","games","benchmark","chats","settings","toolchain"],mR=6e5,nm=s(e=>fs.find(t=>t.id===e)?.label??
e,"label");function mk(e,t={},n=fs){let r={...e},o={};for(let{id:c}of fs)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(mk,"settleChoices");function sm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...tm.filter(t).map(n=>({id:n,label:nm(n)})),...t("profile")?[{id:"profile",label:nm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(sm,"resetSteps");
async function hR(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Be),uh(
t,e.route)}s(hR,"deleteStudioProfile");async function em(e,t,n={}){let r=await ln(e,ih,{part:t,...n},mR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${nm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(em,"backendPart");function hk(e){let t=tt(e,Ya);return t&&typeof t=="object"?t:null}s(hk,"pendingReset");function im(e){Pe(
e,Ya,null)}s(im,"forgetReset");function gR(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Va(t)}s(gR,"sameInstall");async function gk({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,
install:l,version:c,parts:d,onStep:u=s(()=>{},"onStep")}){let p=Ee(),m=sm(t),h=new Set,g=s(()=>rm(d).filter(x=>!h.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,A]of m.entries()){u(x);try{if(A.id!=="update"&&!h.has("profile")){let w=await yn(i);if(w.length)throw new Error(Uo(w,"reset hermretro"))}if(A.
id==="stop")await em(o,"stop",{parts:m.map(w=>w.id).filter(w=>tm.includes(w))});else if(tm.includes(A.id))b.deleted+=await em(o,A.id);else if(A.id==="profile")await hR(i,p),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Be&&(b.ambient="default"),l&&await em(l,"links");else if(l){let w=tt(e,xn);if(w&&!gR(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let S=s(k=>Pe(e,xn,{at:Date.now(),error:k,connectionId:Va(l),profile:l.profile}),"mark");Pe(e,Ya,b),b.update=await Qi({install:l,resume:!!w,studio:y?null:i,busy:s(
()=>yn(y?null:i),"busy"),confirmInstallIdle:s(async()=>null,"confirmInstallIdle"),installed:s(()=>S(null),"installed"),refused:s(()=>Pe(e,xn,null),"refused"),remember:s(k=>{Pe(e,xn,null),Pe(e,hr,{...k,
from:c}),Pe(e,Ya,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&S(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(h.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(h.add(A.id),b.kept=g())}return b.update&&Pe(e,Ya,b),b}s(gk,"runReset");var am=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],xk="reset",Td=s(e=>e.typed.trim().toLowerCase()===xk,"typedReset");function bR(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(bR,"detail");function xR({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[bR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(wm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:am,sizing:"equal",value:e.choices[n]})})]},n))})}s(xR,"Choose");function bk({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:fs.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}s(bk,"Column");function yR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(bk,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(bk,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:xk})]}),a(Za,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(yR,"Confirm");function wR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(wR,"Steps");function vR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
s(vR,"versionLine");function kR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",vR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(kR,"Done");function AR(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(xR,{reset:e});case"confirm":return a(yR,{reset:e});case"running":return a(wR,{
reset:e});default:return a(kR,{reset:e})}}s(AR,"body");function SR(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Td(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}s(SR,"footer");var ER={running:"Resetting hermretro",done:"hermretro is reset"};function _d({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ht,{children:a(
gt,{children:n?"The reset stopped":ER[e.phase]??"Factory reset hermretro"})}),AR(e),a(_t,{className:"cs-rst-foot",children:SR(e)})]})})}s(_d,"ResetDialog");var CR="No studio profile",KR="Not made by hermretro";async function lm(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>ct(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(lm,"profileOn");async function yk(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(ct),
i=[...new Set([Be,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await lm(l,e);if(c)try{let d=await ln(c,Yt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(yk,"\
statusOn");async function wk(e){let t;try{t=await ln(e,qd,{},12e4)}catch(n){throw ke(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(wk,"readPlan");async function NR(){let e=Va({route:null}),t=om(),n=await yk(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Be?o:await lm(Be,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await wk(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let A=await yk(e,t,[Be]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=A,d=o,u=await wk(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await lm(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await ln(g,qd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,y=c?null:p?KR:CR,x=!!m?.linked||m?.profile===
Be;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof F.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(NR,"readContext");
function Id(e){let t=Oe(),[n,r]=N(()=>{let A=hk(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[o,i]=N(Md),[l,c]=N(!1),[d,u]=N(""),p=n.context??null,m=rm(p?.parts),h=mk(o,p?.locked,m);I(()=>{
if(n.phase!=="loading")return;let A=!0;return NR().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&ln(A,Yt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(S=>({...S,version:w.plugin.version})),()=>{})},[g]);let b=s(async()=>{
let A=sm(h.choices);r(S=>({...S,phase:"running",steps:A,step:0})),wn(!0);let w;try{w=await gk({ctx:e,choices:h.choices,...p,onStep:s(S=>r(k=>({...k,step:S})),"onStep")})}finally{wn(!1),h.choices.toolchain===
"delete"&&(cl(),t.resetQueries({queryKey:Ro}))}r(S=>({...S,phase:"done",summary:w}))},"run"),y=s(()=>{n.phase!=="running"&&(im(e),i(Md),u(""),r({phase:"closed"}))},"close"),x=s(async()=>{c(!0);try{let A=n.
summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&Va({route:null})!==A||w&&om()!==w)throw new Error("Hermes is on another connection now.");await F.restartGateway()!==!1&&(im(
e),await Vi())}catch(A){F.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.
notes,typed:d,type:u,choose:s((A,w)=>{u(""),i(S=>({...S,[A]:w}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Md).map(A=>[A,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loadin\
g"}),"open"),confirm:s(()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(A=>({...A,phase:"choose"}))},"back"),close:y,run:s(()=>{b()},"run"),canRestart:typeof F.restartGateway=="functi\
on",restarting:l,restart:s(()=>{x()},"restart")}}s(Id,"useReset");function vk({ctx:e}){let t=Id(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Pd}),a(dp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(hm,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(_d,{reset:t})]})}s(vk,"SettingsPage");var kk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Ak={hermes:kk};var Ek="background",Dd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Sk=me(null);function RR(e){let t=tt(e,Ek);return Dd.some(n=>n.id===t)?t:Dd[0].id}s(RR,"storedLook");function Od(e){
let t=oe(Sk)??RR(e),n=Me(r=>{e.storage.set(Ek,r),Sk.set(r)},[]);return[t,n]}s(Od,"useLook");var Gd=new Map(Bd.map(e=>[e.id,e]));function BR(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(BR,"browserEnv");function Ck({background:e,shown:t}){let n=D(null);return ce(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:BR(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(Ck,"BackgroundSlot");var PR=1230;function Kk({id:e}){let t=D(null),[n,r]=N(0);return ce(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/PR),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Ck,{background:Gd.get(e),shown:!0})})})}s(Kk,"BackgroundPreview");function Nk({ctx:e}){let[t]=Od(e),[n,r]=N(_u),o=t==="blank"?null:n,[i,l]=N([]);ce(
()=>{let d=s(()=>r(_u()),"update");return d(),Kg(d)},[]),o&&!Gd.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Gd.has(o)&&!i.includes(o)?[...i,
o]:i;return ce(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Ck,{background:Gd.get(d),shown:d===o},d))}s(Nk,"BackgroundLayer");var MR=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Qa({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(Qa,"row");function pn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Qa({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(pn,"choiceR\
ow");function Ja({on:e,set:t,...n}){return pn({...n,choices:MR,current:e,choose:t})}s(Ja,"toggleRow");function Tt({run:e,...t}){return{...Qa(t),open:e??null}}s(Tt,"actionRow");function wo({screen:e,...t}){
return{...Qa(t),screen:e}}s(wo,"screenRow");function An(e){return Qa(e)}s(An,"infoRow");function Rk({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?pn(
{...c,choices:o,current:i,choose:l}):{};return{...Qa(c),title:n,picked:e,pick:t,verb:r,change:d}}s(Rk,"itemRow");function Lr({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=Oe(),d=i?.[t],u=s(async p=>{let m=await ye(nl,{key:t,value:p}).catch(h=>({ok:!1,error:et(h,"change this sett\
ing")}));if(!m?.ok){F.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:rn})},"set");return r?
Ja({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?An({id:t,label:n,gap:o}):Ja({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(Lr,"useHermesSetting");var TR=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function _R(e){let t=ar(e)?[]:lr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Po("")},...t]}s(_R,"efforts");function IR({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=vl(e),l=r.flatMap(c=>c.models.map(d=>Rk({id:`${c.slug}:${d}`,label:vs(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(IR,"useModelRows");var DR={title:"Model",useRows:IR};function OR({ctx:e,studio:t}){let[n,r]=fu(),o=vl(e),i=Lr({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[pn({id:"start",label:"Start with",choices:TR,current:n,choose:r}),wo({id:"model",label:"Model",value:o.pick.model?vs(o.pick.
model):"",screen:DR}),o.effortOpen?pn({id:"effort",label:"Effort",choices:_R(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):An({id:"effort",label:"Effort"}),o.fastOffered&&Ja({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(OR,"useGameRows");var Bk={id:"game",label:"Game",useRows:OR};var dm="HermRetro Recorder",GR="https://github.com/HermRetro/hermretro-recorder",Pk={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},cm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Mk(){let[e,t]=N(null),[n,r]=N(!1),[o,i]=N(null),l=D(null),
c=D(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await at(m,oh,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&nt(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),I(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:Ee(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Mk,"useRecorder");function LR({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Mk(),[l,c]=N(!1),d=t?.release&&cm[t.state],u=t?.installed?.version??t?.release?.version,p=s(b=>{c(b),o("prepare")},"ask"),m=l?"Uninstall":r&&cm[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
jo,{title:`${m} ${dm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&An({id:"\
version",label:"Version",value:u}),An({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),An({id:"status",label:"Status",value:Pk[t?.state]??"…"}),d&&Tt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Tt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Tt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Tt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(GR)},"run")})],dialog:g}}s(LR,"useRecorderRows");var FR={title:dm,useRows:LR};function zR(){let{plan:e}=Mk(),t=e?.release&&cm[e.state]||
Pk[e?.state]||"…";return{rows:[wo({id:"recorder",label:dm,value:t,screen:FR})]}}s(zR,"useRows");var Tk={id:"external",label:"External",useRows:zR};var UR=["loading","choose","confirm"];function um(e){I(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(um,"useNotifyError");function jR(){let e=Wo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=ia(n?t:null);um(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>An({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let m=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(An({id:"providers",label:"Connected providers",value:m}))}return{start:u.length,
rows:[...u,Tt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),Tt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(jR,"useProvidersRows");var qR={title:"Provider\
s",useRows:jR};function WR(){let e=Wo({checks:!1});return um(e.error),{rows:[],below:a(oa,{binding:e.binding.current})}}s(WR,"useImageRows");var $R={title:"Image generation",useRows:WR};function HR({reset:e}){
let t=s(()=>Td(e)&&e.run(),"go");return a(jo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Td(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(HR,"TypeReset");function YR({studio:e,back:t}){let{reset:n}=e,r=D(n),o=D(!1);
return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>UR.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>pn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:am,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),Tt({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),Tt({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(HR,{reset:n})}}s(YR,"useResetRows");var VR={title:"Re\
set",useRows:YR};function QR({removal:e}){return a(jo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:$l})})}s(QR,"RemoveDialog");function JR({studio:e}){let t=Wo({checks:!1}),n=D(null),r=Hl({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return um(t.error),{rows:[Lr({studio:e,setting:"auto_update",
label:"Auto update"}),An({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&wo({id:"providers",label:"Model providers",gap:!0,screen:qR}),i&&wo({id:"images",label:"Image generation",
screen:$R}),Tt({id:"tools",label:"Game tools",value:l?"Repair":o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),br(o)&&Tt({id:"profile",label:"Studio p\
rofile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Tt({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),wo({id:"reset",label:"\
Factory reset",tone:"danger",gap:!0,screen:VR})],dialog:r.state==="confirm"&&a(QR,{removal:r})}}s(JR,"useStudioRows");var _k={id:"studio",label:"Studio",useRows:JR};var XR=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],ZR=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],eB=$r.map(e=>({id:e,label:Cl(e)}));async function tB(e){let t=await Dt(ah).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await sn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(tB,"openSkinsFolder");function nB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(nB,"SkinArt");function rB({ctx:e,studio:t}){let[n,r]=Fi(e),o=ve({queryKey:[W,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(Gn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=En(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[pn({id:"view",label:"View",choices:XR,current:n.view,choose:s(d=>r({view:d}),"choose")}),pn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),pn({id:"scale",label:"Scale",choices:eB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),pn({id:"panel",label:"Playtest panel",choices:ZR,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),Tt({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{tB(e)},"run")})],beside:a(nB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(rB,"usePlayerRows");var oB={id:"player",label:"Player",useRows:rB};function sB({ctx:e}){let[t,n]=Od(e);return{rows:[pn({id:"background",label:"Background",choices:Dd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(Kk,{id:t},t)})}}s(sB,"useLookRows");var iB={id:"look",label:"Look",useRows:sB};function aB({ctx:e,studio:t}){
let n=t.deviceSetup,r=ra(t.status?.deps?.device_cli);return{rows:[Lr({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),Tt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),Tt({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(bn.quickstart)},"run")})],dialog:n.dialog}}s(aB,"useChromaticRows");var lB={id:"chromat\
ic",label:"Chromatic",useRows:aB};function cB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Lr({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),Lr({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),Lr({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(cB,"useLabsR\
ows");var dB={id:"labs",label:"Labs",useRows:cB},Ik=[Bk,oB,iB,lB,Tk,_k,dB];var uB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Ok(e,t=!1,n=!1){return uB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(Ok,"footHints");function pB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(pB,"Value");var Dk=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Gk({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=D(
null);return ce(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Dk(["Enter"," "]),onKeyUp:c===
t?void 0:Dk([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(pB,{row:l})]},l.id)])})}s(Gk,"OptionRows");var Ld=-1;function fB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(fB,"nextTab");function mB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:y,beside:x,below:A,dialog:w,start:S=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((P,z)=>{let B=P.screen?()=>m(P.screen):P.open,M=P.change&&
(T=>{R(z),P.change(T)});return{...P,change:M,open:B&&(()=>{R(z),B(),h()})}}),v=u?o:o==null?S:Math.max(0,k.findIndex(P=>P.id===o)),C=k[v],R=s(P=>{i(u?P:k[P]?.id),c(!0)},"point"),E=s(P=>Math.max(u?Ld:0,
Math.min(k.length-1,v+P)),"next"),K=s(P=>E(P)!==v&&R(E(P)),"move");return d.current=(P,z)=>{if(P==="Escape")p();else if(l)if(P==="ArrowUp")K(-1);else if(P==="ArrowDown")K(1);else if(P==="ArrowLeft"||P===
"ArrowRight"){let B=P==="ArrowLeft"?-1:1;v===Ld?u(B):C?.change?.(B)}else if(P==="Enter"&&z)(C?.pick??C?.open)?.();else return!1;else return P==="ArrowUp"||P==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(Gk,{at:l?v:null,onHover:s((P,z)=>{R(P),g(z)},"onHover"),onLeave:s(
P=>{c(!1),b(P)},"onLeave"),onPoint:R,rows:k}),x&&a("div",{className:"cs-opt-aside",children:x}),A]}),a("div",{className:"cs-opt-foot",children:Ok(k,!!u,!l).map(([P,z])=>f("span",{children:[a("kbd",{children:P}),
z]},z))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(P=>P.stopPropagation(),"onKeyDown"),children:w},"dialog")]}s(mB,"OptionsBody");function hB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(hB,"Title");function Lk({ctx:e,studio:t,
onClose:n,tabs:r=Ik}){let[o,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:u},p]=N({screens:[],lit:!1}),m=D(null),h=D(null),g=D(!1),b=D(!1),y=D(null),x=r.find(E=>E.id===o),A=d.at(-1);I(()=>{let E=m.current,
K=E.ownerDocument,P=K.activeElement,z=new K.defaultView.MutationObserver(()=>{let B=K.activeElement;(B===K.body||E.contains(B)&&B.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return z.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{z.disconnect(),P?.focus?.({preventScroll:!0})}},[]),I(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let w=s((E,K)=>{i(E),c(K),S(!1),m.current?.focus?.({preventScroll:!0})},"pick"),S=s(E=>p(K=>({...K,lit:E})),"setLit"),k=s(E=>p(K=>({...K,screens:E(K.screens)})),"setScreens"),v=s(E=>{let K=!g.
current;p(P=>{let z=E(P.screens);return z===P.screens?P:{screens:z,lit:K}})},"turn"),C=A?{at:A.at,onBack:s(()=>v(E=>E.at(-1)?.key===A.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(K=>[...K.slice(0,-1),{
...K.at(-1),at:E}]),"setAt"),view:A}:{at:l,onBack:n,onTab:s(E=>w(fB(r,o,E),Ld),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{y.current=b.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,b.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(S(!0),E.preventDefault(),E.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||op(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(hB,{screens:d}),a(mB,{...C,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===Ld?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",
{"aria-selected":E.id===o,onClick:s(()=>w(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,keys:h,lit:u,onHover:s(E=>{let K=m.current?.querySelector("button:focus");K&&!E.contains(
K)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:s(E=>{let K=E.ownerDocument.activeElement;K===y.current&&E.contains(K)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>v(K=>[...K,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:S,studio:t},A?d.map(E=>E.title).join("/"):o)]})})}s(Lk,"OptionsMenu");function Fk({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(G,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(Fk,"SettingsButton");function pm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=D(null);return I(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(It,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(G,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f(
"span",{children:[a(G,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(Wu,{update:c}):null,!i&&a(Fk,{onToggle:o.toggle,open:!!o.menu})]}),o?.menu]})}
s(pm,"StudioNav");function zk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(it,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(it,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Kn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ke(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=ke(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Kn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(hs),"onClic\
k"),size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Xh,{command:Em})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(zk,"NotRunning");function gB(e,t){let n=tt(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(gB,"storedTab");function bB({page:e,shell:t}){let[n,r]=N(()=>gB(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Pe(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(bB,"TabbedPage");function fm({page:e,shell:t}){return Array.isArray(e.tabs)?a(bB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(fm,"PageView");var xB=["failed","running","done"];function Uk({reset:e}){return xB.includes(e.phase)&&[a("style",{children:Pd},"style"),a(_d,{reset:e},"dialog")]}s(Uk,"ResetRun");var jk=s(e=>[rn[1],Ro[1]].includes(e.queryKey[1]),"backendQuery");async function qk(e,t,n){if(!n())return;let r=Ee(),o=dh({rescan:!0}),i=s(()=>ut()===o,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:jk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&nn(r,c.route,
d)&&ul(r,c),"routeCurrent");e.prefetchQuery(Vd(l.data)),Nu(e,c,u)}e.invalidateQueries({queryKey:[W],predicate:s(c=>!jk(c)&&c.queryKey[1]!=="player","predicate")})}}s(qk,"refreshStudio");function mm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?gu():null}}s(mm,"pageVisit");function Wk({ctx:e}){let[t,n]=N({fast:!0,
pollDoctor:!1}),r=up(e),o=r.workspace,i=au(o,r.awaiting),l=ue(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Ah({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Is.Provider,{value:c.backend==="ok",children:a(fl.Provider,{value:c.canOpenPlayer,children:a(yB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(Wk,"StudioPage");function yB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=Oe(),[l,c]=N(()=>{let Ke=tt(e,"page","build");return mm(Zf(Ke)?Ke:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:b,statusKey:y}=n,x=b.isFetching||m.isFetching,A=u==="ok",w=mp({backend:u,doctor:m,status:b}),S=ut(),k=A?b.data.via_profile??null:null,v=A?!k&&
!!b.data.profile?.is_studio:null;ce(()=>{v!==null&&ph(S,v)},[S,v]);let C=D(null);(C.current===null||b.data&&!b.isFetching)&&(C.current=h1(b.data));let R=pk(C.current),E=R.find(Ke=>Ke.id===d)??R[0],K=E.
id,P=ue(()=>K===d&&l.workspace===t.workspace?l:mm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);ce(()=>{A&&P!==l&&c(Ke=>Ke===l?P:Ke)},[A,P,l]);let{buildSelection:z,buildPending:B,buildPlayer:M,visit:T}=P,
U=Me(Ke=>{c(ot=>ot.page==="build"&&ot.visit===T?Ke(ot):ot)},[T]),L=Me(Ke=>{U(ot=>ot.buildSelection===Ke?ot:{...ot,buildSelection:Ke})},[U]),O=s(Ke=>{U(ot=>({...ot,buildPending:Ke(ot.buildPending)}))},
"changeBuildPending"),q=!!b.data?.hardware_enabled,H=A&&(!!(m.data||m.verified)||m.isError),[$,ie]=N(null),Y=D(null),V=!!$&&$.session===o.data?.session&&$.installation===o.data.installation&&$.owner===
o.binding?.owner&&$.revision===o.binding.revision,ne=$o(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";I(()=>{$&&(!V||!ne)&&ie(null)},[$,V,ne]);
let ee=ne||o.state!=="ready"&&!o.buildReady&&!o.reconciling,re=V?"emulator":"build",fe=w.find(Ke=>Ke.id==="toolchain"),ae=A&&fe?.state==="todo",_=o.state==="ready"&&A,J=lp({ctx:e,enabled:_,polling:_&&
ae}),Z=rp({ctx:e,installing:J.starting||J.busy,installError:J.updateBlock,confirmInstallIdle:J.confirmIdle,maintain:o.request,running:_,status:b}),we=Mo(A?Dt:null);gp({doctor:m,install:J,setPolling:r,
studioActive:_,toolchainStep:fe});let ge=s((Ke,ot=null)=>{if(!R.some(Fr=>Fr.id===Ke))return;let vo=s(()=>{c(Fr=>Ke===Fr.page&&ot===null?Fr:mm(Ke,Fr.visit+1,t.workspace,ot)),Pe(e,"page",Ke)},"visitPage");
M&&(Ke!==d||ot!==null)?M.leave(vo):vo()},"go"),We=D(ge);We.current=ge,I(()=>Sh((Ke,ot)=>We.current(Ke,ot)),[]);let he=D(null);ce(()=>{if(!o.arrived)return;let Ke="buildHandoff:"+o.data.installation,ot=o.
data.session;he.current===Ke+ot||tt(e,Ke)===ot||(he.current=Ke+ot,Pe(e,Vr(t,"buildSelected"),"new"),Pe(e,Ke,ot),We.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let Ae=s(
()=>qk(i,b,g),"refresh"),de=mu({backend:u,canOpenPlayer:p,status:b,statusKey:y,page:K,buildPlayer:M}),{pageLive:pe,frameRef:Ge,readMetadata:Ye,retainingBuild:$e,actionsReady:Ve,canUseBackend:te,canHandoff:be,
canMovePlayer:De}=de,[Te,_e]=N(!1),rt=String(oe(hn).id),Ue=!ee&&Te,le=Id(e),At=eo(e,{options:!0,softwareOnly:!0,visible:Ue}),Ce=Mu({...de,returning:o.returning,canOpenPlayer:p,ctx:e,gated:ee,go:ge,isCurrentGateway:g,
optionsOpen:Te,page:K,running:A}),se=$e||!A&&Ce.playerVisible,Je={ambientStudio:!!v,draftFocus:Y,preparing:ne?o.data:null,setupModel:o.setupModel,ctx:ne||K==="build"?t:e,page:K,go:ge,refresh:Ae,refreshing:x,
backend:u,doctor:m,gateway:h,status:b,viaProfile:k,install:J,pluginUpdate:Z,hardwareOn:q,buildSelection:z,buildPending:B,buildPlayer:M,retainingBuild:$e,changeBuildPending:O,selectBuild:L,games:Ce.shelf,
gameList:Ce.gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,
focused:Ce.bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(
Ce.currentBuild),"later"),reload:s(()=>Ce.setEmu(Ke=>({id:Ce.game.id,reload:Ke.reload+1})),"reload"),refresh:s(()=>{Ae(),Ce.setEmu(Ke=>({id:Ke.id,reload:Ke.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.
setCapturesOpen(Ke=>!Ke),"toggleCaptures")}},Ze=!ee&&(A||se),Ne=ue(()=>({key:de.playerTarget,actionsReady:Ve,canUseBackend:te}),[de.playerTarget,Ve,te]),Qe=A?null:a(zk,{backend:u,gateway:h,onRefresh:Ae,
refreshing:x,status:b},"off"),mt=Ze?a(fr.Provider,{value:Ne,children:a(fm,{page:E,shell:Je},K==="build"?K+t.workspace:K)},"page"):ne?V?a(sp,{flow:o,ctx:e},o.data.session):a(fm,{page:Zf("build"),shell:Je},
"draft"):ee?a(cp,{flow:o,ctx:e},"first-run"):Qe,He=ne?V?"flush":"build":ee?"cs-fr-pad":Ze?E.pad??null:null,fn=_&&H&&!ee?w.find(Ke=>!Ke.complete):null,hi=Ze&&E.OverPlayer?a(E.OverPlayer,{shell:Je},"ove\
r"):null,gi=Ce.showPlayerStage||Ce.frameKey?pe?a(Rn,{ctx:e,frameKey:Ce.frameKey,frameRef:Ge,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.
stageRef,visible:Ce.playerVisible,over:hi},"player"):Ce.onEmulator?a(pr,{onBring:s(()=>Ot("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(ym,{className:`h-full cs-stud\
io-scroll${Ue?" cs-opt-lock":""}`,style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":ne?re:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?
"hidden":void 0,"--cs-hermes":`url("${Ak.hermes}")`,"--cs-cart":we?`url("${we.cart}")`:void 0},children:[a(ld,{},"style"),!ee&&a(Ju,{update:Z},"update-card"),!ee&&a(Xu,{update:Z},"update-dialog"),a(Uk,
{reset:le},"reset-run"),ne?a(pm,{pages:R.filter(Ke=>["build","games","emulator"].includes(Ke.id)),nav:{page:re},progress:a(Ul,{flow:o,onBuild:V?()=>ie(null):null},o.data.operation),onGo:s(Ke=>ie(Ke===
"emulator"?{session:o.data.session,installation:o.data.installation,owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(pm,{nav:{page:K,playing:!!(gi&&Ce.game&&Ce.
player.data?.url)},onGo:s(Ke=>{_e(!1),ge(Ke)},"onGo"),onRefresh:Ae,progress:o.buildReady?a(Ul,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Te&&m.verified&&m.refetch(),_e(Ke=>!Ke)},"toggle"),
menu:Te?a(Lk,{ctx:t,onClose:s(()=>_e(!1),"onClose"),studio:{games:Ce.gameList,read:Ye,ready:Ve,scope:de.metadataScope,status:b.data,statusKey:y,reset:le,deviceSetup:At}},rt):null},pages:R,update:Z,viaProfile:k},
"nav"),f("div",{className:He?`cs-pad ${He}`:"cs-pad",inert:Ue||void 0,children:[a(Nk,{ctx:e},"background"),fn?a(hp,{step:fn},"repair"):null,a(Dp.Provider,{value:C.current,children:mt}),ee?null:gi,!ee&&
He&&be&&Ce.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Je,canMovePlayer:De},"side"):null,!ee&&se?Qe:null,He?null:a(Zh,{ctx:e},"foot")]},"pad")]})})}s(yB,"StudioContents");var Vse={id:W,name:"hermretro",register(e){kh(e),fk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(vk,{ctx:e}),"render")}),e.registerMany([{id:"page",area:bm,data:{
path:ms},render:s(()=>a(Wk,{ctx:e}),"render")},{id:"nav",area:vm,order:60,data:{codicon:"game",label:"HermRetro",path:ms}},{id:"open",area:gm,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(ms),"run")}}])}};export{Vse as default};
