/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 de79aed0f9ed4e4069cc4516f6f6cd1d62dc1192f9ec3284ab949f03bbbfd45a
 * body: sha256 0de6e4991e0f16b2e5372e30168b06dcc824f8f1f63b67c5891b0d825efe6aa8
 */
var zA=Object.defineProperty;var s=(e,t)=>zA(e,"name",{value:t,configurable:!0});import{atom as ye,Button as j,Codicon as G,CopyButton as dl,Dialog as xt,DialogContent as yt,DialogFooter as Gt,DialogHeader as mt,DialogTitle as ht,host as L,Input as ul,ListRow as jm,MessageTextContent as _i,
PALETTE_AREA as qm,randomUuid as ir,ROUTES_AREA as Wm,SandboxedFrame as Hm,ScrollArea as kM,SegmentedControl as $m,SIDEBAR_NAV_AREA as Ym,Tip as Lt,ToolsetConfigPanel as Vm,useQuery as ke,useQueryClient as je,
useTheme as Qm,useValue as se}from"@hermes/plugin-sdk";import{createContext as Tt,createElement as SM,memo as $r,useCallback as Ge,useContext as Ze,useEffect as _,useId as pl,useLayoutEffect as de,useMemo as he,
useRef as I,useState as R,useSyncExternalStore as Jm}from"react";import{Fragment as We,jsx as a,jsxs as m}from"react/jsx-runtime";var $="hermretro",Es="/hermretro",_t="demo",Po={id:_t,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ae="hermretro",Zm=`hermes plugins enable ${$}`,Xm=`/settings?tab=plugins&agent=${$}&profi\
le=${Ae}`,To=`/capabilities?tab=plugins&plugin=${$}`,Pe="HermRetro";function Yr(e="accounts",t=Ae,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Yr,"providerSettings");function UA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(c){console.error(`[hermretro] a listener of "${r}" failed:`,c)}}}}s(UA,"createEv\
ents");var Ii=UA(),Cs=s((e,t)=>Ii.on(e,t),"on"),ar=s((e,t)=>Ii.emit(e,t),"emit");function yn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let c=s(()=>e===i,"active");return n.onDispose?.(()=>{c()&&(e=null,t(i),r?.())}),{active:c,add(l){typeof l=="function"&&i.push(l)}}}}s(yn,"createRegistration");var Se=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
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
benchmark_rate,gh=Se.benchmark_run,fl=Se.benchmark_run_start,bh=Se.benchmark_run_stop,xh=Se.benchmark_runs,yh=Se.benchmark_setup_save,vh=Se.benchmark_timeline,iu=Se.benchmark_transcript,au=Se.build,wh=Se.
build_restore,kh=Se.builds,Ah=Se.capture_image,Sh=Se.captures,Ks=Se.device_install,lu=Se.device_software,Di=Se.doctor,Un=Se.first_run,Eh=Se.game_build_status,Ch=Se.game_check_updates,_o=Se.game_contributions,
Oi=Se.game_delete,Ns=Se.game_go_back,Kh=Se.game_image,lr=Se.game_inspect,Ft=Se.game_install,cu=Se.game_jobs,Io=Se.game_share,jn=Se.game_share_setup,Nh=Se.game_thumb,Gi=Se.game_update,MM=Se.game_updates,
Rh=Se.games,Nn=Se.install,Bh=Se.page_art,qn=Se.player,ml=Se.plugin_setting,hl=Se.presentations,Mh=Se.recorder,Ph=Se.releases,Li=Se.remove_tools,Th=Se.reset,du=Se.reset_plan,_h=Se.skins_folder,Et=Se.status,
gl=Se.studio_profile;var jA=yn(),Do,qA=0,bl,ct=ye(0),Oo=ye(0),Rs=new Map,cr=new Map;function Ih(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Ih,"newDiscovery");function Bs(){try{
return L.state.profile?.get?.()??null}catch{return null}}s(Bs,"activeProfile");var cn=s(()=>L.activeConnectionId?.()??L.state.connectionId?.get()??null,"ambientConnection");function ue(){let e=cn(),t=Bs();
if(Do?.connectionId!==e||Do?.profile!==t){let n=Do,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?Rs.set(n.key,o):Rs.delete(n.key)}Do=
{connectionId:e,profile:t,key:r,id:++qA,stamp:Symbol(),discovery:Ih(Rs.get(r))},n&&bl?.(n)}return Do}s(ue,"routingVisit");var vn={get:ue,listen(e){let t=L.state.connectionId?.listen?.(e),n=L.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Dh(e,t){bl=t;let n=jA(e,()=>{let r=Do;Do=void 0,bl=void 0,Rs.clear();for(let{pending:o}of cr.values())for(let i of o)i();cr.clear(),r&&t(r)});n.add(L.state.
connectionId?.listen?.(ue)),n.add(L.state.profile?.listen?.(ue))}s(Dh,"watchRouting");var pt=s(()=>ue().discovery,"currentRouting");function Oh({owner:e=ue(),rescan:t=!1}={}){if(e!==ue())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Ih(null,t?0:r,n),bl?.(e),e.discovery}s(Oh,"forgetRoute");var uu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),xl=s((e,t)=>uu(t?.connectionId??
e.connectionId,at(t)??e.profile),"targetRouteKey"),yl=s((e,t)=>(cr.get(e)?.deletedAt??0)>t,"deletedAfter"),dn=s((e,t,n=0)=>!yl(xl(e,t),n),"routeStillPresent");async function Fi(e,t,n={},r,o=ct.get()){
let i=xl(e,t),c=s(()=>!yl(i,o),"stillPresent");if(!c())return{stillPresent:c,revision:o};let l=cr.get(i)??{deletedAt:0,pending:new Set};cr.set(i,l);let{promise:d,resolve:u}=Promise.withResolvers();l.pending.
add(u);let p;try{let f={...n,sync:!1},h=gt(t,Et,f,r);p=await Promise.race([h,d])}catch(f){if(c())throw f}finally{l.pending.delete(u),!l.deletedAt&&!l.pending.size&&cr.get(i)===l&&cr.delete(i)}return{data:p,
stillPresent:c,revision:o}}s(Fi,"readRouteStatus");function gt(e,t,n,r,o){return e?o!==void 0?L.requestProfile(e,t,n,r,o):r===void 0?L.requestProfile(e,t,n):L.requestProfile(e,t,n,r):r===void 0?L.request(
t,n):L.request(t,n,r)}s(gt,"requestRoute");function Gh(e,t){let n=ue(),r=uu(t?.connectionId??e.connectionId,at(t)??Ae),o=cr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=ct.get()+1,cr.set(r,o);let i=s(
(l,d)=>l?.route&&uu(l.route.connectionId??d,l.profile)===r,"matches");for(let[l,d]of Rs)i(d)&&Rs.delete(l);let c=n.discovery;i(c.selection,n.connectionId)&&(c.selection=null),c.scannedAt=0;for(let l of o.
pending)l();ct.set(o.deletedAt)}s(Gh,"forgetDeletedStudio");var Wn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Lh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Oo.set(Oo.get()+1))}s(Lh,"setAmbientStudio");function dt(){let{selection:e,ambientStudio:t}=pt();
return e?.profile===Ae?e:t||Bs()===Ae?{route:null,profile:null}:null}s(dt,"studioTarget");var Rt=s(()=>dt()?.route?.connectionId??cn(),"studioConnection"),Fh=3e4;function at(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(at,"routeProfile");async function WA(e,t){if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="function")return[];let n=await L.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(at(o)===Ae)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(WA,"profileRoutes");async function*zh(e,t,n){
let r=ct.get(),o=new Set;for(;t();){let i=ct.get(),c=await WA(e,t),l=n?c.filter(d=>at(d)===Ae):c.filter(d=>(d?.profile??at(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of l){if(!t())return;let u=xl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:f}=await Fi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;f()&&h&&(yield{
data:p,route:d,profile:at(d),stillPresent:f,revision:r})}catch{}if(n&&!yl(u,r))return}}if(!l.some(d=>yl(xl(e,d),i)))return}}s(zh,"probeRoutes");async function pu(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=pu(e),"resume")}}s(pu,"nextCandidate");function Uh(e,t){return pu(zh(e,t,!1))}s(Uh,"findRoute");function jh(e,t){return pu(zh(e,t,!0))}s(jh,"readStudioRoute");var vl=ye(0),wl=s(()=>vl.set(vl.get()+1),"toolsChanged"),Go=15e4;function Lo(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||at(e.route)===Ae))}s(Lo,"verifiedStudio");function qh(e){if(!Lo(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Ae:null,c=n?.connectionId??t.connectionId,
l=s(d=>t===ue()&&r===ct.get()&&d===pt(),"current");return{key:JSON.stringify([t.id,r,i,c,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([c,i??t.
profile]),current:l,request:s((d,u)=>gt(n,d,u),"request"),async status(d,u){if(!l(d))return null;let p=await Fi(t,n,{sync:!1},void 0,r);if(!u()||!l(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let f={route:n,profile:i??t.profile,connectionId:c};return{...p,data:{...p.data,
via_profile:i,doctorTarget:f}}}}}s(qh,"returningStudio");var El=Tt(()=>!0);function Ke(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ke,"describeRequestError");var Wh=ye(
null);function $h(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Bs(),connectionId:cn()}}s($h,"backendTarget");async function fu(e,t,n,r,o=null,i=null){let c=$h(
o,i);return t===Et?{...await Fi(e,o,n,r),profile:i,target:c}:{data:await gt(o,t,n,r),profile:i,target:c}}s(fu,"requestBackend");function nn(e,t={},n){let r=ue(),o=r.discovery;return Yh(r,o,()=>pt()===
o,e,t,n)}s(nn,"callBackend");function Hh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Hh,"keepFallbackProbe");async function HA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Fh)return;t.scannedAt=Date.now(),Hh(t,Uh(e,()=>pt()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Hh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(HA,"discoverFallback");async function Yh(e,t,n,r,o,i){let c=t.selection;if(c?.profile===Ae)try{return await fu(e,r,
o,i,c.route,c.profile)}catch(d){if(!Ke(d).notLoaded||!n()||t.selection!==c)throw d;t.selection=null}let l=t.selection;try{let d=await fu(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===l&&
(t.selection=null),r===Et&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ke(d).notLoaded||!n()||!t.selection?.route&&(await HA(e,t,n,l),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await fu(e,r,o,i,u.route,u.profile)}catch(p){throw Ke(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Yh,"callDiscoveredBackend");async function $A(e,t,n){let{data:r,profile:o,
target:i,stillPresent:c,revision:l}=await Yh(e,t,n,Et,{});if(!n())return null;if(c()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ae){let u=t.adoption??=
{first:jh(e,()=>pt()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Ae&&(t.scan=null,t.selection={route:p.route,profile:Ae}),t.selection.route===p.route))return{data:{...p.data,via_profile:Ae,doctorTarget:$h(p.route,Ae)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:c,revision:l}}s($A,"fetchStatus");var un=[$,"status"],Fo=[$,"doctor"],YA=yn(),kl;
function mu(e,t){return!t?.doctorTarget||dn(e,t.doctorTarget.route,t.routeRevision)}s(mu,"statusTargetPresent");function Al(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(Al,"statusMatchesSelection");function Vh(e){Dh(e,n=>{kl?.cancelQueries(
{queryKey:un,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),YA(e,()=>{kl=void 0}).add(ct.listen(()=>{kl?.invalidateQueries({queryKey:un,predicate:s(({queryKey:n,state:r})=>!mu(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Vh,"startBackend");function Sl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(Sl,"\
cancelQuery");async function VA(e,t,n,r){let o=ue();if(o.profile!==t||o.connectionId!==n)return Sl(e),null;let i=o.discovery,c=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),l=c?.promise,
d=s(()=>pt()===i&&(!l||c.promise===l&&c.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await $A(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(VA,"fetchStatusForQuery");async function zo(e,t,n){
if(!t())return Sl(e),null;try{let r=await n();return t()?r:null}finally{t()||Sl(e)}}s(zo,"fetchWhileCurrent");async function QA(e,t){if(e?.route)return L.requestProfile(e.route,Di,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return zo(t,()=>e.profile===Bs()&&e.connectionId===cn(),()=>L.request(Di,{},6e4))}s(QA,"fetchDoctor");function hu(e,t=Bs()){let n=e?.doctorTarget;return{queryKey:[
...Fo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>QA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(hu,"doctorQueryOptions");function JA(e,t,n,r){let o=s(({state:c})=>Math.max(c.dataUpdatedAt,c.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:un}).filter(({queryKey:c})=>c[3]===t&&c[4]===n&&c[5]===r?.key).sort((c,l)=>o(l)-o(c))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(JA,"lastStatus");function Qh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let c=je();_(()=>{kl=c},[c]);let l=se(L.state.gateway);se(L.state.connectionId??Wh),se(L.state.
profile??Wh),se(ct);let d=ue(),{connectionId:u,profile:p}=d,f=se(L.state.focusedSessionId),h=l==="open",g=s(()=>d===ue(),"isCurrentGateway"),x=[...un,f??null,p,u];o&&x.push(o.key);let y=ke({queryKey:x,
queryFn:s(P=>VA(P,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(P=>e?4e3:o&&P.state?.data?.ok&&!P.state.error?Go:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>JA(c,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,C=!!b?.ok,v=b?.doctorTarget,A=s(()=>g()&&n&&h&&C&&!y.isError&&mu(d,b)&&(!v||Al(d,v)&&(b.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&mu(d,b)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&C&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,S=hu(y.data,p),N=c.getQueryState?.(S.queryKey),E=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),M={...ke({...S,enabled:n&&r&&(!w||t||!!E)&&h&&C&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
F="checking";return h?i?F="checking":y.isError?F=Ke(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?F="error":C&&(!o||k&&Al(d,v))&&(F="ok"):F="offline",{backend:F,canOpenPlayer:A,connected:h,
doctor:M,gateway:l,isCurrentGateway:g,status:y,statusKey:x}}s(Qh,"useBackend");async function zt(e,t={},n){let r=pt().selection?.route;return gt(r,e,t,n)}s(zt,"callStudio");function Cl(e,t){let n=ue();
return r=>n!==ue()||!t()?(Sl(r),null):zt(qn,{id:e},3e4)}s(Cl,"studioPlayerRequest");async function gu(e=zt,{catalog:t=!1}={}){let n=await e(Rh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(gu,"readGamesShelf");async function we(e,t={},n,r){let o=dt();if(!o)throw new Wn;return gt(o.route,e,t,n,r)}s(
we,"callStudioOnly");function et(e,t){let{message:n,notLoaded:r}=Ke(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(et,"studioEr\
ror");function Le(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Le,"stored");function Te(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Te,"remember");var zi=null;function Jh(e){return zi=e,()=>{zi===e&&(zi=null)}}s(Jh,"lendGo");async function xu(e,t){try{return await L.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(xu,"insertText");
async function ZA(e,t,n,r){let o=s(i=>new Promise(c=>e.setTimeout(c,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await xu(t,n))return!0}return!1}s(ZA,"insertWhenMount\
ed");var bu=s(()=>L.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function XA(e,t,{fresh:n=!1,target:r=dt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let l=await e.os.writeClipboard(t).catch(()=>!1);L.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${l?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await xu(null,t)){bu();return}if(!o())return;let l=L.state.focusedSessionId.get();if(l&&await xu(l,t)){bu();return}}if(!o())
return;if(typeof L.newChat=="function")try{if(await(i?L.newChat(r.chatRoute??i):L.newChat()),await ZA(e,"new",t,o)){bu();return}}catch{}if(!o())return;let c=await e.os.writeClipboard(t).catch(()=>!1);
L.notify(c?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(XA,"\
sendPromptToChat");var Wt=s(e=>!!e&&e.id!==_t&&e.source!==!0,"chatless");function rn(e,t,n=null,r=()=>!0){if(r()){if(t.id===_t)return n?XA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Wt(t)){if(n&&ar("g\
ames.chatPromptRequested",{game:t,prompt:n}),zi){zi("build",t.id);return}Te(e,"page","build")&&Te(e,"buildSelected",t.id),L.navigate(Es)}}}s(rn,"openGameChat");var dr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ur=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function pr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...dr,["ultra","Ultra","Maximum reasoning"]]:dr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(pr,"effort\
Levels");var Uo=s(e=>dr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function wt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,c)=>(n.push(`${c}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,c)=>(n.push(`${c}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let c=r[r.length-1];/^\d+$/.test(i)&&c&&/\d$/.test(c)?r[r.length-
1]=`${c}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(wt,"modelName");
var Ms=s(e=>{let{name:t,tags:n}=wt(e);return[t,...n].join(" ")},"modelTitle"),yu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Vr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Vr,
"providerMarks");var eS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},tS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},nS=new Map(Object.entries(tS).flatMap(([e,t])=>t.map(n=>[n,e]))),Zh=s(e=>eS[nS.get(String(e??"").toLowerCase())]??null,"providerBrand");var rS=[`${$}-session`,"page-art"];function jo(e=null){let{data:t}=ke({queryKey:rS,queryFn:s(()=>e(Bh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(jo,"usePageArt");function Xh(e){let t=jo()?.logos,n=Zh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Xh,"useProvider\
Logo");function pn({slug:e,letters:t,className:n,fallback:r}){let o=Xh(e),i=Qm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(pn,"ProviderMark");var qo="*starred",fr=s((e,t)=>`${e}:${t}`,"starKey");function eg(e,t,n,r){return he(()=>{let o=s((c,l)=>({model:l,provider:c.slug,providerName:c.name,caps:c.capabilities?.[l]??null}),"row");if(n)return e.
map(c=>({name:c.name,rows:c.models.filter(l=>l.toLowerCase().includes(n)||wt(l).name.toLowerCase().includes(n)).map(l=>o(c,l))})).filter(c=>c.rows.length);if(t===qo)return[{name:null,rows:e.flatMap(c=>c.
models.filter(l=>r.has(fr(c.slug,l))).map(l=>o(c,l)))}];let i=e.find(c=>c.slug===t);return i?[{name:null,rows:i.models.map(c=>o(i,c))}]:[]},[e,t,n,r])}s(eg,"useModelRows");function tg({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((c,l,d,u={})=>m("button",{"aria-label":l,"aria-pressed":n===c,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(c),"onClick"),title:l,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:l})]},c),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(qo,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(c=>i(c.slug,c.name,a(pn,{className:"cs-b-mp-pmark",letters:t.get(c.slug),slug:c.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}s(tg,"ProviderRail");function oS({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:c,onChoose:l,onStar:d}){let u=wt(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>l(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(pn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),c?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(G,{name:i?"star-full":"star-empty",size:12})})]})}s(oS,"ModelRow");function ng({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:c,picked:l,many:d=!1,full:u=!1,stars:p,onChoose:f,onStar:h,empty:g,withProvider:x}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!l(y))&&(b.preventDefault(),f(y))},"onKeyDown"),placeholder:c,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(C=>a(oS,{closed:u&&!l(C),many:d,
mark:t.get(C.provider),on:l(C),onChoose:f,onStar:h,row:C,starred:p.has(fr(C.provider,C.model)),withProvider:x},fr(C.provider,C.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(ng,"ModelList");
var Ps=s(e=>()=>{e(),L.navigate?.(Yr("accounts",void 0,Rt()))},"connectProvider");function Ui(e){let[t,n]=R(()=>{let o=Le(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Te(e,"buildModelStars",[...i])},
"toggle")]}s(Ui,"useModelStars");function ji(e,t,n=null){let[r,o]=R(null),[i,c]=R(""),l=r===qo||e.find(f=>f.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=eg(e,l,d,t);return{activeTab:l,groups:u,
needle:d,openTab:s(f=>{o(f),c("")},"openTab"),query:i,setQuery:c}}s(ji,"useModelBrowse");function sS({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===qo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(sS,"listHead");function iS({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===qo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(iS,"\
listEmpty");function qi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:c,onChoose:l,onConnect:d,starredNote:u=null,starredEmpty:p,failed:f,known:h,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:C,needle:v,openTab:A,query:k,setQuery:w}=e,S=t.find(N=>N.slug===b)??null;return[a(tg,{marks:n,onConnect:d,onTab:A,providers:t,tab:v?null:b},"rail"),a(ng,{empty:iS(e,p,f,h),full:y,groups:C,
head:sS(e,S,g,u),many:x,marks:n,onChoose:l,onStar:s(N=>o(fr(N.provider,N.model)),"onStar"),picked:c,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&b===qo},"list")]}s(
qi,"ModelBrowser");var rg=5e3,og="modelCatalogs",aS=4,vu=new Map,wu=null,Wi=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),Kl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),ku=s((e,t)=>Kl(e).find(n=>n?.slug===
t.slug),"rowOf");function Au(e){wu=e??null,vu.clear()}s(Au,"keepCatalogs");function sg(){let e=Le(wu,og);return Array.isArray(e)?e.filter(Array.isArray):[]}s(sg,"saved");var ig=s(e=>vu.get(e)??{providers:sg().
find(([t])=>t===e)?.[1]},"settledOn");function ag(e,t){let n=Wi(e),r=Wi(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(ag,"keepListed");function lS(e,t){let n=ig(e),r=Kl(t).map(o=>o.total_models>Wi(o).length?ag(ku(n,
o),o):o).map(({slug:o,models:i,capabilities:c})=>({slug:o,models:i,capabilities:c}));vu.set(e,{providers:r}),Te(wu,og,[...sg().filter(([o])=>o!==e).slice(1-aS),[e,r]])}s(lS,"settle");var cS=s((e,t)=>Kl(
t).length?{...t,providers:t.providers.map(n=>ag(ku(e,n),n))}:t,"keepModels"),dS=s((e,t)=>Kl(t).some(n=>Wi(ku(e,n)).some(r=>!Wi(n).includes(r))),"leavesOut");function Hi(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),c=i?.promise,l=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===l?u:{answer:ig(l),since:null},f=await r(),h=p.since!==null,
g=h&&d-p.since<rg;return h&&!g&&!dS(p.first,f)?(i?.promise===c&&o()&&lS(l,f),{answer:f,source:l,since:null}):{answer:cS(p.answer,f),latest:f,source:l,since:g?p.since:Date.now(),first:g?p.first:h?null:
f}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?rg:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Hi,"catalogRead");var Nl=new Set(["openai-codex","openai-api"]),Qr=s((e,t)=>Nl.has(e)&&t?.fast===!0,"hasFastMode"),Ts=s((e,t)=>({model:t.model,provider:t.provider,...e&&!Qr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Rl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(Rl,"confirmedProvider");function Su(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Rl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(Su,"allowedDraft");function Eu(e,t){if(!dt()||!e?.latest()||e.owner!==ue()||e.source!==Rt()||e.revision!==ct.get()||e.studio!==Oo.get()||!Su(e,t))throw new Error("Choose \
an available studio model.")}s(Eu,"requireDraftRoute");function $i(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s($i,"useModelReturn");var Cu=0,lg=ye(0);function Ku(e,t){let n=he(()=>ye(++Cu),
[e,t]);return $i(!0,()=>n.set(++Cu)),de(()=>()=>n.set(++Cu),[n]),n}s(Ku,"useDraftCatalogVisit");function Wo(e,t=!0,n=lg){let r=se(vn),o=se(L.state.gateway),i=se(ct),c=se(Oo),l=dt(),d=Rt(),u=je(),p=se(
n),f=[$,"models",d,e??"profile",r.id,i,c,p],h=t&&o==="open"&&!!l,g=s(()=>n.get()===p&&Rt()===d&&ue()===r&&ct.get()===i&&Oo.get()===c,"current"),x=Hi(u,f,()=>d,()=>we("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>zo(A,g,x.queryFn),"queryFn"),b=ke({...x,select:e?x.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});$i(h&&
n===lg,()=>b.refetch?.({cancelRefetch:!1}));let C=u.getQueryState?.(f)?.dataUpdateCount,v=he(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!l)return null;let A=s((w,S)=>({...w,owner:r,revision:i,
studio:c,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(f);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===S},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:f,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:f,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(f);return!g()||!w?.
data?null:A(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...A(b.data,C),afterInstall:k}},[e,b.data,b.isError,b.isPending,l,r,i,c,d,C,n,p]);return{...b,data:v}}s(Wo,"useModel\
Options");var dg="buildModel",Nu=ye({saves:0,unsaved:null});function Bl(e){let t=Le(e,dg);return t&&typeof t=="object"?t:{}}s(Bl,"savedDraftModel");function Ml(e,t){Nu.set({saves:Nu.get().saves+1,unsaved:Te(e,dg,
t)?null:t})}s(Ml,"saveDraftModel");var uS=s((e,t)=>!e||!ur(e)&&pr(e).some(([n])=>n===t),"effortAllowed");function cg({effort:e,...t},n){return e&&uS(n,e)?{...t,effort:e}:t}s(cg,"withEffort");var Ho=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Yi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Ru=s((e,t,n)=>Yi(e,t)?.capabilities?.[n]??null,"modelCaps"),Vi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Pl(e,t){let{unsaved:n}=se(Nu),r=Wo(null,t,e.modelVisit),o=n??Bl(e),i=o.provider||o.model?o:r.data,c=Su(r.data,i)?i:null,l=Ho(r.data),d=Ru(l,c?.provider,
c?.model),u=cg({...c!==o?{}:o,model:c?.model,provider:c?.provider},d);return[u,s(f=>{(f.effort??"")!==(u.effort??"")&&!Vi(f,r)||Ml(e,cg(f,Ru(l,f.provider,f.model)))},"update"),r]}s(Pl,"useDraftPick");
function Tl(e){let[t,n,r]=Pl(e,!0),o=he(()=>Ho(r.data),[r.data]),i=Yi(o,t.provider)?.slug??t.provider,c=Ru(o,t.provider,t.model);return{pick:t,providers:o,connected:r.data?.providers?.filter(l=>l?.authenticated).
length,pending:r.isPending,slug:i,caps:c,fastOffered:Qr(i,c),effortOpen:Vi(t,r),change:s(l=>n({...t,...l}),"change"),chooseModel:s((l,d)=>n({...t,...Ts(t.fast,{model:d,provider:l.slug,caps:l.capabilities?.[d]??
null})}),"chooseModel")}}s(Tl,"useNewChatModel");var ug="buildStartWith",Jr=ye(!1),Bu=null,pg=null;function Mu(e){pg=e}s(Mu,"setStartPlanListener");function Pu(e){Bu=e??null;try{Jr.set(Bu?.storage?.get(ug,null)==="plan")}catch{}}s(Pu,"restoreStartPl\
an");function Tu(){let e=s(t=>{Jr.set(t),Te(Bu,ug,t?"plan":"build"),pg?.(t)},"choose");return[se(Jr),e]}s(Tu,"useStartPlan");async function Qi(e,t){let n=await e(Eh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Qi,"readGameBuildStatus");async function mr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await zt(Ah,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:et(n,"save screenshots")}}}s(mr,"saveCapture");function pS(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(pS,"annotationText");async function Ji(e,t,n,r=()=>!0){if(!t||Wt(t)||!r())return;let{path:o,failure:i}=await mr(t,typeof n.image=="string"?n.image:"");r()&&(await rn(e,t,pS(t,n,o),r),i&&L.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Ji,"annotateGame");async function Zi(e,t,n,r=()=>!0){if(!t||Wt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:c}=await mr(
t,o);if(!r())return;let l=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await rn(e,t,l,r),c&&L.notify({kind:"warning",message:`The screenshot was not saved: ${c}`})}s(Zi,"askAboutGame");var Ht=ye(null),_s=new Set,Xi=new Map;function _l(e,t=()=>{}){let n=[..._s].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(_l,"afterSaves");var Ut=s((e,t=()=>{})=>{if(Ht.get()!==e&&!Xi.has(e)){let n=s(o=>()=>{Xi.delete(e),o()},
"settled"),r=_l(n(()=>Ht.set(e)),n(t));r&&Xi.set(e,r)}},"claimLive"),wn=s(e=>{Xi.get(e)?.(),Xi.delete(e),Ht.get()===e&&Ht.set(null)},"releaseLive"),Is=s((e,t)=>Ht.get()===e?_l(t):t(),"leaveLive");var fS=ye(null),Dl="emulatorGame";function fg(e){let t=Le(e,Dl);return typeof t=="string"&&t?t:null}s(fg,"pickedGame");function mg({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),c=i.
current,l=c&&c.frame===e?.current&&c.target===t&&c.selection===r;return de(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!l)&&(i.current=null)}),
o??(l&&c.profile!==n?c.game:null)}s(mg,"useMountedGame");function ea(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(ea,"playerBackend");var Il=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function _u({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let c=je(),l=I(null),d=I(!1),u=I(null),p=ue(),f=pt().selection,h=ea(p,f),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&dn(p,h.route,g),b=x||e==="checking",C=l.current,v=C&&dn(C.owner,C.route,C.revision),
A=v&&C.key===h.key,k=A||v&&C.owner===p&&C.connection===h.connection&&!!C.route!=!!h.route,w=v&&(b&&C.owner===p||(f?.route?A:p.connectionId===C.owner.connectionId&&(C.route||p.profile===C.owner.profile))),
S=y?{...h,owner:p,revision:g,frameKey:k?C.frameKey:JSON.stringify([h.key,g]),token:A?C.token:{}}:(b||e==="failed")&&w?C:null,N=y;de(()=>(l.current=S,d.current=N,()=>{d.current=!1}),[S,N]);let E=se(Ht),
K=E==="page",M=I(null),F=se(i?.mountedGame??fS),P=!N&&!!(S&&K&&M.current),B=!N&&!!(S&&o==="build"&&i&&(F||u.current===i));de(()=>{u.current=B?i:null},[B,i]);let T=s(()=>!!(S&&p===ue()&&l.current?.token===
S.token&&dn(S.owner,S.route,S.revision)),"stillCurrent"),U=s(()=>ea(p,pt().selection).key===S.key,"onServingBackend"),O=I(null);de(()=>{O.current=()=>d.current&&T()&&t()&&U()});let D=S?.token,W=Ge(()=>!!(D&&
p===ue()&&D===l.current?.token&&O.current?.()),[p,D]),H=s(()=>{if(!T()||!Il(S,l.current))return!1;let Y=L.state.focusedSessionId.get()??null,V=c.getQueryData([...un,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||Il(S,ea(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:K,frameRef:M,buildFrame:F,retainingEmulator:P,retainingBuild:B,canUseBackend:W,actionsReady:N,
canMovePlayer:s(()=>H()&&Il(S,ea(p,pt().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>zo(Y,H,()=>V((ne,ee)=>{let te=ea(p,pt().selection),me=Il(S,te)?te.route:S.route;return gt(me,ne,ee)})),"readM\
etadata"),canHandoff:!!(S&&h.key===S.key),playerTarget:S?.frameKey??"null",gamesProfile:S?.viaProfile??null,metadataScope:S?.key??null}}s(_u,"usePlayerContinuity");var hr=ye({});function Iu({gameId:e,...t}){hr.set({...hr.get(),[e]:t})}s(Iu,"notePresented");function hg(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=we(
hl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ke(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:hr.get(),since:n,
capture:o,startedChat:e}}s(hg,"selectionState");async function Ol(e,t){let n=hg(e,t);return await n.capture(),n}s(Ol,"playerSelection");function Du(){let e=ye(hg()),t=ye(null),n=null,r=s(i=>Is(`build:${t.
get()}`,i),"leave"),o=s((i,c=()=>{})=>{n=null,r(()=>{e.set(i),c()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let c=i?Ol():null;if(n=c,c){let l=await c;n===c&&o(l,i)}}}}
s(Du,"createBuildPlayerVisit");var kt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),$t=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),qT=Object.freeze(["full","screen","device"]),WT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),$o=160,Rn=144,gg=850/1440,bg=.621177;var Zr=Object.freeze(["fit",2,3,4]),Gl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),mS=s(e=>({width:$o*e,height:Rn*e}),"screenAt"),hS=s(e=>{let t=$o*e/bg;return{width:t,height:t/gg}},"deviceAt");function gS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(gS,"largestStep");function xg(e,t,n){let r=e==="device"?hS:mS,o=gS(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:Zr.filter(c=>c==="fit"||c<=o)}}s(xg,"playerSize");var wg="inlinePlayer",yg={view:"screen",scale:"fit",finish:"",panel:!1},Ou=ye(null);function kg(e){let t={...yg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Zr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:yg.finish,panel:t.panel===!0}}s(kg,"clean");var vg=s(e=>Ou.get()??kg(e.storage.get(wg,null)),"current");function ta(e){
let t=se(Ou)??vg(e),n=Ge(r=>{let o=kg({...vg(e),...r});e.storage.set(wg,o),Ou.set(o)},[]);return[t,n]}s(ta,"usePlayerPrefs");var Ll=new Map,na;function bS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return na??=new IntersectionObserver(n=>{for(let r of n)Ll.get(r.target)?.(r.isIntersecting)}),Ll.set(e,t),na.
observe(e),()=>{Ll.delete(e),na.unobserve(e),Ll.size||(na.disconnect(),na=null)}}s(bS,"observe");function Yo(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?bS(t.current,r):void 0,[e]),[t,n]}
s(Yo,"useOnScreen");var xS={get:s(()=>null,"get")};function Ag(e,t){let n=se(L.state.profile??xS),r=pt().selection?.profile??n,o=e?.imageVersion,i=e?.id,c=ke({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let l=await zt(
Kh,{id:i,version:o});if(l?.ok!==!0)throw Object.assign(new Error(l?.error||"Could not read the game image."),{code:l?.code});return l},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
l=>t&&l.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((l,d)=>l<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:c.data??null,pending:!c.data&&!c.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(Ag,"useGameImageQuery");function fn(e,t){return Ag(e,t).image}s(fn,"useGameImage");function gr(e){let[t,n]=Yo(!!e?.imageVersion),{image:r,pending:o}=Ag(
e,n);return[t,r,o]}s(gr,"useVisibleGameImage");function Vo({game:e,...t}){let[n,r,o]=gr(e);return a(jt,{...t,image:r,imageRef:n,pending:o})}s(Vo,"Cartridge");function jt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:c=!1,play:l=!1,
onClick:d,className:u=""}){let p=e?.thumb,f=e?.cover,h=I(!1);return h.current||=n,m("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:c,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:f?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):m("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!f?m("span",{className:"nocover",children:[a(G,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,l?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",
size:22})})},"hov"):null]})}s(jt,"CartridgeButton");var Gu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ds(e){return`Build ${Gu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ds,"buildPrompt");function Lu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:c,selectedId:l}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=pt(),p=s((N,E)=>t?
zo(N,()=>t.current(u),()=>E(t.request)):c(N,E),"read"),f=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==f||h.id!==l)&&g(null);let x=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?E=>t&&E.state?.data&&
!E.state.error?Go:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=ke({...x(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,E=>gu(E,{catalog:!0})),"queryFn")}),b=ke({...x(r&&!n),queryKey:d,
queryFn:s(N=>p(N,gu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),C=!y.data&&b.data?{...y,data:b.data}:y,v=Array.isArray(b.data?.games)?b.data.games:[],A=(b.data??y.data)?.demo,k={...Po,
...A&&typeof A=="object"?A:{},id:_t},w=h?.scope===f&&h.id===l?y.data?.games.find(N=>N.id===l):null;return{games:b,demo:k,gameList:v,shelf:n?C:b,catalogPick:w,seedPlay:s(N=>g({id:N,scope:f}),"seedPlay")}}
s(Lu,"useGamesShelf");function Ct(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Ct,"formatBytes");function Sg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(Sg,"ago");function Fu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let c=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,l=null,d=s(()=>{l!==null&&(clearInterval(l),l=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||c?.matches){d();return}r&&i.current(),l===null&&(l=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),c?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),c?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Fu,"useVisibleInterval");function Bn(e,t=1e3){let[n,r]=R(()=>Date.now());return Fu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Bn,"useNow");function Os(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Os,"spanWords");function ra(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(ra,"clock");function Gs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Gs,"timeOfDay");function Ls({since:e}){let t=Bn(!!e);return e?ra(t-e):""}s(Ls,"Elapsed");function Fl(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,c;function l(){clearTimeout(c),
!i&&document.visibilityState!=="hidden"&&(c=setTimeout(d,t))}s(l,"schedule");async function d(){if(clearTimeout(c),!(i||document.visibilityState==="hidden")){if(o.current){l();return}o.current=!0;try{
await r.current()}finally{o.current=!1,l()}}}return s(d,"check"),l(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(c),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Fl,"useVisibleRefresh");var zl={gbstudio:"GB Studio",gbdk:"GBDK"},Fs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function zu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?zl[e.kind]??e.kind??null:null,e.rom?.size?Ct(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Sg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(zu,"gameMeta");function Uu(e){return`The last build of ${Gu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Uu,"fixPrompt");function ju({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=je();_(()=>Cs("games.removed",c=>{let l={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...l,predicate:d}),i.invalidateQueries(l),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!c?.id||!o())&&(c.id===t?r?.():c.id===e&&n?.())}),[i,e,t,n,r,o])}
s(ju,"useRemovedGames");var qu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",qe="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var kn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function qt({ctx:e,href:t,children:n,variant:r="link"}){return m(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(G,{name:"link-external",size:12})]})}
s(qt,"ExternalLink");function Eg({command:e}){return m("div",{style:{...qu.row,gap:4},children:[a("code",{className:"font-mono",style:qu.code,children:e}),a(dl,{appearance:"icon",label:"Copy command",
text:e})]})}s(Eg,"CommandLine");async function mn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);L.notify({kind:"info",message:o?n:t})}}s(mn,
"revealOrCopy");function Cg({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(qt,{ctx:e,href:kn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Cg,"Footer");function zs({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(zs,"PageHead");function Us({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[c,l]=R(!1);return a(Lt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(j,{disabled:t||c,onClick:s(async()=>{l(!0);try{await e()}finally{l(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(G,{name:c?"loading":n,size:14,spinning:c}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Us,"AsyncButton");function Mn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Mn,"Lede");function oa({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(oa,
"Small");var Kg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function rt({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Kg,pathLength:100}),a("path",{className:"run",d:Kg,pathLength:100})]}),a("span",{children:e})]})}
s(rt,"Working");function Ul(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Ul,"playableSha");function jl(e){return e?.web?.buildId??Ul(e)}s(jl,"playableIdentity");function Qo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=jl(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Qo,"playableUpdate");function Rg(e,t){return t?.isError?Ke(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":et(t.error,"run the player"):e?.
id===_t&&t?.data?.error?String(t.data.error):null}s(Rg,"playerFailure");function Pn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Rg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Pn,"PlayerNotice");function Ng({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(rt,{children:`Starting the player for ${e.title}…`})})}s(Ng,"Starting");
var yS=8e3;function vS(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),yS);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(vS,"useFrameShown");function Tn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:c,frameKey:l,onLoad:d,ctx:u,query:p="",over:f=null}){let h=vS(l??null,o),g=null;if(e){let x=n?.data;Rg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Mn,{children:x.error}),Wt(e)?null:a(Us,{icon:"comme\
nt-discussion",run:s(()=>rn(u,e,Ds(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[h?null:a(Ng,{game:e},"starting"),a(Hm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},l)]:g=a(Ng,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(rt,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:c,children:[g,f]})}s(Tn,"PlayerStage");function br({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Mn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(j,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(br,"PlayerAway");var qs=ye(new Map),js=null;function Bg(e){return se(qs).get(e)??{}}s(Bg,"useInstallation");function Mg(e,t){de(()=>{if(t)return js=e,()=>{js===e&&(js=null)}},[e,t])}s(Mg,"usePlayingRequest");function Wu(e,t){
qs.set(new Map(qs.get()).set(e,t))}s(Wu,"update");function Hu(e,t){return qs.get().get(e)?.pending?!1:(Wu(e,{pending:t,held:null,saving:[]}),!0)}s(Hu,"restoreSwap");async function $u(e,t){let n=qs.get().
get(e);if(n?.pending)return"This game is already changing.";let r=js?.id===e?js:null,o=r?[..._s].map(c=>c()).filter(Boolean):[];if(Wu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(c=>c.kept))).every(Boolean))return sa(e,t,!1),"Could not save the game. Try again."}s($u,"holdForSwap");function sa(e,t,n){let r=qs.get().get(e);if(r?.pending===t){if(!n&&r.held===js)for(let o of r.
saving)o.resume();Wu(e,{revision:n?t:r.revision})}}s(sa,"finishSwap");var Pg=0,Ws=Tt(!0),xr=Tt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Tg=ye(null),Ig=ye(null),Dg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function wS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:c}){if(r&&await r.catch(()=>{}),!c()||L.state.gateway.get()!=="open"||!t.isActive()||Dg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let l={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>gt(i.route,qn,l,d),"queryFn")}).catch(()=>{})}s(wS,"recoverOpen");function Yu(e,t,n){
let r=s(c=>c.getObserversCount()>0&&!c.state.data?.url&&(c.state.fetchStatus!=="idle"||c.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(c=>[c,{promise:c.promise,expectedCount:Dg(c)+ +(c.state.fetchStatus!=="idle")}]));Ig.set({target:t,isCurrent:n,attempts:i})}s(Yu,"recoverPlayerOpens");function _g(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(_g,"unavailable");function Jo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:c=!1,target:l=null,canRequest:d=!0}){let u=Ze(Ws),{revision:p,
pending:f,held:h}=Bg(t),g=u&&d&&!f,x=je(),y=se(Ig);se(L.state.connectionId??Tg),se(L.state.profile??Tg);let b=ue(),[C,v]=R(null),[A,k]=R(()=>({target:l,visit:b,id:t,reload:n,revision:p,enabled:r,empty:_g(
o,null),key:++Pg})),[w,S]=R(null),N=C?.key===A.key?C:null,E=_g(o,N),K=c&&g?Qo(o,N):null,M=A.visit!==b&&(!N||l===null&&A.visit.connectionId!==b.connectionId),F=A.id===t&&A.revision!==p,P=F||M||A.target!==
l||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==E||K&&K!==A.build,B=P&&!F&&r&&!!N&&w!==A.key,T=P&&!B?{target:l,visit:b,id:t,reload:n,revision:p,enabled:r,empty:E,build:K,key:++Pg}:A;T!==A&&k(T),_(
()=>{B&&_l(()=>S(A.key))},[B,A.key,l,t,n,K]);let U=he(()=>[$,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),O=ke({queryKey:U,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),D=f&&T!==h?{isPending:!0}:O,{url:W,buildId:H,romSha256:q,builtAt:ce}=D.data??{};return Mg(T,r&&!!W),_(()=>{if(!r||!g||!y)return;let Y=x.getQueryCache().find({queryKey:U,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),wS(x,Y,T.id,V,y))},[r,g,y,x,U,T.id]),_(()=>{r&&W&&v({key:T.key,url:W,buildId:H,romSha256:q,builtAt:ce})},[T.key,r,W,H,q,ce]),{player:D,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(Jo,"usePlayerQuery");function Og(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,c=!1;for(let l=4;l<i.length&&!c;l+=4)c=i[l]!==i[0]||i[l+1]!==i[1]||i[l+2]!==i[2];t(c?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Og,"shrinkFrame");function ia({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:c}){let[l,d]=R(null),u=I(null),p=I(new Set),f=je();return de(()=>{if(!r||!o||!l||l.frame!==t.current||l.key!==n||p.current.
has(r))return;(u.current?.loaded!==l||u.current.gameId!==r)&&(u.current={gameId:r,loaded:l,attempts:0});let h=u.current,g=0,x,y=s(v=>v===g&&!document.hidden&&l.frame===t.current&&c(),"current"),b=s(async v=>{
if(!y(v))return;let A=await i(),k=y(v)?await Og(A):"";if(y(v)){if(!k){h.attempts+=1,C();return}p.current.add(r);try{await zt(Nh,{id:r,png:k}),f.invalidateQueries({queryKey:[$,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ke(w).message)}}},"capture"),C=s(()=>{let v=++g;x?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",C),C(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",C)}},[e,t,n,r,l,o,f,i,c]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(ia,"useTitleScreen");function ql(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(c=>c*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(ql,"backgroundOf");var kS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,AS=/^#[0-9a-f]{6}$/i;var Xr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),aa=s(e=>typeof e=="string"&&e.length<=4e6&&kS.test(e)?e:"","cleanImage"),Gg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&AS.test(t)):null,"cleanColors");function Lg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Xr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Xr(
n,600)]))}s(Lg,"cleanMetadata");function SS(e,t){let n=Gg(e?.colors),r=Gg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Xr(e?.id,200),name:Xr(e?.name,120),role:Xr(e?.role,40),
metadata:Lg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:aa(e?.image)}}s(SS,"cleanMark");var Vu=s(e=>Array.isArray(e)?e.slice(0,20).map(SS).filter(t=>t.id):[],"cleanMarks");function Fg(e){
return{target:{name:Xr(e?.target?.name,120),role:Xr(e?.target?.role,40),metadata:Lg(e?.target?.metadata)},note:Xr(e?.note,2e3),image:aa(e?.image)}}s(Fg,"cleanNote");var zg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Ug={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},jg=s(e=>Object.hasOwn(Ug,e)?Ug[e]:e.length===1?e.toUpperCase():e,"cap"),ES=new Set(["shift","control","alt","meta","tab","escape"]);function Qu(e){
let t=new Map;for(let[r,o]of Object.entries(zg)){let i=e?.[r.toLowerCase()],c=Array.isArray(i)&&i.length?i:o;for(let l of c)typeof l=="string"&&l&&l.length<=24&&!ES.has(l.toLowerCase())&&t.set(l.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(zg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(jg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(c=>c!==i));return{buttons:n,owner:t}}s(Qu,"bindingsFor");var qg=Qu(),la=qg.buttons;function Wg(e,t=qg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?jg(n):null}
s(Wg,"gameKey");var KS="input, textarea, select, [contenteditable]",NS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",RS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Hg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),BS=2500;function MS(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:ql(e.parentElement,getComputedStyle).css,ink:t.color}}s(MS,"appColours");function PS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(PS,"themeCss");function Ju(e,t){let n=e.target;return!Wg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(KS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(NS):!e.key.startsWith("Arrow")||!n?.closest?.(RS)}s(Ju,"forwardsGameKey");function Hn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[c,l]=R(!1),[
d,u]=R(Hg),[p,f]=R([]),h=I(new Map),g=I(0),x=I({}),y=I(),b=I(!o),C=I(!1),v=I(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let A=Ge(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=Ge((T,U={})=>A({cs:"cmd",...U,type:T}),[]),w=Ge(()=>k(x.current.visible?kt.RELEASE:kt.HOLD),[]),S=I(""),N=Ge(T=>{let U=t.current?PS(MS(t.current)):"";U&&!(T&&U===S.current)&&(S.current=U,k(kt.THEME,
{css:U}))},[]),E=Ge(()=>{for(let{key:T,code:U}of v.current.values())k(kt.KEY,{key:T,code:U,down:!1});v.current.clear()},[]),K=Ge(()=>{y.current=void 0,u(Hg),f([]),v.current.clear(),C.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let T=s(U=>{b.current=!!(o.current&&U.target&&o.current.contains(U.target)),b.current||E()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let M=Ge((T,U,O=BS)=>new Promise(D=>{let W=++g.
current;h.current.set(W,(H=U)=>D(H)),k(T,{id:W}),e.setTimeout(()=>{h.current.has(W)&&(h.current.delete(W),D(U))},O)}),[]);_(()=>{let T=s((D,W)=>{let H=h.current.get(D);H&&(h.current.delete(D),H(W))},"\
answer"),U={[$t.LISTENING]:D=>{K(),C.current=D.saves===!0,w(),N(!1)},[$t.FOCUS]:D=>l(!!D.value),[$t.SNAP]:D=>T(D.id,aa(D.url)),[$t.STATE]:D=>{N(!1),y.current=Qu(D.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.recording})},[$t.MARKS]:D=>f(Vu(D.marks)),[$t.TAKEN]:D=>T(D.id,{image:aa(D.image),marks:Vu(D.marks)}),
[$t.FLUSHED]:D=>T(D.id,D.kept===!0),[$t.NOTE]:D=>{x.current.onAnnotate?.(Fg(D))},[$t.LOG]:D=>D.level==="error"&&console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},O=s(D=>{let W=t.current,
H=D.data;W&&D.source===W.contentWindow&&H&&typeof H=="object"&&U[H.cs]?.(H)},"onMessage");return window.addEventListener("message",O),()=>window.removeEventListener("message",O)},[]),_(()=>{if(!n)return;
let T=s(U=>{let O=U.type==="keydown",D=U.code||U.key,W=v.current.get(D);if(!O&&W){v.current.delete(D),k(kt.KEY,{...W,down:!1});return}!t.current||!b.current||!Ju(U,y.current)||(U.preventDefault(),U.repeat||
(O&&v.current.set(D,{key:U.key,code:U.code}),k(kt.KEY,{key:U.key,code:U.code,down:O})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",E),E()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let T=new MutationObserver(()=>N(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
_(w,[n,i]),_(()=>{let T=s(()=>C.current?{kept:M(kt.FLUSH,!1),resume:s(()=>k(kt.RESUME),"resume")}:null,"save");return _s.add(T),()=>_s.delete(T)},[]);let F=Ge(T=>k(kt.PRESS,{action:T}),[]),P=Ge(()=>M(
kt.SNAP,""),[]),B=Ge(()=>M(kt.MARKS_TAKE,null,1e4),[]);return{focused:c,frame:{...d,ready:d.ready&&d.key===i,press:F},marks:p,snap:P,send:k,press:F,takeMarks:B}}s(Hn,"usePlayerBridge");function Zu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:c,gamesProfile:l,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:f,optionsOpen:h,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:C,retainingBuild:v,retainingEmulator:A,running:k}){let w=g==="emulator",[S,N]=R(()=>({id:fg(o),reload:0})),[E,K]=R(!1),[M,F]=R(null),[P,B]=R(!1),T=!!(S.id&&S.id!==_t),U=e&&T,O=ke(
{queryKey:[$,"gameBuildStatus",l,S.id,f],queryFn:s(Me=>b(Me,$e=>Qi($e,S.id)),"queryFn"),enabled:U,refetchInterval:U&&w&&x?5e3:!1,refetchOnWindowFocus:w&&x,retry:!1}),D=O.data?.game,{games:W,shelf:H,demo:q,
gameList:ce,catalogPick:Y,seedPlay:V}=Lu({enabled:e,returning:C,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:l,metadataScope:f,readMetadata:b,selectedId:S.
id});ju({emulator:A?S.id:null,inline:v?t:null,refetchBuild:O.refetch,refetchShelf:W.refetch,isCurrentGateway:u});let ne=H.isError?et(H.error,"list your games"):null,ee=ce.find(Me=>Me.id===S.id),te=O.data?.
code==="NO_GAME"&&!O.isFetching&&!O.isError,me=T&&(k||A)&&te,le=me||S.id===_t||!S.id?q:D?{...Y??ee,...D}:Y??ee??null,z=mg({frameRef:x?i:null,target:y,profile:l,selection:S,game:le}),J=z?null:O.isError?
et(O.error,"read the game build"):ne;_(()=>{me&&(N(Me=>({id:null,reload:Me.reload})),Te(o,Dl,null))},[me,S.id]),_(()=>{w&&z&&K(!0)},[w,z?.id]),_(()=>{w&&k&&p===null&&Ut("page")},[w,k,p]),_(()=>()=>wn(
"page"),[]);let{player:oe,opened:Re}=Jo({id:z?.id??null,reload:S.reload,game:D,queryFn:Cl(z?.id,()=>!!le&&n()),enabled:(k||A)&&E&&!!z&&x,canRequest:e&&!!le,target:y}),Be=I(null),He=Qo(O.isError?null:D,
oe.data),ge=!!(x&&He&&M!==He),pe=k&&!c&&(E||w),re=(pe||A)&&x&&z&&oe.data?.url&&!oe.isError&&!oe.data.error?`${Re}:${oe.data.url}`:null,ae=!!(pe||re)&&x&&w,xe=Hn({ctx:o,frameKey:re,frameRef:i,onAnnotate:s(
Me=>Ji(o,z,Me,r),"onAnnotate"),visible:ae&&!h}),Ue=s(()=>Zi(o,z,xe.snap,r),"ask"),Qe=O.isError?null:D,Oe=fn(Qe,e&&w&&x),Ie=e&&w&&x&&Qe?.id===z?.id&&Oe&&!Oe.thumb?Qe?.id:null,ie=ae&&xe.frame.ready&&!xe.
frame.paused,Ne=ia({ctx:o,frameKey:re,frameRef:i,gameId:Ie,playing:ie,snap:xe.snap,canUseBackend:r});return{ask:Ue,bridge:xe,capturesOpen:P,currentBuild:He,frameKey:re,game:z,gameError:J,gameList:ce,games:W,
libraryError:ne,onEmulator:w,onFrameLoad:Ne,play:s(Me=>{Is("page",()=>{V(Me),N($e=>({id:Me,reload:$e.reload+1})),Te(o,Dl,Me)}),d("emulator")},"play"),player:oe,playerVisible:ae,rebuilt:ge,selected:le,
setCapturesOpen:B,setDismissed:F,setEmu:N,shelf:H,showPlayerStage:pe,stageRef:Be}}s(Zu,"useStudioEmulator");var $g="96px",Yg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${qe};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Q};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${qe};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${qe};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Hs=[],Xu=new Set,Zg=s(()=>{for(let e of Xu)e()},"changed");function ep(){return Hs.length?Hs[Hs.length-1].id:null}s(ep,"wantedBackground");function Xg(e){return Xu.add(e),()=>Xu.delete(e)}s(Xg,"on\
BackgroundChange");function eo({id:e}){return de(()=>{let t={id:e};return Hs.push(t),Zg(),()=>{Hs.splice(Hs.indexOf(t),1),Zg()}},[e]),null}s(eo,"Background");function TS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(TS,"noProviderReady");function eb({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!TS(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"warning",size:14}),m("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ae} profile yet.`}),` ${Pe} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ae}\
.`]}),m(j,{onClick:s(()=>L.navigate?.(Yr("accounts",void 0,Rt())),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(eb,"ProviderNoti\
ce");function tb(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ae,t.installation,t.session])}s(tb,"studioWorkspace");function to(e,t){
return e.workspace?t+":"+e.workspace:t}s(to,"workspaceKey");function nb(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Le(e,t);if(n==null)continue;let r=to(e,t);Te(e,r,n)&&Te(e,
t,null)}}s(nb,"restoreWorkspace");var ca=new Map;function rb(e){ca.clear(),Pu(e),Mu(t=>{for(let n of ca.values())n.value.get().idea||n.edit({plan:t})})}s(rb,"registerDrafts");function ob(e){let t=to(e,"buildNewGame");if(!ca.has(t)){let n=Le(
e,t),r=ye({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Jr.get()}),o=s(c=>{let l={...r.get(),...c};r.set(l),Te(e,t,l.idea||l.plan!==Jr.get()?l:null)},"edit"),i=s(c=>{r.
get()===c&&o({idea:"",plan:Jr.get()})},"clear");ca.set(t,{value:r,starting:ye(!1),edit:o,clear:i})}return ca.get(t)}s(ob,"newGameDraft");var _S=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Wl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:c=!1}){let{value:l,starting:d,edit:u,
clear:p}=ob(e),f=se(l),h=f.idea,g=f.plan?"plan":"build",x=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),b=se(d),C=I(null);de(()=>{let k=C.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),de(()=>{let k=C.current;if(!(!k||!t)){if(t.current){let{start:w,end:S,direction:N}=t.current;t.current=null,k.focus(),k.setSelectionRange(
w,S,N)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
c)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(f)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g===
"build"?"plan":"build";y(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(k=>x(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:C,rows:3,value:h}),m("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||b||c||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?c?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(eb,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:_S.map(k=>m("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Wl,"BuildNewGame");function IS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(IS,"createSlots");var tp=IS();
function no({name:e,props:t={},slots:n=tp}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(no,"Slot");var hn=Tt(null),ap=Tt(!1),yr=new Map,$n=new Map,$l=new Set,ro=new Set,op=ye(0),sb=200,np=32*1024*1024,DS=15e3,da={state:"loading"},ib={state:"none"},Hl=0,rp=0,sp=!1,ab=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),ip=s(e=>yr.get(e)??$n.get(e),"findAsset"),lb=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>DS,"expired");function lp(e){let t=$n.get(e);t&&(Hl-=t.bytes,$n.delete(e),$l.delete(e))}s(lp,"dropCac\
hedAsset");function OS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=$n.size<sb&&Hl+r<=np;if(!(r>np||!e.listeners.size&&!o))for(e.bytes=r,$n.set(e.
key,e),e.listeners.size||$l.add(e.key),Hl+=r;$n.size>sb||Hl>np;)lp($l.values().next().value??$n.keys().next().value)}s(OS,"keepCachedAsset");async function GS(e){let{path:t,version:n,root:r}=e,o=ib;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,c=await we(eh,{path:t,root:r,...i?{at:i}:{}},2e4);o=c?.ok&&typeof c.dataUrl=="string"?{state:"ok",asset:c}:{state:"none",code:c?.
code??null}}catch{}if(yr.get(e.key)===e&&!(!e.listeners.size&&(yr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),OS(e);for(let i of e.listeners)i(o)}}s(GS,"loadAsset");
function LS(){for(sp=!1;rp<4&&ro.size;){let e=ro.values().next().value;if(ro.delete(e),!e.listeners.size){yr.delete(e.key);continue}rp+=1,GS(e).finally(()=>{rp-=1,cb()})}}s(LS,"pumpAssets");function cb(){
!sp&&ro.size&&(sp=!0,queueMicrotask(LS))}s(cb,"scheduleAssetPump");function cp(e,t,n,r){let o=ab(e,t,n),i=ip(o),c=lb(i);if(i?c?(lp(o),i.result=da,i.failedAt=0,ro.add(i)):$n.delete(o)&&($n.set(o,i),$l.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:da,failedAt:0},ro.add(i)),yr.set(o,i),i.listeners.add(r),cb(),c)for(let l of i.listeners)l(i.result);else i.result!==da&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||yr.get(o)!==i||(ro.delete(i)||i.result!==da)&&yr.delete(o)})}}s(cp,"subscribeAsset");function Yl(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of $n)n(o)&&lp(r);for(let[r,o]of yr)n(o)&&(yr.delete(r),ro.delete(o));op.set(op.get()+1)}s(Yl,"forgetAsset");
function dp(){return se(op)}s(dp,"usePutBack");function Yt(e,t){let n=dp(),r=Ze(hn),o=Ze(ap),i=e?ab(e,t,r):null,c=i&&!o?lb(ip(i)):!1,l=Ge(d=>e&&!o?cp(e,t,r,d):()=>{},[e,t,r,n,c,o]);return Jm(l,()=>i?ip(
i)?.result??da:ib)}s(Yt,"useAsset");function oo(e,t){let n=Ze(hn),r=Yt(e,t),{state:o,asset:i}=r,c=I(null);de(()=>{o!=="loading"&&(c.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let l=c.current;return o==="loading"&&l?.path===e&&l.version===t&&l.root===n?{state:"ok",asset:l.asset}:r}s(oo,"useAssetPreview");function Vl(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Vl,"parts");function on(e,t){let[n,r]=[Vl(e),Vl(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,c)=>i!==r[c]);return o!==-1&&n[o]>r[o]}s(on,"isNewer");function up(e,t,n){return Vl(n)?(Array.isArray(e)?e:[]).filter(r=>on(r.version,t)&&!on(r.version,n)):[]}s(up,"releasesBetween");function Vt(e){
return Vl(e)?.join(".")??null}s(Vt,"stable");async function ua(e){let n=(await gt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await gt(e.route,Et,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(ua,"readPlugin");function pp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=Vt(n?e.catalog_version:r);return o&&t&&!on(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(pp,"offerFor");function $s(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s($s,"sameOffer");var Ql=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function fp(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||(Vt(r)?null:r),expected:n??e?.latest}}s(fp,"activationTarget");function db({revision:e,sha:t}){return e&&!Vt(e)&&t&&e!==t}s(db,"conflictingCommits");function mp(e,t){
let n=Vt(t.version);return e.source&&Ql(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||db(e)||e.expected&&n&&e.expected!==n&&n!==Vt(e.from)}s(mp,"differentInstall");function ub(e,t){return!e.
sha||e.source!==Ql(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&db(e)}s(ub,"sameReply");function pb(e,t){let n=Vt(t.version);if(!t.installed_sha&&!on(n,e.from))return null;let r=ub(e,
t);return{external:!0,replaced:!0,source:Ql(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(pb,"replacementFor");async function fb(e,t,n,r){let o=await ua(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=pp(o,t);if(r){
let c=fp(r.offer,r.sha,r.expected),l=c.sha,d=on(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(mp({...c,from:r.from},o)&&!(r.confirmed&&ub(c,o)))return{changed:o};if(r.confirmed||
l&&o.installed_sha===l||!l&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:Ql(o),expected:Vt(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!$s(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!$s(n,i)?{changed:o}:{offer:i}}s(fb,"checkOffer");var Jl=s(e=>gt(e.route,Et,{sync:!1,activation_only:!0},15e3),"identity");async function hp(e,t,n){let r=await Jl(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(hp,"installedProcess");async function Zl(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let c=await hp(i,e,n);return[i.profile,c]}));return Object.fromEntries(o)}s(Zl,"checkInstallation");var Xl=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],so="update",Zo="updatePending",FS=3e5;function An(e,t,n,r){return gt(e.route,t,n,r)}s(
An,"requestOn");async function Xo(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="function")
return null;let i=(await L.profileRoutes().catch(()=>[])??[]).find(c=>at(c)===n&&(c.connectionId??"local")===r);return i&&t===ue()?{route:i,profile:n}:null}s(Xo,"installTarget");async function Ys(e=!1){
let t=ue(),n=dt();if(n?.route?.connectionId===(t.connectionId??"local")&&at(n.route)===Ae)return{route:n.route,profile:Ae,owner:t};if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await L.profileRoutes()??[]).find(i=>at(i)===Ae&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==ue())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:Ae,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(Ys,"studioReloadTarget");var zS=new Set(["starting","working","waiting","streaming"]);async function Qt(e){if(!e)return[];let t=await An(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>zS.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Qt,"busyChats");function Yn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(Yn,"busySentence");function gp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(gp,"activationProblem");async function US(e){if(e.owner&&e.owner!==ue())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof L.profileRoutes!=
"function")return!1;let i=at(t)??e.profile??o.profile;if(t=(await L.profileRoutes())?.find(l=>l.connectionId===(o.connectionId??"local")&&at(l)===i),!t||o!==ue())return!1}let n=s(o=>L.requestProfile(t,
"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!gp(r)}s(US,"reloadStudio");async function mb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:c=2e3,checkTries:l=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(f){if(u+=1,u>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(f?.message??f)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(f=>globalThis.setTimeout(f,c))}if(i(null),e&&t.profile===Ae&&e.profile!==Ae){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==ue())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await An(e,gl,{},24e4)}catch(f){p={ok:!1,error:String(f?.message??f)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let f=await r();if(f.length)return{ok:!1,error:Yn(f,"reload")}}catch(f){return{ok:!1,error:String(f.message??f)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await hp(t,e,n):void 0;return{ok:!0,reloaded:await US(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(mb,"loadIntoStudio");async function pa({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:c,owner:l,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:f=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:C=5}){let v,A={...d?.processes};try{if(d?.root&&d.root!==c)throw new Error("The HermRetro installation changed.");if(v=await fb(
e,r,o,d),c&&!v.changed&&(v.offer||v.reload)){A=await Zl(e,t,c);let P=d?.processes?.[e.profile];d?.restart&&P&&(A[e.profile]=P)}}catch(P){return{kind:d?"partial":"failed",error:String(P.message??P)}}if(v.
changed)return d&&x(),{kind:"changed",row:v.changed,error:"Check for updates again on the hermretro page."};if(!v.reload&&!v.offer)return{kind:"current"};let k;try{k=await u()}catch(P){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(P?.message??P)})`}}if(k.length)return{kind:"busy",chats:k};let w=await p();if(w)return{kind:"failed",error:w};if(l&&l!==ue())return{
kind:"failed",error:"The active Hermes profile changed."};f(0);let S;if(v.reload)S={ok:!0,restart_required:v.restart};else{if(g({root:c,processes:A,offer:v.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let P=s(B=>(d||x(),B),"refuse");try{S=await An(e,"plugins.manage",{action:"update",name:$,...n},FS)}catch(B){let T=String(B?.message??B??"The update di\
d not finish.");return typeof B?.code=="number"?P({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(S?.scan_blocked){let B=Array.
isArray(S.scan_findings)?S.scan_findings:[];return P(S.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${S.scan_verdict??"blocked"}).`})}if(S?.consent_required)return P(n.accept_capabilities?{kind:"failed",error:S.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(S.delta_lines)?S.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!S?.ok)return P({kind:"failed",error:S?.error??"The update did not finish."});if(S.unchanged)return P({kind:"current"});
if(g({root:c,processes:A,offer:v.offer,expected:i,from:r,confirmed:!0,restart:gp(S),sha:S.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(l&&l!==ue())return{kind:"partial",
error:"The active Hermes profile changed."};let E=(v.reload?v.restart:gp(S))?[e.profile]:[];if(f(1),t&&t.profile!==e.profile){let P=await mb({install:e,studio:t,root:c,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:b,checkTries:C});if(!P.ok)return{kind:"partial",error:P.error};P.reloaded||(E.push(t.profile),A[t.profile]=P.process)}f(2);let K=v.offer??d?.offer,M=E.length>0,F=v.external??fp(K,S.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:M,gateways:E,processes:A,at:Date.now(),...F}),{kind:"updated",restart:M}}s(pa,"runUpdate");async function fa({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:c,waitMs:l,checkTries:d}){let u;try{u=await r()}catch(f){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(f?.message??f)})`}}if(u.length)return{kind:"busy",chats:u};let p=await mb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:c,waitMs:l,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??Ae,process:p.process}:{kind:"failed",error:p.error}}s(fa,"runReload");var bp="0.28.2:de79aed0f9ed4e4069cc4516f6f6cd1d62dc1192f9ec3284ab949f03bbbfd45a";async function hb(e,t,n){let r=ue(),o=await Xo(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
Ae?await Xo({profile:Ae},r):null;if(n&&e.profile!==Ae&&!i)throw new Error("Studio unavailable.");let c=t.source||t.sha||t.expected,[l,d,u]=await Promise.all([Jl(o),i&&Jl(i),c&&ua(o)]);if(r!==ue())throw new Error(
"The Hermes profile changed.");let p=[[l,e.profile]];if(i&&p.push([d,Ae]),c){if(!u)return{restartFor:"manager"};if(mp(t,u)){let g=pb(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let f=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,x]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==l.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let b=h[x]??t.process,C=b?!!(g.process&&g.process!==b):!t.gateways&&on(y.
version,t.from);if(g.restart_needed||f.includes(x)&&!C)return h[x]??=b??g.process,{restartFor:"hermes",gateway:x,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==l.plugin.
version||g.desktop_build!==l.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==l.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==Vt(l.plugin.version)?{restartFor:"\
manager"}:l.desktop_build!==bp?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:l.plugin.version}}s(hb,"verifyActivation");function xp(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof L.restartGateway=="function")}s(xp,"canRestart");async function gb(e,t,n,r){if(e!==ue()||!xp(e,t))return!1;let o=await Ys(n),i=await Xo({profile:t},e);if(!i||(await Qt(i)).length||o&&t!==
Ae&&(await Qt(o)).length)throw new Error("Check that all chats are idle before restarting.");let c=await r();if(c)throw new Error(c);return e!==ue()?!1:await L.restartGateway()===!0}s(gb,"restartHere");function yp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(yp,"belongs");var ec=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function Vs(e,t){let n=Le(
e,Zo);return n&&yp(n,t)?Zo:Zo+ec(t)}s(Vs,"pendingKey");function Sn(e,t,n){return Te(e,so+ec(t),n?{...n,...t}:null)}s(Sn,"saveActivation");function jS(e,t){let n=Le(e,so+ec(t));if(n)return n;let r=Le(e,
so);return!r||!yp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(Sn(e,t,r)&&Te(e,so,null),r)}s(jS,"receipt");function bb({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:c,
resolving:l,state:d,setState:u,offer:p,latest:f}){let h=ec(t),g=ue(),x=I(null),[y,b]=R(null),[C,v]=R(null),A=C?.key===h?C:Le(e,"updateLater"+h)??Le(e,"updateLater"),k=!!(p&&(A?.target===p.revision||f&&
A?.version===f)),w=JSON.stringify([h,p?.source,p?.revision]),S=d.phase==="idle"&&!d.queued,N=x.current?.key===h&&x.current.visit===g,E=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",K=S?!!(p&&(y===w||!l&&!k)):y===h,M=r?.desktop_build;_(()=>{if(!c)return;let P=Le(e,"updateVersion"+h),B=!N;if(x.current={key:h,visit:g,connectionId:t.connectionId},!B&&!S)return;if(B){b(null);
let U=Le(e,Vs(e,t));if(U&&yp(U,t)){u({phase:"partial",step:0,error:U.error??null});return}u({phase:"idle",step:0})}let T=jS(e,t);!T&&!i&&(on(o,P)||M&&M!==bp)&&(T={result:"updated",from:P,external:!0,at:Date.
now(),root:r.plugin.root},Sn(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&Vt(o)&&!Vt(P)&&Te(e,"updateVersion"+h,o)},[h,g,o,M,i,c]),_(()=>{if(d.phase!=="verify"||!N)return;let P=ue(),B=d.marker,T=!0,
U=s(O=>{if(!T||P!==ue())return;let D=Le(e,so+h);if(D&&D.at!==B.at)return;if(O.replacement&&!d.followed&&Sn(e,t,O.replacement)){u({phase:"verify",step:2,marker:O.replacement,followed:!0});return}O.replacement&&
(O={restartFor:"manager"});let W={step:2,from:B.from,external:B.external};if(!O.version){let H={...B,restart:O.restartFor==="hermes"||B.restart};O.gateway&&Object.assign(H,{gateway:O.gateway,processes:O.
processes}),Sn(e,t,H),u({...W,...O,phase:"restart",marker:H});return}if(!Te(e,"updateVersion"+h,O.version)||!Sn(e,t,null)){u({...W,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!on(O.version,B.from)){u({phase:"idle",step:0}),b(null);return}u({...W,phase:"done",activated:O.version,revision:B.revision??B.sha}),!B.deferred&&!D?.deferred&&b(h)},"finish");return hb(t,B,n).then(U,
()=>U({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,N]),_(()=>{d.phase==="done"&&!K&&p&&p.revision!==d.revision&&(!f||on(f,d.activated))&&u({phase:"idle",step:0})},[d.phase,K,p?.revision,f]);
let F=s(()=>{if(p){let P={key:h,version:f,target:p.revision};v(P),Te(e,"updateLater"+h,P)}b(null)},"later");return{open:(N||E)&&K,initializedHere:N,later:F,show:s(()=>b(h),"show"),hide:s(()=>b(null),"\
hide"),setOpen(P){if(P)b(S?w:h);else if(S)F();else{if(d.phase==="restart"&&N){let B={...d.marker,deferred:!0};Le(e,so+h)?.at===B.at&&(Sn(e,t,B),Te(e,"updateLater"+h,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(bb,"useNotices");var xb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function vp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=xb[n]??xb.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(G,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(vp,"UpdateChip");var Qs=ye(!1);function At(){return!!Qs.get()}s(At,"isUpdating");function es(){return!!se(Qs)}s(es,"useUpdating");function _n(e){Qs.set(!!e)}s(_n,"setUpdating");var gn="hermretro is updating. You can s\
tart again in a moment.";var qS=[["new","New"],["fixed","Fixed"]];function WS({release:e,dated:t}){let n=qS.map(([o,i])=>[o,i,e.notes.filter(c=>c.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,c])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:c.map((l,d)=>a("li",{children:l.text},d))})]},o))]})}s(WS,
"Release");function wp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(WS,{dated:t.length>1,release:n},n.version))}):null}s(
wp,"ReleaseNotes");function HS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(HS,"ridge");var $S=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:HS(t)}));function yb(){return m("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:m("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),$S.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(yb,"Sunset");function kp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(wp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return m("div",{className:"cs-upd-scroll",children:[m("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>m("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(G,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),m("details",{children:[m("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(G,{name:"chevron-down",size:16})]}),a(wp,{releases:t})]})]})}s(kp,"Highlights");function io({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return m("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(yb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),m("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:["v"+n,a(G,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(G,{name:"close",size:16})}):null]})}s(io,"UpdateHead");var ao=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),ts=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function tc({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(G,
{name:"clock",size:13}),e]}):null}s(tc,"WaitLine");function vb({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(vb,"UpdateButton");function YS({step:e,waiting:t}){let n=t?.length?Xl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Xl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>m("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(G,{name:"check",size:13}):o===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(YS,"Steps");function VS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(VS,"Findings");var ma=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function QS(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(io,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Xl.length*100}%`}})},"bar"),a(YS,{step:e.step,waiting:e.waiting},"s"),a(ao,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(io,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[ma(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(VS,{review:e.review},"f"):null]},"b"),a(ao,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(ts,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(io,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ma(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
ao,{children:[r,a(ts,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(io,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?ma(e.error||"Hermes could not confirm the installation."):ma(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(tc,{text:e.blocked},"w"),a(ao,{children:[r,a(ts,{},"fill"),e.uncertain&&a(j,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",c=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",l=o&&e.commands?a(j,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(j,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(io,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:ma(c)},"b"),a(tc,{text:e.restartError||i&&e.blocked},"w"),a(ao,{children:[a(j,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(ts,{},"fill"),!o&&a(j,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),l]},"f")]}case"done":return[a(io,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(kp,{releases:e.installedNotes},"n"),a(ao,{children:[m("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),
"Ready to use"]},"ok"),a(ts,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(io,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
kp,{releases:e.notes},"n"),e.notes.length?null:m(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(tc,{text:e.
blocked},"w"),a(ao,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(ts,{},"fill"),a(vb,{update:e},"go")]},"f")]}}s(QS,"content");var JS='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Ap({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",c=s(()=>r(!1),"close"),l=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...l.current?.querySelectorAll(JS)??[]],"inside");(p()[0]??l.current)?.
focus();let f=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let x=g.indexOf(document.activeElement),y=h.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("keydown",f,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),c())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,children:QS(e,i?c:null)})}):
null}s(Ap,"UpdateDialog");var Sp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var nc=30*6e4,ZS=5e3,XS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function eE(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
eE,"queuedSentence");function Ep({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let c=je(),l=t.data?.plugin?.installed_in??null,d=l&&!l.linked?l.profile??null:null,
u=t.data?.plugin?.version??null,p=ue(),f={connectionId:p.connectionId??"local",profile:d},h=Vs(e,f),g=[$,"plugin-update",d,f.connectionId],x=ke({queryKey:g,queryFn:s(async()=>{let ge=await Xo(l,p);return ge?
{target:ge,row:await ua(ge)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:nc,staleTime:nc/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=R({phase:"idle",step:0}),C=!!t.data?.restart_needed,
v=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,A=x.data?.target??null,k=x.data?.row??null,w=n&&d&&A&&!C&&!x.isError?pp(k,u):null,S=!!(w&&!w.latest),N=ke({queryKey:[$,"releases",S],queryFn:s(
async()=>(await nn(Ph,{tags:S},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||y.phase==="done"),refetchInterval:nc,staleTime:nc/2,refetchOnWindowFocus:!1,retry:!1}),E=N.data?.ok?N.data.releases:[],K=w?.latest??
(S?Vt(E.find(ge=>ge.sha===w.revision)?.version):null),M=!!w&&(!K||on(K,u)),F=up(E,u,K),P=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:T,later:U,show:O,hide:D,initializedHere:W}=bb(
{ctx:e,scope:f,version:u,stale:C,state:y,setState:b,settled:v,studioExists:P,status:t.data,resolving:S&&N.isFetching&&!N.data,offer:M?w:null,latest:K}),H=I(!1),q=I({tried:!1,after:-1}),ce=v&&W&&C,Y=M&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||ce,V=ke({queryKey:[$,"update-busy",f.connectionId],queryFn:s(async()=>Qt(await Ys(P)),"queryFn"),enabled:n&&Y,refetchInterval:ZS,retry:!1}),ne=y.
raced&&(V.dataUpdatedAt??0)>y.racedAt,ee=!ne&&y.raced||(Array.isArray(V.data)?V.data:[]);_(()=>{ne&&b(ge=>({...ge,raced:void 0,racedAt:void 0}))},[ne]);let te=s(ge=>r?XS(ge):o||(ee.length?Yn(ee,ge):null),
"blockedFor"),me=te("update"),le=s(async(ge={options:{},offer:w,latest:K,owner:p,profile:d})=>{if(H.current||!A)return;let pe=Le(e,h),re=!!pe,{options:ae}=ge;if(ge.owner!==ue()||ge.profile!==d||!re&&!$s(
ge.offer,w)){b({phase:"idle",step:0}),D();return}if(O(),me){o||b(Oe=>({...Oe,queued:ge}));return}H.current=!0,_n(!0),b({phase:"updating",step:0});let xe,Ue;try{let Oe=null;try{Oe=await Ys(P)}catch(Ie){
xe={kind:"failed",error:`Could not reach the hermretro profile (${String(Ie?.message??Ie)})`}}xe??=await pa({install:A,studio:Oe,options:ae,expected:ge.offer,latest:ge.latest,root:t.data?.plugin?.root,
owner:p,pending:pe,version:u,busy:s(()=>Qt(Oe),"busy"),confirmInstallIdle:i,onStep:s(Ie=>b(ie=>({...ie,step:Ie})),"onStep"),onWaiting:s(Ie=>b(ie=>({...ie,waiting:Ie})),"onWaiting"),mark:s(Ie=>Te(e,h,{
...f,...Ie,at:Date.now()}),"mark"),refused:s(()=>Te(e,h,null),"refused"),remember:s(Ie=>{Ue={...Ie,from:pe?.from??u,root:t.data?.plugin?.root},Sn(e,f,Ue)&&Te(e,h,null)},"remember")})}finally{H.current=
!1,_n(!1)}if(p!==ue())return;if(xe.kind==="changed"){c.setQueryData(g,{target:A,row:xe.row}),b({phase:"idle",step:0}),D();return}c.invalidateQueries({queryKey:[$]}),xe.kind==="partial"||Le(e,h)&&["fai\
led","blocked"].includes(xe.kind)?(Te(e,h,{...Le(e,h),at:Date.now(),error:xe.error??null}),b({phase:"partial",step:0,error:xe.error??null})):xe.kind==="updated"?b({phase:"verify",step:2,marker:Ue}):xe.
kind==="current"?(b({phase:"idle",step:0}),U(),L.notify({kind:"success",message:"hermretro is already up to date."})):xe.kind==="busy"?b(Oe=>({phase:re?"partial":"idle",step:0,error:re?Oe.error??null:
null,queued:re?!1:ge,raced:xe.chats,racedAt:V.dataUpdatedAt??0})):xe.kind==="review"?b({phase:"review",step:0,review:xe,attempt:ge}):b({phase:"failed",step:0,error:xe.error,attempt:ge})},"start"),z=s(
async()=>{if(H.current)return;H.current=!0,_n(!0),b({phase:"updating",step:1});let ge;try{let pe=null;try{let ae=ue();pe=await Ys(P)??{...ae.discovery.selection,owner:ae}}catch(ae){ge={kind:"failed",error:`\
Could not reach the hermretro profile (${String(ae?.message??ae)})`}}let re=await Xo(l,p);if(!ge&&!re&&d&&d!==Ae&&(ge={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is install\
ed`}),!ge&&re&&t.data?.plugin?.root)try{await Zl(re,pe,t.data.plugin.root)}catch(ae){ge={kind:"failed",error:String(ae.message??ae)}}ge??=await fa({root:t.data?.plugin?.root,install:re,studio:pe,busy:s(
()=>Qt(pe),"busy"),confirmInstallIdle:i})}finally{H.current=!1,_n(!1)}if(p===ue()){if(ge.kind==="busy")q.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(ge.kind==="failed")b({phase:"\
partial",step:0,error:ge.error,reloadOnly:!0});else{let pe=ge.kind==="restart",re={result:"updated",external:!0,restart:pe,gateways:pe?[ge.gateway]:[],processes:pe?{[ge.gateway]:ge.process}:{},from:u,
at:Date.now(),root:t.data?.plugin?.root};Sn(e,f,re),b({phase:"verify",step:2,marker:re})}c.invalidateQueries({queryKey:[$]})}},"reload"),J=ce&&["idle","failed"].includes(y.phase)&&Array.isArray(V.data)&&
(V.dataUpdatedAt??0)>q.current.after&&!te("reload");_(()=>{v&&W&&!C&&(q.current={tried:!1,after:-1})},[v,W,C]),_(()=>{J&&!q.current.tried&&!H.current&&(q.current={...q.current,tried:!0},z())},[J]),_(()=>{
let ge=y.queued||y.attempt;ge&&(!$s(ge.offer,w)||ge.owner!==p||ge.profile!==d)?(b({phase:"idle",step:0}),D()):y.queued&&y.phase==="idle"&&!me&&!H.current&&le(y.queued)},[y.queued,y.attempt,y.phase,p,d,
me,w?.revision,w?.source,w?.latest]);let oe=s(async()=>{if(!(H.current||me)){H.current=!0,_n(!0),b({...y,restarting:!0});try{let ge=await gb(p,y.gateway,P,i);if(p!==ue())return;ge?(c.invalidateQueries(
{queryKey:[$]}),b(pe=>({phase:"verify",step:2,marker:pe.marker}))):b(pe=>({...pe,restarting:!1}))}catch(ge){p===ue()&&b(pe=>({...pe,restarting:!1,restartError:String(ge.message??ge)}))}finally{H.current=
!1,_n(!1)}}},"restart"),Re=s(()=>{D(),e.runAction?.("nav.commandPalette")?.ok||L.navigate(To)},"commands"),Be=y.phase==="verify"?"updating":y.phase,He=y.activated??u;return{visible:Be!=="idle"||W&&M,ready:M,
external:y.external,from:y.from,checked:!!k,linked:!!l?.linked,phase:Be,step:y.step,blocked:y.queued&&me&&!o?eE(ee,r):me,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(
()=>{H.current||p!==ue()||!W||!v||Le(e,h)?.confirmed||Te(e,h,null)&&(D(),b({phase:"idle",step:0}),c.invalidateQueries({queryKey:g}))},"discard"),uncertain:Be==="partial"&&!y.reloadOnly&&!Le(e,h)?.confirmed,
review:y.review??null,version:He,latest:K,notes:F,installedNotes:y.from?up(E,y.from,He):E.filter(ge=>ge.version===He),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,
restart:xp(p,y.gateway)?oe:null,commands:typeof e.runAction=="function"?Re:null,recheck:s(()=>b({phase:"verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:T,start:s(()=>{le()},"start"),canFinish:v&&
W&&(y.reloadOnly||!!A),finish:s(()=>{y.reloadOnly?z():le()},"finish"),agree:s(()=>{le({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||$s(y.attempt.offer,
w)?U():D()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(kn.releases)},"whatsNew"),openPlugins:s(()=>{D(),L.navigate(To)},"openPlugins")}}s(Ep,"usePluginUpdate");function Cp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Cp,"containTab");function ns({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let c=s(d=>{d.key==="Escape"&&t(),Cp(d,i.current)},"keys"),l=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:c,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?m("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,l]}):o,n?null:l]})})}s(ns,"Opt\
ionsDialog");var lo="Restart Hermes to load the updated plugin.";function tE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(tE,"requireAnswer");function tt({owner:e,route:t,revision:n}){return e===ue()&&dn(e,t,n)}s(tt,"bindingCurrent");function vr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(vr,"repairable");async function wb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>tt(e),"current");if(!i())
throw new Error("The studio connection changed.");let c=await gt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return c}s(wb,"readAt");async function it(e,t,n,r){return tE(await wb(
e,t,n,r))}s(it,"requestAt");async function Js(e){return!!(await it(e,Et,{sync:!1,restart_only:!0})).restart_needed}s(Js,"restartNeeded");function nE(e,t){let{owner:n,revision:r}=e,o=t?.route,i=pt();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Lo(t)||i.selection?.route!==o)return null;let c={owner:n,revision:r,route:o};return it(c,Un,{},5e3).then(l=>!tt(
c)||i!==pt()||i.selection?.route!==o||r!==ct.get()||!Lo({route:o,data:l})?null:{...c,data:l}).catch(()=>null)}s(nE,"returningProbe");function kb(e,t,n){let{owner:r,route:o}=e,i=at(o)??n.profile?.name??
r.profile,c=t.find(l=>l.connectionId===(r.connectionId??"local")&&l.targetProfile===i&&l.profile===(o?.profile??r.profile));return{...e,activationRoute:c,data:{state:"legacy",status:n}}}s(kb,"legacy");
async function ha(e,t){let n=await rE(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await it(n,Et,{sync:!1}),o=typeof L.profileRoutes=="function"?await L.profileRoutes():[];return kb(
n,o??[],r)}s(ha,"readFirstRun");async function rE(e,t){let n=ct.get(),r={owner:e,revision:n,route:null},o=nE(r,t),i;try{if(i=await it(r,Un),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ke(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&tt(u)&&pt().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let l=((typeof L.profileRoutes=="function"?await L.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(at(p)===Ae)-+(at(u)===Ae)),d=!1;for(let u of l){if(i&&at(u)!==Ae)continue;let p={owner:e,revision:n,route:u},f;try{f=await it(p,Un)}catch(h){if(Ke(h).notLoaded)
continue;throw h}if(!(i&&f.installation!==i.installation)){if(f.studio_route||!i)return{...p,data:f,stale:!f.studio_route&&at(u)===Ae};d||=f.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...l.filter(p=>at(p)===Ae),null,...l.filter(p=>at(p)!==Ae)]){let p={owner:e,revision:n,route:u};try{let f=await it(p,Et,{sync:!1});if(f.plugin?.id==="hermretro")return kb(p,l,f)}catch(f){if(!Ke(f).notLoaded)
throw f}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(rE,"readBinding");async function Ab(e,t=!1){let n=await ha(ue());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await wb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(Ab,"studi\
oModels");function ga(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(ga,"deviceSoftware");function oE({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:c}){let[l,d]=R(!1),u="Set up Chromatic",f=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:c,disabled:o||n&&r&&!l}],h=m("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&m("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Ct(n.bytes)]}),n&&a(qt,{ctx:e,href:kn.terms,children:"ModRetro’s terms"}),!t&&a(qt,{ctx:e,href:kn.quickstart,children:"Firmware & activation"}),r&&n&&
m("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:l,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(ns,{title:u,
onCancel:i,actions:f,children:h}):a(xt,{open:!0,onOpenChange:g=>{g||i()},children:m(yt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(Gt,{children:f.map(({label:g,run:x,disabled:y},b)=>a(j,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(oE,"SetupDialog");function co(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let c=je(),l=I(null),
[d,u]=R(null),[p,f]=R(!1),h=se(vn);_(()=>(u(null),f(!1),()=>{l.current=null}),[h]);let g=s(w=>{l.current===w&&(l.current=null,u(null),f(!1))},"finish");_(()=>{let w=l.current;!i&&w&&!w.submitted&&g(w)},
[i]);let x=s(w=>{if(l.current!==w||!tt(w.target)||(n?n.current!==w.target:dt()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,S)=>{l.current===w&&(g(w),w.submitted&&
c.invalidateQueries({queryKey:un}),L.notify({kind:"error",message:et(S,"set up your Chromatic")}))},"failed"),b=s(w=>{x(w),g(w),c.invalidateQueries({queryKey:un}),r?.(),w.ready?.(w.target)},"done"),C=s(
async(w,S)=>{if(l.current)return;let N=n?n.current:{owner:ue(),revision:ct.get(),route:dt()?.route},E={target:N,ready:S};l.current=E,f(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");x(E);let K=w?await it(N,Ks,{action:"prepare",game:w.id}):await it(N,lu,{action:"prepare"});x(E);let{download:M,hardware_enabled:F}=K;if(typeof F!="boolean"||M!==null&&M?.terms!==kn.
terms)throw new Error("Could not verify the Chromatic setup.");let P=!o&&!F;if(!M&&!P)return b(E);f(!1),u({task:E,download:M,enable:P})}catch(K){y(E,K)}},"start"),k=d&&a(oE,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:S,enable:N}=d;if(!w.submitted){w.submitted=!0,f(!0);try{if(x(w),S){let E=await it(w.target,lu,{action:"install",reviewed:S,acceptVendorTerms:!0},24e4);if(x(w),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await it(w.target,ml,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(w)}catch(E){y(w,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:C,pending:p,dialog:k}}s(co,"u\
seDeviceSetup");function Kp({ctx:e,flow:t}){let n=se(Ht),r=n==="setup",o=I(null);_(()=>{n===null&&Ut("setup")},[n]),_(()=>()=>wn("setup"),[]);let i=ke({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(qn,{id:_t,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let c=r?i.data?.url??null:null,l=Hn({ctx:e,frameRef:o,frameKey:c,visible:r});return r?i.isError||i.data?.error?a(Pn,{game:Po,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Tn,{ctx:e,game:Po,visible:!0,frameKey:c,frameRef:o,player:i,ready:l.frame.ready}):a(br,{onBring:s(()=>Ut("setup"),"onBring"),where:"Playing beside the chat"})}s(Kp,"SetupDemo");function ba({binding:e}){let t=e?.route?.connectionId??cn(),n=he(()=>({profile:Ae,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!tt(e)?null:a(Vm,{toolset:"image_gen",profile:n},
t)}s(ba,"ImageSettings");var Np={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function rc(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(c=>!c.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Np[e.key]&&r.length?r[(o+Np[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(rc,"moveFocus");function xa(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let c=Np[i.key];if(!c||o)return;i.preventDefault();let l=e[(n+c+e.length)%e.length];r(l),i.currentTarget.parentElement?.querySelector(`[data-key="${l}"]`)?.focus?.()},"on\
KeyDown")}}s(xa,"radioProps");var Zs="[role^=menuitem]";function wr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:c=!0,stopEscape:l=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let f=i??window,h=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(l&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return f.addEventListener(r,h,o),c&&window.addEventListener("keydown",g,o),()=>{f.removeEventListener(r,h,o),c&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,c,l,d])}s(wr,"useDismiss");function Rp(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return wr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let c=n.current,l=s(d=>{d.relatedTarget&&!c.contains(d.relatedTarget)&&t(!1)},"left");return(c.querySelector("[aria-checked=true]")??c.querySelector(Zs))?.focus(),c.addEventListener(
"focusout",l),()=>{r.current+=1,c.removeEventListener("focusout",l)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let c=r.current;return()=>r.current===c},"opening")}}s(Rp,
"usePop");var Bp=s(e=>e.target.matches(Zs)?rc(e,e.currentTarget,Zs):null,"menuKeys");var rs={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},sE={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Sb(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Sb,"componentState");var Eb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Mp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,f)=>p+(f[u]??0),0),"sum"),c=i("bytes"),l=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>rs[u.id]).join(" + "),detail:Ct(c)+(l?" / "+Ct(l):"")+(d?" · "+Ct(d,{unit:d<1e5?"KB":null})+"/s":""),percent:l?Math.min(100,100*c/l):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Eb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+rs[r.id]}}s(Mp,"instal\
lActivity");function iE(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(iE,"statusLabel");function oc({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[c,l]=R(""),d=I(null),{data:u,progress:p,retry:f}=e,h=Object.keys(rs).find(S=>Sb(p,S)==="failed"),g=Mp(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=iE(e,h,x,g);wr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let C=s(async S=>{i(!0),l("");try{await S(),e.reload()}catch(N){l(N.
message)}finally{i(!1)}},"act"),v=s((S,N,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{C(N)},"onClick"),children:S},S),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
w=c||e.error||f&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:s(S=>{S.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[m("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||f),onClick:s(()=>r(
!n),"onClick"),children:[a(G,{name:y||f?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(G,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(rs).map(([S,N])=>{let E=Sb(p,S);return m(
"div",{children:[N,a("span",{"data-state":E,children:E==="running"&&Eb[p.run?.components?.[S]?.activity?.stage]||sE[E]})]},S)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):f?v(h&&!A?"Retry "+rs[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),vr(u)&&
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Kb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var ic=[$,"install"],ya="installStartPending",Nb="start_admitted",aE=6e4,lE=new Set(["idle","running","done","failed","cancelled","interrupted"]),Vn="The install status could not be confirmed.",Bb="Th\
e game tools are being installed.";function va(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&lE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(va,"confirmedInstall");function Xs(e){return va(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?Bb:null:Vn}s(
Xs,"installBlock");function In(e){return e.storage.get(ya,null)}s(In,"pendingStart");function Mb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Mb,"val\
idAdmission");function uo(e,t){return Mb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(uo,"sameAdmission");function Pp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Pp,"installBusy");async function Rb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await nn(Nn,o,3e4);if(va(i))return i;n=i}catch(o){let{message:i,
notLoaded:c}=Ke(o);n={error:i,unsupported:c}}let r=e.getQueryData(ic);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Vn}}s(
Rb,"fetchInstall");function sc(e,t){return e&&t?.ok===!0&&uo(e.admission,t.expired_admission)}s(sc,"expired");function Tp({ctx:e,enabled:t,polling:n}){let r=je(),o=I(!1),[i,c]=R(null),l=In(e),d=ke({queryKey:ic,
queryFn:s(()=>Rb(r,In(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let A=v?.state?v.state.data:v;return In(e)||A?.ok===!1||Pp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&va(d.data),p=Pp(
d.data),f=l&&!sc(l,d.data),h=i===!0||!!f&&uo(i,l.admission),g=d.isError?Ke(d.error).message:d.data?.error,x=f&&(l.error||Vn)||!u&&(g||d.data&&Vn)||null,y=!f&&!p&&u;return _(()=>{sc(l,d.data)&&uo(l.admission,
In(e)?.admission)&&e.storage.set(ya,null)},[e,l,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||In(e)||At())return null;o.current=!0,c(!0);let v=null;try{let{data:A}=await nn(
Nn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!Mb(A.admission))return{ok:!1,error:A?.error||Vn};if(In(e)||At())return null;if(e.storage.set(ya,{admission:A.admission}),!uo(A.admission,In(e)?.admission))
return{ok:!1,error:Vn};v=A.admission}catch(A){return{ok:!1,error:Ke(A).message||Vn}}finally{o.current=!1,c(v)}try{let A;try{A=(await nn(Nn,{action:Nb,admission:v},aE)).data}catch(S){A={error:Ke(S).message}}
let k=uo(v,A?.admission)&&va(A,!0),w=A?.ok===!1&&(uo(v,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAVAILABLE"||A.error===`Unknown action '${Nb}'.`);if(!uo(v,In(e)?.admission))return null;
if(k){if(await r.cancelQueries({queryKey:ic}),!uo(v,In(e)?.admission))return null;r.setQueryData(ic,A)}if(k||w)e.storage.set(ya,null);else{let S=A?.error||Vn;e.storage.set(ya,{admission:v,error:S}),A=
{...A,ok:!1,code:"UNAVAILABLE",error:S}}return d.refetch?.(),A}finally{c(A=>A===v?null:A)}},"start"),starting:h,unavailable:x,confirmIdle:s(async()=>{let v=In(e),A=await Rb(r,v),k=In(e);return o.current||
Pp(A)?Bb:v&&!sc(v,A)||k&&!sc(k,A)?k?.error||v?.error||Vn:va(A)?null:A.error},"confirmIdle"),updateBlock:x||(u?null:Vn)}}s(Tp,"useInstall");async function cE(e){let{status:t}=e.data,n=at(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ae)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(lo);let o={profile:n,route:r,owner:e.owner},i=await fa({install:null,studio:o,busy:s(()=>Qt(o),"busy"),loadedNow:s(()=>{if(!tt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let c=await it({...e,route:r},Nn,{action:"status"});return Xs(c)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
Yn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(lo)}s(cE,"activate");function Pb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),c=s(async()=>{
r(!0);try{await cE(e),tt(e)&&t()}catch(l){tt(e)&&i(l.message)}finally{r(!1)}},"load");return m("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:c,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>L.navigate(To),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Pb,"LegacyGateway");function wa(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,c]=R(!1),[l,d]=R(""),u=je(),p=I(null),f=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??cn(),x=s(()=>u.invalidateQueries(
{queryKey:[$,"models",g]}),"invalidate"),y=s(()=>L.navigate(Yr("accounts",void 0,g)),"manage"),b=s(async C=>{let v={again:!1};p.current=v;let A=s(()=>p.current===v,"current");c(!0),d("");try{if(n&&!await n(
A)){v.again=!1;return}if(!h&&!C)return;let k=await Ab(f,C);if(!A()||!tt(e))return;v.again||o(k),C&&x()}catch(k){A()&&!v.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,v.again&&tt(e)?b(!1):
c(!1))}},"load");return $i(!t&&h,()=>{p.current?p.current.again=!0:b(!1)}),de(()=>(o(null),e&&b(!1),()=>{p.current=null}),[f,h]),{catalog:r,busy:i,error:l,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(wa,"useProviderCatalog");function Tb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:c,saving:l,saved:d}){let[u,p]=R(d?.provider?d:null),f=Rl(t?.providers??[],u?.provider??t?.provider),h=e.includes(f)?f:null,g=u?
h:h??e[0],x=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],C=!y||ur(b)?[]:pr(b),v=u?.effort??"",A=y&&(!v||C.some(([S])=>S===v)),k=s(
()=>{if(!A)return;let S={provider:g.slug,model:y,...v?{effort:v}:{}};p(S),n(S)},"submit"),w=s(S=>{let N=e.find(E=>E.slug===S);p({provider:S,model:N.models[0]})},"chooseProvider");return m("fieldset",{
disabled:l,children:[e.length?m(We,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:g?.slug??"",onChange:S=>w(S.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(S=>a("option",{value:S.slug,children:S.name||S.slug},S.slug))]})]}),g&&m("label",{className:"cs-fr-field",children:["Default model",m("select",{value:y,onChange:S=>p(
{provider:g.slug,model:S.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(S=>a("option",{value:S,children:Ms(S)},S))]})]}),!!y&&(!!C.length||!A)&&
m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...C].map(([S,N])=>a("button",{"ari\
a-pressed":S===v,onClick:()=>p({provider:g.slug,model:y,effort:S}),children:N},S))})]})]}):!c&&t&&a("p",{role:"status",children:"No studio models available"}),m("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:c,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:c||!A,onClick:k,children:"Use for new games"})]})]})}s(Tb,"ProviderDefaults");function ac({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,c]=R(!1),[l,d]=R(!1),[u,p]=R(""),f=!n,h=s(async w=>n&&await Js(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:C,refresh:v}=wa(t,{paused:l,beforeLoad:h}),A=I(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async w=>{if(!tt(t))return;let S=++A.current,N=s(()=>S===A.current,"current");c(!0),p("");
try{if(r?.(w),w&&(Ml(e,w),f&&C()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!tt(t))return;o()}catch(E){N()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{N()&&c(!1)}},"save");return l?a("p",{role:"alert",children:lo}):m("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(Tb,{saved:Bl(e),saving:i,options:Ho(g),catalog:g,busy:x,
save:k,settings:f,refresh:()=>{p(""),v()},manage:b})]})}s(ac,"ProviderPicker");var ka=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var dE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],_b={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function uE({manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...dE.
map(([o,i])=>m("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),m("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Ct(e.bytes,
{approx:!0})} download · ${Ct(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(uE,"Welcome");function _p({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),c=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:l,data:d,progress:u}=e,p=Mp(u),f=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=l==="installing";return l==="checking"?m("main",{className:"cs-fr","data-scen\
e":l,children:[a("style",{children:ka}),a(rt,{quiet:!0,children:_b.checking})]}):m("main",{className:"cs-fr","data-scene":l,style:g&&f!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,f))/100)}:
void 0,children:[a("style",{children:ka}),a(eo,{id:"platformer"}),m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Kb}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:Cb,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(uE,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>c(()=>e.request("begin")),"begin")}):l==="legacy"?a(Pb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(ac,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:_b[l]??(g?"Game tools":"Setup unavailable")}),(l==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),vr(d)&&a("button",{disabled:n,onClick:s(()=>c(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),l==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>c(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&l!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(x=>rs[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(f===null?"":`${f}%`)}),a("progress",{max:100,value:f??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>c(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>c(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(_p,
"FirstRunScreen");var lc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function cc({status:e,removeTools:t}){let n=je(),[r,o]=R("idle"),i=es(),c=s(async()=>{if(At()){
L.notify({kind:"error",message:gn}),o("idle");return}o("working");try{let l=t?await t():(await nn(Li,{},12e4)).data;if(!l?.ok)throw new Error(l?.error||"The tools could not be removed.");L.notify({kind:"\
success",message:`Downloaded tools removed (${Ct(l.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(l){let{message:d,notLoaded:u}=Ke(l);L.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(l)}),o("idle")}finally{e.refetch?.(),wl(),n.resetQueries({queryKey:Fo})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{c()},"remove")}}s(cc,"useRemoveTools");function Ib({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:c}=cc(
{status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-row",children:[a("span",{children:lc}),a(j,{disabled:r,onClick:c,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Ib,"RemoveTools");function Db(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:c}=e.data;return it(e,Un,{session:o,snapshot:i,operation:c,...n,action:t},r)}}s(Db,"sender");function po({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,c]=R(!1),l=se(L.state.connectionId),d=se(L.state.profile),u=I(null),p=I(0),f=Ge(async()=>{let v=++p.current;try{let A=await ha(ue()),k,w;e&&A.data.completed&&A.data.studio_route&&
(k=await it(A,Et,{sync:!1}),w=await it(A,Di)),v===p.current&&(u.current=A,n({first:A.data,data:k,report:w}),o(""))}catch(A){v===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),f(),()=>{p.
current++}),[f,l,d]);let h=Ge((...v)=>Db(u.current)(...v),[]),g=s(async v=>{c(!0);try{await v(),await f()}catch(A){o(A.message)}finally{c(!1)}},"act"),x=Ge(()=>Js(u.current),[]),y=Ge(()=>it(u.current,
Li,{},12e4),[]),b=Ge((v,A,k)=>it(u.current,v,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:l,profile:d,refresh:f,request:h,read:b,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:Db(
v),removeTools:s(()=>it(v,Li,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(po,"useStudioSetup");var Ob=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
.cs-word{color:var(--ui-text-primary);font-family:${qe};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Ip({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:c,busy:l,binding:d,connection:u,profile:p,refresh:f,request:h,act:g,removeTools:x}=po({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=co(e,{softwareOnly:!0,binding:d,refresh:f}),C=i?.data?.deps?.device_cli,v=ga(C),A={data:i?.data,refetch:f},k=(i?.report?.components??[]).filter(w=>w.detected);return m("section",{className:"cs-maint\
enance",children:[a("style",{children:dc+ka}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),c&&a("p",{role:"alert",children:c}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:l,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:l,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),vr(i?.first)&&a(j,{disabled:l,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&m("div",{children:[t?a(ac,{ctx:e,binding:y,onDone:s(()=>{n(!1),
f()},"onDone")}):a(j,{disabled:l,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:l,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ba,{binding:y}),
a(Ib,{status:A,removeTools:x}),m("details",{children:[a("summary",{children:"Chromatic"}),C?.state==="unsupported"?a(oa,{tone:"warn",children:C.detail}):a(j,{disabled:l||!v.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(qt,{ctx:e,href:kn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Ip,"Setu\
pSettings");var pE=new Set(["failed","cancelled","interrupted"]),Gb="Restart Hermes to finish.",ei=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),fE={state:"checking"},kr=null;function os(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(os,"canDraft");function uc(e,t){let n=!!(os(
e)&&e.studio_route&&e.build_ready&&!ei(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(uc,"buildAccess");function pc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(pc,"sameOperation");function mE(e,t,n){if(ei(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(mE,"nextDelay");function Dp(e){let t=se(L.state.gateway),n=se(ct),r=se(vn),o=se(vl),i=I(null),[c,l]=R(null),d=I(null),[u,p]=R(null),[f,h]=R(0),g=Ge(()=>h(P=>P+1),[]),x=Ge(async(P,B={},T)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:O,operation:D,snapshot:W}=U.data;return it(U,Un,{session:O,operation:D,snapshot:W,...B,action:P},T)},[r]),y=Ge(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Js(i.current)},[r]),b=I(null),C=I(null),v=I(null),A=I({}),k=I(null),w=I(null);_(()=>{let P=s(()=>{k.current=
w.current},"online"),B=s(()=>{k.current=null},"offline");return window.addEventListener("online",P),window.addEventListener("offline",B),()=>{window.removeEventListener("online",P),window.removeEventListener(
"offline",B)}},[]),_(()=>{let P=!0,B,T,U=!1,O=!1,D="",W=s(ee=>{if(P){if(ee.state==="ready"){let te=JSON.stringify([r,n,ee.arrived??!1,ee.data]);if(te===D)return;D=te}else D="";p({owner:r,revision:n,tools:o,
...ee})}},"publish"),H=s(ee=>{P&&(clearTimeout(B),O=ee===3e4||ee===Go,B=setTimeout(ne,ee))},"later"),q=s(()=>{if(P){if(document.visibilityState==="hidden"){O&&(clearTimeout(B),U=!0);return}U&&(U=!1,H(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",q);function ce(ee){kr={owner:r,revision:n,route:i.current.route,data:ee,workspace:d.current};let te=!!(ee.session&&
b.current===ee.session);W({data:ee,state:"ready",returning:te?null:qh(i.current),arrived:te}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:H(Lo(i.current)?Go:3e4)}s(ce,"ready");async function Y(ee,te){
let le=await x(te?"verify_build":"verify");if(P){if(le?.studio_route&&tt(ee)&&pc(ee.data,le)&&ee.data.snapshot===le.snapshot&&!ei(le)){if(!te&&le.completed&&le.state==="ready"){i.current={...ee,data:le},
ce(le);return}if(te?.state==="running"&&le.build_ready&&le.state==="installing"){i.current={...ee,data:le},W({data:le,state:le.state,progress:te,...uc(le)}),H(500);return}}H(0)}}s(Y,"verify");let V=!u&&
!w.current?kr:null;async function ne(){O=!1;let ee=V;V=null;let te=!1,me=!1;try{let le=T?{...T,data:await it(T,Un)}:await ha(r,ee);if(!P)return;i.current=le,d.current=tb(le),nb({storage:e.storage,workspace:d.
current});let z=le.data;if(w.current={installation:z.installation,session:z.session,operation:z.operation},pc(k.current,z)||(k.current=null),T){let ae=T.data;if(le.data.installation===ae.installation&&
le.data.state===ae.state&&le.data.snapshot===ae.snapshot&&le.data.studio_route===ae.studio_route&&le.data.session===ae.session&&le.data.operation===ae.operation){W({state:"error",data:z,...uc(z),error:T.
problem||"Studio verification could not be confirmed."}),H(4e3);return}T=null}let J=z.state;if((J!=="ready"||!z.studio_route)&&(kr=null),J==="ready"&&z.studio_route){ce(z);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(J)){W({data:z,state:J,shown:le}),H(4e3);return}if(!z.completed&&z.session&&z.provider_decision!=="legacy"&&(b.current=z.session),J==="recover"||J==="installing"&&
z.profile_state==="missing"){W({data:z,state:"profile"}),await x("profile"),H(0);return}if(J==="verify"||J==="connect"){if(le.stale){W({data:z,state:"error",error:Gb}),H(1800);return}W({data:z,state:"\
connect"}),z.studio_route?(te=!0,await Y(le)):H(1800);return}if(!["installing","repair"].includes(J))throw new Error("Reconnect to the updated HermRetro plugin.");J==="installing"&&z.profile_state==="\
owned"&&!z.completed&&!z.build_ready&&(z.provider_decision==="pending"||os(z))&&p(ae=>ae?.owner===r&&ae.revision===n&&ae.state===J&&pc(ae.data,z)&&ae.data.snapshot===z.snapshot&&ae.data.studio_route===
z.studio_route&&ae.data.provider_decision===z.provider_decision&&ae.data.image_decision===z.image_decision&&!ae.buildReady?ae:{owner:r,revision:n,state:J,data:z});let oe=(await it(le,Nn,{action:"statu\
s",progress_only:!0})).install;if(!P)return;if(!oe||typeof oe.state!="string")throw new Error("The installer could not be reached.");let Re=oe.state==="running"||oe.elsewhere||oe.worker_left,Be=oe.state===
"interrupted"&&oe.resumable,He=oe.state==="failed"&&oe.code==="NETWORK"&&oe.retry_network&&pc(k.current,z)&&window.navigator.onLine!==!1,ge=z.admitted&&oe.run_id===z.operation&&(Be||He),pe=J==="repair"&&
!["cancelled","interrupted"].includes(oe.state);if(!Re&&(pe||ge)&&!oe.cancel_requested_at&&!z.repair_paused&&C.current!==z.operation){k.current=null,C.current=z.operation;let ae=await x("retry_install",
{automatic:!0});C.current=ae.operation??z.operation,H(0);return}if(!Re&&J==="installing"&&(!z.admitted||oe.run_id!==z.operation)&&(oe=(await x("install")).install,!P))return;let re=!Re&&(pE.has(oe.state)||
J==="repair");if(le.stale&&oe.state==="done"&&!Re&&!re&&!ei(z)){W({data:z,state:"error",error:Gb}),H(1500);return}if(W({data:z,state:"installing",progress:oe,retry:re,...uc(z)}),os(z)&&z.image_decision===
"pending"){me=!0,await x("skip_image"),H(0);return}if(os(z)&&z.studio_route&&z.build_ready===!1&&!ei(z)&&oe.state!=="done"&&oe.run_id===z.operation&&!oe.worker_left&&v.current!==z.operation&&["gbdk","\
cli"].every(ae=>oe.run?.components?.[ae]?.state==="done")){await Y(le,oe),P&&(v.current=z.operation);return}if(re){H(4e3);return}oe.state==="done"&&z.studio_route&&!ei(z)&&!Re?(te=!0,await Y(le)):H(mE(
z,oe,A.current))}catch(le){if(le.code==="SETUP_CHANGED"||le.code==="INSTALL_IN_PROGRESS")H(1500);else if(P){kr=null,D="";let z=i.current,J=z?.owner===r&&z.revision===n?z.data:null,oe=uc(J,le.code),Re=!te&&
!me&&J?.state==="installing"&&J.profile_state==="owned"&&J.provider_decision==="pending";W({state:Re?"installing":"error",error:le.message,data:J,...oe}),te&&(!le.answered||oe.buildReady)&&(T={...z,problem:le.
message}),(!te||T)&&H(4e3)}}}return s(ne,"tick"),t==="open"?ne():(i.current=null,p(null)),()=>{P=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",q)}},[t,r,n,o,f,
x]);let S=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&kr?.owner===r&&kr.revision===n,E=S?u:N?{data:kr.data,state:"ready"}:fE,K=!S&&u?.state==="ready",M=S?i.current:null,F=N?Lo({data:kr.
data}):K&&!!u.returning;return{...E,workspace:N?kr.workspace:d.current,awaiting:F,reconciling:K,state:t==="open"||E.state==="ready"?E.state:"offline",request:x,reload:g,restartNeeded:y,binding:M,selectModel:s(
P=>l({owner:r,session:E.data.session,pick:P}),"selectModel"),setupModel:c?.owner===r&&c.session===E.data?.session?c.pick:null,read:M?(P,B,T)=>it(M,P,B,T):null,adopt:s(()=>it(E.shown,Un,{action:"adopt",
session:E.data.session,snapshot:E.data.snapshot,adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{let P=i.current;if(!P||E.progress?.run_id!==P.data.operation)throw new Error("This install chan\
ged.");await it(P,Nn,{action:"cancel",run_id:P.data.operation}),g()},"cancel")}}s(Dp,"useFirstRun");async function hE(e){if(At())throw new Error(gn);let{data:t}=await nn(gl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(hE,"createStudioProf\
ile");var Op=null;function Gp(e){return Op??=hE(e).finally(()=>{Op=null}),Op}s(Gp,"createStudioProfileOnce");function gE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(gE,"nodeState");var Lb={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function bE(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(bE,"toolchainState");function Lp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?gE(r.node).ok?bE(r,n):"blocked":"waiting"};return Object.keys(
Lb).map(i=>({id:i,title:Lb[i],state:o[i],complete:o[i]==="done"}))}s(Lp,"computeSteps");var Fb={profile:"Studio profile",toolchain:"Game toolchain"};function Fp({step:e}){return m("div",{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("span",{children:`${Fb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>L.navigate(Xm),"onClick"),children:"Repair"})]})}s(Fp,"RepairBanner");function zp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,c=!!t.data?.install?.elsewhere,l=I(c),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),f=I(!1),h=I({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=l.current;l.current=c,r&&g&&!c&&e.refetch?.()},[c,r]),_(()=>{if(i==="running"&&(f.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=h.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let C=!f.current&&e.verified&&e.verified===t.data.install.run_id;
f.current=!1,!C&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&c};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,c])}s(zp,"useInstallVerification");var Aa=new WeakMap;async function zb(e){if(!e)return null;let{owner:t}=e;try{if(!await Up()&&!Aa.has(t))return e;let r=Symbol();Aa.set(t,r);let o=await e.afterInstall();return o?.latest()&&Aa.get(t)===
r&&Aa.delete(t),o}catch(n){throw Aa.set(t,Symbol()),n}}s(zb,"prepareBuildChat");async function Up(){let e=await we(au,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(lo):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(Up,"waitForPlugins");async function Qn(e){let t=await we(au,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Qn,"buildRpc");var Jn=s(e=>e.key??e.path,"attachmentKey");function jp(e,t){let n=new Set(e.map(Jn));return[...e,...t.filter(r=>!n.has(Jn(r)))]}s(jp,"mergeAttachments");var xE=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine"),fc=s((e,t)=>t.length?`${t.map(xE).join(`
`)}
${e}`:e,"messageWithAttachments");var mc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Wp="async_delegation_complete",yE=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var lt=s(e=>typeof e=="string"?e:"","text"),Dn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Ar=s((e,t=220)=>{let n=lt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Sa(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(Sa,"helperStatus");var jb=s(e=>e.status!=="working","settled");function vE(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(vE,"withTail");
function wE(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(wE,"activityOf");function qb(e={},t,n=Date.now()){let r=t.payload??{},o=lt(r.subagent_id);if(!o)
return e;let i=e[o],c=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!c&&t.type!=="subagent.complete"||i&&jb(i))return e;let l=t.type==="subagent.complete",d=l?Sa(lt(r.status),!0):
"working",u=t.type==="subagent.tool"&&lt(r.tool_name)?{name:r.tool_name,text:Ar(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Ar(r.text)?{text:Ar(r.
text)}:null,f=Dn(r.duration_seconds),h={id:o,parentId:lt(r.parent_id)||i?.parentId||null,depth:Dn(r.depth)??i?.depth??1,goal:lt(r.goal)||i?.goal||"",model:lt(r.model)||i?.model||null,delegationId:lt(r.
delegation_id)||i?.delegationId||null,childSession:lt(r.child_session_id)||i?.childSession||null,taskIndex:Dn(r.task_index)??i?.taskIndex??0,taskCount:Dn(r.task_count)??i?.taskCount??1,status:d,activity:wE(
i?.activity??null,t.type,u,p),tail:u?vE(i?.tail??[],u):i?.tail??[],summary:l&&Ar(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:l?n:null,duration:l?f:null},g={...e,[o]:h},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(qb,"reduceHelpers");function Wb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=lt(o?.subagent_id),c=r[i];
if(!i||c&&jb(c))continue;let l=Sa(lt(o.status)),d=Dn(o.started_at),u=lt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:l==="working"?null:n,duration:null,...c,
id:i,parentId:lt(o.parent_id)||c?.parentId||null,depth:Dn(o.depth)??c?.depth??1,goal:lt(o.goal)||c?.goal||"",model:lt(o.model)||c?.model||null,delegationId:lt(o.delegation_id)||c?.delegationId||null,childSession:lt(
o.child_session_id)||c?.childSession||null,taskIndex:c?.taskIndex??null,taskCount:c?.taskCount??null,status:l,startedAt:d?d*1e3:c?.startedAt??n}}}return r}s(Wb,"rosterHelpers");function Ub(e,t){return{
index:Dn(e.task_index)??t,status:Sa(lt(e.status)||(e.error?"failed":"completed"),!0),summary:Ar(e.summary||e.error,400)||null,duration:Dn(e.duration_seconds),subagentId:lt(e.subagent_id)||null,model:lt(
e.model)||null}}s(Ub,"outcomeOf");var qp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Hb(e){if(!e||typeof e!="object")return null;let t=qp(e.results),n=lt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Ar(d,400)):[],o=qp(e.refused).map(Ub),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>lt(d)||null):[],c=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),l=[];return i.forEach((d,u)=>{l[c[u]??u]=d}),{delegationId:n,goals:r,started:c,subagentIds:Array.from(l,d=>d??null),refused:o,units:qp(e.units).
map(d=>({delegationId:lt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Dn(u)!=null):[]})),results:t.map(Ub)}}s(Hb,"delegationOf");var kE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},AE=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,SE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function EE(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(EE,"metadataOf");function CE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(SE)];return i.map((c,l)=>{let d=i[l+1]?.index??e.length,u=e.slice(c.index+c[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(c[0])?.[1];return{index:Number(c[1])-1,status:Sa(c[2],!0),summary:Ar(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Sa(t,!0),summary:Ar(
r,400)||null,duration:o?Number(o):null}]:[]}s(CE,"noticeTasks");function hc(e){return e?.display_kind?e.display_kind===Wp:yE.test(lt(e?.text??e?.content))}s(hc,"isHelperNotice");function gc(e,t=lt(e?.
text)||lt(e?.content)){let n=EE(e),r=lt(e?.display_text)||lt(n.display_text),o=AE.exec(r.trim()),i=CE(t),c=Dn(n.task_count)??(i.length||1),d=(Dn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
c?"done":"failed",u=o?kE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:lt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Ar(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:c===1?i[0]?.summary??null:null,count:c,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(gc,"helperNotice");function bc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(bc,"noticesOf");function xc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(c=>c?e.get(c)??[]:[]))o=i.tasks.find(c=>c.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(xc,"noticedTask");var yc=ye(null),Hp=s(()=>yc.get(),"buildShowing"),fo=ye({});function ni(e,t){let n=fo.get();fo.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(ni,"injectBuildDraft");var Ee=ye({}),ss=s(e=>e?.outbox?.rows.
find(t=>!t.uncertain),"nextReply"),vc=s(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!ss(e)&&!e.delivering&&!e.lost?.length),"buildChatIdle"),mo=ye(new Set),bn=new Map,Ea=s(e=>bn.has(e),"\
isBuildSession"),ti=new Map,$b=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.st\
art","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...mc],ri=ye(null),$p=s((e,{key:t,id:n,origin:r})=>ri.
set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),wc=s(()=>ri.set(null),"closeHelperPanel"),kc=s(()=>typeof ir=="function"?ir():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(
16).slice(2)}`,"newId");async function Yp(){let e=dt()?.route;if(!e||typeof L.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??cn(),at(e)??"default"]),n=ti.get(t);if(n){await n;return}
let r=Promise.resolve().then(()=>L.retainProfile(e,{spawnPriority:"foreground"})).catch(o=>{ti.get(t)===r&&ti.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ke(
o).message)});ti.set(t,r),await r}s(Yp,"retainChatRoute");function Ac(e){return{...e,activity:null,outbox:null,delivering:null,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,
waiting:!1,failure:null}}s(Ac,"detachedChat");function Yb(){for(let n of ti.values())n.then(r=>r?.()).catch(()=>{});ti.clear(),bn.clear();let e=Ee.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.
opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=Ac(o);Ee.set(n)}}s(Yb,"releaseBuildChats");async function ut(e,t={},n){let r=dt();if(!r)throw new Wn;return gt(r.route,e,t,n,{spawnPriority:"fo\
reground"})}s(ut,"chatRequest");function Vb(e=[]){let t=new Set(e);for(let[n,r]of bn)t.has(r)&&bn.delete(n);for(let n of t)Ee.get()[n]&&_e(n,r=>({...Ac(r),busy:!1,missing:!0,deleted:!0}))}s(Vb,"forget\
DeletedChats");function _e(e,t){let n=Ee.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Ee.set({...n,[e]:o})}s(_e,"patchChat");function KE(e,t){return"buildQueue:"+JSON.stringify([Rt(),e.workspace,t])}s(KE,"keyFor");function Vp(e,t){let n=KE(e,t);if(Ee.get()[t]?.outbox?.key===n)return;let r=Le(e,n),o=Array.isArray(r)?r.filter(
i=>i&&typeof i.submission=="string"&&typeof i.text=="string"&&Array.isArray(i.attachments)):[];_e(t,i=>({...i,delivering:null,outbox:{key:n,storage:e.storage,connection:Rt(),rows:o}}))}s(Vp,"restoreQu\
eue");function ho(e,t,n=r=>r){let r=Ee.get()[e].outbox;return Te(r,r.key,t.length?t:null)?(_e(e,o=>n({...o,outbox:{...r,rows:t}})),!0):(L.notify({kind:"error",message:"Could not save the message queue\
."}),!1)}s(ho,"saveQueue");function Qb(e,t,n,r,o){Vp(e,t);let{rows:i}=Ee.get()[t].outbox,c={submission:kc(),text:n,attachments:r};return ho(t,[...i,c])?(o(),!0):!1}s(Qb,"queueReply");var Jb=s(e=>(e?.outbox?.
rows??[]).filter(t=>t!==e.delivering||t.uncertain),"queuedReplies");function oi(e){let t=(e?.outbox?.rows??[]).filter(r=>!r.uncertain),n=t.findIndex(r=>r.retry);return n<0?t:t.slice(0,n)}s(oi,"automat\
icReplies");function Zb(e){let t=Ee.get()[e],n=ss(t);if(!n||n.retry)return;let r=t.outbox.rows.map(o=>o===n?{...n,retry:!0}:o);ho(e,r)||_e(e,o=>({...o,outbox:{...o.outbox,rows:r}}))}s(Zb,"pauseQueue");
function Xb(e,t){let n=Ee.get()[e];!t.uncertain||n?.delivering||!n?.outbox?.rows.includes(t)||ho(e,n.outbox.rows.filter(r=>r!==t))}s(Xb,"dismissUnconfirmed");function ex(e,t,n,r){let o=Ee.get()[e];o?.
delivering===t&&(L.notify({kind:"error",message:r}),!(o.openId!==n.openId||o.starts!==n.starts||o.reply||o.items.at(-1)?.submission!==t.submission)&&_e(e,i=>({...i,items:i.items.slice(0,-1),busy:!1,activity:null,
turnStartedAt:null})))}s(ex,"failedDelivery");var Ca="chromatic_present_game",is="chromatic_rom_build",tx=new Set([is,"chromatic_web_preview"]),Sc="chromatic_build_report",go="delegate_task";var NE=new Set(["added","changed","removed"]),RE=new Set(["passed","failed","not run","blocked","needs review"]),BE=100,ME=9,PE=160,xn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),si=s((e,t,n)=>Array.isArray(e)?e.map(r=>xn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Qp(e,t,n=null){let r=xn(e,PE);return r?{reason:r,notVerified:si(t,8,300),notCurrent:xn(n,300)}:null}
s(Qp,"normalizeUnfinished");function Jp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Jp,"mergeUnfinished");function Zp(e){if(!e||typeof e!="object")return null;let t=xn(e.title,60),n=xn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:xn(o?.id,ME),text:xn(o?.text,100),result:RE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,BE);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:NE.has(o?.kind)?o.kind:"changed",text:xn(o?.text,140),asset:xn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:xn(o?.
check,80),question:xn(o?.question,140),works:xn(o?.works,32),issues:si(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:si(e.tested,6,100),untested:si(e.untested,6,100),
checks:r,difficulty:xn(e.difficulty,240),notes:si(e.notes,3,200),suggestions:si(e.suggestions,4,60),unfinished:Qp(e.unfinished,e.notVerified)}}s(Zp,"normalizeReport");var Ka=s(e=>`${e.id} · ${e.text}`,
"checkLine");function nx(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ka)],failed:t.filter(r=>r.result==="failed").map(
Ka),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Ka(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(nx,"reportLines");var ii=s((e,t)=>String(e??"")===Sc?Zp(t):null,"rep\
ortOf");function Zn(e){if(e&&typeof e=="object")return e._multimodal?Zn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Zn,"toolResultObject");function ox(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(ox,"toolBuildRef");function sx(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(sx,"jsonValue");function rx(e){let t=sx(e);return t&&typeof t=="object"?t:null}s(rx,"callArgs");function On(e,t,n){let r=rx(n);if(t==="to\
ol_call"){let o=sx(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((c,l)=>({id:e==null||i.length===1?e:`${e}:${l}`,name:String(c?.name??"tool").
trim(),args:rx(c?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(On,"unwrapCalls");function Ec(e){let t=Zn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(Ec,"toolFailed");function TE(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(TE,
"engineError");var _E=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
IE=16;function as(e){if(!e||typeof e!="object")return null;let t={};for(let n of _E){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,IE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(as,"stepArgs");function Cc(e,t,n=!0){let r=Zn(t),o=n&&e===is?ox(t,r):null;if(!r&&!o)return null;let i=r??{},c=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},l=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Sc&&i.ok===!0?
Zp(i.report):null,p=String(e??"")===Ca&&i.ok===!0,f=(Array.isArray(c.imported)?c.imported:[]).map(g=>l(g?.assetPath)).filter(Boolean),h=String(e??"")===go?Hb(i):null;return{error:(l(i.error)??TE(i,c))?.
slice(0,400)??null,projectRoot:l(c.projectRoot),assetPath:l(c.assetPath),...f.length?{assetPaths:f}:{},outputPath:l(c.outputPath)??(l(c.path)&&/\.(png|gif)$/i.test(c.path)?c.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?l(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Qp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(Cc,"step\
Info");function Sr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(Sr,"withInfo");function ix(e,t){return Eu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Nl.has(e?.provider)?{fast:e.fast}:
{}}}s(ix,"newChatChoice");var ax=new Map;async function Kc(e,t){let n=Ee.get()[e];return n?.runtime?(_e(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Er(e)):{ok:!1}}s(Kc,"pic\
kBuildModel");async function Er(e,{confirmed:t=!1}={}){let n=Ee.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};_e(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let c=await ut(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(c?.confirm_required)return _e(e,l=>({...l,applyingPick:!1,
pickConfirm:{message:String(c.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};_e(e,l=>Sr(l,{model:r.model,provider:r.provider}))}r.effort&&(await ut("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),_e(e,c=>Sr(c,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ut("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),_e(e,c=>Sr(c,{fast:o}))),_e(e,c=>{let{heldPick:l,applyingPick:d,pickConfirm:u,...p}=c,f=l&&l!==r?l:null;return f?{...p,heldPick:f}:p});let i=Ee.get()[e];return i?.
heldPick&&!i.busy&&Er(e),{ok:!0}}catch(o){let{message:i}=Ke(o);return ax.set(e,Date.now()),Zb(e),_e(e,c=>{let{heldPick:l,applyingPick:d,pickConfirm:u,...p}=c;return p}),L.notify({kind:"error",message:`\
Could not switch: ${i}`}),{ok:!1}}}s(Er,"applyBuildPick");async function lx(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ee.get()[e];if((ax.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await Er(e)}return{ok:!0}}s(lx,"settleBuildPick");function cx(e){_e(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(cx,"cancelBuildPick");var DE=200;function OE(e){let t=bc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===go&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!xc(t,
o,i)))}))}s(OE,"helpersMayRun");async function dx(e){let t=Ee.get()[e];if(!(!t?.runtime||!OE(t.items??[])))try{let n=await ut("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&_e(e,
r=>({...r,helpers:Wb(r.helpers,n.subagents)}))}catch{}}s(dx,"refreshHelpers");async function Nc(e,t){let n=Ee.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ut("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(c=>c?.found===!1?"It had already finished.":null,c=>Ke(c).message))),o=r.find(Boolean);o&&r.every(Boolean)&&L.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(Nc,"stopHelpers");async function ux(e,t,n=null){let r=Ee.get()[e]?.runtime;return r?ut("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:DE,...n?{cursor:n}:{}}):
null}s(ux,"readHelperTranscript");var GE=new Set(["signature","projection","data","type"]);function Xp(e,t){if(Array.isArray(e))e.forEach(n=>Xp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))GE.has(n)||Xp(r,t)}}s(Xp,"nestedReasoning");function LE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Xp(o,r);return n.join(`

`)}s(LE,"detailsText");function px(e){return typeof e?.display_reasoning=="string"?e.display_reasoning.trim():[e?.reasoning,e?.reasoning_content].find(n=>typeof n=="string"&&n.trim())?.trim()??LE(e?.reasoning_details)}
s(px,"storedThought");function ef(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(ef,"settledThoughts");function fx({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?
e.length-1:e.length;return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(fx,"thoughtBeforeWords");function mx(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(mx,"messageText");function FE(e,t){let n=t.role==="assistant"&&typeof e.display_content=="string"?e.display_content:mx(e);if(e===t||!n.includes("data:image/"))return n;let r=mx(t),o=Array.isArray(
t.content)?t.content:[t.content];for(let i of o){let c=i?.image_url?.url??i?.image_url;if(typeof c!="string"||!c.startsWith("data:image/")||r.includes(c)&&n.split(c).length<=r.split(c).length)continue;
let l=n.lastIndexOf(`
`+c);l>=0?n=n.slice(0,l)+n.slice(l+1+c.length):n===c&&(n="")}return n}s(FE,"bubbleText");function zE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let l=o[n];return!i.has(l)&&(l.
name===t.name||t.name==="tool")?l:null}let c=o.filter(l=>l.name===t.name&&!i.has(l));return c.length===1?c[0]:null}s(zE,"matchingStep");function Cr(e,t=!1,n=null,r=!1,o=!1){let i=[],c=Array.isArray(n)?
new Map(n.filter(b=>b?.row_id!=null).map(b=>[b.row_id,b])):null,l=new Map,d=!1,u=null,p=0,f=0,h=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.findLast(C=>C.kind==="user"&&!C.followup)?.at??null;i.push(
{kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,l.clear()},"closeTurn"),y=s((b,C,v,A,k)=>{let w={id:`history-${p++}`,gatewayId:b.id,name:b.name,args:as(b.args),report:ii(b.name,b.args),
state:b.name===is?"unknown":"done",startedAt:C},S=i[i.length-1];return r&&Object.assign(w,{sent:b.args,call:`${A}:${v}`,member:k}),S?.kind==="tools"?S.tools.push(w):i.push({kind:"tools",tools:[w]}),w},
"addTool");for(let b of Array.isArray(e)?e:[]){if(!b)continue;let v=(b.role==="user"||b.role==="assistant")&&c&&b.row_id!=null?c.get(b.row_id):b;if((v??b).display_kind==="hidden"||!v&&!b.tool_calls?.length)
continue;let A=v?FE(v,b):"",k=Number.isFinite(b.timestamp)&&b.timestamp>0?b.timestamp:null,w=k===null?null:k*1e3;if(b.role==="user"){if(!A.trim())continue;if(hc({...b,text:A})){let N=gc(b,A);x(),i.push(
{kind:"user",text:N.title,at:w,notice:N});continue}let S=b.display_kind==="steer";S||x(),i.push({kind:"user",text:A,at:w,followup:S})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++f,
at:w,took:w&&h?(w-h)/1e3:null});let S=px(v);S&&i.push({kind:"thought",open:!1,held:!0,text:S,at:w}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:w});for(let N of Array.isArray(b.tool_calls)?b.
tool_calls:[]){let E=N?.id??null,K=N?.function?.name??N?.name,M=g?.get(E)??0,F=On(E,K,N?.function?.arguments??N?.args).map((P,B)=>y(P,w,E,M,B));g?.set(E,M+1),E&&l.set(E,{name:K,steps:F,finished:new Set})}}else if(b.
role==="tool"){d=!0;let S=b.tool_call_id??null,N=b.name??b.tool_name,E=l.get(S),K=On(S,N,b.args),M=A||b.content,F=Zn(M),P=Ec({result:F})?Symbol():null,B=K.length===1&&(!E||E.steps.length===1),T=E?.name===
"tool_call"&&K.length===1&&["tool_call","tool"].includes(K[0].name),U;T&&(B||P)?U=E.steps.filter(O=>!E.finished.has(O)):U=K.map((O,D)=>{let W=zE(E,O,D,K.length)??y(O,w,S,(g?.get(S)??0)-1);return W.args=
W.args??as(O.args),r&&(W.sent=W.sent??O.args),W});for(let O of U)O.finishedAt=w,w&&O.startedAt&&(O.duration=Math.max(0,(w-O.startedAt)/1e3)),B&&typeof S=="string"&&k!==null&&(O.resultCall={id:S,timestamp:k}),
M&&(r&&(O.returned=M),O.info=Cc(O.name,M,B)??O.info,P?(O.state="failed",O.failureId=P):O.state==="unknown"&&(O.info?.buildRef||F?.ok===!0||F?.structuredContent?.success===!0)&&(O.state="done")),E?.steps.
includes(O)&&E.finished.add(O);E&&(T||E.finished.size===E.steps.length)&&l.delete(S)}w&&(u=w),o&&(h=w)}if(t)for(let[b,{steps:C,finished:v}]of l)for(let A of C.filter(k=>!v.has(k)))Object.assign(A,{state:"\
running",callId:b,turn:null});else x();return i}s(Cr,"historyItems");async function Rc(e,t){let n=await we(kh,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(Rc,"requestBuildSnapshots");function Bc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(l=>e.resultCall&&e.resultCall.id===l.id&&e.resultCall.
timestamp===l.timestamp).map(l=>l.ref)).filter(l=>o.includes(l)).map(l=>({id:String(r.id),buildRef:l}))});return n.length===1?n[0]:null}s(Bc,"snapshotFor");var UE=400;async function hx(e){let t=(await ut("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(hx,"thoughtsShown");async function jE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===is&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await Rc(t,e).catch(()=>!1);return new Set(
r.filter(i=>Bc(i,o)))}s(jE,"confirmedBuilds");function gx(e,t,n,r){return[r.some(o=>o.held)?hx(n).then(o=>({shown:o,confirmed:new Set})):null,jE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(gx,"historyAnswers");function bx(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Ee.listen(c=>c[e]?.busy&&r()),i=setTimeout(r,UE);Promise.all(t).then(r)})}s(bx,"answersSo\
on");function xx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:ef(r,t)}s(
xx,"answered");async function yx(e,t){if(!Ee.get()[e]?.items.some(r=>r.held))return;let n=await hx(t);n!==null&&_e(e,r=>({...r,items:ef(r.items,n)}))}s(yx,"settleThoughts");var li=s(e=>e.items[e.items.length-1],"lastItem");function Mc(e){let t=li(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(Mc,"closeThought");function bt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:Mc(e)}s(bt,"sealText");function qE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...Mc(
e),reply:{text:t,at:n}}}s(qE,"holdWords");function WE(e,t,n){let r=li(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=bt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(WE,"appendThought");function tf(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let c=[...e.items];return c[o]={...i,tools:i.tools.map(l=>r(l)?n(l):l)},
{...e,items:c}}}return e}s(tf,"updateTool");function Kr(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Kr,"touched");function HE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===go&&r.state==="running"))return!0}return!1}s(HE,"waitsOnHelpers");function ai(e,t){
return e.activity===t?e:{...e,activity:t}}s(ai,"withActivity");function ci(e,t,n=Date.now()){let r=bt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(ci,"endTurn");function Pc(e){let t=Array.isArray(e)?e:[];return{lost:t.filter(r=>r?.status==="unknown"&&typeof r.admission_id=="string").map(r=>({id:r.
admission_id})),admissions:t.map(r=>r?.input_id).filter(Boolean)}}s(Pc,"pendingState");function nf(e,t,n){if(!Array.isArray(t))return e;let{lost:r,admissions:o}=Pc(t);if(!r.length&&!e.lost?.length&&!o.
length&&!e.admissions?.length)return e;let i={...e,lost:r,admissions:o};return i.lost.length&&i.busy&&n===!1?{...bt(i),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:i}s(nf,"withPending");function vx(e,t){
return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>hc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}s(vx,"queuedT\
urns");var rf=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function wx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,
seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||
!e.busy&&li(e)?.kind==="end"&&!e.reply))return e;if(mc.includes(t.type)){let l=qb(e.helpers,t,o);return l===e.helpers?e:HE(e)?Kr({...e,helpers:l},o):{...e,helpers:l}}let i=t.type==="message.interim"||
t.type==="reasoning.available",c=t.type==="session.info"&&n.running===!1;switch(e.activity==="compacting"&&(i||c)&&(e=Kr(ai(e,"thinking"),o)),t.type){case"message.start":{let l=!e.busy||li(e)?.kind===
"end",[d,...u]=l?e.queued??[]:[];if(n.display_kind===Wp){let p=gc(n);e={...bt(e),items:[...bt(e).items,{kind:"user",text:p.title,at:o,notice:p}],queued:d?.helperNotice?u:e.queued}}else if(d){let p=d.helperNotice?
{kind:"user",text:d.text,at:o}:{...d,at:o};e={...bt(e),items:[...bt(e).items,p],queued:u}}return{...bt(e),busy:!0,starts:(e.starts??0)+1,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",
turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return bt(e);let l=String(n.text);if(typeof n.offset=="number"){let d=`${n.turn_id??""}:${n.
segment??0}`,u=e.segments?.[d]??0;if(n.offset+l.length<=u)return e;l=n.offset<u?l.slice(u-n.offset):l,e={...e,segments:{...e.segments,[d]:n.offset+n.text.length}}}return l?Kr(ai({...qE(e,l,o),turnText:(e.
turnText??0)+l.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let l=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Kr(ai(l?WE(e,l,o):e,"thinking"),o):
e}case"reasoning.available":return e.busy&&n.text?Kr({...e,items:fx(e,String(n.text),o)},o):e;case"status.update":{let{kind:l}=n;return e.busy?l==="compacting"||l==="compressing"?Kr(ai(e,"compacting"),
o):e.activity==="compacting"&&(l==="compacted"||l==="ready")?Kr(ai(e,"thinking"),o):e:e}case"message.interim":return n.already_streamed||!n.text?bt(e):{...bt(e),items:[...bt(e).items,{kind:"assistant",
open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Kr(ai(bt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&tf(e,n.tool_id,f=>f)!==e)return e;
let l=bt(e),d=On(n.tool_id??`t${o}`,String(n.name??""),n.args).map(f=>({id:f.id,callId:n.tool_id,turn:e.turn??null,name:f.name,args:as(f.args),report:ii(f.name,f.args),preview:n.preview??n.context??null,
state:"running",startedAt:o})),u=li(l),p=u?.kind==="tools"?[...l.items.slice(0,-1),{...u,tools:[...u.tools,...d]}]:[...l.items,{kind:"tools",tools:d}];return{...l,items:p,activity:"tool",lastEventAt:o}}case"\
tool.progress":{let l={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Kr(tf(e,n.tool_id,d=>({...d,progress:l})),o)}case"tool.complete":{let l=On(n.tool_id||`t${o}`,String(
n.name??""),n.args),d=Ec(n)?Symbol():null,u=s(h=>({...h,args:h.args??as(n.args),report:h.report??ii(h.name,l[0]?.args),state:d?"failed":"done",failureId:d,summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:h.startedAt?(o-h.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Cc(h.name,n.result,(h.gatewayId??h.id)===n.tool_id||!n.tool_id&&l.length===
1),progress:null}),"done"),p=tf(e,n.tool_id,u);return{...p!==e?p:{...bt(e),items:[...bt(e).items,{kind:"tools",tools:l.map(h=>u({id:h.id,name:h.name,args:as(h.args),report:ii(h.name,h.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&li(e)?.kind==="end"&&!e.reply)return e;let l=bt(e),d=typeof n.text=="string"?n.text:"";d&&!n.response_reused&&!(e.turnText>
0)&&(l={...l,items:[...l.items,{kind:"assistant",open:!1,text:d,at:o}]});let u=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return u&&(l={...l,items:[...l.items,{kind:"error",
text:String(u)}]}),ci(l,n.status==="interrupted"?"interrupted":u?"error":"complete",o)}case"approval.request":case"clarify.request":{let l=n.request_id??n.prompt_id??null;return l&&e.items.some(d=>d.requestId===
l)?e:{...bt(e),waiting:!0,lastEventAt:o,items:[...bt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:l}]}}case"approval.settled":case"clarify.settled":{let l=n.request_id??
n.prompt_id??null,d=e.items.map(u=>l&&u.requestId===l&&!u.answered?{...u,answered:"answered"}:u);return{...e,items:d,waiting:d.some(u=>u.requestId&&!u.answered)}}case"session.info":return nf(Sr(e,n),n.
pending,n.running);case"error":{let l={...bt(e),items:[...bt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?ci(l,"error",o):{...l,busy:!1,waiting:!1}}default:return e}}
s(wx,"reduceChat");var Nr=null;function kx(){Nr??=new Map}s(kx,"startPromptChecks");function Ax(){for(let e of Nr.values())clearTimeout(e);Nr=null}s(Ax,"stopPromptChecks");function $E(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s($E,"toolRunning");function YE(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),o=t.filter(l=>!r.
has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}})),i=o.length?bt(e):e,c=i.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"\
answered elsewhere"}:l);return o.length||c.some((l,d)=>l!==e.items[d])?{...i,items:[...c,...o],waiting:o.length>0||c.some(l=>l.requestId&&!l.answered)}:e}s(YE,"mergeOpenRequests");async function VE(e,t){
if(Nr!==t)return;t.delete(e);let n=Ee.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ut("session.resume",{session_id:e,omit_messages:!0});if(Nr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));_e(e,i=>{if(!i.busy||i.openId!==n.openId||i.starts!==n.starts||i.turnStartedAt!==n.turnStartedAt)
return i;let c=r?.pending??r?.info?.pending_submissions,l=nf(i,c,r?.running),d=YE(l.unreachable?{...l,unreachable:0}:l,o);return r?.running===!1&&!o.length&&d.busy?ci(d,"complete"):d}),Nr===t&&!Ee.get()[e]?.
busy&&Ee.get()[e]?.heldPick&&Er(e)}catch{if(Nr!==t)return;_e(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Nr===t&&Ee.get()[e]?.busy&&di(e,$E(Ee.get()[e])?2500:4e3)}}s(VE,"checkOpenRequests");function di(e,t=1200){
let n=Nr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{VE(e,n)},t))}s(di,"schedulePromptCheck");var Na={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function Tc(e,t){let n=Ee.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=ue(),o=Rt(),i=s(()=>ue()===r&&Rt()===o,"sameRoute"),c=!1,l=Symbol(),d=s(()=>Ee.get()[e]?.openId===l,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),_e(e,p=>({...p,game:t,openId:l,opening:!0,failure:null}));try{if(await Yp(),!u()||(await Up(),
!u()))return;c=!0;let p=await ut("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let f=p?.session_id;f&&bn.set(f,e);let h=typeof p?.running=="boolean"?p.running:!!Ee.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,x=Date.now(),y=Cr(p?.messages,h,p?.display_messages),b=!h&&!n?.items?.length;if(_e(e,v=>({...Sr(v,p?.info),runtime:f,opening:b,unsettled:b,items:v.failedTurn?
[...y,...v.failedTurn]:y,reply:null,queued:vx(g,x),...Pc(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?v.activity??"thinking":null,turnStartedAt:h?v.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;f&&h&&di(e),dx(e);let C=gx(e,t,f,y);for(let v of C)v.then(A=>{d()&&_e(e,k=>({...k,items:xx(k.items,A)}))});if(b){if(await bx(e,C),!d())return;_e(e,v=>({...v,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:f}=Ke(p),h=c&&i()&&(p?.code===4007||/^session not found$/i.test(f.trim()));_e(e,g=>({...g,opening:!1,unsettled:!1,failure:f,missing:h}))}}s(Tc,"ope\
nBuildChat");async function Ra(e){if(!Ee.get()[e]?.opening){for(let[t,n]of bn)n===e&&bn.delete(t);_e(e,t=>({...Ac(t),outbox:t.outbox,delivering:t.delivering})),await Tc(e)}}s(Ra,"reopenBuildChat");async function of(e,t,n){
await Yp();let r=await zb(n);if(At())throw new Error(gn);let o=ix(t,r),i=await ut("session.create",{hidden:!0,source:"gui",...o},6e4),c=i?.stored_session_id??i?.session_id,l=i?.session_id,d=i?.info;if(!c||
!l)throw new Error("Hermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.
model!==o.model||d?.provider!==o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return bn.set(l,c),_e(c,u=>({...Sr(
u,d),runtime:l,title:e,items:[]})),c}s(of,"createBuildChat");async function Rr(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:c=!1,queuedReply:l=null,onAccepted:d}={}){if(At())return L.notify(
{kind:"warning",message:gn}),!1;if(!Ee.get()[e]?.runtime&&(await Tc(e),At()))return L.notify({kind:"warning",message:gn}),!1;let u=Ee.get()[e],p=u?.runtime&&!u.busy&&u.heldPick?await lx(e):{ok:!0},f=Ee.
get()[e];if(i&&(f?.assetChange!==i||!vc(f)))return!1;let h=Date.now(),g=!!f?.runtime,x=!!f?.lost?.length,y=!!f?.busy||x,b={kind:"user",text:n,at:h,submission:l?.submission??kc(),followup:!!f?.busy,...i?
{assetChange:i}:{},...f?.info?.model?{model:f.info.model,effort:f.info.effort??""}:{},...r.length?{attachments:r}:{}};_e(e,v=>({...v,busy:g&&!x,activity:g&&!x?"thinking":v.activity,turnStartedAt:g&&!x?
v.busy&&v.turnStartedAt?v.turnStartedAt:h:v.turnStartedAt,lastEventAt:h,failedTurn:null,items:[...Mc(v).items,b]})),d?.();function C(v){if(l)return ex(e,l,f,v);let A={kind:"error",text:v};c||(A.resend=
{text:t,shown:n,attachments:r}),_e(e,k=>{let w=ci({...k,items:[...k.items,A]},"error");return{...w,failedTurn:[{...b,followup:!1},A,w.items.at(-1)]}})}if(s(C,"failed"),!f?.runtime)return C("This conve\
rsation could not be opened, so the message was not sent."),!o;if(!p.ok)return C("The model change did not go through, so the message was not sent."),!o;di(e);try{let v=fc(t,r),A=await ut("prompt.subm\
it",{session_id:f.runtime,submission_id:b.submission,text:v});y&&(A?.status==="queued"||A?.status==="streaming")&&_e(e,k=>{let w=k.items.findIndex(M=>M.submission===b.submission);if(w===-1)return k;let S={
...k.items[w],followup:!1},N=k.items.filter(M=>M.submission!==b.submission);if(A.status==="queued")return{...k,items:N,queued:[...k.queued??[],S]};let E=N.findIndex((M,F)=>F>=w&&M.kind==="end"),K=E===
-1?w:E+1;return{...k,items:[...N.slice(0,K),S,...N.slice(K)]}})}catch(v){let{message:A}=Ke(v);return C(A),/not.?found|4007|unknown session/i.test(A)&&Ra(e),!o}return!0}s(Rr,"sendBuildChat");async function sf(e){
let t=Ee.get()[e];t?.runtime&&await ut("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(sf,"stopBuildChat");async function Sx(e){let t=Ee.get()[e];if(!(!t?.runtime||t.resuming)){if(At()){L.
notify({kind:"warning",message:gn});return}_e(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ut("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[],{lost:i,admissions:c}=Pc(o);_e(e,u=>({...u,admissions:c}));for(let u of i){if(At()){_e(e,p=>({...p,resuming:!1})),L.notify({kind:"warning",message:gn});return}await ut(
"prompt.resolve_unknown",{session_id:r,admission_id:u.id})}let l=Array.isArray(o)&&o.some(u=>u?.status==="queued"),d=oi(Ee.get()[e]);_e(e,u=>({...u,lost:[],resuming:!1})),!l&&!d.length&&await Rr(e,"Yo\
ur last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){_e(e,r=>({...r,resuming:!1,lostFailure:Ke(n).message}))}}}s(Sx,"resumeBuildChat");async function af(e,t,n){
let r=Ee.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[c,l]of Object.entries(n??{}))await ut("clarify.lock",{request_id:t.requestId,question_id:c,
answer:l??""})}catch(c){if(!Ke(c).notLoaded)throw c;if((await ut("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=ut("approval.respond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let c=o.prompt_id??o.request_id,l=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ut("clarify.respond",{session_id:r.runtime,answer:l,...c?{request_id:c}:{}})}try{await i;let c=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),l=typeof n=="string"?[Na[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));_e(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:c,answers:l}:u)}))}catch(c){L.notify({kind:"error",message:`Could not answer Hermes: ${Ke(c).message}`})}}s(af,"answerBuildPrompt");function Xn(e){let t=dt();t&&typeof L.openSession=="functio\
n"&&L.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>L.notify({kind:"error",message:`Could not open the chat: ${Ke(n).message}`}))}s(Xn,"openInFullChat");var lf=s(e=>vc(e)&&!e.assetChange,"canSendAssetChange");async function Ex(e,t,n,r){if(!lf(Ee.get()[e]))return!1;let o={path:r[0].path,text:n};_e(e,p=>({...p,assetChange:o}));let i=!1,c=!1,l=null,d=s(()=>{
let p=Ee.get()[e];i||=p.items.at(-1)?.assetChange===o,c||=i&&!p.busy&&!p.opening,!(l===null||l&&!c)&&(u(),l&&Yl(o.path),_e(e,f=>({...f,assetChange:null,...l?{lastAssetChange:o}:{}})))},"finish"),u=Ee.
listen(d);try{return l=await Rr(e,t,n,r,{assetChange:o,mustLand:!0}),l}finally{l??=!1,d()}}s(Ex,"sendAssetChange");async function Cx(e,t,n,r,o,i){let c=n[0].toUpperCase()+n.slice(1),l;try{l=await we(wh,{game:e,...t},6e4)}catch(d){return i(),L.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ke(d).
message}`}),!0}if(l?.code==="PARTIAL"||l?.problems?.length){i();let d=l.problems?.[0],u=l.backup?` (snapshot ${l.backup})`:"";return L.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!l||l.code==="ERROR")return i(),L.notify({kind:"error",message:`Could not confirm restore of ${n}: ${l?.error??"No restore result was returned."}`}),
!0;if(!l.ok)return L.notify({kind:"error",message:`Could not restore ${n}: ${l.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return L.notify(
{kind:"error",message:`${c} was restored, but the rebuild request failed: ${Ke(d).message}`}),!0}return L.notify({kind:"error",message:`${c} was restored. The rebuild request could not be confirmed.`}),
!0}s(Cx,"restoreProjectBuild");function Kx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(l=>l.state==="built")??null,i="quiet",c;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ls,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",c=`Build #${r.n} didn’t finish`):r?.state==="unknown"?c=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",c=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",c=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",c="Built · up to date"):n.state==="failed"?
(i="bad",c="The last build failed"):c="No builds yet":c="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),c]}))}s(Kx,"BuildPill");var QE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Nx({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[c,l]=R(!1),[d,u]=R(null),[p,f]=R(null),[h,g]=R(!1),x=I(null);wr(c,
x,()=>l(!1),{event:"mousedown",capture:!1}),_(()=>{if(!c){f(null);return}let k=!0;return u(null),Rc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[c,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(k=>({build:k,snapshot:Bc(k,d),key:k.key})),C=b.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(b.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),S=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,N=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,K=new Date(E);(N||S&&!v.has(w))&&Number.isFinite(E)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${w}`,snapshot:{id:w},at:E,savedAt:QE.format(K),backup:N})}return b.push(...A.sort((k,w)=>w.
at-k.at)),m("div",{className:"cs-b-swwrap",ref:x,children:[m(j,{"aria-expanded":c,"aria-haspopup":"menu",onClick:s(()=>l(!c),"onClick"),size:"sm",variant:c?"secondary":"ghost",children:[a(G,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),c?m("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:k,snapshot:w,key:S,savedAt:N,backup:E})=>{let K=k===
y,M=k===C,F=!k||k.state!=="failed"&&!(M&&K&&n.state!=="changed"),P=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,B=k?.title??(E?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${B.toLowerCase()} from ${N}`,U=k?[k.endAt?Gs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":M?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${N} · ${w.id}`:N;return m("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(G,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:U})]}),p?.key===S?m("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!P||!F,onClick:s(async()=>{g(!0);try{await i(w,T,k?.title)&&l(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>f(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{l(!1),o(S)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,F?a(Lt,{label:t?`Wait until ${Pe} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!w,onClick:s(()=>f({key:S,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},S)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Nx,"BuildsMenu");function Bt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Bt,"watchSize");function Rx({game:e}){let[t,n]=gr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}s(Rx,"SwitcherThumb");function Bx(e,t,n,r){let o=s((i,c)=>i?.waiting?"Needs your answer":i?.busy?`${Pe} is working…`:i?.unread?"New reply":c,"s\
ub");return[...t.map(i=>{let c=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(c,"Setting up…"),state:c,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let c=i.buildSession?n[i.buildSession]??null:null,l=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(c,(Fs[i.state]??Fs.
unbuilt)[1]):"New editing chat",state:c,game:i,stored:l?i.buildSession:null}})]}s(Bx,"switcherEntries");var cf=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Pe} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),JE=s(e=>(Fs[e.state]??Fs.unbuilt)[1],"libraryWhen");function Mx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:c,onDiscard:l,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,f]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),f(!0),u())},[d?.seq]);let[x,y]=R(""),[b,C]=R(null),v=I(null),A=I(null),k=e.filter(q=>q.key!==n),w=k.filter(q=>q.state?.waiting).length,S=k.filter(q=>q.state?.busy&&!q.
state?.waiting).length,N=k.some(q=>q.state?.unread),E=x.trim().toLowerCase(),K=E?t.filter(q=>q.title.toLowerCase().includes(E)):t,M=s(()=>{f(!1),g("menu"),y(""),C(null)},"close");_(()=>{if(!p)return;let q=s(
()=>[...v.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ce=s(V=>{v.current&&!v.current.contains(V.target)?M():b&&!V.target.closest?.(".cs-b-ctx")&&
C(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),b?C(null):h==="library"?(g("menu"),y("")):(M(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let ne=q(),ee=ne.indexOf(document.activeElement);V.preventDefault(),ne[(ee+(V.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ce),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ce),window.removeEventListener("keydown",Y)}},[p,h,!!b]),_(()=>{if(p)if(b)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(ce=>ce.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[p,h,b?.key]);let F=s(q=>{M(),o(q)},"pick"),P=s((q,ce,Y)=>{if(!q.stored)return;let V=A.current?.getBoundingClientRect?.();C({key:q.key,x:V?ce-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),B=b?e.find(q=>q.key===b.key):null,T=B?m("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[
m("button",{onClick:s(()=>{M(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!B.
state?.busy,onClick:s(()=>{M(),B.pending?l(B.pending):c(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${Pe} to finish first`:void 0,type:"button",children:[a(G,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,O=e.filter(q=>q.game).map(q=>q.title),D=O.length?O.length===1?`${O[0]} is already open above.`:O.length===2?`${O[0]} and ${O[1]} are already open above.`:
`${O.length} games you’re editing are already open above.`:null,W=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>F("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,ce)=>m("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:s(()=>F(q.key),"onClick"),onContextMenu:s(Y=>{q.stored&&(Y.preventDefault(),P(q,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(q.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();P(q,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Rx,{game:q.game}),
m("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),cf(q.state),ce<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ce+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[m("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(q=>y(q.target.value),"onChange"),onKeyDown:s(q=>{q.key==="Enter"&&K[0]&&(q.preventDefault(),F(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(q=>m("button",{className:"cs-b-game",onClick:s(()=>F(q.id),"onClick"),role:"menuitem",type:"button",children:[a(Rx,{game:q}),m("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:JE(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),D?a("p",{className:"cs-b-sw-foot",children:D},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:v,children:[m("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?M():f(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(G,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>f(!0),"onClick"),title:k.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${w} needs you`}):S?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${S} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?m("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?H:W,T]}):null]})}s(Mx,"BuildSwitcher");var df=126,Px=560;function ZE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(ZE,"shelfOrder");function XE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(XE,"labelNote");function eC(e,t,n){let r=Math.max(1,Math.floor((e+26)/df));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(eC,"shelfFit");function Tx({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,c]=R({width:5*df,height:Px});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let f=s(()=>c({width:Math.min(p.clientWidth-48,8*df),height:p.clientHeight}),
"measure");return f(),Bt(f,p)},[]);let l=ZE(e);if(!l.length||i.height<Px)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=l.slice(0,eC(i.width,l.length,t.length>0)),u=l.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>m("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Vo,{game:p.game,label:`${p.title}, ${p.sub}`,note:XE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),m("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),m("small",{
children:[cf(p.state),p.sub]})]})]},p.key)),u?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(l.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Tx,"CartShelf");var uf=Tt(new Set),En=s(e=>Ze(uf).has(e),"useFlag");function pf({game:e}){let t=fn(e,!0),n=jo();return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?`url("${n.cart}")`:void 0},children:n?a(jt,{disabled:!0,image:t,title:e.displayTitle||e.title}):a(
G,{name:"game",size:36})})}s(pf,"ShareCartridge");function tC({github:e}){return m("div",{className:"cs-share-target",children:[m("svg",{viewBox:"0 0 50 36",shapeRendering:"crispEdges",children:[a("pa\
th",{fill:"var(--share-fill)",stroke:"currentColor",strokeWidth:"1.5",d:e?"M6 32V30H3V27H1V17H3V14H6V12H11V8H14V5H17V3H21V1H30V3H34V5H37V8H39V13H44V15H47V18H49V27H47V30H44V32Z":"M2 32V4H20V6H23V9H48V3\
2Z"}),a("path",{fill:"currentColor",opacity:".35",d:"M7 26H43V29H7Z"})]}),a(G,{name:e?"github":"desktop-download",size:36})]})}s(tC,"Destination");function nC({step:e}){return m("div",{className:"cs-s\
hare-route",children:[e==="creating"&&a("svg",{className:"cs-share-gear",viewBox:"0 0 16 16",fill:"currentColor",children:a("path",{fillRule:"evenodd",d:"M6 0H10V2H12V1H14V3H15V5H14V6H16V10H14V11H15V1\
3H14V15H12V14H10V16H6V14H4V15H2V13H1V11H2V10H0V6H2V5H1V3H2V1H4V2H6ZM6 5V6H5V10H6V11H10V5Z"})}),["publishing","saving"].includes(e)&&["accent","yellow","green"].map(t=>m("svg",{className:"cs-share-file",
viewBox:"0 0 14 16",shapeRendering:"crispEdges",children:[a("path",{d:"M1 1H9L13 5V15H1Z",fill:`var(--ui-${t})`}),a("path",{d:"M8 1V6H13V5H9V1ZM3 8H11V9H3ZM3 11H9V12H3Z",fill:"var(--ui-bg-editor)"})]},
t))]})}s(nC,"Route");var rC={checking:["Check files","Checking files…","Files checked"],creating:["Create repository","Creating repository…","Repository created"],publishing:["Publish game","Publi\
shing…","Published"],saving:["Save files","Saving…","Exported"],submitting:["Submit listing","Submitting…"]};function oC({github:e,progress:t,step:n}){let r=["checking"];(n==="creating"||t?.create)&&
r.push("creating"),r.push(e?"publishing":"saving"),(n==="submitting"||t?.submit&&n!=="done")&&r.push("submitting");let o=n==="done"?r.length:Math.max(0,r.indexOf(n));return a("ol",{className:"cs-share\
-stages","aria-live":"polite","aria-atomic":"true",children:r.map((i,c)=>{let l=c<o?"complete":c===o?"current":"next",[d,u,p]=rC[i],f=n==="starting"?"Starting…":n===i?u:"Connecting…";return m("li",
{"data-phase":l,"aria-current":c===o?"step":void 0,children:[a("span",{"aria-hidden":"true",children:c<o?a(G,{name:"check",size:16}):c>o?c+1:null}),c<o?p:c===o?f:d]},i)})})}s(oC,"Stages");function _x({
game:e,github:t,job:n,progress:r,error:o,cancel:i,children:c}){let l=n?.result?"done":n?.step,d=n?.result?.format||r?.format,u=t?"GitHub":d==="zip"?"ZIP":d==="folder"?"Folder":"Export";return m("div",
{className:"cs-share-transfer","data-step":l,children:[m("div",{className:"cs-share-scene",children:[m("div",{className:"cs-share-flight","aria-hidden":"true",children:[a(pf,{game:e}),a(nC,{step:l}),a(
tC,{github:t})]}),m("h3",{children:[e.displayTitle||e.title," ",a("span",{children:"→"})," ",u]})]}),a(oC,{github:t,progress:r,step:l}),l!=="done"&&o&&a("div",{role:"alert",children:o}),["starting",
"checking"].includes(l)&&a("div",{className:"cs-share-actions",children:a(j,{variant:"outline",onClick:()=>{i()},children:"Cancel"})}),c]})}s(_x,"ShareTransfer");var _c=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Ix(e,t,n){try{let r=await we(Io,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:et(r,"reach Discover")}}}s(Ix,"discover");function sC(e,t,n,r){let[o,i]=R(null),[c,l]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let f=p?.commit===n&&p.screenshots?.length;i(f?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,c,r]);function d(){
i(null),l(u=>u+1)}return s(d,"retry"),de(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(sC,"useGallery");function Dx(e,t,n,r,o,i){let c=En("discover_hosting"),[l,d]=R(!1),u=t?.github?.login,
p=t?.published?.commit,f=o&&l&&!!u,h=t?.card||e.card,g=f&&t.hasGallery,{gallery:x,loading:y,retry:b}=sC(e.id,u,g?p:null,n.verify),C=x?.listing||(n.commit&&n.commit!==p?null:n.listing),[v,A]=R(!1),[k,w]=R(
{}),[S,N]=R(null),E=e.rom?.sha256,K=S?.build===E?S?.answer:null,[M,F]=R(0),P=I(null);de(()=>{u&&(P.current?.account!==u||P.current.commit!==p)&&(w({}),A(!1),P.current={account:u,commit:p})},[u,p]),de(
()=>{o||(l&&r(),d(!1),w({}),N(null),A(!1))},[o]),_(()=>{if(!f)return;let q=!0;return Ix("discoverCheck",e.id).then(ce=>{q&&N({build:E,answer:ce})}),()=>{q=!1}},[f,M,e.id,E]);function B(q){r(),w(ce=>({
...ce,...q}))}s(B,"edit"),de(()=>{o&&!c&&(k.mirror||i?.mirror)&&B({mirror:!1})},[o,c,k.mirror,i?.mirror]);function T(q){d(q),N(null),B({rights:!1,mirror:!1})}s(T,"toggle");function U(){r(),N(null),F(q=>q+
1)}s(U,"recheck");let O=[...new Set([...x?.screenshots||[],...K?.screenshots||[]])],D=p?x?.screenshots||[]:O.slice(0,1),W={title:k.title??(C?.title||h?.title||e.displayTitle||e.title||K?.title||""),description:k.
description??(C?.description||h?.description||K?.description||h?.tagline||""),genre:k.genre??(C?.genre||h?.genres?.find(q=>_c.includes(q))||"Other"),screenshots:k.screenshots??D,rights:k.rights||!1,...c&&
k.mirror===!0?{mirror:!0}:{}},H=!y&&!v&&K?.ok&&!K.checks.some(q=>q.status==="failed")&&W.title.trim()&&W.title.length<=64&&W.description.trim()&&W.description.length<=500&&_c.includes(W.genre)&&W.screenshots.
length&&W.screenshots.length<=3&&W.rights;return{enabled:f,hosting:c,toggle:T,reading:v,setReading:A,edit:B,captured:O,local:K,recheck:U,listing:W,ready:H,loading:y,galleryError:!k.screenshots&&x?.error,
retry:b}}s(Dx,"useListing");function Ic(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),c=!!r,l=I(0),d=I(null),u=I(null);de(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,c]);let p=Ge(async(x,y)=>{let b=u.current,C=++b.started,v=b.renamed,A=await Ix(x,e,y);return b!==u.current||(A.code==="REPO_RENAMED"&&C>b.
verified&&(b.renamed=C,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(b.verified=Math.max(b.verified,C)),C<b.renamed||!A.ok&&b.renamed!==v)?null:A},[e]);function f(){
if(d.current)return d.current;let x=h("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.current=x,x}s(f,"checkStatus");async function h(x,y,b=!1){let C=++l.current;b||i(A=>x===
"discoverSubmit"?{busy:x,listing:y.commit===n?A.listing:null}:{...A,busy:x,error:null,backoff:0});let v=await p(x,{account:t,...y});if(C===l.current){if(!v||v.code==="REPO_RENAMED"){b||i(A=>({...A,busy:null}));
return}if(b&&(v.error||v.status===o.status&&v.number===o.number)){i(A=>({...v.error?A:{...v,listing:v.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>v.error?{...A,busy:null,error:v.
error,failed:x}:{...v,listing:v.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return _(()=>(c||(i({}),t&&n&&g()),()=>{l.current+=1,d.current=null}),[e,t,n,c]),{...o,refresh:g,
checkStatus:f,verify:p,submit:s(x=>h("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(Ic,"useSubmission");var iC={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function ff({checked:e,onChange:t}){return m("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(ff,"Rights");function Dc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:c}){let[l,d]=R(null),[u,p]=R(!1),{status:f,error:h,busy:g,number:x,feedback:y,url:b,listing:C,failed:v}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(f),k=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(f),w=k&&l===x;Fl(A&&!g&&!w&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=v===
"discoverSubmit",E=!r&&f==="changesRequested",K=!r&&(C||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(f),M=f==="unavailable"?"Retry checks":f==="none"?"Submit":"Resubmit",F={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function P(B){p(!1),d(B)}return s(P,"choose"),!o&&!h&&!g&&(!f||f==="none"&&!C)?null:m("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[m("div",{className:"cs-share-bar",children:[m("strong",{role:"status",children:["Discover · ",F[g]||iC[f]||(N?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?m(qt,{ctx:e,href:b,children:["#",x]}):null,m("button",{type:"button",disabled:!!g,onClick:()=>{P(null),t.refresh()},children:[
a(G,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&w?m("div",{className:"cs-share-bar",children:[m("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>P(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{P(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&l==="submit"?m(We,{children:[m("strong",{children:[C?.title&&C.title+" · ","v",n]}),a(ff,{checked:u,onChange:p}),m("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>P(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{P(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(E||N||K||k)?m("div",{className:"c\
s-share-bar",children:[E?a("button",{type:"button",onClick:c,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?m("button",{type:"button",onClick:()=>P(
"submit"),children:[M," v",n]}):null,k?a("button",{type:"button",onClick:()=>P(x),children:"Withdraw"}):null]}):null]})}s(Dc,"DiscoverStatus");function aC({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Ic(t,n.account,n.commit,n.submission);return En("discover")?a(Dc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(aC,"SubmissionResult");function Ox({ctx:e,result:t,close:n,game:r,onEdit:o,transfer:i}){let c=t.settled||t;return m("div",{className:"cs-share-result",children:[!i&&a("h3",{children:c.result===
"dropped"?"Upload interrupted":c.url?"Published":"Exported"}),m("code",{children:[c.path||c.repo," · v",c.version]}),t.submission?a(aC,{ctx:e,game:r,result:t,record:c,onEdit:o}):null,m("div",{className:"\
cs-share-actions",children:[c.url?a(qt,{ctx:e,href:c.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{mn(e,c.path,"Export path copied.")},children:"Show in folder"}),c.url?a(j,{variant:"\
outline",onClick:()=>{e.os.writeClipboard(c.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(Ox,"ShareResult");var hf="gameJobs",Ba=ye(null),Gc=new Set,bo=ye({}),Oc=new Map,mf=0,ls=ye(0),lC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},vo=s(e=>lC[e?.kind]??"Working…","jobLabel"),ot=s(e=>e?.state==="running","running");function Gx(e){for(let[n,r]of Object.entries(e.storage.get(hf,{})??{})){let o=bo.get()[n];if(o&&!ot(o))continue;
let i=Lx(r?.method,r?.params??{});i&&Hu(i,n)&&Fx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Lc(e,n.
payload)}),t("plugin.hermretro.updates",()=>ls.set(ls.get()+1)))}s(Gx,"watchJobs");function Lc(e,t){let n=bo.get()[t.id];n&&!ot(n)||(bo.set({...bo.get(),[t.id]:t}),!ot(t)&&n?.state!==t.state&&(ls.set(
ls.get()+1),bf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),cC(t),dC(e,t)))}s(Lc,"record");function cC(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";ar("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&ar("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(cC,"removed");function dC(e,t){xo(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&L.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&L.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&yo(e,t.id))}s(dC,"settle");function xo(e){return Ba.get()===null&&Ba.set(e.storage.get(hf,{})??{}),Ba.get()}s(xo,"started");function gf(e,t){e.storage.set(hf,t),Ba.set(
t)}s(gf,"keep");function yo(e,t){let{[t]:n,...r}=xo(e);bf(t,!1),gf(e,r)}s(yo,"forget");function Cn(e){return xo(e),se(Ba)}s(Cn,"useStarted");function Lx(e,t){if(e===Gi)return t.updateId;if(e===Ns)return t.
id;if(e===Ft)return t.holder}s(Lx,"swapTarget");function Fx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(mf||r||Gc.has(n))){r=!0;try{let i=await we(cu,{ids:[n]});if(!Oc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let c=i.jobs.find(l=>l.id===n);c?Lc(e,c):zx(e,n)}catch{}finally{r=!1}}},2e3);Oc.set(n,{id:t,stop:o})}s(Fx,"followSwap");function bf(e,t){let n=Oc.get(e);n&&(Oc.delete(e),n.stop(),sa(n.id,
e,t))}s(bf,"endSwap");function zx(e,t){bf(t,!0),yo(e,t)}s(zx,"lostSwap");async function Jt(e,t,n,r){let o=ir(),i=Lx(t,n);if(i){let l=ue(),d=await $u(i,o);if(d)return{error:d};if(l!==ue())return sa(i,o,
!1),{error:"The connection changed. Try again."};Fx(e,i,o)}gf(e,{...xo(e),[o]:{method:t,params:n,...r&&{progress:r}}}),Gc.add(o);let c;try{c=await we(t,{...n,requestId:o})}catch(l){return l instanceof
Wn||Ke(l).notLoaded?(yo(e,o),{error:et(l,"install games")}):{requestId:o}}finally{uC(e,o)}return c?.ok===!0&&c.job?(Lc(e,c.job),{job:c.job}):(yo(e,o),{error:c?.error||"The change could not start."})}s(
Jt,"startJob");function uC(e,t){Gc.delete(t);let n=xo(e)[t];n&&gf(e,{...xo(e),[t]:{...n,sentAt:Date.now()}})}s(uC,"sent");function pC(e,t,n){return!Gc.has(t)&&(xo(e)[t]?.sentAt??0)<n}s(pC,"couldSee");
function Br(e,t,n){let r=je(),o=se(bo),i=se(ls),c=Cn(e),d=Object.keys(c??{}).some(p=>!o[p])||Object.values(o).some(ot)||(n??[]).some(p=>ot(p.job));_(()=>(mf++,()=>{mf--}),[]);let u=ke({queryKey:[$,"ga\
meJobs",t],queryFn:s(async()=>{let p=Date.now();return{...await we(cu,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.
data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.jobs.map(x=>x.id)),f=u.data.askedAt??0,h=s(x=>!p.has(x)&&pC(e,x,f),"gone");for(let x of u.data.jobs)Lc(e,x);for(let x of Object.keys(
xo(e)))h(x)&&zx(e,x);let g=Object.values(bo.get()).filter(x=>ot(x)&&h(x.id));g.length&&(bo.set(Object.fromEntries(Object.entries(bo.get()).filter(([x])=>!g.some(y=>y.id===x)))),ls.set(ls.get()+1))},[u.
data]),_(()=>{i&&(r.invalidateQueries({queryKey:[$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Br,"useJobs");function wo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.
values(e).find(r=>r.game===t.id&&ot(r))??n}s(wo,"jobFor");var Fc=s(e=>"data:image/png;base64,"+e,"png");async function fC(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let c=0;c<t.length;c+=8192)
r+=String.fromCharCode(...t.subarray(c,c+8192));let o=btoa(r),i=document.createElement("img");return i.src=Fc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(fC,"readScr\
eenshot");function mC({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:c,reading:l}=e,d=[...new Set([...o,...i])];async function u(f){let h=[...f.target.files];if(f.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(fC));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");c({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(f){r(""),c({screenshots:i.includes(f)?i.filter(
h=>h!==f):[...i,f]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):m("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?m("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:l,onClick:e.retry,children:"Retry screenshots"})]}):null,m("div",{className:"cs-share-bar",children:[
m("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),m("button",{type:"button",disabled:l||i.length===3,onClick:()=>t.
current.click(),children:[a(G,{name:"add",size:13}),l?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((f,h)=>{let g=i.indexOf(f)+1;return m("button",{type:"button",disabled:l||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(f),children:[a("img",{alt:"",src:Fc(f)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(mC,"Screenshots");function hC({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(c=>c.status==="failed").length,o=n.filter(c=>c.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return m("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):m("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:c,status:l,message:d},u)=>m("div",{"data-status":l,children:[a(G,{name:l==="passed"?"che\
ck":l==="warning"?"warning":"error",size:14}),m("span",{children:[a("strong",{children:c}),d?" · "+d:""]})]},u))]}),m("button",{type:"button",onClick:t,children:[a(G,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(hC,"Checks");function Ux({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:c}=e,l=I(null);return _(()=>{t&&(l.current?.scrollIntoView?.({block:"start"}),l.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),m("section",{className:"cs-share-listing",ref:l,children:[m("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?m("div",{className:"cs-share-form",children:[m("div",{className:"cs-share-fields",children:[m("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),m("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:_c.map(d=>a("option",{children:d},d))})]})]}),m("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(mC,{editor:e}),a(hC,{local:i,recheck:c}),a(ff,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&m("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(Ux,"DiscoverListing");function jx({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),m("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[m("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Fc(n)}),m("div",{children:[a("h3",{children:e.
title}),m("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,c)=>a("img",{alt:"Screenshot "+(c+1),src:Fc(i)},c))})]})}s(jx,"DiscoverPreview");function Ma({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?m(We,{children:[a("cod\
e",{children:o}),a(dl,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):m(We,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),m(qt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):m(We,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(qt,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Ma,"GithubSetup");function zc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),c=I(null);if(!t||t.install||t.imported)return null;function l(u){c.current=u.currentTarget,i(!0)}s(l,"show");let d=m(We,{children:[a(G,{name:"\
link-external",size:r?14:13}),"Share"]});return m(We,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:l,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:l,
children:d}),o&&a(xt,{open:o,onOpenChange:i,children:a(xC,{opener:c,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(zc,"ShareButton");function qx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(qx,"size");function xf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,c])=>m("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[c?a(G,{name:c,size:14}):null,i]},o))})}s(xf,"Choices");function Mr({name:e,children:t}){return m("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Mr,"Row");function gC({game:e,report:t,github:n}){let r=t?.manifest,o=e.displayTitle||e.title,i=[t?.version&&"v"+t.version,r&&r.length+(r.length===1?" file":" files"),r&&
qx(r.reduce((c,l)=>c+l.size,0))];return m("div",{className:"cs-share-game",children:[a(pf,{game:e}),m("div",{className:"cs-share-title",children:[a("h3",{children:o}),a("code",{children:i.filter(Boolean).
join(" · ")})]}),n?m("strong",{children:[a(G,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(G,{name:"shield",size:14}),"No GitHub access"]})]})}s(gC,"G\
ameSummary");function yf(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}s(yf,"setupProblem");function bC({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),c=r==="files"&&t?new Set(
t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function l(d){o(u=>u===d?null:d)}return s(l,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[m("div",{className:"cs-\
share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>l("files"),children:[a(G,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?m("button",{type:"\
button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>l("warnings"),children:[a(G,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?
e?.map(d=>a(Mr,{name:d.path,children:m("code",{children:[c?.has(d.path)?"Changed · ":"",qx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},
u)):null]})}s(bC,"ReviewDetails");function xC({ctx:e,game:t,close:n,opener:r}){let o=Br(e,"share",[t]),i=Cn(e),[c,l]=R(()=>Object.keys(i||{}).find(X=>i[X].params.id===t.id&&[Io,jn].includes(i[X].method))),
d=o[c],[u,p]=R(()=>i?.[c]?.progress),[f,h]=R(()=>i?.[c]?.params.kind||(i?.[c]?.method===jn?"publish":"export")),g=f==="publish",[x,y]=R(()=>["ready","unchecked"].includes(t.state)),[b,C]=R(()=>({mode:t.
source===!1?"game":"source",format:x?"zip":"folder"})),[v,A]=R(null),[k,w]=R(!1),[S,N]=R(null),[E,K]=R(!1),[M,F]=R(""),[P,B]=R(null),T=P!==null,[U,O]=R(0),[D,W]=R(null),H=I(0),q=s(()=>O(X=>X+1),"refre\
sh"),ce=!!(c&&(!d||ot(d))),Y=i?.[c]?.method===jn||["installCli","installGit"].includes(d?.kind),V=d?.result&&!Y?d.result:v?.settled?v:null,ne=g&&v?.github?.signedIn?v.github.login:null,ee=En("discover"),
te=Ic(t.id,ee&&!V?ne:null,v?.published?.commit),me=Dx(t,v,te,J,ee,D),le=ne&&me.enabled?me.listing:null;_(()=>{d?.state==="failed"?(W(null),F(d.error?.error||"Try again."),l(null),w(!1),A(X=>D&&X?{...X,
review:null}:null)):Y&&d?.state==="succeeded"?(l(null),q()):c&&!d&&!i?.[c]&&(W(null),l(null),w(!1),A(null),F("Connection lost. Check the destination before retrying."))},[c,d,i,Y]);async function z(X){
let ve=++H.current;B("review"),F("");try{if(g&&!X){let fe=await we(jn,{action:"status"});if(ve!==H.current)return;if(!fe?.ok)throw new Error(fe?.error||"Could not check GitHub setup.");if(N(fe),!fe.git||
!fe.gh){A(null);return}}let Ye=X&&le?{...le,title:le.title.trim(),description:le.description.trim()}:null,nt=await we(Io,{...b,id:t.id,kind:f,action:"review",...Ye?{account:ne,discover:Ye}:{}},Ye?12e4:
void 0);if(ve!==H.current)return;if(!nt||nt.error){F(nt?.error||"Could not review the game."),A(fe=>fe&&{...fe,review:null});return}let Ot=nt.warnings?.some(fe=>fe.code==="ROM_OMITTED"),zn=nt.blocking?.
some(fe=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(fe.code));if(nt.rom?y(!0):(Ot||zn)&&y(!1),!g&&!U&&!X&&b.mode==="source"){let fe=nt.blocking?.some(Xe=>Xe.code==="NO_SOURCE");if(fe||b.
format==="zip"&&Ot){C(fe?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),q();return}}g&&nt.blocking?.some(yf)?K(!0):g&&nt.github?.signedIn&&K(!1),A(nt),W(X&&nt.review?Ye:null),w(!!(X&&nt.review&&
(!me.enabled||Ye)))}catch(Ye){ve===H.current&&F(et(Ye,"review the game"))}finally{ve===H.current&&B(null)}}s(z,"review"),_(()=>(c||z(!1),()=>{H.current+=1}),[f,U]);function J(){H.current+=1,W(null),B(
X=>X==="review"?null:X),F(""),w(!1),A(X=>X&&{...X,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}s(J,"invalidate");function oe(X,ve){X==="account"?(me.toggle(!1),A(null)):J(),C(Ye=>({...Ye,
[X]:ve,...X==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(X)&&q()}s(oe,"change");function Re(){K(!1),A(X=>X&&{...X,blocking:X.blocking?.filter(ve=>!yf(ve))}),
q()}s(Re,"signedIn");function Be(X){X!==f&&(me.enabled&&me.toggle(!1),W(null),A(null),N(null),K(!1),w(!1),h(X))}s(Be,"tab");async function He(X){if(D&&!ee)return;B(X),F("");let ve=X!=="confirm",Ye=ve?
null:g?{create:v.repo?.state==="missing",submit:!!D}:{format:v.format};p(Ye);let nt=await Jt(e,ve?jn:Io,ve?{action:X,id:t.id}:{action:X,id:t.id,kind:f,review:v.review,...D?{submit:!0}:{}},Ye);B(null),
nt.error?(W(null),F(nt.error),w(!1),A(Ot=>D&&Ot?{...Ot,review:null}:null)):l(nt.job?.id||nt.requestId)}s(He,"begin");function ge(){me.toggle(!0),l(null),A(null),C({account:V.account,mode:V.mode||b.mode,
format:b.format,destination:b.destination,name:b.name}),q()}s(ge,"editPublished");async function pe(){try{let X=await we(Io,{action:"cancel",id:t.id,requestId:c});X?.ok||F(X?.error)}catch(X){F(et(X,"c\
ancel sharing"))}}s(pe,"cancel");async function re(){let X=await e.os.pickOpenPath({directories:!0,title:"Export destination"});X&&oe("destination",X)}s(re,"browse");function ae(X,ve,Ye,nt){let Ot=(k&&
ve!=="bump"?Ye:b[ve])??Ye??"",zn=ve==="changes"&&st;return a(Mr,{name:zn?X+" *":X,children:ve==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"aria-label":X,
value:Ot,onChange:fe=>oe(ve,fe.target.value)}),m("button",{type:"button",onClick:()=>{re()},children:[a(G,{name:"folder",size:14}),"Browse"]})]}):k?a("strong",{children:Ot}):nt?a("select",{"aria-label":X,
value:Ot,onChange:fe=>oe(ve,fe.target.value),children:nt.map(fe=>a("option",{value:fe,children:fe},fe))}):a("input",{"aria-label":X,value:Ot,required:zn,maxLength:ve==="changes"?300:void 0,onChange:fe=>oe(
ve,fe.target.value)})})}s(ae,"field");let xe=v?.manifest,Ue=x?"Game + Source":"Source only",Qe=[...new Set([v?.github?.login,...S?.accounts||[]].filter(Boolean))],Oe=v?.blocking||[],Ie=g&&S&&(!S.gh||!S.
git||E),ie=Ie?Oe.filter(X=>!yf(X)):Oe,Ne=v?.warnings?.find(X=>X.code==="PUBLIC_HISTORY"),Fe=(v?.warnings||[]).filter(X=>X.code!=="PUBLIC_HISTORY"),Me=v?.repo?.state==="missing"?"Create & publish":v?.published?
"Publish update":"Publish",$e=b.format==="zip"?"Export ZIP":"Export folder",ft=v?.review&&(!g||k)&&(!D||ee),be=g&&ne&&!k,st=!!be&&(!le||!!v.published),Ce=T||st&&!b.changes?.trim()||be&&le&&!me.ready||
g&&ee&&["discoverSubmit","discoverWithdraw"].includes(te.busy),Kt=ce||P==="confirm",Nt=!Y&&(Kt||V&&!V.settled),vt=V&&a(Ox,{transfer:Nt,onEdit:ge,ctx:e,result:V,close:n,game:t.id});function Je(X){r.current?.
isConnected&&(X.preventDefault(),r.current.focus({preventScroll:!0}))}return s(Je,"restoreFocus"),m(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-mo\
dal cs-share-overlay",onCloseAutoFocus:Je,children:[m(mt,{className:"cs-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!V&&!Kt?m(We,{children:[a(xf,{label:"Destinat\
ion",value:f,change:Be,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:g?"Publish your files to a public repository using GitHub CLI.":"Save your ga\
me as a folder or ZIP file without uploading it."})]}):null]}),Nt?a(_x,{game:t,github:g,job:d,progress:u,cancel:pe,error:M,children:vt}):V?vt:Kt?a("div",{className:"cs-share-result",role:"status",children:d?
d.step==="starting"?"Starting…":"Installing…":"Connecting…"}):m(We,{children:[m("div",{className:"cs-share-body",children:[a(gC,{game:t,report:v,github:g}),a(Mr,{name:"Contents",children:k?a("st\
rong",{children:b.mode==="source"?Ue:"Game only"}):a(xf,{label:"Contents",value:b.mode,change:X=>oe("mode",X),choices:[["source",Ue],["game","Game only"]]})}),xe?a(Mr,{name:"ROM",children:a("code",{children:v.
rom||"Not included"})}):null,g?Ie?m(We,{children:[S.git&&S.gh&&Qe.length?a(Mr,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:X=>oe("account",X.target.value),children:[a(
"option",{value:"",disabled:!0,children:"Choose account"}),Qe.map(X=>a("option",{value:X,children:X},X))]})}):null,a(Ma,{ctx:e,setup:S,install:He,refresh:Re})]}):v?.github?.signedIn?m(We,{children:[Qe.
length>1&&!k?ae("Account","account",v.github.login,Qe):m(Mr,{name:"Account",children:["@",v.github.login]}),v.published||k?a(Mr,{name:"Repository",children:a("code",{children:v.repo.name})}):ae("Repos\
itory","repo",v.repo.name),ae("License","license",v.licence,v.licenses),ae("Copyright","copyright",v.copyright),v.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changel\
og","changes",v.changes||b.changes),ee&&!k&&v.published?a(Dc,{ctx:e,submission:te,version:v.published.version,commit:v.published.commit,editing:me.enabled,onEdit:()=>me.toggle(!0)},ne):null,ee&&(k?D&&
a(jx,{listing:D,report:v}):a(Ux,{editor:me})),v.published?m("details",{children:[a("summary",{children:"Publish history"}),[v.published,...v.published.history||[]].map(X=>a(Mr,{name:"v"+X.version,children:m(
"code",{children:[X.commit.slice(0,8)," · ",X.source?"Source":"Game only"]})},X.commit))]}):null]}):null:m(We,{children:[a(Mr,{name:"Format",children:a(xf,{label:"Format",value:b.format,change:X=>oe(
"format",X),choices:[["folder","Folder"],["zip","ZIP"]]})}),ae("Destination","destination",v?.destination),ae("Name","name",v?.name)]}),M?a("div",{role:"alert",children:M}):null,ie.map((X,ve)=>a("div",
{role:"alert",children:X.message},ve)),Ne?a("div",{className:"cs-share-warn",children:Ne.message}):null,v?.removed?.length?m("details",{open:!0,children:[m("summary",{children:["Removed from this vers\
ion (",v.removed.length,")"]}),v.removed.map(X=>a("div",{children:X},X))]}):null,xe||Fe.length?a(bC,{files:xe,changed:g&&v.changed,warnings:Fe}):null]},f+k),m("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:k?()=>w(!1):n,children:k?"Back":"Cancel"}),Ie?a("button",{type:"button",disabled:T,onClick:q,children:"Check again"}):m("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!Ce,onClick:()=>ft?void He("confirm"):void z(!0),children:[a(G,{name:g?"cloud-upload":"desktop-download",size:15}),T?"Checking…":ft?D?"Publish & submit":g?Me:$e:le?"Preview listing":
g?"Review upload":"Review export"]})]})]})]})}s(xC,"SharePanel");var Wx=`.cs-share-inner:has(.cs-share-transfer){--share-glow: color-mix(in srgb, var(--ui-accent) 70%, var(--ui-text-primary));--share-complete: color-mix(in srgb, var(--ui-green) 70%, var(--ui-text-p\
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
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${qe};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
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
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${qe};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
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
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${qe};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${Q};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${qe};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Q};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${Q};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${qe};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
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
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${qe};letter-spacing:.015em;padding:0 19px;\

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
font:700 20px/1 ${qe};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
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
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Ta=new Map,yC=yn();function Pa(e){clearTimeout(Ta.get(e)?.timer),Ta.delete(e)}s(Pa,"forget");function Qx(e){let t=yC(e,()=>Ta.forEach((r,o)=>Pa(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Ta)
dn(o.owner,null,o.revision)?ue().key===o.owner.key&&(Pa(r),er("cancel",{session:r},o)):Pa(r)},"resume");t.add(vn.listen(n)),t.add(ct.listen(n))}s(Qx,"watchDeviceCleanup");async function er(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await we(Ks,o,r);if(!dn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!tt(n))return{ok:!1};if(n.route)return await L.requestProfile(n.route,Ks,o,r);
if(e==="cancel"&&ue().key!==n.owner.key){let{session:i}=t;return Pa(i),Ta.set(i,{target:n,timer:setTimeout(()=>Pa(i),12e4)}),{ok:!1}}return await L.request(Ks,o,r)}catch(o){return{ok:!1,error:et(o,"in\
stall on your Chromatic")}}}s(er,"askDevice");var vf=ye(0),wf=ye(0),_a=new Map,vC=["scanning","dispatching","flashing"],wC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},kC=s(
()=>vf.set(vf.get()+1),"followFlashes"),Jx=s(()=>wf.set(wf.get()+1),"forgetDeviceStatus");function Zx(e){e?.requestId&&_a.set(e.requestId,Gn(e)?"following":"told"),kC()}s(Zx,"followFlash");var Gn=s(e=>!!e&&
e.phase!=="settled","writing");function Uc(e){return Gn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":wC[e?.outcome]??null}s(Uc,"flashLabel");function Xx(e){e.outcome===
"succeeded"?L.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&L.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Xx,"tell");function AC(e){for(let t of e){let n=_a.get(t.requestId);Gn(t)?n!=="told"&&_a.set(t.requestId,"following"):n==="following"&&(_a.set(t.requestId,"told"),Xx(t))}}s(AC,
"observe");function kf(e){let t=je(),n=se(vf),r=se(wf),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ke({queryKey:[$,"deviceInstall",r],queryFn:s(()=>er("status"),"queryFn"),enabled:n>
0||o.some(Gn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Gn)||vC.includes(p?.session?.state)||o.some(Gn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
c=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],l=Object.fromEntries([...o,...c].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{AC(c),c.some(u=>u.phase==="\
settled"&&_a.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:l,check:s(async u=>{let p=await er("check",{game:u.id});p.ok!==!0?L.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?L.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Xx(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(kf,"useDeviceOps");function ey(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(ey,"Art");function ty({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(j,{onClick:s(()=>{mn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(ty,"GamesFolder");var Pr=ye(null);function ny(){let e=se(Pr),t=se(vn),n=se(ct);return _(()=>{e&&e===Pr.get()&&!tt(e.target)&&Da()},[e,t,n]),e&&tt(e.target)?e:null}s(ny,"useFlash");var SC={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function qc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?SC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(qc,"installBlocked");var jc=s(e=>Pr.get()===e&&tt(e.target),"current");function ui(e,t){let n={...e,...t};return Pr.set(n),
n}s(ui,"show");async function Ia(e,t,n){if(!tt(n))return;let r=ui({surface:t,game:e,target:n},{step:"finding"}),o=await er("devices",{game:e.id},n,12e4);if(!jc(r)){o.session&&er("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?ui(r,{step:"none",diagnostics:o.diagnostics??[]}):(Pr.set(null),L.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let c=ui(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await Af(c,i[0].choice)}s(Ia,"startFlash");
async function Af(e,t){if(!jc(e))return;let n=ui(e,{step:"reading"}),r=await er("confirm",{session:e.session,choice:t},e.target);if(jc(n)){if(r.ok!==!0){Da(),L.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}ui(n,{step:"confirm",facts:r})}}s(Af,"chooseDevice");async function ry(e){if(!jc(e))return;let t=ui(e,{step:"sending"}),n=await er("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Pr.get()===t&&Pr.set(null),tt(e.target)&&(Zx(n.record),n.ok!==!0&&L.notify({kind:"error",message:n.error||"Install failed."}))}s(ry,"confirmFlash");function Da(){let e=Pr.get();
!e||e.step==="sending"||(Pr.set(null),e.session&&er("cancel",{session:e.session},e.target))}s(Da,"closeFlash");var EC=36e5,Wc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Hc=s(e=>!e?.local&&Wc(e?.origin),"fromDiscover");function oy(e){let t=En("discover"),n=je();ke({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await we(Ch,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:EC,refetchOnWindowFocus:!1,retry:!1})}s(
oy,"useUpdateCheck");function sy(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(sy,"updateLabel");var ay="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",iy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function CC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Wt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>rn(e,t,Uu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>rn(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>rn(e,t,Ds(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Pe}\
 shows it beside the chat when it is built.`,run:s(()=>rn(e,t,Ds(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(CC,"prim\
aryAction");function KC(e,t,n,r,o){let i=t.install,c=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&c)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let l=i.
previous,d=l?.mode&&l.mode!==i.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,u=[l?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&c?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(KC,"changeRows");function NC({title:e,children:t}){let n=I(
null);return de(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),c=i?.querySelector(".cs-top"),l=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),f=p.top-
Math.max(0,u?.top??0,c?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",f>h),r.style.maxHeight=Math.max(0,Math.max(f,
h)-12)+"px"},"place");l();let d=typeof ResizeObserver=="function"?new ResizeObserver(l):null;return i&&d?.observe(i),c&&d?.observe(c),d?.observe(o),window.addEventListener("resize",l),window.addEventListener(
"scroll",l,!0),()=>{d?.disconnect(),window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(NC,"GameMenu");function RC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:c,hardwareOn:l,onInstall:d,onCheck:u,onDelete:p,onPlay:f,onMakeCover:h}){let[g,x]=R(!1),[y,b]=R(!1),C=I(null),v=I(
null),A=t.displayTitle||t.title,k=CC(e,t,f),w=!["failed","unbuilt","romChanged"].includes(t.state),S=t.card??null,N=n?.cover??t.cover,E=S?.complete&&(t.imageVersion?N:!0),K=!Wt(t),M=K&&t.section!=="do\
wnloaded",F=qc(t,{busy:r});_(()=>{if(!g)return;if(r){x(!1);return}let D=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),W=s(q=>{v.current&&!v.current.contains(
q.target)&&x(!1)},"onDown"),H=s(q=>{if(q.key==="Escape")x(!1),C.current?.focus();else if(q.key==="ArrowDown"||q.key==="ArrowUp"){let ce=D(),Y=ce.indexOf(document.activeElement);q.preventDefault(),ce[(Y+
(q.key==="ArrowDown"?1:ce.length-1))%ce.length]?.focus?.()}},"onKey");return D()[0]?.focus?.(),window.addEventListener("mousedown",W),window.addEventListener("keydown",H),()=>{window.removeEventListener(
"mousedown",W),window.removeEventListener("keydown",H)}},[g,r]);let P=s(async D=>{x(!1),b(!0);try{await D()}finally{b(!1)}},"run"),B=s((D,W,H,{disabled:q=!1,why:ce,danger:Y}={})=>m("button",{className:Y?
"danger":void 0,disabled:q,onClick:s(()=>{P(H)},"onClick"),role:"menuitem",title:ce,type:"button",children:[a(G,{name:D,size:13}),a("span",{children:W}),ce&&q?a("em",{children:ce}):null]},W),"item"),T=s(
()=>(C.current?.focus({preventScroll:!0}),mn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...KC(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>f(t.id)):null,w?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!F,why:F??void 0}):null,c?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,K&&
!M?B("comment-discussion","Open its chat",()=>rn(e,t)):null,K&&!E&&h?B("sparkle",N?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?B("folder-opened","Show in folder",T):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(no,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:B}},"more")].filter(Boolean),O=k.tone??"solid";return m("div",{className:"\
cs-split",children:[m("div",{className:"cs-gprimary",ref:v,onBlur:s(D=>{D.relatedTarget&&!D.currentTarget.contains(D.relatedTarget)&&x(!1)},"onBlur"),children:[a(Lt,{label:k.title,children:m("button",
{className:`main ${O}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{P(k.run)},"onClick"),type:"button",children:[!M||w?a(G,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:C,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${O}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(G,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
NC,{title:A,children:U})]}),M&&!k.opensProject&&m("button",{className:"secondary",disabled:r||y,onClick:s(()=>rn(e,t),"onClick"),type:"button",children:[a(G,{name:"edit",size:14}),"Edit"]}),a(zc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(RC,"GameActions");function BC({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(BC,"LayoutTag");function MC({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(MC,"DuplicateTag");var PC={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function TC({game:e,job:t,deviceOp:n,canUpdate:r}){if(ot(t))return m("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),vo(t)]});let o=Uc(n),i=s((c,l)=>m("span",{className:`cs-gst change ${c}`,children:[a("i",{}),l]}),"tag");return Gn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",sy(e.install.update)):o?i(PC[n.outcome]??"bad",o):null}s(TC,"ChangeTag");function ly({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:c,onCheck:l,onDelete:d,onPlay:u,onMakeCover:p}){let f=En("discover")||!Hc(t.install),[h,g,x]=gr(t),y=t.displayTitle||t.title,b=t.card??null,C=b?.tagline||b?.description,v=ot(n)||
Gn(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!v,[w,S]=iy[t.state]??(t.state==="unchecked"?[]:iy.unbuilt),N=S?zu(t,{kind:!1}):[],E=N[N.length-1];return m("article",{className:"cs-g\
card",children:[a(jt,{disabled:!k,image:g,imageRef:h,pending:x,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),m("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):C?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:C}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:N.join(" · "),children:[S?m("span",{className:`cs-gst ${w}`,children:[a("i",{}),S]}):
null,a("span",{children:E}),a(TC,{deviceOp:o,game:t,job:n,canUpdate:f}),a(BC,{layout:t.layout}),a(MC,{folders:t.duplicateId})]})]}),a(RC,{ctx:e,game:t,image:g,busy:v,canUpdate:f,changes:r,deviceOp:o,hardwareOn:i,
onCheck:l,onDelete:d,onInstall:c,onMakeCover:p,onPlay:u})]})}s(ly,"GameCard");var ko=ye(null),_C={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function dy(e){let t={
game:e,plan:null};ko.set(t);let n;try{n=await we(Oi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:et(r,"delete games")}}if(ko.get()===t){if(n?.ok!==!0){ko.set(null),L.notify({kind:"error",message:n?.
error||"The game could not be read."});return}ko.set({game:e,plan:n})}}s(dy,"askDelete");var cy=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function IC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:_C[e.code]??"Not now"}s(IC,"why");function uy({ctx:e}){let t=se(ko),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async c=>{ko.
set(null);let l=await Jt(e,Oi,{action:"delete",id:t.game.id,part:c,revision:n.revision});l.error&&L.notify({kind:"error",message:l.error})},"choose"),i=n?n.choices.map(c=>{let l=IC(c,n);return a(j,{disabled:!!l,
onClick:s(()=>{o(c.part)},"onClick"),size:"sm",title:l??void 0,variant:"destructive",children:l?m("span",{children:[cy(c.part,n.choices.length===1),a("em",{className:"cs-why",children:l})]}):cy(c.part,
n.choices.length===1)},c.part)}):[];return a(xt,{open:!!t,onOpenChange:s(c=>{c||ko.set(null)},"onOpenChange"),children:t?m(yt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(rt,{quiet:!0,children:"Reading the game…"}),a(Gt,{children:[...i,a(j,{onClick:s(()=>ko.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(uy,
"DeleteDialog");var py=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function DC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(DC,"lastFlashedLine");function $c({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s($c,"Fact");function Yc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Yc,"Notes");function OC(e){if(e.step==="finding")return a(rt,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Yc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{Af(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:py(t)},t.choice))}),a(Yc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a($c,{label:"Version",value:t.version??"—"}),a($c,{label:"Device",value:py(t.device)}),
a($c,{label:"ROM size",value:Ct(t.sizeBytes,{unit:"KB"})}),a($c,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:DC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Yc,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(rt,{children:"Re\
ading the game…"}),a(Yc,{diagnostics:e.diagnostics})]})}s(OC,"body");function GC(e){let t=a(j,{disabled:e.step==="sending",onClick:Da,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{Ia(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{ry(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(GC,"actions");function Sf({surface:e}){let t=ny(),n=!!(t&&t.surface===e);return a(xt,{open:n,
onOpenChange:s(r=>{r||Da()},"onOpenChange"),children:n?m(yt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),OC(t),a(Gt,{children:GC(
t)})]}):null})}s(Sf,"FlashDialog");var LC=64*1024*1024,Ef=192*1024;function fy(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(fy,"selected");function Cf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>FC(t);let n=fy(e.files);return()=>n}s(Cf,"gameDrop");async function FC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let l=await new Promise((d,u)=>r.file(d,u));if(t.push({file:l,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let c=r.createReader();for(;;){let l=await new Promise(
(d,u)=>c.readEntries(d,u));if(!l.length)return;for(let d of l)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(FC,"folderFiles");async function zC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(zC,"encode");async function my(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let c=o.reduce((h,{file:g})=>h+g.size,0);if(c>LC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let l=0,d=[],u=0,p=0;async function f(){if(!n())throw new Error("Cancelled");let h=await we(lr,{action:"chunk",requestId:t,sequence:l++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(c||1))),d=[],u=0}s(f,"flush");try{for(let{file:h,path:g}of o)for(let x=0;x<h.size||x===0;x+=Ef){if(!n())return null;let y=h.slice(x,x+Ef);(u+y.size>Ef||
d.length>=64)&&await f(),d.push({path:g,offset:x,data:await zC(y)}),u+=y.size}return d.length&&await f(),n()?await we(lr,{action:"files",directory:i,requestId:t,sequence:l},12e4):null}finally{(!n()||d.
length)&&we(lr,{action:"discard",requestId:t}).catch(()=>{})}}s(my,"transferFiles");function hy({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(fy(i.target.files)),i.
target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(Cf(i.dataTransfer)())},children:[!t&&a(G,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&m(We,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),m("div",{className:"dl-buttons",children:[m("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(G,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(G,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(hy,"Import");function UC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(UC,"blocker");var jC=60,gy=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function qC(e,t){return[...e].length>jC?"Too long":t.some(n=>gy(n)===gy(e))?"Taken":null}s(qC,"titleBlocker");var WC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Kf({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Kf,"List");function HC({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Kf,{items:[...e.deleted,...n?[WC(n,"chat")]:[]],title:"Deleted"}),a(Kf,{items:e.replaced,title:"Replaced"}),a(Kf,{items:e.added,title:"Added"})]})}
s(HC,"Changes");function by({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:c,rename:l}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,f]=R(()=>new Set);_(()=>f(new Set),[e]),_(()=>Cs("game\
s.removed",A=>{A?.left&&f(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),x=s(async()=>{let A={plan:null};i(A);let k;try{k=await we(Oi,{action:"plan",
id:c.id})}catch(w){k={ok:!1,error:et(w,"overwrite games")}}if(k?.ok!==!0){h(),L.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===A?{plan:k}:w)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${c.title}`})},"head"),a(Gt,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:l.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let A=u?UC(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${c.title}?`})},"head"),u?a(HC,{changes:d,plan:u},"changes"):a(rt,{quiet:!0,children:"Reading the game…"},"reading"),a(Gt,{children:[a(j,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:c.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),C=s(()=>{let A=o.title.trim(),k=qC(A,l.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),w=!!A&&!k,S=s(()=>{w&&g({choice:"rename",holder:c.id,title:A})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(ul,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),S())},"onKeyDown"),value:o.title},"\
title"),a(Gt,{children:[a(j,{disabled:!w,onClick:S,size:"sm",title:k??void 0,variant:"default",children:k?m("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?C():b(),"shown")()}):null})}s(by,"ConflictDialog");var Tr="game+source",xy=s(e=>e.version&&"v"+e.version,"version"),Rf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),yy=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Nf=s(e=>e.filter(Boolean).join(" · "),"join"),Vc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function vy({game:e,library:t}){let n=jo(),
r=fn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(jt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(vy,"Cart");function cs({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(cs,"Row");function wy({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[a(vy,{game:e,library:t}),m("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Nf([e.author,xy(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Nf([yy(e),Rf(e),e.licence])})]})]})}s(wy,"Hero");function $C({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return m(We,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(G,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Vc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>m("div",{className:"dl-fs",children:[a(G,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Vc(o.size)})]},o.path))}):
null]})}s($C,"Files");function ky({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:c,modes:l,rom:d,local:u}=e,p=l[t],f=[Tr,"game"].filter(y=>l[y]?.ok),h=[...e.warnings??[],...Object.values(
l).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&l[Tr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],x=c.url.startsWith("https://github.com/");return m(We,{children:[m("div",{className:"\
dl-origin",children:[a(G,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?c.ref:c.url.replace(/^https:\/\//,"")+(c.subdir?"/"+c.subdir:"")}),u?null:m("code",{children:[c.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(wy,{game:e}),f.length?a(cs,{name:"Contents",children:f.length===1?a("div",{className:"dl-label",children:f[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:f.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(cs,{name:"ROM",children:d?m("div",{className:"dl-label",children:[a(G,{name:"check",size:15}),d.path," · ",Vc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Tr&&e.project?a(cs,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(cs,{name:x?"GitHub account access":"Connection",children:m("div",{className:"\
dl-yes",children:[a(G,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Tr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a($C,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(ky,"PackageDetails");function Ay({answer:e,mode:t,
result:n}){let r=t===Tr;return m("div",{className:"dl-hero",children:[a(vy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Nf([xy(e),r?Rf(e):yy(e),Vc(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[a(G,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(Ay,"Ready");function Sy({game:e,approval:t}){return m(We,
{children:[a(wy,{game:{...e,...t},library:e}),a(cs,{name:"Imported from",children:a("code",{children:t.origin})}),a(cs,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(cs,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Rf(t)})}),m("div",{className:"dl-warn",children:[a(G,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Sy,"BuildDetails");function YC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(YC,"origin");var Ey=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Cy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Oa({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[a(G,{name:e,size:16}),t]})}s(Oa,"Primary");function Ky({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:c}){let[l,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=l==="local",[p,f]=R(()=>YC(t.game)),[h,g]=R(null),[x,y]=R(null),[b,C]=R(null),[v,A]=R(
"game"),[k,w]=R(!1),[S,N]=R(null),[E,K]=R(null),[M,F]=R(!1),[P,B]=R(!1),[T,U]=R(null),[O,D]=R(t.build?t.game:null),[W,H]=R(null),q=I(0),ce=Cn(e),Y=r[T],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,ne=Ey(b),ee=o.find(be=>be.id===(ne?.id??b?.conflict?.holder.id)),te=Object.values(r).find(be=>be.kind==="install"&&be.game===b?.id&&ot(be)),me=P||ot(Y)||!!(T&&!Y&&ce[T]),le=me||!!te||ee&&ot(wo(r,
ee)),z=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),J=ne&&ne.commit===b.commit&&(b.local||ne.ref===b.source.ref)&&ne.mode===v,oe=J&&(ne.repair??ee?.install?.repair),Re=J&&!oe,Be=u?"Impo\
rt":"Download",He=v==="game"?"game":b?.rom?"game + source":"source",ge=oe?"Restore ROM":Re?"Installed":ne?.mode===v?"Update":Be+" "+He,pe=V&&!O,re=V?.playable===!0,ae=O?"Allow build?":pe?(re?"Game":"S\
ource")+(u?" imported":" downloaded"):t.game?"Download game":"Add game";function xe(){q.current++,w(!1),N(null),C(null),g(null),y(null),K(null),U(null),c(null)}s(xe,"reset");async function Ue({selection:be,
access:st=null,build:Ce,chooseAccount:Kt=!1}={}){xe();let Nt=q.current,vt=s(()=>Nt===q.current,"active");w(!0),g(st);try{if(Kt){let ve=await we(lr,{action:"accounts"});if(!vt())return;ve?.accounts?.length?
y(ve.accounts):K({message:ve?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Je=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...st?{account:st}:{}},X=be?await my(
be,ir(),vt,N):await we(lr,Je,66e4);if(!vt())return;if(X?.ok)if(Ce)H(X.approval);else{let ve=Ey(X),nt=t.source&&ve&&ve.id===t.game.id&&!X.local?Tr:ve?.mode??Tr;A(X.modes[nt]?.ok?nt:X.modes.game?.ok?"ga\
me":Tr),C(X),c(X.id)}else{let ve=Je.previewLink&&Je.previewLink.length<=2048&&X?.code==="BAD_PARAMS";K({message:ve?"Reload HermRetro to preview this game.":Cy(X),code:X?.code})}}catch(Je){vt()&&K({message:be?
Je.message:et(Je,"read game links")})}finally{vt()&&w(!1)}}s(Ue,"preview"),_(()=>(t.build?Ue({build:t.game}):t.drop?Ue({selection:t.drop()}):p&&Ue(),()=>{q.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!V||O))&&n()},[Y?.state]);async function Qe(be){if(me)return;if(!O&&b.conflict&&!be){F(!0);return}F(!1),B(!0),K(null);let st=O?{action:"build",id:O.id,approval:W}:{reviewedSource:b.
source,commit:b.commit,mode:v,title:b.title,identity:b.id,...ne?{holder:ne.id,reviewedMode:!0}:{},...be?{conflict:be}:{}},Ce=await Jt(e,Ft,st);B(!1),Ce.error?K({message:Ce.error}):U(Ce.job?.id??Ce.requestId)}
s(Qe,"start");async function Oe(){if(!me||O)return n();if(ot(Y))try{let be=await we(Ft,{action:"cancel",requestId:Y.id,game:Y.game});be?.ok?n():K({message:Cy(be)})}catch(be){K({message:et(be,"cancel d\
ownload")})}}s(Oe,"cancel");function Ie(be){xe(),d(be)}s(Ie,"tab");function ie(be){xe(),f(be)}s(ie,"change");function Ne(){n(),re?i(V.id):rn(e,{id:V.id,source:!0})}s(Ne,"finish");function Fe(){let be=o.
find(st=>st.id===V.id)??{...b,id:V.id};D(be),Ue({build:be})}s(Fe,"build");let Me=E?.message||Y?.error?.error,$e=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),ft=k&&S!==null&&S<100?"Importing "+S+"%":"Reading…";
return a(xt,{open:!0,onOpenChange:be=>{be||n()},children:m(yt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:be=>{
t.opener?.isConnected&&(be.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:ae})}),m("div",{className:"cs-share-body",
children:[!pe&&!O&&m("div",{className:"dl-sources",children:[m("button",{disabled:me,"aria-pressed":u,onClick:()=>Ie("local"),children:[a(G,{name:"folder-opened",size:16}),"Import from computer"]}),m(
"button",{disabled:me,"aria-pressed":l==="github",onClick:()=>Ie("github"),children:[a(G,{name:"github",size:16}),"Download from GitHub"]})]}),O?W?a(Sy,{game:O,approval:W}):null:pe?a(Ay,{answer:b,mode:v,
result:V}):b?a(ky,{answer:b,mode:v,setMode:A,edit:xe,account:h,busy:me}):l!=="github"?k?null:a(hy,{compact:!l,select:be=>{d("local"),Ue({selection:be})}}):m("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[a(G,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:be=>ie(be.target.value),onKeyDown:be=>{be.key==="Enter"&&p.trim()&&!k&&Ue()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>ie(""),children:a(G,{name:"close",size:15})}):null]}),m("div",
{className:"dl-yes dl-access",children:[a(G,{name:"shield",size:15}),$e?"SSH":h?"@"+h:"No GitHub account access"]}),x?m("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:x.map(be=>m("button",{className:"dl-browse",onClick:()=>Ue({access:be}),children:["@",be]},be))})]}):null]}),k&&(u||O)?a("p",{role:"status",children:ft}):null,
te&&!me?a("p",{role:"status",children:vo(te)}):null,Me?a("p",{role:"alert",children:Me}):null]}),m("div",{className:"cs-share-actions",children:[a("button",{disabled:me&&!ot(Y),onClick:Oe,children:pe?
"Done":O?me?"Close":"Not now":"Cancel"}),me&&!O?a("button",{onClick:n,children:"Hide"}):null,O?a(Oa,{icon:"tools",disabled:!W||me,onClick:()=>Qe(),children:me?"Building…":"Allow build"}):pe?m("div",
{className:"dl-buttons",children:[re?null:m("button",{onClick:Fe,children:[a(G,{name:"tools",size:15}),"Build ROM"]}),a(Oa,{icon:re?"play":"folder-opened",onClick:Ne,children:re?"Play":"Open project"})]}):
z?a(Oa,{icon:"refresh",onClick:()=>u?xe():Ue(),children:u?"Choose again":"Preview again"}):b?a(Oa,{icon:"cloud-download",disabled:le||Re||!b.modes[v]?.ok,onClick:()=>Qe(),children:me?vo(Y):ge}):l==="g\
ithub"?m("div",{className:"dl-buttons",children:[E?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>Ue({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Oa,{icon:"arrow-right",disabled:k||!p.trim(),
onClick:()=>Ue(),children:k?ft:"Preview"})]}):null]}),b?.conflict?a(by,{conflict:b.conflict,mode:M?v:null,onChoose:Qe,onClose:()=>F(!1)}):null]})})}s(Ky,"DownloadDialog");var VC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function QC(e,t,n){let r=t.expect?.baseline??{},o=e?wo(n,e):null;return!e||ot(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(QC,"changedSince");var JC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function ZC(e){if(!e?.saveWarning)return VC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(ZC,"choices");function XC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${JC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(XC,"choiceTitle");function Ga({ctx:e,jobs:t,games:n}){let r=Cn(e),o=Object.values(t).find(f=>f.state==="needsChoice"&&r[f.id])??null,i=o?n.find(f=>f.id===o.game)??
null:null,c=En("discover"),l=o&&r[o.id],d=!c&&l&&l.method!==Ns&&(Hc(i?.install)||Wc(o.expect?.source?.url)||Wc(l.params?.reviewedSource?.url)),u=o?d||QC(i,o,t):!1;_(()=>{o&&u&&yo(e,o.id)},[o?.id,u]);let p=s(
async f=>{if(u||(yo(e,o.id),f==="keep_mine"||!l))return;let h=await Jt(e,l.method,{...l.params,choice:f,expect:o.expect});h.error&&L.notify({kind:"error",message:h.error})},"choose");return a(xt,{open:!!(o&&
!u),onOpenChange:s(f=>{!f&&o&&yo(e,o.id)},"onOpenChange"),children:m(yt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:XC(o?.expect,i)})}),a(Gt,{children:ZC(o?.expect).map(([f,h])=>a(
j,{onClick:s(()=>{p(f)},"onClick"),size:"sm",variant:f==="keep_mine"?"outline":"default",children:h},f))})]})})}s(Ga,"ChoiceDialog");async function Qc(e,t,n){let r=await Jt(e,t,n);r.error&&L.notify({kind:"error",message:r.error})}s(Qc,"changeGame");var Ny=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Qc(e,Ft,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Qc(e,Gi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Qc(e,Ns,{id:n.id}),"goBack"),reinstall:s(n=>Qc(e,Gi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function eK({job:e}){return m("article",{className:"cs-gcard",children:[
a(Vo,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gs\
t warn",children:[a("i",{}),vo(e)]})})]})]})}s(eK,"Installing");function tK({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>wo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(ot).map(o=>`${n[o.game]??o.title}: ${vo(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(tK,"Announcer");function Ry({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(c=>c.kind==="install"&&ot(c)&&c.game!==o);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(c=>a(eK,{job:c},c.id))]}):null,a(Ga,{ctx:e,games:n,jobs:r}),
a(tK,{games:n,jobs:r})]})}s(Ry,"Downloaded");function nK({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(nK,"DeviceStrip");function By({ctx:e,game:t,label:n="Install"}){let r=co(e),{ops:o}=kf([t]),i=qc(t,{busy:ot(t.job)||Gn(o[t.id]??t.deviceOp)});return[a(Us,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,c=>Ia(t,"bar",c)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Sf,{surface:"bar"},"dialog"),r.dialog]}s(By,"InstallButton");function rK({hardwareOn:e,
onSetUpDevice:t}){return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(rK,"DeviceChip");function oK({games:e,ops:t}){let n=e.map(r=>[r,Uc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(oK,"FlashAnnouncer");function sK({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(sK,"NewGameCard");function iK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:c,onNewGame:l,onMakeCover:d}){let u=co(e),p=s(
()=>{u.start()},"onSetUpDevice"),f=t.data?.games,h=a(ty,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=R(null),[y,b]=R(null),C=Ny(e,x),v=m(j,{onClick:s(K=>x({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(G,{name:"cloud-download",size:14}),"Add game"]},"add"),A=m(j,{onClick:l,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),k=[g?a(Ky,{ctx:e,
initial:g,games:f??[],jobs:n,onPlay:c,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(Sf,{surface:"shelf"},"flash"),u.dialog,a(uy,{ctx:e},"delete"),a(oK,{games:f??[],ops:r.ops},"\
announce")],w=s(K=>a(ly,{ctx:e,game:K,job:wo(n,K),changes:C,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:dy,onInstall:s(M=>u.start(M,F=>Ia(M,"shelf",F)),"onInstall"),onMakeCover:d,
onPlay:c},K.id),"card"),S=a(Ry,{ctx:e,reviewing:y,cards:(f??[]).filter(K=>K.section==="downloaded").map(w),games:f??[],jobs:n},"downloaded"),N=o?a(Mn,{children:o}):null;if(o&&!f?.length)return[a(zs,{title:"\
Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:A})]},"err")];if(!f)return[a(zs,{title:"Your games"},"hea\
d"),a(rt,{quiet:!0,children:"Reading your games…"},"wait")];let E=s(K=>a("div",{className:"cs-library",onDragOver:s(M=>{M.dataTransfer.types.includes("Files")&&M.preventDefault()},"onDragOver"),onDrop:s(
M=>{M.dataTransfer.types.includes("Files")&&(M.preventDefault(),!g&&M.currentTarget.contains(M.target)&&x({drop:Cf(M.dataTransfer),opener:M.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return f.length?E([a(zs,{title:"Your games",children:[a(rK,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:A},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...f.filter(K=>K.section!==
"downloaded").map(w),a(sK,{onNewGame:l},"new")]})]},"mine"),S,h,...k]):E([a(nK,{hardwareOn:i,onSetUpDevice:p},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Mn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(j,{onClick:l,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(ey,{})]},"empty"),S,...k])}s(iK,"GamesPage");function My({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Br(
e.ctx,e.viaProfile,e.games.data?.games),o=kf(e.games.data?.games);return oy(e.viaProfile),a(iK,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{ar("games.coverRequested",{game:i,prompt:ay}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(My,"Games");var Py=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
Codicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[zc],"emulator.barActions":[By]}};var aK=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),Iy=s(e=>new Date(e).toLocaleString(),"date"),Bf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),lK={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function Dy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Bf(t,"commit")+" · ":"",Bf(e.length,"file"),e.some(r=>r.added||r.removed)?m(We,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(Dy,"Files");function cK({ctx:e,game:t,pull:n}){let r=fn(t,!0),o=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[a(G,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(qt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:Iy(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[a(Dy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(We,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>m("p",{children:[m("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(cK,"PullCard");function dK({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return m("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?m(We,{children:[m("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?m("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?m("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((c,l)=>c.startsWith("## ")?a("h4",{children:c.slice(3)},l):c?a("div",{children:c},l):null)}):null,a(Dy,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Bf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((c,l)=>a("strong",{children:c.message},l)),e.tested?a("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:lK[r.kind]})]})]})}s(dK,"Review");function uK({ctx:e,act:t}){let n=ke(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>we(jn,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Ma,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(uK,"Connect");function pK({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[c,l]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(f){
l(!0);try{if(f)i(await we(_o,{id:e.id,local:!0,account:f}));else{let h=await we(lr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:et(h,"compare game files")})}finally{l(!1)}}return s(p,"compare"),u?m(We,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(f=>m(j,{size:"sm",variant:"ghost",disabled:c,onClick:()=>{p(f)},children:["@",f]},f)):a(j,{size:"sm",variant:"ghost",disabled:c,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(f=>a("code",{children:f},f))]}):null}s(pK,"Comparison");function _y({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:c=!1,local:l}){let d=Br(e,"contributions",[t]),u=Cn(e),[p,f]=R(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[_o,jn].includes(u[E].method))),[h,g]=R(""),
[x,y]=R(!1),b=d[p],C=x||!!(p&&(!b||ot(b)));_(()=>{!p||ot(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),f(null),r())},[p,
b,u]);async function v(E){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let K=E==="installCli",M=await Jt(e,K?jn:_o,K?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
M.error?g(M.error):f(M.job?.id||M.requestId)}else{let K=await we(_o,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(et(K,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let A=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,K)=>String(K.mergedAt).localeCompare(String(E.mergedAt))),w=n.pulls.filter(
E=>E.state==="closed"),S=s(E=>a(cK,{ctx:e,game:t,pull:E},E.number),"card"),N=m(We,{children:[C?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!c){let E=o.filter(B=>A.some(T=>T.number===B.number)&&(B.kind!=="offline"||n.error)),K=E.filter(B=>["opened","updated"].includes(B.kind)).at(-1),M=E.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),F=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),P=K&&A.find(B=>B.number===K.number);return!C&&!h&&!n.draft&&!n.setup&&!n.pending&&!P&&!M.length&&
!F.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,P?S(P):null,M.slice(-4).map(B=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",B.number]})," ",B.text]},
B.id)),F.map(B=>B.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{mn(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(E.length||
F.length)?a(j,{size:"inline",variant:"link",disabled:C,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!C&&!n.draft?m("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!C?a(uK,{ctx:e,act:v}):null,n.draft?a(dK,{draft:n.draft,act:v,waiting:C||i}):null]})}return m("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!l.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!A.length&&w.length?a(j,{size:"sm",variant:"ghost",disabled:C,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?m(We,{children:[m("div",{className:"cs-pr-line",children:[a(G,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+Iy(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:C,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:C,onClick:()=>{v("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",A.length,")"]}),A.map(S)]}):null,a(pK,{game:t,local:l},l.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
mn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?m("details",{children:[m("summary",{children:["History (",k.length,")"]}),k.map(S)]},"merged"):null,w.length?m(
"details",{children:[m("summary",{children:["Closed (",w.length,")"]}),w.map(S)]},"closed"):null]})}s(_y,"Contributions");function Oy(e,t,n,r){let o=je(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),c=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[l,d]=R(null),u=c&&l===t.id,p=ke({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>we(_o,{id:t.id}),"queryFn"),enabled:c,refetchOnMount:"always",refetchInterval:c?5e3:!1}),f=ke({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>we(_o,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{c&&!r&&i()},[t?.id,n,r,c]);let h=p.data;if(!c||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),x=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=x.some(v=>v.kind==="comment"&&g.some(A=>A.number===v.number)),b={game:t,ctx:e,data:h,unread:x,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},C=t.id+":"+n;return{header:t.install?m(We,{children:[m(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(G,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(aK)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(xt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?m(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(_y,{...b,modal:!0,local:f},C)]}):null})]}):null,inline:a(_y,{...b},C)}}s(Oy,"useContributions");var Gy="buildDrafts",pi=new Map;function Mf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Mf,"key");function Ly(e){let t=Le(e,Gy);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(Ly,"history");function Fy(e,t,n){if(!e.workspace||!t.persistent)return;let r=Ly(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Te(e,Gy,r.slice(0,20))}s(Fy,"save");function zy(e,t,n,r){let o=Mf(e,t,n),i=pi.get(o);i&&(pi.delete(o),i.key=Mf(e,r),i.persistent=!0,pi.set(
i.key,i),Fy(e,i,o))}s(zy,"bindDraft");function fK(e,t,n){let r=Mf(e,t,n);if(!pi.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&Ly(e).find(c=>c.key===r);pi.set(r,{key:r,persistent:o,value:ye({text:i?.
text??"",attachments:[]})})}return pi.get(r)}s(fK,"messageDraft");function mK(e,t,n){let r=s(i=>{let c=t.value.get();t.value.set({...c,...i}),i.text!==void 0&&Fy(e,t)},"change"),o=s(i=>c=>r({[i]:typeof c==
"function"?c(t.value.get()[i]):c}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let c=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:c})}finally{t.pending===n&&(t.pending=null)}}}}s(mK,"editMessage");
function Uy(e,t,n){let r=fK(e,t,n);return mK(e,r,se(r.value))}s(Uy,"useMessageDraft");var Mt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),fi=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),mi=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function hi({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Mt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}s(hi,"AttachmentCh\
ip");var gi=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var jy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),qy=new WeakMap;function Ao(e,t){let n=t?t.join(","):"plain",r=qy.get(e);if(r||(r=new Map,qy.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let c=i.getImageData(0,0,o.width,o.height),l=c.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<l.length;u+=4){let p=l[u]<<16|l[u+1]<<8|l[u+2];if(p===6684416||l[u]<130&&l[u+1]>215&&l[u+2]<80)l[u+3]=0;else if(d&&jy.has(p)){let f=d[jy.get(p)];l[u]=f>>16&
255,l[u+1]=f>>8&255,l[u+2]=f&255}}i.putImageData(c,0,0)}catch{}return r.set(n,o),o}s(Ao,"paintSheet");function Pf(e){return e<16?0:e/2-8}s(Pf,"spriteOriginX");function _r(e,t,n,{width:r,height:o,left:i,
top:c,scale:l,flip:d=!1}){let u=Pf(r);for(let p of n??[]){let f=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-f-8:f,y=o-16-h;e.save(),e.translate(i+(x+(g?8:0))*l,c+(y+(p.flipY?16:0))*l),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*l,16*l),e.restore()}}s(_r,"drawSpriteFrame");function Jc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,c=>c==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Jc,"spriteAnimations");function bi(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(bi,"spriteFrameMs");function La({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=oo(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(c=>{c.stopPropagation(),t?.(e,c.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(So,{animate:n==="lg",loaded:i})})}s(La,"AssetThumb");function _f(e,t){let[n,r]=R(0);return Fu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(_f,"useSpriteTick");function hK({loaded:e,
animate:t=!1}){let n=I(null),r=ds(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,c=t&&i?i.frames:null,l=_f(!!c,bi(o.animSpeed)),d=c?c[l%c.length]:o.standing?.tiles,u=c?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,f=o.canvasHeight??o.frameHeight??16;return de(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=f*x;h.width!==y&&(h.width=y),
h.height!==b&&(h.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let C=Ao(r,o.palette??null);d?.length?_r(g,C,d,{flip:u,height:f,left:0,scale:x,top:0,width:p}):g.drawImage(C,0,0,
o.frameWidth??p,o.frameHeight??f,0,0,p*x,f*x)},[r,d,u,p,f,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${f}`}})}s(hK,"SpriteImage");function So({
loaded:e,animate:t=!1}){return e.sprite?a(hK,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(So,"SheetFrame");function xi({asset:e}){let{state:t,asset:n}=Yt(e.path,e.version);return t===
"ok"?a(So,{loaded:n}):null}s(xi,"AssetImage");function Wy({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return m("span",{className:"cs-b-strip",children:[
...o.map(i=>a(La,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Wy,"AssetStrip");var Tf=new WeakMap;function ds(e,t=null){let[n,r]=R(()=>(t&&Tf.get(t))??null);return _(()=>{let o=(t&&Tf.get(t))??null;if(r(o),!e||o)return;let i=!0,c=document.createElement("img");return c.
onload=()=>{i&&(t&&Tf.set(t,c),r(c))},c.src=e,()=>{i=!1}},[e]),n}s(ds,"useImage");function Hy({image:e,frame:t,scale:n}){let r=I(null);return de(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let c=t.w*n,l=t.h*n;o.width!==c&&(o.width=c),o.height!==l&&(o.height=l),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(Hy,"FrameCanvas");var Zc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var $y=/(^|\s)@([^\s@]{0,40})$/;function Yy({items:e,query:t,index:n,onPick:r,onHover:o}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,c)=>m("b\
utton",{"aria-selected":c===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(l=>l.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(c),"onMouseEnter"),role:"option",type:"\
button",children:[a(gK,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Zc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Pe} draws them.`}):null]})}s(Yy,"MentionPicker");function yi(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return we(rh,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(yi,"useProjectAssets");function gK({asset:e}){let{state:t,
asset:n}=Yt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(So,{loaded:n}):null})}s(gK,"AssetTile");function Xc(e,t,n=""){let r=fo.get(),o=r[e];fo.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Xc,"attachToBuild");function Vy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:c,stored:l=null,status:d=null,picker:u=null,game:p=null,ask:f=null,review:h=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:C,setAttachments:v,submit:A}=Uy(g,x,p),[k,w]=R(
null),[S,N]=R(0),E=se(fo)[l??""]??null,K=I(null),M=yi(k&&p?p.id:null,k?"open":"closed"),F=(k?.query??"").toLowerCase(),P=Array.isArray(M)?M.filter(D=>!F||String(D.name).toLowerCase().includes(F)||String(
D.file??"").toLowerCase().includes(F)).slice(0,8):M===!1?[]:null;_(()=>{E&&!E.used&&(fo.set({...fo.get(),[l??""]:{...E,used:!0}}),E.attach?.length&&v(D=>jp(D,E.attach)),E.text&&b(D=>D.trim()?`${D.trimEnd()}\

${E.text}`:E.text),gi(()=>K.current?.focus?.()))},[E?.seq,l]),de(()=>{let D=K.current;D&&(D.style.height="auto",D.style.height=`${Math.min(D.scrollHeight,200)}px`)},[y]),de(()=>{n&&w(null)},[n]);let B=s(
(D,W)=>{let H=p?$y.exec(D.slice(0,W??D.length)):null;H?(w({start:(W??D.length)-H[2].length-1,query:H[2]}),N(0)):w(null)},"track"),T=s(D=>{if(!D||!k||t)return;let W=K.current,H=W?.selectionStart??y.length,
q=`${y.slice(0,k.start)}${y.slice(H)}`.replace(/^\s+$/,"");b(q),v(ce=>jp(ce,[{path:D.path,name:D.name}])),w(null),gi(()=>{W?.focus?.(),W?.setSelectionRange?.(k.start,k.start)})},"choose"),U=s(()=>{let D=K.
current,W=D?.selectionStart??y.length,H=y.slice(0,W),q=H&&!/\s$/.test(H)?" @":"@",ce=`${H}${q}${y.slice(W)}`;b(ce),w({start:W+q.length-1,query:""}),N(0),gi(()=>{D?.focus?.(),D?.setSelectionRange?.(W+q.
length,W+q.length)})},"openPicker"),O=s(async()=>{!y.trim()&&!C.length||t||r||(w(null),await A(i))},"send");return f?m("div",{className:"cs-b-comp asking",children:[d,f,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Lt,{label:`Stop ${Pe}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:c,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(Yy,{index:S,items:P,onHover:N,onPick:T,query:k.query}):null,C.length?a("div",{className:"cs-b-ch\
ips",children:C.map(D=>a(hi,{item:D,disabled:t,onRemove:s(W=>v(H=>H.filter(q=>Jn(q)!==Jn(W))),"onRemove")},Jn(D)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(D=>{b(D.target.value),t||B(D.target.value,D.target.selectionStart)},"onChange"),onKeyDown:s(D=>{if(!t&&k&&p){let W=P?.length??0;if(D.key==="Escape"){D.preventDefault(),w(null);return}
if(W&&(D.key==="ArrowDown"||D.key==="ArrowUp")){D.preventDefault(),N(H=>(H+(D.key==="ArrowDown"?1:W-1))%W);return}if(W&&(D.key==="Enter"||D.key==="Tab")&&!D.shiftKey){D.preventDefault(),T(P[Math.min(S,
W-1)]);return}}D.key==="Enter"&&!D.shiftKey&&!D.nativeEvent?.isComposing&&(D.preventDefault(),O())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),m("div",{className:"cs-b-comp-row",children:[p?a(Lt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Lt,{label:`Stop ${Pe}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:c,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!C.length,onClick:O,type:"button",children:[
a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(Vy,"BuildComposer");var bK="Quicker replies. Uses more of your plan";function Qy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ur(e),c=pr(e),l=c.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:wt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:c.map(([d,u,p],f)=>m("button",{...xa(c.map(([h])=>h),t.effort,f,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:l?[a("b",{children:l[1]},"b"),l[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Qy,"EffortColumn");function Jy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:c}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],bK]].map(([l,d,u,p],f)=>a("button",{...xa(["normal","fast"],t?"fast":"normal",f,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},l))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Pe} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:c,type:"button",children:[r?"Provid\
ers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}s(Jy,"SpeedBar");var xK=560,yK=500,vK=440;function wK(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(wK,"panelArea");function Zy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:c,onEffort:l,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:f=!1,effortLocked:h=!1,up:g=!0,draft:x=!1}){let[y,b]=R(!1),[C,v]=Ui(e),A=I(null),k=I(null),w=i?.data,S=he(()=>Ho(w),[w]),N=x?null:w,
E={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=he(()=>Vr(S),[S]),M=Yi(S,E.provider),F=M?.
slug??E.provider,P=!!(w&&E.provider&&!M&&Array.isArray(w.providers)),B=x&&!i?.isError&&!i?.isPending&&!E.model&&S.length>0,T=M?.capabilities?.[E.model]??null,U=ji(S,C,M?.slug),O=!U.needle&&U.activeTab===
F&&Qr(F,T),D=E.model?wt(E.model).name:"Default model",[W,H]=R(null),q=!!(W&&W.width<yK),ce=!!(W&&W.width<vK);de(()=>{if(!y||!A.current?.getBoundingClientRect){H(null);return}let ne=s(()=>{if(!A.current)
return null;let me=A.current.getBoundingClientRect().left,{start:le,end:z,clip:J}=wK(A.current),oe=Math.min(xK,z-le-24),Re=Math.max(le+12-me,Math.min(0,z-12-me-oe));return H(Be=>Be&&Be.left===Re&&Be.width===
oe?Be:{left:Re,width:oe}),J},"measure"),ee=ne(),te=ee?Bt(ne,ee):null;return window.addEventListener("resize",ne),()=>{te?.(),window.removeEventListener("resize",ne)}},[y]),wr(y,A,()=>b(!1),{event:"mou\
sedown",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(U.openTab(null),gi(()=>k.current?.focus?.()))},[y]),_(()=>{o&&b(!0)},[o?.message]);let Y=s(ne=>{b(!1),!f&&(x||ne.model!==E.model||ne.provider!==
F)&&c(Ts(E.fast,ne),ne)},"choose"),V=s(()=>b(!1),"close");return m("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:A,children:[B&&m("span",{className:"cs-b-model-warning",children:[a(G,{name:"warni\
ng",size:14}),"Model unavailable"]}),m("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:f,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:E.model?`${E.model} · ${M?.name??E.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[P?a(G,{name:"war\
ning",size:12}):a(pn,{className:"cs-b-mp-mark",letters:K.get(M?.slug)??yu(F),slug:F}),a("span",{className:"cs-b-mp-name",children:P?`${E.provider} is signed out`:D}),P?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Uo(E.effort)}),!P&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
G,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Pe} finishes this turn`,children:"next message"}):null,a(G,{name:"chevron-down",size:11})]}),y?m("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${q?" narrow":""}${ce?" tiny":""}`,role:"dialog",style:W?{left:W.left,width:W.width}:void 0,children:[o?m("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"cs\
-b-mp-body",children:[a(qi,{browse:U,failed:i?.isError,known:!!w,marks:K,narrow:q,onChoose:Y,onConnect:Ps(V),onStar:v,picked:s(ne=>ne.model===E.model&&ne.provider===F,"picked"),providers:S,search:k,stars:C,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Qy,{caps:T,disabled:f||h,narrow:q,onEffort:l,shown:E})]}),a(Jy,{disabled:f||!!o,fast:E.fast,held:r,narrow:q,
onFast:s(ne=>d(ne,{model:E.model,provider:E.provider}),"onFast"),onManage:Ps(V),speed:O})]}):null]})}s(Zy,"ModelPicker");function Xy({ctx:e,stored:t,chat:n,disabled:r}){let o=Wo(n?.runtime??null,!!n?.
runtime);return a(Zy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>cx(t),"onCancelConfirm"),onConfirm:s(
()=>{Er(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{Kc(t,{effort:i})},"onEffort"),onFast:s(i=>{Kc(t,{fast:i})},"onFast"),onPick:s((i,c)=>{Kc(t,{...i,fastOk:Qr(c.provider,c.caps)})},"onPick"),options:o,
value:n?.info??null})}s(Xy,"ChatModelPicker");function If({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Zy,{ctx:e,draft:!0,disabled:i,effortLocked:!Vi(t,r),up:o,onEffort:s(c=>n({...t,
effort:c}),"onEffort"),onFast:s(c=>n({...t,fast:c}),"onFast"),onPick:s(c=>n({...t,...c}),"onPick"),options:r,value:t})}s(If,"DraftModelPicker");var Df={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var e0=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Of=s((e,t,n="a file")=>r=>{let o=Mt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
kK={music:"music",sound:"sound","music sound":"music and sound"},AK=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?kK[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),SK={...Df,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:AK,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${e0(e)} guide`,`Read the ${e0(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Of("Writing","Wro\
te"),patch:Of("Editing","Edited"),read_file:Of("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Mt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},t0=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Df))t===null&&t0.add(e);var Gf=new Set(["rom_build","web_build","web_preview","present_game"]),Lf=/\.(png|gif|jpe?g|webp)$/i,
It=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function ed(e=!1){let t=new Set;return n=>{let r=It(n.name);return t0.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(ed,"stepFilter");function Zt(e){let t=It(e.name),n=SK[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Zt,"stepWords");function n0(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(It(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(n0,"stepDetail");function r0(e,t){return typeof e!="string"||!Lf.test(e)?null:fi(e)?e.replace(/^file:\/\//,""):mi(t,e)}s(r0,"image\
Path");function o0(e,t){return e.state!=="done"||!It(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>r0(n,t)).filter(n=>n&&Ir(n)==="Playtest frame")}s(o0,"capturedFrames");function s0(e,t){
let n=[],r=s(o=>{let i=r0(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(s0,"stepImages");function Ir(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Ir,"assetKind");var EK=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function i0(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(EK)){let i=o[2].trim().replace(/^file:\/\//,""),c=fi(i)?
i:mi(t,i);c&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:c,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(i0,"replySegments");function Fa(e,t){return e.flatMap(n=>i0(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Ir(r.path),step:"In th\
e reply",at:n.at??null})))}s(Fa,"replyAssets");function CK({asset:e,line:t,onOpen:n,featured:r}){let o=pl(),{state:i,code:c,asset:l}=oo(e.path,e.version);if(i==="none")return _i?a(_i,c==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=l.kind==="sprite"?"Sprite":l.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${l.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${l.name} · ${l.width}×${l.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(So,{loaded:l})}),m("span",{className:"cs-col",children:[a(
"b",{children:l.sprite?.name||l.name}),a("span",{children:`${d} · ${l.width}×${l.height}`})]})]})}s(CK,"ReplyImage");var Kn=$r(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=i0(e.text,t),i=Fa(
[e],t),c=[];return o.forEach((l,d)=>{if(l.type==="image"){let u=i.find(h=>h.path===l.path),p=a(CK,{asset:u,featured:r.includes(u.path),line:l.line,onOpen:n},`m${d}`),f=c[c.length-1];f?.images?f.images.
push(p):c.push({images:[p],key:`r${d}`})}else c.push(_i?a(_i,{text:l.text},`t${d}`):a("span",{children:l.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:c.map(l=>l?.images?a("div",{className:"\
cs-b-rimgs",children:l.images},l.key):l)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var nd=Tt(!1),vi=Tt({aside:null,tail:null}),td=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Eo=Object.fromEntries(td),wi=["style","title","cover"],rd="Approved: ",KK=new RegExp(`^${rd}(${td.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),a0=s(e=>KK.test(e),"isApproval");function NK(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(NK,"planStep");var RK=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function l0({plan:e,work:t,onWork:n}){let r=td.findIndex(([o])=>o===NK(e));return m("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:td.map(([o,i],c)=>m("li",{"aria-current":c===r?
"step":void 0,className:c<r?"done":c===r?"now":"",children:[c<r?a(G,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(l0,"PlanTrack");function BK(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(BK,"sections");function c0({plan:e}){let t=wi.map(
n=>[n,e.approved.includes(n)?RK(e,n):null]).filter(([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...BK(e.sheet).map(([n,
r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:Eo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Pe}`})]})]})}s(c0,"PlanSheet");function Dr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Dr,"deriveTurns");function za(e,t){let n=[],r=[],o=[],i=null,
c=null,l=null,d=[],u=ed(e.items.some(S=>S.kind==="clarify"));for(let S of e.items)if((S.kind==="assistant"||S.kind==="thought")&&!S.held&&S.text.trim())n.push({type:S.kind==="thought"?"thought":"text",
item:S});else if(S.kind==="tools")for(let N of S.tools){let E=It(N.name),K=E==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(c=K,l=N.info?.reportedAt??N.finishedAt??N.startedAt??
null),Gf.has(E)&&d.push(N),u(N)&&n.push({type:"step",tool:N})}else S.kind==="clarify"||S.kind==="approval"?S.answered?n.push({type:"asked",item:S}):r.push(S):S.kind==="error"?o.push(S):S.kind==="end"&&
(i=S);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let f=n.findIndex(S=>S.type!=="text"),h=f===-1||f>=p?p:f,g=Math.max(h,n.slice(0,p).findLastIndex(S=>S.type!=="text")+1),x=n.slice(0,h),y=n.
slice(g,p),b=[...n.slice(h,g),...n.slice(p)].map(S=>S.type==="text"?{type:"note",item:S.item}:S),C=b.filter(S=>S.type==="step").map(S=>S.tool),v=[],A=[];for(let S of C){let N=o0(S,t),E=new Map;for(let K of s0(
S,t)){let M=v.findIndex(B=>B.path===K),F=PK.test(It(S.name))&&(M===-1||v[M].looked);M!==-1&&v.splice(M,1);let P={path:K,version:S.id,kind:Ir(K),step:Zt(S)[1],at:S.startedAt??null,looked:F};v.push(P),E.
set(K,P),!N.length&&!F&&P.kind==="Playtest frame"&&A.push(P)}for(let K of N)A.push(E.get(K))}let k=d[d.length-1]??null,w=[...C].reverse().find(S=>It(S.name)==="present_game"&&S.state==="done")??null;return{
intro:x.map(S=>S.item),outro:y.map(S=>S.item),replies:n.filter(S=>S.type==="text").map(S=>S.item),entries:b,steps:C,prompts:r,errors:o,end:i,assets:v,frames:A,built:d.some(S=>S.state==="done"),buildFailed:k?.
state==="failed"?k.info?.error??"The build failed.":null,buildState:zf(Ff(e)),report:c,reportAt:l,note:w?.info?.note??null,delivery:w?.args?.unfinished?null:w?.info?.delivery??null,unfinished:Jp(c?.unfinished,
w?.info?.unfinished),running:C.find(S=>S.state==="running")??null}}s(za,"turnParts");var MK=new Set(["rom_build","web_build"]);function Ff(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.
tools)MK.has(It(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(Ff,"lastCompile");function zf(e){return e?e.state==="done"?"built":e.state:null}s(zf,"compileState");function d0(e){
return It(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(d0,"isGameBuild");function od(e){let t=[];return e.forEach((n,r)=>{let o=Ff(n),i=zf(o);if(!i)return;let c=null,l=null,d=null,
u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){It(g.name)==="build_report"&&g.state!=="failed"?c=g.info?.report??g.report??c:It(g.name)==="prese\
nt_game"&&g.state==="done"&&(l=g.info?.unfinished??null);for(let x of g.state==="failed"?[]:g.info?.images??[])Ir(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.
user?.text??"").trim(),f=a0(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:c?.title??(f?f.length>48?`${f.slice(0,47)}…`:f:`Build ${t.length+1}`),endAt:d,unfinished:!!Jp(c?.unfinished,l),buildRef:d0(o)?o.info?.buildRef??
null:null,resultCall:d0(o)?o.resultCall??null:null,thumb:u})}),t}s(od,"buildHistory");function u0(e){let t=zf(Ff(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Gf.has(It(r.name))))}s(u0,"turnBuilt");var PK=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function sd(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Fa(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(sd,"madeAssets");var TK={failed:"error",stopped:"debug-stop",unknown:"question"},_K=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),us=$r(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[c,l]=Zt(t),d=t.state==="running",u=n0(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(G,{name:TK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?c:t.state==="failed"?`${c} failed`:l}),i?a("code",{className:"cs-b-tool-id",children:It(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Wy,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Os(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),_K);var IK=[];function p0(e,t){let n=[],r=ed(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(c=>a(us,{assets:IK,tool:c},c.id))},`s${n.length}`)),o=[])},"endRun");for(let c of e)
c.kind==="assistant"?(i(),n.push(a(Kn,{featuredPaths:[],item:c,onOpenAsset:null,root:t},`a${n.length}`))):c.kind==="tools"&&o.push(...c.tools.filter(r));return i(),n}s(p0,"workBlocks");var DK=s(e=>e.name===go&&(!e.args?.action||e.args.action==="spawn"),"spawns"),m0=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(DK):[]),"spawnSteps"),id=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),f0=s((e,t)=>!!id(e)&&id(e).slice(0,400)===id(t).slice(0,400),"sameGoal");function h0(e,t,n,{found:r=null,task:o=null,result:i=null,id:c=null,origin:l=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:l,id:r?.id??c,title:id(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(h0,"helperOf");function OK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,c=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),l=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(l.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,f=[];for(let g=0;g<d;g++){let x=i?.refused.find(S=>S.index===g)??null,y=i?.results.find(S=>S.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,C=l[g]??"",v=s(S=>b?S.id===b:!r.has(S.id)&&(c.size?c.has(S.delegationId)&&(S.taskIndex==null?f0(S.goal,C):S.taskIndex===g):(S.taskIndex==null||S.taskIndex===g)&&f0(S.goal,C)),"matc\
hes"),A=x?null:t.find(S=>!n.has(S.id)&&v(S))??null;A&&n.add(A.id);let k=i?xc(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:C};f.push(h0(`${e.id}:${g}`,g,C,{found:A,task:k,result:y,id:b,origin:w,
tool:e}))}return(!!i||f.some(g=>g.live||g.noticed))&&f.length?{stepId:e.id,ids:c,delegation:i,helpers:f}:null}s(OK,"spawnHelpers");function GK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(GK,"noticedHelper");function LK(e){let t=e.flatMap(m0).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(LK,"namedIds");function ad(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:LK(e),notices:bc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=m0(d).reverse().map(p=>OK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),c=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>h0(`stray:${d.id}`,u,d.goal,{found:d})),l=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?c:[]],f=d.user?.notice?{...d.user.notice,helper:GK(i,d.user.notice)}:null;(p.length||f)&&l.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:f})}return l}s(
ad,"helperGroups");var FK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ld(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&FK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(ld,"findHelper");function g0(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(g0,
"withoutHelperSteps");var zK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function UK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(c=>c?.authenticated!==!1&&Array.isArray(
c?.models)&&c.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return zK.find(([c])=>c.test(i))?.[1]??null}s(UK,"helperProvider");var jK=s(()=>null,"NO\
NE"),Ua=Tt(jK);function cd(e){let n=Wo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return he(()=>{let i={model:r,provider:o};return c=>UK(c,i,Array.
isArray(n)?n:[])},[r,o,n])}s(cd,"useHelperProviders");var b0=s(e=>Ze(Ua)(e),"useHelperProvider");var dd={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function x0({name:e,text:t},n){let r=Zt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Mt(t))?`${r} · ${t}`:r}s(x0,"toolLine");function y0(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?x0(t,!t.done):t?.text??""}s(y0,"helperLine");function v0(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>x0(n,t&&r===e.tail.length-1))}s(v0,"helperTail");function Co(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(Co,"helperElapsed");function w0(e,t){let n=e.map(c=>c.startedAt).filter(Boolean),r=e.map(c=>Co(c,t)).filter(
c=>c!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(c=>c.startedAt&&Co(c,t)!=null?c.startedAt+Co(c,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(w0,"groupElapsed");var ki=s(e=>e==null?"":Os(e),"elapsedWords");function ja({status:e,model:t=null}){let n=b0(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(pn,{className:"cs-b-hp-logo",slug:n,fallback:a(G,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(ja,"HelperAvatar");function qK({helper:e,now:t}){let n=Co(e,t),r=v0(e),o=[e.model?["Model",wt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",ki(n)]:null].filter(Boolean);return m("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,c])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:c},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(qK,"HelperCard");function k0({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:c=y0(e),time:l=null}){let[d,u]=R(!1),p=dd[e.status];return m("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(ja,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),c?a("s\
pan",{className:"cs-b-hp-line",children:c}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:l??ki(Co(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(G,{name:"chevron-right",size:12})})]}),d&&o?a(qK,{helper:e,now:t}):null]})}s(k0,"HelperRow");function WK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(WK,"Summary");function A0({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),c=Bn(i),l=e.
map(d=>a(k0,{helper:d,now:c,onOpen:s(()=>$p(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?l:[m("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(ja,{model:d.model,status:d.status},d.key))}),m("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(WK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:ki(w0(e,c))}),a("span",{className:"\
cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?l:[]]})}s(A0,"HelperGroup");function S0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(k0,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>$p(n,e.helper):null,time:Gs(t),title:o})})}s(S0,"HelperNotice");function E0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(c=>c.id).filter(Boolean),i=s(async()=>{r(!0);try{
await Nc(t,o)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(E0,"HelperWaiting");var C0="buildHelperWidth",ud=320,B0=420,K0=16,N0=s(e=>Number.isInteger(e)&&e>=ud?e:null,"saved"),R0=s((e,t)=>Math.round(Math.max(ud,Math.min(e,t-B0))),"fitWidth");function M0(e){let[t,n]=R(()=>N0(Le(e,
C0))),r=Ge((o,i=!0)=>{let c=N0(o);n(c),i&&Te(e,C0,c)},[]);return[t,r]}s(M0,"useHelperWidth");var P0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function HK(e){let[t,n]=R({now:null,max:null});return de(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let c=s(()=>{let l=Math.round(o.getBoundingClientRect().width),d=Math.max(ud,i.clientWidth-B0);n(u=>u.now===l&&u.max===d?
u:{now:l,max:d})},"read");return c(),Bt(c,o,i)},[]),t}s(HK,"useBounds");function T0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),c=HK(n),l=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":c.max??void 0,"aria-valuemin":ud,"aria-valuenow":c.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?K0:u.key==="ArrowRight"?-K0:0;if(p&&!r.current){u.preventDefault();let{
room:f,width:h}=d(u.currentTarget),g=R0(h+p,f);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=R0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:l,onPointerCancel:l})}s(T0,"PanelEdge");var $K=2500,YK=10;function VK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let c=!1,l=null,d=null,u=[],p=s(async()=>{let f=!0;try{for(let h=0;h<YK;h++){let g=await ux(e,n,d);if(c)return;if(g&&typeof g.
available!="boolean"){f=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){f=!Ke(h).notLoaded}!c&&r&&f&&(l=setTimeout(p,
$K))},"pull");return p(),()=>{c=!0,clearTimeout(l)}},[e,t,n,r]),o}s(VK,"useHelperTranscript");function _0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Ze(hn),c=e?.items,l=e?.helpers,d=he(()=>Dr(
c??[]),[c]),u=he(()=>ld(ad(d,l),n),[d,l,n]),p=u?.status==="working",f=Bn(p),h=cd(e),g=VK(t,e?.runtime??null,u?.id??null,p),x=he(()=>Cr(g,p).filter(A=>A.kind!=="user"),[g,p]),y=I(null),b=I(!0);if(de(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),_(()=>{u||wc()},[u]),!u)return null;let C=dd[u.status],v=ki(Co(u,f));return a(Ua.Provider,{value:h,children:m("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(T0,{onWidth:o,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(ja,{model:u.model,status:u.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${wt(u.model).name}`:"Helper"})]}),C?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:C}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:wc,type:"button",children:a(G,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;b.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...p0(x,i),!p&&u.summary&&!x.some(A=>A.kind==="assistant")?a(Kn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(ja,{model:u.model,status:u.status}),a("span",{children:[C,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{Nc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:wc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(_0,"HelperPanel");function pd(e,t){let n=Ze(hn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return we(th,{path:e,root:n},2e4).then(c=>i&&o(c?.ok?{path:e,root:n,refresh:t,answer:c}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(pd,"useAssetInfo");function I0(e,t){let n=Ze(hn),r=dp(),[o,i]=R({}),c=e.join(`
`);return _(()=>{let l=!0;i({});let d=e.map(u=>cp(u,t,n,({asset:p})=>{if(!p)return;let f=document.createElement("img");f.onload=()=>l&&i(h=>({...h,[u]:f})),f.src=p.dataUrl}));return()=>{l=!1;for(let u of d)
u()}},[c,t,n,r]),o}s(I0,"useImages");var Uf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],QK=["Right","Left","Up","Down"],JK=/^(.*?)\s*\b(right|left|up|down)$/i,fd=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function D0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),c=(n||[]).filter(d=>Uf.some(([u])=>u===d.kind)).map(d=>i(fd(d)));return[["This turn",[...o.keys()].filter(d=>!c.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Uf.
map(([d,u])=>[u,c.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(D0,"pieceSections");function md(e){let t=[];for(let n of e){let r=n.name.match(JK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",c=t.find(l=>l.name===o);c||(c={name:o,byDirection:{}},t.push(c)),c.byDirection[i]=n}return t}s(md,"spriteStates");var hd=s(e=>QK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Ai=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function O0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(O0,"livelyState");var G0=s(e=>Uf.find(([t])=>t===e)?.[1]??null,"sectionName");function L0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(L0,"isCurrent");var ps=Tt(()=>{}),F0=[1,2,3,4,6,8,12,16],gd=s(e=>F0.find(t=>t>e)??16,"zoomIn"),bd=s(e=>[...F0].reverse().find(t=>t<e)??1,"zoomOut");function z0(e){let[t,n]=R({width:0,height:0});return de(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Bt(o,r)},[]),t}s(z0,"useBoxSize");function U0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(U0,"fitScale");function j0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Hy,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(j0,"ImageStage");function Si({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:c=null}){let l=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return de(()=>{let p=l.current,f=p?.getContext?.("2d");if(!f||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),f.imageSmoothingEnabled=!1,f.clearRect(0,0,p.width,p.height);let x=Ao(e,i);c&&(f.globalAlpha=.28,_r(f,x,c,{flip:r,height:u,left:0,scale:o,top:0,width:d}),f.globalAlpha=1),_r(f,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,c,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:l})}s(Si,"SpriteFrameCanvas");function ZK({scale:e,setZoom:t}){return m("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(bd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(gd(e)),"onClick"),type:"button",children:"+"})]})}s(ZK,
"ZoomControl");function q0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:c,working:l,zoomable:d}){let u=I(null);return _(()=>{let p=c.current;if(!p||!d)return;let f=s(h=>{h.preventDefault(),
i(h.deltaY<0?gd(o):bd(o))},"onWheel");return p.addEventListener("wheel",f,{passive:!1}),()=>p.removeEventListener("wheel",f)},[d,o]),m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let f=c.current;p.button!==0||!f||f.scrollWidth<=f.clientWidth&&f.scrollHeight<=f.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:f.scrollLeft,top:f.scrollTop},
f.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let f=c.current;u.current&&f&&(f.scrollLeft=u.current.left-(p.clientX-u.current.x),f.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:c,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(G,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(G,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(ZK,{scale:o,setZoom:i}):null,l?m("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Pe} is working on it`})]}):null]})}s(q0,"StageViewport");function fs(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([c])=>r(c.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(fs,"useInList");function XK({piece:e}){let{asset:t}=Yt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Mt(e.path)})}s(XK,"PieceName");function jf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(xi,{asset:e}):null})}s(jf,"PieceThumb");function eN({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,c]=fs();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(G,{name:r?"chevron-down":"chevron-right",size:12}):null,a(jf,{near:c||
t,piece:e}),c||t?a(XK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Mt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(eN,"P\
ieceRow");function tN({sprite:e,state:t,position:n}){let r=Ai(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,c=n===e.stateIndex;return m("button",{"aria-pressed":c,className:`cs-v-row sub${c?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Si,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(tN,"StateRow");function W0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,c])=>[a("small",{children:i},`h:${i}`),...c.flatMap(l=>{let d=l===t,u=d&&r?.states.length>1;return[a(
eN,{noted:!!n?.[l.path],on:d&&!u,onPick:o,piece:l,sprite:d?r:null},l.key),...u?r.states.map((p,f)=>a(tN,{position:f,sprite:r,state:p},`${l.key}:${f}`)):[]]})])})}s(W0,"PieceList");var qf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],nN=["all","new","noted"],rN=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],H0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),$0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function oN(e,t,n){let r=(e||[]).filter(o=>qf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(qf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(oN,"artFilters");function Y0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(Y0,"artMarks");function sN({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:rN.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,c]=r,l=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!l,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[c,a("i",
{children:l})]},i)})})}s(sN,"ArtRail");function V0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=fs(),c=Ze(ps),l=fd(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>c({assets:[l],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[m("span",{className:"cs-b-pm-pic",children:[i&&t?a(xi,{asset:l}):null,...Y0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(V0,"ArtTile");function iN({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let c=Ai(e,hd(e)[0]),l=c?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return m("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&l.length?a(Si,{colors:r,
flip:c.flip,image:n,scale:d,sprite:t,tiles:l[o%l.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(iN,"StateTile");function aN({asset:e,awake:t}){let n=Ze(ps),r=fd(e),
[o,i]=R(t);t&&!o&&i(!0);let c=pd(o?e.path:null,e.modifiedAt),{asset:l}=Yt(t?r.path:null,r.version),d=ds(l?.dataUrl,l),u=c?.sprite??null,p=he(()=>md(Jc(u)),[u]),f=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),h=_f(f,bi(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(iN,{colors:c?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},x)):a(V0,{asset:e,awake:t})})}s(aN,"SpriteSet");function lN({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=fs();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[m("b",{children:[a("span",{children:e.name},"name"),...Y0({fresh:n,noted:r})]},"name"),i?a(aN,{asset:e,awake:t},"states"):null]})}s(lN,"SpriteRow");function Q0({game:e,notes:t,
since:n}){let r=yi(e?.id,e?.sourceDigest),[o,i]=R("all"),[c,l]=fs(()=>null),d=I(null),u=oN(r,t,n),p=new Set(u.new.map(h=>h.path)),f=s(h=>({asset:h,awake:l,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:c,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?m("div",{className:"cs-b-pm-art",children:[a(sN,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:qf.
flatMap(([h,g])=>{let x=u[o].filter(y=>y.kind===h);return x.length?[nN.includes(o)?a("small",{children:g},`h:${h}`):null,...x.map(y=>a(h==="sprite"?lN:V0,f(y),y.path))]:[]})})]}):null]})}s(Q0,"ArtCard");function J0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(J0,"Screen");function tr(e,t=!1){return!!(e?.webExport&&Ul(e)||t&&e?.rom)}s(tr,"canPlayInBuild");function cN({game:e}){let[t,n]=gr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(J0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(cN,"PlayScreen");function ms({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(cN,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(ms,"PlayCard");var dN={done:"Done",now:"Building",next:"Next"};function uN(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Zt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(uN,"doing");function pN({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Vo,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[tr(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(no,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(pN,"Ready");function Z0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:c}){let l=e.tasks,
d=l.filter(u=>u.state==="done").length;return!n&&o&&l.length&&d===l.length?a(pN,{ctx:r,game:o,hardwareOn:i,onPlay:c}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),l.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${l.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${l.length?Math.max(6,Math.round(100*(d+.5)/l.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:l.map((u,p)=>m("li",{className:u.state,
children:[m("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:uN(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(G,{name:"check",
size:12}):null,a("em",{children:dN[u.state]})]},p))})]})}s(Z0,"BuildProgress");var fN={...la,"D-pad":["←","↑","↓","→"]},mN="ABCDEFGHIJKL",X0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),ev=s((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function hN({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:X0(fN[t.button]??[])}),a("td",{children:X0([t.button])})]},n)),m("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(hN,"Controls");function gN({brief:e}){return m(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),ev("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?ev("Controls",a(hN,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(gN,"BriefCard");function bN({stage:e,option:t}){return e==="cover"?a(jt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(bN,"Picture");function xN({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:Eo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,c)=>m(o?"button":"div",{"aria-pressed":o?n===c:void 0,className:`cs-b-pm-shot${o&&n===c?
" pick":""}`,onClick:o?()=>r(c):void 0,type:o?"button":void 0,children:[a(bN,{option:i,stage:e}),m("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:mN[c]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},c))})]})}s(xN,"OptionsCard");function yN({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Eo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>m("li",{children:[a("i",{}),Eo[o]]},o))}),m("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(yN,"SkipDialog");function tv({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,c]=R(!1),l=e.shown,d=e.all.slice(e.all.indexOf(l)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Eo[l]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>c(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(yN,{onCancel:s(()=>c(!1),"onCancel"),onSkip:s(()=>{c(!1),r(
!0)},"onSkip"),rest:d,stage:l}):null]})}s(tv,"ReviewBar");function Wf({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Wf,"LevelCard");function nv({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let c=e.
shown,l=e.cards[c]??{};return c==="brief"?l.title?a(gN,{brief:l}):null:c==="art"?a(Q0,{game:t,notes:o,since:i}):c==="level"?l.tuning?.length?a(Wf,{tuning:l.tuning}):null:l.options?.length?a(xN,{onPick:wi.
includes(c)?r:null,options:l.options,pick:n,stage:c}):null}s(nv,"StageCard");function rv({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(rv,"PlanTail");var vN=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function ov({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),c=I(null),l=n===e.length-1;_(()=>{c.current?.focus()},[n]);let d=s(u=>{let p=o.map((f,h)=>h===n?u:f);i(
p),l?t(vN(e,p)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,f)=>f===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:c,rows:3,value:o[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:l?"Send":"Next"})]})]})}s(ov,"QuestionForm");function wN(e,t,n){let r=wi.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${Eo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${rd}${o}. Skip the rest of the reviews and build the\
 game.`:`${rd}${o}.`}s(wN,"approvalMessage");var kN=150;function AN(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,c=he(()=>({key:i,seq:0}),[i]),l=I(null);de(()=>(l.current=c,()=>{l.current=null}),
[c]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(l.current!==c)return Promise.resolve();let f=++c.seq;return i?Qn({action:"plan",...JSON.parse(i)}).then(h=>{if(l.current!==c||f!==c.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let f=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!f){p();return}let h=setTimeout(()=>{p()},kN);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(AN,"usePlan");function sv({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:c,onLibraryChanged:l,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[f,h]=AN(u,p,u&&p?r?.items?.length??0:0),[g,x]=R(!1),[y,b]=R(
null),[C,v]=R({}),A=f?.shown??null;_(()=>{b(null),v({})},[A]),_(()=>{u&&!p&&l()},[p]);let k=f,w=k&&wi.includes(A)?k.cards[A]?.options??[]:[],S=!!(k&&A)&&!p,N=Object.keys(C).length,E=S&&A==="art",K=S&&
A==="level"?k.cards.level?.tuning??[]:null,M=he(()=>K?.length?a(Wf,{tuning:K}):null,[K]),F=k&&S&&!k.building?$0(r?.items):null,P=he(()=>{if(!k)return null;let U=null;return k.building?U=a(Z0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):S&&!(c&&K?.length)&&(U=a(nv,{game:t,notes:C,onPick:b,pick:y,plan:k,since:F})),U?a(rv,{children:U},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,S,c,K,C,y,F,A]),B=he(()=>({aside:M,tail:P}),[M,P]);if(!k)return null;let T=s(async U=>{let O=await Qn({action:"approve",...u,pick:y,rest:U,review:k.review,stage:A}).catch(()=>null);O?.ok?o(wN(k,y,U)):
L.notify({kind:"error",message:O?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(ov,{onSend:s(U=>{o(U)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:E?C:null,onNotes:E?v:null,placeholder:S?"Or say what to change…":null,review:S?a(tv,{notes:N,onApprove:s(U=>{T(U)},"onApprove"),onNotes:s(()=>{o(H0(C)),v({})},"onNotes"),plan:k,ready:!w.
length||y!=null}):null,sheet:a(c0,{plan:k}),track:a(l0,{onWork:s(()=>x(!g),"onWork"),plan:k,work:g}),quiet:!g,view:B}}s(sv,"usePlanSession");var SN={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Hf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Hf,"targetKind");function xd(e,t){let n=Hf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":SN[n]??"Part of the screen"}s(xd,"targetLabel");function iv(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(iv,"targetRect");function av(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Ge((o,i)=>n(c=>({...c,[o]:i})),[]),start:s(()=>e.send(kt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(kt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,c)=>e.send(kt.MARK_COLOR,{id:o,index:i,value:c}),"setColor"),remove:s(o=>e.send(kt.MARK_REMOVE,{id:o}),"remove")}}s(av,"useA\
nnotate");function lv(e){let t=iv(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(lv,"markPosition");function EN(e,t,n){let r=(e.colors??[]).some((i,c)=>i!==e.original?.[c]);return[`Marked ${e.
n}: ${e.name} (${Hf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(EN,"markDetail");async function cv({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:c,defer:l}){if(!i())return;let d=await e.takeMarks();if(!c())return;if(!d){L.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(c()&&(i()&&(u??=await mr(t,d.image)),!!c())){if(!i()){l(p);return}CN({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(cv,"sendMarks");function CN({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:c}=o,l=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${l}:${p.n}`,path:i??"",name:`${p.n} · ${xd(p.
name,p.role)}`,image:p.image,detail:EN(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Xc(e,d,u),c&&L.notify({kind:"warning",message:`The frame was not saved: ${c}`})}s(CN,"attachMarks");function $f({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[c,l]=R(!1),d=I(null),u=I(null),p=s((f=!0)=>{l(!1),f&&u.current?.focus()},"close");return wr(c,d,()=>l(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{c&&d.current?.querySelector(Zs)?.focus()},[c]),m("span",{className:"cs-ip-menu",ref:d,children:[m("button",{"aria-expanded":c,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>l(!c),"onClick"),ref:u,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),c?a("div",{className:"cs-ip-pop",
onKeyDown:s(f=>f.key==="Tab"?p(!1):rc(f,f.currentTarget,Zs),"onKeyDown"),role:"menu",children:r.map(f=>m("button",{"aria-checked":f.checked??void 0,className:"cs-ip-pop-row",disabled:f.disabled,onClick:s(
()=>{p(),o(f.id)},"onClick"),role:f.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[f.swatch?a("i",{className:"cs-ip-swatch",style:{background:f.swatch}}):f.icon?a(G,{name:f.icon,size:13}):
null,a("span",{children:f.label}),f.checked?a(G,{name:"check",size:12}):null]},f.id))}):null]})}s($f,"BarMenu");function nr({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:c=!1,local:l=!1}){return m("button",{"aria-label":t,"aria-pressed":o,"data-player-local":l||void 0,className:`cs-ip-bt\
n${c?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(nr,"BarButton");function dv({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:c,frame:l,ready:d,onAsk:u,onAnnotate:p,onShot:f,onMore:h,onFull:g,onClose:x}){let y=o.find(b=>b.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!l.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
$f,{icon:"symbol-color",items:o.map(b=>({id:b.id,label:b.name,swatch:b.swatch,checked:b.id===y.id})),label:"Chromatic finish",onPick:s(b=>r({finish:b}),"onPick"),text:y.name}):null,a(nr,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(nr,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Pe}`,onClick:p}),a(nr,{disabled:!d,icon:l.muted?"mute":"unmute",label:l.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>l.press(
"sound"),"onClick")}),a(nr,{disabled:!d,icon:l.paused?"play":"debug-pause",label:l.paused?"Resume":"Pause",local:!0,onClick:s(()=>l.press("play"),"onClick")}),a(nr,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:f}),a($f,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Zr.map(b=>({id:b,checked:n.scale===b,disabled:!c.includes(b),label:Gl(b)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Pe}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:l.recording?"debug-stop":"record",label:l.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(b=>{Zr.includes(b)?r({scale:b}):b==="ask"?u():h(b)},"onPick")}),a(nr,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(nr,{icon:"close",label:"\
Close the game",local:!0,onClick:x})]})}s(dv,"ControlBar");function uv({title:e,count:t,busy:n,onCancel:r,onDone:o}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(nr,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(nr,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(uv,"AnnotateBar");function KN({mark:e,onColor:t}){let n=I(null),r=s((i,c)=>{let l=n.current===null;n.current={index:i,value:c},l&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,c)=>i!==e.original?.[c]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,c)=>m("label",{className:i!==
e.original?.[c]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${c+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${c+1}`,onChange:s(l=>r(c,l.target.value),
"onChange"),type:"color",value:i})]},c)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,c)=>i!==e.original[c]&&t(e.id,c,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(KN,"Colors");function NN({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:xd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:lv(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(KN,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(c=>n(e.id,c.target.value),"onChange"),onKeyDown:s(c=>{c.stopPropagation(),
c.key==="Escape"&&!c.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(NN,"MarkCard");function pv({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(NN,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Pe}. Change its colours here to try them on the frozen frame.`})]})}s(
pv,"AnnotatePanel");var RN=12,fv=s(e=>String(e).trim().toLowerCase(),"keyOf"),BN={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},mv={failed:0,untested:1,review:1,todo:2};function MN(e){
let t=s((o,i)=>(o??[]).map(c=>({key:fv(c),text:c,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${fv(o.id)}`,text:Ka(o),state:BN[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>mv[o.state]-mv[i.state])}s(MN,"reportChecks");var Yf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function hv(e,t,n={}){
let r=n[t]??Yf(),o=[],i=new Set;for(let[c,l]of Object.entries(n))if(!(Number(c)>=t))for(let[d,u]of Object.entries(l.reported??{}))!Object.entries(n).some(([f,h])=>Number(f)>=Number(c)&&Number(f)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(c)}));for(let c of MN(e)){if(i.has(c.key))continue;i.add(c.key);let l=r.ticks[c.
key]?"done":r.reported[c.key]?"reported":c.state;o.push({key:c.key,text:c.text,state:l})}return o}s(hv,"checklist");function gv(e,t,n,r){let o=e[t]??Yf(),i={...o.ticks};return r?i[n]=!0:delete i[n],xv(
{...e,[t]:{...o,ticks:i}})}s(gv,"withTick");function bv(e,t,n,r){let o=e[t]??Yf(),i={...o.ticks};return delete i[n],xv({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(bv,"withReport");function xv(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,RN).map(n=>[n,e[n]]))}s(xv,"trim");function yv(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(yv,"promptFor");function vv(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:c,pin:l},d)=>{let u=l?" (pin at x="+l.x+", y="+l.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+c.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(vv,"messageFor");var wv="playtest",PN=40,kv=s(e=>{let t=e.storage.get(wv,null);return t&&typeof t=="object"?t:{}},"readAll"),Or=new Map,Vf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function Av(e,t,n){for(let[
r,o]of[...Or]){let[i,c,l,d,u]=JSON.parse(r);i!==e||c!==t||l!==null||(Or.delete(r),Or.set(Vf(e,t,n,d,u),o))}}s(Av,"bindPlaytest");function TN(e){let t=Or.get(e)??ye({entries:[],sending:!1});return Or.delete(
e),Or.set(e,t),Or.size>6&&Or.delete(Or.keys().next().value),t}s(TN,"sessionFor");function _N(e,t,n,r){let o=kv(e),i=o[t]??{};for(let{item:l,outcome:d}of r)!l||!d||(i=d==="works"?gv(i,n,l.key,!0):bv(i,
n,l.key,l.text));let c=Object.entries(o).filter(([l])=>l!==t);e.storage.set(wv,Object.fromEntries([...c.slice(-(PN-1)),[t,i]]))}s(_N,"remember");function Sv({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:c,frameRef:l}){let[d]=R(()=>TN(o)),{entries:u,sending:p}=se(d),f=I(!1);_(()=>(f.current=!0,()=>{f.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=kv(e)[t.id],
x=he(()=>hv(r,n,n?g:{}),[r,n,g]),y=x.filter(v=>["fixed","failed","untested","review"].includes(v.state)),b=s((v,A)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);A?w.set(v,A):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),C=s(async()=>{if(!c()||d.get().sending||!h.length)return!1;let v=l.current,A=s(()=>f.current&&v&&l.current===v&&c(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[N,E]of h.entries()){if(!E.image)continue;if(!A())return!1;let{path:K,failure:M}=await mr(t,E.image);if(!K)return L.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let F="F\
rame "+(N+1);k.push({path:K,name:F,image:E.image,detail:F+" for item "+(N+1)+": "+K})}if(!A())return!1;let w=vv(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&_N(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:C}}s(Sv,"usePlaytest");var qa=s((e,t)=>({x:Math.max(0,Math.min($o-1,Math.floor(e))),y:Math.max(0,Math.min(Rn-1,Math.floor(t)))}),"position");function Qf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
$o*100+"%",top:(e.y+.5)/Rn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Qf,"Pin");function Ev({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:s(l=>{if(l.key==="Escape"&&t(),!l.key.startsWith("Arrow"))return;l.preventDefault();let{x:d,y:u}=n??qa(80,72);r(qa(d+(l.key==="ArrowRight")-(l.key==="Ar\
rowLeft"),u+(l.key==="ArrowDown")-(l.key==="ArrowUp")))},"move"),children:[m("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(l=>{let d=l.currentTarget.getBoundingClientRect();
r(l.detail===0?n??qa(80,72):qa($o*(l.clientX-d.left)/d.width,Rn*(l.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Qf,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:qa(80,72)),children:[a(G,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(Ev,"PinEditor");var rr={key:null,text:"Report issue"},Cv={text:"",image:"",pin:null},IN=s(e=>e.state!=="done"&&e.state!=="reported","available");function Kv({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Qf,{point:e.pin})]}):null}s(Kv,"Thumbnail");function DN({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return m(We,{children:[a("div",{className:"\
cs-pt-list",children:e.map(c=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(Kv,{answer:c}),m("div",{className:"cs-grow",children:[a("b",{children:c.question}),a("div",{children:c.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+c.question,onClick:()=>t(c.item??rr),children:a(G,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+c.question,onClick:()=>n(c),children:a(G,{name:"trash",size:14})})]},c.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(G,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(G,{name:"send",size:14}),
"Send feedback"]})]})]})}s(DN,"Review");function ON({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(IN(i)?i.
state==="todo"?1:0:2)===r);return o.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(G,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(ON,"CheckList");function Nv(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:c,open:l,setOpen:d,frameRef:u,enabled:p}=e,{answers:f,
drafts:h,items:g,pending:x,update:y,send:b,sending:C}=Sv(e),[v,A]=R("question"),[k,w]=R(null),[S,N]=R(!1),E=I(null),[K,M]=R(!1),F=I(null),P=I(null),B=x.filter(re=>!h.get(re.key)?.text.trim()),T=k??B[0]??
x[0]??rr,U=T===rr,O=h.get(T.key)??Cv,D=U?{text:rr.text,replies:[]}:yv(T,o),W=v==="review"&&f.length>0,H=v==="list"||!W&&!k&&!x.length&&g.length>0,q=x.findIndex(re=>re.key===T.key),ce=!S&&!U&&x.slice(q+
1).find(re=>!h.get(re.key)?.text.trim()),Y=f.length,V=C||K,ne=l&&U&&!H&&!W;de(()=>{ne&&(E.current=h.get(null))},[ne]);let ee=s((re,ae=!1)=>{w(re),N(ae),A("question"),d(!0)},"select"),te=s(()=>{A("revi\
ew"),d(!0)},"showReview"),me=s(re=>{w(T);let ae={item:U?null:T,question:D.text,...O,...re},xe=ae.choice==="Other"?"":ae.choice;ae.text=[xe,ae.note?.trim()].filter(Boolean).join(" · "),y(T.key,ae)},"c\
hange"),le=s(()=>{ce?ee(ce):Y?te():(w(null),d(!1))},"next"),z=s(async(re,ae=T)=>{let xe=u.current,Ue=h.get(ae.key);M(!0);try{let Qe=re&&Ue?.image||await t.snap();if(!xe||u.current!==xe)return;if(!Qe){
L.notify({kind:"warning",message:"The game frame could not be captured."});return}let Oe=s(Ie=>y(ae.key,{...Cv,item:ae===rr?null:ae,question:ae===rr?rr.text:D.text,...Ue,image:Qe,pin:Ie}),"apply");w(ae),
re?c({image:Qe,pin:Ue?.pin,apply:Oe}):Oe(null)}finally{M(!1)}},"capture"),J=s(()=>{ee(rr),n&&!h.get(null)?.image&&z(!1,rr)},"reportIssue"),oe=s(()=>{y(null,E.current),w(null),S?te():d(!1)},"cancelIssu\
e"),Re=s(async()=>{await b()&&(w(null),A("question"),d(!1))},"submit");_(()=>{if(!l||!P.current)return;let re=P.current,ae=re.closest(".cs-ip"),xe=re.closest(".cs-b-tx"),Ue=ae.offsetHeight;return Bt(Qe=>{
let Oe=ae.offsetHeight-Ue;if(Ue=ae.offsetHeight,!Qe.some(Ie=>Ie.target===re)){if(Oe<=0)return;let Ie=re.getBoundingClientRect(),ie=xe.getBoundingClientRect();if(Ie.top-Oe>=ie.bottom||Ie.bottom-Oe<=ie.
top)return}re.scrollIntoView?.({block:"nearest"})},re,ae)},[l]);let Be=U||O.choice==="Other"||O.addNote||O.image||S;_(()=>{l&&Be&&!V&&!W&&!H&&F.current?.focus()},[l,Be,V,W,H,T.key]);let He=Y?m("button",
{type:"button",className:"cs-b-link",onClick:te,children:[a(G,{name:"note",size:14})," Review (",Y,")"]}):null;if(!l)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ee(null),children:[a(G,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),He,m("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:J,children:[a(G,{name:"flag",size:14}),"Report issue"]})]});
let ge=s(()=>{B.length?ee(B[0]):g.length?A("list"):d(!1)},"back"),pe=s(re=>{y(re.item?.key??null,null),Y===1&&ee(re.item??rr)},"remove");return m("fieldset",{ref:P,className:"cs-pt-panel",disabled:V,"\
aria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:W?"Review feedback":H?"All checks":U?"Report issue":"Playtest"}),W&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!H&&!W&&q>=0?m("span",{className:"cs-pt-progress",children:[q+1," of ",x.length]}):null,a("span",{className:"cs-grow"}),!W&&!H&&g.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,W?null:He,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(G,{name:"\
chevron-down",size:14})})]}),W?a(DN,{answers:f,edit:re=>ee(re,!0),remove:pe,send:Re,enabled:p,back:ge}):H?a(ON,{items:g,choose:re=>ee(re)}):m(We,{children:[U?null:m(We,{children:[a("div",{className:"c\
s-pt-question",children:D.text}),a("div",{className:"cs-pt-row",children:[...D.replies,"Other"].map((re,ae)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":O.choice===re,onClick:()=>me(
{choice:re,outcome:re==="Other"?null:ae===0?"works":"issue"}),children:re},re))})]}),Be?m("div",{className:"cs-pt-entry",children:[a(Kv,{answer:O}),a("textarea",{ref:F,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:O.note??"",onChange:re=>me({note:re.target.value,addNote:!0})}),O.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>me({image:"",pin:null}),children:a(G,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
z(!0)},children:[a(G,{name:"location",size:14}),O.pin?"Edit pin":"Pinpoint"]}),O.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{z(!1)},
children:a(G,{name:"device-camera",size:14})}),!Be&&O.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>me({addNote:!0}),children:[a(G,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),U?a("button",{type:"button",className:"cs-ip-btn",onClick:oe,children:"Cancel"}):O.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:le,children:"Skip"}),O.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:le,children:[ce?"Save & next":"Review",a(
G,{name:"arrow-right",size:14})]}):null]})]})]})}s(Nv,"PlaytestPanel");var GN=["Left","Up","Down","Right"],LN=["A","B","Start","Select"];function FN(e,t){let n=new Map(Object.entries(e??{}).filter(([,c])=>typeof c=="string"&&c.trim()).map(([c,l])=>[c.toLowerCase().trim(),
l.trim().charAt(0).toUpperCase()+l.trim().slice(1)])),r=s(c=>n.get(c.toLowerCase()),"action"),o=new Map;for(let c of GN){if(!t[c].length)continue;let l=r(c)||r("D-pad");o.has(l)||o.set(l,[]),o.get(l).
push(c)}return[...[...o].flatMap(([c,l])=>l.every(u=>t[u].join()===la[u].join())?{label:c,button:l.length===4?"D-pad":l.join(" / "),keys:[0,1].map(u=>l.map(p=>t[p][u])),pad:l.length===4}:l.map(u=>({label:c,
button:u,keys:[t[u]]}))),...LN.filter(c=>t[c].length).map(c=>({button:c.length===1?c+" button":c,label:r(c),keys:[t[c]]}))]}s(FN,"rows");function Rv({controls:e,bindings:t=la,frameRef:n,active:r,stacked:o}){
let[i,c]=R([]);return _(()=>{if(!r){c([]);return}let l=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===$t.KEYS&&Array.isArray(u.keys)&&c(u.keys.slice(0,12)),u?.cs===
$t.LISTENING&&c([])},"listen");return window.addEventListener("message",l),()=>window.removeEventListener("message",l)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(G,{name:"record-keys",size:16}),"PC controls"]}),FN(e,t).map(({label:l,button:d,keys:u,pad:p})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[o?d:l||d,!o&&l&&l!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(f=>a("div",{className:p?
"cs-pc-pad":"",children:f.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},f[0]))}),o&&l&&l!==d?a("div",{className:"cs-pc-action",children:l}):null]},d))]})})}s(Rv,"PcControls");async function zN({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:c}=await mr(e,n);o()&&(i?Xc(t,[{key:i,path:i,name:"this frame"}],r):(ni(t,r),L.notify({kind:"w\
arning",message:`The screenshot was not saved: ${c}`})))}s(zN,"attachFrame");async function Bv({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await zN({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(Bv,"askAboutMoment");var UN=300,jN=220,Mv=176,Jf=16,qN=40,WN=760,HN=.74;function $N(e,t,n){let[r,o]=R({width:0,height:Rn});return de(()=>{let i=e.current,c=i?.parentElement,l=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!c||!l||!d)return;let u=s(()=>{let f=Math.round(window.innerHeight*(t?.38:HN));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,c.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),x=l.clientHeight-g-h-2*Jf-qN,y=Math.min(f,3*Rn);f=Math.max(y,Math.min(x,4*Rn))}o({width:i.clientWidth,height:f})},"measure"),p=Bt(u,i,c,l);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s($N,"useRoom");function YN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(YN,"useFullScreen");function Ei({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:c,onSend:l,
onClose:d,onFrame:u}){let p=`build:${t.id}`,f=se(Ht),h=f===p,g=Ze(El);_(()=>{(f===null||f==="page")&&Ut(p)},[f,p]),_(()=>()=>wn(p),[p]);let[x,y]=R(0),[b,C]=ta(e),v=g(),A=Ze(Ws)&&v,{key:k,actionsReady:w,
canUseBackend:S}=Ze(xr),{player:N,opened:E}=Jo({scope:"build",id:t.id,reload:x,game:t,queryFn:Cl(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:k}),K=I(null),M=I(null),F=Ge(ve=>{M.current=ve,u(ve)},
[u]),P=I(null),B=`${E}:${N.data?.buildId??N.data?.romSha256}`,T=h&&N.data?.url?`${B}:${N.data.url}`:null,U=I([]);_(()=>{let ve=U.current.filter(Ye=>Ye.frame===M.current);if(U.current=A?[]:ve,A)for(let Ye of ve)
Ye.submit()},[T,A]);let[O,D]=R(null),W=O&&O.frame===T&&h?O:null,H=Hn({ctx:e,frameKey:T,frameRef:M,scopeRef:K,visible:h&&!W}),q=av(H),{aside:ce}=Ze(vi),[Y,V]=R(()=>!ce&&b.panel),[ne,ee]=R(!1),te=Y&&!W&&
!q.active,me=$N(K,te,b.view),le=YN(P),z=!!ce&&!q.active&&!Y,J=me.width<(q.active?WN:Mv+320+2*Jf),oe=Vf(k,t.id,n,i?.n,N.data?.buildId??N.data?.romSha256),Re=I(b.panel);_(()=>{Re.current!==b.panel&&(Re.
current=b.panel,V(b.panel))},[b.panel]),_(()=>D(null),[T,oe]),_(()=>{if(!q.active)return;let ve=s(Ye=>{Ye.key==="Escape"&&!Ye.target?.closest?.("textarea, input")&&q.cancel()},"escape");return window.
addEventListener("keydown",ve),()=>window.removeEventListener("keydown",ve)},[q.active]);let Be=N.data?.skins??[],He=I(null),ge=s(ve=>Be.some(Ye=>Ye.id===ve),"has"),pe=He.current?.frame===T?He.current.
id:null,re=ge(b.finish)?b.finish:pe??N.data?.skin??"";ge(re)&&(He.current={frame:T,id:re});let ae=he(()=>`view=${b.view}&color=${re}`,[T]),xe=!!N.data?.url&&H.frame.ready,Ue=t.state==="ready"&&t.rom?.
sha256&&t.rom.sha256===N.data?.romSha256&&jl(t)===(N.data.buildId??N.data.romSha256),Qe=h&&xe&&w&&A&&!H.frame.paused&&!W&&!q.active,Oe=se(hr)[t.id],ie=c?.gameId===t.id&&c.at===t.presentedAt&&(!Oe||Oe.
t===c.at)&&Ue&&t.imageVersion!==void 0?t:null,Ne=fn(ie,Qe),Fe=ia({ctx:e,frameKey:T,frameRef:M,snap:H.snap,canUseBackend:S,gameId:Ne&&!Ne.thumb?ie.id:null,playing:Qe}),Me=s(()=>{H.send(kt.VIEW,{view:b.
view}),H.send(kt.FINISH,{id:re})},"sync");_(()=>{xe&&Me()},[xe,b.view,re]);let $e=J?0:z?jN:q.active?UN:Mv,ft=le?{width:screen.width,height:screen.height}:{width:Math.max(160,me.width-$e-2*Jf),height:Math.
max(Rn,me.height)},be=xg(b.view,b.scale,ft);_(()=>{z&&K.current?.scrollIntoView?.({block:"end"})},[z,be.height]);let st={onAsk:s(()=>{Bv({bridge:H,game:t,stored:n,canUseBackend:S})},"onAsk"),onAnnotate:q.
start,onShot:s(()=>H.press("screenshot"),"onShot")},Ce=s(async()=>{let ve=M.current;if(ve){ee(!0);try{await cv({bridge:H,build:i?.n??null,game:t,notes:q.notes,stored:n,canUseBackend:S,sameFrame:s(()=>M.
current===ve,"sameFrame"),defer:s(Ye=>U.current.push({frame:ve,submit:Ye}),"defer")})}finally{ee(!1)}}},"done"),Kt=a(Rv,{controls:t.card?.controls,bindings:H.frame.buttons,frameRef:M,active:xe&&!W&&!H.
frame.paused,stacked:te&&!J},B),Nt=q.active?a(pv,{annotate:q,layout:J?"tabs":"side"}):z?m("div",{className:"cs-ip-aside",children:[Kt,ce]}):Kt,vt=N.data?.url&&a(Nv,{bridge:H,build:i?.n,canUseBackend:S,
ctx:e,enabled:A&&xe,frameRef:M,game:t,note:r,onSend:l,open:Y,ready:xe,report:o,sessionKey:oe,setOpen:V,onPin:s(ve=>D({...ve,frame:T}),"onPin")},oe),Je=q.active?a(uv,{busy:ne,count:q.marks.length,onCancel:q.
cancel,onDone:s(()=>{Ce()},"onDone"),title:t.title}):a(dv,{...st,fits:be.fits,finish:re,frame:H.frame,build:i?.n,onClose:d,onFull:s(()=>{P.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(
ve=>ve==="restart"?H.press("restart"):H.press("record-video"),"onMore"),prefs:b,ready:xe,setPrefs:C,skins:Be,title:t.title}),X=h?m("div",{className:W?"cs-ip-stage marking":"cs-ip-stage",children:[a(Pn,
{game:t,onRefresh:s(()=>y(ve=>ve+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:W?!0:void 0,ref:P,children:a("div",{className:"cs-ip-fit",
style:{width:`${be.width}px`,height:`${be.height}px`},children:a(Tn,{ctx:e,frameKey:B,frameRef:F,game:t,onLoad:Fe,player:N,query:ae,ready:xe,visible:!0})})}),W?a(Ev,{capture:W,cancel:s(()=>D(null),"ca\
ncel")}):null]}):a(br,{onBring:s(()=>Ut(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${J?" narrow":""}${te?" testing":""}`,ref:K,children:[
W?null:Je,m("div",{className:"cs-ip-body",children:[X,J?null:Nt]}),J?Nt:null,a("div",{hidden:!!(W||q.active||!h),children:vt})]})}s(Ei,"InlinePlayer");var VN=new Set(["project_create","project_create_blank","project_select"]);function Pv(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(VN.has(It(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(Pv,"rootOf");var yd=/\s*\((recommended|suggested)\)\s*$/i;function QN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[c,l]=R({}),[d,u]=R(!1),p=r.every(x=>o[x.qid]),f=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),h=I(null);_(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let C=Number(y.key),v=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(v?.choices)?v.choices:[];C>=1&&C<=A.length&&(y.preventDefault(),f(v.qid,A[C-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await af(e,t,o)}finally{u(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((x,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,C)=>{let v=yd.test(b),A=b.replace(yd,"");return m("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>f(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:C+1}),a("span",{className:"cs-grow",children:A}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let C=b.target.value;l(v=>({...v,[x.qid]:C})),f(x.qid,C.trim()?C:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:c[x.qid]??""})]},x.qid)),m("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Pe} is waiting for you`}),a(j,{onClick:s(()=>Xn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(QN,"BuildQuestions");function Tv({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Na[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Pe} needs your OK`:`${Pe} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{af(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Na[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>Xn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(QN,{item:t,stored:e})]})}s(Tv,"BuildPromptCard");function _v({chat:e,onStop:t}){let n=Bn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(f=>f.kind==="tools"&&f.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(f=>f.state==="running"):null,c=e.waiting||e.items.some(f=>(f.kind==="clarify"||f.kind==="approval")&&!f.answered),l=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return c?(d="wait",u=`${Pe} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Pe} is ${Zt(i)[0].replace(/^./,f=>f.toLowerCase())}`:e.activity==="writing"?`${Pe} is writing`:e.activity==="preparing"?`${Pe} is getting the next step ready`:`${Pe} is thinking`,
r>=(l?6e5:18e4)?(d="stuck",u=`${Pe} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop it."):r>=45e3?p=l?`Nothing new for ${Math.round(r/1e3)}s. That i\
s normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s ago`),!d&&(e.activity==="compacting"||r<45e3&&e.items.length)?null:
m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-pulse off":"cs-b-pulse"}),a("b",{children:u}),
p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:ra(n-e.turnStartedAt)}):null,d==="stuck"&&e.stored?a(j,{onClick:s(
()=>Xn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):null]})}s(_v,"BuildStatus");function Iv(e,t,n){return _(()=>{t&&n&&Vp(e,t)},[t,n,e.workspace]),(r,o,i,c)=>{let l=Ee.get()[t];return At()?!1:c?.onAccepted&&l?.runtime&&(ss(l)||l.busy&&!l.lost?.length)?Qb(e,t,r,i,c.onAccepted):t?Rr(
t,r,o,i,c):!1}}s(Iv,"useReplyQueue");function Dv(e){return e?.runtime&&dt()&&!e.opening&&!e.lost?.length&&!e.resuming&&!e.delivering&&e.outbox?.connection===Rt()&&!At()}s(Dv,"ready");function Zf(e,t){
return!e?.outbox?.rows.includes(t)||e.lost?.length?!1:e.busy?!t.retry:e.heldPick||e.queued?.length?!1:t.uncertain||t.retry&&ss(e)===t}s(Zf,"canSendNow");async function Ov(e,t){let n=Ee.get()[e];if(!Dv(
n)||!Zf(n,t))return;if(!n.busy)return Gv(e,t);let r={...t,uncertain:!0},o=n.outbox.rows.map(u=>u===t?r:u),i=n.items.length;if(!ho(e,o,u=>({...u,delivering:r})))return;let c;try{c=await ut("session.ste\
er",{session_id:n.runtime,text:fc(t.text,t.attachments)})}catch(u){["session_idle","stale_generation","execution_not_ready","unsupported_control"].includes(u?.data?.reason)&&(c={delivered:!1})}let l=Ee.
get()[e];if(l?.delivering!==r)return;let d=l.outbox.rows;if(c?.status==="queued"){if(l.openId!==n.openId)return vd(e,r,l.items);let u={...t,kind:"user",followup:!0,at:Date.now()},p=l.items.findIndex((h,g)=>g>=
i&&h.kind==="end"),f=[...l.items];f.splice(p<0?f.length:p,0,u),vd(e,r,f);return}else c?.delivered===!1?(ho(e,d.map(u=>u===r?{...t,uncertain:!1}:u)),L.notify({kind:"warning",message:"Could not send now\
. Message still queued."})):L.notify({kind:"warning",message:"Delivery unconfirmed. Check the conversation before retrying."});_e(e,u=>({...u,delivering:null}))}s(Ov,"sendQueued");function vd(e,t,n){let{
outbox:r}=Ee.get()[e],o=r.rows.filter(c=>c!==t),i=s(c=>({...c,items:n,delivering:c.delivering===t?null:c.delivering}),"finish");ho(e,o,i)||_e(e,c=>i({...c,outbox:{...r,rows:o}}))}s(vd,"finishDelivery");
async function Gv(e,t){let n=Ee.get()[e];if(n.heldPick||n.queued?.length)return;let r={...t,retry:!0,uncertain:!1},o=n.outbox.rows.map(l=>l===t?r:l);if(!ho(e,o,l=>({...l,delivering:r})))return;let i=await Rr(
e,t.text,t.text,t.attachments,{mustLand:!0,queuedReply:r}),c=Ee.get()[e];c?.delivering===r&&(i?vd(e,r,c.items):_e(e,l=>({...l,delivering:null})))}s(Gv,"deliver");function Lv(){let e=s(()=>{for(let r of Object.
keys(Ee.get())){let o=Ee.get()[r];if(!o.outbox?.rows.length||o.outbox.connection!==Rt())continue;let i=ss(o);if(i?.retry&&o.admissions?.includes(i.submission)){vd(r,i,o.items);continue}if(!Dv(o)||o.busy||
o.queued?.length||o.heldPick)continue;let[c]=oi(o);c&&Gv(r,c)}},"drain"),t=Ee.listen(e),n=Qs.listen(e);return()=>{t(),n()}}s(Lv,"watchQueue");function JN(e,t){return t.uncertain&&e.delivering!==t?"Delivery unconfirmed":t.retry?"Waiting for retry":e.lost?.length?"Waiting · sent when you continue":`Queued · ${Pe} reads this when it finishes`}
s(JN,"label");function Fv({chat:e,stored:t,item:n}){let r=es(),o=e.delivering===n,i=!!(r||e.delivering||!e.runtime||e.opening);return m("div",{className:"cs-b-user queued",children:[m("div",{className:"\
cs-b-qlabel",children:[a("span",{children:JN(e,n)}),Zf(e,n)&&a("button",{type:"button",disabled:i,onClick:()=>{Ov(t,n)},children:o?"Sending…":n.uncertain||n.retry?"Try again":"Send now"}),n.uncertain&&
!o&&a("button",{type:"button",disabled:i,onClick:()=>Xb(t,n),children:"Dismiss"})]}),n.attachments?.length>0&&a("div",{className:"cs-b-chips",children:n.attachments.map(c=>a(hi,{item:c},Jn(c)))}),a("s\
pan",{children:n.text})]})}s(Fv,"QueuedReply");var ZN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function zv(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(zv,"firstVisibleTurn");function Uv(e,t,n,r){if(!t)return null;
let o=null,i=0,c=null,l=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(ZN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(c=u,l=p.top)}return o?{node:o,offset:i-n}:c?{node:c,offset:l-n}:{node:t.node,offset:t.box.top-n}}s(Uv,"placeFromTurns");function jv(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Uv(r,zv(r,t),t,n)}s(jv,"readingPlace");var Wa=new Map;function qv(e,t,n){if(n)return Wa.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),c=zv(i,r);return e&&c?Wa.set(e,{turn:c.node.dataset.turn,into:r-c.box.top}):Wa.delete(e),Uv(i,c,r,o)}s(qv,"trackScrollPlace");function Xf(e,t,n){let r=t.findIndex(o=>o.key===Wa.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Xf,"placeLimit");function Wv(e,t){let n=Wa.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(Wv,"returnToPlace");function Hv(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(Hv,"firstSend");function $v(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s($v,"settleEntries");var XN={added:"+",changed:"~",removed:"−"};function Yv(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(fi(r)?r:mi(t,r));return o?{path:o,version:n,kind:Ir(o),step:e.text}:null}s(Yv,"changeImage");
function Vv(e,t){let n=sd(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Yv(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Lf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,c=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),l=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(f=>f.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Mt(p),unlisted:!0,image:Yv({asset:p,text:Mt(p)},t,l)}))],edited:c,primary:i}}s(Vv,"buildCardArt");function e2({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:c}){let l=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=oo(t?e:null,l),p=oo(e,d),f=Ze(hn),[h,g]=R(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=s(async()=>{g("busy");try{let A=await we(nh,{path:e,root:f,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");Yl(e,A.path),g("undone")}catch(A){g(null),
L.notify({kind:"error",message:`Could not undo ${y}: ${Ke(A).message}`})}},"undo"),C=s((A,k,w)=>a("button",{"aria-label":x?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(S=>i?.({path:e,version:w?d:l,kind:Ir(e),step:k},S.currentTarget),"onClick"),type:"button",children:a(So,{loaded:A})}),"side"),v=x&&r&&h!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[x?C(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,C(p.asset,x?"A\
fter":y,!0),x?null:a("span",{className:"cs-b-ba-cap",children:y}),v&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{b()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),v&&h==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>c?.(`I put back the earlier version of ${Mt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(e2,"BeforeAfter");function Qv({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:XN[e.kind]??"~"}),e.image?a(La,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(Qv,"ChangeRow");function t2({change:e,onOpen:t}){let{state:n}=oo(e.image.path,
e.image.version);return n==="none"?null:a(Qv,{change:e,onOpen:t})}s(t2,"UnlistedRow");function n2({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?t2:
Qv,{change:n,onOpen:t},r))})}s(n2,"ChangeList");function Jv({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}s(Jv,"Mark");function em({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>m("li",{children:[a(Jv,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(em,"Lines");function Ci({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(Ci,"Section");function Zv({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:c,at:l,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:f,onSend:h,playLabel:g}){let[x,y]=R(!1),b=o?.state==="failed",{changes:C,edited:v}=e,{tested:A,failed:k,untested:w}=nx(c),S=c?.notes??
[],N=c?.difficulty,E=i.unfinished,K=b?`Build #${o.n} didn’t finish`:c?.title??o?.title??(t?Mt(t):"Done"),M=c?.summary,F=[...new Set([t,...v])].filter(Boolean),P=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[S.length,"warning","warn",S.length===1?"note":"notes"]].filter(([O])=>O),B=M||C.length||P.length||N||E||n,T=F.map(O=>a(e2,
{actions:d&&!p,alone:!o&&O===t,from:i.startedAt,onOpen:f,onSend:h,path:O,to:i.endedAt},O)),U=u&&!b;return m("div",{className:b?"cs-b-bc bad":U?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
b?null:r,...U?T:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:U?K:void 0,children:K}),b?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,l?Gs(l):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,E?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),b&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...U?[]:T,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([O,D,W,H])=>m("li",{children:[a(Jv,{icon:D,tone:W}),a("b",{children:O}),a("span",{children:H})]},H))}):null,b&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Pe} to fix it`})}):null,B?m("button",{"aria-expanded":x,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!x),"onClick"),type:"button",children:["Details",a(G,{name:x?"chevron-down":"chevron-right",size:11})]}):null]}),x?m("div",{className:"cs-b-bc-details",children:[M?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:M}):null,E?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].
filter(Boolean).map((O,D)=>a("p",{children:O},D))]}):null,C.length?a(Ci,{heading:C.every(O=>O.kind==="added")?"Made":"Changed",wide:!0,children:a(n2,{changes:C,onOpen:f})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(Ci,{heading:"Play-tested",wide:!0,children:a(em,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(Ci,{heading:"Failed",wide:!0,children:a(em,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(Ci,{heading:"Not tested",children:a(em,{icon:"circle-large",lines:w,one:!0})}):null,S.length?a(Ci,{heading:"You might notice",children:S.map((O,D)=>a("p",{children:O},
D))}):null,N?a(Ci,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(Zv,"BuildCard");function Xv({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>ni(e,n),"onClick"),type:"button",children:n},n))})}s(Xv,"NextSteps");function ew({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),c=Math.min(n,e.length-1),l=e[c],{state:d}=Yt(l.path,l.version),u=c===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{c+1<e.length?r(c+1):i(!1)},350);return()=>clearTimeout(p)},[o,c,e.length,d]),m("div",{className:"cs-b-replay",children:[a(La,{asset:l,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${c+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:c+
1}),m("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(G,{name:o?"debug-pause":"play",size:12}),o?"Pause":c>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(ew,"FrameReplay");var r2="800px 0px",tw=new WeakMap;function o2(e,t){let n=e.closest(".cs-b-tx"),r=tw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let c of i)c.isIntersecting&&o.get(
c.target)?.()},{root:n,rootMargin:r2})},tw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(o2,"whenNear");function nw(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:o2(e.current,()=>n(!0)),[t]),[e,t]}s(nw,"useNearView");var tm=new Map;function rw(e,t){let[n,r]=R(()=>e!=null&&tm.has(e)?tm.get(e):t);return[n,s(i=>r(c=>{let l=typeof i=="function"?i(c):i;return e!=null&&tm.set(e,l),l}),"set")]}s(rw,"useKeptState");var s2=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function ow(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
s2()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(ow,"useFoldBody");var wd="cs-b-fold";function i2({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),c=I(""),l=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");de(()=>{
(!o||!e.startsWith(c.current))&&l(),c.current=e},[e]),de(()=>Bt(l,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(wd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(i2,"Thought");function kd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(G,{name:t?"thinking":"comment",size:12})}),t?a(i2,{text:e.text.trim()}):
a(Kn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(kd,"Said");function a2({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(yd,"")},r))}):null]})}s(a2,"Answered");function hs({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?ra(e-t):""}),n]})}s(hs,
"TraceRow");function l2({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(xi,{asset:n})},`${n.path}\
#${n.version}`))})}s(l2,"AssetStack");function Ha({parts:e,live:t,compacting:n=!1,startedAt:r,endedAt:o,status:i,root:c,onOpenAsset:l,foldKey:d=null,folded:u=!1}){let p=pl(),[f,h]=rw(d&&`fold:${d}`,null),
g=f?.live===t?f.shown:t&&!u,x=ow(g&&e.entries.length>0),y=I(null),b=I(!1);de(()=>{let M=y.current?.parentElement.nextElementSibling;!g&&b.current&&(b.current=!1,y.current.focus()),M&&(M.inert=!g)},[g]);
let C=e.steps.length,v=t?Date.now()-4e3:null,A=t?a("i",{className:"cs-b-spin"}):a(G,{name:i==="interrupted"?"debug-stop":i==="error"?"error":"check",size:12}),k=r&&o?Os(o-r):null,w=t?n?"Compacting con\
text…":e.running?Zt(e.running)[0]:"Working…":i==="interrupted"?"Stopped":null,S=C?`${C} ${C===1?"step":"steps"}`:t?null:e.entries.every(M=>M.type==="thought")?"Thought":"Activity",N=new Map;for(let M of e.
assets){let F=N.get(M.version)??[];F.push(M),N.set(M.version,F)}let E=sd(e,c),K=x.drawn?e.entries.map((M,F)=>M.type==="step"?a(hs,{at:M.tool.startedAt,since:r,children:a(us,{assets:N.get(M.tool.id)??[],
freshFrom:v,named:!0,onOpenAsset:l,tool:M.tool})},M.tool.id??`step${F}`):a(hs,{at:M.item.at,since:r,children:M.type==="asked"?a(a2,{item:M.item}):a(kd,{item:M.item,onOpenAsset:l,root:c,thought:M.type===
"thought"})},`${M.type}${F}`)):null;return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":g?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":g,title:g?
"Hide steps":"Show steps",className:"cs-b-wk-head",ref:y,onClick:s(()=>h({live:t,shown:!g}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${i??""}`,children:A}),w?a("b",{children:w}):
null,S?a("span",{children:S}):null,t?a("span",{className:"cs-b-dur",children:a(Ls,{since:r})}):k?a("span",{className:"cs-b-dur",children:k}):null,a(G,{name:g?"chevron-down":"chevron-right",size:12})]}),
E.length&&!g?m("button",{"aria-label":`See the ${E.length===1?"picture":`${E.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:s(M=>l?.(E[0],M.currentTarget),"onClick"),type:"butto\
n",children:[a(l2,{assets:E}),a("span",{children:`${E.length} ${E.length===1?"asset":"assets"}`})]}):null]}),x.drawn?a("div",{className:x.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":g?"true":
"false",onBlur:s(()=>b.current=!1,"onBlur"),onFocus:s(()=>b.current=!0,"onFocus"),onTransitionEnd:x.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:K})})}):null]})}
s(Ha,"Worked");function sw({user:e,notice:t=null,stored:n}){return e.notice?a(S0,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(hi,{item:r},Jn(r)))}):null,a("span",{children:e.text})]})}s(sw,"UserMessage");function c2({turn:e,live:t,compacting:n,turnStartedAt:r=null,previousModel:o=null,chatBusy:i,
latestBuild:c,build:l=null,game:d,root:u,ctx:p,stored:f,playerOpen:h,onPlay:g,onClosePlayer:x,onFrame:y,onOpenAsset:b,onSend:C,isLast:v,helpers:A=null,pickedHelper:k=null}){let w=A?.helpers??[],S=g0(za(
e,u),A?.stepIds??[]),N=w.filter(pe=>pe.status==="working"&&(pe.waited||!t)),E=e.user,K=S.end,M=K?.at??null,F=t||e.items.length>0,P=E?.at??K?.startedAt??null,B=Ze(nd),T=t||!B&&S.entries.length>0,U=K?.status===
"complete"&&l?.state==="failed"?"error":K?.status??null,O=S.report,D=!t&&(l||O),W=t?null:Vv(S,u),H=l?.state==="failed"?null:W?.primary,q=S.frames,ce=q.at(-1)??null,Y=[...S.assets];for(let pe of[...q,...Fa(
S.replies,u),...W?.changes.map(re=>re.image)??[]])pe&&!Y.some(re=>re.path===pe.path&&re.version===pe.version)&&Y.push(pe);let V=I(null);V.current=Y;let ne=Ge((pe,re)=>{let ae=V.current,xe=ae.findIndex(
Ue=>Ue.path===pe.path&&Ue.version===pe.version);xe===-1?b([...ae,pe],ae.length,re):b(ae,xe,re)},[b]),ee=h&&!i,[te,me]=nw(),le=!t&&l?.state!=="failed"&&!H&&ce?a(ew,{frames:q,onOpen:ne}):null,z=H?l?[]:[
H]:le?q.map(pe=>pe.path):[],J=null,oe=null;c&&d&&(i?oe=D?a("span",{children:`Playable again when ${Pe} finishes`}):null:ee?J=a(Ei,{onSend:C,build:l,ctx:p,game:d,note:S.note,onClose:x,onFrame:y,report:O,
stored:f,delivery:S.unfinished?null:S.delivery},`player:${d.id}`):tr(d)?J=a(ms,{game:d,onPlay:g,state:"ready"}):J=a(ms,{game:d,state:"unplayable"}));let Re=ee||D||H?null:J,Be=D||H?a(Zv,{art:W,primary:H,
replay:le,play:ee?null:J,at:M,build:l,chatBusy:i,isLast:v,line:!!l&&!c,onOpenAsset:ne,onSend:C,parts:{...S,startedAt:P??null,endedAt:K?.at??null},playLabel:oe,report:O}):le,He=S.outro.map((pe,re)=>a(Kn,
{item:pe,featuredPaths:z,onOpenAsset:ne,root:u},`o${re}`)),ge=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:te,children:[E?a(sw,{notice:A?.notice,stored:f,user:E}):null,
...e.items.filter(pe=>pe.kind==="user"&&pe.followup).map((pe,re)=>a(sw,{user:pe},pe.submission??`followup${re}`)),F?m("div",{className:"cs-b-her",children:[E?.model&&o&&(E.model!==o.model||(E.effort??
"")!==(o.effort??""))?a("div",{className:"cs-b-who",children:`${wt(E.model).name}${E.effort?` · ${Uo(E.effort)}`:""}`}):null,...S.intro.map((pe,re)=>a(Kn,{item:pe,featuredPaths:z,onOpenAsset:ne,root:u},
`i${re}`)),T?a(Ha,{compacting:n,endedAt:K?.at??null,folded:B,foldKey:f&&`${f}:${e.key}`,live:t,onOpenAsset:ne,parts:S,root:u,startedAt:P??r??(t?Date.now():null),status:U},"worked"):null,w.length?a(A0,
{helpers:w,picked:k,stored:f},"helpers"):null,N.length?a(E0,{helpers:N,stored:f},"waiting"):null,...He,Be,ee?J:null,Re&&S.note?m("div",{className:"cs-b-bc",children:[Re,a("div",{className:"cs-b-bc-inf\
o",children:a("p",{className:"cs-b-bc-note",children:S.note})})]}):Re,...S.errors.map((pe,re)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),
a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:pe.text}),v&&!i&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(
pe.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>L.navigate(Yr(/api key/i.test(pe.text)?"keys":"accounts",void 0,cn())),"onClick"),children:"Reconnect provider"}),v&&!i&&pe.resend?a("div",{className:"\
cs-row",children:a(j,{onClick:s(()=>C(pe.resend.text,pe.resend.shown,pe.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${re}`)),S.buildFailed&&!t&&!D?
m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:S.buildFailed}),
v&&!i?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>C("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Pe} to fix it`})}):null]}):null,
K?.status==="interrupted"&&v&&!i?m("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>C("Please c\
arry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,v&&!i&&!t?a(Xv,{stored:f,suggestions:O?.suggestions}):null]}):null]});return a(ap.Provider,{value:!me,
children:ge})}s(c2,"TurnView");var d2=s((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),iw=$r(c2,(e,t)=>d2(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.compacting===
t.compacting&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&
e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.
onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ki=40,aw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function lw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:c,onClosePlayer:l,onFrame:d,onSend:u,empty:p,focusTurn:f=null,
onFocusHandled:h}){let g=Ze(vi),x=t?.items??[],y=!!t?.busy,b=he(()=>Dr(x,y),[x,y]),C=I(new Map),v=he(()=>{let z=new Map;for(let J of od(b)){let oe=JSON.stringify(J),Re=C.current.get(J.key),Be=Re&&Re.sig===
oe?Re.build:J;C.current.set(J.key,{sig:oe,build:Be}),z.set(J.index,Be)}return z},[b]),A=I(new Map),k=he(()=>{let z=new Map;for(let[J,oe]of ad(b,t?.helpers)){let Re=JSON.stringify(oe),Be=A.current.get(
J);A.current.set(J,Be&&Be.sig===Re?Be:{sig:Re,bundle:oe}),z.set(J,A.current.get(J).bundle)}return z},[b,t?.helpers]),w=se(ri),S=he(()=>w?.stored===r?ld(k,w):null,[k,w,r]),N=Ze(hn),E=I(null),K=I(!0),[M,
F]=R(!1),[P,B]=R(()=>Xf(r,b,Ki)??Ki),T=I(!1);de(()=>{let z=Xf(r,b,Ki);T.current=z!==null,K.current=z===null,B(z??Ki),F(z!==null)},[r]),de(()=>{Hv(x)||$v(E.current)},[r,P]);let U=I(null);de(()=>{let z=E.
current;z&&(T.current?(T.current=!1,Wv(r,z),D()):U.current!=null?(z.scrollTop=z.scrollHeight-U.current,U.current=null):K.current?z.scrollTop=z.scrollHeight:F(!0))},[x,t?.queued,t?.outbox,P]);let O=I(null),
D=s(()=>{O.current=jv(E.current)},"noteReading");_(()=>{let z=E.current,J=z?.firstElementChild;if(!J||typeof ResizeObserver!="function")return;let oe=new ResizeObserver(()=>{let Be=O.current;U.current==
null&&(K.current?z.scrollTop=z.scrollHeight:Be?.node.isConnected&&(z.scrollTop+=Be.node.getBoundingClientRect().top-z.getBoundingClientRect().top-Be.offset,K.current=!!Be.closing&&aw(z),F(He=>He&&!K.current)))}),
Re=s(Be=>{K.current=!1,O.current={...Be.detail,node:Be.target,offset:Be.target.getBoundingClientRect().top-z.getBoundingClientRect().top}},"hold");return oe.observe(J),z.addEventListener(wd,Re),()=>{oe.
disconnect(),z.removeEventListener(wd,Re)}},[r]);let W=s(()=>{let z=E.current;z&&(K.current=aw(z),O.current=qv(r,z,K.current),K.current&&M&&F(!1))},"onScroll"),H=s(()=>{let z=E.current;K.current=!0,F(
!1),z?.scrollTo?.({behavior:"smooth",top:z.scrollHeight})},"jump"),[q,ce]=R(null);_(()=>{if(!f)return;let z=b.findIndex(oe=>oe.key===f.key);if(z===-1)return;if(z<b.length-P){B(b.length-z);return}let J=E.
current?.querySelector?.(`[data-turn="${f.key}"]`);J&&(h(null),K.current=!1,J.scrollIntoView?.({block:"start"}),D(),ce({node:J}))},[f,P,b,h]),_(()=>{if(!q)return;let{node:z}=q;z.setAttribute("data-fla\
sh","true");let J=setTimeout(()=>z.removeAttribute("data-flash"),1600);return()=>{clearTimeout(J),z.removeAttribute("data-flash")}},[q]);let Y=Ze(ps),V=Ge((z,J,oe)=>Y({assets:z,index:J,opener:oe}),[Y]),
ne=he(()=>{for(let z=b.length-1;z>=0;z-=1)if(u0(b[z]))return z;return-1},[b]),ee=Math.max(0,b.length-P),te=b.length-1,me=he(()=>{let z=[],J=null;return b.forEach((oe,Re)=>{z[Re]=J,oe.user?.model&&(J={
model:oe.user.model,effort:oe.user.effort??""})}),z},[b]),le=cd(t);return a(Ua.Provider,{value:le,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:W,ref:E,children:m(
"div",{className:"cs-b-col",children:[ee>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let z=E.current;U.current=z?z.scrollHeight-z.scrollTop:null,B(J=>J+Ki)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(ee,Ki)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ee).map((z,J)=>{let oe=ee+J;return a(iw,{build:v.get(oe)??null,chatBusy:y,compacting:y&&oe===te&&
t.activity==="compacting",ctx:e,game:oe===ne?o:null,isLast:oe===te,helpers:k.get(z.key)??null,pickedHelper:k.get(z.key)?.helpers.includes(S)?S:null,latestBuild:oe===ne,live:y&&oe===te,turnStartedAt:y&&
oe===te?t?.turnStartedAt??null:null,previousModel:me[oe]??null,onClosePlayer:l,onFrame:d,onOpenAsset:V,onPlay:c,onSend:u,playerOpen:oe===ne&&i,root:N,stored:r,turn:z},z.key)}),n,...[...rf(t),...Jb(t)].
map((z,J)=>a(Fv,{chat:t,stored:r,item:z},z.submission??`q${J}`)),t?.lost?.length&&!y?a(u2,{chat:t,stored:r},"lost"):null,ne===-1&&(i||tr(o))&&b.length&&!y?a("div",{className:"cs-b-her",children:i?a(Ei,
{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:l,onFrame:d,stored:r},`player:${o.id}`):a(ms,{game:o,onPlay:c,state:"ready"})}):null,g.tail]})}),M?m("button",{className:"cs-b-jump",onClick:H,type:"\
button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(lw,"Transcript");function u2({chat:e,stored:t}){let n=rf(e).length+oi(e).length,r=es();return m("div",{className:"cs-b-card w\
arn",children:[m("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),a("b",{children:`${Pe} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while\
 ${Pe} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${Pe} pick up where\
 it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:s(()=>{Sx(t)},"onClick"),size:"sm",
children:e.resuming?"Continuing…":"Continue"})})]})}s(u2,"LostTurnCard");function cw({state:e,mountedGame:t,leave:n},r,o,i,c){let l=r?.id,{key:d}=Ze(xr),u=se(t),p=Ge(w=>t.set(w?l:null),[t,l]),{openFor:f,since:h,capture:g}=se(e),x=se(h),y=se(hr),b=y[l],C=b?.fromHistory?b:null;
_(()=>{g()},[g,C]),_(()=>{if(!l||o?.busy||o?.opening)return;let w=e.get(),S=b&&b.seq>(w.seen[l]?.seq??0),N=w.startedChat&&[b?.sessionId,b?.conversationId].some(K=>K===w.startedChat||bn.get(K)===w.startedChat),
E=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!C&&x!==void 0;w.since===h&&S&&(N||E)&&(e.set({...w,openFor:l,seen:y}),c())},[e,l,y,b,C,h,x,o?.busy,o?.opening,c]);let v=x!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&A&&l&&f===l&&tr(r,u===l)),onBound:s(w=>Av(d,l,w),"onBound"),onFrame:p,onPlay:Ge(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:hr.get()})),"onClosePlayer")}}s(cw,"useInlinePlayer");function dw(e,t,n){let[r]=R(()=>t!==null?t:Le(e,to(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Te(e,to(e,"buildSelected"),t)},[e,n,o,t]),o}s(dw,"useBuildSelection");function uw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:c,onSelect:l,pendingGames:d,playerVisit:u,selection:p,unavailable:f}){let h=se(Ee),g=se(mo),[x,y]=R({
bound:{},released:{}}),b=dw(n,p,l),C=he(()=>r.map(ie=>{let Ne=ie.session&&x.released[ie.id]!==ie.session.storedId?ie.session:null,Fe=x.bound[ie.id],Me=Ne?.storedId,$e=(!Me||Me===Fe?.replaces?Fe?.stored:
null)??Me??null;return{...ie,session:Ne,title:ie.displayTitle||ie.title,buildSession:$e}}),[r,x.bound,x.released]),v=he(()=>[...Array.isArray(d)?d:[],...i.filter(ie=>!(d??[]).some(Ne=>Ne.storedId===ie.
storedId))].filter(ie=>!C.some(Ne=>Ne.buildSession===ie.storedId)),[d,i,C]),A=b.startsWith("pending:")?b.slice(8):null,k=A?C.find(ie=>ie.buildSession===A):null;_(()=>{k&&l(k.id)},[k?.id]),_(()=>{v.some(
ie=>h[ie.storedId]?.busy===!1)&&c()},[v.map(ie=>h[ie.storedId]?.busy).join(",")]);let w=k??C.find(ie=>ie.id===b)??null,S=v.find(ie=>ie.storedId===A)??null,N=b!=="new"&&!w&&!S,E=o&&N&&!A&&f.includes(b),
K=o&&N&&(A?!h[A]?.busy:!E),M=N&&(!o||!A),F=s(ie=>{e&&u.choose(ie===b?null:()=>l(ie))},"select");_(()=>{K&&F("new")},[K,b]),_(()=>(yc.set(w?.id??null),()=>yc.set(null)),[w?.id]);let P=!!(w?.session&&w.
session.thisProfile===!1),B=P?null:w?.buildSession??S?.storedId??null,T=B?h[B]:null,[U,O]=R({}),D=w&&B&&U[w.id]===B?B:null,W=!!(w&&!P&&(!B||D));_(()=>{O(ie=>{let Ne=Object.entries(ie).filter(([Fe,Me])=>C.
some($e=>$e.id===Fe&&$e.buildSession===Me));return Ne.length===Object.keys(ie).length?ie:Object.fromEntries(Ne)})},[C]);let[H,q,ce]=Pl(n,b==="new"||W),Y=g.has(w?.id),V=!!(T?.opening||B&&!W&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted),ne=Iv(n,B,T?.runtime);_(()=>{B&&T?.runtime&&yx(B,T.runtime)},[B]),_(()=>{!B||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===B&&w.session.
exists===!1?_e(B,ie=>ie.missing?ie:{...ie,missing:!0}):Tc(B,w?.id))},[B,T?.runtime]),_(()=>{B&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&_e(B,ie=>({...ie,seenAt:Date.now()}))},[B,T?.lastCompleteAt,
T?.busy]);let ee=cw(u,w,T,!M&&!P,c),te=s(()=>At()?(L.notify({kind:"warning",message:gn}),!0):!1,"refuseWhileUpdating"),me=s(async({idea:ie,name:Ne,plan:Fe})=>{if(te())return!1;let Me=null;try{Me=await of(
Ne.trim()||"New game",H,ce.data);let $e=await Qn({action:"start",stored:Me,name:Ne.trim()||null,plan:Fe}),ft=await Ol(Me,$e?.pending?.createdAt);if(!await Rr(Me,ie.trim(),ie.trim(),[],{mustLand:!0}))return Qn(
{action:"cancel",stored:Me}).catch(()=>{}),At()||L.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let be={storedId:Me,name:Ne.trim()||null,
createdAt:Date.now()/1e3};return t(st=>[...st,be]),u.accept(ft,()=>l(`pending:${Me}`)),c(),!0}catch($e){return L.notify({kind:"error",message:`Could not start the conversation: ${Ke($e).message}`}),Me&&
Qn({action:"cancel",stored:Me}).catch(()=>{}),!1}},"startGame"),le=s(async ie=>{try{await Qn({action:"cancel",stored:ie.storedId})}catch(Ne){L.notify({kind:"error",message:`Could not discard it: ${Ke(
Ne).message}`});return}t(Ne=>Ne.filter(Fe=>Fe.storedId!==ie.storedId)),F("new"),c()},"discard"),z=W?null:B,J=z?T:null,oe=J?.unsettled?null:J?.items??null,Re=x.bound[w?.id],Be=Re&&Re.stored===B?Re.replaces??
w.id:B??w?.id??"",He=I(null);(!J?.busy||He.current===null)&&(He.current=oe);let ge=he(()=>od(Dr(He.current??[])),[He.current]),pe=s(async(ie,Ne=[],Fe=ie,Me)=>{if(te())return!1;let $e=u.state.get().capture();
if(!W)return $e&&await $e,ne(ie,Fe,Ne,Me);let{id:ft,title:be}=w;if(mo.get().has(ft))return!1;mo.set(new Set([...mo.get(),ft]));try{let st=await of(be,H,ce.data);return te()?!1:(await Promise.all([Qn({
action:"bind",game:ft,stored:st,...D?{replace:D}:{}}),$e]),ee.onBound(st),zy(n,B,w,st),y(Ce=>({...Ce,bound:{...Ce.bound,[ft]:{stored:st,replaces:B}}})),c(),await Rr(st,ie,Fe,Ne,Me))}catch(st){return L.
notify({kind:"error",message:`Could not start the conversation: ${Ke(st).message}`}),!1}finally{mo.set(new Set([...mo.get()].filter(st=>st!==ft)))}},"send"),re=s(()=>{w&&B&&T?.missing&&!mo.get().has(w.
id)&&O(ie=>({...ie,[w.id]:B}))},"startOver"),ae=s(async ie=>{let Ne=ie?.buildSession;if(Ne){try{await Qn({action:"unbind",game:ie.id,stored:Ne})}catch(Fe){L.notify({kind:"error",message:`Could not sto\
p editing ${ie.title}: ${Ke(Fe).message}`});return}ut("session.set_hidden",{session_id:Ne,hidden:!1}).catch(Fe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ke(Fe).message)),
y(Fe=>{let Me={...Fe.bound};return delete Me[ie.id],{...Fe,bound:Me,released:{...Fe.released,[ie.id]:Ne}}}),b===ie.id&&F("new"),c()}},"stopEditing"),xe=I({key:"",value:{}}),Ue=he(()=>{let ie={};for(let[
Fe,Me]of Object.entries(h))ie[Fe]={busy:!!Me?.busy,waiting:!!Me?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:Fe!==B&&(Me?.lastCompleteAt??0)>(Me?.seenAt??0)};let Ne=JSON.
stringify(ie);return Ne!==xe.current.key&&(xe.current={key:Ne,value:ie}),xe.current.value},[h,B]),Qe=w?.title??S?.name??(M?"Build":"New game"),Oe=he(()=>Bx(C,v,Ue,b),[C,v,Ue,b]),Ie=he(()=>C.filter(ie=>!ie.
buildSession&&ie.id!==b),[C,b]);return _(()=>{if(!e)return;let ie=s(Ne=>{if(!(Ne.ctrlKey||Ne.metaKey)||Ne.altKey||Ne.shiftKey||!/^[1-9]$/.test(Ne.key))return;let Fe=Oe[Number(Ne.key)-1];Fe&&(Ne.preventDefault(),
F(Fe.key))},"onKey");return window.addEventListener("keydown",ie),()=>window.removeEventListener("keydown",ie)},[Oe,e]),{builds:ge,composerKey:Be,discard:le,draftOptions:ce,draftPick:H,elsewhere:P,entries:Oe,
fresh:W,game:w,inlinePlayer:ee,library:Ie,opening:V,pendingItem:S,refuseWhileUpdating:te,select:F,selected:b,send:pe,setDraftPick:q,shownChat:J,shownStored:z,startGame:me,startingGame:Y,startOver:re,stopEditing:ae,
stored:B,title:Qe,unreadable:E,waitingForSelection:M}}s(uw,"useBuildConversation");function pw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=I0(o,`scene:${r}`),c=I(null),l=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return de(()=>{let u=c.current,p=u?.getContext?.("2d");if(!p)return;u.width=l*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let f=e.background?
i[e.background]:null;f&&p.drawImage(f,0,0,f.naturalWidth*t,f.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let x=(Number(h.x)||0)*8-Pf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;_r(p,Ao(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:x*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,l,d]),a("canvas",{className:"cs-v-px",ref:c})}s(pw,"SceneCanvas");function fw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(fw,"CoverInGame");var p2=[["½×",.5],["1×",1],["2×",2]];function mw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}s(mw,"HintBar");function nm({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[c,l]=R(n),d=s(async()=>{!t&&await i(c.trim())&&l("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>l(u.target.value),"onChange"),placeholder:o,ref:r,value:c}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(nm,"NoteBar");function f2({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),c=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(c*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(f2,"Scrubber");function hw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:c,onStep:l}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(G,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>l(-1),"onClick"),type:"button",children:a(G,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>l(1),"onClick"),type:"button",
children:a(G,{name:"debug-step-over",size:14})}),a(f2,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:p2.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>c(u),"onClick"),type:"button",children:d},d))})]})}s(hw,"PlaybackBar");var Ln={width:160,height:144};function gw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:c}){let l=I(null),{asset:d}=Yt(e.path,e.version),u=ds(d?.dataUrl,d),{canvasWidth:p,canvasHeight:f}=t;
return de(()=>{let h=l.current,g=h?.getContext?.("2d");if(g&&(h.width=Ln.width*c,h.height=Ln.height*c,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Ln.width,Ln.height,
0,0,Ln.width*c,Ln.height*c),n&&i)){let x=Math.floor((Ln.width-p)/2),y=Math.floor((Ln.height-f)/2);_r(g,Ao(n,r),i,{flip:o?.flip,height:f,left:x*c,scale:c,top:y*c,width:p})}},[u,n,i,o,c,r?.join(","),p,f]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:l})})}s(gw,"OnBackground");function m2({background:e,on:t,onPick:n}){let[r,o]=fs();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(jf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(m2,"BackgroundChoice");function bw({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(m2,{background:r,on:r===t,onPick:n},r.key))]})}s(bw,"BackgroundStrip");var h2={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function xw(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[c,l]=h2[o.key]??[],d=c?n.current[c]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(l))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(xw,"usePopupKeys");var or="On a background";function Ad({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Ad,"Segment");function yw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:c,onNotes:l,onSend:d,onClose:u}){let p=yi(
i?.id,i?.sourceDigest),f=o?.lastAssetChange,[h,g]=R(()=>({last:f,paths:new Set}));f&&h.last!==f&&g({last:f,paths:new Set(h.paths).add(f.path)});let x=he(()=>D0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=x.flatMap(
([,De])=>De),[b,C]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=y.find(De=>De.key===b.key)??y.find(De=>De.path===b.path)??null,A=b.path,{state:k,asset:w}=Yt(A,h.paths.
has(A)?null:b.version),S=ds(w?.dataUrl,w),N=o?.lastCompleteAt??0,E=pd(A,N),K=E?.kind??(w?.sprite?"sprite":w?.kind)??"image",M=K==="sprite"?E?.sprite??null:null,F=he(()=>md(Jc(M)),[M]),P=E?.scenes??[],
B=y.filter(De=>De.kind==="background"),T=K==="sprite"?["Alone",...M&&B.length?[or]:[],...P.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...P.length?["In game"]:[]]:
[],[U,O]=R(null),D=T.includes(U)?U:T[0]??"Image",[W,H]=R(null),[q,ce]=R(null),[Y,V]=R(0),[ne,ee]=R(!0),[te,me]=R(1),[le,z]=R("fit"),[J,oe]=R(null),[Re,Be]=R(0),He=I(null),ge=I(null),pe=I(null),re=z0(pe),
ae=F[W]??F.find(De=>De.name===b.state)??F[O0(F)]??null,xe=hd(ae),Ue=xe.includes(q)?q:xe[0]??"",Qe=Ai(ae,Ue),Oe=Qe?.frames??[],Ie=Oe.length?Y%Oe.length:0,ie=(D==="Alone"||D===or)&&Oe.length>1,Ne=D==="A\
lone"&&Oe.length>1,Fe=E?.palette?.colors??null,Me=B.find(De=>De.key===J)??B[0]??null,$e=P[Re]??P[0]??null,ft=o?.assetChange?.path===A,be=!!l,Ce=L0(w,E)&&(be||!!(d&&lf(o))),Kt=v?.name??w?.name??Mt(A),Nt=M?.
name||Kt,vt=K==="sprite"?[Nt,F.length>1?ae?.name:""].filter(Boolean).join(" "):Kt;_(()=>{O(null),z("fit"),V(0),H(null),Be(0),ee(!0)},[A,b.version]),_(()=>V(0),[W,Ue]),_(()=>{if(!ie||!ne)return;let De=setInterval(
()=>V(Pi=>(Pi+1)%Oe.length),bi(M?.animSpeed)/te);return()=>clearInterval(De)},[ie,ne,Oe.length,M?.animSpeed,te]),de(()=>{let De=r??document.activeElement,Pi=He.current;return Pi?.focus({preventScroll:!0}),
()=>{let Ti=document.activeElement;De?.isConnected&&(Pi?.contains(Ti)||Ti===document.body)&&De.focus({preventScroll:!0})}},[r]);let Je=[S?.naturalWidth??0,S?.naturalHeight??0,48];D===or?Je=[Ln.width,Ln.
height,48]:D==="In game"&&$e?Je=[(Number($e.width)||20)*8,(Number($e.height)||18)*8,48]:Qe&&(Je=[M.canvasWidth,M.canvasHeight,140]);let X=le==="fit"?U0(re,...Je):le,ve=D!=="In game"||K!=="cover",Ye=s(
De=>{O(De),z("fit")},"showView"),nt=s(De=>C({key:De.key,path:De.path,version:De.version}),"pick"),Ot=s(De=>nt(y[(y.indexOf(v)+De+y.length)%y.length]),"stepPiece"),zn=s(De=>{ee(!1),V((Ie+De+Oe.length)%
Oe.length)},"stepFrame"),fe=y.length>1&&v;xw({background:T.includes(or)?()=>Ye(D===or?"Alone":or):null,close:u,note:Ce?()=>ge.current?.focus():null,piece:fe?Ot:null,play:ie?()=>ee(De=>!De):null,side:Ne?
zn:fe?Ot:null,zoom:ve?De=>z(De>0?gd(X):bd(X)):null},ge);let Xe;k==="loading"||!S&&k!=="none"?Xe=a("span",{className:"cs-b-th lg loading"}):S?D===or?Xe=a(gw,{animation:Qe,background:Me,colors:Fe,image:S,
scale:X,sprite:M,tiles:Oe[Ie]}):D==="In game"&&K==="cover"?Xe=a(fw,{game:i,image:S}):D==="In game"&&$e?Xe=a(pw,{highlight:M?.id??null,refresh:N,scale:X,scene:$e}):Qe?Xe=a(Si,{colors:Fe,flip:Qe.flip,image:S,
scale:X,sprite:M,tiles:Oe[Ie]}):Xe=a(j0,{image:S,scale:X}):Xe=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Mo=null;D==="In game"&&K!=="cover"&&P.length>1?Mo=a(Ad,{labels:P.
map(De=>De.name),onPick:Be,value:P.indexOf($e)}):D!=="In game"&&xe.length>1&&(Mo=a(Ad,{labels:xe,onPick:s(De=>ce(xe[De]),"onPick"),value:xe.indexOf(Ue)}));let Hr=D!=="In game"&&F.length>1?a(Ad,{className:"\
cs-v-states",labels:F.map(De=>De.name||Nt),onPick:H,value:F.indexOf(ae)}):null,FA=s(De=>{let{[A]:Pi,...Ti}=c;return l(De?{...Ti,[A]:{name:Kt,text:De}}:Ti),!1},"saveNote");return a("div",{className:"cs\
-b-dim",onClick:u,children:m("div",{"aria-label":vt,"aria-modal":"true",className:"cs-v",onClick:s(De=>De.stopPropagation(),"onClick"),ref:He,role:"dialog",tabIndex:-1,children:[m("div",{className:"cs\
-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Nt}`:G0(K)??Zc[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:vt}),a("span",{className:"cs-grow"}),a(
"button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(G,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(W0,{notes:c,onPick:nt,sections:x,selected:v,
sprite:M&&F.length?{colors:Fe,direction:Ue,image:S,info:M,onState:H,stateIndex:F.indexOf(ae),states:F}:null}),m("div",{className:"cs-v-main",children:[T.length>1||Mo||Hr?m("div",{className:"cs-v-views",
children:[T.length>1?a(Ad,{labels:T,onPick:s(De=>Ye(T[De]),"onPick"),value:T.indexOf(D)}):null,Hr,a("span",{className:"cs-grow"}),Mo]}):null,a(q0,{dark:D===or,frameTag:Ne?`Frame ${Ie+1} / ${Oe.length}`:
null,onStep:fe?Ot:null,scale:X,setZoom:z,stageRef:pe,working:ft,zoomable:ve,children:Xe}),D===or?a(bw,{backgrounds:B,onPick:s(De=>oe(De.key),"onPick"),picked:Me}):null,Ne?a(hw,{frame:Ie,frames:Oe.length,
onFrame:s(De=>{ee(!1),V(De)},"onFrame"),onPlaying:ee,onSpeed:me,onStep:zn,playing:ne,speed:te}):null,be?a(nm,{action:"Save note",disabled:!Ce,initial:c[A]?.text??"",inputRef:ge,onSubmit:FA,placeholder:"\
Note on this piece"},A):a(nm,{action:"Send",disabled:!Ce,inputRef:ge,onSubmit:s(De=>!!De&&d(De,De,[{path:A,name:w?.name??Mt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(mw,{hints:[fe?["↑ ↓",
"Pieces"]:null,Ne?["← →","Frames"]:fe?["← →","Pieces"]:null,ie?["Space","Play"]:null,ve?["+ −","Zoom"]:null,T.includes(or)?["B","Background"]:null,Ce?["N",be?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(yw,"AssetPopup");function vw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:c,changePending:l,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:f,playerVisit:h,hardwareOn:g=!1,backendReady:x=!0,
updating:y=!1}){let b=se(ri),[C,v]=M0(e),[A,k]=R(null),[w,S]=R(null),N=uw({backendReady:x,changePending:l,ctx:e,games:n,loaded:d,localPending:c,onLibraryChanged:f,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:E,composerKey:K,discard:M,draftOptions:F,draftPick:P,elsewhere:B,entries:T,fresh:U,game:O,inlinePlayer:{onClosePlayer:D,onFrame:W,onPlay:H,playerOpen:q},library:ce,
opening:Y,pendingItem:V,refuseWhileUpdating:ne,select:ee,selected:te,send:me,setDraftPick:le,shownChat:z,shownStored:J,startGame:oe,startingGame:Re,startOver:Be,stopEditing:He,stored:ge,title:pe,unreadable:re,
waitingForSelection:ae}=N,[xe,Ue]=R(null);_(()=>Ue(null),[J,O?.id]);let Qe=s((Je,X,ve,Ye)=>me(Je,ve??[],X??Je,Ye),"sendFromTurn"),Oe=a(Mx,{entries:T,library:ce,onRequestSeen:s(()=>S(null),"onRequestSe\
en"),request:w,onDiscard:s(Je=>M(Je),"onDiscard"),onOpenChat:Xn,onSelect:ee,onStop:He,selected:te,title:pe}),Ie=sv({chat:z,ctx:e,game:O,hardwareOn:g,onLibraryChanged:f,onPlay:H,pending:V,playing:q,send:s(
Je=>me(Je),"send")}),ie=Oy(e,!B&&x&&!y?O:null,J,z?.busy),Ne=te==="new"?a("header",{className:"cs-b-head",children:Oe}):m("header",{className:"cs-b-head",children:[Oe,ie.header,Ie?Ie.track:a(Kx,{builds:E,
chat:z,game:O}),Ie?null:a("span",{className:"cs-grow"}),O&&!B?a(no,{name:"build.gameActions",props:{ctx:e,game:O,busy:!!(y||z?.busy)}}):null,O&&!B?a(Nx,{builds:E,busy:!!(z?.busy||z?.opening||z?.missing||
z?.failure||Re||y),game:O,stored:J,onRestore:s((Je,X,ve)=>!ne()&&Cx(O.id,Je,X,ve,(Ye,nt)=>me(Ye,[],nt,{mustLand:!0}),f),"onRestore"),onShow:s(Je=>k({key:Je,stored:J}),"onShow")},O.id):null,V&&!z?.busy?
a(j,{onClick:s(()=>{M(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Fe=z?.runtime&&z.busy?z.items?.find(Je=>(Je.kind==="clarify"||Je.kind==="approval")&&!Je.answered):null,Me=a(
"div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Pe} what to make or change in ${pe}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),$e=u||(re?"Could not read the selected game.":null),ft=$e?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:$e},"library-error"):null,be;ae?be=$e?null:a("div",{className:"cs-b-empty",children:a(rt,{quiet:!0,children:"Reading your games…"})}):B?be=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${O.session.profileName?`“${O.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):z?.missing?be=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),O?a(j,{disabled:Re,
onClick:Be,size:"sm",children:"Start a new conversation"}):null]}):z?.failure?be=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${z.failure}`}),
a(j,{onClick:s(()=>{Ra(J)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!z?.items?.length||z.unsettled)&&!z?.busy?be=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b\
-col",children:[Me,ie.inline,(q||tr(O))&&!Y?a("div",{className:"cs-b-her",children:q?a(Ei,{delivery:null,ctx:e,game:O,onSend:Qe,note:null,onClose:D,onFrame:W,stored:J},`player:${O.id}`):a(ms,{game:O,onPlay:H,
state:"ready"})}):null]})}):be=a(lw,{chat:z,contributions:ie.inline,ctx:e,empty:Me,game:O,onClosePlayer:D,onFrame:W,onPlay:H,onSend:Qe,focusTurn:A?.stored===J?A:null,onFocusHandled:k,playerOpen:q,stored:J},
J??"none");let st=!!(P.model&&!F.isFetching),Ce=!x||y||Re||B||z?.missing||z?.failure||z?.deleted,Kt=!ae&&a(Vy,{busy:!!z?.busy,game:O,disabled:!!(Ce||z?.opening||!U&&!z?.runtime),awaitingModel:U&&!st,draftOnly:!!(!Ce&&
J&&Y&&O?.session?.exists!==!1),onSend:me,onStop:s(()=>{sf(J)},"onStop"),picker:B||z?.missing?null:U?a(If,{ctx:e,disabled:Re||y,onPick:le,options:F,pick:P}):J?a(Xy,{chat:z,ctx:e,disabled:!z?.runtime,stored:J}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":Re?"Starting the conversation…":z?.busy?`Reply to ${Pe}…`:Ie?.placeholder??`Tell ${Pe} what to change in ${pe}…`,status:z?
a(_v,{chat:{...z,stored:J},onStop:s(()=>{sf(J)},"onStop")}):null,ask:Fe&&J?a(Tv,{item:Fe,stored:J},Fe.requestId??"prompt"):Ie?.ask??null,review:Ie?.review??null,stored:J,ctx:e,conversation:ge},`compos\
er:${K}`),Nt=te==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(eo,{id:"platformer"},"level"),Ne,ft,a(Wl,{ctx:e,draftFocus:t,onStart:oe,modelReady:st,options:F,updating:y,picker:a(If,{
ctx:e,onPick:le,options:F,pick:P,up:!1})},"new"),a(Tx,{entries:T,onAll:s(Je=>S(X=>({view:Je,seq:(X?.seq??0)+1})),"onAll"),onSelect:ee,others:ce},"shelf")]}):m("div",{className:"cs-b-chat",children:[Ne,
ft,m("div",{className:"cs-b-body",children:[...Ie?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(vi.Provider,{value:Ie.view,children:a(nd.Provider,{value:Ie.
quiet,children:be})},"body"),Kt]},"main"),Ie.sheet]},"plan")]:[be,Kt],xe?a(yw,{...xe,chat:z,game:O,notes:Ie?.notes,onClose:s(()=>Ue(null),"onClose"),onNotes:Ie?.onNotes,onSend:J?(...Je)=>Ex(J,...Je):null},
"popup"):null]})]}),vt=te!=="new"&&z&&b?.stored===J?a(_0,{chat:z,onWidth:v,picked:b,stored:J,width:C},`helper:${J}:${b.key}`):null;return a(hn.Provider,{value:Pv(O,z?.items??[]),children:a(ps.Provider,
{value:Ue,children:m("div",{className:"cs-b","data-helper":vt?"true":void 0,style:vt?P0(C):void 0,children:[Nt,vt]})})})}s(vw,"BuildPage");function ww({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),c=!!t?.studio?.exists,l=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Gp(t),L.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:c?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Mn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(c?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(rt,{children:c?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
l?a(rt,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:l?"ghost":"default",children:c?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(ww,"StudioNeeded");function kw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(kw,"blockRetainedControls");function g2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Ju(e)||kw(e)}s(g2,"blockRetainedKeys");function Aw({shell:e}){if(!e.preparing)return a(b2,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(eo,{id:"platformer"}),a(Wl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Aw,"Build");function b2({shell:e}){let t=he(()=>e.gameList.filter(o=>!Wt(o)),[e.gameList]);if(!e.retainingBuild&&!dt()&&!e.ambientStudio)return a(
ww,{status:e.status},"studio-needed");let n=a(vw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
kw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?g2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(b2,"ConnectedBuild");var $a=new Map,Ko=null,x2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function rm(){Ko=null;let e=[...$a];$a.clear();
for(let[t,n]of e){_e(t,o=>n.reduce(wx,o));let r=Ee.get()[t];r&&!r.busy&&r.heldPick&&Er(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&di(t)}}s(rm,"flushChat\
Events");function y2(e,t){let n=$a.get(e);if(n?n.push(t):$a.set(e,[t]),!x2.has(t.type)){Ko&&Ko.cancel(),rm();return}if(!Ko)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(rm);Ko={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(rm,50);Ko={cancel:s(()=>clearTimeout(o),"cancel")}}}s(y2,"queueChatEvent");var v2=yn();
function Sw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;kx();let n=v2(e,()=>{Ax(),Ko?.cancel(),Ko=null,$a.clear(),Yb()});if(n.add(Lv()),!!t)for(let r of $b)
n.add(t(r,o=>{if(!n.active())return;let i=bn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Ra(i);return}y2(i,o)}}))}s(Sw,"watchBuildChats");var Ew=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Cw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var w2="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Kw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
h3{font:400 20px/1.1 ${qe};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${qe};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${qe};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${qe};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${qe};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
align-items:center;aspect-ratio:1;background:${w2};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${qe}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Nw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,Rw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${qe};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Bw=50,Mw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Bw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,Pw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Tw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,_w=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Bw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Iw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Dw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Q};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${qe};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Iw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${qe};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Iw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Ow({game:e,prompt:t}){if(Wt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ni(n?e.session.storedId:"",t)}s(Ow,"coverRequested");var Gw={id:"build",label:"Build",
Page:Aw,pad:"build",css:[Yg,Mw,Dw,Nw,Pw,Ew,Tw,Vg,Cw,Qg,_w,Kw,Rw,Jg],register:s(e=>{Sw(e),rb(e),Au(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Ow,"games.chatPromptRequested":Ow,"emulator.presented":s(e=>Iu(e),"emulator.presented"),"games.removed":s(e=>Vb(e?.deleted),"games.removed")}};var om=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function Lw(e,t){let[n,r]=R(()=>({base:3e4,delay:om(3e4)})),o=je(),i=ke({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await we(Ft,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),c=t&&i.data?.cards&&i.data.games.length>0,l=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{c?!u&&l.current!==p&&(l.current=p,d({cancelRefetch:!1})):l.current=null},[c,u,p,d]);async function f(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:om(y)}),x}s(f,"refetch"),Fl(!0,n.delay,()=>f({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:f,retryImages:h,needsDescriptions:c}}s(Lw,"useCatalogue");function Ya(e,t,n,r=!0,o){let i=je();return ke({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:c})=>{if(o&&!i.getQueryState(c)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let l=await we(Ft,{action:"discoverAsset",id:t,sha256:n},3e4);if(!l?.ok||!l.
base64)throw new Error(l?.error||"Could not load image.");return"data:image/png;base64,"+l.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(c=>om(2e3*2**c),"retryDelay")})}s(Ya,"useImag\
e");function Fw(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),c=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),l=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?c.sort((d,u)=>d.repository.localeCompare(u.repository)||l(d,u)):r==="genre"?c.sort((d,u)=>d.
genre.localeCompare(u.genre)||l(d,u)):c.sort(r==="reverse"?(d,u)=>l(u,d):l)}s(Fw,"results");function zw(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)k2(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(zw,"coverLoader");async function k2(e){let t=e.map(r=>r.file),n;try{let r=await we(Ft,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(k2,"read");function A2({viaProfile:e,game:t,shot:n,index:r}){let o=Ya(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(A2,"Screenshot");function S2({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,c=o.find(N=>N.install?.origin===i),l=c?.install,d=l&&(l.
commit===e.commit||l.version===e.version&&(l.romSha256??c.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[f,h]=R(null),[g,x]=R(null),y=I(!1),b=Cn(r),C=n[g],v=u||ot(C)||!!(g&&!C&&b[g]),A=!!(d&&!l.repair||C?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":c?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(A)return t.go("games");p(!0),x(null),h(null);
try{let N=await we(Ft,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let E=N.alreadyInstalled?.find(M=>M.sameSource),K=await Jt(r,Ft,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...E?{holder:E.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);x(K.job?.id??K.requestId)}catch(N){h(N.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let S=f||C?.error?.error;return m(We,
{children:[m(j,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(G,{name:v?"loading":A?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),S?a("p",{className:"cs-err\
or",role:"alert",children:S}):null]})}s(S2,"AddGame");function Uw({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,c=ke({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await we(Ft,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[l,d]=R(null),u=c.isSuccess?c.data:null,p=t.cards?u:e,f=t.cards&&(c.isPending||c.error?.code==="DISCOVER_U\
NAVAILABLE"),h=f?l:p;return de(()=>{f||d(p)},[f,p]),h?a(E2,{game:h,shell:n,jobs:r,back:o},h.commit):m(We,{children:[m("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(G,{name:"arr\
ow-left",size:16}),"Discover"]}),c.isError?a("p",{role:"alert",className:"cs-error",children:c.error.message}):a(rt,{quiet:!0,children:"Loading game…"})]})}s(Uw,"ListingDetail");function E2({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=Ya(o,e.id,e.cover.sha256),c=I(null);return _(()=>{c.current?.focus(),c.current?.scrollIntoView?.({block:"start"})},[]),m(We,{children:[m("button",{type:"b\
utton",className:"cs-dis-back",ref:c,onClick:r,children:[a(G,{name:"arrow-left",size:16}),"Discover"]}),m("article",{className:"cs-dis-game",children:[a(jt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),m("div",{className:"cs-dis-info",children:[m("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
m("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(S2,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((l,d)=>a(A2,{viaProfile:o,game:e,shot:l,index:d},l.path))}),e.changelog?m("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(E2,"GameDetail");var Va=20;function C2({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=Yo(),c=Ya(t,e.id,e.cover.sha256,i,r);return m("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[c.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:c.data}):a("span",{className:"cs-screen ph",children:c.isError?a(G,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),m("span",{className:"cs-dis-meta",children:[m("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(C2,"Cover");function jw({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Br(t,n,r),[i,c]=R(""),l=Lw(n,!!i.trim()),d=l.data?.games??[],u=he(zw,[]),[p,f]=R(""),[h,g]=R("title"),[x,y]=R(Va),[b,C]=R(null),[v,A]=R(!1),k=I(null),w=I(null),S=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),N=he(()=>Fw(d,i,p,h),[d,i,p,h]),E=l.isPending||l.needsDescriptions&&!l.isError,K=d.find(T=>T.id===b);de(()=>{if(K||!k.current)return;let T=N.findIndex(D=>D.id===
k.current);if(T>=x){y(Math.ceil((T+1)/Va)*Va);return}let O=[...w.current?.querySelectorAll("button")||[]].find(D=>D.dataset.game===k.current);O?.focus(),O?.scrollIntoView?.({block:"nearest"}),k.current=
null},[K,x,N]),de(()=>{l.isError||A(!1)},[l.isError]);async function M(){l.retryImages();let T=await l.refetch({cancelRefetch:!1});A(T.isError)}s(M,"refresh");function F(T){k.current=T.id,C(T.id)}s(F,
"open");function P(){k.current=N[x].id,y(x+Va)}s(P,"more");function B(T){return U=>{T(U.target.value),y(Va)}}return s(B,"filter"),m("section",{className:"cs-dis",children:[K?a(Uw,{entry:K,snapshot:l.data,
shell:e,jobs:o,back:()=>C(null)},JSON.stringify([n,K.id])):m(We,{children:[a(zs,{title:"Discover",children:m(j,{size:"sm",variant:"outline",disabled:l.isFetching,onClick:()=>{M()},children:[a(G,{name:"\
refresh",size:14}),"Refresh"]})}),m("div",{className:"cs-dis-tools",children:[m("label",{children:[a(G,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(c)})]}),m("select",{"aria-label":"Genre",value:p,onChange:B(f),children:[a("option",{value:"",children:"All genres"}),S.map(T=>a("option",{children:T},T))]}),m("select",{"ar\
ia-label":"Sort by",value:h,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),l.isError&&(!l.data||v||l.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:l.error?.message||"Could not load Discover."}):null,
l.isError&&!l.data?null:E?a(rt,{quiet:!0,children:"Loading games…"}):!N.length&&l.needsDescriptions?null:N.length?a("div",{ref:w,className:"cs-dis-grid",children:N.slice(0,x).map(T=>a(C2,{game:T,viaProfile:n,
open:F,batch:l.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!E&&x<N.length?a(j,{size:"sm",variant:"outline",onClick:P,children:"Show \
more"}):null]}),e.games.data?a(Ga,{ctx:t,jobs:o,games:r}):null]})}s(jw,"DiscoverPage");var qw=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${qe};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var Ww={id:"discover",label:"Discover",Page:jw,flag:"discover",css:[qw]};function K2({game:e,open:t}){let n=ke({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>zt(Sh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(oa,{children:et(n.error,"list captures")}):r.length?r.map(o=>m("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(oa,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(K2,"Captures");function Sd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:c,onToggleCaptures:l,onFull:d,backendReady:u=!0}){let p=t?.id===_t;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Lt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(no,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Wt(t)?null:a(Us,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:c,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Lt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:l,size:"sm",variant:i?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Lt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(G,{name:"screen-full",size:14})})})})]},"bar"),a(K2,{game:t,
open:u&&i},"caps")]}s(Sd,"EmulatorBar");function Ed({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(j,{onClick:n,size:"sm",
variant:"default",children:[a(G,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(Ed,"OverPlayer");var Cd="",sm=new WeakMap,Hw="hermretro-page-style";function $w(e){Cd=e}s($w,"installPageStyles");function Kd(){return de(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=sm.get(e);
if(!t){let n=e.getElementById(Hw);n||(n=e.createElement("style"),n.id=Hw,e.head.appendChild(n)),t={count:0,node:n},sm.set(e,t)}return t.node.textContent!==Cd&&(t.node.textContent=Cd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),sm.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Cd}):null}s(Kd,"PageStyle");var Yw=ye(!0),Gr=ye(0),Qa=ye({}),Nd=ye({}),Ni=new Map,Rd=new Set,im=s(e=>`side:${e}`,"sideSurface"),Vw=s(e=>`${$}.emulator.${e}`,"sideKey");var Bd=s((e,t)=>Nd.set({...Nd.get(),[e]:t}),"wait");function Md(e,t){if(!t||typeof L.openWorkspace!="function")return!1;let n=Vw(t.id),r=im(t.id),o=document.documentElement.dataset.shell==="portal";o?
Bd(t.id,!0):Ut(r);try{let i=L.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(G,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(R2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{Ni.delete(t.id),Bd(t.id,!1),wn(r)},"onClose")});return Ni.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Bd(t.id,!1),wn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Md,"openSideEmulator");function N2(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Bt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(N2,"useOnScreen");function R2({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===_t,i=im(r),c=se(Ht),l=se(Gr),[d]=R(()=>typeof L.
paneVisibility=="function"?L.paneVisibility(n):Yw),u=I(null),p=N2(u),f=se(d)!==!1&&p,h=!!se(Nd)[r],g=c===i,x=g&&f&&!o;_(()=>{f&&(h||c===null)&&(Bd(r,!1),Ut(i))},[c,f,h]),_(()=>()=>wn(i),[]);let y=ke({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>Qi(zt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=I({checking:x,tick:l}),C=y.data?.code==="NO_GAME";_(()=>Cs("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),_(()=>{C&&!y.isError&&!y.isFetching&&Ni.get(r)?.()},[C,y.isError,y.isFetching]),_(()=>{let V=b.current;b.current={checking:x,tick:l},x&&(!V.checking||
l!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[x,l]);let v=o?Po:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[w,S]=R(null),[N,E]=R(!1),K=se(Qa)[r]??null,M=I(K?.seq??
0),[F,P]=R(null);_(()=>{let V=K?.seq??0;V!==M.current&&(M.current=V,S(null),k(ne=>ne+1))},[K?.seq]);let B=K?.note&&F!==K.seq?K.note:null,{player:T,opened:U}=Jo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await nn(qn,{id:r},3e4)).data,"queryFn"),enabled:g}),O=I(null),D=I(null),W=y.isError?null:Qo(y.data?.game,T.data),H=!!(g&&W&&w!==W),q=g&&T.data?.url?`${U}:${T.data.url}`:null,
ce=Hn({ctx:e,frameKey:q,frameRef:O,onAnnotate:s(V=>Ji(e,v,V),"onAnnotate"),scopeRef:u,visible:g&&f}),Y=!!y.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(Kd,{},"style"),...g?[a(Sd,{capturesOpen:N,ctx:e,focused:ce.focused,game:v,hardwareOn:Y,onAsk:s(()=>Zi(e,v,ce.snap),"onAsk"),onFull:s(()=>{D.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>E(V=>!V),"onToggleCaptures"),player:T},"bar"),B?m("div",{className:"cs-side-note",role:"note",children:[a(G,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>P(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(G,{name:"close",size:12})})]},
"note"):null,a(Pn,{game:v,onRefresh:s(()=>k(V=>V+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Tn,{ctx:e,frameKey:q,frameRef:O,game:v,player:T,ready:ce.frame.ready,stageRef:D,visible:!0,
over:a(Ed,{game:v,onLater:s(()=>S(W),"onLater"),onReload:s(()=>k(V=>V+1),"onReload"),rebuilt:H},"over")},"player")]:[a(br,{onBring:s(()=>Ut(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(R2,
"SideEmulator");function Qw({ctx:e,game:t,canMovePlayer:n}){let r=typeof L.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(j,{onClick:s(()=>{n()&&Md(e,t)&&document.documentElement.dataset.shell==="portal"&&Is("page",()=>L.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(Qw,"SideEmulatorRow");function B2(e){let t=e?.name==="tool_call"?On(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ca||e.error)return null;let n=Zn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(B2,"presentedGame");function Jw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:c=!1,sessionId:l,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
Rd.has(u))return!1;Rd.add(u);let p=Qa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Qa.set(
{...p,[t]:h}),ar("emulator.presented",{gameId:t,...h,fromHistory:c,sessionId:l,conversationId:d}),Gr.set(Gr.get()+1),i||Hp()===t?!1:Md(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Jw,"presentGame");
var M2=yn();function Zw(e){let t=M2(e,()=>{Rd.clear();for(let c of[...Ni.values()])try{c()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",c=>{let l=c?.payload;if(!t.active()||!l||c.replayed)return;let u=(l.name==="tool_call"?On(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??
l.name;if(tx.has(u))Gr.set(Gr.get()+1);else if(u===Ca){let p=B2(l);p&&Jw(e,p,{fromBuild:p.buildConversation===!0||Ea(c.session_id),sessionId:c.session_id})}})),t.add(n("message.complete",c=>{if(!t.active()||
c?.replayed)return;i?.();let l=s(async()=>{if(!t.active())return;Gr.set(Gr.get()+1);let u,p=o;try{u=(await nn(hl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let f=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of h)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>f&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||Ea(x.sessionId)||Ea(x.conversationId);Jw(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{l()},600);i=typeof d=="function"?d:null}))}s(Zw,"watchBuilds");function Xw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Ze(xr);return[a(Sd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Pn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(Xw,"Emulator");function e1({shell:e}){let{player:t}=e;return a(Ed,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(e1,"EmulatorOverPlayer");var t1=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function P2({shell:e,canMovePlayer:t}){return a(Qw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(P2,"BelowPlayer");function T2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(T2,"EmulatorBadge");var n1={id:"emulator",label:"Emulator",Page:Xw,Badge:T2,pad:"flush",BelowPlayer:P2,OverPlayer:e1,css:[t1],register:Zw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Za={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},No=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function gs(e){if(!No(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(gs,"d\
uration");var Xa=s(e=>No(e)?`$${e.toFixed(2)}`:"—","usd"),Dt=s(e=>No(e)?e.toLocaleString("en-US"):"—","count");function Pd(e){return No(e)?e<1e4?Dt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Pd,"compact");function an(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(an,"batchTitle");var lm={gbdk:"GBDK",gbstudio:"GB Studio"},Lr=s(e=>No(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),sn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:gs},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Xa},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Dt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Dt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Dt}],Ja=s((e,t)=>No(e.of(t))?e.of(t):null,"reported"),am=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Td=s(e=>am(e)===0,"isRanked");
function cm(e,t){let n=t.filter(r=>Td(r)&&Ja(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(cm,"best");function r1(e,t,n){let r=Math.max(0,...n.map(i=>Ja(e,i)??0)),o=Ja(e,t);
return o===null||r===0?0:o/r}s(r1,"share");function o1(e,t,n){let r=s(o=>Ja(t,o),"value");return[...e].sort((o,i)=>am(o)-am(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(o1,"boardOrder");
var s1=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:No(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function i1(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ja(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(sn[0]),usd:n(sn[1])}}s(i1,"totals");var _2=[{label:"\
Fastest",metric:sn[0]},{label:"Cheapest to finish",metric:sn[1]},{label:"Fewest mistakes",metric:sn[3]}],a1=s(e=>_2.map(({label:t,metric:n})=>({label:t,run:cm(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function l1(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(No(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(l1,"toolRows");function ln({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,c]=R(null);return{busy:r,problem:i,forget:s(()=>c(null),"forget"),ask:s(async(d,u)=>{o(!0),c(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;c(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){c(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(ln,"useStoreChange");function dm({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ke({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(ah,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(dm,"useCover");function _d(e,t){let n=s(l=>t.providers.find(d=>d.slug===l.provider)?.name??l.provider,"provider"),r=[l=>wt(l.model).name,l=>l.
model,l=>`${l.model} · ${n(l)}`,l=>`${l.model} · ${l.provider}`,l=>`${l.model} · ${l.provider} · ${l.place}`],o=new Map(e.map(l=>[l.folder,0])),i=s(l=>r[o.get(l.folder)](l),"label"),c=s(()=>e.filter(
l=>o.get(l.folder)<r.length-1&&e.some(d=>d!==l&&i(d)===i(l))),"shared");for(let l=c();l.length;l=c())l.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(l=>[l.folder,i(l)]))}s(_d,"run\
Labels");function Ri({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let c=!!r.game?.made,l=dm({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&c)}),d=r.state==="running"||r.state===
"waiting";return a(jt,{className:c||r.state==="running"?"":"ghost",image:c&&l?{thumb:l,cover:!0}:null,label:o,onClick:i,title:c?r.game.title??o:d?Za[r.state]:"No game"})}s(Ri,"RunCart");function Bi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(pn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(Bi,"RunName");var Id=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Za[e.state]??e.state}),"RunState");var I2=5,c1=212,D2=40,O2=6,G2=s(e=>Math.max(0,Math.min(O2,Math.floor((e+D2)/c1)-1)),"stacksThatFit");function d1(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Za.stopped:`${t} of ${e.runs.length} finished`}}s(d1,"batchState");function u1({batch:e}){let{state:t,told:n}=d1(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(u1,"BatchState");function p1({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
c=dm({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:l}=wt(r.model);return a(jt,{className:c?"":"ghost",disabled:!0,image:c?{thumb:c,cover:!0}:null,label:l,title:l})}s(p1,"StripCart");function f1({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[c,l]=Yo(),d=an(n),u=Lr(n);return m("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:c,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(p1,{batch:n.id,onScreen:l,run:p,store:t,target:e},p.folder))}),a(u1,{batch:n})]})}s(f1,"BatchRow");function L2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Yo(),c=an(n);return m("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,I2).map(l=>a(p1,{batch:n.id,
onScreen:i,run:l,store:t,target:e},l.folder))}),m("button",{"aria-label":`${c}, ${Lr(n)}, ${d1(n).told}`,className:"cs-bm-open",onClick:r,title:c,type:"button",children:[a("b",{children:c}),a(u1,{batch:n})]})]})}
s(L2,"BatchStack");function m1({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[c,l]=R(5*c1);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>l(d.clientWidth),"measure");return u(),Bt(u,d)},[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,G2(c)).map(d=>a(L2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),m("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(m1,"BatchShelf");var F2=8;function um({target:e,store:t,reread:n,onDeleted:r}){let o=ln({call:e.call,store:t,reread:n}),[i,c]=R(null),l=s(async()=>{let{ids:u}=i;c(null);let p=await o.ask(sh,{batches:u});p&&r(p.deleted)},
"remove"),d=a(xt,{open:!!i,onOpenChange:s(u=>{u||c(null)},"onOpenChange"),children:i?m(yt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(Gt,{children:[a(j,{onClick:s(()=>{l()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>c({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(um,"useDeleteBatches");function h1({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:c,onDeleted:l}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),f=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),h=um({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(C=>!y.includes(C))??null),
l(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;h.ask(p,y?an(y):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>F2,onClick:s(()=>c(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(f1,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>f(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(h1,"AllBatches");var pm="benchmark",z2=2e4,U2=3e3,g1=s(e=>Ut(pm,e),"takePlayer"),el=s(({onClick:e})=>m(j,{onClick:e,size:"sm",variant:"default",children:[a(G,{name:"play",size:14}),"Play"]}),"PlayButton");function b1({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:c}){let l=se(Ht)===pm,[d,u]=R(0),[p,f]=R(null),h=I(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>wn(pm),[]);
let x=I(l);_(()=>{l?x.current=!0:x.current&&c()},[l]);let[y,b]=R({attempt:-1}),C=y.attempt===d?y:{isFetching:!0};_(()=>{let E=l;return E&&t.call(ph,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>E&&b({attempt:d,...K})),()=>{E=!1}},[d,l]);let v=l&&C.data?.url?`${d}:${C.data.url}`:null,k=Hn({ctx:e,frameKey:v,
frameRef:h,visible:l}).frame.ready,w=s(()=>u(E=>E+1),"again"),S=I({heard:!1,wait:null});_(()=>{let E=S.current={heard:!1,wait:null},K=s(M=>{h.current&&M.source===h.current.contentWindow&&M.data?.cs===
$t.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(E.wait)}},[v]);let N=s(()=>{let E=S.current,K=s(()=>{E.heard||
f(v),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?K():E.wait=setTimeout(K,U2)},"onLoad");return _(()=>{if(!v||k)return;let E=setTimeout(()=>f(v),z2);return()=>clearTimeout(E)},[v,k]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Pn,{game:g,onRefresh:w,
player:C,refreshing:C.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(el,{onClick:w})]})}):a(Tn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:N,player:C,ready:k,visible:!0})]})}s(b1,"PlayView");var j2=[1,2,3,4,5];function Dd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:c}){let l=ln({call:e.call,store:t,reread:c}),d=s(async u=>{await l.ask(hh,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:j2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:l.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),l.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:l.problem}):null]})}s(Dd,"Stars");var x1=s(e=>e.stopPropagation(),"keep"),q2={key:"time",down:!1};function W2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(r1(e,t,n)*100)}%`}})})]})}s(W2,"Measure");function H2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...sn.map(o=>t?r(o.label):r(m("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(G,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(H2,"Head");function $2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:c,reread:l,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:x1,role:"cell",children:!i&&r.result?a(Dd,{batch:n.id,label:o,refresh:c,reread:l,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:x1,role:"cell",children:r.game?.playable?a(el,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s($2,"After");function y1({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:c,running:l,sort:d=q2,onSort:u,onRun:p,onPlay:f,refresh:h,reread:g}){let x=sn.
find(v=>v.key===d.key),y=l?r:o1(r,x,d.down),b=new Map(sn.map(v=>[v.key,l?null:cm(v,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(H2,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:l,sort:d}),...y.map((v,A)=>m("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!l&&Td(v)?A+1:""}),a("span",{role:"cell",children:a(Ri,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Bi,{catalog:i,label:o.
get(v.folder),marks:c,run:v}),a(Id,{run:v})]}),...sn.map(k=>a(W2,{metric:k,off:!l&&!Td(v),run:v,runs:r,top:b.get(k.key)===v},k.key)),a($2,{batch:n,label:o.get(v.folder),onPlay:f,refresh:h,reread:g,run:v,
running:l,store:t,target:e})]},v.folder))]})}s(y1,"Board");var v1="Other",w1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],Y2=s(e=>w1.find(([,t])=>t.test(e))?.[0]??v1,"kindOf"),V2=s(e=>e.reduce((t,n)=>t+n,0),"total");function k1(e){let t=l1(e);return[...w1.map(([n])=>n),v1].map(n=>({name:n,tools:t.
filter(r=>Y2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>V2(n.tools.map(i=>i.counts[o])))}))}s(k1,"toolKinds");var Q2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function J2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(G,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,c)=>a(
"td",{children:a("span",{style:Q2(i,n),children:i||""})},t[c].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((c,l)=>a("td",{children:a("span",{children:c||""})},t[l].folder))]},i.name)):[]]}s(J2,"kindRows");function A1({runs:e,labels:t,open:n=[],onOpen:r}){let o=k1(
e),i=Math.max(...o.flatMap(l=>l.counts)),c=s(l=>r(n.includes(l)?n.filter(d=>d!==l):[...n,l]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(l=>a("th",{scope:"col",title:t.get(l.folder),children:t.get(l.folder)},l.folder))]})}),
a("tbody",{children:o.flatMap(l=>J2({kind:l,runs:e,most:i,open:n.includes(l.name),onToggle:s(()=>c(l.name),"onToggle")}))})]})}):null}s(A1,"ToolTable");function Z2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=a1(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(c=>m("div",{children:[a(Ri,{batch:n.id,label:r.get(c.run.folder),
onClick:s(()=>o(c.run.folder),"onClick"),run:c.run,store:t,target:e}),a("small",{children:c.label}),a("b",{children:r.get(c.run.folder)}),a("span",{children:c.value})]},c.label))}):null}s(Z2,"Verdicts");
function X2({batch:e,runs:t}){let n=i1(t),r=e.effort?dr.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",gs(n.seconds)],["Cost",
Xa(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,c])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:c})]},
i))})]})}s(X2,"Asked");function S1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:c,arranged:l,back:d,onArrange:u,onBack:p,onDeleted:f,onPlay:h,onRun:g,refresh:x,reread:y,again:b}){let C=ln(
{call:t.call,store:n,reread:y}),v=um({target:t,store:n,reread:y,onDeleted:f}),A=C.busy||v.busy,k=C.problem||v.problem,w=r.state==="running",S=Bn(w),{runs:N}=r,E=N.filter(B=>!["waiting","running"].includes(
B.state)).length,K=w?N.map(B=>s1(B,S)):N,M=s(async()=>{await C.ask(bh,{batch:r.id}),x()},"stop"),F=s(async()=>{let B=await C.ask(lh,{batch:r.id});B&&await mn(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=s(async()=>{let B=await C.ask(fl,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:T,model:U})=>({provider:T,model:U})),effort:r.effort,turns:r.turns});B?b.started(B.batch):x()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:an(
r)}),a("span",{className:"cs-bm-note",children:Lr(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(E+1,N.length)}\
 of ${N.length}`:r.state}),w?a(j,{disabled:A,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(j,{disabled:A,onClick:F,size:"sm",variant:"outline",children:"Export"}),w?null:a(j,{disabled:A,
onClick:s(()=>v.ask([r.id],an(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(j,{disabled:A||b.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(X2,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(Z2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(y1,{batch:r,catalog:i,labels:o,marks:c,onPlay:h,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:x,reread:y,running:w,runs:K,sort:l.sort,store:n,target:t}),w?null:a(A1,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:l.open,runs:N}),v.dialog]})}s(S1,"BatchView");var eR="custom";function Od(e){let t=ke({...Hi(je(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return he(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==eR&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let c=o.find(
l=>l.slug===i.provider);return!r||!!(c&&(c.models.includes(i.model)||c.partial||(c.total_models??0)>c.models.length))},"available")}},[n,t.isError])}s(Od,"useCatalog");var C1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),K1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function tR(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),c=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};c.all.push(r),t.set(i,c)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let c=i.filter(l=>l.state==="finished"&&l.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(l=>l.state==="finished").length,values:Object.fromEntries(sn.map(l=>[l.key,
C1(c.map(l.of).filter(K1))])),rating:C1(i.map(l=>l.rating).filter(K1))}})}s(tR,"modelRows");var nR=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function N1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let c=ke({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(ih,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),l=he(()=>c.data?.ok?c.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[c.data]),d=he(()=>tR(l??[]),[l]),u=he(()=>_d([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=c.data?.error||c.error?.message,f=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return l?m("div",{className:"cs-bm-batch",children:[
f,a("ul",{className:"cs-bm-compared",children:l.map(h=>m("li",{children:[a("b",{children:an(h)}),a("span",{className:"cs-bm-note",children:Lr(h)}),a("span",{className:"cs-bm-note",children:lm[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...sn.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Bi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:lm[h.kind]},"kind")]})}),a("td",{children:`${Dt(h.finished)} of ${Dt(
h.runs)}`}),...sn.map(g=>a("td",{className:nR(d.filter(x=>x.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[f,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(rt,{quiet:!0,children:"Reading the batches…"},"wait")]}s(N1,"CompareVie\
w");var R1=s((e,t)=>e.map((n,r)=>a(Kn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function B1({items:e,running:t}){let n=Dr(e);return n.flatMap((r,o)=>{let i=za(r,null),c=t&&
o===n.length-1;return[...R1(i.intro,`i${r.key}`),i.entries.length||c?a(Ha,{endedAt:i.end?.at??null,live:c,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...R1(i.outro,`o${r.key}`)]})}s(B1,"SimpleChat");var rR=6,oR=600,sR=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,fm=s(e=>e<10?`${e.toFixed(1)} s`:gs(e),"stepSeconds");function iR(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(iR,"sentCode");function aR(e){let t=Zn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(aR,"returnedCode");function lR(e){let t=e.split(sR);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(lR,"colored");function M1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,c]=R(!1),l=e.split(`
`,rR).join(`
`).slice(0,oR),d=!i&&l.length<e.length,u=d?`${l}…`:e,p=s(async()=>c(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?lR(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(M1,"Clamped");var P1=s(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),T1=$r(
({name:e,args:t,result:n,size:r,load:o,held:i,state:c,startedAt:l,took:d})=>{let[u,p]=R(null),f=u??{args:t,returned:n},h=iR(e,f.args),g=he(()=>typeof f.returned=="string"&&f.returned?aR(f.returned):null,
[f.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":c,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
c==="running"?m("span",{children:["running ",a(Ls,{since:l})]}):typeof d=="number"?a("span",{children:`took ${fm(d)}`}):null,g?a("span",{children:`returned ${Pd(r??n.length)} characters`}):null]}),a(P1,
{label:"Sent",children:h?a(M1,{code:h,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(P1,{label:"Returned",children:a(M1,{bad:c==="failed",code:g,more:x})}):null]})});var cR=[];function dR(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(hs,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(us,{assets:cR,named:!0,tool:e}),a(T1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(dR,"stepView");function uR(e){return a(hs,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${fm(e.took)}`}):null]})},`call${e.number}`)}s(uR,"callView");function pR(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>dR(o,n,r)):e.kind==="call"?uR(e):e.kind==="thought"||e.
kind==="assistant"?a(hs,{at:e.at,since:n,children:a(kd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(pR,"itemView");function _1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>pR(o,i,n,r))})})}s(_1,"TechnicalChat");var fR=2e3,mR=200,hR=32e3,gR=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function bR(e){let{message:t,notLoaded:n}=Ke(e);return n||e?.code===4007||gR.test(t.trim())}s(bR,"ref\
used");function xR(e,t,n){let[r,o]=R([]),[i,c]=R(!1),l=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return l.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),c(!1));let u=d.current,p=!1,f=null,h=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await l.current("session.transcript",{session_id:t,order:"\
oldest",limit:mR,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(bR(y)){c(!0);return}h+=1}!p&&(n||!x)&&(f=setTimeout(g,Math.min(fR*2**h,hR)))},"pull");return g(),()=>{p=!0,clearTimeout(f)}},[e.key,t,n]),{rows:r,gone:i}}s(xR,"useChatRows");var I1=[["s\
imple","Simple"],["technical","Technical"]],yR=I1.map(([e])=>e);function D1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:c,gone:l}=xR(e,t,n),d=he(()=>Cr(c,n,null,!0),[c,n]),u=d.
find(x=>x.kind==="user")?.at,[p,f]=R("simple"),h=I(null),g=I(!0);return de(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),l&&!c.length&&!i?o:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:I1.map(([x,y],b)=>a("button",{...xa(yR,p,b,f,!1),"aria-checked":x===p,onClick:s(
()=>f(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(B1,{items:d,running:n}):a(_1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(D1,"LiveChat");async function vR(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(iu,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[c,l]of Object.entries(i.cut))n.cut[c]={...n.cut[c],...l};r=i.next}return n}s(vR,"readStored");function O1({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=he(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),l=ke({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>vR(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=he(()=>l?Cr(l.messages,!1,null,!0,!0):null,[l]),u=Ge(async p=>{let f=await o.current(iu,{...i,call:p.call}).catch(()=>null),
h=f?.ok?f.call:null;return h&&{args:On(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return l&&{items:d,partial:l.partial,
cut:l.cut,seconds:l.seconds,whole:u}}s(O1,"useStoredChat");function wR(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(wR,"clockAt");var kR=s(e=>Zt({name:e})[1],"words");function G1({target:e,store:t,batch:n,run:r}){let o=ke({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(vh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(G1,"useTimeline");function L1({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:wR(t.at)}),a("span",{children:kR(t.tool)}),t.calls>1?a("small",{children:`×${Dt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Dt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Dt(e.more)} more`}):null]}):null}s(L1,"Timeline");var AR=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],F1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Dt(n)]),"byUse"),bs=s(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function mm({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(mm,"List");function SR({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(bs,{label:"Time",value:gs(t)}),a(bs,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Xa(e.cost?.usd)}),a(bs,{label:"Model calls",value:Dt(e.calls)}),a(bs,{label:"Tool calls",value:Dt(e.tool_calls)}),a(bs,{bad:e.tool_errors>0,label:"Mistakes",value:Dt(e.tool_errors)}),a(bs,
{label:"Builds",value:Dt(e.builds)}),e.kind?a(bs,{label:"Made with",value:zl[e.kind]}):null]})}s(SR,"Facts");function z1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:c,onBack:l,onPlay:d,refresh:u,
reread:p}){let f=je(),h=ln({call:e.call,store:t,reread:p}),g=G1({target:e,store:t,batch:n.id,run:r}),x=O1({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",C=y??r.live,v=Bn(b),A=s(
async()=>{await h.ask(ch,{batch:n.id,run:r.folder})&&(f.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=F1(C?.tools),
S=F1(g?.errors),N=a(L1,{data:g}),E=[r.game?.playable?a(el,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>Xn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${an(n)} · ${Lr(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Ri,{batch:n.id,
label:o,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(Bi,{catalog:i,label:o,marks:c,run:r}),m("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Id,{run:r}),y?a(Dd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),C?a(SR,{numbers:C,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(D1,{
fallback:N,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):N,m("aside",{className:"cs-bm-side",children:[C?a(mm,{label:"Tokens",rows:AR.map(([K,M])=>[K,Pd(C.tokens?.[M])])}):
null,w.length?a(mm,{label:"Tools",rows:w}):null,S.length?a(mm,{label:"Mistakes",rows:S}):null]})]})]})}s(z1,"RunView");var ER=600,CR=new Set(["STORE_CHANGED","FLAG_OFF"]),tl={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},U1=s(e=>Object.keys(tl).find(t=>tl[t].fields.includes(e)),"groupOf"),KR={prompt:null,text:"",models:[],
effort:"high"},hm=new Map;function NR(e,t){let n=new Set,r=new Set,o={...KR,...t},i=null,c={...o,problem:i,taken:0,alone:0},l=null,d=s(()=>{},"reread"),u=!1,p=!1,f=!1,h=0,g=0,x=0,y=0,b=null,C=s(()=>{c=
{...o,problem:i,taken:g,alone:x},n.forEach(w=>w())},"show"),v=s(w=>{let S=JSON.stringify(o.models);for(let[N,{fields:E}]of Object.entries(tl))r.has(N)||(o={...o,...Object.fromEntries(E.filter(K=>K in w).
map(K=>[K,w[K]]))});g+=JSON.stringify(o.models)===S?0:1},"refresh");async function A(){if(p){f=!0;return}if(u||!l||!r.size)return;let w=[...r],S=Object.fromEntries(w.flatMap(K=>tl[K].fields.map(M=>[M,
o[M]]))),N=[];r.clear(),p=!0,f=!1;try{let K=await l(yh,{store:e,...S});if(K?.ok){i=null,N=w.filter(F=>!tl[F].kept(K.setup,S));let M=g;v(Object.fromEntries(Object.entries(K.setup).filter(([F])=>!w.includes(
U1(F))))),x=g===M?x:Date.now()}else N=w,CR.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";C()}catch{N=w}finally{p=!1,y=Date.now()}let E=r.size>0||f;N.forEach(K=>r.add(K)),E&&A()}
s(A,"send");let k=s(()=>{clearTimeout(b),b=setTimeout(()=>{A()},ER)},"later");return{get:s(()=>c,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(S=>r.add(U1(S))),o={...o,...w},C(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(b),A()},"flush"),reach:s((w,S)=>{l=w,d=S},"reach"),answered:s((w,S)=>{u=!1,!p&&S>y&&(v(w),
C()),r.size&&k()},"answered")}}s(NR,"makeDraft");function j1(e,t){let n=JSON.stringify([e,t.store]);return hm.has(n)||hm.set(n,NR(t.store,t.setup)),hm.get(n)}s(j1,"draftFor");var RR=80;function gm({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(G,{name:"check",size:13}):null},"tick"),r]})}s(gm,"MenuChoice");function q1({effort:e,onChange:t}){let n=Rp(),r=dr.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return m("span",{className:"\
cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(G,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Bp,role:"menu",children:dr.map(([i,c])=>a(gm,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:c},i))}):null]})}s(q1,"EffortMenu");function Gd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:c,off:l=!1,onChoose:d,onSave:u,onDelete:p,onClosed:f}){let h=Rp(),[g,x]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,C=i||l;_(()=>{h.open||(x(null),f())},[h.open]);let v=s(async N=>{let E=h.opening(),K=await N;E()?K&&h.close():f()},"answered"),A=s((N,E)=>{
v(u(N,E))},"save"),k=s(N=>{h.close(),d(N)},"choose"),w=s((N,E,K)=>m("button",{disabled:E,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),S=g===
null?[n?w("Save changes",C||!r||!o,()=>A(n.name,n.id)):null,w("Save as new",C||!r,()=>x("")),n?w("Delete",C,()=>{v(p())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:RR,onChange:s(N=>x(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!C&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:C||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:h.root,children:[m("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:l,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(G,{name:"chevron-down",size:12})]}),h.open?m("div",
{className:"cs-bm-menu",onKeyDown:Bp,role:"menu",children:[m("div",{className:"cs-bm-choices",children:[...t.map(N=>a(gm,{disabled:C,on:N.id===n?.id,onClick:s(()=>k(N.id),"onClick"),children:N.name},N.
id)),a(gm,{disabled:C,on:!n,onClick:s(()=>k(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),S,c?a("p",{className:"cs-bm-note",role:"alert",children:c},"problem"):null]}):null]})}s(
Gd,"SavedMenu");var W1=24,BR=6,$1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(G,{name:"warning",size:12})}),"NotAvailable"),H1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function MR({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[c,l]=Ui(e),d=I(null),{providers:u}=t,
p=he(()=>Vr(u),[u]),f=he(()=>new Set(n.map(g=>fr(g.provider,g.model))),[n]),h=ji(u,c);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(qi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Ps(()=>{}):null,onStar:l,picked:s(g=>f.has(fr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:c,starredEmpty:"No starred models."})})}s(MR,"ModelPanel");function PR({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=wt(e.model);return m("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a($1,{}):a(pn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}s(PR,"ModelChip");function Y1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:c,
reread:l,show:d}){let u=n.lineups??[],{models:p}=o,f=ln({call:c,store:n.store,reread:l}),[h,g]=R(!1),x=I(null),[y,b]=R(null),C=n.lineups!==null&&n.asked>=o.alone,v=C?u.find(M=>y?M.id===y.id:H1(M.models,
p))??null:null;_(()=>{b(null),n.asked<o.alone&&l()},[o.taken]);let A=he(()=>Vr(i.providers),[i.providers]),k=s(M=>{let F=p.filter(P=>P.provider!==M.provider||P.model!==M.model);(F.length<p.length||p.length<
W1)&&(b({id:v?.id??null}),r.change({models:F.length<p.length?F:[...p,M]}))},"toggle"),w=s(async(M,F)=>{let P=await f.ask(uh,{id:F,name:M,models:p});return P&&(d({lineups:P.lineups}),b({id:P.lineup})),
!!P},"save"),S=s(async()=>{let M=await f.ask(dh,{id:v.id});return M&&(d({lineups:M.lineups}),b({id:null})),!!M},"remove"),N=s(M=>{let F=u.find(P=>P.id===M);b({id:F?.id??null}),F&&r.change({models:F.models})},
"choose"),E=s(M=>A.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),K=s(M=>`${M.provider}:${M.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,BR).map(M=>a("i",{children:a(pn,{className:"cs-bm-chip-mark",letters:E(M),slug:M.
provider})},K(M)))},"marks"):null,p.every(i.available)?null:a($1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(G,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:h,onOpenChange:g,children:h?m(yt,{className:"cs-bm-sheet",onCloseAutoFocus:s(M=>{M.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Gd,{busy:f.busy,changed:v?!H1(v.models,p):!0,chosen:v,items:u,off:!C,onChoose:N,onClosed:f.forget,onDelete:S,onSave:w,
problem:f.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(PR,{mark:E(M),missing:!i.available(M),onRemove:s(()=>k(M),"onRemove"),pair:M,provider:i.providers.find(F=>F.slug===M.provider)},K(M)))}),a(
MR,{catalog:i,ctx:e,full:p.length>=W1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(Y1,"ModelsBox");var TR=8e3;function V1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:c}=e,l=ln({call:r,store:e.store,reread:o}),d=c.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let x=t.choices(),y=await l.
ask(mh,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await l.ask(fh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),f=s(h=>{let g=c.find(x=>x.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Gd,{busy:l.busy,changed:d?.text!==n.text,chosen:d,items:c,onChoose:f,onClosed:l.forget,onDelete:p,onSave:u,problem:l.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:TR,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(V1,"PromptBox");function _R({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(c=>c.id===t.prompt&&c.text===t.text),i=s(async()=>{let c={text:t.text,models:t.models,effort:t.effort},l=await n.ask(fl,{request:r.requestFor(
JSON.stringify(c)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});l?r.started(l.batch):r.refresh()},"run");return m(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(G,{name:"play",size:13}),"Run"]})}s(_R,"RunBox");function Q1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let c=j1(t.key,n),l=se(c),d=Od(t),u=ln({call:t.call,
reread:r,store:n.store});return _(()=>c.reach(t.call,r)),_(()=>c.answered(n.setup,n.asked),[c,n.setup,n.asked]),_(()=>()=>c.flush(),[c]),[m("div",{className:"cs-bm-box",children:[a(V1,{call:t.call,draft:l,
kept:c,reread:r,show:o,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(Y1,{call:t.call,catalog:d,ctx:e,draft:l,kept:c,reread:r,show:o,state:n,target:t},"models"),a(q1,{effort:l.effort,onChange:s(
p=>c.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(_R,{change:u,draft:l,runs:i,state:n},"run")]},"foot")]},"box"),l.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:l.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(Q1,"Setup");function J1(){let e=ue(),t=dt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Wn;if(ue()!==e)throw new Error(
"The connection changed.");return gt(n,o,i)},"call")}}s(J1,"benchmarkTarget");var Z1=2e3,Ld="plugin.hermretro.benchmark";function X1({target:e,store:t,open:n}){let r=ke({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(xh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?Z1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ke({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(gh,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?Z1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,c=o.refetch,l=s(()=>{i(),n&&c()},"refresh");_(()=>typeof L.
onEvent=="function"?L.onEvent(Ld,l):void 0,[i,c,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:l}}s(X1,"useWatch");var IR=s(()=>ir().replaceAll("-","").slice(0,16),"requestId");function DR({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[c,l]=R(void 0),[d,u]=R(null),[p,f]=R(null),[h,g]=R(!1),[x,y]=R({}),b=I(
null),[C]=R(()=>Date.now()),v=Od(t),A=he(()=>Vr(v.providers),[v.providers]),{history:k,batch:w,refresh:S}=X1({target:t,store:n.store,open:c?.batch??null}),N=k.data?.ok?k.data.batches:null,E=N?.find(Y=>Y.
state==="running")??null,K=!!N&&k.dataUpdatedAt>=C;_(()=>{c===void 0&&K&&l(E?{batch:E.id}:null)},[c,K,E]);let M=c&&w.data?.ok&&w.data.batch.id===c.batch?w.data.batch:null,F=M&&c.run?M.runs.find(Y=>Y.folder===
c.run):null,P={catalog:v,marks:A,store:n.store,target:t},B=s(Y=>(b.current?.asked!==Y&&(b.current={asked:Y,request:IR()}),b.current.request),"requestFor"),T=s(Y=>{b.current=null,S(),l({batch:Y.id})},"\
started"),U=s(Y=>{l(null),f(Y)},"compare"),O=s(Y=>{l(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),f(V=>V?.some(ne=>Y.includes(ne))?null:V)},"close"),D=s(Y=>{S(),O(Y)},"left");
_(()=>typeof L.onEvent=="function"?L.onEvent(Ld,Y=>Y?.payload?.deleted&&O(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&g(!1)},[N]);let W=he(()=>_d(M?.runs??[],v),[M,v]),H=h?"\
All batches":"Benchmark",q=d&&M?.id===d.batch?M.runs.find(Y=>Y.folder===d.run):null,ce=s(Y=>{g1(()=>u(null)),u({batch:M.id,run:Y})},"onPlay");if(q)return a(b1,{...P,back:F?W.get(F.folder):an(M),batch:M,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:q},`play ${q.folder}`);if(F)return a(z1,{...P,batch:M,label:W.get(F.folder),onBack:s(()=>l({batch:M.id}),"onBack"),onPlay:ce,refresh:S,reread:r,run:F},"run");
if(M)return a(S1,{...P,again:{off:!!E,requestFor:B,started:T},arranged:x.batch===M.id?x:{},back:H,batch:M,ctx:e.ctx,labels:W,onArrange:s(Y=>y(V=>({...V.batch===M.id?V:{},...Y,batch:M.id})),"onArrange"),
onBack:s(()=>l(null),"onBack"),onDeleted:D,onPlay:ce,onRun:s(Y=>l({batch:M.id,run:Y}),"onRun"),refresh:S,reread:r},"batch");if(p&&!c)return a(N1,{...P,ids:p,onBack:s(()=>f(null),"onBack")},"compare");
if(c){let Y=w.data?.error||w.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(rt,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&N?.length?a(h1,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:U,onDeleted:D,onOpen:s(
Y=>l({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(eo,{id:"platformer"},"level"),i,a(Q1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!E,requestFor:B,started:T,refresh:S}},"setup"),N?.length?a(m1,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>l({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(DR,"Views");var bm=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function ek({shell:e}){let t=je(),n=J1(),r=[$,"benchmark",n.key],o=ke({queryKey:r,queryFn:s(async()=>{let l=Date.now();return{...await n.call(oh),asked:l}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),c=o.refetch;if(_(()=>typeof L.onEvent=="function"?L.onEvent(Ld,l=>l?.payload?.
reset&&void c()):void 0,[c]),o.data?.ok){let l=o.data.store;return bm(a(DR,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===l?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?bm([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):bm([i,a(rt,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(ek,"Benchmark");var tk=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var nk=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${qe};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var rk=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var OR="96px",GR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",LR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",ok=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${GR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${LR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${OR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var sk={id:"benchmark",label:"Benchmark",Page:ek,pad:"flush",css:[tk,ok,nk,rk],flag:"benchmark"};var xm=[Gw,Ty,Ww,n1,sk];var ik=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),ak=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var lk=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Fd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Fd,"rngOf");var St=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Xt=32;function ck(e){let t=Math.ceil(e.W/Xt)+1,n=Math.ceil((e.H+64)/Xt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,c)=>{let l=Math.max(0,Math.
floor(c.x/Xt)),d=Math.min(t-1,Math.floor((c.x+c.w)/Xt)),u=Math.max(0,Math.floor((c.y+64)/Xt)),p=Math.min(n-1,Math.floor((c.y+c.h+64)/Xt));for(let f=u;f<=p;f++)for(let h=l;h<=d;h++)i[f*t+h].push(c)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(ck,"indexColliders");function xs(e,t,n,r){let o=[],i=++e.stamp,c=Math.
max(0,Math.floor((n.x-8)/Xt)),l=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Xt)),d=Math.max(0,Math.floor((n.y-8+64)/Xt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Xt));for(let p=d;p<=u;p++)for(let f=c;f<=
l;f++)for(let h of t[p*e.gw+f])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(xs,"near");function en(e,t,n,r=.25){let o=null,i=null,c=!1;t.vy=Math.min(t.vy+r,5);let l=e.sGrid?
xs(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?xs(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of l)St(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,c=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,c=!0));t.x<0&&(t.x=0,c=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,c=!0)}let p=t.y+t.h,f=t.y;t.y+=t.vy;for(let h of l)St(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&f>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:c}}s(en,"physStep");function dk(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of xs(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of xs(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(dk,"solidAt");var ys=2,uk=1e3/60,FR=150,zR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function UR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ys),Math.ceil((i.right-n.left)/ys)])}return r}s(UR,"flatSpans");function pk({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:c,setTimer:l,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:f,motion:h,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,C="",v="",
A="",k=null,w=null,S=null,N=0,E=null,K=null,M=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ys}px`);let F=s(()=>{k!==null&&c(k),k=null,S=null},"pause"),P=s(H=>{if(k=null,g()||
M()){F();return}N+=Math.min(100,H-(S??H)),S=H;let q=0;for(;N>=uk&&q<4;)b.step(),N-=uk,q++;q&&b.render(),k=i(P)},"frame"),B=s(()=>{if(w=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){F();return}let q=Math.ceil(H.width/ys),ce=Math.ceil(H.height/ys),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=UR(e,t),ne=JSON.stringify(V),ee=ql(e,p),te=zR(ee.rgb);if(ee.
css!==A&&e.style.setProperty("--cs-at-bg",ee.css),A=ee.css,!b||b.W!==q||b.H!==ce||C!==ne){let me=b;if(b=n(o),b.build(q,ce,{flat:V}),C=ne,t.style.width=`${q*ys}px`,t.style.height=`${ce*ys}px`,b.attach(
t,te),M())for(let le=0;le<90;le++)b.step();me&&Object.assign(b,{score:me.score,coinsGot:me.coinsGot}),(Y||me?.arriving)&&(b.arrive(),b.arriving=Y),b.render()}else v!==te&&(b.setPalette(te),b.render());
!!b.arriving!==Y&&(Y&&b.arrive(),b.arriving=Y,b.render()),v=te,!M()&&k===null&&(k=i(P))},"sync"),T=s((H,q=!b)=>{g()||w!==null||E||(q?E=u(()=>{E=null,B()}):w=l(B,H))},"schedule"),U=s(()=>{E?.(),E=null,
w!==null&&d(w),w=null},"cancelSync"),O=s(()=>{(g()||M())&&F(),!E&&(U(),T(0))},"motionChanged"),D=s(()=>{if(g())F(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let H=f("data-at-f\
lat",()=>T(FR)),q=y(()=>T(0));K=s(()=>{H(),q()},"unwatchPage")}U(),T(0,!0)},"visibilityChanged"),W=x(D);return h?.addEventListener("change",O),D(),()=>{F(),U(),K?.(),W(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",O)}}s(pk,"runAttract");function mk(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let c=0;for(;c<e.cols;){let l=e.at(c,i);if(n(l)&&!n(e.at(c,i-1))){let d=c;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:c*24,x1:(d+1)*24,y:e.oy+i*24}),c=d+1}else c++}}let r=[];for(let i of t){let c=Math.max(0,i.x0),l=Math.min(e.W,i.x1);l-c>=12&&r.push({...i,x0:c,x1:l})}let o=[];for(let i of r)for(let c of jR(
e,i))c.id=o.length,o.push(c);e.surfaces=o}s(mk,"buildSurfaces");function jR(e,t){let n=s(l=>{let d={x:l-10/2,y:t.y-28,w:10,h:28-.5};for(let u of xs(e,e.sGrid,d))if(St(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],c=null;for(let l=Math.ceil(r);l<=o+1;l++){let d=l<=o&&n(l);d&&c===null&&(c=l),!d&&c!==null&&(l-1-c>=2&&i.push({...t,x0:Math.max(t.x0,c-
4),x1:Math.min(t.x1,l-1+4),l:c,r:l-1}),c=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(jR,"standRuns");function qR(e,t){let n=s((i,c)=>{let l={x:i-10/
2,y:c-28,w:10,h:28-.5};for(let d of xs(e,e.sGrid,l))if(St(l,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;
for(;o>=r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(qR,"trimSpan");function ws(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(ws,"surfaceAt");function Fr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},c=r!=="walk",l=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let f=i.x+10/2,h=Math.abs(o-f)>1.2?Math.sign(o-f):0;i.vx=h*1.4;let g=en(e,i,l>0||!1,.25);if(l>0&&l--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!c){if(h===0)return null;continue}if(p===0)continue;return{s:ws(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}c=!0}return null}s(Fr,"simulate");function hk(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let c=0;c<200;c++){let l=o.x+10/2;o.vx=Math.abs(r-l)>1.2?Math.sign(r-l)*1.4:0;let d=en(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
c>0)return d.ground.mover?null:i}return null}s(hk,"trail");function vm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let c=en(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(c.ground)return c.ground.mover?null:ws(e,r.x+10/2,r.y+28)}return null}s(vm,"landsFrom");var fk=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function gk(e,t){let n=new Map,r=s((l,d,u,p)=>{if(!l||!l.s||l.s===t)return;let f=l.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(l.s.id);(!h||f<h.cost)&&n.set(l.s.id,{to:l.s.id,tx:d,lx:u,mode:p,cost:f})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let l=t.l+i;l<t.r-6;l+=i)o.add(Math.round(l));let c=e.oneways.some(l=>!l.mover&&Math.abs(l.y-t.y)<.5&&l.x<=t.x0+1&&l.
x+l.w>=t.x1-1);for(let l of o){for(let d of fk)r(Fr(e,l,t.y,"jump",l+d),l,l+d,"jump");for(let d of fk)r(Fr(e,l,t.y,"djump",l+d),l,l+d,"djump");if(c)for(let d of[-21,0,21])r(Fr(e,l,t.y,"through",l+d),l,
l+d,"through")}for(let[l,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Fr(e,l,t.y,"walk",l+d*u),l,l+d*u,"walk");return[...n.values()]}s(gk,"edgesFor");function Ud(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Ud,"withoutMovers");function bk(e){Ud(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,gk(e,t))})}s(bk,"buildEdges");function xk(e,t){let n=e.surfaces.filter(l=>Math.abs(l.y-e.groundY)<1),r=s(()=>{let l=new Set;for(let d of n)if(!l.has(d.id))for(let u of ks(e,d.id).dist.keys())l.add(
u);return l},"reach"),o=s(l=>Math.round((l-e.oy)/24),"rowOf"),i=new Set,c=0;for(let l=0;l<90;l++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,S)=>S.y-w.y);if(!u.length)break;let p=u[0],
f=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((w,S)=>{if(w>=e.gTop-1||S<0||S+2>=e.cols)return!1;for(let N=S;N<S+3;N++)if(!t(N,w)||e.at(N,w)!==0||e.at(N,w-1)!==0||e.at(N,w-2)!==0||e.
at(N,w+1)!==0||N>0&&e.at(N-1,w)!==0&&N===S||e.at(N+1,w)!==0&&N===S+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let S of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(f+w,S)){x={r:f+w,c:S};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:C}=x;for(let w=C;w<C+3;w++)e.grid[b*e.cols+w]=5;let v={x:C*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let A=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Xt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Xt));w++)for(let S=Math.max(0,Math.floor(v.x/Xt));S<=Math.min(A-1,Math.floor((v.x+v.w)/Xt));S++)e.oGrid[w*A+S].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!qR(e,k)){i.add(p.id);continue}e.surfaces.push(k),Ud(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,gk(e,w))}),c++}return c}s(xk,"connect");function ks(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,c=1/0;for(let[l,d]of n)!o.has(l)&&d<c&&(c=d,i=l);if(i===null)break;o.add(
i);for(let l of e.edges.get(i)||[]){let d=c+l.cost;d<(n.get(l.to)??1/0)&&(n.set(l.to,d),r.set(l.to,{from:i,e:l}))}}return{dist:n,prev:r}}s(ks,"shortest");function yk(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let c=e.prev.get(r);if(!c)return null;o=c.e,r=c.from}return o}s(yk,"firstEdge");function vk(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(St({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&St({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),c=n*r>38e4?56:42,l=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<c),"crowded"),d=s((x,y)=>{let b=[];for(let C of x){
let v={x:C.x,y:C.y,w:12,h:16};if(i(v)||l(v))return null;b.push(C)}for(let C of b)y&&(C.arc=y),e.coinSpots.push(C);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Ud(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(C=>C.mode==="jump"&&Math.abs(C.lx-C.tx)>=40&&e.surfaces[C.to].y<=y.y+4).sort(()=>t()-.5);for(let C of b){
let v=hk(e,C.tx,y.y,C.lx);if(!v)continue;let A=[],k=null;for(let K of v)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let w=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(w.length<3)continue;let S=Math.floor((w.length-Math.min(4,w.length))/2),N={from:x,to:C.to,tx:C.tx,lx:C.lx,coins:[]},E=d(w.slice(S,S+Math.min(4,w.length)),N);if(E){N.coins=
E,e.arcs.push(N);break}}}});let f=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&h[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of h)x.sort(()=>t()-
.5);let g=[];for(let x=0;h.some(y=>y.length);x++){let y=h[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=f)break;if(e.arcs.some(C=>C.from===x.id||C.to===x.id)&&t()<(c<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let C=0;C<y&&e.coinSpots.length<f;C++){let v=x.l+C*b,A=v+b,k=A-v>=90&&t()<.6?3:2,w=30,S=t()<.25?52:0,N=(k-1)*w,E=v+N/2+t()*Math.max(
0,A-v-N);d(Array.from({length:k},(K,M)=>({x:Math.round(E+(M-(k-1)/2)*w)-6,y:x.y-22-S})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let A of e.surfaces)
x.x+6>=A.l-1&&x.x+6<=A.r+1&&A.y>=x.y+16&&(!b||A.y<b.y)&&(b=A);if(!b)return!1;let C={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(St(C,y))return!0;let v={...C,vy:-6.6};for(let A=0;A<90;A++){if(en(e,v,
!1),St(v,y))return!0;if(v.vy===0&&A>2)break}return!1})}s(vk,"placeCoins");function wk(e,t,n,{flat:r=[]}={}){let o=Fd(n),i=Math.ceil(e/24),c=Math.max(4,Math.floor(t/24)),l=t-c*24,d=new Uint8Array(i*c),u=s((P,B)=>P<0||P>=i||B<0||B>=c?0:d[B*i+P],"at"),p=s((P,B,T)=>{P>=0&&P<i&&
B>=0&&B<c&&(d[B*i+P]=T)},"set"),f=s(P=>l+P*24,"cellY"),h=s((P,B)=>B>=1,"free"),g=c-2;for(let P=0;P<i;P++)p(P,g,1),p(P,g+1,2);let x=new Uint8Array(i),y=s((P,B)=>{for(let T=Math.max(0,P);T<=Math.min(i-1,
B);T++)x[T]=1},"claim"),b=s((P,B)=>{for(let T=P;T<=B;T++)if(T<2||T>i-3||x[T])return!1;return!0},"open"),C=[],v=s((P,B,T)=>{for(let U=1;U<=T;U++)p(P,g-U,6),p(P+1,g-U,6);C.push({c:P,dir:B,h:T,x:P*24,y:f(
g-T),timer:60+Math.floor(o()*300)}),y(P-1,P+2)},"pipe");for(let[P,B]of r)y(Math.floor(P/24)-1,Math.ceil(B/24));if(i>=10&&c>=6){!x[1]&&!x[2]&&(v(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let B=0;B<P*3&&C.length<2+P;B++){let T=4+Math.floor(o()*(i-8));b(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let A=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let B=0;B<P*6&&A.length<
P;B++){let U=3+Math.floor(o()*(i-6-2));if(b(U-2,U+2+1)){for(let O=U;O<U+2;O++)p(O,g,0),p(O,g+1,0);A.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(c>=9){let P=Math.floor(i/22);for(let B=0,T=0;B<P*6&&T<P;B++){
let U=2+Math.floor(o()*2),O=3+Math.floor(o()*(i-6-2*U));if(b(O-1,O+2*U)){for(let D=0;D<U;D++)for(let W=0;W<=D;W++)p(O+D,g-1-W,8),p(O+2*U-1-D,g-1-W,8);y(O-1,O+2*U),T++}}}if(c>=18){let P=Math.floor(i/30);
for(let B=0,T=0;B<P*8&&T<P;B++){let U=4+Math.floor(o()*Math.min(6,c/4)),O=4+Math.floor(o()*(i-9)),D=b(O-1,O+2);for(let W=1;W<=U+2&&D;W++)for(let H=O-1;H<=O+2;H++)(!h(H,g-W)||u(H,g-W)!==0)&&(D=!1);if(D){
for(let W=1;W<=U;W++)p(O,g-W,8),p(O+1,g-W,8);p(O-1,g-U,5),p(O+2,g-U,5),y(O-1,O+2),T++}}}let k=[],w=s((P,B,T=3)=>{for(let U=0;U<=T;U++)if(u(P,B+U)!==0&&U>0)return!1;return u(P,B)===0},"clear");{let P=[];
for(let B=g-3;B>=1;B-=3)P.push(B);P[P.length-1]>1&&P.push(1),P.forEach((B,T)=>{let U=T===P.length-1,O=(T%2?0:3)+Math.floor(o()*2),D="";for(;O<i;){let W=U?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let te=O;te<
Math.min(i,O+W);te++)H.push(te);let q=s(te=>u(te,B-1)===0&&(B<2||u(te,B-2)===0),"head"),ce=H.filter(te=>h(te,B)&&u(te,B)===0&&q(te)&&w(te,B,2)),Y=H.filter(te=>h(te,B)&&u(te,B)===0&&q(te)&&w(te,B,2)),V=o();
(U||T===0)&&(V=0);let ne=V<.52?"ledge":V<.84?"brick":"qline";ne===D&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(B>g-4||Y.length<3||Y.some(te=>!h(te,B+1)||u(te,B+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&Y.length<3&&(ne="ledge");let ee=!1;if(ne==="ledge")for(let te of ce)p(te,B,5),ee=!0;else if(ne==="brick"){for(let me of Y)p(me,B,3);let te=Y[1+Math.floor(o()*(Y.length-2))];p(te,B,4),ee=!0}else if(ne===
"island"){for(let te of Y)p(te,B,1),p(te,B+1,2);ee=!0}else{for(let te=0;te<Y.length;te+=2)p(Y[te],B,4);ee=!0}ee&&(D=ne),O+=W+(ee?2+Math.floor(o()*2):1)}})}let S=[];if(e>=300&&c>=8)for(let P of[1,-1]){
let B=Math.max(4,Math.floor(i/4)),T=[];for(let D=3;D<g-3;D++)for(let W=0;W<B;W++){let H=P>0?i-1-W:W;(u(H,D)===5||u(H,D)===3)&&u(H,D-1)===0&&u(H-P,D-1)===0&&h(H,D-1)&&T.push([H,D])}if(!T.length)continue;
let[U,O]=T[Math.floor(o()*T.length)];p(U,O-1,7),S.push({c:U,r:O-1,x:U*24,y:f(O-1),timer:100+Math.floor(o()*200),dir:-P})}let N=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(u(P,g)===1&&u(P,g-1)===0&&u(P+
1,g-1)===0){N={x:P*24+11,y:f(g),h:Math.min(5,g-2)*24};break}}for(let P of A){let B=g-3,T=P.c0*24-40,U=(P.c1+1)*24-8+48;for(let O=Math.floor(T/24)-1;O<=Math.ceil(U/24);O++)for(let D of[B,B-1])u(O,D)===
5&&p(O,D,0);for(let O=Math.floor(T/24)-2;O<=Math.ceil(U/24)+1;O++)for(let D of[B-2,B-3])(u(O,D)===3||u(O,D)===4)&&p(O,D,5)}let E=[],K=[];for(let P=0;P<c;P++){let B=0;for(;B<i;){let T=u(B,P);if(T===1||
T===2||T===3||T===6||T===7||T===8){let U=B;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,P));)U++;E.push({x:B*24,y:f(P),w:(U-B+1)*24,h:24,kind:"tile"}),B=U+1}else if(T===4){let U={c:B,r:P,x:B*24,y:f(P),active:!0,
bump:0,reset:0};k.push(U),E.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),B++}else if(T===5){let U=B;for(;U+1<i&&u(U+1,P)===5;)U++;K.push({x:B*24,y:f(P),w:(U-B+1)*24,h:8,kind:"ledge"}),B=U+1}else B++}}
let M=[];for(let P of A){let B=f(g-3);if(B<48)continue;let T=P.c0*24-40,U=(P.c1+1)*24-8,O={x:T,y:B,w:48,h:8,x0:T,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(O),K.push(O)}let F={W:e,H:t,cols:i,rows:c,
oy:l,gTop:g,grid:d,at:u,solids:E,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:C,pits:A,movers:M,cannons:S,flag:N,rng:o,groundY:f(g)};ck(F),mk(F),bk(F),F.steps=xk(F,h),vk(F,o),F.decos=[];for(let P=0;P<
i;P++){if(u(P,g)!==1||u(P,g-1)!==0)continue;let B=o();B<.22?F.decos.push({type:"bush",x:P*24,y:F.groundY}):B<.36?F.decos.push({type:"flower",x:P*24+4,y:F.groundY,ph:Math.floor(o()*60)}):B<.42&&F.decos.
push({type:"tree",x:P*24,y:F.groundY})}return F}s(wk,"buildLevel");var kk={pickGoal(e){let t=this.L,n=this.girl,r=ks(t,e.id),o=[],i=s((f,h,g)=>{let x=null;for(let y of t.surfaces)f>=y.x0-2&&f<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),c=this.coinsLeft(),
l=c.all?1-c.n/c.all:0;for(let f of this.coins){if(!f.on||f.arc||f.loose&&!f.rest||f.skipUntil>this.frame)continue;let h=i(f.x+6,f.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:f,s:h,x:f.x+6,jump:f.y+16<h.y-28+2,w:(f.loose?2.2:1+this.rng()*.5)*(1+2*l),cost:g,far:l>.5})}for(let f of t.arcs){let h=f.live.filter(x=>x.on).length;if(!h||f.skipUntil>this.frame)continue;let g=r.
dist.get(f.from);g!==void 0&&o.push({kind:"arc",ref:f,s:t.surfaces[f.from],x:f.tx,jump:!1,w:(.5+.35*h)*(1+2*l),cost:g,far:l>.5})}for(let f of t.blocks){if(!f.active||f.skipUntil>this.frame)continue;let h=i(
f.x+24/2,f.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:f,s:h,x:f.x+24/2,jump:!0,w:1.3,cost:g})}for(let f of this.items){let h=i(f.x+11,f.y+f.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:f,s:h,x:f.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(f=>f!==e&&r.dist.has(f.id));for(let f of d){let h=this.frame-(n.seen.get(f.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let x=Math.abs(f.y-t.groundY)<1,y=(t.groundY-f.y)/t.groundY;o.push({kind:"wander",s:f,x:f.l+this.rng()*(f.r-f.l),jump:!1,w:g*(x?1.5:1+.35*y),cost:r.dist.get(f.id),
far:!0})}let u=null,p=-1;for(let f of o){if((f.kind==="block"||f.kind==="coin")&&Math.abs(Math.max(f.s.l,Math.min(f.s.r,f.x))-f.x)>(f.kind==="block"?6:8))continue;let h=f.w*(.6+this.rng()*.8)/(1+f.cost/
(f.far?520:140));h>p&&(p=h,u=f)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,c={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},l=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!l&&p>0&&c.vy>=-.5&&(c.vy=-5.2,l=!0);let f=c.x+10/2;c.vx=Math.abs(n-f)>1.2?Math.sign(n-f)*1.4:0;let h=c.y+28,g=en(i,c,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&St(c,u)){if(!(r.stompable&&c.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,y=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!St(c,y))&&!!ws(i,c.x+10/2,c.y+28)}if(c.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let c=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),l=c(0);if(Math.abs(l.x+10-r)<160&&l.y>o-170&&l.y<o+20&&!this.safeJump(r,o,e,{...l,w:20,h:12,path:c,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(vm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(vm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),c=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||c&&Math.abs(o-t)<32){let l=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+l,alt:[o+l,o+r.vx*22,o+l*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let l=e.ground.mover?null:ws(this.L,t,n),d=e.
ground.mover?"mover":l?l.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?ws(this.L,t,n):null;if(!o){for(let l of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Fr(this.L,t,n,l,t+d);if(u&&u.s){this.startExec(l,t+d);return}}return}let i=ks(this.L,o.id),c=this.L.surfaces.filter(l=>i.dist.has(l.id)&&Math.hypot((l.l+l.r)/2-t,l.
y-n)>160);if(c.length){let l=c[Math.floor(this.rng()*c.length)];e.goal={kind:"wander",s:l,x:(l.l+l.r)/2,jump:!1,w:1,cost:i.dist.get(l.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let l=e.exec;l.t++,!l.dj&&!e.ground&&e.vy>=-.5&&(l.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(l.target-r)>1.2?Math.sign(l.target-r):0,e.ground||(l.left=!0),(e.ground&&l.left&&l.t>1||l.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let l=e.ground.mover?null:ws(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let f of p)if(d.box?this.safeJump(r,o,f,d.box):(()=>{let h=Fr(
t,r,o,"jump",f);return h&&h.s&&h.rise>=d.need})()){u=f;break}if(u===null&&!e.retreat){let f=Math.max(l?l.l:r,Math.min(l?l.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(f-r)>8&&(e.retreat=50,e.retreatTo=f)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(l){
e.seen.set(l.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(l);let p=e.goal;if(p)if(p.s.id===l.id){let f=p.
x-r;Math.abs(f)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(f)}else{e.pathsFrom!==l.id&&(e.paths=ks(t,l.id),e.pathsFrom=l.id);let f=yk(
e.paths,l.id,p.s.id);f?Math.abs(f.tx-r)<=1.4?(e.x=f.tx-10/2,e.wait>0?e.wait--:f.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(f.lx,f.mode))?e.wait=6:(this.startExec(f.mode,f.lx),n=Math.abs(f.lx-r)>1.2?
Math.sign(f.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(f.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,f=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[f*56,f*28,0,-f*28,-f*56,f*84,-f*84]:[f*56,f*34],g=!1;for(let x of h){let y=Fr(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
f*40,-f*40,f*70,-f*70]){let y=Fr(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=en(t,e,e.through>0);e.through>0&&e.
through--;let c=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&c&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(c||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&c&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let l of this.coins)l.on&&St(e,l)&&(l.on=!1,this.coinsGot++,this.score+=100,this.sparkle(l.x,l.y),this.lastCoin=this.frame);if(!this.coins.some(l=>l.pending)){let{n:l,
all:d}=this.coinsLeft();d&&l<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let l of this.items)St(e,l)&&(l.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,l.x,l.y-6),this.sparkle(l.x+4,l.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var WR=[-1,1],HR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],$R={bug:[20,15],spiny:[20,14],blob:[18,13]},Ak={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let c=0;c<80;c++){let l=en(t,o,!1);if(l.wall)break;if(l.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=en(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(c=>Math.abs(c.x-i.x-14)<40&&Math.abs(c.y-i.y)<28))){let c=n(),l=c<.5?
"bug":c<.75?"spiny":"blob",d=$R[l];this.enemies.push({kind:l,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(l==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:l==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(c=>c.x1-c.x0>=72&&c.y<e.groundY-1);if(i.length){let c=i[Math.
floor(n()*i.length)],l={x:c.x0,w:c.x1-c.x0};this.enemies.push({kind:"bug",x:l.x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let c=i.
kind==="blob"?i.res:en(e,i,!1);if(c.wall&&i.t>500&&e.pipes.some(l=>i.y+i.h>l.y&&i.y<l.y+l.h*24&&(i.vx>0?Math.abs(i.x+i.w-l.x)<3:Math.abs(i.x-l.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(c.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&c.ground&&Math.abs(i.y+i.h-e.groundY)<1){let l=i.vx>0?i.x+i.w:i.x;l>e.tunnel.x0&&l<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(c.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let l=i.vx>0?i.x+i.w+1:i.x-1;dk(e,l,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),St(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let c=i+1;c<this.enemies.length;c++){let l=this.enemies[i],d=this.enemies[c];
if(l.state!=="walk"||d.state!=="walk"||!St(l,d)||Math.abs(l.y-d.y)>3)continue;let u=Math.sign(l.x-d.x)||1;l.vx=Math.abs(l.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let c={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};St(t,c)&&(t.vy>0&&t.y+28-c.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,c.x,c.y),this.sparkle(c.x+4,c.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,c.x,c.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,St(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of WR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of HR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Sk={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},jd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Sk,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Sk,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var YR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],wm=YR.map(e=>[...e].reverse().join("")),VR=22,qd=12,Wd=15,km=s(([e,t])=>[VR-1-e,t],"ngM"),Am={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(km),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(km),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(km)},Ek=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],QR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Nk(){return Array.from({length:40},()=>Array(30).fill("."))}s(Nk,"ngGrid");function zr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(zr,"ngPut");function rl(e,t,n,r){t.forEach((o,i)=>{for(let c=0;c<o.length;c++)o[c]!=="."&&zr(e,n+c,r+i,o[c])})}s(rl,"ngStamp");function Sm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let c=Math.abs(r-t),l=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=c+l;for(;zr(e,t,n,i),!(t===r&&n===o);){let f=2*p;f>=l&&(p+=l,t+=d),f<=c&&(p+=c,n+=u)}}s(Sm,"ngLine");function ol(e,t,n,r,o,i){
Sm(e,t,n,r,o,i),Sm(e,t+1,n,r+1,o,i)}s(ol,"ngThick");var Hd=s(e=>e*Math.PI/180,"ngRad");function Ck(e,t,n,r,o,i){let c=e+Math.sin(Hd(n))*o,l=t+Math.cos(Hd(n))*o,d=n+r;return{kx:c,ky:l,ex:c+Math.sin(Hd(
d))*i,ey:l+Math.cos(Hd(d))*i}}s(Ck,"ngLimb");function Rk(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Rk,"ngOutline");function $d(e,t,n=()=>!0){let r=Nk();t(r),Rk(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s($d,"n\
gLayer");var As={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Kk(e){let t=Nk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),c=["b","f"].map(E=>{let[K,M]=e.legs[E];return{k:E,...Ck(n+(E==="f"?1:-2),i,K,-M,
r,o)}}),l=e.lift==null?38-Math.max(...c.map(E=>E.ey)):-e.lift;i+=l;for(let E of c)E.ky+=l,E.ey+=l;let d=e.lean||0,u=i-2,p=u-Ek.length,f=p+1,h=n-qd+d,g=p-wm.length+1+(e.lag||0),x=s(E=>{let K=n+d+(E==="\
f"?As.dx:-As.dx),[M,F]=e.arms[E];return{sx:K,...Ck(K,f+1,M,F,As.upper,As.fore)}},"arm"),y=s((E,K)=>{let M=As.thick?ol:Sm,F=As.ink||"W";M(E,K.sx,f+1,K.kx,K.ky,F),M(E,K.kx,K.ky,K.ex,K.ey,F),As.hand&&zr(
E,K.ex,K.ey+1,"W")},"drawArm"),b=s((E,K,M)=>{let F=Math.round(K.ex),P=Math.round(K.ey)+1;for(let B=-1;B<=(M?2:1);B++)zr(E,F+B,P,"K");zr(E,F,P-1,"K"),zr(E,F+1,P-1,"K")},"shoe"),C=wm.slice(Wd),v=C.map(E=>E.
slice(0,qd-1)),A=C.map(E=>".".repeat(qd-1)+E.slice(qd-1));rl(t,v,h,g+Wd);let k=x("b");$d(t,E=>y(E,k));let w=c[0];$d(t,E=>{ol(E,n-2,i,w.kx,w.ky,"W"),ol(E,w.kx,w.ky,w.ex,w.ey,"W")}),b(t,w,!1),rl(t,QR[e.
skirt||"still"],n-6,u),rl(t,Ek,n-5+d,p);let S=c[1];if($d(t,E=>{ol(E,n+1,i+1,S.kx,S.ky,"W"),ol(E,S.kx,S.ky,S.ex,S.ey,"W")},(E,K,M)=>!(M==="K"&&K<i+1)),b(t,S,!0),rl(t,wm.slice(0,Wd),h,g),rl(t,A,h,g+Wd),
e.blink)for(let[E,K]of Am.open)zr(t,h+E,g+K,"W");if(e.eyes==="x"){for(let[E,K]of Am.hurtW)zr(t,h+E,g+K,"W");for(let[E,K]of Am.hurtK)zr(t,h+E,g+K,"K")}let N=x("f");return $d(t,E=>y(E,N)),Rk(t),t.map(E=>E.
join(""))}s(Kk,"ngDraw");var JR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Bk(){let e={};for(let[t,n]of Object.entries(JR))e[t]=Array.isArray(n)?n.
map(Kk):Kk(n);return e}s(Bk,"ngFrames");var Mk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Pk=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Tk=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Em=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],_k=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Ik=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Cm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Dk=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Ok=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Gk=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Lk=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Fk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],zk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Uk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function qr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(qr,"canvas");function jr(e,t){let n=qr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let c=0;c<
o.length;c++){let l=o[c];l!=="."&&t[l]&&(r.fillStyle=t[l],r.fillRect(c,i,1,1))}}),n}s(jr,"sprite");function ZR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
c=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),l=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!c(u,d)&&(c(u-1,d)||c(u+1,d)||c(u,d-1)||c(u,d+1))&&l.push([u,d]);n.fillStyle=t;for(let[d,u]of l)
n.fillRect(d,u,1,1);return e}s(ZR,"outlined");function Ur(e,t){let n=jr(e,t);return[n,jk(n)]}s(Ur,"pair");function jk(e){let t=qr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(jk,"flipped");var XR=Bk();function qk(e){let t=jd[e],n=s((i,c)=>{let l=i[0].length+2,d=jr([".".repeat(l),...i.map(u=>"."+u+"."),".".repeat(l)],c);return t.girlLine&&
ZR(d,t.girlLine),[d,jk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(XR).map(([c,l])=>[c,Array.isArray(l[0])?l.map(d=>n(d,i)):n(l,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:Ok.map(i=>Ur(i,t.bug)),bugFlat:Ur(Gk,t.bug),spiny:Lk.map(i=>Ur(i,t.spiny)),blob:Fk.map(i=>Ur(i,t.blob)),blobFlat:Ur(zk,t.blob),bat:Uk.map(i=>Ur(i,t.bat)),bullet:Ur(Pk,t.bullet),cannon:Ur(
_k,t.cannon),coin:Mk.map(i=>jr(i,t.coin)),coinHud:jr(Ik,t.coin),wing:Ur(Tk,t.wing),heart:jr(Cm,{K:t.hud[0],R:t.hud[2]}),heartOff:jr(Cm,{K:t.hud[0],R:t.hud[4]}),spark:Dk.map(i=>jr(i,{W:t.spark})),q:jr(
Em,{K:t.block[3]}),qHi:jr(Em,{K:t.block[2]})}}s(qk,"makeSprites");var eB={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},tB={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},sl=new Map;function Wk(e,t){return sl.has(e)||(sl.size>300&&sl.clear(),sl.set(e,t())),
sl.get(e)}s(Wk,"remember");function Yd(e,t){return Wk(`t|${e}|${t}`,()=>{let n=qr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(eB[o]?.split(" ")||[]).forEach((l,d)=>{
for(let u=0;u<5;u++)l[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Yd,"pixelText");function Hk(e,t){return Wk(`s|${e}|${t}`,()=>{let n=qr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=tB[e[o]];if(i)for(let c=0;c<15;c++){if(i[c]!=="1")continue;let l=o*4+c%3+1,d=Math.floor(c/3)+1;r.fillStyle="#000",r.fillRect(l+1,d+1,1,1),r.fillStyle=t,r.fillRect(l,d,1,1)}}return n})}s(Hk,"smal\
lText");function $k(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let c=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,c,o+2),c+=9;c+=6,t.drawImage(i.coinHud,c,o+1),c+=10;let l=Yd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(l,c,o+2),c+=l.width+6;let d=Yd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Yd("DEMO PLAY",n.hud[3]),p=Yd("WORLD 1-1",n.hud[1]),f=r-6-u.width;e.frame%70<48&&t.drawImage(u,f,o+2);let h=Math.round(r/2-d.width/2);h>c+8&&h+d.width<f-8&&t.drawImage(d,h,o+2),r>420&&
c+14+p.width<h-12&&t.drawImage(p,c+14,o+2)}s($k,"drawHud");var nB=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),rB=[[3,3],[20,3],[3,20],[20,20]],oB=[[4,4],[19,4],[4,19],[19,19]],sB=[0,0,1,2,3],iB=[-6,-2,2,6],aB=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Yk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=jd[e],this.spr=qk(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=qr(t,n+2),i=o.getContext("2d");for(let c=0;c<n+2;c++)for(let l=0;l<t;l++){if(!(r.some(p=>(l-p.cx)**2+(c-
p.cy)**2<=p.r*p.r)&&c<=n))continue;let u=!r.some(p=>(l-p.cx)**2+(c-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||c>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(l,c,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=qr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(nB);for(let y=0;y<r;y++){let b=y/r*h,C=Math.min(
h-1,Math.floor(b)),v=b-C;for(let A=0;A<n;A++){let k=C;C<h-1&&v>.78&&(k=(A+y)%2===0?C+1:C),C<h-1&&v>.9&&(k=C+1-((A+y*3)%4===0?1:0));let w=(y*n+A)*4,S=x[k];g.data[w]=S[0],g.data[w+1]=S[1],g.data[w+2]=S[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let C=-9;C<=9;C++)for(let v=-9;v<=9;v++)v*v+C*C<=81&&(v+4)**2+(C-2)**2>40&&i.fillRect(y+v,b+C,1,1)}}this.stars=[];let c=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):c.push(y)}}let l=e.groundY,d=s((h,g,x,y,b,C)=>{i.fillStyle=C;for(let v=0;v<n;v++){let A=Math.round(g+h*(.5+.5*Math.sin(v*x+b))+h*.35*Math.sin(v*y+b*2));i.fillRect(v,l-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),c.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of c)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=qr(n,r),p=u.getContext("2d"),f=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let x=e.at(g,h),y=g*24,b=e.oy+h*24;x===1?this.drawGround(p,y,b,!f(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,h)!==5,e.at(g+1,h)!==5):x===8&&this.drawStone(p,y,b)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let l of this.stars){let d=(o+l.ph)%l.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
l.lvl?n.cloud[1]:i,e.fillRect(l.x,l.y,1,1),u&&l.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.
clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),
t.flag){let l=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],l+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
l+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],l+u,d+p-1,1,1)}e.drawImage(this.spr.q,l+5,d+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let d=l.
x0;d<l.x1+l.w;d+=6)e.fillRect(Math.round(d),l.y+12,2,1)}for(let l of t.blocks){let d=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,d,24,24),this.px(
e,n.block[0],l.x+1,d+1,22,22),this.px(e,n.block[2],l.x+1,d+1,22,1),this.px(e,n.block[2],l.x+1,d+1,1,22),this.px(e,n.block[1],l.x+1,d+24-2,22,1),this.px(e,n.block[1],l.x+24-2,d+1,1,22);for(let[p,f]of rB)
this.px(e,n.block[3],l.x+p,d+f,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,l.x+7,d+5)}else{this.px(e,n.used[1],l.x,d,24,24),this.px(e,n.used[0],l.x+1,d+1,22,22);for(let[u,p]of oB)this.px(e,n.used[1],
l.x+u,d+p,2,2)}}for(let l of t.pits){let d=l.c0*24,u=(l.c1-l.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let f=0;f<u;f++)(f+(o>>3))%6<2&&this.px(e,n.water[1],d+f,p,1,1);for(let f=0;f<
u;f+=1)(f*3+(o>>4))%11===0&&this.px(e,n.water[1],d+f,p+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let d=o+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.
px(e,n.deco[2],l.x+2+d,l.y-10,5,4),this.px(e,n.deco[2],l.x+3+d,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+d,l.y-9,1,2)}for(let l of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(
l.y)-d)}for(let l of this.coins){if(!l.on||l.loose&&l.life<120&&o&4)continue;let d=sB[(o+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state===
"emerge"||l.state==="leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let d=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(d))}
for(let l of this.bullets)e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let c=this.girl;if(this.arriving){let l=c.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(l+42*Math.cos(u)-6),Math.round(c.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(c.y+28+2),36,2)}if(!(c.inv>0&&o&4&&c.power<=
0)){let d=c.stun>0||c.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:c.stun>0?u=d.hurt:c.ground?c.cheerT>0?u=d.cheer[c.cheerT>>3&1]:c.landT>0?u=d.land:c.skidT>0&&c.vx!==0?u=d.skid:
c.vx!==0?u=d.run[Math.floor((c.dist||0)/3)%8]:u=c.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=c.vy<-1.6?d.jumpUp:c.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=c.spin>0&&!c.ground&&(c.spin>>2)%2?-c.face:c.face;c.spin>
0&&!c.stun&&!c.ground&&(u=d.jumpTop);let f=u[p>0?0:1];e.drawImage(f,Math.round(c.x+10/2-f.width/2),Math.round(c.y+28-f.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Hk(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];
let d=l.t<7?2:1;e.fillRect(Math.round(l.x),Math.round(l.y)-d,d,d)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];
for(let d of iB)e.fillRect(Math.round(l.x+d*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||$k(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let c=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,c.grass[0],t,n,24,1),this.px(e,c.grass[1],t,n+1,24,3);for(let l=0;l<24;l++){let d=(l*7+t)%5<2?1:0;this.px(e,c.grass[1],
t+l,n+4,1,d+1),this.px(e,c.grass[2],t+l,n+5+d,1,1)}for(let l=1;l<24;l+=4)this.px(e,c.grass[0],t+l,n+2,1,1);o&&this.px(e,c.grass[2],t,n,1,6),i&&this.px(e,c.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let c=this.p;if(this.px(e,c.dirt[0],t,n,24,24),i){this.px(e,c.dirt[2],t,n+24-2,24,2);for(let l=1;l<24;l+=3)this.px(e,c.dirt[2],t+l,n+24,1,1+l%2)}for(let[l,d]of aB)this.px(e,c.dirt[1],t+l,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var il=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Fd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=wk(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let c=Math.max(3,Math.round(t/90));for(let u=0;u<c;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let l=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
l;let d=ks(o,l.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),c=10+Math.floor(o()*6),l=[];for(let d=0;d<4;d++)l.push({cx:6+o()*(i-12),cy:c-4-o()*(c-8),r:4+o()*(c*.55)});return l.push({cx:i/2,cy:c-5,r:c*.5}),{x:t,y:n,vx:r,circles:l,w:i,
h:c,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(en(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(il.prototype,kk,Ak,Yk);var Vk={id:"platformer",css:[lk],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=pk({host:e,canvasEl:r,
makeWorld:s(i=>new il(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Vd=[Vk];var Qk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Jk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Zk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Q};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:22px
34px 18px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 34px/1 ${qe};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-subhead{align-it\
ems:center;
display:grid;grid-template-columns:1fr minmax(0,4fr) 1fr;margin-bottom:18px}.cs-opt-subhead h2{margin:0;overflow-wrap:anywhere}.cs-opt-subhead button{appearance:none;background:none;border:0;color:var\
(--ui-accent);
cursor:pointer;font:700 16px/1 ${Q};justify-self:start;padding:6px;text-transform:uppercase}.cs-opt-subhead button:hover{color:var(--ui-text-primary)}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:24px;\

justify-content:center;margin:20px 0 26px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;font:700 16px/1 ${qe};padding:0;text-transform:upper\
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
scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 16px;align-items:center;cursor:pointer;display:grid;font:700 18px/1 ${qe};grid-template-columns\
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
h3{color:var(--ui-text-primary);font:700 26px/1 ${qe};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${Q};margin:0}.cs-opt-dlg form{display:grid;gap:14px}\

.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${qe};letter-spacing:.12em;outline:none;
padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${Q};letter-spacing:\
normal;
text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:pointer;font:700 19px/\
1
${qe};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}.cs-opt-dlg butto\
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
span:has(button+button){min-width:100px}.cs-opt-row>span{gap:8px;padding-left:6px}}`;var Xk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
cursor:pointer;font:700 18px/.9 ${qe};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function eA(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[dc,Xk,Sp,Zk,Jk,...Vd.flatMap(n=>n.css??[]),...e.flatMap(t),Qk].join("")}s(eA,"composeStyles");var lB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),cB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),tA=/^[a-z][a-z0-9-]*$/,dB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Mi=s(e=>typeof e=="function","isFunction");function uB(e,t=ik){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((c,l)=>{let d=`page/pages/${c?.id??`<#${l}>`}/index.js`;if(!c||typeof c!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${l+
1}`);return}(!tA.test(c.id??"")||r.has(c.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(c.id)}`);let u=Array.isArray(c.tabs)?c.tabs:[],p=c.flag!=null||!Mi(c.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);l===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(c.id),i.push(...nA(c,d,
lB,n,t,p).map(h=>({...h,owner:c.id}))),!Mi(c.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let f=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!tA.test(h?.id??"")||f.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Mi(h?.Page)||n.push(`${g}: a tab needs a Page component`),f.add(h?.id),i.push(...nA(h??{},g,cB,n,t,p||h?.flag!=null).
map(x=>({...x,owner:c.id})))}});for(let{kind:c,name:l,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!dB.test(l)||!l.startsWith(`${u}.`)?n.push(`${d}: ${c} "${l}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[c].has(l)&&n.push(`${d}: ${c} "${l}" is declared twice; one page owns each name`),o[c].add(l);for(let{kind:c,name:l,where:d,value:u}of i)c===
"listens"&&!o.events.has(l)?n.push(`${d}: listens to "${l}", which no page declares in events`):c==="listens"&&!Mi(u)?n.push(`${d}: listens["${l}"] must be a function (payload, ctx) => ...`):c==="cont\
ributes"&&!o.slots.has(l)?n.push(`${d}: contributes to "${l}", which no page declares in slots`):c==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Mi))&&n.push(`${d}: contributes["${l}"] must b\
e a list of components`);return n}s(uB,"pageProblems");function nA(e,t,n,r,o,i){for(let l of Object.keys(e))n.has(l)||r.push(`${t}: unknown field "${l}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let l of["Badge","BelowPlayer","OverPlayer","register"])e[l]!=null&&!Mi(e[l])&&r.push(`${t}: ${l} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let l of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${l}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(l=>typeof l=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let c=[];for(let l of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[l]??{}))(l==="events"||l==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${l}["${d}"] needs a one-line description (what it is, the payload or props)`),c.push({kind:l,
name:d,value:u,where:t});return c}s(nA,"describe");function pB(e,{events:t,slots:n}){let r=uB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(c=>({owner:i.id,item:c}))]);for(let{owner:i,item:c}of o)
Object.entries(c.events??{}).forEach(([l,d])=>t.declare(l,i,d)),Object.entries(c.slots??{}).forEach(([l,d])=>n.declare(l,i,d));for(let{owner:i,item:c}of o)Object.entries(c.contributes??{}).forEach(([l,
d])=>d.forEach(u=>n.fill(l,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:c})=>Object.entries(c.listens??{}).map(([l,d])=>({name:l,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(pB,"wirePages");var Km=pB(xm,{events:Ii,slots:tp});$w(eA(xm));var rA=Km.pages,Nm=s(e=>rA.find(t=>t.id===e)??null,"pageById");function oA(e,t=rA){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(oA,"visiblePages");var fB=yn();function sA(e){let t=fB(e);for(let n of Km.
registers)n(e);for(let{name:n,fn:r}of Km.listeners)t.add(Ii.on(n,o=>{t.active()&&r(o,e)}))}s(sA,"startPages");var Qd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Ss=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],mB=["games","benchmark"],Jd=Object.fromEntries(Ss.map(e=>[e.id,mB.includes(e.id)?"keep":"delete"])),Pm=s(
e=>Ss.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ll(e){return e?.route?.connectionId||L.activeConnectionId?.()||"local"}s(ll,"connectionOf");function Tm(){try{return L.
state.profile?.get?.()??null}catch{return null}}s(Tm,"appProfile");var al="resetDone",Bm=["history","logs","games","benchmark","chats","settings","toolchain"],hB=6e5,Mm=s(e=>Ss.find(t=>t.id===e)?.label??
e,"label");function iA(e,t={},n=Ss){let r={...e},o={};for(let{id:l}of Ss)n.some(d=>d.id===l)||(r[l]="keep");for(let[l,d]of Object.entries(t))d&&(r[l]="keep",o[l]=d);let i=s((l,d,u)=>{r[l]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let c={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(c.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(c.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:c}}s(iA,"settleChoices");function _m(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Bm.filter(t).map(n=>({id:n,label:Mm(n)})),...t("profile")?[{id:"profile",label:Mm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(_m,"resetSteps");
async function gB(e,t){if(typeof L.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await L.deleteProfile(e.route??Ae),Gh(
t,e.route)}s(gB,"deleteStudioProfile");async function Rm(e,t,n={}){let r=await An(e,Th,{part:t,...n},hB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Mm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Rm,"backendPart");function aA(e){let t=Le(e,al);return t&&typeof t=="object"?t:null}s(aA,"pendingReset");function Im(e){Te(
e,al,null)}s(Im,"forgetReset");function bB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ll(t)}s(bB,"sameInstall");async function Dm(e){try{return Xs(await An(e,Nn,{action:"status"},15e3))}catch{
return Xs(null)}}s(Dm,"installIdle");async function lA({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:c,root:l,version:d,parts:u,owner:p,onStep:f=s(()=>{},"onStep")}){let h=p,g=_m(t),x=new Set,
y=s(()=>Pm(u).filter(v=>!x.has(v.id)).map(v=>v.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:c},C=t.profile==="delete";for(let[v,A]of g.entries()){f(v);try{
if(A.id!=="update"&&!x.has("profile")){let k=await Qt(i);if(k.length)throw new Error(Yn(k,"reset hermretro"))}if(A.id==="stop")await Rm(o,"stop",{parts:g.map(k=>k.id).filter(k=>Bm.includes(k))});else if(Bm.
includes(A.id))b.deleted+=await Rm(o,A.id);else if(A.id==="profile"){let k=ue();await gB(i,p);let w=ue();k===p&&p.profile===Ae&&w.profile==="default"&&w.connectionId===p.connectionId&&w.id===p.id+1&&(h=
w),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===Ae&&(b.ambient="default"),c&&await Rm(c,"links")}else if(c){let k={profile:c.profile,connectionId:n},w=Vs(e,k),S=Le(
e,w),N=Le(e,Zo);if(N&&!bB(N,c))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let E=s(K=>Te(e,w,{at:Date.now(),...K,connectionId:ll(c),profile:c.profile}),
"mark");Te(e,al,b),b.update=await pa({install:c,pending:S,version:d,root:l,owner:h,studio:!C&&i?{...i,owner:h}:null,busy:s(()=>Qt(C?null:i),"busy"),confirmInstallIdle:s(()=>Dm(C?c:i??c),"confirmInstal\
lIdle"),mark:E,refused:s(()=>Te(e,w,null),"refused"),remember:s(K=>{Sn(e,k,{...K,root:l,from:d})&&Te(e,w,null),Te(e,al,{...b,update:{kind:"updated",restart:K.restart}})},"remember")}),b.update.kind===
"partial"&&E({...Le(e,w),error:b.update.error??null})}}catch(k){b.failed={step:A.label,error:String(k?.message??k)},b.deleted+=k?.removed??0,k?.partly&&(x.add(A.id),b.kept=y());break}A.id!=="stop"&&A.
id!=="update"&&(x.add(A.id),b.kept=y())}return b.update&&Te(e,al,b),b}s(lA,"runReset");var Om=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],dA="reset",Zd=s(e=>e.typed.trim().toLowerCase()===dA,"typedReset");function xB(e,t){let n=t[e]??{},r=n.bytes>0?Ct(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(xB,"detail");function yB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[xB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a($m,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Om,sizing:"equal",value:e.choices[n]})})]},n))})}s(yB,"Choose");function cA({title:e,kind:t,ids:n,parts:r,notes:o={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Ss.find(c=>c.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Ct(r[i].bytes):
"")})]},i))})]})}s(cA,"Column");function vB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(cA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(cA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:dA})]}),a(ul,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(vB,"Confirm");function wB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(wB,"Steps");function kB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(kB,"versionLine");function AB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Ct(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",kB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(AB,"Done");function SB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(yB,{reset:e});case"confirm":return a(vB,{reset:e});case"running":return a(wB,{
reset:e});default:return a(AB,{reset:e})}}s(SB,"body");function EB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Zd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(EB,"footer");var CB={running:"Resetting hermretro",done:"hermretro is reset"};function Xd({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":CB[e.phase]??"Factory reset hermretro"})}),SB(e),a(Gt,{className:"cs-rst-foot",children:EB(e)})]})})}s(Xd,"ResetDialog");var KB="No studio profile",NB="Not made by hermretro";async function eu(e,t){let r=(typeof L.profileRoutes=="function"?await L.profileRoutes()??[]:[]).find(o=>at(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(eu,"profileOn");async function uA(e,t,n=[]){let o=(typeof L.profileRoutes=="function"?await L.profileRoutes()??[]:[]).filter(c=>(c.connectionId||"local")===e).map(at),
i=[...new Set([Ae,t,...o].filter(c=>c&&!n.includes(c)))];for(let c of i){let l=await eu(c,e);if(l)try{let d=await An(l,Et,{sync:!1},6e4);if(d?.ok)return{status:d,answered:l}}catch{}}return null}s(uA,"\
statusOn");async function pA(e){let t;try{t=await An(e,du,{},12e4)}catch(n){throw Ke(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(pA,"readPlan");async function RB(){let e=ue(),t=ll({route:null}),n=Tm(),r=await uA(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,c=o.profile?.studio??{},l=!!(o.profile?.is_studio||c.exists&&c.ours&&c.installed),d=l?i.profile===Ae?i:await eu(Ae,t):null;if(l&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await pA(u),f=!l&&!!c.exists;if(d&&!p.parts.profile?.ours){let v=await uA(t,n,[Ae]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,f=!0,{status:o,answered:i}=v,u=i,p=await pA(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,x=g?await eu(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await An(x,du,{},12e4).then(v=>!!v?.ok,()=>!1):!1,b=d?null:f?NB:KB,C=!!h?.linked||h?.profile===
Ae;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(C?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof L.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(RB,"readContext");function tu(e){let t=je(),[n,r]=R(()=>{let C=aA(e);return C?{phase:"done",summary:C}:{phase:"closed"}}),[o,i]=R(Jd),[c,l]=R(!1),[d,u]=R(""),p=n.context??null,f=Pm(p?.parts),h=iA(o,
p?.locked,f);_(()=>{if(n.phase!=="loading")return;let C=!0;return RB().then(v=>C&&r({phase:"choose",context:v}),v=>C&&r({phase:"failed",error:String(v?.message??v)})),()=>{C=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let C=n.summary?.install;C&&An(C,Et,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(A=>({...A,version:v.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let C=_m(h.choices);r(A=>({...A,phase:"running",steps:C,step:0})),_n(!0);let v;try{v=await lA({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{
_n(!1),h.choices.toolchain==="delete"&&(wl(),t.resetQueries({queryKey:Fo}))}r(A=>({...A,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Im(e),i(Jd),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{l(!0);try{let C=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(C&&ll({route:null})!==C||v&&Tm()!==v)throw new Error("Hermes is on another connection now.");
let A=ue(),k=await eu(v,C);if(!k)throw new Error("The gateway is unavailable.");let w=await Qt(k);if(w.length)throw new Error(Yn(w,"restart"));let S=await Dm(k);if(S)throw new Error(S);if(A!==ue())throw new Error(
"The active Hermes profile changed.");await L.restartGateway()===!0&&Im(e)}catch(C){L.notify({kind:"error",message:`The gateway did not restart: ${String(C?.message??C)}`})}finally{l(!1)}},"restart");
return{...n,offered:f,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((C,v)=>{u(""),i(A=>({...A,[C]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Jd).
map(C=>[C,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(C=>({...C,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(C=>({...C,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof L.restartGateway=="function",restarting:c,restart:s(()=>{b()},"restart")}}s(tu,"useReset");function fA({ctx:e}){let t=tu(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Qd}),a(Ip,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(jm,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Xd,{reset:t})]})}s(fA,"SettingsPage");var mA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var hA={hermes:mA};var bA="background",nu=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],gA=ye(null);function BB(e){let t=Le(e,bA);return nu.some(n=>n.id===t)?t:nu[0].id}s(BB,"storedLook");function ru(e){
let t=se(gA)??BB(e),n=Ge(r=>{e.storage.set(bA,r),gA.set(r)},[]);return[t,n]}s(ru,"useLook");var ou=new Map(Vd.map(e=>[e.id,e]));function MB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,c=new n.ResizeObserver(()=>{c.disconnect(),i=n.setTimeout(o,0)});return c.observe(r),()=>{
c.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),c=n.matchMedia?.("(prefers-color-scheme: dark)"),l=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",l),c?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",l),c?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let c=`[${o}]`,l=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(c));for(let g of d)h.has(g)||(l?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(l?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(c)||h.querySelector?.(c)),"hasMarker"),f=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return l?.observe(r),u(),f.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{f.disconnect(),l?.disconnect()}},
"observeLayout")}}s(MB,"browserEnv");function xA({background:e,shown:t}){let n=I(null);return de(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:MB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(xA,"BackgroundSlot");var PB=1230;function yA({id:e}){let t=I(null),[n,r]=R(0);return de(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
c=s(()=>r(o.clientWidth/PB),"measure"),l=typeof i=="function"?new i(c):null;return c(),l?.observe(o),()=>l?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(xA,{background:ou.get(e),shown:!0})})})}s(yA,"BackgroundPreview");function vA({ctx:e}){let[t]=ru(e),[n,r]=R(ep),o=t==="blank"?null:n,[i,c]=R([]);de(
()=>{let d=s(()=>r(ep()),"update");return d(),Xg(d)},[]),o&&!ou.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let l=o&&ou.has(o)&&!i.includes(o)?[...i,
o]:i;return de(()=>{l!==i&&c(l)},[l,i]),l.map(d=>a(xA,{background:ou.get(d),shown:d===o},d))}s(vA,"BackgroundLayer");var TB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function cl({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i,heading:c,preview:l}){return{id:e,label:t,value:n,gap:r,tone:o,note:i,heading:c,preview:l}}s(
cl,"row");function tn({choices:e,current:t,choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(l=>l.id===t)),c=s(l=>n(e[(i+l+e.length)%e.length].id),"step");return{...cl({...o,value:e[i]?.label}),
change:r||e.length<2?null:c}}s(tn,"choiceRow");function su({on:e,set:t,...n}){return tn({...n,choices:TB,current:e,choose:t})}s(su,"toggleRow");function Pt({run:e,...t}){return{...cl(t),open:e??null}}
s(Pt,"actionRow");function sr({screen:e,...t}){return{...cl(t),screen:e}}s(sr,"screenRow");function Fn(e){return cl(e)}s(Fn,"infoRow");function wA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,
current:i,switchTo:c,...l}){let{change:d}=o?tn({...l,choices:o,current:i,choose:c}):{};return{...cl(l),title:n,picked:e,pick:t,verb:r,change:d}}s(wA,"itemRow");function Wr({studio:e,setting:t,label:n,heading:r,forcedOn:o=!1,choices:i}){let{status:c,statusKey:l}=e,d=je(),u=c?.[t],p=s(async g=>{let x=await we(ml,{key:t,value:g}).catch(y=>({ok:!1,error:et(y,"ch\
ange this setting")}));if(!x?.ok){L.notify({kind:"error",message:x?.error||"The setting could not be changed."});return}d.setQueryData(l,y=>y&&{...y,...x.settings}),d.invalidateQueries({queryKey:un})},
"set"),f={id:t,label:n,heading:r,locked:o};if(!o&&typeof u!="boolean")return Fn(f);let h=o||u;return i?tn({...f,choices:i,current:h,choose:p}):su({...f,on:h,set:p})}s(Wr,"useHermesSetting");var _B=[{id:!1,label:"Build now"},{id:!0,label:"Plan first"}];function IB(e){let t=pr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Uo("")},...t]}s(IB,"efforts");function DB({ctx:e,back:t}){let{
pick:n,providers:r,pending:o,slug:i,chooseModel:c}=Tl(e),l=r.flatMap(d=>d.models.map(u=>wA({id:`${d.slug}:${u}`,label:Ms(u),title:u,value:d.name,picked:d.slug===i&&u===n.model,choose:s(()=>{c(d,u),t()},
"choose")})));return!o&&!l.length&&l.push(sr({id:"providers",label:"Model providers",screen:kA})),{rows:l,start:Math.max(0,l.findIndex(d=>d.picked))}}s(DB,"useModelRows");var OB={title:"Model",useRows:DB};
function GB(){let e=po({checks:!1}),t=e.binding.current,n=t?.data.completed&&t.data.studio_route&&tt(t),{catalog:r,busy:o,error:i,refresh:c,manage:l}=wa(n?t:null),d=e.error||i;_(()=>{d&&L.notify({kind:"\
error",message:d})},[d]);let p=(n?r?.providers??[]:[]).filter(f=>f?.authenticated).map(f=>Fn({id:`provider:${f.slug}`,label:f.name||f.slug,value:"Connected",tone:"good"}));if(!p.length){let h=i||e.error||
t&&!n?"Unavailable":o||!n?"…":"None";p.push(Fn({id:"providers",label:"Connected providers",value:h}))}return{start:p.length,rows:[...p,Pt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?l:null}),
Pt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?c:null})]}}s(GB,"useProvidersRows");var kA={title:"Providers",useRows:GB};function LB({ctx:e,studio:t}){let[n,r]=Tu(),o=Tl(e),i=Wr({studio:t,
setting:"live_player",heading:"After each successful build",label:"Refresh playable copy"}),c=o.pick.effort??"";return{rows:[tn({id:"start",heading:"New games",label:"First step",choices:_B,current:n,
choose:r}),sr({id:"model",heading:"AI models",label:"New chat model",value:o.pick.model?Ms(o.pick.model):"Choose model",screen:OB}),o.effortOpen&&!ur(o.caps)&&tn({id:"effort",label:"Reasoning effort",
choices:IB(o.caps),current:c,choose:s(l=>o.change({effort:l}),"choose")}),o.fastOffered&&su({id:"fast",label:"Fast mode",on:o.pick.fast===!0,set:s(l=>o.change({fast:l}),"set")}),sr({id:"providers",label:"\
Model providers",value:o.connected==null?"":`${o.connected} connected`,screen:kA}),i]}}s(LB,"useBuildRows");var AA={id:"build",label:"Build",useRows:LB};var Lm="HermRetro Recorder",FB="https://github.com/HermRetro/hermretro-recorder",SA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},Gm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function EA(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),c=I(null),
l=I(!1);async function d(u,p){let f=c.current;if(!(l.current||!f)){l.current=!0,r(!0);try{let h=await it(f,Mh,{action:u,reviewed:p},18e4);if(f!==c.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&L.notify({kind:"success",message:"Recorder verified."})}catch(h){f===c.current&&tt(f)&&(u==="status"&&t({state:"unreleased"}),L.notify({kind:"e\
rror",message:h.message}))}finally{l.current=!1,f===c.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=dt();if(!u){t({state:"unreleased"});return}return c.current={owner:ue(),revision:ct.
get(),route:u.route},d("status"),()=>{c.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(EA,"useRecorder");function zB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=EA(),[c,l]=R(!1),d=t?.release&&Gm[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{l(x),o("prepare")},"ask"),f=c?"Uninstall":r&&Gm[r.state],h=c?r?.installed:r?.release,g=f&&h&&a(
ns,{title:`${f} ${Lm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":f,danger:c,disabled:n,run:s(()=>{o(c?"remove":"install",r)},"run")}]});return{rows:[u&&Fn({id:"\
version",label:"Version",value:u}),Fn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),Fn({id:"status",label:"Status",value:SA[t?.state]??"…"}),d&&Pt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Pt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Pt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Pt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(FB)},"run")})],dialog:g}}s(zB,"useRecorderRows");var UB={title:Lm,useRows:zB};function CA(){let{plan:e}=EA(),t=e?.release&&Gm[e.state]||
SA[e?.state]||"…";return sr({id:"recorder",heading:"Recording",label:Lm,value:t,screen:UB})}s(CA,"useRecorderRow");var jB=["loading","choose","confirm"];function KA(e){_(()=>{e&&L.notify({kind:"error",message:e})},[e])}s(KA,"useNotifyError");function qB(){let e=po({checks:!1});return KA(e.error),{rows:[],below:a(ba,
{binding:e.binding.current})}}s(qB,"useImageRows");var WB={title:"Image generation",useRows:qB};function HB({reset:e}){let t=s(()=>Zd(e)&&e.run(),"go");return a(ns,{title:"Type reset",onCancel:e.back,
onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Zd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"\
onChange"),spellCheck:!1,value:e.typed})})}s(HB,"TypeReset");function $B({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>jB.includes(r.current.
phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:c})=>tn({id:i,label:c,note:n.forced[i]??n.notes[i],choices:Om,current:n.
choices[i],choose:s(l=>n.choose(i,l),"choose"),locked:!!n.forced[i]})),Pt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Pt({id:"reset",label:"Reset",tone:"danger",run:n.phase===
"choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(HB,{reset:n})}}s($B,"useResetRows");var YB={title:"Reset",useRows:$B};function VB({removal:e}){return a(ns,{title:"Remove downloaded tools",onCancel:e.
cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("p",{children:lc})})}s(VB,"RemoveDialog");function QB({studio:e}){let t=po({checks:!1}),
n=I(null),r=cc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),o=t.state?.first,i=!!(o?.completed&&o.studio_route),c=o?.state==="repair",l=s((d,u)=>()=>!t.busy&&
void t.act(()=>t.request(d,{},u)),"run");return KA(t.error),{rows:[Pt({id:"tools",label:"Game tools",value:c?"Repair":o?.completed?"Ready":"",tone:c?"warn":"good",heading:"Installation",run:c?l("retry\
_install"):i?l("verify"):null}),vr(o)&&Pt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:l("repair_profile",24e4)}),i&&Pt({id:"remove",heading:"Removal & reset",label:"Remove down\
loaded tools",tone:"danger",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),sr({id:"reset",label:"Factory reset",tone:"danger",screen:YB})],dialog:r.state==="confirm"&&a(VB,{removal:r})}}
s(QB,"useToolsRows");var JB={title:"Tools & reset",useRows:QB};function ZB({ctx:e,studio:t}){let[n,r]=ru(e),o=Wr({studio:t,setting:"image_generation",heading:"AI artwork",label:"Allow image generation"}),
i=a("div",{className:n==="blank"?"cs-opt-preview blank":"cs-opt-preview",children:n!=="blank"&&a(yA,{id:n},n)});return{rows:[tn({id:"background",heading:"Appearance",label:"Background",choices:nu,current:n,
choose:r,preview:i}),o,t.status?.image_generation&&sr({id:"images",label:"Image provider & model",screen:WB}),Fn({id:"version",heading:"Installation",label:"Studio version",value:t.status?.plugin?.version??
""}),sr({id:"tools",label:"Tools & reset",screen:JB})]}}s(ZB,"useStudioRows");var NA={id:"studio",label:"Studio",useRows:ZB};var XB=[{id:"screen",label:"Screen only"},{id:"device",label:"Chromatic"}],eM=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],tM=Zr.map(e=>({id:e,label:Gl(e)}));async function nM(e){let t=await zt(_h).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){L.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await mn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(nM,"openSkinsFolder");function rM({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(rM,"SkinArt");function oM({ctx:e,studio:t}){let[n,r]=ta(e),o=n.view==="devic\
e",i=ke({queryKey:[$,"optionSkins",t.scope],queryFn:s(u=>t.read(u,p=>p(qn,{})),"queryFn"),enabled:t.ready&&o,staleTime:0,retry:!1}),c=fn(t.games.find(u=>u.imageVersion)??null,t.ready),l=(i.data?.skins??
[]).map(u=>({id:u.id,label:u.name})),d=l.some(u=>u.id===n.finish)?n.finish:i.data?.skin??"";return{rows:[tn({id:"view",heading:"Emulator",label:"Player view",choices:XB,current:n.view,choose:s(u=>r({view:u}),
"choose")}),o&&tn({id:"skin",label:"Device skin",choices:l,current:d,choose:s(u=>r({finish:u}),"choose")}),o&&Pt({id:"skins",label:"Open skins folder",run:s(()=>{nM(e)},"run")}),!o&&tn({id:"scale",label:"\
Screen scale",choices:tM,current:n.scale,choose:s(u=>r({scale:u}),"choose")}),tn({id:"panel",heading:"When the player opens",label:"Playtest panel",choices:eM,current:n.panel,choose:s(u=>r({panel:u}),
"choose")})],beside:o?a(rM,{screen:c?.thumb??null,skin:d,url:i.data?.ok?i.data.url:null}):c?.thumb&&a("img",{alt:"",className:"cs-opt-game",src:c.thumb,"data-scale":n.scale})}}s(oM,"usePlayerRows");var sM={
id:"player",label:"Player",useRows:oM};function iM({ctx:e,studio:t}){let n=t.deviceSetup,r=ga(t.status?.deps?.device_cli);return{rows:[Wr({studio:t,setting:"hardware_enabled",heading:"Device access",label:"\
Allow hardware tools"}),Pt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?()=>{n.start()}:null}),Pt({id:"firmware",label:"Firmware & activation",value:"Open guide",run:s(()=>{e.
os.openExternal(kn.quickstart)},"run")}),CA()],dialog:n.dialog}}s(iM,"useChromaticRows");var aM={id:"chromatic",label:"Chromatic",useRows:iM},lM=[{id:!1,label:"Standard"},{id:!0,label:"Full Custom"}];
function cM({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Wr({studio:e,setting:"flag_custom_games",heading:"New games",label:"Game development",choices:lM,forcedOn:t(
"custom_games")}),Wr({studio:e,setting:"flag_discover",heading:"Experimental pages",label:"Show Discover",forcedOn:t("discover")}),Wr({studio:e,setting:"flag_benchmark",label:"Show Benchmark",forcedOn:t(
"benchmark")})]}}s(cM,"useLabsRows");var dM={id:"labs",label:"Labs",useRows:cM},RA=[AA,sM,aM,NA,dM];var uM=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function MA(e,t=!1,n=!1){return uM.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(MA,"footHints");function pM({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(c=>{c.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(pM,"Value");var BA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function PA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return de(()=>{let c=i.current,l=c?.querySelector(".on"),d=l?.previousElementSibling,u=d?.classList.contains("cs-opt-heading")?d.offsetTop:l?.offsetTop;l&&u<c.scrollTop?c.scrollTop=u:l&&l.offsetTop+
l.offsetHeight>c.scrollTop+c.clientHeight&&(c.scrollTop=l.offsetTop+l.offsetHeight-c.clientHeight)},[t,e.length,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((c,l)=>[
c.heading?a("div",{className:"cs-opt-heading",role:"heading","aria-level":3,children:c.heading},`${c.id}-heading`):null,c.gap?a("div",{className:"cs-opt-gap"},`${c.id}-gap`):null,m("div",{"aria-curren\
t":l===t||void 0,className:["cs-opt-row",c.preview?"preview":"",c.pick?"pick":"",l===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(l),c.pick?c.pick():c.screen&&c.open()},"onClick"),onKeyDown:l===
t?void 0:BA(["Enter"," "]),onKeyUp:l===t?void 0:BA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&l!==t&&r(l,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&l===t&&o(
d.currentTarget),"onPointerLeave"),role:"listitem",title:c.title,children:[a("i",{children:"▶︎"}),m("b",{children:[c.label,c.note&&a("small",{children:c.note})]}),a(pM,{row:c}),c.preview]},c.id)])})}
s(PA,"OptionRows");var Bo=-1;function fM(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(fM,"nextTab");function mM({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:c,setLit:l,keys:d,onTab:u,onBack:p,
onOpen:f,onRun:h,onHover:g,onLeave:x}){let{rows:y,beside:b,below:C,dialog:v,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((M,F)=>{let P=M.screen?()=>f(M.screen):M.open,B=M.change&&
(T=>{N(F),M.change(T)});return{...M,change:B,open:P&&(()=>{N(F),P(),h()})}}),w=o===Bo?Bo:o==null?A:Math.max(0,k.findIndex(M=>M.id===o)),S=k[w],N=s(M=>{i(M===Bo?Bo:k[M]?.id),l(!0)},"point"),E=s(M=>Math.
max(u?Bo:0,Math.min(k.length-1,w+M)),"next"),K=s(M=>E(M)!==w&&N(E(M)),"move");return d.current=(M,F)=>{if(M==="Escape")p();else if(c)if(M==="ArrowUp")K(-1);else if(M==="ArrowDown")K(1);else if(M==="Ar\
rowLeft"||M==="ArrowRight"){let P=M==="ArrowLeft"?-1:1;w===Bo?u(P):S?.change?.(P)}else if(M==="Enter"&&F)(S?.pick??S?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[m("d\
iv",{className:"cs-opt-main",inert:!!v||void 0,children:[r,m("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(PA,{at:c?w:null,onHover:s((M,F)=>{N(M),g(F)},"onH\
over"),onLeave:s(M=>{l(!1),x(M)},"onLeave"),onPoint:N,rows:k}),b&&a("div",{className:"cs-opt-aside",children:b}),C]}),a("div",{className:"cs-opt-foot",children:MA(k,!!u,!c).map(([M,F])=>m("span",{children:[
a("kbd",{children:M}),F]},F))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(M=>M.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(mM,"OptionsBody");function TA({ctx:e,studio:t,
onClose:n,tabs:r=RA}){let[o,i]=R(r[0].id),[c,l]=R(null),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),f=I(null),h=I(null),g=I(!1),x=I(!1),y=I(null),b=r.find(E=>E.id===o),C=d.at(-1);_(()=>{let E=f.current,
K=E.ownerDocument,M=K.activeElement,F=new K.defaultView.MutationObserver(()=>{let P=K.activeElement;(P===K.body||E.contains(P)&&P.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return F.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{F.disconnect(),M?.focus?.({preventScroll:!0})}},[]),_(()=>f.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((E,K)=>{i(E),l(K),A(!1),f.current?.focus?.({preventScroll:!0})},"pick"),A=s(E=>p(K=>({...K,lit:E})),"setLit"),k=s(E=>p(K=>({...K,screens:E(K.screens)})),"setScreens"),w=s(E=>{let K=!g.
current;p(M=>{let F=E(M.screens);return F===M.screens?M:{screens:F,lit:K}})},"turn"),S=C?{at:C.at,onBack:s(()=>w(E=>E.at(-1)?.key===C.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(K=>[...K.slice(0,-1),{
...K.at(-1),at:E}]),"setAt"),view:C}:{at:c,onBack:n,onTab:s(E=>v(fM(r,o,E),Bo),"onTab"),setAt:l,view:b};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Settings",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{y.current=x.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,x.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(A(!0),E.preventDefault(),E.key.startsWith("Arrow")&&f.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||Cp(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:f,role:"dialog",tabIndex:-1,children:[
a(mM,{...S,bar:C?m("div",{className:"cs-opt-subhead",children:[a("button",{type:"button",onClick:S.onBack,children:"◀︎ Back"}),a("h2",{children:C.title})]}):[a("h2",{children:"Settings"},"title"),
a("div",{"aria-label":"Settings tabs",className:u&&c===Bo?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===o,onClick:s(()=>v(E.id,null),"onClick"),role:"\
tab",type:"button",children:E.label},E.id))},"tabs")],ctx:e,keys:h,lit:u,onHover:s(E=>{let K=f.current?.querySelector("button:focus");K&&!E.contains(K)&&f.current.focus({preventScroll:!0})},"onHover"),
onLeave:s(E=>{let K=E.ownerDocument.activeElement;K===y.current&&E.contains(K)&&f.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>f.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>w(
K=>[...K,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:A,studio:t},C?d.map(E=>E.title).join("/"):o)]})})}s(TA,"OptionsMenu");function _A({open:e,onToggle:t}){return m("button",{"aria-label":"S\
ettings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(G,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-label",children:"Settings"})]})}s(_A,"SettingsB\
utton");function Fm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:c=null,update:l=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
f=u.current?.getBoundingClientRect();p&&p.left<f.left?u.current.scrollLeft-=f.left-p.left:p&&p.right>f.right&&(u.current.scrollLeft+=p.right-f.right)},[d]),m("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),c?a(Lt,{label:`Showing the "${c}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${c}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(G,{name:"account",size:12}),c]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:f,Badge:h})=>m("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[f,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[i,!i&&l?a(vp,{update:l}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:m("span",{children:[a(G,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(_A,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Fm,"StudioNav");function IA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:m(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),c="Checking hermretro…",l=a(rt,{children:"Asking the plugin for its status."});if(e==="offline")c="Waiting for Hermes",l=a(rt,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")c="hermretro reported a problem",l=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")c="Could not read hermretro's status",l=m("div",{className:"cs-content",children:[a(Mn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ke(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ke(t.error);c=
"hermretro is not switched on in any profile",l=m("div",{className:"cs-content",children:[a(Mn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(j,{onClick:s(()=>L.navigate(To),"onClic\
k"),size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Eg,{command:Zm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:c})]}),l]})})}s(IA,"NotRunning");function hM(e,t){let n=Le(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(hM,"storedTab");function gM({page:e,shell:t}){let[n,r]=R(()=>hM(t.ctx,e)),o=e.tabs.find(c=>c.id===n)??e.
tabs[0],i=s(c=>{r(c),Te(t.ctx,`tab:${e.id}`,c)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(c=>a("button",{"aria-selected":c.id===o.
id,className:c.id===o.id?"on":"",onClick:s(()=>i(c.id),"onClick"),role:"tab",type:"button",children:c.label},c.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(gM,"TabbedPage");function zm({page:e,shell:t}){return Array.isArray(e.tabs)?a(gM,{page:e,shell:t}):a(e.Page,{shell:t})}
s(zm,"PageView");var bM=["failed","running","done"];function DA({reset:e}){return bM.includes(e.phase)&&[a("style",{children:Qd},"style"),a(Xd,{reset:e},"dialog")]}s(DA,"ResetRun");var OA=s(e=>[un[1],Fo[1]].includes(e.queryKey[1]),"backendQuery");async function GA(e,t,n){if(!n())return;let r=ue(),o=Oh({rescan:!0}),i=s(()=>pt()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:OA,refetchType:"none"}),!i())return;let c=await t.refetch?.();if(i()){if(c?.isSuccess&&c.data?.ok&&c.data.doctorTarget){let{doctorTarget:l,routeRevision:d}=c.data,u=s(()=>i()&&dn(r,l.route,
d)&&Al(r,l),"routeCurrent");e.prefetchQuery(hu(c.data)),Yu(e,l,u)}e.invalidateQueries({queryKey:[$],predicate:s(l=>!OA(l)&&l.queryKey[1]!=="player","predicate")})}}s(GA,"refreshStudio");function Um(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Du():null}}s(Um,"pageVisit");function LA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=Dp(e),o=r.workspace,i=Ku(o,r.awaiting),c=he(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),l=Qh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ws.Provider,{value:l.backend==="ok",children:a(El.Provider,{value:l.canOpenPlayer,children:a(xM,{ctx:e,buildCtx:c,backendState:l,setPolling:n,flow:r})})})}
s(LA,"StudioPage");function xM({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=je(),[c,l]=R(()=>{let fe=Le(e,"page","build");return Um(Nm(fe)?fe:"build",0,t.workspace)}),d=c.page,{backend:u,
canOpenPlayer:p,doctor:f,gateway:h,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||f.isFetching,C=u==="ok",v=Lp({backend:u,doctor:f,status:x}),A=pt(),k=C?x.data.via_profile??null:null,w=C?!k&&
!!x.data.profile?.is_studio:null;de(()=>{w!==null&&Lh(A,w)},[A,w]);let S=I(null);(S.current===null||x.data&&!x.isFetching)&&(S.current=ak(x.data));let N=oA(S.current),E=N.find(fe=>fe.id===d)??N[0],K=E.
id,M=he(()=>K===d&&c.workspace===t.workspace?c:Um(K,c.visit+1,t.workspace),[K,d,c,t.workspace]);de(()=>{C&&M!==c&&l(fe=>fe===c?M:fe)},[C,M,c]);let{buildSelection:F,buildPending:P,buildPlayer:B,visit:T}=M,
U=Ge(fe=>{l(Xe=>Xe.page==="build"&&Xe.visit===T?fe(Xe):Xe)},[T]),O=Ge(fe=>{U(Xe=>Xe.buildSelection===fe?Xe:{...Xe,buildSelection:fe})},[U]),D=s(fe=>{U(Xe=>({...Xe,buildPending:fe(Xe.buildPending)}))},
"changeBuildPending"),W=!!x.data?.hardware_enabled,H=C&&(!!(f.data||f.verified)||f.isError),[q,ce]=R(null),Y=I(null),V=!!q&&q.session===o.data?.session&&q.installation===o.data.installation&&q.owner===
o.binding?.owner&&q.revision===o.binding.revision,ne=os(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{q&&(!V||!ne)&&ce(null)},[q,V,ne]);
let ee=ne||o.state!=="ready"&&!o.buildReady&&!o.reconciling,te=V?"emulator":"build",me=v.find(fe=>fe.id==="toolchain"),le=C&&me?.state==="todo",z=o.state==="ready"&&C,J=Tp({ctx:e,enabled:z,polling:z&&
le}),oe=Ep({ctx:e,installing:J.starting||J.busy,installError:J.updateBlock,confirmInstallIdle:J.confirmIdle,running:z,status:x}),Re=jo(C?zt:null);zp({doctor:f,install:J,setPolling:r,studioActive:z,toolchainStep:me});
let Be=s((fe,Xe=null)=>{if(!N.some(Hr=>Hr.id===fe))return;let Mo=s(()=>{l(Hr=>fe===Hr.page&&Xe===null?Hr:Um(fe,Hr.visit+1,t.workspace,Xe)),Te(e,"page",fe)},"visitPage");B&&(fe!==d||Xe!==null)?B.leave(
Mo):Mo()},"go"),He=I(Be);He.current=Be,_(()=>Jh((fe,Xe)=>He.current(fe,Xe)),[]);let ge=I(null);de(()=>{if(!o.arrived)return;let fe="buildHandoff:"+o.data.installation,Xe=o.data.session;ge.current===fe+
Xe||Le(e,fe)===Xe||(ge.current=fe+Xe,Te(e,to(t,"buildSelected"),"new"),Te(e,fe,Xe),He.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let pe=s(()=>GA(i,x,g),"refresh"),re=_u(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:K,buildPlayer:B}),{pageLive:ae,frameRef:xe,readMetadata:Ue,retainingBuild:Qe,actionsReady:Oe,canUseBackend:Ie,canHandoff:ie,canMovePlayer:Ne}=re,[Fe,
Me]=R(!1),$e=String(se(vn).id),ft=!ee&&Fe,be=tu(e),st=co(e,{options:!0,softwareOnly:!0,visible:ft}),Ce=Zu({...re,returning:o.returning,canOpenPlayer:p,ctx:e,gated:ee,go:Be,isCurrentGateway:g,optionsOpen:Fe,
page:K,running:C}),Kt=Qe||!C&&Ce.playerVisible,Nt={ambientStudio:!!w,draftFocus:Y,preparing:ne?o.data:null,setupModel:o.setupModel,ctx:ne||K==="build"?t:e,page:K,go:Be,refresh:pe,refreshing:b,backend:u,
doctor:f,gateway:h,status:x,viaProfile:k,install:J,pluginUpdate:oe,hardwareOn:W,buildSelection:F,buildPending:P,buildPlayer:B,retainingBuild:Qe,changeBuildPending:D,selectBuild:O,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(fe=>({id:Ce.game.id,reload:fe.reload+1})),"reload"),refresh:s(()=>{pe(),Ce.setEmu(fe=>({id:fe.id,reload:fe.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
fe=>!fe),"toggleCaptures")}},vt=!ee&&(C||Kt),Je=he(()=>({key:re.playerTarget,actionsReady:Oe,canUseBackend:Ie}),[re.playerTarget,Oe,Ie]),X=C?null:a(IA,{backend:u,gateway:h,onRefresh:pe,refreshing:b,status:x},
"off"),ve=vt?a(xr.Provider,{value:Je,children:a(zm,{page:E,shell:Nt},K==="build"?K+t.workspace:K)},"page"):ne?V?a(Kp,{flow:o,ctx:e},o.data.session):a(zm,{page:Nm("build"),shell:Nt},"draft"):ee?a(_p,{flow:o,
ctx:e},"first-run"):X,Ye=ne?V?"flush":"build":ee?"cs-fr-pad":vt?E.pad??null:null,nt=z&&H&&!ee?v.find(fe=>!fe.complete):null,Ot=vt&&E.OverPlayer?a(E.OverPlayer,{shell:Nt},"over"):null,zn=Ce.showPlayerStage||
Ce.frameKey?ae?a(Tn,{ctx:e,frameKey:Ce.frameKey,frameRef:xe,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:Ot},"player"):Ce.onEmulator?a(br,{onBring:s(()=>Ut("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${ft?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:m("div",{className:"cs-page","data-page":ne?te:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${hA.hermes}")`,"--cs-cart":Re?`url("${Re.cart}")`:void 0},children:[a(Kd,{},"style"),!ee&&a(Ap,{update:oe},"update-dialog"),a(DA,{reset:be},"reset-run"),ne?a(Fm,{pages:N.filter(fe=>["build",
"games","emulator"].includes(fe.id)),nav:{page:te},progress:a(oc,{flow:o,onBuild:V?()=>ce(null):null},o.data.operation),onGo:s(fe=>ce(fe==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(Fm,{nav:{page:K,playing:!!(zn&&Ce.game&&Ce.player.data?.url)},onGo:s(fe=>{Me(!1),Be(fe)},"onGo"),onRefresh:pe,progress:o.
buildReady?a(oc,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Fe&&f.verified&&f.refetch(),Me(fe=>!fe)},"toggle"),menu:Fe?a(TA,{ctx:t,onClose:s(()=>Me(!1),"onClose"),studio:{games:Ce.gameList,
read:Ue,ready:Oe,scope:re.metadataScope,status:x.data,statusKey:y,reset:be,deviceSetup:st}},$e):null},pages:N,update:oe,viaProfile:k},"nav"),m("div",{className:Ye?`cs-pad ${Ye}`:"cs-pad",inert:ft||void 0,
children:[a(vA,{ctx:e},"background"),nt?a(Fp,{step:nt},"repair"):null,a(uf.Provider,{value:S.current,children:ve}),ee?null:zn,!ee&&Ye&&ie&&Ce.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Nt,canMovePlayer:Ne},
"side"):null,!ee&&Kt?X:null,Ye?null:a(Cg,{ctx:e},"foot")]},"pad")]})})}s(xM,"StudioContents");var xle={id:$,name:"hermretro",register(e){Vh(e),sA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(fA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Wm,data:{
path:Es},render:s(()=>a(LA,{ctx:e}),"render")},{id:"nav",area:Ym,order:60,data:{codicon:"game",label:"HermRetro",path:Es}},{id:"open",area:qm,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>L.navigate(Es),"run")}}])}};export{xle as default};
