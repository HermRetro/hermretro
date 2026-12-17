/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 4aad67d542f2c2915ad21fdb1e356acf7ee52bed4d4cc63077f00776c7162a69
 * body: sha256 3bd5faaaa7feb8fb63cf31c2d7c8c8cbde89401cae74fc0019937896f8d12e9d
 */
var lk=Object.defineProperty;var s=(e,t)=>lk(e,"name",{value:t,configurable:!0});import{atom as me,Button as j,Codicon as L,CopyButton as za,Dialog as ft,DialogContent as mt,DialogFooter as Rt,DialogHeader as dt,DialogTitle as ut,host as F,Input as Ua,ListRow as zf,MessageTextContent as di,
PALETTE_AREA as Uf,randomUuid as Xn,ROUTES_AREA as jf,SandboxedFrame as qf,ScrollArea as Wf,SegmentedControl as $f,SIDEBAR_NAV_AREA as Hf,Tip as Mt,ToolsetConfigPanel as Yf,useQuery as ve,useQueryClient as Ge,
useTheme as Vf,useValue as ie}from"@hermes/plugin-sdk";import{createContext as It,createElement as K2,memo as Gr,useCallback as Te,useContext as We,useEffect as I,useId as ja,useLayoutEffect as fe,useMemo as ue,
useRef as O,useState as K,useSyncExternalStore as Qf}from"react";import{Fragment as Xe,jsx as a,jsxs as f}from"react/jsx-runtime";var q="hermretro",us="/hermretro",Ct="demo",yo={id:Ct,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ce="hermretro",Jf=`hermes plugins enable ${q}`,Xf=`/settings?tab=plugins&agent=${q}&profi\
le=${Ce}`,ps=`/capabilities?tab=plugins&plugin=${q}`,Ae="HermRetro";function Lr(e="accounts",t=Ce,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Lr,"providerSettings");function ck(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(ck,"createEv\
ents");var ui=ck(),fs=s((e,t)=>ui.on(e,t),"on"),Zn=s((e,t)=>ui.emit(e,t),"emit");function un(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(un,"createRegistration");var he=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
plugin.${q}.benchmark_batch_delete`,benchmark_compare:`plugin.${q}.benchmark_compare`,benchmark_cover:`plugin.${q}.benchmark_cover`,benchmark_export:`plugin.${q}.benchmark_export`,benchmark_keep:`plug\
in.${q}.benchmark_keep`,benchmark_lineup_delete:`plugin.${q}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${q}.benchmark_lineup_save`,benchmark_play:`plugin.${q}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${q}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${q}.benchmark_prompt_save`,benchmark_rate:`plugin.${q}.benchmark_rate`,benchmark_run:`plugin.${q}.benchmark_run`,benchmark_run_start:`\
plugin.${q}.benchmark_run_start`,benchmark_run_stop:`plugin.${q}.benchmark_run_stop`,benchmark_runs:`plugin.${q}.benchmark_runs`,benchmark_setup_save:`plugin.${q}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${q}.benchmark_timeline`,benchmark_transcript:`plugin.${q}.benchmark_transcript`,build:`plugin.${q}.build`,build_restore:`plugin.${q}.build_restore`,builds:`plugin.${q}.builds`,capture_image:`p\
lugin.${q}.capture_image`,captures:`plugin.${q}.captures`,device_install:`plugin.${q}.device_install`,device_software:`plugin.${q}.device_software`,doctor:`plugin.${q}.doctor`,first_run:`plugin.${q}.f\
irst_run`,game_build_status:`plugin.${q}.game_build_status`,game_check_updates:`plugin.${q}.game_check_updates`,game_contributions:`plugin.${q}.game_contributions`,game_delete:`plugin.${q}.game_delete`,
game_go_back:`plugin.${q}.game_go_back`,game_image:`plugin.${q}.game_image`,game_inspect:`plugin.${q}.game_inspect`,game_install:`plugin.${q}.game_install`,game_jobs:`plugin.${q}.game_jobs`,game_share:`\
plugin.${q}.game_share`,game_share_setup:`plugin.${q}.game_share_setup`,game_thumb:`plugin.${q}.game_thumb`,game_update:`plugin.${q}.game_update`,game_updates:`plugin.${q}.game_updates`,games:`plugin.${q}\
.games`,install:`plugin.${q}.install`,page_art:`plugin.${q}.page_art`,player:`plugin.${q}.player`,plugin_setting:`plugin.${q}.plugin_setting`,presentations:`plugin.${q}.presentations`,recorder:`plugin\
.${q}.recorder`,releases:`plugin.${q}.releases`,remove_tools:`plugin.${q}.remove_tools`,reset:`plugin.${q}.reset`,reset_plan:`plugin.${q}.reset_plan`,skins_folder:`plugin.${q}.skins_folder`,status:`pl\
ugin.${q}.status`,studio_profile:`plugin.${q}.studio_profile`}),Zf=he.asset,em=he.asset_info,tm=he.asset_restore,nm=he.assets,rm=he.benchmark,om=he.benchmark_batch_delete,sm=he.benchmark_compare,im=he.
benchmark_cover,am=he.benchmark_export,lm=he.benchmark_keep,cm=he.benchmark_lineup_delete,dm=he.benchmark_lineup_save,um=he.benchmark_play,pm=he.benchmark_prompt_delete,fm=he.benchmark_prompt_save,mm=he.
benchmark_rate,hm=he.benchmark_run,qa=he.benchmark_run_start,gm=he.benchmark_run_stop,bm=he.benchmark_runs,xm=he.benchmark_setup_save,ym=he.benchmark_timeline,vd=he.benchmark_transcript,kd=he.build,wm=he.
build_restore,vm=he.builds,km=he.capture_image,Am=he.captures,ms=he.device_install,Ad=he.device_software,pi=he.doctor,_n=he.first_run,Sm=he.game_build_status,Em=he.game_check_updates,wo=he.game_contributions,
fi=he.game_delete,Cm=he.game_go_back,Km=he.game_image,er=he.game_inspect,mi=he.game_install,Nm=he.game_jobs,hi=he.game_share,tr=he.game_share_setup,Bm=he.game_thumb,Sd=he.game_update,_2=he.game_updates,
Rm=he.games,nr=he.install,Mm=he.page_art,In=he.player,Wa=he.plugin_setting,$a=he.presentations,Pm=he.recorder,Tm=he.releases,gi=he.remove_tools,_m=he.reset,Ed=he.reset_plan,Im=he.skins_folder,qt=he.status,
Ha=he.studio_profile;var dk=un(),vo,uk=0,Ya,nt=me(0),ko=me(0),hs=new Map,rr=new Map;function Dm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Dm,"newDiscovery");function gs(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(gs,"activeProfile");var Jt=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function Ke(){let e=Jt(),t=gs();
if(vo?.connectionId!==e||vo?.profile!==t){let n=vo,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?hs.set(n.key,o):hs.delete(n.key)}vo=
{connectionId:e,profile:t,key:r,id:++uk,stamp:Symbol(),discovery:Dm(hs.get(r))},n&&Ya?.(n)}return vo}s(Ke,"routingVisit");var pn={get:Ke,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Om(e,t){Ya=t;let n=dk(e,()=>{let r=vo;vo=void 0,Ya=void 0,hs.clear();for(let{pending:o}of rr.values())for(let i of o)i();rr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(Ke)),n.add(F.state.profile?.listen?.(Ke))}s(Om,"watchRouting");var it=s(()=>Ke().discovery,"currentRouting");function Gm({owner:e=Ke(),rescan:t=!1}={}){if(e!==Ke())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Dm(null,t?0:r,n),Ya?.(e),e.discovery}s(Gm,"forgetRoute");var Cd=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Va=s((e,t)=>Cd(t?.connectionId??
e.connectionId,tt(t)??e.profile),"targetRouteKey"),Qa=s((e,t)=>(rr.get(e)?.deletedAt??0)>t,"deletedAfter"),Xt=s((e,t,n=0)=>!Qa(Va(e,t),n),"routeStillPresent");async function bi(e,t,n={},r,o=nt.get()){
let i=Va(e,t),l=s(()=>!Qa(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=rr.get(i)??{deletedAt:0,pending:new Set};rr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=wt(t,qt,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&rr.get(i)===c&&rr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(bi,"readRouteStatus");function wt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(wt,"requestRoute");function Lm(e,t){let n=Ke(),r=Cd(t?.connectionId??e.connectionId,tt(t)??Ce),o=rr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=nt.get()+1,rr.set(r,o);let i=s(
(c,d)=>c?.route&&Cd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of hs)i(d)&&hs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();nt.set(o.deletedAt)}s(Lm,"forgetDeletedStudio");var Dn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Fm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,ko.set(ko.get()+1))}s(Fm,"setAmbientStudio");function lt(){let{selection:e,ambientStudio:t}=it();
return e?.profile===Ce?e:t||gs()===Ce?{route:null,profile:null}:null}s(lt,"studioTarget");var or=s(()=>lt()?.route?.connectionId??Jt(),"studioConnection"),zm=3e4;function tt(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(tt,"routeProfile");async function pk(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(tt(o)===Ce)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(pk,"profileRoutes");async function*Um(e,t,n){
let r=nt.get(),o=new Set;for(;t();){let i=nt.get(),l=await pk(e,t),c=n?l.filter(d=>tt(d)===Ce):l.filter(d=>(d?.profile??tt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=Va(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await bi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:tt(d),stillPresent:m,revision:r})}catch{}if(n&&!Qa(u,r))return}}if(!c.some(d=>Qa(Va(e,d),i)))return}}s(Um,"probeRoutes");async function Kd(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Kd(e),"resume")}}s(Kd,"nextCandidate");function jm(e,t){return Kd(Um(e,t,!1))}s(jm,"findRoute");function qm(e,t){return Kd(Um(e,t,!0))}s(qm,"readStudioRoute");var Ja=me(0),Xa=s(()=>Ja.set(Ja.get()+1),"toolsChanged"),Ao=15e4;function So(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||tt(e.route)===Ce))}s(So,"verifiedStudio");function Wm(e){if(!So(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Ce:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===Ke()&&r===nt.get()&&d===it(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>wt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await bi(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(Wm,"returningStudio");var nl=It(()=>!0);function be(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(be,"describeRequestError");var $m=me(
null);function Ym(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:gs(),connectionId:Jt()}}s(Ym,"backendTarget");async function Nd(e,t,n,r,o=null,i=null){let l=Ym(
o,i);return t===qt?{...await bi(e,o,n,r),profile:i,target:l}:{data:await wt(o,t,n,r),profile:i,target:l}}s(Nd,"requestBackend");function Wt(e,t={},n){let r=Ke(),o=r.discovery;return Vm(r,o,()=>it()===
o,e,t,n)}s(Wt,"callBackend");function Hm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Hm,"keepFallbackProbe");async function fk(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<zm)return;t.scannedAt=Date.now(),Hm(t,jm(e,()=>it()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Hm(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(fk,"discoverFallback");async function Vm(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Ce)try{return await Nd(e,r,
o,i,l.route,l.profile)}catch(d){if(!be(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Nd(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===qt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!be(d).notLoaded||!n()||!t.selection?.route&&(await fk(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await Nd(e,r,o,i,u.route,u.profile)}catch(p){throw be(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Vm,"callDiscoveredBackend");async function mk(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Vm(e,t,n,qt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ce){let u=t.adoption??=
{first:qm(e,()=>it()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Ce&&(t.scan=null,t.selection={route:p.route,profile:Ce}),t.selection.route===p.route))return{data:{...p.data,via_profile:Ce,doctorTarget:Ym(p.route,Ce)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(mk,"fetchStatus");var Zt=[q,"status"],Eo=[q,"doctor"],hk=un(),Za;
function Bd(e,t){return!t?.doctorTarget||Xt(e,t.doctorTarget.route,t.routeRevision)}s(Bd,"statusTargetPresent");function el(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(el,"statusMatchesSelection");function Qm(e){Om(e,n=>{Za?.cancelQueries(
{queryKey:Zt,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),hk(e,()=>{Za=void 0}).add(nt.listen(()=>{Za?.invalidateQueries({queryKey:Zt,predicate:s(({queryKey:n,state:r})=>!Bd(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Qm,"startBackend");function tl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(tl,"\
cancelQuery");async function gk(e,t,n,r){let o=Ke();if(o.profile!==t||o.connectionId!==n)return tl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>it()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await mk(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(gk,"fetchStatusForQuery");async function Co(e,t,n){
if(!t())return tl(e),null;try{let r=await n();return t()?r:null}finally{t()||tl(e)}}s(Co,"fetchWhileCurrent");async function bk(e,t){if(e?.route)return F.requestProfile(e.route,pi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Co(t,()=>e.profile===gs()&&e.connectionId===Jt(),()=>F.request(pi,{},6e4))}s(bk,"fetchDoctor");function Rd(e,t=gs()){let n=e?.doctorTarget;return{queryKey:[
...Eo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>bk(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(Rd,"doctorQueryOptions");function xk(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:Zt}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(xk,"lastStatus");function Jm({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=Ge();I(()=>{Za=l},[l]);let c=ie(F.state.gateway);ie(F.state.connectionId??$m),ie(F.state.
profile??$m),ie(nt);let d=Ke(),{connectionId:u,profile:p}=d,m=ie(F.state.focusedSessionId),h=c==="open",g=s(()=>d===Ke(),"isCurrentGateway"),b=[...Zt,m??null,p,u];o&&b.push(o.key);let x=ve({queryKey:b,
queryFn:s(M=>gk(M,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(M=>e?4e3:o&&M.state?.data?.ok&&!M.state.error?Ao:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>xk(l,p,u,o),"placeholderD\
ata"),retry:!1}),y=x.data,A=!!y?.ok,w=y?.doctorTarget,C=s(()=>g()&&n&&h&&A&&!x.isError&&Bd(d,y)&&(!w||el(d,w)&&(y.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),k=!!(w&&Bd(d,y)&&(w.route||w.connectionId===
u&&w.profile===p)),v=o&&k&&A&&!x.isError&&!y.restart_needed&&y.engine?.present&&y.engine.verified&&y.engine.identity?o.operation:null,S=Rd(x.data,p),B=l.getQueryState?.(S.queryKey),E=B?.status==="erro\
r"||B?.data&&(!B.data.ok||B.data.missing_required?.length!==0),R={...ve({...S,enabled:n&&r&&(!v||t||!!E)&&h&&A&&!x.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:v},
z="checking";return h?i?z="checking":x.isError?z=be(x.error).notLoaded?"unavailable":"failed":x.data&&!x.data.ok?z="error":A&&(!o||k&&el(d,w))&&(z="ok"):z="offline",{backend:z,canOpenPlayer:C,connected:h,
doctor:R,gateway:c,isCurrentGateway:g,status:x,statusKey:b}}s(Jm,"useBackend");async function Pt(e,t={},n){let r=it().selection?.route;return wt(r,e,t,n)}s(Pt,"callStudio");function rl(e,t){let n=Ke();
return r=>n!==Ke()||!t()?(tl(r),null):Pt(In,{id:e},3e4)}s(rl,"studioPlayerRequest");async function Md(e=Pt,{catalog:t=!1}={}){let n=await e(Rm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(Md,"readGamesShelf");async function Ne(e,t={},n,r){let o=lt();if(!o)throw new Dn;return wt(o.route,e,t,n,r)}s(
Ne,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=be(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(Je,"studioEr\
ror");function $e(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s($e,"stored");function Be(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Be,"remember");var xi=null;function Xm(e){return xi=e,()=>{xi===e&&(xi=null)}}s(Xm,"lendGo");async function Td(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(Td,"insertText");
async function yk(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await Td(t,n))return!0}return!1}s(yk,"insertWhenMount\
ed");var Pd=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function wk(e,t,{fresh:n=!1,target:r=lt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Td(null,t)){Pd();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await Td(c,t)){Pd();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await yk(e,"new",t,o)){Pd();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(wk,"\
sendPromptToChat");var Dt=s(e=>!!e&&e.id!==Ct&&e.source!==!0,"chatless");function en(e,t,n=null,r=()=>!0){if(r()){if(t.id===Ct)return n?wk(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Dt(t)){if(n&&Zn("g\
ames.chatPromptRequested",{game:t,prompt:n}),xi){xi("build",t.id);return}Be(e,"page","build")&&Be(e,"buildSelected",t.id),F.navigate(us)}}}s(en,"openGameChat");var sr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ir=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function ar(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...sr,["ultra","Ultra","Maximum reasoning"]]:sr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(ar,"effort\
Levels");var Ko=s(e=>sr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function ht(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(ht,"modelName");
var bs=s(e=>{let{name:t,tags:n}=ht(e);return[t,...n].join(" ")},"modelTitle"),_d=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Fr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Fr,
"providerMarks");var vk={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},kk={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},Ak=new Map(Object.entries(kk).flatMap(([e,t])=>t.map(n=>[n,e]))),Zm=s(e=>vk[Ak.get(String(e??"").toLowerCase())]??null,"providerBrand");var Sk=[`${q}-session`,"page-art"];function No(e=null){let{data:t}=ve({queryKey:Sk,queryFn:s(()=>e(Mm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(No,"usePageArt");function eh(e){let t=No()?.logos,n=Zm(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(eh,"useProvider\
Logo");function tn({slug:e,letters:t,className:n,fallback:r}){let o=eh(e),i=Vf().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(tn,"ProviderMark");var Bo="*starred",lr=s((e,t)=>`${e}:${t}`,"starKey");function th(e,t,n,r){return ue(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||ht(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Bo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(lr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(th,"useModelRows");function nh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Bo,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(tn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}s(nh,"ProviderRail");function Ek({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=ht(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(tn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}s(Ek,"ModelRow");function rh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:b}){let x=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(y=>i(y.target.value),"onChange"),onKeyDown:s(y=>{y.key==="Ente\
r"&&x&&!(u&&!c(x))&&(y.preventDefault(),m(x))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(Ek,{closed:u&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:m,onStar:h,row:A,starred:p.has(lr(A.provider,A.model)),withProvider:b},lr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(rh,"ModelList");
var xs=s(e=>()=>{e(),F.navigate?.(Lr("accounts",void 0,or()))},"connectProvider");function yi(e){let[t,n]=K(()=>{let o=$e(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Be(e,"buildModelStars",[...i])},
"toggle")]}s(yi,"useModelStars");function wi(e,t,n=null){let[r,o]=K(null),[i,l]=K(""),c=r===Bo||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=th(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(wi,"useModelBrowse");function Ck({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Bo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(Ck,"listHead");function Kk({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Bo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(Kk,"\
listEmpty");function vi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:w,openTab:C,query:k,setQuery:v}=e,S=t.find(B=>B.slug===y)??null;return[a(nh,{marks:n,onConnect:d,onTab:C,providers:t,tab:w?null:y},"rail"),a(rh,{empty:Kk(e,p,m,h),full:x,groups:A,
head:Ck(e,S,g,u),many:b,marks:n,onChoose:c,onStar:s(B=>o(lr(B.provider,B.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&y===Bo},"list")]}s(
vi,"ModelBrowser");var oh=5e3,sh="modelCatalogs",Nk=4,Id=new Map,Dd=null,ki=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),ol=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Od=s((e,t)=>ol(e).find(n=>n?.slug===
t.slug),"rowOf");function Gd(e){Dd=e??null,Id.clear()}s(Gd,"keepCatalogs");function ih(){let e=$e(Dd,sh);return Array.isArray(e)?e.filter(Array.isArray):[]}s(ih,"saved");var ah=s(e=>Id.get(e)??{providers:ih().
find(([t])=>t===e)?.[1]},"settledOn");function lh(e,t){let n=ki(e),r=ki(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(lh,"keepListed");function Bk(e,t){let n=ah(e),r=ol(t).map(o=>o.total_models>ki(o).length?lh(Od(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));Id.set(e,{providers:r}),Be(Dd,sh,[...ih().filter(([o])=>o!==e).slice(1-Nk),[e,r]])}s(Bk,"settle");var Rk=s((e,t)=>ol(
t).length?{...t,providers:t.providers.map(n=>lh(Od(e,n),n))}:t,"keepModels"),Mk=s((e,t)=>ol(t).some(n=>ki(Od(e,n)).some(r=>!ki(n).includes(r))),"leavesOut");function Ai(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:ah(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<oh;return h&&!g&&!Mk(p.first,m)?(i?.promise===l&&o()&&Bk(c,m),{answer:m,source:c,since:null}):{answer:Rk(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?oh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Ai,"catalogRead");var sl=new Set(["openai-codex","openai-api"]),zr=s((e,t)=>sl.has(e)&&t?.fast===!0,"hasFastMode"),ys=s((e,t)=>({model:t.model,provider:t.provider,...e&&!zr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function il(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(il,"confirmedProvider");function Ld(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=il(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(Ld,"allowedDraft");function Fd(e,t){if(!lt()||!e?.latest()||e.owner!==Ke()||e.source!==or()||e.revision!==nt.get()||e.studio!==ko.get()||!Ld(e,t))throw new Error("Choose \
an available studio model.")}s(Fd,"requireDraftRoute");function Si(e,t){let n=O(t);n.current=t,I(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Si,"useModelReturn");var zd=0,ch=me(0);function Ud(e,t){let n=ue(()=>me(++zd),
[e,t]);return Si(!0,()=>n.set(++zd)),fe(()=>()=>n.set(++zd),[n]),n}s(Ud,"useDraftCatalogVisit");function Ro(e,t=!0,n=ch){let r=ie(pn),o=ie(F.state.gateway),i=ie(nt),l=ie(ko),c=lt(),d=or(),u=Ge(),p=ie(
n),m=[q,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&or()===d&&Ke()===r&&nt.get()===i&&ko.get()===l,"current"),b=Ai(u,m,()=>d,()=>Ne("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),x=s(C=>Co(C,g,b.queryFn),"queryFn"),y=ve({...b,select:e?b.select:C=>C.latest??C.answer,queryFn:x,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Si(h&&
n===ch,()=>y.refetch?.({cancelRefetch:!1}));let A=u.getQueryState?.(m)?.dataUpdateCount,w=ue(()=>{if(e)return y.data;if(y.isError||y.isPending||!y.data||!c)return null;let C=s((v,S)=>({...v,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let B=u.getQueryState?.(m);return!u.getQueryState||B?.status==="success"&&B.fetchStatus==="idle"&&!B.isInvalidated&&B.dataUpdateCount===S},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:x,staleTime:0,retry:!1});let v=u.getQueryState(m);return!g()||!v?.
data?null:C(v.data.latest??v.data.answer,v.dataUpdateCount)},"afterInstall");return{...C(y.data,A),afterInstall:k}},[e,y.data,y.isError,y.isPending,c,r,i,l,d,A,n,p]);return{...y,data:w}}s(Ro,"useModel\
Options");var uh="buildModel",jd=me({saves:0,unsaved:null});function al(e){let t=$e(e,uh);return t&&typeof t=="object"?t:{}}s(al,"savedDraftModel");function ll(e,t){jd.set({saves:jd.get().saves+1,unsaved:Be(e,uh,
t)?null:t})}s(ll,"saveDraftModel");var Pk=s((e,t)=>!e||!ir(e)&&ar(e).some(([n])=>n===t),"effortAllowed");function dh({effort:e,...t},n){return e&&Pk(n,e)?{...t,effort:e}:t}s(dh,"withEffort");var Mo=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Ei=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),qd=s((e,t,n)=>Ei(e,t)?.capabilities?.[n]??null,"modelCaps"),Ci=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function cl(e,t){let{unsaved:n}=ie(jd),r=Ro(null,t,e.modelVisit),o=n??al(e),i=o.provider||o.model?o:r.data,l=Ld(r.data,i)?i:null,c=Mo(r.data),d=qd(c,l?.provider,
l?.model),u=dh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Ci(m,r)||ll(e,dh(m,qd(c,m.provider,m.model)))},"update"),r]}s(cl,"useDraftPick");
function dl(e){let[t,n,r]=cl(e,!0),o=ue(()=>Mo(r.data),[r.data]),i=Ei(o,t.provider)?.slug??t.provider,l=qd(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:zr(i,l),effortOpen:Ci(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...ys(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(dl,"useNewChatModel");var ph="buildStartWith",Ur=me(!1),Wd=null,fh=null;function $d(e){fh=e}s($d,"setStartPlanListener");function Hd(e){Wd=e??null;try{Ur.set(Wd?.storage?.get(ph,null)==="plan")}catch{}}s(Hd,"restoreStartPl\
an");function Yd(){let e=s(t=>{Ur.set(t),Be(Wd,ph,t?"plan":"build"),fh?.(t)},"choose");return[ie(Ur),e]}s(Yd,"useStartPlan");async function Ki(e,t){let n=await e(Sm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Ki,"readGameBuildStatus");async function cr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Pt(km,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}s(cr,"saveCapture");function Tk(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(Tk,"annotationText");async function Ni(e,t,n,r=()=>!0){if(!t||Dt(t)||!r())return;let{path:o,failure:i}=await cr(t,typeof n.image=="string"?n.image:"");r()&&(await en(e,t,Tk(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Ni,"annotateGame");async function Bi(e,t,n,r=()=>!0){if(!t||Dt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await cr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await en(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Bi,"askAboutGame");var Ot=me(null),ul=new Set,Ri=new Map;function pl(e,t=()=>{}){let n=[...ul].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(pl,"afterSaves");var Tt=s((e,t=()=>{})=>{if(Ot.get()!==e&&!Ri.has(e)){let n=s(o=>()=>{Ri.delete(e),o()},
"settled"),r=pl(n(()=>Ot.set(e)),n(t));r&&Ri.set(e,r)}},"claimLive"),fn=s(e=>{Ri.get(e)?.(),Ri.delete(e),Ot.get()===e&&Ot.set(null)},"releaseLive"),ws=s((e,t)=>Ot.get()===e?pl(t):t(),"leaveLive");var _k=me(null),ml="emulatorGame";function mh(e){let t=$e(e,ml);return typeof t=="string"&&t?t:null}s(mh,"pickedGame");function hh({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=O(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(hh,"useMountedGame");function Mi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Mi,"playerBackend");var fl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Vd({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=Ge(),c=O(null),d=O(!1),u=O(null),p=Ke(),m=it().selection,h=Mi(p,m),g=n.data?.routeRevision??0,b=e==="ok",x=b&&t()&&Xt(p,h.route,g),y=b||e==="checking",A=c.current,w=A&&Xt(A.owner,A.route,A.revision),
C=w&&A.key===h.key,k=C||w&&A.owner===p&&A.connection===h.connection&&!!A.route!=!!h.route,v=w&&(y&&A.owner===p||(m?.route?C:p.connectionId===A.owner.connectionId&&(A.route||p.profile===A.owner.profile))),
S=x?{...h,owner:p,revision:g,frameKey:k?A.frameKey:JSON.stringify([h.key,g]),token:C?A.token:{}}:(y||e==="failed")&&v?A:null,B=x;fe(()=>(c.current=S,d.current=B,()=>{d.current=!1}),[S,B]);let E=ie(Ot),
N=E==="page",R=O(null),z=ie(i?.mountedGame??_k),M=!B&&!!(S&&N&&R.current),_=!B&&!!(S&&o==="build"&&i&&(z||u.current===i));fe(()=>{u.current=_?i:null},[_,i]);let P=s(()=>!!(S&&p===Ke()&&c.current?.token===
S.token&&Xt(S.owner,S.route,S.revision)),"stillCurrent"),D=s(()=>Mi(p,it().selection).key===S.key,"onServingBackend"),U=O(null);fe(()=>{U.current=()=>d.current&&P()&&t()&&D()});let T=S?.token,W=Te(()=>!!(T&&
p===Ke()&&T===c.current?.token&&U.current?.()),[p,T]),$=s(()=>{if(!P()||!fl(S,c.current))return!1;let J=F.state.focusedSessionId.get()??null,V=l.getQueryData([...Zt,J,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||fl(S,Mi(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:N,frameRef:R,buildFrame:z,retainingEmulator:M,retainingBuild:_,canUseBackend:W,actionsReady:B,
canMovePlayer:s(()=>$()&&fl(S,Mi(p,it().selection)),"canMovePlayer"),readMetadata:s((J,V)=>Co(J,$,()=>V((ae,oe)=>{let Z=Mi(p,it().selection),xe=fl(S,Z)?Z.route:S.route;return wt(xe,ae,oe)})),"readMeta\
data"),canHandoff:!!(S&&h.key===S.key),playerTarget:S?.frameKey??"null",gamesProfile:S?.viaProfile??null,metadataScope:S?.key??null}}s(Vd,"usePlayerContinuity");var Po=me({});function Qd({gameId:e,...t}){Po.set({...Po.get(),[e]:t})}s(Qd,"notePresented");function gh(e=null,t=void 0){let n=me(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=Ne(
$a,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(be(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Po.get(),since:n,
capture:o,startedChat:e}}s(gh,"selectionState");async function hl(e,t){let n=gh(e,t);return await n.capture(),n}s(hl,"playerSelection");function Jd(){let e=me(gh()),t=me(null),n=null,r=s(i=>ws(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?hl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(Jd,"createBuildPlayerVisit");var xt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Gt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),HM=Object.freeze(["full","screen","device"]),YM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),To=160,vn=144,bh=850/1440,xh=.621177;var jr=Object.freeze(["fit",2,3,4]),gl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),Ik=s(e=>({width:To*e,height:vn*e}),"screenAt"),Dk=s(e=>{let t=To*e/xh;return{width:t,height:t/bh}},"deviceAt");function Ok(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(Ok,"largestStep");function yh(e,t,n){let r=e==="device"?Dk:Ik,o=Ok(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:jr.filter(l=>l==="fit"||l<=o)}}s(yh,"playerSize");var kh="inlinePlayer",wh={view:"screen",scale:"fit",finish:"",panel:!1},Xd=me(null);function Ah(e){let t={...wh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:jr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:wh.finish,panel:t.panel===!0}}s(Ah,"clean");var vh=s(e=>Xd.get()??Ah(e.storage.get(kh,null)),"current");function Pi(e){
let t=ie(Xd)??vh(e),n=Te(r=>{let o=Ah({...vh(e),...r});e.storage.set(kh,o),Xd.set(o)},[]);return[t,n]}s(Pi,"usePlayerPrefs");var bl=new Map,Ti;function Gk(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ti??=new IntersectionObserver(n=>{for(let r of n)bl.get(r.target)?.(r.isIntersecting)}),bl.set(e,t),Ti.
observe(e),()=>{bl.delete(e),Ti.unobserve(e),bl.size||(Ti.disconnect(),Ti=null)}}s(Gk,"observe");function _i(e=!0){let t=O(null),[n,r]=K(!1);return I(()=>e&&t.current?Gk(t.current,r):void 0,[e]),[t,n]}
s(_i,"useOnScreen");var Lk={get:s(()=>null,"get")};function Sh(e,t){let n=ie(F.state.profile??Lk),r=it().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ve({queryKey:[q,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Pt(
Km,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(Sh,"useGameImageQuery");function kn(e,t){return Sh(e,t).image}s(kn,"useGameImage");function dr(e){let[t,n]=_i(!!e?.imageVersion),{image:r,pending:o}=Sh(
e,n);return[t,r,o]}s(dr,"useVisibleGameImage");function _o({game:e,...t}){let[n,r,o]=dr(e);return a($t,{...t,image:r,imageRef:n,pending:o})}s(_o,"Cartridge");function $t({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=O(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}s($t,"CartridgeButton");var Zd=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function vs(e){return`Build ${Zd(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(vs,"buildPrompt");function eu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[q,"games",t.profile,t.scope,t.key]:[q,"games",o,i],u=it(),p=s((B,E)=>t?
Co(B,()=>t.current(u),()=>E(t.request)):l(B,E),"read"),m=JSON.stringify(d),[h,g]=K(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let b=s(B=>({enabled:(e||!!t)&&B,refetchInterval:B?E=>t&&E.state?.data&&
!E.state.error?Ao:3e4:!1,refetchOnWindowFocus:B,staleTime:2e3,retry:!1}),"rules"),x=ve({...b(n),queryKey:[...d,"catalog"],queryFn:s(B=>p(B,E=>Md(E,{catalog:!0})),"queryFn")}),y=ve({...b(r&&!n),queryKey:d,
queryFn:s(B=>p(B,Md),"queryFn"),placeholderData:s(()=>x.data,"placeholderData")}),A=!x.data&&y.data?{...x,data:y.data}:x,w=Array.isArray(y.data?.games)?y.data.games:[],C=(y.data??x.data)?.demo,k={...yo,
...C&&typeof C=="object"?C:{},id:Ct},v=h?.scope===m&&h.id===c?x.data?.games.find(B=>B.id===c):null;return{games:y,demo:k,gameList:w,shelf:n?A:y,catalogPick:v,seedPlay:s(B=>g({id:B,scope:m}),"seedPlay")}}
s(eu,"useGamesShelf");function vt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(vt,"formatBytes");function Eh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(Eh,"ago");function tu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=O(n);i.current=n,I(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(tu,"useVisibleInterval");function An(e,t=1e3){let[n,r]=K(()=>Date.now());return tu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(An,"useNow");function ks(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(ks,"spanWords");function Ii(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Ii,"clock");function As(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(As,"timeOfDay");function Ss({since:e}){let t=An(!!e);return e?Ii(t-e):""}s(Ss,"Elapsed");var xl={gbstudio:"GB Studio",gbdk:"GBDK"},Es={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function nu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?xl[e.kind]??e.kind??null:null,e.rom?.size?vt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Eh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(nu,"gameMeta");function ru(e){return`The last build of ${Zd(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(ru,"fixPrompt");function ou({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=Ge();I(()=>fs("games.removed",l=>{let c={queryKey:[q,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(ou,"useRemovedGames");var su={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ue="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var mn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ht({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(L,{name:"link-external",size:12})]})}
s(Ht,"ExternalLink");function Ch({command:e}){return f("div",{style:{...su.row,gap:4},children:[a("code",{className:"font-mono",style:su.code,children:e}),a(za,{appearance:"icon",label:"Copy command",
text:e})]})}s(Ch,"CommandLine");async function nn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(nn,
"revealOrCopy");function Kh({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ht,{ctx:e,href:mn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Kh,"Footer");function yl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(yl,"PageHead");function Cs({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=K(!1);return a(Mt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Cs,"AsyncButton");function Sn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Sn,"Lede");function Di({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(Di,
"Small");var Nh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function rt({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Nh,pathLength:100}),a("path",{className:"run",d:Nh,pathLength:100})]}),a("span",{children:e})]})}
s(rt,"Working");function wl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(wl,"playableSha");function Fk(e){return e?.web?.buildId??wl(e)}s(Fk,"playableIdentity");function Io(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Fk(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Io,"playableUpdate");function Rh(e,t){return t?.isError?be(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===Ct&&t?.data?.error?String(t.data.error):null}s(Rh,"playerFailure");function En({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Rh(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(En,"PlayerNotice");function Bh({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(rt,{children:`Starting the player for ${e.title}…`})})}s(Bh,"Starting");
var zk=8e3;function Uk(e,t){let[n,r]=K(null);return I(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),zk);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(Uk,"useFrameShown");function Cn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=Uk(c??null,o),g=null;if(e){let b=n?.data;Rh(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Sn,{children:b.error}),Dt(e)?null:a(Cs,{icon:"comme\
nt-discussion",run:s(()=>en(u,e,vs(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(Bh,{game:e},"starting"),a(qf,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Bh,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(rt,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Cn,"PlayerStage");function ur({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Sn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(ur,"PlayerAway");var Mh=0,Ks=It(!0),pr=It({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Ph=me(null),_h=me(null),Ih=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function jk(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||Ih(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>wt(i.route,In,c,d),"queryFn")}).catch(()=>{})}s(jk,"recoverOpen");function iu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[q,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:Ih(l)+ +(l.state.fetchStatus!=="idle")}]));_h.set({target:t,isCurrent:n,attempts:i})}s(iu,"recoverPlayerOpens");function Th(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Th,"unavailable");function Do({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let p=We(Ks)&&d,m=Ge(),h=ie(
_h);ie(F.state.connectionId??Ph),ie(F.state.profile??Ph);let g=Ke(),[b,x]=K(null),[y,A]=K(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Th(o,null),key:++Mh})),[w,C]=K(null),k=b?.key===y.key?b:null,
v=Th(o,k),S=l&&p?Io(o,k):null,E=y.visit!==g&&(!k||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==r||y.empty!==v||S&&S!==y.build,N=E&&r&&!!k&&w!==y.
key,R=E&&!N?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:S,key:++Mh}:y;R!==y&&A(R),I(()=>{N&&pl(()=>C(y.key))},[N,y.key,c,t,n,S]);let z=ue(()=>[q,"player",...e?[e]:[],R.id,R.reload,R.key],[
e,R]),M=ve({queryKey:z,queryFn:i,enabled:r&&p,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:_,buildId:P,romSha256:D,builtAt:U}=M.data??{};return I(()=>{if(!r||!p||!h)return;
let T=m.getQueryCache().find({queryKey:z,exact:!0}),W=h.attempts.get(T);W&&(h.attempts.delete(T),jk(m,T,R.id,W,h))},[r,p,h,m,z,R.id]),I(()=>{r&&_&&x({key:R.key,url:_,buildId:P,romSha256:D,builtAt:U})},
[R.key,r,_,P,D,U]),{player:M,opened:`${R.target}:${R.id}:${R.reload}`}}s(Do,"usePlayerQuery");function vl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(vl,"backgroundOf");var qk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Wk=/^#[0-9a-f]{6}$/i;var qr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Oi=s(e=>typeof e=="string"&&e.length<=4e6&&qk.test(e)?e:"","cleanImage"),Dh=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Wk.test(t)):null,"cleanColors");function Oh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[qr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:qr(
n,600)]))}s(Oh,"cleanMetadata");function $k(e,t){let n=Dh(e?.colors),r=Dh(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:qr(e?.id,200),name:qr(e?.name,120),role:qr(e?.role,40),
metadata:Oh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Oi(e?.image)}}s($k,"cleanMark");var au=s(e=>Array.isArray(e)?e.slice(0,20).map($k).filter(t=>t.id):[],"cleanMarks");function Gh(e){
return{target:{name:qr(e?.target?.name,120),role:qr(e?.target?.role,40),metadata:Oh(e?.target?.metadata)},note:qr(e?.note,2e3),image:Oi(e?.image)}}s(Gh,"cleanNote");var Lh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Fh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},zh=s(e=>Object.hasOwn(Fh,e)?Fh[e]:e.length===1?e.toUpperCase():e,"cap"),Hk=new Set(["shift","control","alt","meta","tab","escape"]);function lu(e){
let t=new Map;for(let[r,o]of Object.entries(Lh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!Hk.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Lh).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(zh(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(lu,"bindingsFor");var Uh=lu(),Gi=Uh.buttons;function jh(e,t=Uh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?zh(n):null}
s(jh,"gameKey");var Vk="input, textarea, select, [contenteditable]",Qk="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",Jk="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",qh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Xk=2500;function Zk(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:vl(e.parentElement,getComputedStyle).css,ink:t.color}}s(Zk,"appColours");function eA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(eA,"themeCss");function cu(e,t){let n=e.target;return!jh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Vk)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(Qk):!e.key.startsWith("Arrow")||!n?.closest?.(Jk)}s(cu,"forwardsGameKey");function On({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=K(!1),[
d,u]=K(qh),[p,m]=K([]),h=O(new Map),g=O(0),b=O({}),x=O(),y=O(!o),A=O(!1),w=O(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let C=Te(P=>{try{t.current?.contentWindow?.postMessage(P,"*")}catch{}},
[]),k=Te((P,D={})=>C({cs:"cmd",...D,type:P}),[]),v=Te(()=>k(b.current.visible?xt.RELEASE:xt.HOLD),[]),S=O(""),B=Te(P=>{let D=t.current?eA(Zk(t.current)):"";D&&!(P&&D===S.current)&&(S.current=D,k(xt.THEME,
{css:D}))},[]),E=Te(()=>{for(let{key:P,code:D}of w.current.values())k(xt.KEY,{key:P,code:D,down:!1});w.current.clear()},[]),N=Te(()=>{x.current=void 0,u(qh),m([]),w.current.clear(),A.current=!1;for(let P of h.
current.values())P();h.current.clear()},[]);I(N,[i,N]),I(()=>{if(!o)return;let P=s(D=>{y.current=!!(o.current&&D.target&&o.current.contains(D.target)),y.current||E()},"arm");return window.addEventListener(
"pointerdown",P,!0),window.addEventListener("focusin",P,!0),()=>{window.removeEventListener("pointerdown",P,!0),window.removeEventListener("focusin",P,!0)}},[]);let R=Te((P,D,U=Xk)=>new Promise(T=>{let W=++g.
current;h.current.set(W,($=D)=>T($)),k(P,{id:W}),e.setTimeout(()=>{h.current.has(W)&&(h.current.delete(W),T(D))},U)}),[]);I(()=>{let P=s((T,W)=>{let $=h.current.get(T);$&&(h.current.delete(T),$(W))},"\
answer"),D={[Gt.LISTENING]:T=>{N(),A.current=T.saves===!0,v(),B(!1)},[Gt.FOCUS]:T=>c(!!T.value),[Gt.SNAP]:T=>P(T.id,Oi(T.url)),[Gt.STATE]:T=>{B(!1),x.current=lu(T.controls),u({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!T.paused,muted:!!T.muted,annotating:!!T.annotating,recording:!!T.recording})},[Gt.MARKS]:T=>m(au(T.marks)),[Gt.TAKEN]:T=>P(T.id,{image:Oi(T.image),marks:au(T.marks)}),
[Gt.FLUSHED]:T=>P(T.id,T.kept===!0),[Gt.NOTE]:T=>{b.current.onAnnotate?.(Gh(T))},[Gt.LOG]:T=>T.level==="error"&&console.warn("[Chromatic player]",String(T.text??"").slice(0,500))},U=s(T=>{let W=t.current,
$=T.data;W&&T.source===W.contentWindow&&$&&typeof $=="object"&&D[$.cs]?.($)},"onMessage");return window.addEventListener("message",U),()=>window.removeEventListener("message",U)},[]),I(()=>{if(!n)return;
let P=s(D=>{let U=D.type==="keydown",T=D.code||D.key,W=w.current.get(T);if(!U&&W){w.current.delete(T),k(xt.KEY,{...W,down:!1});return}!t.current||!y.current||!cu(D,x.current)||(D.preventDefault(),D.repeat||
(U&&w.current.set(T,{key:D.key,code:D.code}),k(xt.KEY,{key:D.key,code:D.code,down:U})))},"forward");return window.addEventListener("keydown",P),window.addEventListener("keyup",P),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",P),window.removeEventListener("blur",E),E()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
B(!0);let P=new MutationObserver(()=>B(!0));return P.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>P.disconnect()},[n,i]),
I(v,[n,i]),I(()=>{let P=s(()=>A.current?{kept:R(xt.FLUSH,!1),resume:s(()=>k(xt.RESUME),"resume")}:null,"save");return ul.add(P),()=>ul.delete(P)},[]);let z=Te(P=>k(xt.PRESS,{action:P}),[]),M=Te(()=>R(
xt.SNAP,""),[]),_=Te(()=>R(xt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:z},marks:p,snap:M,send:k,press:z,takeMarks:_}}s(On,"usePlayerBridge");function Wh(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Wh,"shrinkFrame");function $h({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=K(null),u=O(null),p=O(new Set),m=Ge();return fe(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,b,x=s(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=s(async w=>{
if(!x(w))return;let C=await i(),k=x(w)?await Wh(C):"";if(x(w)){if(!k){h.attempts+=1,A();return}p.current.add(r);try{await Pt(Bm,{id:r,png:k}),m.invalidateQueries({queryKey:[q,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",be(v).message)}}},"capture"),A=s(()=>{let w=++g;b?.(),x(w)&&h.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{y(w)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,o,m,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}s(
$h,"useTitleScreen");function du({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:x,
readMetadata:y,returning:A,retainingBuild:w,retainingEmulator:C,running:k}){let v=g==="emulator",[S,B]=K(()=>({id:mh(o),reload:0})),[E,N]=K(!1),[R,z]=K(null),[M,_]=K(!1),P=!!(S.id&&S.id!==Ct),D=e&&P,U=ve(
{queryKey:[q,"gameBuildStatus",c,S.id,m],queryFn:s(ke=>y(ke,de=>Ki(de,S.id)),"queryFn"),enabled:D,refetchInterval:D&&v&&b?5e3:!1,refetchOnWindowFocus:v&&b,retry:!1}),T=U.data?.game,{games:W,shelf:$,demo:Y,
gameList:le,catalogPick:J,seedPlay:V}=eu({enabled:e,returning:A,showingGames:g==="games",usingShelf:g==="games"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:y,selectedId:S.id});ou({emulator:C?
S.id:null,inline:w?t:null,refetchBuild:U.refetch,refetchShelf:W.refetch,isCurrentGateway:u});let ae=$.isError?Je($.error,"list your games"):null,oe=le.find(ke=>ke.id===S.id),Z=U.data?.code==="NO_GAME"&&
!U.isFetching&&!U.isError,xe=P&&(k||C)&&Z,ce=xe||S.id===Ct||!S.id?Y:T?{...J??oe,...T}:J??oe??null,G=hh({frameRef:b?i:null,target:x,profile:c,selection:S,game:ce}),H=G?null:U.isError?Je(U.error,"read t\
he game build"):ae;I(()=>{xe&&(B(ke=>({id:null,reload:ke.reload})),Be(o,ml,null))},[xe,S.id]),I(()=>{v&&G&&N(!0)},[v,G?.id]),I(()=>{v&&k&&p===null&&Tt("page")},[v,k,p]),I(()=>()=>fn("page"),[]);let{player:Q,
opened:ye}=Do({id:G?.id??null,reload:S.reload,game:T,queryFn:rl(G?.id,()=>!!ce&&n()),enabled:(k||C)&&E&&!!G&&b,canRequest:e&&!!ce,target:x}),ge=O(null),_e=Io(U.isError?null:T,Q.data),pe=!!(b&&_e&&R!==
_e),te=k&&!l&&(E||v),ne=(te||C)&&b&&G&&Q.data?.url&&!Q.isError&&!Q.data.error?`${ye}:${Q.data.url}`:null,re=!!(te||ne)&&b&&v,Re=On({ctx:o,frameKey:ne,frameRef:i,onAnnotate:s(ke=>Ni(o,G,ke,r),"onAnnota\
te"),visible:re&&!h}),Ve=s(()=>Bi(o,G,Re.snap,r),"ask"),je=U.isError?null:T,Me=kn(je,e&&v&&b),st=e&&v&&b&&je?.id===G?.id&&Me&&!Me.thumb?je?.id:null,se=re&&Re.frame.ready&&!Re.frame.paused,we=$h({ctx:o,
frameKey:ne,frameRef:i,gameId:st,playing:se,snap:Re.snap,canUseBackend:r});return{ask:Ve,bridge:Re,capturesOpen:M,currentBuild:_e,frameKey:ne,game:G,gameError:H,gameList:le,games:W,libraryError:ae,onEmulator:v,
onFrameLoad:we,play:s(ke=>{ws("page",()=>{V(ke),B(de=>({id:ke,reload:de.reload+1})),Be(o,ml,ke)}),d("emulator")},"play"),player:Q,playerVisible:re,rebuilt:pe,selected:ce,setCapturesOpen:_,setDismissed:z,
setEmu:B,shelf:$,showPlayerStage:te,stageRef:ge}}s(du,"useStudioEmulator");var Hh="96px",Yh=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${Ue};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${ee};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);borde\
r:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${Ue};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${Ue};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${ee};font-style:normal;letter-spac\
ing:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,Vh=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Qh=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${Hh}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Hh}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
font:700 18px ${ee};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline\
:2px
solid var(--ui-accent);outline-offset:4px}`,Jh=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Ns=[],uu=new Set,Xh=s(()=>{for(let e of uu)e()},"changed");function pu(){return Ns.length?Ns[Ns.length-1].id:null}s(pu,"wantedBackground");function Zh(e){return uu.add(e),()=>uu.delete(e)}s(Zh,"on\
BackgroundChange");function Wr({id:e}){return fe(()=>{let t={id:e};return Ns.push(t),Xh(),()=>{Ns.splice(Ns.indexOf(t),1),Xh()}},[e]),null}s(Wr,"Background");function tA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(tA,"noProviderReady");function eg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!tA(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ce} profile yet.`}),` ${Ae} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ce}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(Lr("accounts",void 0,or())),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(eg,"ProviderNoti\
ce");function tg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ce,t.installation,t.session])}s(tg,"studioWorkspace");function $r(e,t){
return e.workspace?t+":"+e.workspace:t}s($r,"workspaceKey");function ng(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=$e(e,t);if(n==null)continue;let r=$r(e,t);Be(e,r,n)&&Be(e,
t,null)}}s(ng,"restoreWorkspace");var Li=new Map;function rg(e){Li.clear(),Hd(e),$d(t=>{for(let n of Li.values())n.value.get().idea||n.edit({plan:t})})}s(rg,"registerDrafts");function og(e){let t=$r(e,"buildNewGame");if(!Li.has(t)){let n=$e(
e,t),r=me({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Ur.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Be(e,t,c.idea||c.plan!==Ur.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Ur.get()})},"clear");Li.set(t,{value:r,starting:me(!1),edit:o,clear:i})}return Li.get(t)}s(og,"newGameDraft");var nA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function kl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=og(e),m=ie(c),h=m.idea,g=m.plan?"plan":"build",b=s(k=>u({idea:k}),"setIdea"),x=s(k=>u({plan:k==="plan"}),"setMode"),y=ie(d),A=O(null);fe(()=>{let k=A.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),fe(()=>{let k=A.current;if(!(!k||!t)){if(t.current){let{start:v,end:S,direction:B}=t.current;t.current=null,k.focus(),k.setSelectionRange(
v,S,B)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let w=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),C=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let v=g===
"build"?"plan":"build";x(v),k.currentTarget.parentElement?.querySelector(`[data-mode="${v}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:y,onChange:s(k=>b(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:A,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||y||l||!h.trim(),onClick:s(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:y?"Starting…":"Start"},"label")]})]})]}),n&&a(eg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:nA.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>x(k.id),"onClick"),onKeyDown:C,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(kl,"BuildNewGame");function rA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(rA,"createSlots");var fu=rA();
function Hr({name:e,props:t={},slots:n=fu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Hr,"Slot");var rn=It(null),yu=It(!1),fr=new Map,Gn=new Map,Sl=new Set,Yr=new Set,gu=me(0),sg=200,mu=32*1024*1024,oA=15e3,Fi={state:"loading"},ig={state:"none"},Al=0,hu=0,bu=!1,ag=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),xu=s(e=>fr.get(e)??Gn.get(e),"findAsset"),lg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>oA,"expired");function wu(e){let t=Gn.get(e);t&&(Al-=t.bytes,Gn.delete(e),Sl.delete(e))}s(wu,"dropCac\
hedAsset");function sA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=Gn.size<sg&&Al+r<=mu;if(!(r>mu||!e.listeners.size&&!o))for(e.bytes=r,Gn.set(e.
key,e),e.listeners.size||Sl.add(e.key),Al+=r;Gn.size>sg||Al>mu;)wu(Sl.values().next().value??Gn.keys().next().value)}s(sA,"keepCachedAsset");async function iA(e){let{path:t,version:n,root:r}=e,o=ig;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ne(Zf,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(fr.get(e.key)===e&&!(!e.listeners.size&&(fr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),sA(e);for(let i of e.listeners)i(o)}}s(iA,"loadAsset");
function aA(){for(bu=!1;hu<4&&Yr.size;){let e=Yr.values().next().value;if(Yr.delete(e),!e.listeners.size){fr.delete(e.key);continue}hu+=1,iA(e).finally(()=>{hu-=1,cg()})}}s(aA,"pumpAssets");function cg(){
!bu&&Yr.size&&(bu=!0,queueMicrotask(aA))}s(cg,"scheduleAssetPump");function vu(e,t,n,r){let o=ag(e,t,n),i=xu(o),l=lg(i);if(i?l?(wu(o),i.result=Fi,i.failedAt=0,Yr.add(i)):Gn.delete(o)&&(Gn.set(o,i),Sl.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:Fi,failedAt:0},Yr.add(i)),fr.set(o,i),i.listeners.add(r),cg(),l)for(let c of i.listeners)c(i.result);else i.result!==Fi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||fr.get(o)!==i||(Yr.delete(i)||i.result!==Fi)&&fr.delete(o)})}}s(vu,"subscribeAsset");function El(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of Gn)n(o)&&wu(r);for(let[r,o]of fr)n(o)&&(fr.delete(r),Yr.delete(o));gu.set(gu.get()+1)}s(El,"forgetAsset");
function ku(){return ie(gu)}s(ku,"usePutBack");function Lt(e,t){let n=ku(),r=We(rn),o=We(yu),i=e?ag(e,t,r):null,l=i&&!o?lg(xu(i)):!1,c=Te(d=>e&&!o?vu(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Qf(c,()=>i?xu(
i)?.result??Fi:ig)}s(Lt,"useAsset");function Vr(e,t){let n=We(rn),r=Lt(e,t),{state:o,asset:i}=r,l=O(null);fe(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Vr,"useAssetPreview");var dg={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Au({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=dg[n]??dg.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Au,"UpdateChip");var Cl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],mr="update",hn="updatePending",lA=3e5;function on(e,t,n,r){return wt(e.route,t,n,r)}s(
on,"requestOn");async function Su(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=F.state.profile?.get?.()??null}catch{n=null}if(t===n)return{route:null,profile:t};if(typeof F.
profileRoutes!="function"||typeof F.requestProfile!="function")return null;let o=(await F.profileRoutes().catch(()=>[])??[]).find(i=>tt(i)===t);return o?{route:o,profile:t}:null}s(Su,"installTarget");
async function Kl(e=!1){let t=Ke(),n=lt();if(n)return{route:n.route,profile:Ce,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function"){if(e)throw new Error("this Hermes ca\
nnot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>tt(i)===Ce&&(i.connectionId??"local")===(t.connectionId??"local"));if(o)return{route:o,profile:Ce,owner:t};
if(e)throw new Error("the hermretro profile is not reachable right now");return null}s(Kl,"studioReloadTarget");var cA=new Set(["starting","working","waiting","streaming"]);async function gn(e){if(!e)
return[];let t=await on(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>cA.has(n?.status)).map(
n=>String(n.title||n.preview||"a chat").trim())}s(gn,"busyChats");function Oo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You ca\
n ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}s(Oo,"busySentence");function ug(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}s(ug,"pluginRow");async function zi(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}s(zi,"refreshDesktopHalf");async function dA(e){if(e.owner&&e.owner!==Ke())return!1;let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!="function")return!1;
let i=tt(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&tt(c)===i),!t||o!==Ke())return!1}let n=s(o=>F.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}s(dA,"reloadStudio");async function pg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ce&&e.profile!==Ce){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await on(e,Ha,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}o(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await dA(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(pg,"loadIntoStudio");async function Ui({install:e,studio:t,options:n={},resume:r=!1,busy:o=s(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=s(()=>{},"onStep"),onWaiting:c=s(()=>{},"onWaiting"),installed:d=s(()=>{},"installed"),refused:u=s(()=>{},"refused"),remember:p=s(()=>{},"remember"),waitMs:m=2e3,checkTries:h=5}){
let g;try{g=await o()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=s(w=>(r||u(),w),"refuse"),y;try{y=await on(e,"plugins.manage",{action:"update",name:q,...n},lA)}catch(w){let C=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:C}):{kind:"partial",error:`Hermes's answer was lost (${C}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await pg({install:e,studio:t,busy:o,confirmInstallIdle:i,onWaiting:c,waitMs:m,checkTries:h});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),p({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await zi()}}s(Ui,"runUpdate");async function ji({install:e,studio:t,busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await pg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.ok?u.reloaded?(o(),{kind:"reloaded",pageRefreshed:await zi()}):
{kind:"restart"}:{kind:"failed",error:u.error}}s(ji,"runReload");var Eu=me(!1);function Kt(){return!!Eu.get()}s(Kt,"isUpdating");function qi(){return!!ie(Eu)}s(qi,"useUpdating");function bn(e){Eu.set(!!e)}s(bn,"setUpdating");var sn="hermretro is updating. You can s\
tart again in a moment.";var Cu={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Nl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Cu[e.key]&&r.length?r[(o+Cu[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Nl,"moveFocus");function Wi(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Cu[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(Wi,"radioProps");var Bs="[role^=menuitem]";function Kn(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=O({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},I(()=>{if(!e)return;let m=i??window,h=s(b=>{t.current&&!t.current.contains(b.target)&&p.current.onClose()},"away"),g=s(b=>{b.key==="Escape"&&(c&&b.stopPropagation(),d&&b.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(Kn,"useDismiss");function Ku(){let[e,t]=K(!1),n=O(null),r=O(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return Kn(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
I(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Bs))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(Ku,
"usePop");var Nu=s(e=>e.target.matches(Bs)?Nl(e,e.currentTarget,Bs):null,"menuKeys");var uA=[["new","New"],["fixed","Fixed"]];function pA({release:e,dated:t}){let n=uA.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(pA,
"Release");function $i({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(pA,{dated:t.length>1,release:n},n.version))}):null}s(
$i,"ReleaseNotes");function Ln({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,o?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:o,type:"button",children:a(L,{name:"close",size:16})}):null]})}s(Ln,"UpdateHead");var Fn=s(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),hr=s(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Hi({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}s(Hi,"WaitLine");function Bl({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
s(Bl,"UpdateButton");function Bu({update:e}){let t=O(null),{card:n,later:r}=e;return Kn(!!n,t,r),n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dial\
og",children:[a(Ln,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.latest},"h"),a($i,{releases:e.notes},"n"),a(Hi,{text:e.blocked},"w"),a(Fn,{children:[a(j,{onClick:r,size:"sm",variant:"g\
host",children:"Later"},"later"),a(hr,{},"fill"),a(Bl,{update:e},"go")]},"f")]})}):null}s(Bu,"UpdateCard");function fA({step:e,waiting:t}){let n=t?.length?Cl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Cl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(L,{name:"check",size:13}):o===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(fA,"Steps");function mA({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(mA,"Findings");var Rl=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function hA(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Ln,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Cl.length*100}%`}})},"bar"),a(fA,{step:e.step,waiting:e.waiting},"s"),a(Fn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Ln,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Rl(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(mA,{review:e.review},"f"):null]},"b"),a(Fn,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(hr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Ln,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Rl(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Fn,{children:[r,a(hr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Ln,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Rl(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Hi,{text:e.blocked},"w"),a(Fn,{children:[r,a(hr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Ln,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Rl(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Fn,{children:[a(hr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Ln,{title:"You’re on",accent:e.version,onClose:t},"h"),a($i,{releases:e.
installedNotes},"n"),a(Fn,{children:[f("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(hr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Ln,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a($i,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(Hi,{text:e.blocked},"w"),a(Fn,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(hr,{},"fill"),a(Bl,{update:e},"go")]},"f")]}}s(hA,"content");var gA='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Ru({
update:e}){let{open:t,phase:n,setOpen:r}=e,o=n!=="updating",i=s(()=>r(!1),"close"),l=O(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,u=s(()=>[...l.current?.
querySelectorAll(gA)??[]],"inside");(u()[0]??l.current)?.focus();let p=s(m=>{if(m.key!=="Tab")return;let h=u();if(!h.length){m.preventDefault();return}let g=h.indexOf(document.activeElement),b=m.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;m.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!o)return;let d=s(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,o]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:s(d=>{o&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:hA(e,o?i:null)})}):null}s(Ru,"UpdateDialog");var Mu=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;function fg({maintain:e,running:t,ready:n,revision:r,enabled:o,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let m=O(null),[h,g]=K(0);return I(()=>{!e||!t||!n||!r||!o||i||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,bn(!0),(async()=>{let b=null;try{if(await u()){m.current=null;return}b=[q,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[q]:null}catch{m.current=null}finally{l.current=!1,bn(!1),g(x=>x+1),b&&p.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,o]),h}s(fg,"useMaintenance");function mg(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(mg,"parts");function hg(e,t){let[n,r]=[mg(e),mg(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(hg,"isNewer");function Pu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>hg(r.version,t)&&(!n||!hg(r.version,n)))}s(Pu,"releasesBetween");var Ml=30*6e4,bA=15*6e4,xA=5e3,yA=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),gg="updateLater";function Tu(e){let t=$e(e,hn);return t&&typeof t=="\
object"?t:null}s(Tu,"pendingUpdate");function wA(e){let t=$e(e,mr);return t&&Be(e,mr,null),t&&Date.now()-Number(t.at??0)<bA?t:null}s(wA,"takeMarker");function vA(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}s(vA,"queuedSentence");var _u={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Iu({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i,
maintain:l}){let c=Ge(),d=t.data?.plugin?.installed_in??null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,m=ve({queryKey:[q,"plugin-update",u],queryFn:s(async()=>{let G=await Su(
d);return G?{target:G,row:ug(await on(G,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:Ml,staleTime:Ml/2,refetchOnWindowFocus:!1,retry:!1}),h=ve(
{queryKey:[q,"releases"],queryFn:s(async()=>(await Wt(Tm,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:Ml,staleTime:Ml/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=K(()=>{let G=wA(e);if(G)return{
phase:G.restart?"restart":"done",step:0,announce:!!G.restart,restartFor:"hermes",from:G.from??null};let H=Tu(e);return H?{phase:"partial",step:0,error:H.error??null}:{phase:"idle",step:0}}),[x,y]=K(()=>g.
phase==="done"),[A,w]=K(()=>$e(e,gg)),C=!!t.data?.restart_needed,k=O(!1),v=O({tried:!1,after:-1}),S=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&F.notify({kind:"w\
arning",message:`hermretro was updated. ${_u.hermes} to finish loading it.`})},[]);let B=m.data?.row??null,E=m.data?.target??null,N=h.data?.ok?h.data.releases:[],R=Pu(N,p),z=R[0]?.version??null,M=!!E&&
(B?.update_available===!0||R.length>0&&!!B&&!B.pinned_sha),_=B?.update_target??null,P=!!(A&&(z&&A.version===z||_&&A.target===_||!z&&!_&&A.version===null)),D=n&&C&&!!d&&!d.linked,U=M&&g.phase==="idle"&&
(!P||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||D,T=ve({queryKey:[q,"update-busy"],queryFn:s(async()=>gn(await Kl(S)),"queryFn"),enabled:n&&U,refetchInterval:xA,retry:!1}),W=g.raced&&
(T.dataUpdatedAt??0)>g.racedAt,$=!W&&g.raced||(Array.isArray(T.data)?T.data:[]);I(()=>{W&&b(G=>({...G,raced:void 0,racedAt:void 0}))},[W]);let Y=s(G=>r?yA(G):o||($.length?Oo($,G):null),"blockedFor"),le=Y(
"update"),J=fg({maintain:l,running:n,ready:M,revision:_??z,blocked:le,busy:k,phase:g.phase,enabled:!C&&t.data?.auto_update&&!d?.linked&&!B?.pinned_sha&&Array.isArray(T.data),sampledAt:T.dataUpdatedAt,
confirmInstallIdle:i,queryClient:c}),V=s(()=>{let G={version:z,target:_};w(G),Be(e,gg,G)},"later"),ae=s(async(G={})=>{if(k.current||!E)return;if(y(!0),le){o||b(ge=>({...ge,queued:G}));return}k.current=
!0,bn(!0),b({phase:"updating",step:0});let H=!!Tu(e),Q;try{let ge=null;try{ge=await Kl(S)}catch(_e){Q={kind:"failed",error:`Could not reach the hermretro profile (${String(_e?.message??_e)})`}}Q??=await Ui(
{install:E,studio:ge,options:G,resume:H,busy:s(()=>gn(ge),"busy"),confirmInstallIdle:i,onStep:s(_e=>b(pe=>({...pe,step:_e})),"onStep"),onWaiting:s(_e=>b(pe=>({...pe,waiting:_e})),"onWaiting"),installed:s(
()=>Be(e,hn,{at:Date.now(),error:null}),"installed"),refused:s(()=>Be(e,hn,null),"refused"),remember:s(_e=>{Be(e,hn,null),Be(e,mr,{..._e,from:p})},"remember")})}finally{k.current=!1,bn(!1)}c.invalidateQueries(
{queryKey:[q]}),Q.kind==="partial"||Tu(e)&&["failed","blocked"].includes(Q.kind)?(Be(e,hn,{at:Date.now(),error:Q.error??null}),b({phase:"partial",step:0,error:Q.error??null})):Q.kind==="updated"?b({phase:Q.
restart||!Q.pageRefreshed?"restart":"done",step:2,restartFor:Q.restart?"hermes":"app",from:p}):Q.kind==="current"?(b({phase:"idle",step:0}),y(!1),V(),F.notify({kind:"success",message:"hermretro is alr\
eady up to date."})):Q.kind==="busy"?b(ge=>({phase:H?"partial":"idle",step:0,error:H?ge.error??null:null,queued:H?!1:G,raced:Q.chats,racedAt:T.dataUpdatedAt??0})):Q.kind==="review"?b({phase:"review",step:0,
review:Q}):b({phase:"failed",step:0,error:Q.error})},"start"),oe=s(async()=>{if(k.current)return;k.current=!0,bn(!0),b({phase:"updating",step:1});let G;try{let H=null;try{let ye=Ke();H=await Kl(S)??{...ye.
discovery.selection,owner:ye}}catch(ye){G={kind:"failed",error:`Could not reach the hermretro profile (${String(ye?.message??ye)})`}}let Q=await Su(d);!G&&!Q&&u&&u!==Ce&&(G={kind:"failed",error:`Could\
 not reach the ${u} profile, where hermretro is installed`}),G??=await ji({install:Q,studio:H,busy:s(()=>gn(H),"busy"),confirmInstallIdle:i,loadedNow:s(()=>Be(e,mr,{result:"updated",restart:!1,at:Date.
now(),from:p}),"loadedNow")})}finally{k.current=!1,bn(!1)}(G.kind!=="reloaded"||!G.pageRefreshed)&&Be(e,mr,null),G.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):G.kind===
"failed"?b({phase:"partial",step:0,error:G.error,reloadOnly:!0}):b({phase:G.kind==="reloaded"&&G.pageRefreshed?"done":"restart",step:2,restartFor:G.kind==="restart"?"hermes":"app",from:p}),c.invalidateQueries(
{queryKey:[q]})},"reload"),Z=D&&["idle","failed"].includes(g.phase)&&Array.isArray(T.data)&&(T.dataUpdatedAt??0)>v.current.after&&!Y("reload");I(()=>{C||(v.current={tried:!1,after:-1})},[C]),I(()=>{Z&&
!v.current.tried&&!k.current&&(v.current={...v.current,tried:!0},oe())},[Z,J]),I(()=>{g.queued&&g.phase==="idle"&&!le&&!k.current&&ae(g.queued)},[g.queued,g.phase,le]);let xe=g.phase,ce=s(()=>b(G=>G.phase===
"done"?{phase:"idle",step:0}:G),"finished");return{visible:xe!=="idle"||M,ready:M,card:M&&xe==="idle"&&!g.queued&&!x&&!P,checked:!!B,linked:!!d?.linked,phase:xe,step:g.step,blocked:g.queued&&le&&!o?vA(
$,r):le,queued:!!g.queued,queueable:!o,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:p,latest:z,notes:R,installedNotes:g.from?Pu(N,g.from,p):N.filter(G=>G.version===p),restartAdvice:_u[g.
restartFor]??_u.hermes,open:x,setOpen:s(G=>{y(G),G||ce()},"setOpen"),start:s(()=>{ae()},"start"),finish:s(()=>{g.reloadOnly?oe():ae()},"finish"),agree:s(()=>{ae(g.review?.retry??{})},"agree"),cancel:s(
()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:V,whatsNew:s(()=>{e.os?.openExternal?.(mn.releases)},"whatsNew"),openPlugins:s(()=>F.navigate(ps),"openPlugins")}}s(Iu,"usePluginUpdate");function Du(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Du,"containTab");function Go({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=O(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),Du(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Go,"Opt\
ionsDialog");var Qr="Restart Hermes to load the updated plugin.";function kA(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(kA,"requireAnswer");function He({owner:e,route:t,revision:n}){return e===Ke()&&Xt(e,t,n)}s(He,"bindingCurrent");function gr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(gr,"repairable");async function bg(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>He(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await wt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(bg,"readAt");async function Ze(e,t,n,r){return kA(await bg(
e,t,n,r))}s(Ze,"requestAt");async function Rs(e){return!!(await Ze(e,qt,{sync:!1,restart_only:!0})).restart_needed}s(Rs,"restartNeeded");function AA(e,t){let{owner:n,revision:r}=e,o=t?.route,i=it();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!So(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return Ze(l,_n,{},5e3).then(c=>!He(
l)||i!==it()||i.selection?.route!==o||r!==nt.get()||!So({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(AA,"returningProbe");async function Yi(e,t){let n=nt.get(),r={owner:e,revision:n,route:null},
o=AA(r,t),i;try{if(i=await Ze(r,_n),i.studio_route||["welcome","conflict"].includes(i.state))return{...r,data:i}}catch(u){if(!be(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state===
"owned"){let u=await o;if(u&&He(u)&&it().selection?.route===u.route&&["installation","session","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes==
"function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===(e.connectionId??"local")).sort((u,p)=>+(tt(p)===Ce)-+(tt(u)===Ce)),d=!1;for(let u of c){if(i&&tt(u)!==Ce)continue;
let p={owner:e,revision:n,route:u},m;try{m=await Ze(p,_n)}catch(h){if(be(h).notLoaded)continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&
tt(u)===Ce};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[...c.filter(p=>tt(p)===Ce),null,...c.filter(p=>tt(p)!==Ce)]){let p={owner:e,revision:n,route:u};try{let m=await Ze(
p,qt,{sync:!1});if(m.plugin?.id==="hermretro"){let h=tt(u)??m.profile?.name??e.profile,g=c.find(b=>b.connectionId===(e.connectionId??"local")&&b.targetProfile===h&&b.profile===(u?.profile??e.profile));
return{...p,activationRoute:g,data:{state:"legacy",status:m}}}}catch(m){if(!be(m).notLoaded)throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(Yi,"readFirstRun");async function xg(e,t=!1){
let n=await Yi(Ke());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await bg(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r}s(xg,"studioModels");function Vi(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(Vi,"deviceSoftware");function SA({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=K(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",vt(n.bytes)]}),n&&a(Ht,{ctx:e,href:mn.terms,children:"ModRetro’s terms"}),!t&&a(Ht,{ctx:e,href:mn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Go,{title:u,
onCancel:i,actions:m,children:h}):a(ft,{open:!0,onOpenChange:g=>{g||i()},children:f(mt,{children:[a(dt,{children:a(ut,{children:u})}),h,a(Rt,{children:m.map(({label:g,run:b,disabled:x},y)=>a(j,{size:"\
sm",variant:y?"default":"outline",disabled:x,onClick:b,children:g},y))})]})})}s(SA,"SetupDialog");function Jr(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=Ge(),c=O(null),
[d,u]=K(null),[p,m]=K(!1),h=ie(pn);I(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(v=>{c.current===v&&(c.current=null,u(null),m(!1))},"finish");I(()=>{let v=c.current;!i&&v&&!v.submitted&&g(v)},
[i]);let b=s(v=>{if(c.current!==v||!He(v.target)||(n?n.current!==v.target:lt()?.route!==v.target.route))throw new Error("The studio connection changed.")},"check"),x=s((v,S)=>{c.current===v&&(g(v),v.submitted&&
l.invalidateQueries({queryKey:Zt}),F.notify({kind:"error",message:Je(S,"set up your Chromatic")}))},"failed"),y=s(v=>{b(v),g(v),l.invalidateQueries({queryKey:Zt}),r?.(),v.ready?.(v.target)},"done"),A=s(
async(v,S)=>{if(c.current)return;let B=n?n.current:{owner:Ke(),revision:nt.get(),route:lt()?.route},E={target:B,ready:S};c.current=E,m(!0);try{if(!B||!n&&B.route===void 0)throw new Error("Check the st\
udio connection.");b(E);let N=v?await Ze(B,ms,{action:"prepare",game:v.id}):await Ze(B,Ad,{action:"prepare"});b(E);let{download:R,hardware_enabled:z}=N;if(typeof z!="boolean"||R!==null&&R?.terms!==mn.
terms)throw new Error("Could not verify the Chromatic setup.");let M=!o&&!z;if(!R&&!M)return y(E);m(!1),u({task:E,download:R,enable:M})}catch(N){x(E,N)}},"start"),k=d&&a(SA,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:v,download:S,enable:B}=d;if(!v.submitted){v.submitted=!0,m(!0);try{if(b(v),S){let E=await Ze(v.target,Ad,{action:"install",reviewed:S,acceptVendorTerms:!0},24e4);if(b(v),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(B&&(await Ze(v.target,Wa,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");y(v)}catch(E){x(v,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:A,pending:p,dialog:k}}s(Jr,"u\
seDeviceSetup");function Ou({ctx:e,flow:t}){let n=ie(Ot),r=n==="setup",o=O(null);I(()=>{n===null&&Tt("setup")},[n]),I(()=>()=>fn("setup"),[]);let i=ve({queryKey:[q,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(In,{id:Ct},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=On({ctx:e,frameRef:o,frameKey:l,visible:r});
return r?i.isError?a(En,{game:yo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Cn,{ctx:e,game:yo,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(ur,{onBring:s(()=>Tt("setu\
p"),"onBring"),where:"Playing beside the chat"})}s(Ou,"SetupDemo");function Qi({binding:e}){let t=e?.route?.connectionId??Jt(),n=ue(()=>({profile:Ce,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!He(e)?null:a(Yf,{toolset:"image_gen",profile:n},
t)}s(Qi,"ImageSettings");var Lo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},EA={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function yg(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(yg,"componentState");var wg={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Gu(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Lo[u.id]).join(" + "),detail:vt(l)+(c?" / "+vt(c):"")+(d?" · "+vt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=wg[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Lo[r.id]}}s(Gu,"instal\
lActivity");function CA(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(CA,"statusLabel");function Pl({flow:e,onBuild:t}){
let[n,r]=K(!1),[o,i]=K(!1),[l,c]=K(""),d=O(null),{data:u,progress:p,retry:m}=e,h=Object.keys(Lo).find(S=>yg(p,S)==="failed"),g=Gu(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,x=e.state==="error"||e.state==="offline",y=CA(e,h,b,g);Kn(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let A=s(async S=>{i(!0),c("");try{await S(),e.reload()}catch(B){c(B.
message)}finally{i(!1)}},"act"),w=s((S,B,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{A(B)},"onClick"),children:S},S),"action"),C=p?.state==="cancelled",k=h&&p.run.components[h].error,
v=l||e.error||m&&(k||!C&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(S=>{S.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||m),onClick:s(()=>r(
!n),"onClick"),children:[a(L,{name:x||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:y}),a(L,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Lo).map(([S,B])=>{let E=yg(p,S);return f(
"div",{children:[B,a("span",{"data-state":E,children:E==="running"&&wg[p.run?.components?.[S]?.activity?.stage]||EA[E]})]},S)}),v&&a("p",{role:"alert",children:v}),x?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?w(h&&!C?"Retry "+Lo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&w("Pause",e.cancel,!!p.cancel_requested_at),gr(u)&&
w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Pl,"InstallStatus");var vg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var kg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var _l=[q,"install"],Ji="installStartPending",Ag="start_admitted",KA=6e4,NA=new Set(["idle","running","done","failed","cancelled","interrupted"]),Bn="The install status could not be confirmed.",BA="Th\
e game tools are being installed.";function Ms(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&NA.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Ms,"confirmedInstall");function Nn(e){return e.storage.get(Ji,null)}s(Nn,"pendingStart");function Eg(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Eg,"validAdmission");function Xr(e,t){return Eg(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(Xr,"sameAdmission");function Lu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}s(Lu,"installBusy");async function Sg(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);
let{data:i}=await Wt(nr,o,3e4);if(Ms(i))return i;n=i}catch(o){let{message:i,notLoaded:l}=be(o);n={error:i,unsupported:l}}let r=e.getQueryData(_l);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Bn}}s(Sg,"fetchInstall");function Tl(e,t){return e&&t?.ok===!0&&Xr(e.admission,t.expired_admission)}s(Tl,"expired");function Fu({ctx:e,
enabled:t,polling:n}){let r=Ge(),o=O(!1),[i,l]=K(null),c=Nn(e),d=ve({queryKey:_l,queryFn:s(()=>Sg(r,Nn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let C=w?.state?w.state.data:w;return Nn(e)||C?.ok===
!1||Lu(C)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Ms(d.data),p=Lu(d.data),m=c&&!Tl(c,d.data),h=i===!0||!!m&&Xr(i,c.admission),g=d.isError?be(d.error).message:d.data?.error,b=m&&(c.error||
Bn)||!u&&(g||d.data&&Bn)||null,x=!m&&!p&&u;return I(()=>{Tl(c,d.data)&&Xr(c.admission,Nn(e)?.admission)&&e.storage.set(Ji,null)},[e,c,d.data]),{...d,busy:p,canStart:x,start:s(async()=>{if(!t||!x||o.current||
Nn(e)||Kt())return null;o.current=!0,l(!0);let w=null;try{let{data:C}=await Wt(nr,{action:"prepare_start"},3e4);if(C?.ok!==!0||!Eg(C.admission))return{ok:!1,error:C?.error||Bn};if(Nn(e)||Kt())return null;
if(e.storage.set(Ji,{admission:C.admission}),!Xr(C.admission,Nn(e)?.admission))return{ok:!1,error:Bn};w=C.admission}catch(C){return{ok:!1,error:be(C).message||Bn}}finally{o.current=!1,l(w)}try{let C;try{
C=(await Wt(nr,{action:Ag,admission:w},KA)).data}catch(S){C={error:be(S).message}}let k=Xr(w,C?.admission)&&Ms(C,!0),v=C?.ok===!1&&(Xr(w,C.admission)&&typeof C.code=="string"&&!!C.code&&C.code!=="UNAV\
AILABLE"||C.error===`Unknown action '${Ag}'.`);if(!Xr(w,Nn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:_l}),!Xr(w,Nn(e)?.admission))return null;r.setQueryData(_l,C)}if(k||v)e.storage.
set(Ji,null);else{let S=C?.error||Bn;e.storage.set(Ji,{admission:w,error:S}),C={...C,ok:!1,code:"UNAVAILABLE",error:S}}return d.refetch?.(),C}finally{l(C=>C===w?null:C)}},"start"),starting:h,unavailable:b,
confirmIdle:s(async()=>{let w=Nn(e),C=await Sg(r,w),k=Nn(e);return o.current||Lu(C)?BA:w&&!Tl(w,C)||k&&!Tl(k,C)?k?.error||w?.error||Bn:Ms(C)?null:C.error},"confirmIdle"),updateBlock:b||(u?null:Bn)}}s(
Fu,"useInstall");async function RA(e){let{status:t}=e.data,n=tt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ce)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Qr);let o={profile:n,route:r},i=await ji({install:null,studio:o,busy:s(()=>gn(o),"busy"),loadedNow:s(()=>{if(!He(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await Ze({...e,route:r},nr,{action:"status"});return Ms(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:Bn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Oo(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Qr)}s(RA,"activate");function Cg({binding:e,reload:t}){let[n,r]=K(!1),[o,i]=K(""),l=s(async()=>{r(!0);try{await RA(e),He(e)&&t()}catch(c){He(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a("p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(ps),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Cg,"LegacyGateway");function Xi(e,{paused:t,beforeLoad:n}={}){let[r,o]=K(null),[i,l]=K(!1),[c,d]=K(""),u=Ge(),p=O(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??Jt(),b=s(()=>u.invalidateQueries(
{queryKey:[q,"models",g]}),"invalidate"),x=s(()=>F.navigate(Lr("accounts",void 0,g)),"manage"),y=s(async A=>{let w={again:!1};p.current=w;let C=s(()=>p.current===w,"current");l(!0),d("");try{if(n&&!await n(
C)){w.again=!1;return}if(!h&&!A)return;let k=await xg(m,A);if(!C()||!He(e))return;w.again||o(k),A&&b()}catch(k){C()&&!w.again&&(o(null),d(k.message))}finally{C()&&(p.current=null,w.again&&He(e)?y(!1):
l(!1))}},"load");return Si(!t&&h,()=>{p.current?p.current.again=!0:y(!1)}),fe(()=>(o(null),e&&y(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:x,invalidate:b,refresh:s(()=>y(!0),"re\
fresh")}}s(Xi,"useProviderCatalog");function Kg({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=K(d?.provider?d:null),m=il(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],b=h?.models.includes(t?.model)?t.model:g?.models[0],x=u?g?.models.includes(u.model)?u.model:"":b,y=g?.capabilities?.[x],A=!x||ir(y)?[]:ar(y),w=u?.effort??"",C=x&&(!w||A.some(([S])=>S===w)),k=s(
()=>{if(!C)return;let S={provider:g.slug,model:x,...w?{effort:w}:{}};p(S),n(S)},"submit"),v=s(S=>{let B=e.find(E=>E.slug===S);p({provider:S,model:B.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(Xe,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:S=>v(S.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(S=>a("option",{value:S.slug,children:S.name||S.slug},S.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:x,onChange:S=>p(
{provider:g.slug,model:S.target.value}),children:[!x&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(S=>a("option",{value:S,children:bs(S)},S))]})]}),!!x&&(!!A.length||!C)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...A].map(([S,B])=>a("button",{"ari\
a-pressed":S===w,onClick:()=>p({provider:g.slug,model:x,effort:S}),children:B},S))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!C,onClick:k,children:"Use for new games"})]})]})}s(Kg,"ProviderDefaults");function Il({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=K(!1),[c,d]=K(!1),[u,p]=K(""),m=!n,h=s(async v=>n&&await Rs(t)?(v()&&d(!0),!1):v(),"beforeLoad"),{catalog:g,busy:b,error:x,manage:y,
invalidate:A,refresh:w}=Xi(t,{paused:c,beforeLoad:h}),C=O(0);I(()=>()=>{C.current++},[t.data.session]);let k=s(async v=>{if(!He(t))return;let S=++C.current,B=s(()=>S===C.current,"current");l(!0),p("");
try{if(r?.(v),v&&(ll(e,v),m&&A()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!B()||!He(t))return;o()}catch(E){B()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{B()&&l(!1)}},"save");return c?a("p",{role:"alert",children:Qr}):f("section",{className:"cs-fr-providers",onKeyDown:v=>{v.key!=="Escape"&&v.key!=="Tab"&&v.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||x)&&a("p",{role:"alert",children:u||x}),b&&a("p",{role:"status",children:"Checking models…"}),a(Kg,{saved:al(e),saving:i,options:Mo(g),catalog:g,busy:b,
save:k,settings:m,refresh:()=>{p(""),w()},manage:y})]})}s(Il,"ProviderPicker");var Zi=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var MA=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Ng={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function PA({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...MA.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${vt(e.bytes,
{approx:!0})} download · ${vt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(PA,"Welcome");function zu({flow:e,
ctx:t}){let[n,r]=K(!1),[o,i]=K(""),l=s(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=Gu(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:Zi}),a(rt,{quiet:!0,children:Ng.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:Zi}),a(Wr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${kg}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:vg,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(PA,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(Cg,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Il,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Ng[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),gr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(b=>Lo[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(zu,
"FirstRunScreen");var Dl="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Ol({status:e,removeTools:t}){let n=Ge(),[r,o]=K("idle"),i=qi(),l=s(async()=>{if(Kt()){
F.notify({kind:"error",message:sn}),o("idle");return}o("working");try{let c=t?await t():(await Wt(gi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${vt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=be(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),Xa(),n.resetQueries({queryKey:Eo})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(Ol,"useRemoveTools");function Bg({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=Ol(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:Dl}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Bg,"RemoveTools");function Rg(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return Ze(e,_n,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Rg,"sender");function Fo({checks:e=!0}={}){let[t,n]=K(
null),[r,o]=K(""),[i,l]=K(!1),c=ie(F.state.connectionId),d=ie(F.state.profile),u=O(null),p=O(0),m=Te(async()=>{let w=++p.current;try{let C=await Yi(Ke()),k,v;e&&C.data.completed&&C.data.studio_route&&
(k=await Ze(C,qt,{sync:!1}),v=await Ze(C,pi)),w===p.current&&(u.current=C,n({first:C.data,data:k,report:v}),o(""))}catch(C){w===p.current&&o(C.message)}},[e]);I(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=Te((...w)=>Rg(u.current)(...w),[]),g=s(async w=>{l(!0);try{await w(),await m()}catch(C){o(C.message)}finally{l(!1)}},"act"),b=Te(()=>Rs(u.current),[]),x=Te(()=>Ze(u.current,
gi,{},12e4),[]),y=Te((w,C,k)=>Ze(u.current,w,C,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:y,act:g,removeTools:x,hold:s(()=>{let w=u.current;return{request:Rg(
w),removeTools:s(()=>Ze(w,gi,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}s(Fo,"useStudioSetup");var Mg=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Gl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Mg}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${ee};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${Ue};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${ee}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0\
}
.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${ee};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--\
ui-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${ee};letter-spacing:.1em;padding:10px;text-align:center;text-transform:up\
percase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Uu({ctx:e}){let[t,n]=K(!1),[r,o]=K(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:b}=Fo({ctx:e});I(()=>{n(!1),o(!1)},[u,p]);let x=d.current,
y=Jr(e,{softwareOnly:!0,binding:d,refresh:m}),A=i?.data?.deps?.device_cli,w=Vi(A),C={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(v=>v.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Gl+Zi}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(v=>`${v.label??v.id} ${v.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),gr(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Il,{ctx:e,binding:x,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(Qi,{binding:x}),
a(Bg,{status:C,removeTools:b}),f("details",{children:[a("summary",{children:"Chromatic"}),A?.state==="unsupported"?a(Di,{tone:"warn",children:A.detail}):a(j,{disabled:c||!w.missing||y.pending,onClick:s(
()=>{y.start()},"onClick"),children:w.missing?"Install device software":`Device software · ${w.value}`}),a(Ht,{ctx:e,href:mn.quickstart,children:"Firmware & activation"}),y.dialog]})]})]})}s(Uu,"Setu\
pSettings");var TA=new Set(["failed","cancelled","interrupted"]),Pg="Restart Hermes to finish.",Ps=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),_A={state:"checking"},br=null;function zo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(zo,"canDraft");function Ll(e,t){let n=!!(zo(
e)&&e.studio_route&&e.build_ready&&!Ps(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(Ll,"buildAccess");function Fl(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Fl,"sameOperation");function IA(e,t,n){if(Ps(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(IA,"nextDelay");function ju(e){let t=ie(F.state.gateway),n=ie(nt),r=ie(pn),o=ie(Ja),i=O(null),[l,c]=K(null),d=O(null),[u,p]=K(null),[m,h]=K(0),g=Te(()=>h(M=>M+1),[]),b=Te(async(M,_={},P)=>{let D=i.
current;if(!D||D.owner!==r)throw new Error("Reconnect to the current studio.");let{session:U,operation:T,snapshot:W}=D.data;if(M==="maintain"&&(!D.data.studio_route||!D.data.completed||(await gn(D)).length))
throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return Ze(D,_n,{session:U,operation:T,snapshot:W,..._,action:M},P)},[r]),x=Te(async()=>{if(i.current?.owner!==r)throw new Error(
"Reconnect to the current studio.");return Rs(i.current)},[r]),y=O(null),A=O(null),w=O(null),C=O({}),k=O(null),v=O(null);I(()=>{let M=s(()=>{k.current=v.current},"online"),_=s(()=>{k.current=null},"of\
fline");return window.addEventListener("online",M),window.addEventListener("offline",_),()=>{window.removeEventListener("online",M),window.removeEventListener("offline",_)}},[]),I(()=>{let M=!0,_,P,D=!1,
U=!1,T="",W=s(oe=>{if(M){if(oe.state==="ready"){let Z=JSON.stringify([r,n,oe.arrived??!1,oe.data]);if(Z===T)return;T=Z}else T="";p({owner:r,revision:n,tools:o,...oe})}},"publish"),$=s(oe=>{M&&(clearTimeout(
_),U=oe===3e4||oe===Ao,_=setTimeout(ae,oe))},"later"),Y=s(()=>{if(M){if(document.visibilityState==="hidden"){U&&(clearTimeout(_),D=!0);return}D&&(D=!1,$(0))}},"onVisibility");typeof document<"u"&&document.
addEventListener("visibilitychange",Y);function le(oe){br={owner:r,revision:n,route:i.current.route,data:oe,workspace:d.current};let Z=!!(oe.session&&y.current===oe.session);W({data:oe,state:"ready",returning:Z?
null:Wm(i.current),arrived:Z}),typeof document<"u"&&document.visibilityState==="hidden"?D=!0:$(So(i.current)?Ao:3e4)}s(le,"ready");async function J(oe,Z){let ce=await b(Z?"verify_build":"verify");if(M){
if(ce?.studio_route&&He(oe)&&Fl(oe.data,ce)&&oe.data.snapshot===ce.snapshot&&!Ps(ce)){if(!Z&&ce.completed&&ce.state==="ready"){i.current={...oe,data:ce},le(ce);return}if(Z?.state==="running"&&ce.build_ready&&
ce.state==="installing"){i.current={...oe,data:ce},W({data:ce,state:ce.state,progress:Z,...Ll(ce)}),$(500);return}}$(0)}}s(J,"verify");let V=!u&&!v.current?br:null;async function ae(){U=!1;let oe=V;V=
null;let Z=!1,xe=!1;try{let ce=P?{...P,data:await Ze(P,_n)}:await Yi(r,oe);if(!M)return;i.current=ce,d.current=tg(ce),ng({storage:e.storage,workspace:d.current});let G=ce.data;if(v.current={installation:G.
installation,session:G.session,operation:G.operation},Fl(k.current,G)||(k.current=null),P){let re=P.data;if(ce.data.installation===re.installation&&ce.data.state===re.state&&ce.data.snapshot===re.snapshot&&
ce.data.studio_route===re.studio_route&&ce.data.session===re.session&&ce.data.operation===re.operation){W({state:"error",data:G,...Ll(G),error:P.problem||"Studio verification could not be confirmed."}),
$(4e3);return}P=null}let H=G.state;if((H!=="ready"||!G.studio_route)&&(br=null),H==="ready"&&G.studio_route){le(G);return}if(["welcome","conflict","legacy","repair_profile"].includes(H)){W({data:G,state:H,
shown:ce}),$(4e3);return}if(!G.completed&&G.session&&G.provider_decision!=="legacy"&&(y.current=G.session),H==="recover"||H==="installing"&&G.profile_state==="missing"){W({data:G,state:"profile"}),await b(
"profile"),$(0);return}if(H==="verify"||H==="connect"){if(ce.stale){W({data:G,state:"error",error:Pg}),$(1800);return}W({data:G,state:"connect"}),G.studio_route?(Z=!0,await J(ce)):$(1800);return}if(![
"installing","repair"].includes(H))throw new Error("Reconnect to the updated HermRetro plugin.");H==="installing"&&G.profile_state==="owned"&&!G.completed&&!G.build_ready&&(G.provider_decision==="pend\
ing"||zo(G))&&p(re=>re?.owner===r&&re.revision===n&&re.state===H&&Fl(re.data,G)&&re.data.snapshot===G.snapshot&&re.data.studio_route===G.studio_route&&re.data.provider_decision===G.provider_decision&&
re.data.image_decision===G.image_decision&&!re.buildReady?re:{owner:r,revision:n,state:H,data:G});let Q=(await Ze(ce,nr,{action:"status",progress_only:!0})).install;if(!M)return;if(!Q||typeof Q.state!=
"string")throw new Error("The installer could not be reached.");let ye=Q.state==="running"||Q.elsewhere||Q.worker_left,ge=Q.state==="interrupted"&&Q.resumable,_e=Q.state==="failed"&&Q.code==="NETWORK"&&
Q.retry_network&&Fl(k.current,G)&&window.navigator.onLine!==!1,pe=G.admitted&&Q.run_id===G.operation&&(ge||_e),te=H==="repair"&&!["cancelled","interrupted"].includes(Q.state);if(!ye&&(te||pe)&&!Q.cancel_requested_at&&
!G.repair_paused&&A.current!==G.operation){k.current=null,A.current=G.operation;let re=await b("retry_install",{automatic:!0});A.current=re.operation??G.operation,$(0);return}if(!ye&&H==="installing"&&
(!G.admitted||Q.run_id!==G.operation)&&(Q=(await b("install")).install,!M))return;let ne=!ye&&(TA.has(Q.state)||H==="repair");if(ce.stale&&Q.state==="done"&&!ye&&!ne&&!Ps(G)){W({data:G,state:"error",error:Pg}),
$(1500);return}if(W({data:G,state:"installing",progress:Q,retry:ne,...Ll(G)}),zo(G)&&G.image_decision==="pending"){xe=!0,await b("skip_image"),$(0);return}if(zo(G)&&G.studio_route&&G.build_ready===!1&&
!Ps(G)&&Q.state!=="done"&&Q.run_id===G.operation&&!Q.worker_left&&w.current!==G.operation&&["gbdk","cli"].every(re=>Q.run?.components?.[re]?.state==="done")){await J(ce,Q),M&&(w.current=G.operation);return}
if(ne){$(4e3);return}Q.state==="done"&&G.studio_route&&!Ps(G)&&!ye?(Z=!0,await J(ce)):$(IA(G,Q,C.current))}catch(ce){if(ce.code==="SETUP_CHANGED"||ce.code==="INSTALL_IN_PROGRESS")$(1500);else if(M){br=
null,T="";let G=i.current,H=G?.owner===r&&G.revision===n?G.data:null,Q=Ll(H,ce.code),ye=!Z&&!xe&&H?.state==="installing"&&H.profile_state==="owned"&&H.provider_decision==="pending";W({state:ye?"instal\
ling":"error",error:ce.message,data:H,...Q}),Z&&(!ce.answered||Q.buildReady)&&(P={...G,problem:ce.message}),(!Z||P)&&$(4e3)}}}return s(ae,"tick"),t==="open"?ae():(i.current=null,p(null)),()=>{M=!1,clearTimeout(
_),typeof document<"u"&&document.removeEventListener("visibilitychange",Y)}},[t,r,n,o,m,b]);let S=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),B=!u&&br?.owner===r&&br.revision===n,E=S?u:B?
{data:br.data,state:"ready"}:_A,N=!S&&u?.state==="ready",R=S?i.current:null,z=B?So({data:br.data}):N&&!!u.returning;return{...E,workspace:B?br.workspace:d.current,awaiting:z,reconciling:N,state:t==="o\
pen"||E.state==="ready"?E.state:"offline",request:b,reload:g,restartNeeded:x,binding:R,selectModel:s(M=>c({owner:r,session:E.data.session,pick:M}),"selectModel"),setupModel:l?.owner===r&&l.session===E.
data?.session?l.pick:null,read:R?(M,_,P)=>Ze(R,M,_,P):null,adopt:s(()=>Ze(E.shown,_n,{action:"adopt",session:E.data.session,snapshot:E.data.snapshot,adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{
let M=i.current;if(!M||E.progress?.run_id!==M.data.operation)throw new Error("This install changed.");await Ze(M,nr,{action:"cancel",run_id:M.data.operation}),g()},"cancel")}}s(ju,"useFirstRun");async function DA(e){if(Kt())throw new Error(sn);let{data:t}=await Wt(Ha,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(DA,"createStudioProf\
ile");var qu=null;function Wu(e){return qu??=DA(e).finally(()=>{qu=null}),qu}s(Wu,"createStudioProfileOnce");function OA(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(OA,"nodeState");var Tg={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function GA(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(GA,"toolchainState");function $u({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?OA(r.node).ok?GA(r,n):"blocked":"waiting"};return Object.keys(
Tg).map(i=>({id:i,title:Tg[i],state:o[i],complete:o[i]==="done"}))}s($u,"computeSteps");var _g={profile:"Studio profile",toolchain:"Game toolchain"};function Hu({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:`${_g[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Xf),"onClick"),children:"Repair"})]})}s(Hu,"RepairBanner");function Yu({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=O(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=O(null),m=O(!1),h=O({fetching:!1,at:0,answerAt:0});I(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),I(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,b=h.current,x=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?b.at>=g:!!(e.data||e.isError)&&x>=g;p.current=u;let A=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!A&&(!g||!y)&&e.refetch?.()},[u,i,e.isFetching]),I(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(x=>x.fast===b.fast&&x.pollDoctor===b.pollDoctor?x:
b)},[o?.state,l])}s(Yu,"useInstallVerification");var ea=new WeakMap;async function Dg(e,t){if(!e)return t?.newGame&&await Ig(t),null;let{owner:n}=e;try{if(!await Ig(t)&&!ea.has(n))return e;let o=Symbol();ea.set(n,o);let i=await e.afterInstall();return i?.
latest()&&ea.get(n)===o&&ea.delete(n),i}catch(r){throw ea.set(n,Symbol()),r}}s(Dg,"prepareBuildChat");async function Ig({newGame:e=!1,onToolsError:t}={}){let n=await Ne(kd,{action:"prepare",newGame:e},
e?9e4:45e3);if(n?.ok===!0)return n.waited===!0;throw n?.code==="TOOLS_UNAVAILABLE"&&t?.(),n?.code==="INVALID"&&n.error==="Unknown action."?new Error(Qr):new Error(n?.error||"Hermes could not confirm t\
he studio tools are ready.")}s(Ig,"waitForPlugins");async function zn(e){let t=await Ne(kd,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(zn,
"buildRpc");var Zr=s(e=>e.key??e.path,"attachmentKey");function Vu(e,t){let n=new Set(e.map(Zr));return[...e,...t.filter(r=>!n.has(Zr(r)))]}s(Vu,"mergeAttachments");var Og=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ta="chromatic_present_game",Uo="chromatic_rom_build",Gg=new Set([Uo,"chromatic_web_preview"]),zl="chromatic_build_report",eo="delegate_task";var Ul=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Ju="async_delegation_complete",LA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var et=s(e=>typeof e=="string"?e:"","text"),Rn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),xr=s((e,t=220)=>{let n=et(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function na(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(na,"helperStatus");var Fg=s(e=>e.status!=="working","settled");function FA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(FA,"withTail");
function zA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(zA,"activityOf");function zg(e={},t,n=Date.now()){let r=t.payload??{},o=et(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Fg(i))return e;let c=t.type==="subagent.complete",d=c?na(et(r.status),!0):
"working",u=t.type==="subagent.tool"&&et(r.tool_name)?{name:r.tool_name,text:xr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&xr(r.text)?{text:xr(r.
text)}:null,m=Rn(r.duration_seconds),h={id:o,parentId:et(r.parent_id)||i?.parentId||null,depth:Rn(r.depth)??i?.depth??1,goal:et(r.goal)||i?.goal||"",model:et(r.model)||i?.model||null,delegationId:et(r.
delegation_id)||i?.delegationId||null,childSession:et(r.child_session_id)||i?.childSession||null,taskIndex:Rn(r.task_index)??i?.taskIndex??0,taskCount:Rn(r.task_count)??i?.taskCount??1,status:d,activity:zA(
i?.activity??null,t.type,u,p),tail:u?FA(i?.tail??[],u):i?.tail??[],summary:c&&xr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}s(zg,"reduceHelpers");function Ug(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=et(o?.subagent_id),l=r[i];
if(!i||l&&Fg(l))continue;let c=na(et(o.status)),d=Rn(o.started_at),u=et(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:et(o.parent_id)||l?.parentId||null,depth:Rn(o.depth)??l?.depth??1,goal:et(o.goal)||l?.goal||"",model:et(o.model)||l?.model||null,delegationId:et(o.delegation_id)||l?.delegationId||null,childSession:et(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(Ug,"rosterHelpers");function Lg(e,t){return{
index:Rn(e.task_index)??t,status:na(et(e.status)||(e.error?"failed":"completed"),!0),summary:xr(e.summary||e.error,400)||null,duration:Rn(e.duration_seconds),subagentId:et(e.subagent_id)||null,model:et(
e.model)||null}}s(Lg,"outcomeOf");var Qu=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function jg(e){if(!e||typeof e!="object")return null;let t=Qu(e.results),n=et(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>xr(d,400)):[],o=Qu(e.refused).map(Lg),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>et(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Qu(e.units).
map(d=>({delegationId:et(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Rn(u)!=null):[]})),results:t.map(Lg)}}s(jg,"delegationOf");var UA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},jA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,qA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function WA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(WA,"metadataOf");function $A(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(qA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:na(l[2],!0),summary:xr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:na(t,!0),summary:xr(
r,400)||null,duration:o?Number(o):null}]:[]}s($A,"noticeTasks");function jl(e){return e?.display_kind?e.display_kind===Ju:LA.test(et(e?.text??e?.content))}s(jl,"isHelperNotice");function ql(e,t=et(e?.
text)||et(e?.content)){let n=WA(e),r=et(e?.display_text)||et(n.display_text),o=jA.exec(r.trim()),i=$A(t),l=Rn(n.task_count)??(i.length||1),d=(Rn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?UA[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:et(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:xr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(ql,"helperNotice");function Wl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(Wl,"noticesOf");function $l(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s($l,"noticedTask");var HA=new Set(["added","changed","removed"]),YA=new Set(["passed","failed","not run","blocked","needs review"]),VA=100,QA=9,JA=160,an=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Ts=s((e,t,n)=>Array.isArray(e)?e.map(r=>an(r,n)).filter(Boolean).slice(0,t):[],"lines");function Xu(e,t,n=null){let r=an(e,JA);return r?{reason:r,notVerified:Ts(t,8,300),notCurrent:an(n,300)}:null}
s(Xu,"normalizeUnfinished");function Zu(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Zu,"mergeUnfinished");function ep(e){if(!e||typeof e!="object")return null;let t=an(e.title,60),n=an(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:an(o?.id,QA),text:an(o?.text,100),result:YA.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,VA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:HA.has(o?.kind)?o.kind:"changed",text:an(o?.text,140),asset:an(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:an(o?.
check,80),question:an(o?.question,140),works:an(o?.works,32),issues:Ts(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:Ts(e.tested,6,100),untested:Ts(e.untested,6,100),
checks:r,difficulty:an(e.difficulty,240),notes:Ts(e.notes,3,200),suggestions:Ts(e.suggestions,4,60),unfinished:Xu(e.unfinished,e.notVerified)}}s(ep,"normalizeReport");var ra=s(e=>`${e.id} · ${e.text}`,
"checkLine");function qg(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ra)],failed:t.filter(r=>r.result==="failed").map(
ra),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ra(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(qg,"reportLines");var _s=s((e,t)=>String(e??"")===zl?ep(t):null,"rep\
ortOf");function Un(e){if(e&&typeof e=="object")return e._multimodal?Un(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Un,"toolResultObject");function $g(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s($g,"toolBuildRef");function Hg(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Hg,"jsonValue");function Wg(e){let t=Hg(e);return t&&typeof t=="object"?t:null}s(Wg,"callArgs");function Mn(e,t,n){let r=Wg(n);if(t==="to\
ol_call"){let o=Hg(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Wg(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Mn,"unwrapCalls");function Hl(e){let t=Un(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(Hl,"toolFailed");function XA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(XA,
"engineError");var ZA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],eS=16;function jo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of ZA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,eS).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
s(jo,"stepArgs");function Yl(e,t,n=!0){let r=Un(t),o=n&&e===Uo?$g(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=s(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===zl&&i.ok===!0?ep(i.report):null,
p=String(e??"")===ta&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===eo?jg(i):null;return{error:(c(i.error)??XA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,unfinished:p?Xu(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(Yl,"stepInfo");function yr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}s(yr,"withInfo");var Vl=me(null),tp=s(()=>Vl.get(),"buildShowing"),to=me({});function Ds(e,t){let n=to.get();to.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Ds,"injectBuildDraft");var Le=me({}),Ql=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),no=me(new Set),ln=new Map,oa=s(e=>ln.has(e),"isBuildSession"),Is=new Map,Yg=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Ul],Os=me(null),np=s((e,{key:t,id:n,origin:r})=>Os.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Jl=s(()=>Os.set(null),
"closeHelperPanel"),Vg=s(()=>typeof Xn=="function"?Xn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function rp(){let e=lt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Jt(),tt(e)??"default"]),n=Is.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{Is.get(t)===r&&Is.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",be(o).message)});Is.set(t,r),await r}s(rp,"retainChatRoute");function Xl(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(Xl,"detachedChat");function Qg(){for(let n of Is.values())n.then(r=>r?.()).catch(
()=>{});Is.clear(),ln.clear();let e=Le.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=Xl(o);Le.set(n)}}s(Qg,"releaseBuildChats");async function ct(e,t={},n){
let r=lt();if(!r)throw new Dn;return wt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ct,"chatRequest");function Jg(e=[]){let t=new Set(e);for(let[n,r]of ln)t.has(r)&&ln.delete(n);for(let n of t)Le.get()[n]&&
Fe(n,r=>({...Xl(r),busy:!1,missing:!0,deleted:!0}))}s(Jg,"forgetDeletedChats");function Fe(e,t){let n=Le.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Le.set({...n,[e]:o})}s(Fe,"\
patchChat");function Xg(e,t){return Fd(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&sl.has(e?.provider)?{fast:e.fast}:
{}}}s(Xg,"newChatChoice");var Zg=new Map;async function Zl(e,t){let n=Le.get()[e];return n?.runtime?(Fe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:wr(e)):{ok:!1}}s(Zl,"pic\
kBuildModel");async function wr(e,{confirmed:t=!1}={}){let n=Le.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Fe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ct(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Fe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Fe(e,c=>yr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ct("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Fe(e,l=>yr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ct("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Fe(e,l=>yr(l,{fast:o}))),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=Le.get()[e];return i?.
heldPick&&!i.busy&&wr(e),{ok:!0}}catch(o){let{message:i}=be(o);return Zg.set(e,Date.now()),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(wr,"applyBuildPick");async function eb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Le.get()[e];if((Zg.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await wr(e)}return{ok:!0}}s(eb,"settleBuildPick");function tb(e){Fe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(tb,"cancelBuildPick");var tS=200;function nS(e){let t=Wl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===eo&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!$l(t,
o,i)))}))}s(nS,"helpersMayRun");async function nb(e){let t=Le.get()[e];if(!(!t?.runtime||!nS(t.items??[])))try{let n=await ct("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Fe(e,
r=>({...r,helpers:Ug(r.helpers,n.subagents)}))}catch{}}s(nb,"refreshHelpers");async function ec(e,t){let n=Le.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ct("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>be(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(ec,"stopHelpers");async function rb(e,t,n=null){let r=Le.get()[e]?.runtime;return r?ct("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:tS,...n?{cursor:n}:{}}):
null}s(rb,"readHelperTranscript");var rS=new Set(["signature","projection","data","type"]);function op(e,t){if(Array.isArray(e))e.forEach(n=>op(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))rS.has(n)||op(r,t)}}s(op,"nestedReasoning");function oS(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),op(o,r);return n.join(`

`)}s(oS,"detailsText");function ob(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(ob,"displayRows");function sb(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??oS(n?.reasoning_details)}s(sb,"storedThough\
t");function sp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(sp,"settledThoughts");function ib({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(ib,"thoughtBeforeWords");function sS(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(sS,"messageText");function iS(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(iS,"matchingStep");function vr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=ob(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,b=s(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=s((y,A,w,C,k)=>{let v={id:`history-${p++}`,gatewayId:y.
id,name:y.name,args:jo(y.args),report:_s(y.name,y.args),state:y.name===Uo?"unknown":"done",startedAt:A},S=i[i.length-1];return r&&Object.assign(v,{sent:y.args,call:`${C}:${w}`,member:k}),S?.kind==="to\
ols"?S.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=sS(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,C=w===null?null:w*1e3;if(y.role==="user"){if(!A.trim())continue;if(jl({...y,text:A})){let v=ql(y,A);b(),i.push({kind:"user",text:v.title,at:C,notice:v});continue}let k=y.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:C,followup:k})}else if(y.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:C,took:C&&h?(C-h)/1e3:null});let k=sb(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:C}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:C});for(let v of Array.isArray(y.tool_calls)?y.tool_calls:[]){let S=v?.id??null,B=v?.function?.name??v?.name,E=g?.get(
S)??0,N=Mn(S,B,v?.function?.arguments??v?.args).map((R,z)=>x(R,C,S,E,z));g?.set(S,E+1),S&&c.set(S,{name:B,steps:N,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,v=y.name??
y.tool_name,S=c.get(k),B=Mn(k,v,y.args),E=A||y.content,N=Un(E),R=Hl({result:N}),z=B.length===1&&(!S||S.steps.length===1),M=S?.name==="tool_call"&&B.length===1&&["tool_call","tool"].includes(B[0].name),
_;M&&(z||R)?_=S.steps.filter(P=>!S.finished.has(P)):_=B.map((P,D)=>{let U=iS(S,P,D,B.length)??x(P,C,k,(g?.get(k)??0)-1);return U.args=U.args??jo(P.args),r&&(U.sent=U.sent??P.args),U});for(let P of _)P.
finishedAt=C,C&&P.startedAt&&(P.duration=Math.max(0,(C-P.startedAt)/1e3)),z&&typeof k=="string"&&w!==null&&(P.resultCall={id:k,timestamp:w}),E&&(r&&(P.returned=E),P.info=Yl(P.name,E,z)??P.info,R?P.state=
"failed":P.state==="unknown"&&(P.info?.buildRef||N?.ok===!0||N?.structuredContent?.success===!0)&&(P.state="done")),S?.steps.includes(P)&&S.finished.add(P);S&&(M||S.finished.size===S.steps.length)&&c.
delete(k)}C&&(u=C),o&&(h=C)}if(t)for(let[y,{steps:A,finished:w}]of c)for(let C of A.filter(k=>!w.has(k)))Object.assign(C,{state:"running",callId:y,turn:null});else b();return i}s(vr,"historyItems");async function tc(e,t){let n=await Ne(vm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(tc,"requestBuildSnapshots");function nc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(nc,"snapshotFor");var aS=400;async function ab(e){let t=(await ct("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(ab,"thoughtsShown");async function lS(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Uo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await tc(t,e).catch(()=>!1);return new Set(
r.filter(i=>nc(i,o)))}s(lS,"confirmedBuilds");function lb(e,t,n,r){return[r.some(o=>o.held)?ab(n).then(o=>({shown:o,confirmed:new Set})):null,lS(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(lb,"historyAnswers");function cb(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Le.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,aS);Promise.all(t).then(r)})}s(cb,"answersSo\
on");function db(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:sp(r,t)}s(
db,"answered");async function ub(e,t){if(!Le.get()[e]?.items.some(r=>r.held))return;let n=await ab(t);n!==null&&Fe(e,r=>({...r,items:sp(r.items,n)}))}s(ub,"settleThoughts");var Gs=s(e=>e.items[e.items.length-1],"lastItem");function rc(e){let t=Gs(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(rc,"closeThought");function pt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:rc(e)}s(pt,"sealText");function cS(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...rc(
e),reply:{text:t,at:n}}}s(cS,"holdWords");function dS(e,t,n){let r=Gs(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=pt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(dS,"appendThought");function ip(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(ip,"updateTool");function qo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(qo,"touched");function uS(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===eo&&r.state==="running"))return!0}return!1}s(uS,"waitsOnHelpers");function sa(e,t){
return e.activity===t?e:{...e,activity:t}}s(sa,"withActivity");function Ls(e,t,n=Date.now()){let r=pt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Ls,"endTurn");function oc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(oc,"lostTurns");function pb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>jl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(pb,"queuedTurns");var ap=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function fb(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Gs(e)?.kind==="end"&&!e.reply))return e;if(Ul.includes(t.type)){let i=zg(e.helpers,t,o);return i===e.helpers?e:uS(e)?qo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||Gs(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Ju){let d=ql(n);e={...pt(e),items:[...pt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...pt(e),items:[...pt(e).items,d],queued:c}}return{...pt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return pt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?qo(sa({...cS(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?qo(sa(i?dS(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?qo({...e,items:ib(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?qo(sa(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?sa(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?pt(e):{...pt(e),items:[...pt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?qo(sa(pt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&ip(e,n.tool_id,u=>u)!==
e)return e;let i=pt(e),l=Mn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:jo(u.args),report:_s(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=Gs(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return qo(ip(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Mn(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??jo(n.args),report:u.report??_s(u.name,i[0]?.args),state:Hl(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Yl(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=ip(e,n.tool_id,l);return{...c!==e?c:{...pt(e),items:[...pt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:jo(u.args),report:_s(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&Gs(e)?.kind==="end"&&!e.reply)return e;let i=pt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Ls(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...pt(e),waiting:!0,lastEventAt:o,items:[...pt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=yr(e,n);if(!Array.
isArray(n.pending))return i;let l=oc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...pt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...pt(e),items:[...pt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Ls(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(fb,"reduceChat");var kr=null;function mb(){kr??=new Map}s(mb,"startPromptChecks");function hb(){for(let e of kr.values())clearTimeout(e);kr=null}s(hb,"stopPromptChecks");function pS(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(pS,"toolRunning");function fS(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?pt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(fS,"mergeOpenRequests");async function mS(e,t){
if(kr!==t)return;t.delete(e);let n=Le.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ct("session.resume",{session_id:e,omit_messages:!0});if(kr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Fe(e,i=>{let l=fS(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Ls(l,"complete"):l}),kr===t&&!Le.get()[e]?.busy&&Le.get()[e]?.heldPick&&wr(e)}catch{if(kr!==t)return;Fe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}kr===t&&Le.get()[e]?.busy&&Fs(e,pS(Le.get()[e])?
2500:4e3)}}s(mS,"checkOpenRequests");function Fs(e,t=1200){let n=kr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{mS(e,n)},t))}s(Fs,"schedulePromptCheck");var ia={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function sc(e,t){let n=Le.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>Le.get()[e]?.openId===r,"active");Fe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await rp(),!o())return;let i=await ct("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&ln.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Le.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=vr(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Fe(e,g=>({...yr(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:pb(d,u),lost:oc(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&Fs(e),nb(e);let h=lb(e,t,l,p);for(let g of h)g.then(b=>{o()&&Fe(e,x=>({...x,items:db(x.items,b)}))});if(m){if(await cb(e,h),!o())return;Fe(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=be(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Fe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(sc,"openBuildChat");async function aa(e){if(!Le.get()[e]?.opening){for(let[n,r]of ln)r===e&&ln.delete(n);Fe(e,Xl),await sc(e)}}s(aa,"reopenBuildChat");async function lp(e,t,n,r){await rp();let o=await Dg(
n,r);if(Kt())throw new Error(sn);let i=Xg(t,o),l=await ct("session.create",{hidden:!0,source:"gui",...i},6e4),c=l?.stored_session_id??l?.session_id,d=l?.session_id,u=l?.info;if(!c||!d)throw new Error(
"Hermes did not return a session.");if(l.message_count>0||l.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(i.model&&(u?.model!==i.model||u?.
provider!==i.provider))throw new Error(`Hermes did not confirm ${i.model} (${i.provider}) for the new conversation. Your message was not sent.`);return ln.set(d,c),Fe(c,p=>({...yr(p,u),runtime:d,title:e,
items:[]})),c}s(lp,"createBuildChat");async function Wo(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Kt())return F.notify({kind:"warning",message:sn}),!1;if(!Le.
get()[e]?.runtime&&(await sc(e),Kt()))return F.notify({kind:"warning",message:sn}),!1;let d=Le.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await eb(e):{ok:!0},p=Le.get()[e];if(i&&(p?.assetChange!==i||!Ql(
p)))return!1;let m=Date.now(),h=!!p?.runtime,g=!!p?.lost?.length,b=!!p?.busy||g,x=Vg(),y={kind:"user",text:n,at:m,submission:x,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.
model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Fe(e,w=>({...w,busy:h&&!g,activity:h&&!g?"thinking":w.activity,turnStartedAt:h&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:m:w.turnStartedAt,
lastEventAt:m,failedTurn:null,items:[...rc(w).items,y]})),c?.();function A(w){let C={kind:"error",text:w};l||(C.resend={text:t,shown:n,attachments:r}),Fe(e,k=>{let v=Ls({...k,items:[...k.items,C]},"er\
ror");return{...v,failedTurn:[{...y,followup:!1},C,v.items.at(-1)]}})}if(s(A,"failed"),!p?.runtime)return A("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return A(
"The model change did not go through, so the message was not sent."),!o;Fs(e);try{let w=r.length?`${r.map(Og).join(`
`)}
${t}`:t,C=await ct("prompt.submit",{session_id:p.runtime,submission_id:x,text:w});b&&(C?.status==="queued"||C?.status==="streaming")&&Fe(e,k=>{let v=k.items.findIndex(R=>R.submission===x);if(v===-1)return k;
let S={...k.items[v],followup:!1},B=k.items.filter(R=>R.submission!==x);if(C.status==="queued")return{...k,items:B,queued:[...k.queued??[],S]};let E=B.findIndex((R,z)=>z>=v&&R.kind==="end"),N=E===-1?v:
E+1;return{...k,items:[...B.slice(0,N),S,...B.slice(N)]}})}catch(w){let{message:C}=be(w);return A(C),/not.?found|4007|unknown session/i.test(C)&&aa(e),!o}return!0}s(Wo,"sendBuildChat");async function cp(e){
let t=Le.get()[e];t?.runtime&&await ct("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(cp,"stopBuildChat");async function gb(e){let t=Le.get()[e];if(!(!t?.runtime||t.resuming)){if(Kt()){F.
notify({kind:"warning",message:sn});return}Fe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ct("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of oc(o)){if(Kt()){Fe(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:sn});return}await ct("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Fe(e,l=>({...l,lost:[],resuming:!1})),i||await Wo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Fe(e,r=>({...r,resuming:!1,lostFailure:be(n).message}))}}}s(gb,"resumeBuildChat");async function dp(e,t,n){let r=Le.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ct("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!be(l).notLoaded)throw l;if((await ct(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ct("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ct("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ia[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Fe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${be(l).message}`})}}s(dp,"answerBuildPrompt");function jn(e){let t=lt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${be(n).message}`}))}s(jn,"openInFullChat");var up=s(e=>Ql(e)&&!e.assetChange,"canSendAssetChange");async function bb(e,t,n,r){if(!up(Le.get()[e]))return!1;let o={path:r[0].path,text:n};Fe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Le.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&El(o.path),Fe(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Le.
listen(d);try{return c=await Wo(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(bb,"sendAssetChange");async function xb(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ne(wm,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${be(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${be(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(xb,"restoreProjectBuild");function yb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ss,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(yb,"BuildPill");var hS=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function wb({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=K(!1),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),b=O(null);Kn(l,
b,()=>c(!1),{event:"mousedown",capture:!1}),I(()=>{if(!l){m(null);return}let k=!0;return u(null),tc(n.id,r).then(v=>k&&u(v)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let x=e[e.length-1]??null,y=[
...e].reverse().map(k=>({build:k,snapshot:nc(k,d),key:k.key})),A=y.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(y.map(k=>k.snapshot?.id)),C=[];for(let k of Array.
isArray(d)?d:[]){let v=String(k.id),S=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,B=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,N=new Date(E);(B||S&&!w.has(v))&&Number.isFinite(E)&&Number.isFinite(N.getTime())&&C.push({key:`snapshot:${v}`,snapshot:{id:v},at:E,savedAt:hS.format(N),backup:B})}return y.push(...C.sort((k,v)=>v.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(L,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:v,key:S,savedAt:B,backup:E})=>{let N=k===
x,R=k===A,z=!k||k.state!=="failed"&&!(R&&N&&n.state!=="changed"),M=v?.id===p?.snapshot.id&&v?.buildRef===p?.snapshot.buildRef,_=k?.title??(E?"Before-restore backup":"Saved snapshot"),P=k?`build #${k.n}`:
`${_.toLowerCase()} from ${B}`,D=k?[k.endAt?As(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":R?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${B} · ${v.id}`:B;return f("div",{className:N?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":N?"":" old"}`,children:`#${k.n}`}):a(L,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:_}),a("small",{children:D})]}),p?.key===S?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${P}`,disabled:h||t||!M||!z,onClick:s(async()=>{g(!0);try{await i(v,P,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(S)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,z?a(Mt,{label:t?`Wait until ${Ae} finishes`:v?`Put the game back to ${P}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:s(()=>m({key:S,snapshot:v}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},S)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(wb,"BuildsMenu");function St(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(St,"watchSize");function vb({game:e}){let[t,n]=dr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}s(vb,"SwitcherThumb");function kb(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ae} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Es[i.state]??Es.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(kb,"switcherEntries");var pp=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ae} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),gS=s(e=>(Es[e.state]??Es.unbuilt)[1],"libraryWhen");function Ab({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=K(!1),[h,g]=K("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,x]=K(""),[y,A]=K(null),w=O(null),C=O(null),k=e.filter(Y=>Y.key!==n),v=k.filter(Y=>Y.state?.waiting).length,S=k.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,B=k.some(Y=>Y.state?.unread),E=b.trim().toLowerCase(),N=E?t.filter(Y=>Y.title.toLowerCase().includes(E)):t,R=s(()=>{m(!1),g("menu"),x(""),A(null)},"close");I(()=>{if(!p)return;let Y=s(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),le=s(V=>{w.current&&!w.current.contains(V.target)?R():y&&!V.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),J=s(V=>{if(V.key==="Escape")V.preventDefault(),y?A(null):h==="library"?(g("menu"),x("")):(R(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let ae=Y(),oe=ae.indexOf(document.activeElement);V.preventDefault(),ae[(oe+(V.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",le),
window.addEventListener("keydown",J),()=>{document.removeEventListener("mousedown",le),window.removeEventListener("keydown",J)}},[p,h,!!y]),I(()=>{if(p)if(y)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(le=>le.
getAttribute("aria-current")==="true")??Y[0])?.focus?.()}},[p,h,y?.key]);let z=s(Y=>{R(),o(Y)},"pick"),M=s((Y,le,J)=>{if(!Y.stored)return;let V=C.current?.getBoundingClientRect?.();A({key:Y.key,x:V?le-
V.left:16,y:V?J-V.top:16})},"openMenuAt"),_=y?e.find(Y=>Y.key===y.key):null,P=_?f("div",{"aria-label":`${_.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:s(()=>{R(),i(_.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!_.
state?.busy,onClick:s(()=>{R(),_.pending?c(_.pending):l(_.game)},"onClick"),role:"menuitem",title:_.state?.busy?`Wait for ${Ae} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
_.pending?"Discard":"Stop editing"]})]}):null,U=e.filter(Y=>Y.game).map(Y=>Y.title),T=U.length?U.length===1?`${U[0]} is already open above.`:U.length===2?`${U[0]} and ${U[1]} are already open above.`:
`${U.length} games you’re editing are already open above.`:null,W=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>z("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,le)=>f("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.
state?.waiting?" wait":""}`,onClick:s(()=>z(Y.key),"onClick"),onContextMenu:s(J=>{Y.stored&&(J.preventDefault(),M(Y,J.clientX,J.clientY))},"onContextMenu"),onKeyDown:s(J=>{if(Y.stored&&(J.key==="Conte\
xtMenu"||J.shiftKey&&J.key==="F10")){J.preventDefault();let V=J.currentTarget.getBoundingClientRect();M(Y,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(vb,{game:Y.game}),
f("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),pp(Y.state),le<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",le+1]}):null]},Y.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],$=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(Y=>x(Y.target.value),"onChange"),onKeyDown:s(Y=>{Y.key==="Enter"&&N[0]&&(Y.preventDefault(),z(N[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:N.map(Y=>f("button",{className:"cs-b-game",onClick:s(()=>z(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(vb,{game:Y}),f("span",{className:"nm",children:[a("b",{children:Y.
title}),a("small",{children:gS(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),N.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),T?a("p",{className:"cs-b-sw-foot",children:T},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?R():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${v} needs you`}):S?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${S} working`]}):B?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:C,role:"menu",children:[...h==="library"?$:W,P]}):null]})}s(Ab,"BuildSwitcher");var fp=126,Sb=560;function bS(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(bS,"shelfOrder");function xS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(xS,"labelNote");function yS(e,t,n){let r=Math.max(1,Math.floor((e+26)/fp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(yS,"shelfFit");function Eb({entries:e,others:t,onSelect:n,onAll:r}){let o=O(
null),[i,l]=K({width:5*fp,height:Sb});I(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*fp),height:p.clientHeight}),
"measure");return m(),St(m,p)},[]);let c=bS(e);if(!c.length||i.height<Sb)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,yS(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(_o,{game:p.game,label:`${p.title}, ${p.sub}`,note:xS(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[pp(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Eb,"CartShelf");var Cb="gameJobs",la=me(null),mp=new Set,$o=me({}),Ho=me(0),wS={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},so=s(e=>wS[e?.
kind]??"Working…","jobLabel"),ot=s(e=>e?.state==="running","running");function Kb(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&hp(e,n.payload)}),t("plugin.hermretro.updates",()=>Ho.set(Ho.get()+1)))}s(Kb,"watchJobs");function hp(e,t){let n=$o.get()[t.id];$o.set({...$o.get(),[t.id]:t}),!ot(t)&&n?.state!==
t.state&&(Ho.set(Ho.get()+1),vS(t),kS(e,t))}s(hp,"record");function vS(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Zn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Zn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}s(vS,"removed");function kS(e,t){ro(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&oo(e,t.id))}s(kS,"settle");function ro(e){return la.get()===null&&
la.set(e.storage.get(Cb,{})??{}),la.get()}s(ro,"started");function gp(e,t){e.storage.set(Cb,t),la.set(t)}s(gp,"keep");function oo(e,t){let{[t]:n,...r}=ro(e);gp(e,r)}s(oo,"forget");function qn(e){return ro(
e),ie(la)}s(qn,"useStarted");async function cn(e,t,n){let r=Xn();gp(e,{...ro(e),[r]:{method:t,params:n}}),mp.add(r);let o;try{o=await Ne(t,{...n,requestId:r})}catch(i){return i instanceof Dn||be(i).notLoaded?
(oo(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{AS(e,r)}return o?.ok===!0&&o.job?(hp(e,o.job),{job:o.job}):(oo(e,r),{error:o?.error||"The change could not start."})}s(cn,"startJob");function AS(e,t){
mp.delete(t);let n=ro(e)[t];n&&gp(e,{...ro(e),[t]:{...n,sentAt:Date.now()}})}s(AS,"sent");function SS(e,t,n){return!mp.has(t)&&(ro(e)[t]?.sentAt??0)<n}s(SS,"couldSee");function Yo(e,t,n){let r=Ge(),o=ie(
$o),i=ie(Ho),l=qn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(ot)||(n??[]).some(p=>ot(p.job)),u=ve({queryKey:[q,"gameJobs",t],queryFn:s(async()=>{let p=Date.now();return{...await Ne(
Nm,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.
jobs.map(b=>b.id)),m=u.data.askedAt??0,h=s(b=>!p.has(b)&&SS(e,b,m),"gone");for(let b of u.data.jobs)hp(e,b);for(let b of Object.keys(ro(e)))h(b)&&oo(e,b);let g=Object.values($o.get()).filter(b=>ot(b)&&
h(b.id));g.length&&($o.set(Object.fromEntries(Object.entries($o.get()).filter(([b])=>!g.some(x=>x.id===b)))),Ho.set(Ho.get()+1))},[u.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries(
{queryKey:[q,"gameBuildStatus"]}))},[i]),o}s(Yo,"useJobs");function io(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&ot(r))??n}s(io,"jobFor");function ca({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(Xe,{children:[a("cod\
e",{children:o}),a(za,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(Xe,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ht,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(Xe,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ht,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(ca,"GithubSetup");function ic({ctx:e,game:t,busy:n}){let[r,o]=K(!1),i=O(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,o(!0)}return s(l,"show"),f(Xe,{children:[f(j,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(L,{name:"link-external",size:13}),"Share"]}),a(ft,{open:r,onOpenChange:o,children:r?a(BS,{opener:i,ctx:e,game:t,close:()=>o(!1)},t.id):null})]})}s(ic,"S\
hareButton");function Nb(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}s(Nb,"size");function bp({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(L,{name:l,size:14}):null,i]},o))})}s(bp,"Choices");
function Ar({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Ar,"Row");function ES({game:e,report:t,github:n}){let r=kn(e,!0),o=No(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&Nb(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a($t,{disabled:!0,image:r,title:l}):a(L,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(L,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(L,{name:"shield",size:14}),
"No GitHub access"]})]})}s(ES,"GameSummary");function xp(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}s(xp,"setupProblem");function CS({files:e,changed:t,warnings:n}){let[r,o]=K(null),i=O(
null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[
f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(L,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(L,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(Ar,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",Nb(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-sha\
re-warn",children:d.message},u)):null]})}s(CS,"ReviewDetails");function KS({ctx:e,result:t,close:n}){let r=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.version]}),f("div",{className:"cs-share-actions",children:[r.url?a(Ht,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{nn(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(j,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(KS,"Result");var NS={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function BS({ctx:e,game:t,close:n,opener:r}){let o=Yo(e,"share",[t]),i=qn(e),[l,c]=K(()=>Object.keys(i||{}).find(te=>i[te].params.id===t.id&&[hi,tr].includes(i[te].
method))),d=o[l],[u,p]=K(()=>i?.[l]?.params.kind||(i?.[l]?.method===tr?"publish":"export")),m=u==="publish",[h,g]=K({mode:"source",format:"folder"}),[b,x]=K(null),[y,A]=K(!1),[w,C]=K(null),[k,v]=K(!1),
[S,B]=K(""),[E,N]=K(!1),[R,z]=K(0),M=O(0),_=s(()=>z(te=>te+1),"refresh"),P=!!(l&&(!d||ot(d))),D=["installCli","installGit"].includes(d?.kind),U=d?.result&&!D?d.result:b?.settled?b:null;I(()=>{d?.state===
"failed"?(B(d.error?.error||"Try again."),c(null),A(!1),x(null)):D&&d?.state==="succeeded"?(c(null),_()):l&&!d&&!i?.[l]&&(c(null),B("Connection lost. Check the destination before retrying."))},[l,d,i,
D]);async function T(te){let ne=++M.current;N(!0),B("");try{if(m&&!te){let Re=await Ne(tr,{action:"status"});if(ne!==M.current)return;if(!Re?.ok)throw new Error(Re?.error||"Could not check GitHub setu\
p.");if(C(Re),!Re.git||!Re.gh){x(null);return}}let re=await Ne(hi,{...h,id:t.id,kind:u,action:"review"});if(ne!==M.current)return;if(!re||re.error){B(re?.error||"Could not review the game."),x(Re=>Re&&
{...Re,review:null});return}m&&re.blocking?.some(xp)?v(!0):m&&re.github?.signedIn&&v(!1),x(re),A(!!(te&&re.review))}catch(re){ne===M.current&&B(Je(re,"review the game"))}finally{ne===M.current&&N(!1)}}
s(T,"review"),I(()=>(l||T(!1),()=>{M.current+=1}),[u,R]);function W(te,ne){M.current+=1,N(!1),B(""),A(!1),x(re=>re&&{...re,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(re=>({...re,
[te]:ne,...te==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(te)&&_()}s(W,"change");function $(){v(!1),x(te=>te&&{...te,blocking:te.blocking?.filter(ne=>!xp(
ne))}),_()}s($,"signedIn");function Y(te){te!==u&&(x(null),C(null),v(!1),A(!1),p(te))}s(Y,"tab");async function le(te){N(!0),B("");let ne=te!=="confirm",re=await cn(e,ne?tr:hi,ne?{action:te,id:t.id}:{
action:te,id:t.id,kind:u,review:b.review});N(!1),re.error?(B(re.error),A(!1),x(null)):c(re.job?.id||re.requestId)}s(le,"begin");async function J(){try{let te=await Ne(hi,{action:"cancel",id:t.id,requestId:l});
te?.ok||B(te?.error)}catch(te){B(Je(te,"cancel sharing"))}}s(J,"cancel");async function V(){let te=await e.os.pickOpenPath({directories:!0,title:"Export destination"});te&&W("destination",te)}s(V,"bro\
wse");function ae(te,ne,re,Re){let Ve=(y&&ne!=="bump"?re:h[ne])??re??"",je=ne==="changes"&&!y;return a(Ar,{name:je?te+" *":te,children:ne==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-sha\
re-path",children:[a("input",{"aria-label":te,value:Ve,onChange:Me=>W(ne,Me.target.value)}),f("button",{type:"button",onClick:()=>{V()},children:[a(L,{name:"folder",size:14}),"Browse"]})]}):y?a("stron\
g",{children:Ve}):Re?a("select",{"aria-label":te,value:Ve,onChange:Me=>W(ne,Me.target.value),children:Re.map(Me=>a("option",{value:Me,children:Me},Me))}):a("input",{"aria-label":te,value:Ve,required:je,
maxLength:ne==="changes"?300:void 0,onChange:Me=>W(ne,Me.target.value)})})}s(ae,"field");let oe=b?.manifest,Z=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],xe=b?.blocking||[],ce=m&&
w&&(!w.gh||!w.git||k),G=ce?xe.filter(te=>!xp(te)):xe,H=b?.warnings?.find(te=>te.code==="PUBLIC_HISTORY"),Q=(b?.warnings||[]).filter(te=>te.code!=="PUBLIC_HISTORY"),ye=b?.repo?.state==="missing"?"Creat\
e & publish":b?.published?"Publish update":"Publish",ge=h.format==="zip"?"Export ZIP":"Export folder",_e=b?.review&&(!m||y);function pe(te){r.current?.isConnected&&(te.preventDefault(),r.current.focus(
{preventScroll:!0}))}return s(pe,"restoreFocus"),f(mt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:pe,children:[f(dt,{children:[a(ut,{children:"\
Share game"}),!U&&!P?f(Xe,{children:[a(bp,{label:"Destination",value:u,change:Y,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your file\
s to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),U?a(KS,{ctx:e,result:U,close:n}):P?f("div",{className:"cs-share-result",role:"st\
atus",children:[NS[d?.step]||"Connecting…",d&&!D&&["starting","checking"].includes(d.step)?a(j,{variant:"outline",onClick:()=>{J()},children:"Cancel"}):null,S]}):f(Xe,{children:[f("div",{className:"\
cs-share-body",children:[a(ES,{game:t,report:b,github:m}),a(Ar,{name:"Contents",children:y?a("strong",{children:h.mode==="source"?"Source":"Game only"}):a(bp,{label:"Contents",value:h.mode,change:te=>W(
"mode",te),choices:[["source","Source"],["game","Game only"]]})}),oe?a(Ar,{name:"ROM",children:a("code",{children:b.rom||"Not included"})}):null,m?ce?f(Xe,{children:[w.git&&w.gh&&Z.length?a(Ar,{name:"\
Account",children:f("select",{"aria-label":"Account",value:"",onChange:te=>W("account",te.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),Z.map(te=>a("option",{value:te,
children:te},te))]})}):null,a(ca,{ctx:e,setup:w,install:le,refresh:$})]}):b?.github?.signedIn?f(Xe,{children:[Z.length>1&&!y?ae("Account","account",b.github.login,Z):f(Ar,{name:"Account",children:["@",
b.github.login]}),b.published||y?a(Ar,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.name),ae("License","license",b.licence,b.licenses),ae("Copyright","co\
pyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||h.changes),b.published?f("details",{children:[a("summary",{children:"\
Publish history"}),[b.published,...b.published.history||[]].map(te=>a(Ar,{name:"v"+te.version,children:f("code",{children:[te.commit.slice(0,8)," · ",te.source?"Source":"Game only"]})},te.commit))]}):
null]}):null:f(Xe,{children:[a(Ar,{name:"Format",children:a(bp,{label:"Format",value:h.format,change:te=>W("format",te),choices:[["folder","Folder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.
destination),ae("Name","name",b?.name)]}),S?a("div",{role:"alert",children:S}):null,G.map((te,ne)=>a("div",{role:"alert",children:te.message},ne)),H?a("div",{className:"cs-share-warn",children:H.message}):
null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.map(te=>a("div",{children:te},te))]}):null,oe||Q.length?a(
CS,{files:oe,changed:m&&b.changed,warnings:Q}):null]},u),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(!1):n,children:y?"Back":"Cancel"}),ce?a("button",{type:"\
button",disabled:E,onClick:_,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:E||m&&b?.github?.signedIn&&!h.changes?.trim()&&!S,onClick:()=>_e?void le("confirm"):
void T(!0),children:[a(L,{name:m?"cloud-upload":"desktop-download",size:15}),E?"Checking…":_e?m?ye:ge:m?"Review upload":"Review export"]})]})]})]})}s(BS,"SharePanel");var Bb=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${Ue};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${ee};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Ue};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${ee};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${ee};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ue};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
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
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${Ue};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Rb=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ue};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var Mb=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wr\
ap:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var ua=new Map,RS=un();function da(e){clearTimeout(ua.get(e)?.timer),ua.delete(e)}s(da,"forget");function Pb(e){let t=RS(e,()=>ua.forEach((r,o)=>da(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of ua)
Xt(o.owner,null,o.revision)?Ke().key===o.owner.key&&(da(r),Wn("cancel",{session:r},o)):da(r)},"resume");t.add(pn.listen(n)),t.add(nt.listen(n))}s(Pb,"watchDeviceCleanup");async function Wn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await Ne(ms,o,r);if(!Xt(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!He(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,ms,o,r);
if(e==="cancel"&&Ke().key!==n.owner.key){let{session:i}=t;return da(i),ua.set(i,{target:n,timer:setTimeout(()=>da(i),12e4)}),{ok:!1}}return await F.request(ms,o,r)}catch(o){return{ok:!1,error:Je(o,"in\
stall on your Chromatic")}}}s(Wn,"askDevice");var yp=me(0),wp=me(0),pa=new Map,MS=["scanning","dispatching","flashing"],PS={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},TS=s(
()=>yp.set(yp.get()+1),"followFlashes"),Tb=s(()=>wp.set(wp.get()+1),"forgetDeviceStatus");function _b(e){e?.requestId&&pa.set(e.requestId,Pn(e)?"following":"told"),TS()}s(_b,"followFlash");var Pn=s(e=>!!e&&
e.phase!=="settled","writing");function ac(e){return Pn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":PS[e?.outcome]??null}s(ac,"flashLabel");function Ib(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Ib,"tell");function _S(e){for(let t of e){let n=pa.get(t.requestId);Pn(t)?n!=="told"&&pa.set(t.requestId,"following"):n==="following"&&(pa.set(t.requestId,"told"),Ib(t))}}s(_S,
"observe");function vp(e){let t=Ge(),n=ie(yp),r=ie(wp),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ve({queryKey:[q,"deviceInstall",r],queryFn:s(()=>Wn("status"),"queryFn"),enabled:n>
0||o.some(Pn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Pn)||MS.includes(p?.session?.state)||o.some(Pn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{_S(l),l.some(u=>u.phase==="\
settled"&&pa.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Wn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Ib(p.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}s(vp,"useDeviceOps");function Db(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(Db,"Art");function Ob({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{nn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Ob,"GamesFolder");var Sr=me(null);function Gb(){let e=ie(Sr),t=ie(pn),n=ie(nt);return I(()=>{e&&e===Sr.get()&&!He(e.target)&&ma()},[e,t,n]),e&&He(e.target)?e:null}s(Gb,"useFlash");var IS={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function cc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?IS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(cc,"installBlocked");var lc=s(e=>Sr.get()===e&&He(e.target),"current");function zs(e,t){let n={...e,...t};return Sr.set(n),
n}s(zs,"show");async function fa(e,t,n){if(!He(n))return;let r=zs({surface:t,game:e,target:n},{step:"finding"}),o=await Wn("devices",{game:e.id},n,12e4);if(!lc(r)){o.session&&Wn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?zs(r,{step:"none",diagnostics:o.diagnostics??[]}):(Sr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=zs(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await kp(l,i[0].choice)}s(fa,"startFlash");
async function kp(e,t){if(!lc(e))return;let n=zs(e,{step:"reading"}),r=await Wn("confirm",{session:e.session,choice:t},e.target);if(lc(n)){if(r.ok!==!0){ma(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}zs(n,{step:"confirm",facts:r})}}s(kp,"chooseDevice");async function Lb(e){if(!lc(e))return;let t=zs(e,{step:"sending"}),n=await Wn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Sr.get()===t&&Sr.set(null),He(e.target)&&(_b(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(Lb,"confirmFlash");function ma(){let e=Sr.get();
!e||e.step==="sending"||(Sr.set(null),e.session&&Wn("cancel",{session:e.session},e.target))}s(ma,"closeFlash");var DS=36e5;function Fb(e){let t=Ge();ve({queryKey:[q,"gameUpdates",e],queryFn:s(async()=>{let n=await Ne(Em,{});return n&&t.invalidateQueries({queryKey:[q,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:DS,refetchOnWindowFocus:!1,retry:!1})}s(Fb,"useUpdateCheck");function zb(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}s(zb,"updateLabel");var jb="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Ub={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function OS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Dt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>en(e,t,ru(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:s(()=>en(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:s(()=>en(e,t,vs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ae} shows it beside \
the chat when it is built.`,run:s(()=>en(e,t,vs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(OS,"primaryAction");function GS(e,t,n,r){
let o=t.install,i=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!o&&t.source&&i)return[r("tools","Build ROM",()=>n.build(t))];if(!o||!n)return[];let l=o.previous,c=l?.mode&&l.mode!==
o.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),u=o.origin?.startsWith("https://github.com/")?o.origin.replace(/\.git$/,""):
null;return[o.mode==="game+source"&&i?r("tools","Build ROM",()=>n.build(t)):null,o.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,u||o.local?r("cloud-download",o.local?"Impor\
t another version":o.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(u&&o.mode==="game"))):null,u?r("github","View on GitHub",()=>e.os.openExternal(u)):null,u?r("history","Version\
 history",()=>e.os.openExternal(u+"/commits/"+encodeURIComponent(o.branch||"HEAD"))):null,o.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",d?`Go back to ${d}`:"Go ba\
ck",()=>n.goBack(t)):null,o.repair?r("refresh","Reinstall",()=>u||o.local?n.preview(t):n.reinstall(t)):null]}s(GS,"changeRows");function LS({ctx:e,game:t,image:n,busy:r,changes:o,deviceOp:i,hardwareOn:l,
onInstall:c,onCheck:d,onDelete:u,onPlay:p,onMakeCover:m}){let[h,g]=K(!1),[b,x]=K(!1),y=O(null),A=t.displayTitle||t.title,w=OS(e,t,p),C=!["failed","unbuilt","romChanged"].includes(t.state),k=t.card??null,
v=n?.cover??t.cover,S=k?.complete&&(t.imageVersion?v:!0),B=!Dt(t),E=cc(t,{busy:r});I(()=>{if(!h)return;let M=s(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),_=s(
D=>{y.current&&!y.current.contains(D.target)&&g(!1)},"onDown"),P=s(D=>{if(D.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(D.key==="ArrowDown"||D.key==="ArrowUp"){
let U=M(),T=U.indexOf(document.activeElement);D.preventDefault(),U[(T+(D.key==="ArrowDown"?1:U.length-1))%U.length]?.focus?.()}},"onKey");return M()[0]?.focus?.(),window.addEventListener("mousedown",_),
window.addEventListener("keydown",P),()=>{window.removeEventListener("mousedown",_),window.removeEventListener("keydown",P)}},[h]);let N=s(async M=>{g(!1),x(!0);try{await M()}finally{x(!1)}},"run"),R=s(
(M,_,P,{disabled:D=!1,why:U}={})=>f("button",{disabled:D,onClick:s(()=>{N(P)},"onClick"),role:"menuitem",title:U,type:"button",children:[a(L,{name:M,size:13}),a("span",{children:_}),U&&D?a("em",{children:U}):
null]},_),"item"),z=[...GS(e,t,o,R),t.state==="changed"&&t.webExport?R("play","Play last build",()=>p(t.id)):null,C?R("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!E,why:E??void 0}):null,
i?.outcome==="unknown"&&d?R("question","Check",()=>d(t)):null,B?R("comment-discussion","Open its chat",()=>en(e,t)):null,B&&!S&&m?R("sparkle",v?"Finish card":"Make cover art",()=>m(t)):null,t.projectRoot?
R("folder-opened","Show in folder",()=>nn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,u?R("trash","Delete",()=>u(t),{disabled:r,why:r?"Busy":void 0}):
null,a(Hr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:R}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,children:[a(Mt,{label:w.title,children:f("button",{className:`\
main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:s(()=>{N(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expanded":h,"aria-haspopup":"\
menu","aria-label":`More for ${A}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:s(()=>g(!h),"onClick"),type:"button",children:a(L,{name:"chevron-down",size:12})}),h&&!r?a("div",{"aria-label":`${A}\
 actions`,className:"cs-gmenu",role:"menu",children:z}):null]})}s(LS,"GameActions");function FS({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.
problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(FS,"LayoutTag");function zS({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(zS,"DuplicateTag");var US={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function jS({game:e,job:t,deviceOp:n}){if(ot(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),so(t)]});let r=ac(n),o=s((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return Pn(n)?o("warn",r):n?.outcome==="unknown"?o("bad",
r):e.install?.update?.available?o("good",zb(e.install.update)):r?o(US[n.outcome]??"bad",r):null}s(jS,"ChangeTag");function qb({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let[m,h,g]=dr(t),b=t.displayTitle||t.title,x=t.card??null,y=ot(n)||Pn(o),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!y,[C,k]=Ub[t.state]??
(t.state==="unchecked"?[]:Ub.unbuilt),v=k?nu(t,{kind:!1}):[],S=v[v.length-1];return f("article",{className:"cs-gcard",children:[a($t,{disabled:!w,image:h,imageRef:m,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:v.join(" · "),children:[k?f("span",{className:`cs-gst ${C}`,children:[a("i",
{}),k]}):null,a("span",{children:S}),a(jS,{deviceOp:o,game:t,job:n}),a(FS,{layout:t.layout}),a(zS,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(LS,{ctx:e,game:t,image:h,
busy:y,changes:r,deviceOp:o,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u}),a(ic,{ctx:e,game:t,busy:y})]})]})}s(qb,"GameCard");var ao=me(null),qS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function $b(e){let t={
game:e,plan:null};ao.set(t);let n;try{n=await Ne(fi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(ao.get()===t){if(n?.ok!==!0){ao.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}ao.set({game:e,plan:n})}}s($b,"askDelete");var Wb=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function WS(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:qS[e.code]??"Not now"}s(WS,"why");function Hb({ctx:e}){let t=ie(ao),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{ao.
set(null);let c=await cn(e,fi,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=WS(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Wb(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Wb(l.part,
n.choices.length===1)},l.part)}):[];return a(ft,{open:!!t,onOpenChange:s(l=>{l||ao.set(null)},"onOpenChange"),children:t?f(mt,{className:"cs-delete",children:[a(dt,{children:a(ut,{children:`Delete ${r}\
?`})}),n?null:a(rt,{quiet:!0,children:"Reading the game…"}),a(Rt,{children:[...i,a(j,{onClick:s(()=>ao.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Hb,
"DeleteDialog");var Yb=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function $S(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s($S,"lastFlashedLine");function dc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(dc,"Fact");function uc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(uc,"Notes");function HS(e){if(e.step==="finding")return a(rt,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(uc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{kp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Yb(t)},t.choice))}),a(uc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(dc,{label:"Version",value:t.version??"—"}),a(dc,{label:"Device",value:Yb(t.device)}),
a(dc,{label:"ROM size",value:vt(t.sizeBytes,{unit:"KB"})}),a(dc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:$S(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(uc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(rt,{children:"Re\
ading the game…"}),a(uc,{diagnostics:e.diagnostics})]})}s(HS,"body");function YS(e){let t=a(j,{disabled:e.step==="sending",onClick:ma,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{fa(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{Lb(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(YS,"actions");function Ap({surface:e}){let t=Gb(),n=!!(t&&t.surface===e);return a(ft,{open:n,
onOpenChange:s(r=>{r||ma()},"onOpenChange"),children:n?f(mt,{className:"cs-flash",children:[a(dt,{children:a(ut,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),HS(t),a(Rt,{children:YS(
t)})]}):null})}s(Ap,"FlashDialog");function VS(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(VS,"blocker");var QS=60,Vb=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function JS(e,t){return[...e].length>QS?"Too long":t.some(n=>Vb(n)===Vb(e))?"Taken":null}s(JS,"titleBlocker");var XS=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Sp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Sp,"List");function ZS({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Sp,{items:[...e.deleted,...n?[XS(n,"chat")]:[]],title:"Deleted"}),a(Sp,{items:e.replaced,title:"Replaced"}),a(Sp,{items:e.added,title:"Added"})]})}
s(ZS,"Changes");function Qb({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=K(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=K(()=>new Set);I(()=>m(new Set),[e]),I(()=>fs("game\
s.removed",C=>{C?.left&&m(k=>new Set(k).add(C.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(C=>{i(null),n(C)},"choose"),b=s(async()=>{let C={plan:null};i(C);let k;try{k=await Ne(fi,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:Je(v,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===C?{plan:k}:v)},"overwrite"),x=s(()=>[
a(dt,{children:a(ut,{children:`You already have ${l.title}`})},"head"),a(Rt,{children:[a(j,{onClick:s(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=s(()=>{let C=u?VS(
u):null;return[a(dt,{children:a(ut,{children:`Overwrite ${l.title}?`})},"head"),u?a(ZS,{changes:d,plan:u},"changes"):a(rt,{quiet:!0,children:"Reading the game…"},"reading"),a(Rt,{children:[a(j,{disabled:!u||
!!C,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:C??void 0,variant:"destructive",children:C?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:C})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=s(()=>{let C=o.title.trim(),k=JS(C,c.taken.filter(B=>!p.
has(B.id)).map(B=>B.title)),v=!!C&&!k,S=s(()=>{v&&g({choice:"rename",holder:l.id,title:C})},"submit");return[a(dt,{children:a(ut,{children:"Rename"})},"head"),a(Ua,{"aria-label":"Title",autoFocus:!0,onChange:s(
B=>i({title:B.target.value}),"onChange"),onFocus:s(B=>B.target.select(),"onFocus"),onKeyDown:s(B=>{B.key==="Enter"&&!B.nativeEvent?.isComposing&&(B.preventDefault(),S())},"onKeyDown"),value:o.title},"\
title"),a(Rt,{children:[a(j,{disabled:!v,onClick:S,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ft,{open:!!(t&&d),onOpenChange:s(C=>{C||h()},"onOpenChange"),children:t&&d?a(mt,{className:"cs-dl\
-conflict",children:s(()=>o===null?x():"title"in o?A():y(),"shown")()}):null})}s(Qb,"ConflictDialog");var Er="game+source",Jb=s(e=>e.version&&"v"+e.version,"version"),Cp=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Xb=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Ep=s(e=>e.filter(Boolean).join(" · "),"join"),pc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Zb({game:e,library:t}){let n=No(),
r=kn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a($t,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Zb,"Cart");function Vo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Vo,"Row");function ex({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Zb,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Ep([e.author,Jb(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Ep([Xb(e),Cp(e),e.licence])})]})]})}s(ex,"Hero");function eE({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(Xe,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(L,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:pc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(L,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:pc(o.size)})]},o.path))}):
null]})}s(eE,"Files");function tx({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=["game",Er].filter(x=>c[x]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[Er]?.ok&&!d))],g=[...new Set(h.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return f(Xe,{children:[f("div",{className:"\
dl-origin",children:[a(L,{name:u?"file-zip":b?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(ex,{game:e}),m.length?a(Vo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Vo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(L,{name:"check",size:15}),d.path," · ",pc(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===Er&&e.project?a(Vo,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(Vo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"dl-yes",children:[a(L,{name:"\
shield",size:15}),b?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Er?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(eE,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}s(tx,"PackageDetails");function nx({answer:e,mode:t,
result:n}){let r=t===Er;return f("div",{className:"dl-hero",children:[a(Zb,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Ep([Jb(e),r?Cp(e):Xb(e),pc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(L,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(nx,"Ready");function rx({game:e,approval:t}){return f(Xe,
{children:[a(ex,{game:{...e,...t},library:e}),a(Vo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Vo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Vo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Cp(t)})}),f("div",{className:"dl-warn",children:[a(L,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(rx,"BuildDetails");var tE=64*1024*1024,Kp=192*1024;function ox(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(ox,"selected");async function nE(e){let t=[...e.items??[]].map(o=>o.webkitGetAsEntry?.());
if(!t.some(o=>o?.isDirectory))return ox(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(o,i){let l=i+o.name;if(o.isFile){let d=await new Promise((u,p)=>o.
file(u,p));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=o.createReader();for(;;){let d=await new Promise((u,p)=>c.readEntries(u,p));if(!d.length)return;
for(let u of d)await r(u,l+"/")}}return s(r,"visit"),await r(t[0],""),n}s(nE,"dropped");async function rE(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}s(rE,"encode");async function sx(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is empty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error(
"Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>tE||o.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("\
Cancelled");let h=await Ne(er,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flus\
h");try{for(let{file:h,path:g}of o)for(let b=0;b<h.size||b===0;b+=Kp){if(!n())return null;let x=h.slice(b,b+Kp);(u+x.size>Kp||d.length>=64)&&await m(),d.push({path:g,offset:b,data:await rE(x)}),u+=x.size}
return d.length&&await m(),n()?await Ne(er,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Ne(er,{action:"discard",requestId:t}).catch(()=>{})}}s(sx,"transferF\
iles");function ix({select:e}){let t=O(null),n=O(null),r=s(o=>{o.target.files.length&&e(ox(o.target.files)),o.target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:o=>o.preventDefault(),
onDrop:o=>{o.preventDefault(),e(nE(o.dataTransfer))},children:[a(L,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),f("div",{className:"dl-buttons",children:[f(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(L,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(L,{name:"\
folder",size:15}),"Choose folder"]})]})]})}s(ix,"Import");function oE(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(oE,"origin");var ax=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),lx=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function ha({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(L,{name:e,size:16}),t]})}s(ha,"Primary");function cx({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=K(!!(t.game?.install?.local&&!t.build)),[u,p]=K(()=>oE(t.game)),[m,h]=K(null),[g,b]=K(null),[x,y]=K(null),[A,w]=K("game"),[C,k]=K(!1),[v,S]=K(null),[B,E]=K(
null),[N,R]=K(!1),[z,M]=K(!1),[_,P]=K(null),[D,U]=K(t.build?t.game:null),[T,W]=K(null),$=O(0),Y=qn(e),le=r[_],J=le?.state==="succeeded"&&le.result?.id?le.result:null,V=ax(x),ae=o.find(de=>de.id===(V?.
id??x?.conflict?.holder.id)),oe=Object.values(r).find(de=>de.kind==="install"&&de.game===x?.id&&ot(de)),Z=z||ot(le)||!!(_&&!le&&Y[_]),xe=Z||!!oe||ae&&ot(io(r,ae)),ce=["SOURCE_MOVED","PREVIEW_EXPIRED"].
includes(le?.error?.code),G=V&&V.commit===x.commit&&(x.local||V.ref===x.source.ref)&&V.mode===A,H=G&&(V.repair??ae?.install?.repair),Q=G&&!H,ye=c?"Import":"Download",ge=H?"Restore ROM":Q?"Installed":V?.
mode===A?"Update":ye+(A===Er?" source":" game"),_e=J&&!D,pe=J?.playable===!0,te=D?"Allow build?":_e?(pe?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function ne(){$.current++,k(!1),S(
null),y(null),h(null),b(null),E(null),P(null),l(null)}s(ne,"reset");async function re({selection:de,access:Ie=null,build:qe,chooseAccount:at=!1}={}){ne();let Pe=$.current,_t=s(()=>Pe===$.current,"acti\
ve");k(!0),h(Ie);try{if(at){let bt=await Ne(er,{action:"accounts"});if(!_t())return;bt?.accounts?.length?b(bt.accounts):E({message:bt?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});
return}let At=qe?{action:"buildPreview",id:qe.id}:{previewLink:u.trim(),...Ie?{account:Ie}:{}},gt=de?await sx(de,Xn(),_t,S):await Ne(er,At,66e4);if(!_t())return;if(gt?.ok)if(qe)W(gt.approval);else{let bt=ax(
gt),jt=t.source&&bt&&bt.id===t.game.id&&!gt.local?Er:bt?.mode??"game";w(gt.modes[jt]?.ok?jt:gt.modes.game?.ok?"game":Er),y(gt),l(gt.id)}else{let bt=At.previewLink&&At.previewLink.length<=2048&&gt?.code===
"BAD_PARAMS";E({message:bt?"Reload HermRetro to preview this game.":lx(gt),code:gt?.code})}}catch(At){_t()&&E({message:de?At.message:Je(At,"read game links")})}finally{_t()&&k(!1)}}s(re,"preview"),I(()=>(t.
build?re({build:t.game}):u&&re(),()=>{$.current++}),[]),I(()=>{(le?.state==="needsChoice"||le?.state==="succeeded"&&(!J||D))&&n()},[le?.state]);async function Re(de){if(Z)return;if(!D&&x.conflict&&!de){
R(!0);return}R(!1),M(!0),E(null);let Ie=D?{action:"build",id:D.id,approval:T}:{reviewedSource:x.source,commit:x.commit,mode:A,title:x.title,identity:x.id,...V?{holder:V.id,reviewedMode:!0}:{},...de?{conflict:de}:
{}},qe=await cn(e,mi,Ie);M(!1),qe.error?E({message:qe.error}):P(qe.job?.id??qe.requestId)}s(Re,"start");async function Ve(){if(!Z||D)return n();if(ot(le))try{let de=await Ne(mi,{action:"cancel",requestId:le.
id,game:le.game});de?.ok?n():E({message:lx(de)})}catch(de){E({message:Je(de,"cancel download")})}}s(Ve,"cancel");function je(de){ne(),d(de)}s(je,"tab");function Me(de){ne(),p(de)}s(Me,"change");function st(){
n(),pe?i(J.id):en(e,{id:J.id,source:!0})}s(st,"finish");function se(){let de=o.find(Ie=>Ie.id===J.id)??{...x,id:J.id};U(de),re({build:de})}s(se,"build");let we=B?.message||le?.error?.error,Oe=/^(ssh:\/\/|[^/]+@)/.
test(u.trim()),ke=C&&v!==null&&v<100?"Importing "+v+"%":"Reading…";return a(ft,{open:!0,onOpenChange:de=>{de||n()},children:f(mt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:de=>{de.preventDefault(),t.opener?.focus?.()},children:[f(dt,{children:[a(ut,{children:te}),!_e&&!D?f("div",{className:"cs-share-options",children:[f("button",{disabled:Z,
"aria-pressed":!c,onClick:()=>je(!1),children:[a(L,{name:"github",size:16}),"GitHub"]}),f("button",{disabled:Z,"aria-pressed":c,onClick:()=>je(!0),children:[a(L,{name:"folder-opened",size:16}),"Import"]})]}):
null]}),f("div",{className:"cs-share-body",children:[D?T?a(rx,{game:D,approval:T}):null:_e?a(nx,{answer:x,mode:A,result:J}):x?a(tx,{answer:x,mode:A,setMode:w,edit:ne,account:m,busy:Z}):c?C?null:a(ix,{
select:de=>re({selection:de})}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(L,{name:"link",size:15}),a("input",{"aria-label":"\
Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:u,onChange:de=>Me(de.target.value),onKeyDown:de=>{de.key==="Enter"&&u.trim()&&!C&&re()}}),u?a("button",{"aria-label":"Clear l\
ink",onClick:()=>Me(""),children:a(L,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(L,{name:"shield",size:15}),Oe?"SSH":m?"@"+m:"No GitHub account access"]}),g?f("\
div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(de=>f("button",{className:"dl-browse",onClick:()=>re({access:de}),children:[
"@",de]},de))})]}):null]}),C&&(c||D)?a("p",{role:"status",children:ke}):null,oe&&!Z?a("p",{role:"status",children:so(oe)}):null,we?a("p",{role:"alert",children:we}):null]}),f("div",{className:"cs-shar\
e-actions",children:[a("button",{disabled:Z&&!ot(le),onClick:Ve,children:_e?"Done":D?Z?"Close":"Not now":"Cancel"}),Z&&!D?a("button",{onClick:n,children:"Hide"}):null,D?a(ha,{icon:"tools",disabled:!T||
Z,onClick:()=>Re(),children:Z?"Building…":"Allow build"}):_e?f("div",{className:"dl-buttons",children:[pe?null:f("button",{onClick:se,children:[a(L,{name:"tools",size:15}),"Build ROM"]}),a(ha,{icon:pe?
"play":"folder-opened",onClick:st,children:pe?"Play":"Open project"})]}):ce?a(ha,{icon:"refresh",onClick:()=>c?ne():re(),children:c?"Choose again":"Preview again"}):x?a(ha,{icon:"cloud-download",disabled:xe||
Q||!x.modes[A]?.ok,onClick:()=>Re(),children:Z?so(le):ge}):c?null:f("div",{className:"dl-buttons",children:[B?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>re({chooseAccount:!0}),children:"Use GitHu\
b account"}):null,a(ha,{icon:"arrow-right",disabled:C||!u.trim(),onClick:()=>re(),children:C?ke:"Preview"})]})]}),x?.conflict?a(Qb,{conflict:x.conflict,mode:N?A:null,onChoose:Re,onClose:()=>R(!1)}):null]})})}
s(cx,"DownloadDialog");var sE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function iE(e,t,n){let r=t.expect?.baseline??{},o=e?io(n,e):null;return!e||ot(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(iE,"changedSince");function aE(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}s(aE,"choiceTitle");function dx({ctx:e,jobs:t,games:n}){let r=qn(e),o=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=o?
n.find(d=>d.id===o.game)??null:null,l=o?iE(i,o,t):!1;I(()=>{o&&l&&oo(e,o.id)},[o?.id,l]);let c=s(async d=>{let u=r[o.id];if(oo(e,o.id),d==="keep_mine"||!u)return;let p=await cn(e,u.method,{...u.params,
choice:d,expect:o.expect});p.error&&F.notify({kind:"error",message:p.error})},"choose");return a(ft,{open:!!(o&&!l),onOpenChange:s(d=>{!d&&o&&oo(e,o.id)},"onOpenChange"),children:f(mt,{className:"cs-d\
l-choice",children:[a(dt,{children:a(ut,{children:aE(o?.expect)})}),a(Rt,{children:sE.map(([d,u])=>a(j,{onClick:s(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:u},
d))})]})})}s(dx,"ChoiceDialog");async function fc(e,t,n){let r=await cn(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(fc,"changeGame");var ux=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>fc(e,mi,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>fc(e,Sd,{updateId:n.id}),"update"),goBack:s(n=>fc(e,Cm,{id:n.id}),"goBack"),reinstall:s(
n=>fc(e,Sd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function lE({job:e}){return f("article",{className:"cs-gcard",children:[a(_o,{disabled:!0,game:null,label:e.title,title:e.title}),f(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),so(e)]})})]})]})}s(lE,"Installin\
g");function cE({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>io(e,o)),...Object.values(e).filter(o=>o.kind==="install")].filter(ot).map(o=>`${n[o.
game]??o.title}: ${so(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(cE,"Announcer");function px({ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.
values(r).filter(l=>l.kind==="install"&&ot(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(lE,{job:l},l.id))]}):null,a(dx,{ctx:e,games:n,jobs:r}),a(cE,{games:n,jobs:r})]})}s(px,"Downloaded");function dE({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(dE,"DeviceStrip");function fx({ctx:e,game:t,label:n="Install"}){let r=Jr(e),{ops:o}=vp([t]),i=cc(t,{busy:ot(t.job)||Pn(o[t.id]??t.deviceOp)});return[a(Cs,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>fa(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Ap,{surface:"bar"},"dialog"),r.dialog]}s(fx,"InstallButton");function uE({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(uE,"DeviceChip");function pE({games:e,ops:t}){let n=e.map(r=>[r,ac(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(pE,"FlashAnnouncer");function fE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(fE,"NewGameCard");function mE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=Jr(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(Ob,{ctx:e,path:t.data?.gamesDir},"folder"),[g,b]=K(null),[x,y]=K(null),A=ux(e,b),w=f(j,{onClick:s(E=>b({opener:E.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(L,{name:"cloud-download",size:14}),"Download"]},"download"),C=f(j,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),k=[g?a(cx,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:y,close:s(()=>{b(null),y(null)},"close")},"download"):null,a(Ap,{surface:"shelf"},"flash"),u.dialog,a(Hb,{ctx:e},"delete"),a(pE,{games:m??[],ops:r.ops},"\
announce")],v=s(E=>a(qb,{ctx:e,game:E,job:io(n,E),changes:A,deviceOp:r.ops[E.id]??E.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:$b,onInstall:s(N=>u.start(N,R=>fa(N,"shelf",R)),"onInstall"),onMakeCover:d,
onPlay:l},E.id),"card"),S=a(px,{ctx:e,reviewing:x,cards:(m??[]).filter(E=>E.section==="downloaded").map(v),games:m??[],jobs:n},"downloaded"),B=o?a(Sn,{children:o}):null;return o&&!m?.length?[a(yl,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:B}),a("div",{children:C})]},"err")]:m?m.length?[a(yl,{title:"Your games",children:[
a(uE,{hardwareOn:i,onSetUpDevice:p},"hw"),w,a("span",{style:{display:"contents"},children:C},"new")]},"head"),B?a("div",{role:"alert",children:B},"err"):null,f("section",{"aria-label":"My games",className:"\
cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(E=>E.section!=="downloaded").map(v),a(fE,{onNewGame:c},"new")]})]},"mine"),
S,h,...k]:[a(dE,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(Sn,
{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[w,a(j,{onClick:c,size:"sm",variant:"default",children:"\
Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Db,{})]},"empty"),S,...k]:[a(yl,{title:"\
Your games"},"head"),a(rt,{quiet:!0,children:"Reading your games…"},"wait")]}s(mE,"GamesPage");function mx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could n\
ot be read.":null,r=Yo(e.ctx,e.viaProfile,e.games.data?.games),o=vp(e.games.data?.games);return Fb(e.viaProfile),a(mE,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.
hardwareOn,onMakeCover:s(i=>{Zn("games.coverRequested",{game:i,prompt:jb}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(mx,"Games");var hx=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-s\
econdary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${ee};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${ee};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${ee};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width\
:0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${ee}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgro\
und:none;
border:0;padding:0;font:600 12px/1 ${ee}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-r\
eview
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${ee};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${ee};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom\
:16px}
.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;pad\
ding:36px
16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${ee};padding:10px 16px;color:var(\
--ui-text-primary);
background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${ee};color:var(--ui\
-green)}
.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color\
:var(--ui-accent);
padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-s\
econdary)}
.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .dl-label{font:12px/1.5 ${ee}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:1\
24px}
.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-downlo\
ad
.dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-ori\
gin>
button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-download .dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)\
}
.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-wrap:anywhere}.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media\
(max-width:530px),(max-height:600px){
.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-game{gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var gx={id:"games",label:"Games",Page:mx,css:[Rb,hx,Mb,Bb],register(e){Kb(e),Pb(e)},listens:{"games.removed":Tb},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a C\
odicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[ic],"emulator.barActions":[fx]}};var hE=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),xx=s(e=>new Date(e).toLocaleString(),"date"),Np=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),gE={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function yx({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?Np(t,"commit")+" · ":"",Np(e.length,"file"),e.some(r=>r.added||r.removed)?f(Xe,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(yx,"Files");function bE({ctx:e,game:t,pull:n}){let r=kn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(L,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ht,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:xx(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(yx,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(Xe,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(bE,"PullCard");function xE({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(Xe,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(yx,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",Np(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:gE[r.kind]})]})]})}s(xE,"Review");function yE({ctx:e,act:t}){let n=ve(
{queryKey:[q,"contributionSetup"],queryFn:s(()=>Ne(tr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(ca,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(yE,"Connect");function wE({game:e,local:t}){let[n,r]=K([]),[o,i]=K(null),[l,c]=K(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await Ne(wo,{id:e.id,local:!0,account:m}));else{let h=await Ne(er,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:Je(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(Xe,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(wE,"Comparison");function bx({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Yo(e,"contributions",[t]),u=qn(e),[p,m]=K(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[wo,tr].includes(u[E].method))),[h,g]=K(""),
[b,x]=K(!1),y=d[p],A=b||!!(p&&(!y||ot(y)));I(()=>{!p||ot(y)||!y&&u?.[p]||(y||g("Connection interrupted. Check the latest status."),y?.state==="failed"&&g(y.error?.error||"Try again."),m(null),r())},[p,
y,u]);async function w(E){x(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let N=E==="installCli",R=await cn(e,N?tr:wo,N?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
R.error?g(R.error):m(R.job?.id||R.requestId)}else{let N=await Ne(wo,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});N?.ok||g(N?.error||"Try again."),r()}}catch(N){g(Je(N,"update cont\
ributions"))}finally{x(!1)}}s(w,"act");let C=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,N)=>String(N.mergedAt).localeCompare(String(E.mergedAt))),v=n.pulls.filter(
E=>E.state==="closed"),S=s(E=>a(bE,{ctx:e,game:t,pull:E},E.number),"card"),B=f(Xe,{children:[A?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let E=o.filter(_=>C.some(P=>P.number===_.number)&&(_.kind!=="offline"||n.error)),N=E.filter(_=>["opened","updated"].includes(_.kind)).at(-1),R=E.filter(_=>!["opened","updated","retired",
"adopted"].includes(_.kind)),z=o.filter(_=>["synced","patch","build","retired","adopted"].includes(_.kind)),M=N&&C.find(_=>_.number===N.number);return!A&&!h&&!n.draft&&!n.setup&&!n.pending&&!M&&!R.length&&
!z.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[B,M?S(M):null,R.slice(-4).map(_=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",_.number]})," ",_.text]},
_.id)),z.map(_=>_.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{nn(e,_.text,"Patch path copied.")},children:"Show patch in folder"},_.id):a("span",{children:_.text},_.id)),o.length&&(E.length||
z.length)?a(j,{size:"inline",variant:"link",disabled:A,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!A&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!A?a(yE,{ctx:e,act:w}):null,n.draft?a(xE,{draft:n.draft,act:w,waiting:A||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,B,!C.length&&v.length?a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,C.length?f(Xe,{children:[f("div",{className:"cs-pr-line",children:[a(L,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+xx(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:A,onClick:()=>{w("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",C.length,")"]}),C.map(S)]}):null,a(wE,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
nn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(S)]},"merged"):null,v.length?f(
"details",{children:[f("summary",{children:["Closed (",v.length,")"]}),v.map(S)]},"closed"):null]})}s(bx,"Contributions");function wx(e,t,n,r){let o=Ge(),i=s(()=>{o.invalidateQueries({queryKey:[q,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[q,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[q,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=K(null),u=l&&c===t.id,p=ve({queryKey:[q,"contributions",t?.id,n],queryFn:s(()=>Ne(wo,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=ve({queryKey:[
q,"contributionFiles",t?.id,n],queryFn:s(()=>Ne(wo,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});I(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(w=>w.state==="open"),b=h.events.slice(h.events.findIndex(w=>w.id===h.ack)+1),x=b.some(w=>w.kind==="comment"&&g.some(C=>C.number===w.number)),y={game:t,ctx:e,data:h,unread:b,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},A=t.id+":"+n;return{header:t.install?f(Xe,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(L,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(w=>w.state==="merged")?"History":"Contributions",x||g.some(hE)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(ft,{open:u,
onOpenChange:w=>d(w?t.id:null),children:u?f(mt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(dt,{children:a(ut,{children:"Contributions"})}),a(bx,
{...y,modal:!0,local:m},A)]}):null})]}):null,inline:a(bx,{...y},A)}}s(wx,"useContributions");var vx="buildDrafts",Us=new Map;function Bp(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Bp,"key");function kx(e){let t=$e(e,vx);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(kx,"history");function Ax(e,t,n){if(!e.workspace||!t.persistent)return;let r=kx(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Be(e,vx,r.slice(0,20))}s(Ax,"save");function Sx(e,t,n,r){let o=Bp(e,t,n),i=Us.get(o);i&&(Us.delete(o),i.key=Bp(e,r),i.persistent=!0,Us.set(
i.key,i),Ax(e,i,o))}s(Sx,"bindDraft");function vE(e,t,n){let r=Bp(e,t,n);if(!Us.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&kx(e).find(l=>l.key===r);Us.set(r,{key:r,persistent:o,value:me({text:i?.
text??"",attachments:[]})})}return Us.get(r)}s(vE,"messageDraft");function kE(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Ax(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(kE,"editMessage");
function Ex(e,t,n){let r=vE(e,t,n);return kE(e,r,ie(r.value))}s(Ex,"useMessageDraft");var Et=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),js=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),qs=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function mc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Et(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}s(mc,"AttachmentCh\
ip");var Ws=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Cx=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Kx=new WeakMap;function lo(e,t){let n=t?t.join(","):"plain",r=Kx.get(e);if(r||(r=new Map,Kx.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Cx.has(p)){let m=d[Cx.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(lo,"paintSheet");function Rp(e){return e<16?0:e/2-8}s(Rp,"spriteOriginX");function Cr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=Rp(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,x=o-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Cr,"drawSpriteFrame");function hc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(hc,"spriteAnimations");function $s(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s($s,"spriteFrameMs");function ga({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Vr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(co,{animate:n==="lg",loaded:i})})}s(ga,"AssetThumb");function Pp(e,t){let[n,r]=K(0);return tu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Pp,"useSpriteTick");function AE({loaded:e,
animate:t=!1}){let n=O(null),r=Qo(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Pp(!!l,$s(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return fe(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let b=4,x=p*b,y=m*b;h.width!==x&&(h.width=x),
h.height!==y&&(h.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let A=lo(r,o.palette??null);d?.length?Cr(g,A,d,{flip:u,height:m,left:0,scale:b,top:0,width:p}):g.drawImage(A,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*b,m*b)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(AE,"SpriteImage");function co({
loaded:e,animate:t=!1}){return e.sprite?a(AE,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(co,"SheetFrame");function Hs({asset:e}){let{state:t,asset:n}=Lt(e.path,e.version);return t===
"ok"?a(co,{loaded:n}):null}s(Hs,"AssetImage");function Nx({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(ga,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Nx,"AssetStrip");var Mp=new WeakMap;function Qo(e,t=null){let[n,r]=K(()=>(t&&Mp.get(t))??null);return I(()=>{let o=(t&&Mp.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&Mp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(Qo,"useImage");function Bx({image:e,frame:t,scale:n}){let r=O(null);return fe(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(Bx,"FrameCanvas");var gc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Rx=/(^|\s)@([^\s@]{0,40})$/;function Mx({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(SE,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:gc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ae} draws them.`}):null]})}s(Mx,"MentionPicker");function Ys(e,t){let[n,r]=K(null);return I(()=>{if(!e){r(!1);
return}let o=!0;return Ne(nm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(Ys,"useProjectAssets");function SE({asset:e}){let{state:t,
asset:n}=Lt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(co,{loaded:n}):null})}s(SE,"AssetTile");function bc(e,t,n=""){let r=to.get(),o=r[e];to.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(bc,"attachToBuild");function Px({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:b}){let{text:x,setText:y,attachments:A,setAttachments:w,submit:C}=Ex(g,b,p),[k,v]=K(
null),[S,B]=K(0),E=ie(to)[c??""]??null,N=O(null),R=Ys(k&&p?p.id:null,k?"open":"closed"),z=(k?.query??"").toLowerCase(),M=Array.isArray(R)?R.filter(T=>!z||String(T.name).toLowerCase().includes(z)||String(
T.file??"").toLowerCase().includes(z)).slice(0,8):R===!1?[]:null;I(()=>{E&&!E.used&&(to.set({...to.get(),[c??""]:{...E,used:!0}}),E.attach?.length&&w(T=>Vu(T,E.attach)),E.text&&y(T=>T.trim()?`${T.trimEnd()}\

${E.text}`:E.text),Ws(()=>N.current?.focus?.()))},[E?.seq,c]),fe(()=>{let T=N.current;T&&(T.style.height="auto",T.style.height=`${Math.min(T.scrollHeight,200)}px`)},[x]),fe(()=>{n&&v(null)},[n]);let _=s(
(T,W)=>{let $=p?Rx.exec(T.slice(0,W??T.length)):null;$?(v({start:(W??T.length)-$[2].length-1,query:$[2]}),B(0)):v(null)},"track"),P=s(T=>{if(!T||!k||t)return;let W=N.current,$=W?.selectionStart??x.length,
Y=`${x.slice(0,k.start)}${x.slice($)}`.replace(/^\s+$/,"");y(Y),w(le=>Vu(le,[{path:T.path,name:T.name}])),v(null),Ws(()=>{W?.focus?.(),W?.setSelectionRange?.(k.start,k.start)})},"choose"),D=s(()=>{let T=N.
current,W=T?.selectionStart??x.length,$=x.slice(0,W),Y=$&&!/\s$/.test($)?" @":"@",le=`${$}${Y}${x.slice(W)}`;y(le),v({start:W+Y.length-1,query:""}),B(0),Ws(()=>{T?.focus?.(),T?.setSelectionRange?.(W+Y.
length,W+Y.length)})},"openPicker"),U=s(async()=>{!x.trim()&&!A.length||t||r||(v(null),await C(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Mt,{label:`Stop ${Ae}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(Mx,{index:S,items:M,onHover:B,onPick:P,query:k.query}):null,A.length?a("div",{className:"cs-b-ch\
ips",children:A.map(T=>a(mc,{item:T,disabled:t,onRemove:s(W=>w($=>$.filter(Y=>Zr(Y)!==Zr(W))),"onRemove")},Zr(T)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>v(null),
"onBlur"),onChange:s(T=>{y(T.target.value),t||_(T.target.value,T.target.selectionStart)},"onChange"),onKeyDown:s(T=>{if(!t&&k&&p){let W=M?.length??0;if(T.key==="Escape"){T.preventDefault(),v(null);return}
if(W&&(T.key==="ArrowDown"||T.key==="ArrowUp")){T.preventDefault(),B($=>($+(T.key==="ArrowDown"?1:W-1))%W);return}if(W&&(T.key==="Enter"||T.key==="Tab")&&!T.shiftKey){T.preventDefault(),P(M[Math.min(S,
W-1)]);return}}T.key==="Enter"&&!T.shiftKey&&!T.nativeEvent?.isComposing&&(T.preventDefault(),U())},"onKeyDown"),placeholder:o,ref:N,rows:1,value:x}),f("div",{className:"cs-b-comp-row",children:[p?a(Mt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:D,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Mt,{label:`Stop ${Ae}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!x.trim()&&!A.length,onClick:U,type:"button",children:[
a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(Px,"BuildComposer");var EE="Quicker replies. Uses more of your plan";function Tx({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ir(e),l=ar(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:ht(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...Wi(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(L,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Tx,"EffortColumn");function _x({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],EE]].map(([c,d,u,p],m)=>a("button",{...Wi(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ae} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(L,{name:"chevron-right",size:11},"go")]})]})}s(_x,"SpeedBar");var CE=560,KE=500,NE=440;function BE(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(BE,"panelArea");function Ix({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[x,y]=K(!1),[A,w]=yi(e),C=O(null),k=O(null),v=i?.data,S=ue(()=>Mo(v),[v]),B=b?null:v,
E={model:n?.model??t?.model??B?.model??null,provider:n?.provider??t?.provider??B?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},N=ue(()=>Fr(S),[S]),R=Ei(S,E.provider),z=R?.
slug??E.provider,M=!!(v&&E.provider&&!R&&Array.isArray(v.providers)),_=R?.capabilities?.[E.model]??null,P=wi(S,A,R?.slug),D=!P.needle&&P.activeTab===z&&zr(z,_),U=E.model?ht(E.model).name:"Default mode\
l",[T,W]=K(null),$=!!(T&&T.width<KE),Y=!!(T&&T.width<NE);fe(()=>{if(!x||!C.current?.getBoundingClientRect){W(null);return}let V=s(()=>{if(!C.current)return null;let Z=C.current.getBoundingClientRect().
left,{start:xe,end:ce,clip:G}=BE(C.current),H=Math.min(CE,ce-xe-24),Q=Math.max(xe+12-Z,Math.min(0,ce-12-Z-H));return W(ye=>ye&&ye.left===Q&&ye.width===H?ye:{left:Q,width:H}),G},"measure"),ae=V(),oe=ae?
St(V,ae):null;return window.addEventListener("resize",V),()=>{oe?.(),window.removeEventListener("resize",V)}},[x]),Kn(x,C,()=>y(!1),{event:"mousedown",capture:!1,target:document,preventEscape:!0}),I(()=>{
x&&(P.openTab(null),Ws(()=>k.current?.focus?.()))},[x]),I(()=>{o&&y(!0)},[o?.message]);let le=s(V=>{y(!1),!m&&(b||V.model!==E.model||V.provider!==z)&&l(ys(E.fast,V),V)},"choose"),J=s(()=>y(!1),"close");
return f("div",{className:"cs-b-mp",ref:C,children:[f("button",{"aria-expanded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${M?" warn":""}`,disabled:m,onClick:s(()=>{!x&&(i?.data||
i?.isError)&&!i.isFetching&&i.refetch?.({cancelRefetch:!1}),y(!x)},"onClick"),title:E.model?`${E.model} · ${R?.name??E.provider??""}`:"Model and effort",type:"button",children:[M?a(L,{name:"warning",
size:12}):a(tn,{className:"cs-b-mp-mark",letters:N.get(R?.slug)??_d(z),slug:z}),a("span",{className:"cs-b-mp-name",children:M?`${E.provider} is signed out`:U}),M?null:a("span",{className:"cs-b-mp-dot",
children:"·"}),M?null:a("span",{className:"cs-b-mp-effortname",children:Ko(E.effort)}),!M&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(L,
{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ae} finishes this turn`,children:"next message"}):null,a(L,{name:"chevron-down",size:11})]}),x?f("div",{"aria-l\
abel":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${$?" narrow":""}${Y?" tiny":""}`,role:"dialog",style:T?{left:T.left,width:T.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confirm",
children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs-b-\
mp-body",children:[a(vi,{browse:P,failed:i?.isError,known:!!v,marks:N,narrow:$,onChoose:le,onConnect:xs(J),onStar:w,picked:s(V=>V.model===E.model&&V.provider===z,"picked"),providers:S,search:k,stars:A,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Tx,{caps:_,disabled:m||h,narrow:$,onEffort:c,shown:E})]}),a(_x,{disabled:m||!!o,fast:E.fast,held:r,narrow:$,
onFast:s(V=>d(V,{model:E.model,provider:E.provider}),"onFast"),onManage:xs(J),speed:D})]}):null]})}s(Ix,"ModelPicker");function Dx({ctx:e,stored:t,chat:n,disabled:r}){let o=Ro(n?.runtime??null,!!n?.runtime);
return a(Ix,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>tb(t),"onCancelConfirm"),onConfirm:s(()=>{
wr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{Zl(t,{effort:i})},"onEffort"),onFast:s(i=>{Zl(t,{fast:i})},"onFast"),onPick:s((i,l)=>{Zl(t,{...i,fastOk:zr(l.provider,l.caps)})},"onPick"),options:o,value:n?.
info??null})}s(Dx,"ChatModelPicker");function Tp({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Ix,{ctx:e,draft:!0,disabled:i,effortLocked:!Ci(t,r),up:o,onEffort:s(l=>n({...t,effort:l}),
"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Tp,"DraftModelPicker");var _p={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"],work_status:null,work_submit:null};var Ox=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Ip=s((e,t,n="a file")=>r=>{let o=Et(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
RE={music:"music",sound:"sound","music sound":"music and sound"},ME=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?RE[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),PE={..._p,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:ME,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Ox(e)} guide`,`Read the ${Ox(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Ip("Writing","Wro\
te"),patch:Ip("Editing","Edited"),read_file:Ip("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Et(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},ba=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(_p))t===null&&ba.add(e);var Dp=new Set(["rom_build","web_build","web_preview","present_game"]),Op=/\.(png|gif|jpe?g|webp)$/i,
kt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Ft(e){let t=kt(e.name),n=PE[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Ft,"stepWords");function Gx(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(kt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(Gx,"stepDetail");function Lx(e,t){return typeof e!="string"||!Op.test(e)?null:js(e)?e.replace(/^file:\/\//,""):qs(t,e)}s(Lx,"image\
Path");function Fx(e,t){return e.state!=="done"||!kt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Lx(n,t)).filter(n=>n&&Kr(n)==="Playtest frame")}s(Fx,"capturedFrames");function zx(e,t){
let n=[],r=s(o=>{let i=Lx(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(zx,"stepImages");function Kr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Kr,"assetKind");var TE=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Ux(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(TE)){let i=o[2].trim().replace(/^file:\/\//,""),l=js(i)?
i:qs(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Ux,"replySegments");function xa(e,t){return e.flatMap(n=>Ux(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Kr(r.path),step:"In th\
e reply",at:n.at??null})))}s(xa,"replyAssets");function _E({asset:e,line:t,onOpen:n,featured:r}){let o=ja(),{state:i,code:l,asset:c}=Vr(e.path,e.version);if(i==="none")return di?a(di,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(co,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(_E,"ReplyImage");var xn=Gr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Ux(e.text,t),i=xa(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(_E,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(di?a(di,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var yc=It(!1),Vs=It({aside:null,tail:null}),xc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],$n={...Object.fromEntries(xc),verify:"Verify",deliver:"Deliver"},Qs=["style","title","cover"],wc="Approved: ",IE=new RegExp(`^${wc}(${xc.slice(1,-1).map(([,e])=>e.toLowerCase()).
join("|")})( \\(.*\\))?\\.( Skip the rest of the reviews and build the game\\.)?$`),jx=s(e=>IE.test(e),"isApproval");function DE(e){if(e.shown)return e.shown;if(e.version===1&&e.mode==="build"&&!e.building)
return"brief";if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"questions":t}s(DE,"planStep");var OE=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??
null,"pickedOption");function qx({plan:e,work:t,onWork:n}){let r=e.version===1?xc.filter(([i])=>i==="build"||e.all.includes(i)||i==="questions"&&e.mode==="plan"):xc,o=r.findIndex(([i])=>i===DE(e));return f(
"div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:r.map(([i,l],c)=>f("li",{"ari\
a-current":c===o?"step":void 0,className:c<o?"done":c===o?"now":"",children:[c<o?a(L,{name:"check",size:10}):a("i",{}),l]},i))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"\
button",children:t?"Hide work":"Show work"})]})}s(qx,"PlanTrack");function GE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(GE,"sections");function Wx({plan:e}){
let t=Qs.map(n=>[n,e.approved.includes(n)?OE(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...GE(e.sheet).
map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:$n[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Ae}`})]})]})}s(Wx,"PlanSheet");function Nr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Nr,"deriveTurns");function ya(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(S=>S.kind==="clarify");for(let S of e.items)if((S.kind==="assistant"||S.kind==="thought")&&!S.held&&S.text.trim())n.push({type:S.kind==="thought"?"thought":"text",item:S});else if(S.
kind==="tools")for(let B of S.tools){let E=kt(B.name),N=E==="build_report"&&B.state!=="failed"?B.info?.report??B.report:null;N&&(l=N,c=B.info?.reportedAt??B.finishedAt??B.startedAt??null),!ba.has(E)&&
!(E==="clarify"&&d)&&n.push({type:"step",tool:B})}else S.kind==="clarify"||S.kind==="approval"?S.answered?n.push({type:"asked",item:S}):r.push(S):S.kind==="error"?o.push(S):S.kind==="end"&&(i=S);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(S=>S.type!=="text"),m=p===-1||p>=u?u:p,h=Math.max(m,n.slice(0,u).findLastIndex(S=>S.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,u),x=[
...n.slice(m,h),...n.slice(u)].map(S=>S.type==="text"?{type:"note",item:S.item}:S),y=x.filter(S=>S.type==="step").map(S=>S.tool),A=[],w=[];for(let S of y){let B=Fx(S,t),E=new Map;for(let N of zx(S,t)){
let R=A.findIndex(_=>_.path===N),z=FE.test(kt(S.name))&&(R===-1||A[R].looked);R!==-1&&A.splice(R,1);let M={path:N,version:S.id,kind:Kr(N),step:Ft(S)[1],at:S.startedAt??null,looked:z};A.push(M),E.set(N,
M),!B.length&&!z&&M.kind==="Playtest frame"&&w.push(M)}for(let N of B)w.push(E.get(N))}let C=y.filter(S=>Dp.has(kt(S.name))),k=C[C.length-1]??null,v=[...y].reverse().find(S=>kt(S.name)==="present_game"&&
S.state==="done")??null;return{intro:g.map(S=>S.item),outro:b.map(S=>S.item),replies:n.filter(S=>S.type==="text").map(S=>S.item),entries:x,steps:y,prompts:r,errors:o,end:i,assets:A,frames:w,built:C.some(
S=>S.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??"The build failed.":null,buildState:Lp(Gp(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Zu(l?.unfinished,v?.info?.unfinished),
running:y.find(S=>S.state==="running")??null}}s(ya,"turnParts");var LE=new Set(["rom_build","web_build"]);function Gp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)LE.has(
kt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(Gp,"lastCompile");function Lp(e){return e?e.state==="done"?"built":e.state:null}s(Lp,"compileState");function $x(e){return kt(
e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s($x,"isGameBuild");function vc(e){let t=[];return e.forEach((n,r)=>{let o=Gp(n),i=Lp(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.
items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){kt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:kt(g.name)==="present_game"&&g.state==="d\
one"&&(c=g.info?.unfinished??null);for(let b of g.state==="failed"?[]:g.info?.images??[])Kr(b)==="Playtest frame"&&(u={path:b,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),
m=jx(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!Zu(l?.unfinished,c),buildRef:$x(o)?o.info?.buildRef??
null:null,resultCall:$x(o)?o.resultCall??null:null,thumb:u})}),t}s(vc,"buildHistory");function Hx(e){let t=Lp(Gp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Dp.has(kt(r.name))))}s(Hx,"turnBuilt");var FE=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function kc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of xa(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(kc,"madeAssets");var zE={failed:"error",stopped:"debug-stop",unknown:"question"},UE=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Jo=Gr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Ft(t),d=t.state==="running",u=Gx(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:zE[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:kt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Nx,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:ks(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),UE);var jE=[];function Yx(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Jo,{assets:jE,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(xn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!ba.has(kt(l.name))));return o(),n}s(Yx,"workBlo\
cks");var qE=s(e=>e.name===eo&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Qx=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(qE):[]),"spawnSteps"),Ac=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Vx=s((e,t)=>!!Ac(e)&&Ac(e).slice(0,400)===Ac(t).slice(0,400),"sameGoal");function Jx(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ac(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Jx,"helperOf");function WE(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(S=>S.index===g)??null,x=i?.results.find(S=>S.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",w=s(S=>y?S.id===y:!r.has(S.id)&&(l.size?l.has(S.delegationId)&&(S.taskIndex==null?Vx(S.goal,A):S.taskIndex===g):(S.taskIndex==null||S.taskIndex===g)&&Vx(S.goal,A)),"matc\
hes"),C=b?null:t.find(S=>!n.has(S.id)&&w(S))??null;C&&n.add(C.id);let k=i?$l(o,i,g):null,v={delegationId:u,callId:p,index:g,goal:A};m.push(Jx(`${e.id}:${g}`,g,A,{found:C,task:k,result:x,id:y,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(WE,"spawnHelpers");function $E(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s($E,"noticedHelper");function HE(e){let t=e.flatMap(Qx).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(HE,"namedIds");function Sc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:HE(e),notices:Wl(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=Qx(d).reverse().map(p=>WE(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Jx(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:$E(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
Sc,"helperGroups");var YE=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Ec(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&YE(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(Ec,"findHelper");function Xx(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Xx,
"withoutHelperSteps");var VE=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function QE(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return VE.find(([l])=>l.test(i))?.[1]??null}s(QE,"helperProvider");var JE=s(()=>null,"NO\
NE"),wa=It(JE);function Cc(e){let n=Ro(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return ue(()=>{let i={model:r,provider:o};return l=>QE(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Cc,"useHelperProviders");var Zx=s(e=>We(wa)(e),"useHelperProvider");var Kc={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function ey({name:e,text:t},n){let r=Ft({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Et(t))?`${r} · ${t}`:r}s(ey,"toolLine");function ty(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?ey(t,!t.done):t?.text??""}s(ty,"helperLine");function ny(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>ey(n,t&&r===e.tail.length-1))}s(ny,"helperTail");function uo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(uo,"helperElapsed");function ry(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>uo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&uo(l,t)!=null?l.startedAt+uo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(ry,"groupElapsed");var Js=s(e=>e==null?"":ks(e),"elapsedWords");function va({status:e,model:t=null}){let n=Zx(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(tn,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(va,"HelperAvatar");function XE({helper:e,now:t}){let n=uo(e,t),r=ny(e),o=[e.model?["Model",ht(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",Js(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(XE,"HelperCard");function oy({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=ty(e),time:c=null}){let[d,u]=K(!1),p=Kc[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(va,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??Js(uo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(L,{name:"chevron-right",size:12})})]}),d&&o?a(XE,{helper:e,now:t}):null]})}s(oy,"HelperRow");function ZE({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(ZE,"Summary");function sy({helpers:e,stored:t,picked:n=null}){let[r,o]=K(!1),i=e.some(d=>d.status==="working"),l=An(i),c=e.
map(d=>a(oy,{helper:d,now:l,onOpen:s(()=>np(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(va,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(ZE,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:Js(ry(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(sy,"HelperGroup");function iy({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(oy,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>np(n,e.helper):null,time:As(t),title:o})})}s(iy,"HelperNotice");function ay({helpers:e,stored:t}){let[n,r]=K(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await ec(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(ay,"HelperWaiting");var ly="buildHelperWidth",Nc=320,py=420,cy=16,dy=s(e=>Number.isInteger(e)&&e>=Nc?e:null,"saved"),uy=s((e,t)=>Math.round(Math.max(Nc,Math.min(e,t-py))),"fitWidth");function fy(e){let[t,n]=K(()=>dy($e(e,
ly))),r=Te((o,i=!0)=>{let l=dy(o);n(l),i&&Be(e,ly,l)},[]);return[t,r]}s(fy,"useHelperWidth");var my=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function eC(e){let[t,n]=K({now:null,max:null});return fe(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(Nc,i.clientWidth-py);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),St(l,o,i)},[]),t}s(eC,"useBounds");function hy({width:e,onWidth:t}){let n=O(null),r=O(null),[o,i]=K(!1),l=eC(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Nc,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?cy:u.key==="ArrowRight"?-cy:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=uy(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=uy(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(hy,"PanelEdge");var tC=2500,nC=10;function rC(e,t,n,r){let[o,i]=K([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<nC;h++){let g=await rb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!be(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
tC))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(rC,"useHelperTranscript");function gy({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=We(rn),l=e?.items,c=e?.helpers,d=ue(()=>Nr(
l??[]),[l]),u=ue(()=>Ec(Sc(d,c),n),[d,c,n]),p=u?.status==="working",m=An(p),h=Cc(e),g=rC(t,e?.runtime??null,u?.id??null,p),b=ue(()=>vr(g,p).filter(C=>C.kind!=="user"),[g,p]),x=O(null),y=O(!0);if(fe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),I(()=>{u||Jl()},[u]),!u)return null;let A=Kc[u.status],w=Js(uo(u,m));return a(wa.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(hy,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(va,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${ht(u.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Jl,type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
C=>{let k=C.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Yx(b,i),!p&&u.summary&&!b.some(C=>C.kind==="assistant")?a(xn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(va,{model:u.model,status:u.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{ec(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:Jl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(gy,"HelperPanel");function Bc(e,t){let n=We(rn),[r,o]=K(null);return I(()=>{if(!e){o(null);return}let i=!0;return Ne(em,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Bc,"useAssetInfo");function by(e,t){let n=We(rn),r=ku(),[o,i]=K({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(u=>vu(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(by,"useImages");var Fp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],oC=["Right","Left","Up","Down"],sC=/^(.*?)\s*\b(right|left|up|down)$/i,Rc=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function xy(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Fp.some(([u])=>u===d.kind)).map(d=>i(Rc(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Fp.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(xy,"pieceSections");function Mc(e){let t=[];for(let n of e){let r=n.name.match(sC),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(Mc,"spriteStates");var Pc=s(e=>oC.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Xs=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function yy(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(yy,"livelyState");var wy=s(e=>Fp.find(([t])=>t===e)?.[1]??null,"sectionName");function vy(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(vy,"isCurrent");var Xo=It(()=>{}),ky=[1,2,3,4,6,8,12,16],Tc=s(e=>ky.find(t=>t>e)??16,"zoomIn"),_c=s(e=>[...ky].reverse().find(t=>t<e)??1,"zoomOut");function Ay(e){let[t,n]=K({width:0,height:0});return fe(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),St(o,r)},[]),t}s(Ay,"useBoxSize");function Sy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(Sy,"fitScale");function Ey({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Bx,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(Ey,"ImageStage");function Zs({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=O(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return fe(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let b=lo(e,i);l&&(m.globalAlpha=.28,Cr(m,b,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Cr(m,b,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(Zs,"SpriteFrameCanvas");function iC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(_c(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(Tc(e)),"onClick"),type:"button",children:"+"})]})}s(iC,
"ZoomControl");function Cy({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=O(null);return I(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?Tc(o):_c(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(L,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(L,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(iC,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ae} is working on it`})]}):null]})}s(Cy,"StageViewport");function Zo(e=t=>t.parentElement){let t=O(null),[n,r]=K(typeof IntersectionObserver!="function");return I(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(Zo,"useInList");function aC({piece:e}){let{asset:t}=Lt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Et(e.path)})}s(aC,"PieceName");function zp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Hs,{asset:e}):null})}s(zp,"PieceThumb");function lC({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=Zo();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(L,{name:r?"chevron-down":"chevron-right",size:12}):null,a(zp,{near:l||
t,piece:e}),l||t?a(aC,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Et(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(lC,"P\
ieceRow");function cC({sprite:e,state:t,position:n}){let r=Xs(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Zs,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(cC,"StateRow");function Ky({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
lC,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(cC,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(Ky,"PieceList");var Up=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],dC=["all","new","noted"],uC=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],Ny=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),By=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function pC(e,t,n){let r=(e||[]).filter(o=>Up.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(Up.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(pC,"artFilters");function Ry({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(Ry,"artMarks");function fC({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:uC.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(fC,"ArtRail");function My({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=Zo(),l=We(Xo),c=Rc(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(Hs,{asset:c}):null,...Ry({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(My,"ArtTile");function mC({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=Xs(e,Pc(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Zs,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(mC,"StateTile");function hC({asset:e,awake:t}){let n=We(Xo),r=Rc(e),
[o,i]=K(t);t&&!o&&i(!0);let l=Bc(o?e.path:null,e.modifiedAt),{asset:c}=Lt(t?r.path:null,r.version),d=Qo(c?.dataUrl,c),u=l?.sprite??null,p=ue(()=>Mc(hc(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(b=>b.frames.length>1)),h=Pp(m,$s(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>a(mC,{colors:l?.palette?.colors??null,image:d,onOpen:s(x=>n({assets:[r],index:0,
opener:x,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},b)):a(My,{asset:e,awake:t})})}s(hC,"SpriteSet");function gC({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=Zo();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...Ry({fresh:n,noted:r})]},"name"),i?a(hC,{asset:e,awake:t},"states"):null]})}s(gC,"SpriteRow");function Py({game:e,notes:t,
since:n}){let r=Ys(e?.id,e?.sourceDigest),[o,i]=K("all"),[l,c]=Zo(()=>null),d=O(null),u=pC(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(fC,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Up.
flatMap(([h,g])=>{let b=u[o].filter(x=>x.kind===h);return b.length?[dC.includes(o)?a("small",{children:g},`h:${h}`):null,...b.map(x=>a(h==="sprite"?gC:My,m(x),x.path))]:[]})})]}):null]})}s(Py,"ArtCard");function Ty({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(Ty,"Screen");function Hn(e,t=!1){return!!(e?.webExport&&wl(e)||t&&e?.rom)}s(Hn,"canPlayInBuild");function bC({game:e}){let[t,n]=dr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Ty,{className:"cs-b-p\
c-img",game:e,image:n})})}s(bC,"PlayScreen");function es({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(bC,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(es,"PlayCard");var xC={done:"Done",now:"Building",next:"Next"};function yC(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Ft(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(yC,"doing");function wC({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(_o,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Hn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(wC,"Ready");function _y({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.version===
1?e.steps.filter(p=>!e.approved.includes(p)).map(p=>({name:$n[p],state:e.completed.includes(p)?"done":e.stage===p?"now":"next"})):e.tasks,d=c.filter(p=>p.state==="done").length,u=e.version===1?e.stage===
"done":c.length&&d===c.length;return!n&&o&&u?a(wC,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[a("h3",{children:`Buildin\
g ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-pm-bar",children:a("i",{className:n?
"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,m)=>f("li",{className:p.state,children:[f("div",{children:[a("\
span",{children:p.name}),p.state==="now"&&n?a("small",{children:yC(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",size:12}):null,a("em",{children:xC[p.
state]})]},m))})]})}s(_y,"BuildProgress");var vC={...Gi,"D-pad":["←","↑","↓","→"]},kC="ABCDEFGHIJKL",Iy=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),Dy=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function AC({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Iy(vC[t.button]??[])}),a("td",{children:Iy([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(AC,"Controls");function SC({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Dy("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?Dy("Controls",a(AC,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(SC,"BriefCard");function EC({stage:e,option:t}){return e==="cover"?a($t,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(EC,"Picture");function CC({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:$n[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(EC,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:kC[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(CC,"OptionsCard");function KC({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${$n[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),$n[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(KC,"SkipDialog");function Oy({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=K(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:$n[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(KC,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(Oy,"ReviewBar");function jp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(jp,"LevelCard");function Gy({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(SC,{brief:c}):null:l==="art"?a(Py,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(jp,{tuning:c.tuning}):null:c.options?.length?a(CC,{onPick:Qs.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(Gy,"StageCard");function Ly({children:e}){let t=O(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(Ly,"PlanTail");var NC=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Fy({questions:e,onSend:t}){let[n,r]=K(0),[o,i]=K(()=>e.map(()=>"")),l=O(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(NC(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(Fy,"QuestionForm");function BC(e,t,n){let r=Qs.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${$n[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${wc}${o}. Skip the rest of the reviews and build the\
 game.`:`${wc}${o}.`}s(BC,"approvalMessage");var RC=150;function MC(e,t,n){let[r,o]=K(null),i=e?JSON.stringify(e):null,l=ue(()=>({key:i,seq:0}),[i]),c=O(null);fe(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=O(""),u=O({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?zn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return I(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},RC);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(MC,"usePlan");function zy({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=MC(u,p,u&&p?r?.items?.length??0:0),[g,b]=K(!1),[x,y]=K(
null),[A,w]=K({}),C=m?.shown??null;I(()=>{y(null),w({})},[C,m?.review,m?.key]),I(()=>{u&&!p&&c()},[p]);let k=m,v=k&&Qs.includes(C)?k.cards[C]?.options??[]:[],S=!!(k&&C)&&!p,B=Object.keys(A).length,E=S&&
C==="art",N=S&&C==="level"?k.cards.level?.tuning??[]:null,R=ue(()=>N?.length?a(jp,{tuning:N}):null,[N]),z=k&&S&&!k.building?By(r?.items):null,M=ue(()=>{if(!k)return null;let D=null;return k.building?D=
a(_y,{busy:p,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):S&&!(l&&N?.length)&&(D=a(Gy,{game:t,notes:A,onPick:y,pick:x,plan:k,since:z})),D?a(Ly,{children:D},k.building?"build":C):null},[k,p,k?.building?
r:null,e,t,d,i,S,l,N,A,x,z,C]),_=ue(()=>({aside:R,tail:M}),[R,M]);if(!k)return null;let P=s(async D=>{let U=await zn({action:"approve",...u,pick:x,rest:D,review:k.review,stage:C}).catch(()=>null);U?.ok?
o(BC(k,x,D)):F.notify({kind:"error",message:U?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(Fy,{onSend:s(D=>{o(D)},"onSend"),questions:k.questions},k.questions.
join(`
`)):null,notes:E?A:null,onNotes:E?w:null,placeholder:S?"Or say what to change…":null,review:S?a(Oy,{notes:B,onApprove:s(D=>{P(D)},"onApprove"),onNotes:s(()=>{o(Ny(A)),w({})},"onNotes"),plan:k,ready:!v.
length||x!=null}):null,sheet:k.mode==="build"?null:a(Wx,{plan:k}),track:a(qx,{onWork:s(()=>b(!g),"onWork"),plan:k,work:g}),quiet:!g,view:_}}s(zy,"usePlanSession");var PC={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function qp(e){return String(e??"").replace(/^game-/,"")||"frame"}s(qp,"targetKind");function Ic(e,t){let n=qp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":PC[n]??"Part of the screen"}s(Ic,"targetLabel");function Uy(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(Uy,"targetRect");function jy(e){let[t,n]=K({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Te((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(xt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(xt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(xt.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(xt.MARK_REMOVE,{id:o}),"remove")}}s(jy,"useA\
nnotate");function qy(e){let t=Uy(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(qy,"markPosition");function TC(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${qp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(TC,"markDetail");async function Wy({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await cr(t,d.image)),!!l())){if(!i()){c(p);return}_C({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(Wy,"sendMarks");function _C({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${Ic(p.
name,p.role)}`,image:p.image,detail:TC(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);bc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(_C,"attachMarks");function Wp({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=K(!1),d=O(null),u=O(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return Kn(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),I(()=>{l&&d.current?.querySelector(Bs)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):Nl(m,m.currentTarget,Bs),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(L,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(L,{name:"check",size:12}):null]},m.id))}):null]})}s(Wp,"BarMenu");function Yn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Yn,"BarButton");function $y({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:g,onClose:b}){let x=o.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
Wp,{icon:"symbol-color",items:o.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:s(y=>r({finish:y}),"onPick"),text:x.name}):null,a(Yn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Yn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ae}`,onClick:p}),a(Yn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Yn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Yn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Wp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:jr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:gl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ae}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(y=>{jr.includes(y)?r({scale:y}):y==="ask"?u():h(y)},"onPick")}),a(Yn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Yn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}s($y,"ControlBar");function Hy({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Yn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Yn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(Hy,"AnnotateBar");function IC({mark:e,onColor:t}){let n=O(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(IC,"Colors");function DC({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Ic(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:qy(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(IC,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(DC,"MarkCard");function Yy({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(DC,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ae}. Change its colours here to try them on the frozen frame.`})]})}s(
Yy,"AnnotatePanel");var OC=12,Vy=s(e=>String(e).trim().toLowerCase(),"keyOf"),GC={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Qy={failed:0,untested:1,review:1,todo:2};function LC(e){
let t=s((o,i)=>(o??[]).map(l=>({key:Vy(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${Vy(o.id)}`,text:ra(o),state:GC[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>Qy[o.state]-Qy[i.state])}s(LC,"reportChecks");var $p=s(()=>({ticks:{},reported:{}}),"emptyBuild");function Jy(e,t,n={}){
let r=n[t]??$p(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of LC(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(Jy,"checklist");function Xy(e,t,n,r){let o=e[t]??$p(),i={...o.ticks};return r?i[n]=!0:delete i[n],e0(
{...e,[t]:{...o,ticks:i}})}s(Xy,"withTick");function Zy(e,t,n,r){let o=e[t]??$p(),i={...o.ticks};return delete i[n],e0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(Zy,"withReport");function e0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,OC).map(n=>[n,e[n]]))}s(e0,"trim");function t0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(t0,"promptFor");function n0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(n0,"messageFor");var r0="playtest",FC=40,o0=s(e=>{let t=e.storage.get(r0,null);return t&&typeof t=="object"?t:{}},"readAll"),Br=new Map,Hp=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function s0(e,t,n){for(let[
r,o]of[...Br]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Br.delete(r),Br.set(Hp(e,t,n,d,u),o))}}s(s0,"bindPlaytest");function zC(e){let t=Br.get(e)??me({entries:[],sending:!1});return Br.delete(
e),Br.set(e,t),Br.size>6&&Br.delete(Br.keys().next().value),t}s(zC,"sessionFor");function UC(e,t,n,r){let o=o0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?Xy(i,n,c.key,!0):Zy(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(r0,Object.fromEntries([...l.slice(-(FC-1)),[t,i]]))}s(UC,"remember");function i0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=K(()=>zC(o)),{entries:u,sending:p}=ie(d),m=O(!1);I(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,w])=>w).filter(w=>w.text.trim()),g=o0(e)[t.id],
b=ue(()=>Jy(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=s((w,C)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);C?v.set(w,C):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),A=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,C=s(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[B,E]of h.entries()){if(!E.image)continue;if(!C())return!1;let{path:N,failure:R}=await cr(t,E.image);if(!N)return F.notify({kind:"warning",message:"Could not attach frame: "+R}),!1;let z="F\
rame "+(B+1);k.push({path:N,name:z,image:E.image,detail:z+" for item "+(B+1)+": "+N})}if(!C())return!1;let v=n0(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&UC(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:b,pending:x,update:y,drafts:new Map(u),sending:p,send:A}}s(i0,"usePlaytest");var ka=s((e,t)=>({x:Math.max(0,Math.min(To-1,Math.floor(e))),y:Math.max(0,Math.min(vn-1,Math.floor(t)))}),"position");function Yp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
To*100+"%",top:(e.y+.5)/vn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Yp,"Pin");function a0({capture:e,cancel:t}){let[n,r]=K(e.pin),o=O(null);return I(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??ka(80,72);r(ka(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??ka(80,72):ka(To*(c.clientX-d.left)/d.width,vn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Yp,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:ka(80,72)),children:[a(L,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(a0,"PinEditor");var Vn={key:null,text:"Report issue"},l0={text:"",image:"",pin:null},jC=s(e=>e.state!=="done"&&e.state!=="reported","available");function c0({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Yp,{point:e.pin})]}):null}s(c0,"Thumbnail");function qC({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(Xe,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(c0,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Vn),children:a(L,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(L,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(L,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(L,{name:"send",size:14}),
"Send feedback"]})]})]})}s(qC,"Review");function WC({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(jC(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(L,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(WC,"CheckList");function d0(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:b,update:x,send:y,sending:A}=i0(e),[w,C]=K("question"),[k,v]=K(null),[S,B]=K(!1),E=O(null),[N,R]=K(!1),z=O(null),M=O(null),_=b.filter(ne=>!h.get(ne.key)?.text.trim()),P=k??_[0]??
b[0]??Vn,D=P===Vn,U=h.get(P.key)??l0,T=D?{text:Vn.text,replies:[]}:t0(P,o),W=w==="review"&&m.length>0,$=w==="list"||!W&&!k&&!b.length&&g.length>0,Y=b.findIndex(ne=>ne.key===P.key),le=!S&&!D&&b.slice(Y+
1).find(ne=>!h.get(ne.key)?.text.trim()),J=m.length,V=A||N,ae=c&&D&&!$&&!W;fe(()=>{ae&&(E.current=h.get(null))},[ae]);let oe=s((ne,re=!1)=>{v(ne),B(re),C("question"),d(!0)},"select"),Z=s(()=>{C("revie\
w"),d(!0)},"showReview"),xe=s(ne=>{v(P);let re={item:D?null:P,question:T.text,...U,...ne},Re=re.choice==="Other"?"":re.choice;re.text=[Re,re.note?.trim()].filter(Boolean).join(" · "),x(P.key,re)},"ch\
ange"),ce=s(()=>{le?oe(le):J?Z():(v(null),d(!1))},"next"),G=s(async(ne,re=P)=>{let Re=u.current,Ve=h.get(re.key);R(!0);try{let je=ne&&Ve?.image||await t.snap();if(!Re||u.current!==Re)return;if(!je){F.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Me=s(st=>x(re.key,{...l0,item:re===Vn?null:re,question:re===Vn?Vn.text:T.text,...Ve,image:je,pin:st}),"apply");v(re),
ne?l({image:je,pin:Ve?.pin,apply:Me}):Me(null)}finally{R(!1)}},"capture"),H=s(()=>{oe(Vn),n&&!h.get(null)?.image&&G(!1,Vn)},"reportIssue"),Q=s(()=>{x(null,E.current),v(null),S?Z():d(!1)},"cancelIssue"),
ye=s(async()=>{await y()&&(v(null),C("question"),d(!1))},"submit");I(()=>{if(!c||!M.current)return;let ne=M.current,re=ne.closest(".cs-ip"),Re=ne.closest(".cs-b-tx"),Ve=re.offsetHeight;return St(je=>{
let Me=re.offsetHeight-Ve;if(Ve=re.offsetHeight,!je.some(st=>st.target===ne)){if(Me<=0)return;let st=ne.getBoundingClientRect(),se=Re.getBoundingClientRect();if(st.top-Me>=se.bottom||st.bottom-Me<=se.
top)return}ne.scrollIntoView?.({block:"nearest"})},ne,re)},[c]);let ge=D||U.choice==="Other"||U.addNote||U.image||S;I(()=>{c&&ge&&!V&&!W&&!$&&z.current?.focus()},[c,ge,V,W,$,P.key]);let _e=J?f("button",
{type:"button",className:"cs-b-link",onClick:Z,children:[a(L,{name:"note",size:14})," Review (",J,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>oe(null),children:[a(L,{name:"checklist",size:14}),"Playtest",_.length?a("span",{className:"cs-pt-badge",children:_.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),_e,f("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:H,children:[a(L,{name:"flag",size:14}),"Report issue"]})]});
let pe=s(()=>{_.length?oe(_[0]):g.length?C("list"):d(!1)},"back"),te=s(ne=>{x(ne.item?.key??null,null),J===1&&oe(ne.item??Vn)},"remove");return f("fieldset",{ref:M,className:"cs-pt-panel",disabled:V,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:W?"Review feedback":$?"All checks":D?"Report issue":"Playtest"}),W&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!$&&!W&&Y>=0?f("span",{className:"cs-pt-progress",children:[Y+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!W&&!$&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>C("list"),children:["All checks (",g.length,")"]}):null,W?null:_e,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(L,{name:"\
chevron-down",size:14})})]}),W?a(qC,{answers:m,edit:ne=>oe(ne,!0),remove:te,send:ye,enabled:p,back:pe}):$?a(WC,{items:g,choose:ne=>oe(ne)}):f(Xe,{children:[D?null:f(Xe,{children:[a("div",{className:"c\
s-pt-question",children:T.text}),a("div",{className:"cs-pt-row",children:[...T.replies,"Other"].map((ne,re)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":U.choice===ne,onClick:()=>xe(
{choice:ne,outcome:ne==="Other"?null:re===0?"works":"issue"}),children:ne},ne))})]}),ge?f("div",{className:"cs-pt-entry",children:[a(c0,{answer:U}),a("textarea",{ref:z,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:U.note??"",onChange:ne=>xe({note:ne.target.value,addNote:!0})}),U.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>xe({image:"",pin:null}),children:a(L,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
G(!0)},children:[a(L,{name:"location",size:14}),U.pin?"Edit pin":"Pinpoint"]}),U.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{G(!1)},
children:a(L,{name:"device-camera",size:14})}),!ge&&U.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>xe({addNote:!0}),children:[a(L,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),D?a("button",{type:"button",className:"cs-ip-btn",onClick:Q,children:"Cancel"}):U.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(P.key,null),children:"Cle\
ar"}):a("button",{type:"button",className:"cs-ip-btn",onClick:ce,children:"Skip"}),U.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:ce,children:[le?"Save & next":"Review",a(L,
{name:"arrow-right",size:14})]}):null]})]})]})}s(d0,"PlaytestPanel");var $C=["Left","Up","Down","Right"],HC=["A","B","Start","Select"];function YC(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of $C){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===Gi[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...HC.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(YC,"rows");function u0({controls:e,bindings:t=Gi,frameRef:n,active:r,stacked:o}){
let[i,l]=K([]);return I(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Gt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Gt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(L,{name:"record-keys",size:16}),"PC controls"]}),YC(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(u0,"PcControls");async function VC({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await cr(e,n);o()&&(i?bc(t,[{key:i,path:i,name:"this frame"}],r):(Ds(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(VC,"attachFrame");async function p0({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await VC({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(p0,"askAboutMoment");var QC=300,JC=220,f0=176,Vp=16,XC=40,ZC=760,eK=.74;function tK(e,t,n){let[r,o]=K({width:0,height:vn});return fe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:eK));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*Vp-XC,x=Math.min(m,3*vn);m=Math.max(x,Math.min(b,4*vn))}o({width:i.clientWidth,height:m})},"measure"),p=St(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(tK,"useRoom");function nK(e){let[t,n]=K(!1);return I(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(nK,"useFullScreen");function ei({ctx:e,game:t,stored:n,note:r,report:o,build:i,onSend:l,onClose:c,
onFrame:d}){let u=`build:${t.id}`,p=ie(Ot),m=p===u,h=We(nl);I(()=>{(p===null||p==="page")&&Tt(u)},[p,u]),I(()=>()=>fn(u),[u]);let[g,b]=K(0),[x,y]=Pi(e),A=h(),w=We(Ks)&&A,{key:C,canUseBackend:k}=We(pr),
{player:v,opened:S}=Do({scope:"build",id:t.id,reload:g,game:t,queryFn:rl(t.id,h),enabled:m,canRequest:A,followBuild:!0,target:C}),B=O(null),E=O(null),N=Te(Ie=>{E.current=Ie,d(Ie)},[d]),R=O(null),z=`${S}\
:${v.data?.buildId??v.data?.romSha256}`,M=m&&v.data?.url?`${z}:${v.data.url}`:null,_=O([]);I(()=>{let Ie=_.current.filter(qe=>qe.frame===E.current);if(_.current=w?[]:Ie,w)for(let qe of Ie)qe.submit()},
[M,w]);let[P,D]=K(null),U=P&&P.frame===M&&m?P:null,T=On({ctx:e,frameKey:M,frameRef:E,scopeRef:B,visible:m&&!U}),W=jy(T),{aside:$}=We(Vs),[Y,le]=K(()=>!$&&x.panel),[J,V]=K(!1),ae=Y&&!U&&!W.active,oe=tK(
B,ae,x.view),Z=nK(R),xe=!!$&&!W.active&&!Y,ce=oe.width<(W.active?ZC:f0+320+2*Vp),G=Hp(C,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),H=O(x.panel);I(()=>{H.current!==x.panel&&(H.current=x.panel,le(x.
panel))},[x.panel]),I(()=>D(null),[M,G]),I(()=>{if(!W.active)return;let Ie=s(qe=>{qe.key==="Escape"&&!qe.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.addEventListener("key\
down",Ie),()=>window.removeEventListener("keydown",Ie)},[W.active]);let Q=v.data?.skins??[],ye=O(null),ge=s(Ie=>Q.some(qe=>qe.id===Ie),"has"),_e=ye.current?.frame===M?ye.current.id:null,pe=ge(x.finish)?
x.finish:_e??v.data?.skin??"";ge(pe)&&(ye.current={frame:M,id:pe});let te=ue(()=>`view=${x.view}&color=${pe}`,[M]),ne=!!v.data?.url&&T.frame.ready,re=s(()=>{T.send(xt.VIEW,{view:x.view}),T.send(xt.FINISH,
{id:pe})},"sync");I(()=>{ne&&re()},[ne,x.view,pe]);let Re=ce?0:xe?JC:W.active?QC:f0,Ve=Z?{width:screen.width,height:screen.height}:{width:Math.max(160,oe.width-Re-2*Vp),height:Math.max(vn,oe.height)},
je=yh(x.view,x.scale,Ve);I(()=>{xe&&B.current?.scrollIntoView?.({block:"end"})},[xe,je.height]);let Me={onAsk:s(()=>{p0({bridge:T,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:W.start,onShot:s(
()=>T.press("screenshot"),"onShot")},st=s(async()=>{let Ie=E.current;if(Ie){V(!0);try{await Wy({bridge:T,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:k,sameFrame:s(()=>E.current===Ie,"\
sameFrame"),defer:s(qe=>_.current.push({frame:Ie,submit:qe}),"defer")})}finally{V(!1)}}},"done"),se=a(u0,{controls:t.card?.controls,bindings:T.frame.buttons,frameRef:E,active:ne&&!U&&!T.frame.paused,stacked:ae&&
!ce},z),we=W.active?a(Yy,{annotate:W,layout:ce?"tabs":"side"}):xe?f("div",{className:"cs-ip-aside",children:[se,$]}):se,Oe=v.data?.url&&a(d0,{bridge:T,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&ne,frameRef:E,
game:t,note:r,onSend:l,open:Y,ready:ne,report:o,sessionKey:G,setOpen:le,onPin:s(Ie=>D({...Ie,frame:M}),"onPin")},G),ke=W.active?a(Hy,{busy:J,count:W.marks.length,onCancel:W.cancel,onDone:s(()=>{st()},
"onDone"),title:t.title}):a($y,{...Me,fits:je.fits,finish:pe,frame:T.frame,build:i?.n,onClose:c,onFull:s(()=>{R.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(Ie=>Ie==="restart"?T.
press("restart"):T.press("record-video"),"onMore"),prefs:x,ready:ne,setPrefs:y,skins:Q,title:t.title}),de=m?f("div",{className:U?"cs-ip-stage marking":"cs-ip-stage",children:[a(En,{game:t,onRefresh:s(
()=>b(Ie=>Ie+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:U?!0:void 0,ref:R,children:a("div",{className:"cs-ip-fit",style:{width:`${je.
width}px`,height:`${je.height}px`},children:a(Cn,{ctx:e,frameKey:z,frameRef:N,game:t,player:v,query:te,ready:ne,visible:!0})})}),U?a(a0,{capture:U,cancel:s(()=>D(null),"cancel")}):null]}):a(ur,{onBring:s(
()=>Tt(u),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ce?" narrow":""}${ae?" testing":""}`,ref:B,children:[U?null:ke,f("div",{className:"\
cs-ip-body",children:[de,ce?null:we]}),ce?we:null,a("div",{hidden:!!(U||W.active||!m),children:Oe})]})}s(ei,"InlinePlayer");var rK=new Set(["project_create","project_create_blank","project_select"]);function m0(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(rK.has(kt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(m0,"rootOf");var Dc=/\s*\((recommended|suggested)\)\s*$/i;function oK({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=K({}),[l,c]=K({}),[d,u]=K(!1),p=r.every(b=>o[b.qid]),m=s((b,x)=>i(y=>({...y,[b]:x})),"pick"),h=O(null);I(()=>{let b=s(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),w=r.find(k=>!o[k.qid])??r[r.length-1],C=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=C.length&&(x.preventDefault(),m(w.qid,C[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[o]);let g=s(async()=>{u(!0);try{await dp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,x)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let w=Dc.test(y),C=y.replace(Dc,"");return f("button",{"aria-pressed":o[b.qid]===y,className:"\
cs-b-choice",onClick:s(()=>m(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:C}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(y=>{let A=y.target.value;c(w=>({...w,[b.qid]:A})),m(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ae} is waiting for you`}),a(j,{onClick:s(()=>jn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(oK,"BuildQuestions");function h0({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ia[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ae} needs your OK`:`${Ae} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{dp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ia[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>jn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(oK,{item:t,stored:e})]})}s(h0,"BuildPromptCard");function g0({chat:e,onStop:t}){let n=An(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Ae} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ae} is ${Ft(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Ae} is writing`:e.activity==="compacting"?`${Ae} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ae} is getting the next step ready`:`${Ae} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ae} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ii(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>jn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(g0,"BuildStatus");var sK=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function b0(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(b0,"firstVisibleTurn");function x0(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(sK)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(x0,"placeFromTurns");function y0(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return x0(r,b0(r,t),t,n)}s(y0,"readingPlace");var Aa=new Map;function w0(e,t,n){if(n)return Aa.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=b0(i,r);return e&&l?Aa.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Aa.delete(e),x0(i,l,r,o)}s(w0,"trackScrollPlace");function Qp(e,t,n){let r=t.findIndex(o=>o.key===Aa.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Qp,"placeLimit");function v0(e,t){let n=Aa.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(v0,"returnToPlace");function k0(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(k0,"firstSend");function A0(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(A0,"settleEntries");var iK={added:"+",changed:"~",removed:"−"};function S0(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(js(r)?r:qs(t,r));return o?{path:o,version:n,kind:Kr(o),step:e.text}:null}s(S0,"changeImage");
function E0(e,t){let n=kc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:S0(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Op.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Et(p),unlisted:!0,image:S0({asset:p,text:Et(p)},t,c)}))],edited:l,primary:i}}s(E0,"buildCardArt");function aK({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Vr(t?e:null,c),p=Vr(e,d),m=We(rn),[h,g]=K(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!o)return null;let x=p.asset.sprite?.name||p.asset.name,
y=s(async()=>{g("busy");try{let C=await Ne(tm,{path:e,root:m,version:u.asset.versionId},2e4);if(!C?.ok)throw new Error(C?.error??"It could not be put back.");El(e,C.path),g("undone")}catch(C){g(null),
F.notify({kind:"error",message:`Could not undo ${x}: ${be(C).message}`})}},"undo"),A=s((C,k,v)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(S=>i?.({path:e,version:v?d:c,kind:Kr(e),step:k},S.currentTarget),"onClick"),type:"button",children:a(co,{loaded:C})}),"side"),w=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(p.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{y()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Et(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(aK,"BeforeAfter");function C0({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:iK[e.kind]??"~"}),e.image?a(ga,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(C0,"ChangeRow");function lK({change:e,onOpen:t}){let{state:n}=Vr(e.image.path,
e.image.version);return n==="none"?null:a(C0,{change:e,onOpen:t})}s(lK,"UnlistedRow");function cK({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?lK:
C0,{change:n,onOpen:t},r))})}s(cK,"ChangeList");function K0({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}s(K0,"Mark");function Jp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(K0,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Jp,"Lines");function ti({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(ti,"Section");function N0({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:g}){let[b,x]=K(!1),y=o?.state==="failed",{changes:A,edited:w}=e,{tested:C,failed:k,untested:v}=qg(l),S=l?.notes??
[],B=l?.difficulty,E=i.unfinished,N=y?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Et(t):"Done"),R=l?.summary,z=[...new Set([t,...w])].filter(Boolean),M=[[C.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[S.length,"warning","warn",S.length===1?"note":"notes"]].filter(([U])=>U),_=R||A.length||M.length||B||E||n,P=z.map(U=>a(aK,
{actions:d&&!p,alone:!o&&U===t,from:i.startedAt,onOpen:m,onSend:h,path:U,to:i.endedAt},U)),D=u&&!y;return f("div",{className:y?"cs-b-bc bad":D?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
y?null:r,...D?P:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:D?N:void 0,children:N}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?As(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,E?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...D?[]:P,M.length?a("ul",{className:"cs-b-bc-counts",
children:M.map(([U,T,W,$])=>f("li",{children:[a(K0,{icon:T,tone:W}),a("b",{children:U}),a("span",{children:$})]},$))}):null,y&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ae} to fix it`})}):null,_?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>x(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[R?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:R}):null,E?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].
filter(Boolean).map((U,T)=>a("p",{children:U},T))]}):null,A.length?a(ti,{heading:A.every(U=>U.kind==="added")?"Made":"Changed",wide:!0,children:a(cK,{changes:A,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,C.length?a(ti,{heading:"Play-tested",wide:!0,children:a(Jp,{icon:"check",lines:C,tone:"ok"})}):null,k.length?a(ti,{heading:"Failed",wide:!0,children:a(Jp,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(ti,{heading:"Not tested",children:a(Jp,{icon:"circle-large",lines:v,one:!0})}):null,S.length?a(ti,{heading:"You might notice",children:S.map((U,T)=>a("p",{children:U},
T))}):null,B?a(ti,{heading:"Difficulty",children:a("p",{children:B})}):null]}):null]})}s(N0,"BuildCard");function B0({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Ds(e,n),"onClick"),type:"button",children:n},n))})}s(B0,"NextSteps");function R0({frames:e,onOpen:t}){let[n,r]=K(0),[o,i]=K(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Lt(c.path,c.version),u=l===e.length-1;return I(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(ga,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(L,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(R0,"FrameReplay");var dK="800px 0px",M0=new WeakMap;function uK(e,t){let n=e.closest(".cs-b-tx"),r=M0.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:dK})},M0.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(uK,"whenNear");function P0(){let e=O(null),[t,n]=K(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:uK(e.current,()=>n(!0)),[t]),[e,t]}s(P0,"useNearView");var Xp=new Map;function T0(e,t){let[n,r]=K(()=>e!=null&&Xp.has(e)?Xp.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Xp.set(e,c),c}),"set")]}s(T0,"useKeptState");var pK=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function _0(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
pK()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(_0,"useFoldBody");var Oc="cs-b-fold";function fK({text:e}){let t=O(null),[n,r]=K(!1),[o,i]=K(!1),l=O(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>St(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(Oc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(fK,"Thought");function Gc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(fK,{text:e.text.trim()}):
a(xn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(Gc,"Said");function mK({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Dc,"")},r))}):null]})}s(mK,"Answered");function ts({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ii(e-t):""}),n]})}s(ts,
"TraceRow");function hK({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Hs,{asset:n})},`${n.path}\
#${n.version}`))})}s(hK,"AssetStack");function Sa({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=ja(),[p,m]=T0(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=_0(h&&e.entries.length>0),b=O(null),x=O(!1);fe(()=>{let N=b.current?.parentElement.nextElementSibling;!h&&x.current&&(x.current=!1,b.current.focus()),N&&(N.inert=!h)},[h]);let y=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),C=n&&r?ks(r-n):null,k=t?e.running?Ft(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(N=>N.type==="thought")?"Thought":"Activity",S=new Map;for(let N of e.assets){let R=S.get(N.version)??
[];R.push(N),S.set(N.version,R)}let B=kc(e,i),E=g.drawn?e.entries.map((N,R)=>N.type==="step"?a(ts,{at:N.tool.startedAt,since:n,children:a(Jo,{assets:S.get(N.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:N.tool})},N.tool.id??`step${R}`):a(ts,{at:N.item.at,since:n,children:N.type==="asked"?a(mK,{item:N.item}):a(Gc,{item:N.item,onOpenAsset:l,root:i,thought:N.type==="thought"})},`${N.type}${R}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Ss,{since:n})}):C?a("span",{className:"cs-b-dur",children:C}):null,a(L,{name:h?"chevron-down":"chevron-right",size:12})]}),B.length&&!h?f("button",{"aria-la\
bel":`See the ${B.length===1?"picture":`${B.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(N=>l?.(B[0],N.currentTarget),"onClick"),type:"button",children:[a(hK,{assets:B}),a("\
span",{children:`${B.length} ${B.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>x.current=!1,
"onBlur"),onFocus:s(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:E})})}):null]})}s(Sa,"Worked");function I0({user:e,notice:t=null,stored:n}){return e.notice?a(iy,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(mc,{item:r},Zr(r)))}):null,a("span",{children:e.text})]})}s(I0,"UserMessage");function gK({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:w=null,pickedHelper:C=null}){let k=w?.helpers??[],v=Xx(ya(e,d),w?.stepIds??
[]),S=k.filter(pe=>pe.status==="working"&&(pe.waited||!t)),B=e.user,E=v.end,N=E?.at??null,R=t||e.items.length>0,z=B?.at??E?.startedAt??null,M=We(yc),_=t||!M&&v.entries.length>0,P=E?.status==="complete"&&
l?.state==="failed"?"error":E?.status??null,D=v.report,U=!t&&(l||D),T=t?null:E0(v,d),W=l?.state==="failed"?null:T?.primary,$=v.frames,Y=$.at(-1)??null,le=[...v.assets];for(let pe of[...$,...xa(v.replies,
d),...T?.changes.map(te=>te.image)??[]])pe&&!le.some(te=>te.path===pe.path&&te.version===pe.version)&&le.push(pe);let J=O(null);J.current=le;let V=Te((pe,te)=>{let ne=J.current,re=ne.findIndex(Re=>Re.
path===pe.path&&Re.version===pe.version);re===-1?x([...ne,pe],ne.length,te):x(ne,re,te)},[x]),ae=m&&!o,[oe,Z]=P0(),xe=!t&&l?.state!=="failed"&&!W&&Y?a(R0,{frames:$,onOpen:V}):null,ce=W?l?[]:[W]:xe?$.map(
pe=>pe.path):[],G=null,H=null;i&&c&&(o?H=U?a("span",{children:`Playable again when ${Ae} finishes`}):null:ae?G=a(ei,{onSend:y,build:l,ctx:u,game:c,note:v.note,onClose:g,onFrame:b,report:D,stored:p},`p\
layer:${c.id}`):Hn(c)?G=a(es,{game:c,onPlay:h,state:"ready"}):G=a(es,{game:c,state:"unplayable"}));let Q=ae||U||W?null:G,ye=U||W?a(N0,{art:T,primary:W,replay:xe,play:ae?null:G,at:N,build:l,chatBusy:o,
isLast:A,line:!!l&&!i,onOpenAsset:V,onSend:y,parts:{...v,startedAt:z??null,endedAt:E?.at??null},playLabel:H,report:D}):xe,ge=v.outro.map((pe,te)=>a(xn,{item:pe,featuredPaths:ce,onOpenAsset:V,root:d},`\
o${te}`)),_e=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:oe,children:[B?a(I0,{notice:w?.notice,stored:p,user:B}):null,...e.items.filter(pe=>pe.kind==="user"&&pe.followup).
map((pe,te)=>a(I0,{user:pe},pe.submission??`followup${te}`)),R?f("div",{className:"cs-b-her",children:[B?.model&&r&&(B.model!==r.model||(B.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${ht(
B.model).name}${B.effort?` · ${Ko(B.effort)}`:""}`}):null,...v.intro.map((pe,te)=>a(xn,{item:pe,featuredPaths:ce,onOpenAsset:V,root:d},`i${te}`)),_?a(Sa,{endedAt:E?.at??null,folded:M,foldKey:p&&`${p}\
:${e.key}`,live:t,onOpenAsset:V,parts:v,root:d,startedAt:z??n??(t?Date.now():null),status:P},"worked"):null,k.length?a(sy,{helpers:k,picked:C,stored:p},"helpers"):null,S.length?a(ay,{helpers:S,stored:p},
"waiting"):null,...ge,ye,ae?G:null,Q&&v.note?f("div",{className:"cs-b-bc",children:[Q,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):Q,...v.errors.map(
(pe,te)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:pe.
text}),A&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(pe.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Lr(/api key/i.
test(pe.text)?"keys":"accounts",void 0,Jt())),"onClick"),children:"Reconnect provider"}),A&&!o&&pe.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>y(pe.resend.text,pe.resend.shown,pe.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${te}`)),v.buildFailed&&!t&&!U?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),A&&!o?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ae} to fix it`})}):null]}):null,E?.status==="interrupted"&&A&&!o?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!o&&!t?a(B0,{stored:p,suggestions:D?.suggestions}):null]}):null]});return a(yu.Provider,{value:!Z,children:_e})}s(gK,"TurnView");var bK=s((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),D0=Gr(gK,(e,t)=>bK(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var ni=40,O0=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function G0({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=We(Vs),b=t?.items??[],x=!!t?.busy,y=ue(()=>Nr(b,x),[b,x]),A=O(new Map),w=ue(()=>{let G=new Map;for(let H of vc(y)){let Q=JSON.stringify(H),ye=A.current.get(H.key),ge=ye&&ye.sig===
Q?ye.build:H;A.current.set(H.key,{sig:Q,build:ge}),G.set(H.index,ge)}return G},[y]),C=O(new Map),k=ue(()=>{let G=new Map;for(let[H,Q]of Sc(y,t?.helpers)){let ye=JSON.stringify(Q),ge=C.current.get(H);C.
current.set(H,ge&&ge.sig===ye?ge:{sig:ye,bundle:Q}),G.set(H,C.current.get(H).bundle)}return G},[y,t?.helpers]),v=ie(Os),S=ue(()=>v?.stored===r?Ec(k,v):null,[k,v,r]),B=We(rn),E=O(null),N=O(!0),[R,z]=K(
!1),[M,_]=K(()=>Qp(r,y,ni)??ni),P=O(!1);fe(()=>{let G=Qp(r,y,ni);P.current=G!==null,N.current=G===null,_(G??ni),z(G!==null)},[r]),fe(()=>{k0(b)||A0(E.current)},[r,M]);let D=O(null);fe(()=>{let G=E.current;
G&&(P.current?(P.current=!1,v0(r,G),T()):D.current!=null?(G.scrollTop=G.scrollHeight-D.current,D.current=null):N.current?G.scrollTop=G.scrollHeight:z(!0))},[b,t?.queued,M]);let U=O(null),T=s(()=>{U.current=
y0(E.current)},"noteReading");I(()=>{let G=E.current,H=G?.firstElementChild;if(!H||typeof ResizeObserver!="function")return;let Q=new ResizeObserver(()=>{let ge=U.current;D.current==null&&(N.current?G.
scrollTop=G.scrollHeight:ge?.node.isConnected&&(G.scrollTop+=ge.node.getBoundingClientRect().top-G.getBoundingClientRect().top-ge.offset,N.current=!!ge.closing&&O0(G),z(_e=>_e&&!N.current)))}),ye=s(ge=>{
N.current=!1,U.current={...ge.detail,node:ge.target,offset:ge.target.getBoundingClientRect().top-G.getBoundingClientRect().top}},"hold");return Q.observe(H),G.addEventListener(Oc,ye),()=>{Q.disconnect(),
G.removeEventListener(Oc,ye)}},[r]);let W=s(()=>{let G=E.current;G&&(N.current=O0(G),U.current=w0(r,G,N.current),N.current&&R&&z(!1))},"onScroll"),$=s(()=>{let G=E.current;N.current=!0,z(!1),G?.scrollTo?.(
{behavior:"smooth",top:G.scrollHeight})},"jump"),[Y,le]=K(null);I(()=>{if(!m)return;let G=y.findIndex(Q=>Q.key===m.key);if(G===-1)return;if(G<y.length-M){_(y.length-G);return}let H=E.current?.querySelector?.(
`[data-turn="${m.key}"]`);H&&(h(null),N.current=!1,H.scrollIntoView?.({block:"start"}),T(),le({node:H}))},[m,M,y,h]),I(()=>{if(!Y)return;let{node:G}=Y;G.setAttribute("data-flash","true");let H=setTimeout(
()=>G.removeAttribute("data-flash"),1600);return()=>{clearTimeout(H),G.removeAttribute("data-flash")}},[Y]);let J=We(Xo),V=Te((G,H,Q)=>J({assets:G,index:H,opener:Q}),[J]),ae=ue(()=>{for(let G=y.length-
1;G>=0;G-=1)if(Hx(y[G]))return G;return-1},[y]),oe=Math.max(0,y.length-M),Z=y.length-1,xe=ue(()=>{let G=[],H=null;return y.forEach((Q,ye)=>{G[ye]=H,Q.user?.model&&(H={model:Q.user.model,effort:Q.user.
effort??""})}),G},[y]),ce=Cc(t);return a(wa.Provider,{value:ce,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:W,ref:E,children:f("div",{className:"cs-b-col",
children:[oe>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let G=E.current;D.current=G?G.scrollHeight-G.scrollTop:null,_(H=>H+ni)},"onClick"),size:"sm",variant:"ghost",children:`Sho\
w ${Math.min(oe,ni)} earlier messages`})},"earlier"):null,y.length?null:p,...y.slice(oe).map((G,H)=>{let Q=oe+H;return a(D0,{build:w.get(Q)??null,chatBusy:x,ctx:e,game:Q===ae?o:null,isLast:Q===Z,helpers:k.
get(G.key)??null,pickedHelper:k.get(G.key)?.helpers.includes(S)?S:null,latestBuild:Q===ae,live:x&&Q===Z,turnStartedAt:x&&Q===Z?t?.turnStartedAt??null:null,previousModel:xe[Q]??null,onClosePlayer:c,onFrame:d,
onOpenAsset:V,onPlay:l,onSend:u,playerOpen:Q===ae&&i,root:B,stored:r,turn:G},G.key)}),n,...ap(t).map((G,H)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${Ae} reads this when it finishes`}),a("span",{children:G.text})]},`q${H}`)),t?.lost?.length&&!x?a(xK,{chat:t,stored:r},"lost"):null,ae===-1&&
(i||Hn(o))&&y.length&&!x?a("div",{className:"cs-b-her",children:i?a(ei,{onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(es,{game:o,onPlay:l,state:"ready"})}):null,g.tail]})}),
R?f("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(G0,"Transcript");function xK({chat:e,stored:t}){let n=ap(e).length,r=qi();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${Ae} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Ae} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Ae} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:s(
()=>{gb(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(xK,"LostTurnCard");function L0({state:e,mountedGame:t,leave:n},r,o,i){let l=r?.id,{key:c}=We(pr),d=ie(t),u=Te(k=>t.set(k?l:null),[t,l]),{openFor:p,since:m,capture:h}=ie(e),g=ie(m),b=ie(Po),x=b[l],y=x?.fromHistory?x:null;
I(()=>{h()},[h,y]),I(()=>{if(!l||o?.busy||o?.opening)return;let k=e.get(),v=x&&x.seq>(k.seen[l]?.seq??0),S=k.startedChat&&[x?.sessionId,x?.conversationId].some(E=>E===k.startedChat||ln.get(E)===k.startedChat),
B=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;k.since===m&&v&&(S||B)&&e.set({...k,openFor:l,seen:b})},[e,l,b,x,y,m,g,o?.busy,o?.opening]);let A=g!==void 0,w=i&&!o?.busy&&!o?.opening&&
!o?.missing&&!o?.failure;return{playerOpen:!!(A&&w&&l&&p===l&&Hn(r,d===l)),onBound:s(k=>s0(c,l,k),"onBound"),onFrame:u,onPlay:Te(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Po.get()})),"onClosePlayer")}}s(L0,"useInlinePlayer");function F0(e,t,n){let[r]=K(()=>t!==null?t:$e(e,$r(e,"buildSelected"),"new")||"new"),o=t??r;return I(()=>{if(t===null){n(o);return}Be(e,$r(e,"buildSelected"),t)},[e,n,o,t]),o}s(F0,"useBuildSelection");function z0({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onToolsError:c,onSelect:d,pendingGames:u,playerVisit:p,selection:m,unavailable:h}){let g=ie(Le),b=ie(
no),[x,y]=K({bound:{},released:{}}),A=F0(n,m,d),w=ue(()=>r.map(se=>{let we=se.session&&x.released[se.id]!==se.session.storedId?se.session:null,Oe=x.bound[se.id],ke=we?.storedId,de=(!ke||ke===Oe?.replaces?
Oe?.stored:null)??ke??null;return{...se,session:we,title:se.displayTitle||se.title,buildSession:de}}),[r,x.bound,x.released]),C=ue(()=>[...Array.isArray(u)?u:[],...i.filter(se=>!(u??[]).some(we=>we.storedId===
se.storedId))].filter(se=>!w.some(we=>we.buildSession===se.storedId)),[u,i,w]),k=A.startsWith("pending:")?A.slice(8):null,v=k?w.find(se=>se.buildSession===k):null;I(()=>{v&&d(v.id)},[v?.id]),I(()=>{C.
some(se=>g[se.storedId]?.busy===!1)&&l()},[C.map(se=>g[se.storedId]?.busy).join(",")]);let S=v??w.find(se=>se.id===A)??null,B=C.find(se=>se.storedId===k)??null,E=A!=="new"&&!S&&!B,N=o&&E&&!k&&h.includes(
A),R=o&&E&&(k?!g[k]?.busy:!N),z=E&&(!o||!k),M=s(se=>{e&&p.choose(se===A?null:()=>d(se))},"select");I(()=>{R&&M("new")},[R,A]),I(()=>(Vl.set(S?.id??null),()=>Vl.set(null)),[S?.id]);let _=!!(S?.session&&
S.session.thisProfile===!1),P=_?null:S?.buildSession??B?.storedId??null,D=P?g[P]:null,[U,T]=K({}),W=S&&P&&U[S.id]===P?P:null,$=!!(S&&!_&&(!P||W));I(()=>{T(se=>{let we=Object.entries(se).filter(([Oe,ke])=>w.
some(de=>de.id===Oe&&de.buildSession===ke));return we.length===Object.keys(se).length?se:Object.fromEntries(we)})},[w]);let[Y,le,J]=cl(n,A==="new"||$),V=b.has(S?.id),ae=!!(D?.opening||P&&!$&&!D?.runtime&&
!D?.failure&&!D?.missing&&!D?.deleted);I(()=>{P&&D?.runtime&&ub(P,D.runtime)},[P]),I(()=>{!P||D?.runtime||D?.opening||D?.failure||D?.deleted||(S?.session?.storedId===P&&S.session.exists===!1?Fe(P,se=>se.
missing?se:{...se,missing:!0}):sc(P,S?.id))},[P,D?.runtime]),I(()=>{P&&D&&!D.busy&&(D.lastCompleteAt??0)>(D.seenAt??0)&&Fe(P,se=>({...se,seenAt:Date.now()}))},[P,D?.lastCompleteAt,D?.busy]);let oe=L0(
p,S,D,!z&&!_),Z=s(()=>Kt()?(F.notify({kind:"warning",message:sn}),!0):!1,"refuseWhileUpdating"),xe=s(async({idea:se,name:we,plan:Oe})=>{if(Z())return!1;let ke=null;try{ke=await lp(we.trim()||"New game",
Y,J.data,{newGame:!0,onToolsError:c});let de=await zn({action:"start",stored:ke,name:we.trim()||null,plan:Oe}),Ie=await hl(ke,de?.pending?.createdAt);if(!await Wo(ke,se.trim(),se.trim(),[],{mustLand:!0}))
return zn({action:"cancel",stored:ke}).catch(()=>{}),Kt()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let qe={storedId:ke,name:we.trim()||
null,createdAt:Date.now()/1e3};return t(at=>[...at,qe]),p.accept(Ie,()=>d(`pending:${ke}`)),l(),!0}catch(de){return F.notify({kind:"error",message:`Could not start the conversation: ${be(de).message}`}),
ke&&zn({action:"cancel",stored:ke}).catch(()=>{}),!1}},"startGame"),ce=s(async se=>{try{await zn({action:"cancel",stored:se.storedId})}catch(we){F.notify({kind:"error",message:`Could not discard it: ${be(
we).message}`});return}t(we=>we.filter(Oe=>Oe.storedId!==se.storedId)),M("new"),l()},"discard"),G=$?null:P,H=G?D:null,Q=H?.unsettled?null:H?.items??null,ye=x.bound[S?.id],ge=ye&&ye.stored===P?ye.replaces??
S.id:P??S?.id??"",_e=O(null);(!H?.busy||_e.current===null)&&(_e.current=Q);let pe=ue(()=>vc(Nr(_e.current??[])),[_e.current]),te=s(async(se,we=[],Oe=se,ke)=>{if(Z())return!1;let de=p.state.get().capture();
if(!$)return de&&await de,P?Wo(P,se,Oe,we,ke):!1;let{id:Ie,title:qe}=S;if(no.get().has(Ie))return!1;no.set(new Set([...no.get(),Ie]));try{let at=await lp(qe,Y,J.data);return Z()?!1:(await Promise.all(
[zn({action:"bind",game:Ie,stored:at,...W?{replace:W}:{}}),de]),oe.onBound(at),Sx(n,P,S,at),y(Pe=>({...Pe,bound:{...Pe.bound,[Ie]:{stored:at,replaces:P}}})),l(),await Wo(at,se,Oe,we,ke))}catch(at){return F.
notify({kind:"error",message:`Could not start the conversation: ${be(at).message}`}),!1}finally{no.set(new Set([...no.get()].filter(at=>at!==Ie)))}},"send"),ne=s(()=>{S&&P&&D?.missing&&!no.get().has(S.
id)&&T(se=>({...se,[S.id]:P}))},"startOver"),re=s(async se=>{let we=se?.buildSession;if(we){try{await zn({action:"unbind",game:se.id,stored:we})}catch(Oe){F.notify({kind:"error",message:`Could not sto\
p editing ${se.title}: ${be(Oe).message}`});return}ct("session.set_hidden",{session_id:we,hidden:!1}).catch(Oe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",be(Oe).message)),
y(Oe=>{let ke={...Oe.bound};return delete ke[se.id],{...Oe,bound:ke,released:{...Oe.released,[se.id]:we}}}),A===se.id&&M("new"),l()}},"stopEditing"),Re=O({key:"",value:{}}),Ve=ue(()=>{let se={};for(let[
Oe,ke]of Object.entries(g))se[Oe]={busy:!!ke?.busy,waiting:!!ke?.items?.some(de=>(de.kind==="clarify"||de.kind==="approval")&&!de.answered),unread:Oe!==P&&(ke?.lastCompleteAt??0)>(ke?.seenAt??0)};let we=JSON.
stringify(se);return we!==Re.current.key&&(Re.current={key:we,value:se}),Re.current.value},[g,P]),je=S?.title??B?.name??(z?"Build":"New game"),Me=ue(()=>kb(w,C,Ve,A),[w,C,Ve,A]),st=ue(()=>w.filter(se=>!se.
buildSession&&se.id!==A),[w,A]);return I(()=>{if(!e)return;let se=s(we=>{if(!(we.ctrlKey||we.metaKey)||we.altKey||we.shiftKey||!/^[1-9]$/.test(we.key))return;let Oe=Me[Number(we.key)-1];Oe&&(we.preventDefault(),
M(Oe.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Me,e]),{builds:pe,composerKey:ge,discard:ce,draftOptions:J,draftPick:Y,elsewhere:_,entries:Me,
fresh:$,game:S,inlinePlayer:oe,library:st,opening:ae,pendingItem:B,refuseWhileUpdating:Z,select:M,selected:A,send:te,setDraftPick:le,shownChat:H,shownStored:G,startGame:xe,startingGame:V,startOver:ne,
stopEditing:re,stored:P,title:je,unreadable:N,waitingForSelection:z}}s(z0,"useBuildConversation");function U0({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=by(o,`scene:${r}`),l=O(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-Rp(h.canvasWidth),x=((Number(h.y)||0)+
1)*8-h.canvasHeight;Cr(p,lo(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:x*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,x*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(U0,"SceneCanvas");function j0({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(j0,"CoverInGame");var yK=[["½×",.5],["1×",1],["2×",2]];function q0({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(q0,"HintBar");function Zp({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=K(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Zp,"NoteBar");function wK({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(wK,"Scrubber");function W0({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(L,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(L,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(L,{name:"debug-step-over",size:14})}),a(wK,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:yK.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(W0,"PlaybackBar");var Tn={width:160,height:144};function $0({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=O(null),{asset:d}=Lt(e.path,e.version),u=Qo(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return fe(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=Tn.width*l,h.height=Tn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Tn.width,Tn.height,
0,0,Tn.width*l,Tn.height*l),n&&i)){let b=Math.floor((Tn.width-p)/2),x=Math.floor((Tn.height-m)/2);Cr(g,lo(n,r),i,{flip:o?.flip,height:m,left:b*l,scale:l,top:x*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s($0,"OnBackground");function vK({background:e,on:t,onPick:n}){let[r,o]=Zo();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(zp,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(vK,"BackgroundChoice");function H0({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(vK,{background:r,on:r===t,onPick:n},r.key))]})}s(H0,"BackgroundStrip");var kK={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Y0(e,t){let n=O(e);n.current=e,I(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=kK[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Y0,"usePopupKeys");var Qn="On a background";function Lc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Lc,"Segment");function V0({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=Ys(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=K(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=ue(()=>xy(e,e[t],p,h.paths),[e,t,p,h.paths]),x=b.flatMap(
([,Ee])=>Ee),[y,A]=K(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(Ee=>Ee.key===y.key)??x.find(Ee=>Ee.path===y.path)??null,C=y.path,{state:k,asset:v}=Lt(C,h.paths.
has(C)?null:y.version),S=Qo(v?.dataUrl,v),B=o?.lastCompleteAt??0,E=Bc(C,B),N=E?.kind??(v?.sprite?"sprite":v?.kind)??"image",R=N==="sprite"?E?.sprite??null:null,z=ue(()=>Mc(hc(R)),[R]),M=E?.scenes??[],
_=x.filter(Ee=>Ee.kind==="background"),P=N==="sprite"?["Alone",...R&&_.length?[Qn]:[],...M.length?["In game"]:[]]:N==="cover"?["Image","In game"]:N==="background"?["Image",...M.length?["In game"]:[]]:
[],[D,U]=K(null),T=P.includes(D)?D:P[0]??"Image",[W,$]=K(null),[Y,le]=K(null),[J,V]=K(0),[ae,oe]=K(!0),[Z,xe]=K(1),[ce,G]=K("fit"),[H,Q]=K(null),[ye,ge]=K(0),_e=O(null),pe=O(null),te=O(null),ne=Ay(te),
re=z[W]??z.find(Ee=>Ee.name===y.state)??z[yy(z)]??null,Re=Pc(re),Ve=Re.includes(Y)?Y:Re[0]??"",je=Xs(re,Ve),Me=je?.frames??[],st=Me.length?J%Me.length:0,se=(T==="Alone"||T===Qn)&&Me.length>1,we=T==="A\
lone"&&Me.length>1,Oe=E?.palette?.colors??null,ke=_.find(Ee=>Ee.key===H)??_[0]??null,de=M[ye]??M[0]??null,Ie=o?.assetChange?.path===C,qe=!!c,Pe=vy(v,E)&&(qe||!!(d&&up(o))),_t=w?.name??v?.name??Et(C),At=R?.
name||_t,gt=N==="sprite"?[At,z.length>1?re?.name:""].filter(Boolean).join(" "):_t;I(()=>{U(null),G("fit"),V(0),$(null),ge(0),oe(!0)},[C,y.version]),I(()=>V(0),[W,Ve]),I(()=>{if(!se||!ae)return;let Ee=setInterval(
()=>V(li=>(li+1)%Me.length),$s(R?.animSpeed)/Z);return()=>clearInterval(Ee)},[se,ae,Me.length,R?.animSpeed,Z]),fe(()=>{let Ee=r??document.activeElement,li=_e.current;return li?.focus({preventScroll:!0}),
()=>{let ci=document.activeElement;Ee?.isConnected&&(li?.contains(ci)||ci===document.body)&&Ee.focus({preventScroll:!0})}},[r]);let bt=[S?.naturalWidth??0,S?.naturalHeight??0,48];T===Qn?bt=[Tn.width,Tn.
height,48]:T==="In game"&&de?bt=[(Number(de.width)||20)*8,(Number(de.height)||18)*8,48]:je&&(bt=[R.canvasWidth,R.canvasHeight,140]);let Qe=ce==="fit"?Sy(ne,...bt):ce,jt=T!=="In game"||N!=="cover",wn=s(
Ee=>{U(Ee),G("fit")},"showView"),Jn=s(Ee=>A({key:Ee.key,path:Ee.path,version:Ee.version}),"pick"),bo=s(Ee=>Jn(x[(x.indexOf(w)+Ee+x.length)%x.length]),"stepPiece"),ai=s(Ee=>{oe(!1),V((st+Ee+Me.length)%
Me.length)},"stepFrame"),Se=x.length>1&&w;Y0({background:P.includes(Qn)?()=>wn(T===Qn?"Alone":Qn):null,close:u,note:Pe?()=>pe.current?.focus():null,piece:Se?bo:null,play:se?()=>oe(Ee=>!Ee):null,side:we?
ai:Se?bo:null,zoom:jt?Ee=>G(Ee>0?Tc(Qe):_c(Qe)):null},pe);let Ye;k==="loading"||!S&&k!=="none"?Ye=a("span",{className:"cs-b-th lg loading"}):S?T===Qn?Ye=a($0,{animation:je,background:ke,colors:Oe,image:S,
scale:Qe,sprite:R,tiles:Me[st]}):T==="In game"&&N==="cover"?Ye=a(j0,{game:i,image:S}):T==="In game"&&de?Ye=a(U0,{highlight:R?.id??null,refresh:B,scale:Qe,scene:de}):je?Ye=a(Zs,{colors:Oe,flip:je.flip,
image:S,scale:Qe,sprite:R,tiles:Me[st]}):Ye=a(Ey,{image:S,scale:Qe}):Ye=a("p",{className:"cs-small",children:"This picture could not be loaded."});let xo=null;T==="In game"&&N!=="cover"&&M.length>1?xo=
a(Lc,{labels:M.map(Ee=>Ee.name),onPick:ge,value:M.indexOf(de)}):T!=="In game"&&Re.length>1&&(xo=a(Lc,{labels:Re,onPick:s(Ee=>le(Re[Ee]),"onPick"),value:Re.indexOf(Ve)}));let Or=T!=="In game"&&z.length>
1?a(Lc,{className:"cs-v-states",labels:z.map(Ee=>Ee.name||At),onPick:$,value:z.indexOf(re)}):null,ak=s(Ee=>{let{[C]:li,...ci}=l;return c(Ee?{...ci,[C]:{name:_t,text:Ee}}:ci),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:f("div",{"aria-label":gt,"aria-modal":"true",className:"cs-v",onClick:s(Ee=>Ee.stopPropagation(),"onClick"),ref:_e,role:"dialog",tabIndex:-1,children:[f("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:N==="sprite"?`Sprites / ${At}`:wy(N)??gc[N]??"Image"}),a("h2",{className:"cs-v-name",title:C,children:gt}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(L,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Ky,{notes:l,onPick:Jn,sections:b,
selected:w,sprite:R&&z.length?{colors:Oe,direction:Ve,image:S,info:R,onState:$,stateIndex:z.indexOf(re),states:z}:null}),f("div",{className:"cs-v-main",children:[P.length>1||xo||Or?f("div",{className:"\
cs-v-views",children:[P.length>1?a(Lc,{labels:P,onPick:s(Ee=>wn(P[Ee]),"onPick"),value:P.indexOf(T)}):null,Or,a("span",{className:"cs-grow"}),xo]}):null,a(Cy,{dark:T===Qn,frameTag:we?`Frame ${st+1} / ${Me.
length}`:null,onStep:Se?bo:null,scale:Qe,setZoom:G,stageRef:te,working:Ie,zoomable:jt,children:Ye}),T===Qn?a(H0,{backgrounds:_,onPick:s(Ee=>Q(Ee.key),"onPick"),picked:ke}):null,we?a(W0,{frame:st,frames:Me.
length,onFrame:s(Ee=>{oe(!1),V(Ee)},"onFrame"),onPlaying:oe,onSpeed:xe,onStep:ai,playing:ae,speed:Z}):null,qe?a(Zp,{action:"Save note",disabled:!Pe,initial:l[C]?.text??"",inputRef:pe,onSubmit:ak,placeholder:"\
Note on this piece"},C):a(Zp,{action:"Send",disabled:!Pe,inputRef:pe,onSubmit:s(Ee=>!!Ee&&d(Ee,Ee,[{path:C,name:v?.name??Et(C)}]),"onSubmit"),placeholder:"Ask for a change"},C),a(q0,{hints:[Se?["↑ ↓",
"Pieces"]:null,we?["← →","Frames"]:Se?["← →","Pieces"]:null,se?["Space","Play"]:null,jt?["+ −","Zoom"]:null,P.includes(Qn)?["B","Background"]:null,Pe?["N",qe?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(V0,"AssetPopup");function Q0({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,onToolsError:h,playerVisit:g,hardwareOn:b=!1,
backendReady:x=!0,updating:y=!1}){let A=ie(Os),[w,C]=fy(e),[k,v]=K(null),[S,B]=K(null),E=z0({backendReady:x,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onToolsError:h,onSelect:o,
pendingGames:i,playerVisit:g,selection:r,unavailable:p}),{builds:N,composerKey:R,discard:z,draftOptions:M,draftPick:_,elsewhere:P,entries:D,fresh:U,game:T,inlinePlayer:{onClosePlayer:W,onFrame:$,onPlay:Y,
playerOpen:le},library:J,opening:V,pendingItem:ae,refuseWhileUpdating:oe,select:Z,selected:xe,send:ce,setDraftPick:G,shownChat:H,shownStored:Q,startGame:ye,startingGame:ge,startOver:_e,stopEditing:pe,
stored:te,title:ne,unreadable:re,waitingForSelection:Re}=E,[Ve,je]=K(null);I(()=>je(null),[Q,T?.id]);let Me=s((Qe,jt,wn,Jn)=>ce(Qe,wn??[],jt??Qe,Jn),"sendFromTurn"),st=a(Ab,{entries:D,library:J,onRequestSeen:s(
()=>B(null),"onRequestSeen"),request:S,onDiscard:s(Qe=>z(Qe),"onDiscard"),onOpenChat:jn,onSelect:Z,onStop:pe,selected:xe,title:ne}),se=zy({chat:H,ctx:e,game:T,hardwareOn:b,onLibraryChanged:m,onPlay:Y,
pending:ae,playing:le,send:s(Qe=>ce(Qe),"send")}),we=wx(e,!P&&x&&!y?T:null,Q,H?.busy),Oe=xe==="new"?a("header",{className:"cs-b-head",children:st}):f("header",{className:"cs-b-head",children:[st,we.header,
se?se.track:a(yb,{builds:N,chat:H,game:T}),se?null:a("span",{className:"cs-grow"}),T&&!P?a(Hr,{name:"build.gameActions",props:{ctx:e,game:T,busy:!!(y||H?.busy)}}):null,T&&!P?a(wb,{builds:N,busy:!!(H?.
busy||H?.opening||H?.missing||H?.failure||ge||y),game:T,stored:Q,onRestore:s((Qe,jt,wn)=>!oe()&&xb(T.id,Qe,jt,wn,(Jn,bo)=>ce(Jn,[],bo,{mustLand:!0}),m),"onRestore"),onShow:s(Qe=>v({key:Qe,stored:Q}),"\
onShow")},T.id):null,ae&&!H?.busy?a(j,{onClick:s(()=>{z(ae)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),ke=H?.runtime&&H.busy?H.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="\
approval")&&!Qe.answered):null,de=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:V?"Opening the conversation…":`Tell ${Ae} what t\
o make or change in ${ne}.`}),V?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),Ie=u||(re?"Could not read the selected game.":null),qe=Ie?a("p",{className:"\
cs-error cs-b-library-error",role:"alert",children:Ie},"library-error"):null,at;Re?at=Ie?null:a("div",{className:"cs-b-empty",children:a(rt,{quiet:!0,children:"Reading your games…"})}):P?at=a("div",
{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${T.session.profileName?`“${T.session.profileName}”`:"other"} Hermes profile. Switch to \
that profile to keep working on it here.`})}):H?.missing?at=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game i\
tself is fine."}),T?a(j,{disabled:ge,onClick:_e,size:"sm",children:"Start a new conversation"}):null]}):H?.failure?at=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Co\
uld not open this conversation: ${H.failure}`}),a(j,{onClick:s(()=>{aa(Q)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!H?.items?.length||H.unsettled)&&!H?.busy?at=a("div",{className:"\
cs-b-tx",children:f("div",{className:"cs-b-col",children:[de,we.inline,(le||Hn(T))&&!V?a("div",{className:"cs-b-her",children:le?a(ei,{ctx:e,game:T,onSend:Me,note:null,onClose:W,onFrame:$,stored:Q},`p\
layer:${T.id}`):a(es,{game:T,onPlay:Y,state:"ready"})}):null]})}):at=a(G0,{chat:H,contributions:we.inline,ctx:e,empty:de,game:T,onClosePlayer:W,onFrame:$,onPlay:Y,onSend:Me,focusTurn:k?.stored===Q?k:null,
onFocusHandled:v,playerOpen:le,stored:Q},Q??"none");let Pe=!!(_.model&&!M.isFetching),_t=!x||y||ge||P||H?.missing||H?.failure||H?.deleted,At=!Re&&a(Px,{busy:!!H?.busy,game:T,disabled:!!(_t||H?.opening||
!U&&!H?.runtime),awaitingModel:U&&!Pe,draftOnly:!!(!_t&&Q&&V&&T?.session?.exists!==!1),onSend:ce,onStop:s(()=>{cp(Q)},"onStop"),picker:P||H?.missing?null:U?a(Tp,{ctx:e,disabled:ge||y,onPick:G,options:M,
pick:_}):Q?a(Dx,{chat:H,ctx:e,disabled:!H?.runtime,stored:Q}):null,placeholder:y?"hermretro is updating. You can send again in a moment.":ge?"Starting the conversation…":H?.busy?`Reply to ${Ae}…`:
se?.placeholder??`Tell ${Ae} what to change in ${ne}…`,status:H?a(g0,{chat:{...H,stored:Q},onStop:s(()=>{cp(Q)},"onStop")}):null,ask:ke&&Q?a(h0,{item:ke,stored:Q},ke.requestId??"prompt"):se?.ask??null,
review:se?.review??null,stored:Q,ctx:e,conversation:te},`composer:${R}`),gt=xe==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Wr,{id:"platformer"},"level"),Oe,qe,a(kl,{ctx:e,draftFocus:t,
onStart:ye,modelReady:Pe,options:M,updating:y,picker:a(Tp,{ctx:e,onPick:G,options:M,pick:_,up:!1})},"new"),a(Eb,{entries:D,onAll:s(Qe=>B(jt=>({view:Qe,seq:(jt?.seq??0)+1})),"onAll"),onSelect:Z,others:J},
"shelf")]}):f("div",{className:"cs-b-chat",children:[Oe,qe,f("div",{className:"cs-b-body",children:[...se?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Vs.Provider,
{value:se.view,children:a(yc.Provider,{value:se.quiet,children:at})},"body"),At]},"main"),se.sheet]},"plan")]:[at,At],Ve?a(V0,{...Ve,chat:H,game:T,notes:se?.notes,onClose:s(()=>je(null),"onClose"),onNotes:se?.
onNotes,onSend:Q?(...Qe)=>bb(Q,...Qe):null},"popup"):null]})]}),bt=xe!=="new"&&H&&A?.stored===Q?a(gy,{chat:H,onWidth:C,picked:A,stored:Q,width:w},`helper:${Q}:${A.key}`):null;return a(rn.Provider,{value:m0(
T,H?.items??[]),children:a(Xo.Provider,{value:je,children:f("div",{className:"cs-b","data-helper":bt?"true":void 0,style:bt?my(w):void 0,children:[gt,bt]})})})}s(Q0,"BuildPage");function J0({status:e}){let t=e.data?.profile,[n,r]=K(!1),[o,i]=K(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Wu(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Sn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(rt,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(rt,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(J0,"StudioNeeded");function X0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(X0,"blockRetainedControls");function AK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&cu(e)||X0(e)}s(AK,"blockRetainedKeys");function Z0({shell:e}){if(!e.preparing)return a(SK,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Wr,{id:"platformer"}),a(kl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Z0,"Build");function SK({shell:e}){let t=ue(()=>e.gameList.filter(o=>!Dt(o)),[e.gameList]);if(!e.retainingBuild&&!lt()&&!e.ambientStudio)return a(
J0,{status:e.status},"studio-needed");let n=a(Q0,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onToolsError:e.refresh,onSelect:e.selectBuild,
pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updat\
ing"},"build"),r=e.retainingBuild?X0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?AK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(SK,"ConnectedBuild");var Ea=new Map,po=null,EK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function ef(){po=null;let e=[...Ea];Ea.clear();
for(let[t,n]of e){Fe(t,o=>n.reduce(fb,o));let r=Le.get()[t];r&&!r.busy&&r.heldPick&&wr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&Fs(t)}}s(ef,"flushChat\
Events");function CK(e,t){let n=Ea.get(e);if(n?n.push(t):Ea.set(e,[t]),!EK.has(t.type)){po&&po.cancel(),ef();return}if(!po)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(ef);po={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(ef,50);po={cancel:s(()=>clearTimeout(o),"cancel")}}}s(CK,"queueChatEvent");var KK=un();
function ew(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;mb();let n=KK(e,()=>{hb(),po?.cancel(),po=null,Ea.clear(),Qg()});if(t)for(let r of Yg)n.add(t(r,
o=>{if(!n.active())return;let i=ln.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){aa(i);return}CK(i,o)}}))}s(ew,"watchBuildChats");var tw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-it\
ems:center;
appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:6px;max-width:100%;min-width:0;paddi\
ng:4px
8px 4px 5px;transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-mp-chip:hover,.cs-b-mp-chip.open{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-mp-chip.open\
{
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-mp-chip:disabled{cursor:default;opacity:.55}.cs-b-mp-chip.warn{color:var(--ui-yellow)}.cs-b-mp-name{overflow:hidden;text-overflow:ellipsis}.\
cs-b-mp-dot{
color:var(--ui-text-quaternary)}.cs-b-mp-next{border:1px solid color-mix(in srgb,var(--ui-accent) 50%,transparent);border-radius:4px;color:var(--ui-accent);font-size:10px;line-height:15px;padding:0 5p\
x}
.cs-b-mp-mark{align-items:center;background:color-mix(in srgb,var(--ui-accent) 22%,var(--ui-bg-quaternary));border-radius:4px;color:var(--ui-text-primary);display:inline-flex;flex:none;font:800 9px/1 \
var(--dt-font-sans,
inherit);height:16px;justify-content:center;width:16px}.cs-b-logo{align-items:center;background:none;display:inline-flex;justify-content:center}.cs-b-logo img{display:block;max-height:100%;max-width:1\
00%;
object-fit:contain}.cs-b-logo.plate{background:var(--ui-text-primary);border-radius:4px;padding:2px}.cs-b-mp-pmark{display:inline-flex}.cs-b-mp-pmark.cs-b-logo{height:18px;width:18px}.cs-b-mp-glyph.cs\
-b-logo{
height:14px}.cs-b-mp-bolt{align-items:center;color:var(--ui-yellow);display:inline-flex;flex:none}.cs-b-mp-pop{animation:cs-b-in .14s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--u\
i-bg-secondary)),var(--ui-bg-editor);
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,nw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var NK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",rw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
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
h3{font:400 20px/1.1 ${Ue};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${Ue};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${Ue};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${Ue};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${Ue};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-template-columns:150px minmax(0,1fr);height:420px}.cs-b\
-pm-rail{
border-right:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;back\
ground:none;
border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary\
)}
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${ee};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${ee};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{\

padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${NK};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${ee};font-style:norma\
l;
letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5p\
x;
width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);display:grid;gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-p\
m-set,
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Ue}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var ow=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
10px ${ee};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-h\
eight:1.45;
margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;fle\
x-direction:column;
gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${ee};height:18px\
;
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,sw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${Ue};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var iw=50,aw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${iw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
font:10.5px/20px ${ee};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-\
direction:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${ee}}.cs-b-sai\
d{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${ee}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space\
:normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${ee};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,lw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,cw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
rap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,dw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${iw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var uw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",pw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${ee};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ue};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${uw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ue};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${uw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function fw({game:e,prompt:t}){if(Dt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Ds(n?e.session.storedId:"",t)}s(fw,"coverRequested");var mw={id:"build",label:"Build",
Page:Z0,pad:"build",css:[Yh,aw,pw,ow,lw,tw,cw,Vh,nw,Qh,dw,rw,sw,Jh],register:s(e=>{ew(e),rg(e),Gd(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":fw,"games.chatPromptRequested":fw,"emulator.presented":s(e=>Qd(e),"emulator.presented"),"games.removed":s(e=>Jg(e?.deleted),"games.removed")}};function BK({game:e,open:t}){let n=ve({queryKey:[q,"captures",e?.id??null],queryFn:s(()=>Pt(Am,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Di,{children:Je(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(Di,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(BK,"Captures");function Fc({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Ct;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Mt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Dt(t)?null:a(Cs,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Mt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Mt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a(BK,{game:t,
open:u&&i},"caps")]}s(Fc,"EmulatorBar");function zc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(zc,"OverPlayer");var Uc="",tf=new WeakMap,hw="hermretro-page-style";function gw(e){Uc=e}s(gw,"installPageStyles");function jc(){return fe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=tf.get(e);
if(!t){let n=e.getElementById(hw);n||(n=e.createElement("style"),n.id=hw,e.head.appendChild(n)),t={count:0,node:n},tf.set(e,t)}return t.node.textContent!==Uc&&(t.node.textContent=Uc),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),tf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Uc}):null}s(jc,"PageStyle");var bw=me(!0),Rr=me(0),Ca=me({}),qc=me({}),ri=new Map,Wc=new Set,nf=s(e=>`side:${e}`,"sideSurface"),xw=s(e=>`${q}.emulator.${e}`,"sideKey");var $c=s((e,t)=>qc.set({...qc.get(),[e]:t}),"wait");function Hc(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=xw(t.id),r=nf(t.id),o=document.documentElement.dataset.shell==="portal";o?
$c(t.id,!0):Tt(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(MK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{ri.delete(t.id),$c(t.id,!1),fn(r)},"onClose")});return ri.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return $c(t.id,!1),fn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Hc,"openSideEmulator");function RK(e){let[t,n]=K(typeof ResizeObserver!=
"function");return I(()=>St(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(RK,"useOnScreen");function MK({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Ct,i=nf(r),l=ie(Ot),c=ie(Rr),[d]=K(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):bw),u=O(null),p=RK(u),m=ie(d)!==!1&&p,h=!!ie(qc)[r],g=l===i,b=g&&m&&!o;I(()=>{m&&(h||l===null)&&($c(r,!1),Tt(i))},[l,m,h]),I(()=>()=>fn(i),[]);let x=ve({
queryKey:[q,"gameBuildStatus","side",r],queryFn:s(()=>Ki(Pt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=O({checking:b,tick:c}),A=x.data?.code==="NO_GAME";I(()=>fs("game\
s.removed",V=>V?.id===r&&void x.refetch?.()),[r]),I(()=>{A&&!x.isError&&!x.isFetching&&ri.get(r)?.()},[A,x.isError,x.isFetching]),I(()=>{let V=y.current;y.current={checking:b,tick:c},b&&(!V.checking||
c!==V.tick)&&x.refetch?.({cancelRefetch:V.checking})},[b,c]);let w=o?yo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[C,k]=K(0),[v,S]=K(null),[B,E]=K(!1),N=ie(Ca)[r]??null,R=O(N?.seq??
0),[z,M]=K(null);I(()=>{let V=N?.seq??0;V!==R.current&&(R.current=V,S(null),k(ae=>ae+1))},[N?.seq]);let _=N?.note&&z!==N.seq?N.note:null,{player:P,opened:D}=Do({scope:"side",id:r,reload:C,game:x.data?.
game,queryFn:s(async()=>(await Wt(In,{id:r},3e4)).data,"queryFn"),enabled:g}),U=O(null),T=O(null),W=x.isError?null:Io(x.data?.game,P.data),$=!!(g&&W&&v!==W),Y=g&&P.data?.url?`${D}:${P.data.url}`:null,
le=On({ctx:e,frameKey:Y,frameRef:U,onAnnotate:s(V=>Ni(e,w,V),"onAnnotate"),scopeRef:u,visible:g&&m}),J=!!x.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(jc,{},"style"),...g?[a(Fc,{capturesOpen:B,ctx:e,focused:le.focused,game:w,hardwareOn:J,onAsk:s(()=>Bi(e,w,le.snap),"onAsk"),onFull:s(()=>{T.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>E(V=>!V),"onToggleCaptures"),player:P},"bar"),_?f("div",{className:"cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:_}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>M(N.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},
"note"):null,a(En,{game:w,onRefresh:s(()=>k(V=>V+1),"onRefresh"),player:P,refreshing:P.isFetching},"notice"),a(Cn,{ctx:e,frameKey:Y,frameRef:U,game:w,player:P,ready:le.frame.ready,stageRef:T,visible:!0,
over:a(zc,{game:w,onLater:s(()=>S(W),"onLater"),onReload:s(()=>k(V=>V+1),"onReload"),rebuilt:$},"over")},"player")]:[a(ur,{onBring:s(()=>Tt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(MK,
"SideEmulator");function yw({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&Hc(e,t)&&document.documentElement.dataset.shell==="portal"&&ws("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(yw,"SideEmulatorRow");function PK(e){let t=e?.name==="tool_call"?Mn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ta||e.error)return null;let n=Un(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(PK,"presentedGame");function ww(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
Wc.has(u))return!1;Wc.add(u);let p=Ca.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Ca.set(
{...p,[t]:h}),Zn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Rr.set(Rr.get()+1),i||tp()===t?!1:Hc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(ww,"presentGame");
var TK=un();function vw(e){let t=TK(e,()=>{Wc.clear();for(let l of[...ri.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Mn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Gg.has(u))Rr.set(Rr.get()+1);else if(u===ta){let p=PK(c);p&&ww(e,p,{fromBuild:p.buildConversation===!0||oa(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Rr.set(Rr.get()+1);let u,p=o;try{u=(await Wt($a,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||oa(b.sessionId)||oa(b.conversationId);ww(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(vw,"watchBuilds");function kw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=We(pr);return[a(Fc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(En,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(kw,"Emulator");function Aw({shell:e}){let{player:t}=e;return a(zc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(Aw,"EmulatorOverPlayer");var Sw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function _K({shell:e,canMovePlayer:t}){return a(yw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(_K,"BelowPlayer");function IK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(IK,"EmulatorBadge");var Ew={id:"emulator",label:"Emulator",Page:kw,Badge:IK,pad:"flush",BelowPlayer:_K,OverPlayer:Aw,css:[Sw],register:vw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Na={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},fo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function ns(e){if(!fo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(ns,"d\
uration");var Ba=s(e=>fo(e)?`$${e.toFixed(2)}`:"—","usd"),Nt=s(e=>fo(e)?e.toLocaleString("en-US"):"—","count");function Yc(e){return fo(e)?e<1e4?Nt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Yc,"compact");function Vt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(Vt,"batchTitle");var of={gbdk:"GBDK",gbstudio:"GB Studio"},Mr=s(e=>fo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Yt=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:ns},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Ba},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Nt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Nt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Nt}],Ka=s((e,t)=>fo(e.of(t))?e.of(t):null,"reported"),rf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Vc=s(e=>rf(e)===0,"isRanked");
function sf(e,t){let n=t.filter(r=>Vc(r)&&Ka(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(sf,"best");function Cw(e,t,n){let r=Math.max(0,...n.map(i=>Ka(e,i)??0)),o=Ka(e,t);
return o===null||r===0?0:o/r}s(Cw,"share");function Kw(e,t,n){let r=s(o=>Ka(t,o),"value");return[...e].sort((o,i)=>rf(o)-rf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(Kw,"boardOrder");
var Nw=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:fo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Bw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ka(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Yt[0]),usd:n(Yt[1])}}s(Bw,"totals");var DK=[{label:"\
Fastest",metric:Yt[0]},{label:"Cheapest to finish",metric:Yt[1]},{label:"Fewest mistakes",metric:Yt[3]}],Rw=s(e=>DK.map(({label:t,metric:n})=>({label:t,run:sf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Mw(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(fo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(Mw,"toolRows");function Qt({call:e,store:t,reread:n}){let[r,o]=K(!1),[i,l]=K(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(Qt,"useStoreChange");function af({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ve({enabled:o,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(im,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(af,"useCover");function Qc(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>ht(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Qc,"run\
Labels");function oi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=af({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a($t,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Na[r.state]:"No game"})}s(oi,"RunCart");function si({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(tn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(si,"RunName");var Jc=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Na[e.state]??e.state}),"RunState");var OK=5,Pw=212,GK=40,LK=6,FK=s(e=>Math.max(0,Math.min(LK,Math.floor((e+GK)/Pw)-1)),"stacksThatFit");function Tw(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Na.stopped:`${t} of ${e.runs.length} finished`}}s(Tw,"batchState");function _w({batch:e}){let{state:t,told:n}=Tw(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(_w,"BatchState");function Iw({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=af({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=ht(r.model);return a($t,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(Iw,"StripCart");function Dw({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=_i(),d=Vt(n),u=Mr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(Iw,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(_w,{batch:n})]})}s(Dw,"BatchRow");function zK({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=_i(),l=Vt(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,OK).map(c=>a(Iw,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Mr(n)}, ${Tw(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(_w,{batch:n})]})]})}
s(zK,"BatchStack");function Ow({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=O(null),[l,c]=K(5*Pw);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),St(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,FK(l)).map(d=>a(zK,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(Ow,"BatchShelf");var UK=8;function lf({target:e,store:t,reread:n,onDeleted:r}){let o=Qt({call:e.call,store:t,reread:n}),[i,l]=K(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(om,{batches:u});p&&r(p.deleted)},
"remove"),d=a(ft,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(mt,{children:[a(dt,{children:a(ut,{children:`Delete ${i.title}?`})}),a(Rt,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(lf,"useDeleteBatches");function Gw({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=K(null),p=(d??
[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),m=s(x=>u(p.includes(x)?p.filter(y=>y!==x):[...p,x]),"tick"),h=lf({target:e,store:t,reread:n,onDeleted:s(x=>{u(y=>y?.filter(A=>!x.includes(A))??null),
c(x)},"onDeleted")}),g=s(()=>{let x=p.length===1?r.find(y=>y.id===p[0]):null;h.ask(p,x?Vt(x):`${p.length} batches`)},"askDelete"),b=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>UK,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(Dw,{batch:x,onOpen:s(()=>i(x.id),"onOpen"),
onTick:d?()=>m(x.id):null,store:t,target:e,ticked:p.includes(x.id)},x.id))}),h.dialog]})}s(Gw,"AllBatches");var cf="benchmark",jK=2e4,qK=3e3,Lw=s(e=>Tt(cf,e),"takePlayer"),Ra=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function Fw({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=ie(Ot)===cf,[d,u]=K(0),[p,m]=K(null),h=O(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};I(()=>()=>fn(cf),[]);
let b=O(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=K({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};I(()=>{let E=c;return E&&t.call(um,{store:n,batch:r.id,run:o.folder}).then(N=>({data:N?.
ok?N:{error:N?.error||"This game could not be played."}}),N=>({isError:!0,error:N})).then(N=>E&&y({attempt:d,...N})),()=>{E=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,k=On({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=s(()=>u(E=>E+1),"again"),S=O({heard:!1,wait:null});I(()=>{let E=S.current={heard:!1,wait:null},N=s(R=>{h.current&&R.source===h.current.contentWindow&&R.data?.cs===
Gt.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",N),()=>{window.removeEventListener("message",N),clearTimeout(E.wait)}},[w]);let B=s(()=>{let E=S.current,N=s(()=>{E.heard||
m(w),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?N():E.wait=setTimeout(N,qK)},"onLoad");return I(()=>{if(!w||k)return;let E=setTimeout(()=>m(w),jK);return()=>clearTimeout(E)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(En,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),w&&p===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Ra,{onClick:v})]})}):a(Cn,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:B,player:A,ready:k,visible:!0})]})}s(Fw,"PlayView");var WK=[1,2,3,4,5];function Xc({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=Qt({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(mm,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:WK.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(Xc,"Stars");var zw=s(e=>e.stopPropagation(),"keep"),$K={key:"time",down:!1};function HK({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Cw(e,t,n)*100)}%`}})})]})}s(HK,"Measure");function YK({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Yt.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(YK,"Head");function VK({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:zw,role:"cell",children:!i&&r.result?a(Xc,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:zw,role:"cell",children:r.game?.playable?a(Ra,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(VK,"After");function Uw({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=$K,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let b=Yt.
find(w=>w.key===d.key),x=c?r:Kw(r,b,d.down),y=new Map(Yt.map(w=>[w.key,c?null:sf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(YK,{onSort:s(w=>u({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,C)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:s(()=>p(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Vc(w)?C+1:""}),a("span",{role:"cell",children:a(oi,{batch:n.id,label:o.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(si,{catalog:i,label:o.
get(w.folder),marks:l,run:w}),a(Jc,{run:w})]}),...Yt.map(k=>a(HK,{metric:k,off:!c&&!Vc(w),run:w,runs:r,top:y.get(k.key)===w},k.key)),a(VK,{batch:n,label:o.get(w.folder),onPlay:m,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}s(Uw,"Board");var jw="Other",qw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|work_\w+|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],QK=s(e=>qw.find(([,t])=>t.test(e))?.[0]??jw,"kindOf"),JK=s(e=>e.reduce((t,n)=>t+n,0),"total");function Ww(e){let t=Mw(e);return[...qw.map(([n])=>n),jw].map(n=>({name:n,tools:t.
filter(r=>QK(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>JK(n.tools.map(i=>i.counts[o])))}))}s(Ww,"toolKinds");var XK=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function ZK({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:XK(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(ZK,"kindRows");function $w({runs:e,labels:t,open:n=[],onOpen:r}){let o=Ww(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>ZK({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s($w,"ToolTable");function eN({target:e,store:t,batch:n,labels:r,onRun:o}){let i=Rw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(oi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(eN,"Verdicts");
function tN({batch:e,runs:t}){let n=Bw(t),r=e.effort?sr.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",ns(n.seconds)],["Cost",
Ba(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(tN,"Asked");function Hw({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:x,again:y}){let A=Qt(
{call:t.call,store:n,reread:x}),w=lf({target:t,store:n,reread:x,onDeleted:m}),C=A.busy||w.busy,k=A.problem||w.problem,v=r.state==="running",S=An(v),{runs:B}=r,E=B.filter(_=>!["waiting","running"].includes(
_.state)).length,N=v?B.map(_=>Nw(_,S)):B,R=s(async()=>{await A.ask(gm,{batch:r.id}),b()},"stop"),z=s(async()=>{let _=await A.ask(am,{batch:r.id});_&&await nn(e,_.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),M=s(async()=>{let _=await A.ask(qa,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:B.
map(({provider:P,model:D})=>({provider:P,model:D})),effort:r.effort,turns:r.turns});_?y.started(_.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Vt(
r)}),a("span",{className:"cs-bm-note",children:Mr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(E+1,B.length)}\
 of ${B.length}`:r.state}),v?a(j,{disabled:C,onClick:R,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:C,onClick:z,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:C,
onClick:s(()=>w.ask([r.id],Vt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:C||y.off,onClick:M,size:"sm",variant:"default",children:"Run again"})]})]}),a(tN,{batch:r,
runs:N})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(eN,{batch:r,labels:o,onRun:g,store:n,target:t}),a(Uw,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(_=>u(
{sort:_}),"onSort"),refresh:b,reread:x,running:v,runs:N,sort:c.sort,store:n,target:t}),v?null:a($w,{labels:o,onOpen:s(_=>u({open:_}),"onOpen"),open:c.open,runs:B}),w.dialog]})}s(Hw,"BatchView");var nN="custom";function Zc(e){let t=ve({...Ai(Ge(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ue(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==nN&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(Zc,"useCatalog");var Vw=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Qw=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function rN(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Yt.map(c=>[c.key,
Vw(l.map(c.of).filter(Qw))])),rating:Vw(i.map(c=>c.rating).filter(Qw))}})}s(rN,"modelRows");var oN=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Jw({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ve({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(sm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ue(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=ue(()=>rN(c??[]),[c]),u=ue(()=>Qc([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:Vt(h)}),a("span",{className:"cs-bm-note",children:Mr(h)}),a("span",{className:"cs-bm-note",children:of[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Yt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(si,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:of[h.kind]},"kind")]})}),a("td",{children:`${Nt(h.finished)} of ${Nt(
h.runs)}`}),...Yt.map(g=>a("td",{className:oN(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(rt,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Jw,"CompareVie\
w");var Xw=s((e,t)=>e.map((n,r)=>a(xn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Zw({items:e,running:t}){let n=Nr(e);return n.flatMap((r,o)=>{let i=ya(r,null),l=t&&
o===n.length-1;return[...Xw(i.intro,`i${r.key}`),i.entries.length||l?a(Sa,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Xw(i.outro,`o${r.key}`)]})}s(Zw,"SimpleChat");var sN=6,iN=600,aN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,df=s(e=>e<10?`${e.toFixed(1)} s`:ns(e),"stepSeconds");function lN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(lN,"sentCode");function cN(e){let t=Un(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(cN,"returnedCode");function dN(e){let t=e.split(aN);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(dN,"colored");function ev({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=K(!1),c=e.split(`
`,sN).join(`
`).slice(0,iN),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?dN(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(ev,"Clamped");var tv=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),nv=Gr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=K(null),m=u??{args:t,returned:n},h=lN(e,m.args),g=ue(()=>typeof m.returned=="string"&&m.returned?cN(m.returned):null,
[m.returned]),b=o&&!u?async()=>{let x=await o();return p(x),!!x}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ss,{since:c})]}):typeof d=="number"?a("span",{children:`took ${df(d)}`}):null,g?a("span",{children:`returned ${Yc(r??n.length)} characters`}):null]}),a(tv,
{label:"Sent",children:h?a(ev,{code:h,held:i&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(tv,{label:"Returned",children:a(ev,{bad:l==="failed",code:g,more:b})}):null]})});var uN=[];function pN(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ts,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(Jo,{assets:uN,named:!0,tool:e}),a(nv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(pN,"stepView");function fN(e){return a(ts,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${df(e.took)}`}):null]})},`call${e.number}`)}s(fN,"callView");function mN(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>pN(o,n,r)):e.kind==="call"?fN(e):e.kind==="thought"||e.
kind==="assistant"?a(ts,{at:e.at,since:n,children:a(Gc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(mN,"itemView");function rv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>mN(o,i,n,r))})})}s(rv,"TechnicalChat");var hN=2e3,gN=200,bN=32e3,xN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function yN(e){let{message:t,notLoaded:n}=be(e);return n||e?.code===4007||xN.test(t.trim())}s(yN,"ref\
used");function wN(e,t,n){let[r,o]=K([]),[i,l]=K(!1),c=O(e.call),d=O({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:gN,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let y=x?.rows??[];u.rows=x?.reset?[...y]:[...u.rows,...y],u.cursor=x?.next_cursor??u.cursor,o(u.rows),h=0,b=!y.length||!x?.next_cursor}}catch(x){
if(p)return;if(yN(x)){l(!0);return}h+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(hN*2**h,bN)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(wN,"useChatRows");var ov=[["s\
imple","Simple"],["technical","Technical"]],vN=ov.map(([e])=>e);function sv({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=wN(e,t,n),d=ue(()=>vr(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=K("simple"),h=O(null),g=O(!0);return fe(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:ov.map(([b,x],y)=>a("button",{...Wi(vN,p,y,m,!1),"aria-checked":b===p,onClick:s(
()=>m(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(Zw,{items:d,running:n}):a(rv,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(sv,"LiveChat");async function kN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(vd,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(kN,"readStored");function iv({target:e,store:t,batch:n,run:r}){
let o=O(e.call);o.current=e.call;let i=ue(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>kN(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ue(()=>c?vr(c.messages,!1,null,!0,!0):null,[c]),u=Te(async p=>{let m=await o.current(vd,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:Mn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(iv,"useStoredChat");function AN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(AN,"clockAt");var SN=s(e=>Ft({name:e})[1],"words");function av({target:e,store:t,batch:n,run:r}){let o=ve({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(ym,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(av,"useTimeline");function lv({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:AN(t.at)}),a("span",{children:SN(t.tool)}),t.calls>1?a("small",{children:`×${Nt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Nt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Nt(e.more)} more`}):null]}):null}s(lv,"Timeline");var EN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],cv=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Nt(n)]),"byUse"),rs=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function uf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(uf,"List");function CN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(rs,{label:"Time",value:ns(t)}),a(rs,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ba(e.cost?.usd)}),a(rs,{label:"Model calls",value:Nt(e.calls)}),a(rs,{label:"Tool calls",value:Nt(e.tool_calls)}),a(rs,{bad:e.tool_errors>0,label:"Mistakes",value:Nt(e.tool_errors)}),a(rs,
{label:"Builds",value:Nt(e.builds)}),e.kind?a(rs,{label:"Made with",value:xl[e.kind]}):null]})}s(CN,"Facts");function dv({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=Ge(),h=Qt({call:e.call,store:t,reread:p}),g=av({target:e,store:t,batch:n.id,run:r}),b=iv({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,w=An(y),C=s(
async()=>{await h.ask(lm,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[q,"games"]}),u())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=cv(A?.tools),
S=cv(g?.errors),B=a(lv,{data:g}),E=[r.game?.playable?a(Ra,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:C,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>jn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Vt(n)} · ${Mr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(oi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(si,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Jc,{run:r}),x?a(Xc,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(CN,{numbers:A,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(sv,{
fallback:B,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):B,f("aside",{className:"cs-bm-side",children:[A?a(uf,{label:"Tokens",rows:EN.map(([N,R])=>[N,Yc(A.tokens?.[R])])}):
null,v.length?a(uf,{label:"Tools",rows:v}):null,S.length?a(uf,{label:"Mistakes",rows:S}):null]})]})]})}s(dv,"RunView");var KN=600,NN=new Set(["STORE_CHANGED","FLAG_OFF"]),Ma={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},uv=s(e=>Object.keys(Ma).find(t=>Ma[t].fields.includes(e)),"groupOf"),BN={prompt:null,text:"",models:[],
effort:"high"},pf=new Map;function RN(e,t){let n=new Set,r=new Set,o={...BN,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,b=0,x=0,y=null,A=s(()=>{l=
{...o,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=s(v=>{let S=JSON.stringify(o.models);for(let[B,{fields:E}]of Object.entries(Ma))r.has(B)||(o={...o,...Object.fromEntries(E.filter(N=>N in v).
map(N=>[N,v[N]]))});g+=JSON.stringify(o.models)===S?0:1},"refresh");async function C(){if(p){m=!0;return}if(u||!c||!r.size)return;let v=[...r],S=Object.fromEntries(v.flatMap(N=>Ma[N].fields.map(R=>[R,
o[R]]))),B=[];r.clear(),p=!0,m=!1;try{let N=await c(xm,{store:e,...S});if(N?.ok){i=null,B=v.filter(z=>!Ma[z].kept(N.setup,S));let R=g;w(Object.fromEntries(Object.entries(N.setup).filter(([z])=>!v.includes(
uv(z))))),b=g===R?b:Date.now()}else B=v,NN.has(N?.code)?(u=!0,d()):i=N?.error||"The benchmark could not be saved.";A()}catch{B=v}finally{p=!1,x=Date.now()}let E=r.size>0||m;B.forEach(N=>r.add(N)),E&&C()}
s(C,"send");let k=s(()=>{clearTimeout(y),y=setTimeout(()=>{C()},KN)},"later");return{get:s(()=>l,"get"),listen:s(v=>(n.add(v),()=>n.delete(v)),"listen"),change:s(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(S=>r.add(uv(S))),o={...o,...v},A(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(y),C()},"flush"),reach:s((v,S)=>{c=v,d=S},"reach"),answered:s((v,S)=>{u=!1,!p&&S>x&&(w(v),
A()),r.size&&k()},"answered")}}s(RN,"makeDraft");function pv(e,t){let n=JSON.stringify([e,t.store]);return pf.has(n)||pf.set(n,RN(t.store,t.setup)),pf.get(n)}s(pv,"draftFor");var MN=80;function ff({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(L,{name:"check",size:13}):null},"tick"),r]})}s(ff,"MenuChoice");function fv({effort:e,onChange:t}){let n=Ku(),r=sr.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Nu,role:"menu",children:sr.map(([i,l])=>a(ff,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(fv,"EffortMenu");function ed({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=Ku(),[g,b]=K(
null),x=`${e[0].toUpperCase()}${e.slice(1)}`,y=`Unsaved ${e}`,A=i||c;I(()=>{h.open||(b(null),m())},[h.open]);let w=s(async B=>{let E=h.opening(),N=await B;E()?N&&h.close():m()},"answered"),C=s((B,E)=>{
w(u(B,E))},"save"),k=s(B=>{h.close(),d(B)},"choose"),v=s((B,E,N)=>f("button",{disabled:E,onClick:N,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),B]},B),"action"),S=g===
null?[n?v("Save changes",A||!r||!o,()=>C(n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{w(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x}\
 name`,autoFocus:!0,maxLength:MN,onChange:s(B=>b(B.target.value),"onChange"),onKeyDown:s(B=>{B.key==="Enter"&&g.trim()&&!A&&C(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(j,{disabled:A||!g.
trim(),onClick:s(()=>C(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??y}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(L,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:Nu,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(B=>a(ff,{disabled:A,on:B.id===n?.id,onClick:s(()=>k(B.id),"onClick"),children:B.name},B.
id)),a(ff,{disabled:A,on:!n,onClick:s(()=>k(null),"onClick"),children:y},"none")]},"choices"),a("hr",{},"rule"),S,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
ed,"SavedMenu");var mv=24,PN=6,gv=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),hv=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function TN({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=yi(e),d=O(null),{providers:u}=t,
p=ue(()=>Fr(u),[u]),m=ue(()=>new Set(n.map(g=>lr(g.provider,g.model))),[n]),h=wi(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(vi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?xs(()=>{}):null,onStar:c,picked:s(g=>m.has(lr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(TN,"ModelPanel");function _N({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=ht(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(gv,{}):a(tn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}s(_N,"ModelChip");function bv({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=Qt({call:l,store:n.store,reread:c}),[h,g]=K(!1),b=O(null),[x,y]=K(null),A=n.lineups!==null&&n.asked>=o.alone,w=A?u.find(R=>x?R.id===x.id:hv(R.models,
p))??null:null;I(()=>{y(null),n.asked<o.alone&&c()},[o.taken]);let C=ue(()=>Fr(i.providers),[i.providers]),k=s(R=>{let z=p.filter(M=>M.provider!==R.provider||M.model!==R.model);(z.length<p.length||p.length<
mv)&&(y({id:w?.id??null}),r.change({models:z.length<p.length?z:[...p,R]}))},"toggle"),v=s(async(R,z)=>{let M=await m.ask(dm,{id:z,name:R,models:p});return M&&(d({lineups:M.lineups}),y({id:M.lineup})),
!!M},"save"),S=s(async()=>{let R=await m.ask(cm,{id:w.id});return R&&(d({lineups:R.lineups}),y({id:null})),!!R},"remove"),B=s(R=>{let z=u.find(M=>M.id===R);y({id:z?.id??null}),z&&r.change({models:z.models})},
"choose"),E=s(R=>C.get(R.provider)??R.provider.slice(0,1).toUpperCase(),"mark"),N=s(R=>`${R.provider}:${R.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,PN).map(R=>a("i",{children:a(tn,{className:"cs-bm-chip-mark",letters:E(R),slug:R.
provider})},N(R)))},"marks"):null,p.every(i.available)?null:a(gv,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(ft,{open:h,onOpenChange:g,children:h?f(mt,{className:"cs-bm-sheet",onCloseAutoFocus:s(R=>{R.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(dt,{children:a(ut,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(ed,{busy:m.busy,changed:w?!hv(w.models,p):!0,chosen:w,items:u,off:!A,onChoose:B,onClosed:m.forget,onDelete:S,onSave:v,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(R=>a(_N,{mark:E(R),missing:!i.available(R),onRemove:s(()=>k(R),"onRemove"),pair:R,provider:i.providers.find(z=>z.slug===R.provider)},N(R)))}),a(
TN,{catalog:i,ctx:e,full:p.length>=mv,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(bv,"ModelsBox");var IN=8e3;function xv({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=Qt({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let b=t.choices(),x=await c.
ask(fm,{id:g,name:h,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(pm,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(ed,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:IN,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(xv,"PromptBox");function DN({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(qa,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}s(DN,"RunBox");function yv({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=pv(t.key,n),c=ie(l),d=Zc(t),u=Qt({call:t.call,
reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(xv,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(bv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(fv,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(DN,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(yv,"Setup");function wv(){let e=Ke(),t=lt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Dn;if(Ke()!==e)throw new Error(
"The connection changed.");return wt(n,o,i)},"call")}}s(wv,"benchmarkTarget");var vv=2e3,td="plugin.hermretro.benchmark";function kv({target:e,store:t,open:n}){let r=ve({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(bm,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?vv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ve({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(hm,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?vv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");I(()=>typeof F.
onEvent=="function"?F.onEvent(td,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(kv,"useWatch");var ON=s(()=>Xn().replaceAll("-","").slice(0,16),"requestId");function GN({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=K(void 0),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),[b,x]=K({}),y=O(
null),[A]=K(()=>Date.now()),w=Zc(t),C=ue(()=>Fr(w.providers),[w.providers]),{history:k,batch:v,refresh:S}=kv({target:t,store:n.store,open:l?.batch??null}),B=k.data?.ok?k.data.batches:null,E=B?.find(J=>J.
state==="running")??null,N=!!B&&k.dataUpdatedAt>=A;I(()=>{l===void 0&&N&&c(E?{batch:E.id}:null)},[l,N,E]);let R=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,z=R&&l.run?R.runs.find(J=>J.folder===
l.run):null,M={catalog:w,marks:C,store:n.store,target:t},_=s(J=>(y.current?.asked!==J&&(y.current={asked:J,request:ON()}),y.current.request),"requestFor"),P=s(J=>{y.current=null,S(),c({batch:J.id})},"\
started"),D=s(J=>{c(null),m(J)},"compare"),U=s(J=>{c(V=>V&&J.includes(V.batch)?null:V),u(V=>V&&J.includes(V.batch)?null:V),m(V=>V?.some(ae=>J.includes(ae))?null:V)},"close"),T=s(J=>{S(),U(J)},"left");
I(()=>typeof F.onEvent=="function"?F.onEvent(td,J=>J?.payload?.deleted&&U(J.payload.batches??[J.payload.batch])):void 0,[]),I(()=>{B&&!B.length&&g(!1)},[B]);let W=ue(()=>Qc(R?.runs??[],w),[R,w]),$=h?"\
All batches":"Benchmark",Y=d&&R?.id===d.batch?R.runs.find(J=>J.folder===d.run):null,le=s(J=>{Lw(()=>u(null)),u({batch:R.id,run:J})},"onPlay");if(Y)return a(Fw,{...M,back:z?W.get(z.folder):Vt(R),batch:R,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:Y},`play ${Y.folder}`);if(z)return a(dv,{...M,batch:R,label:W.get(z.folder),onBack:s(()=>c({batch:R.id}),"onBack"),onPlay:le,refresh:S,reread:r,run:z},"run");
if(R)return a(Hw,{...M,again:{off:!!E,requestFor:_,started:P},arranged:b.batch===R.id?b:{},back:$,batch:R,ctx:e.ctx,labels:W,onArrange:s(J=>x(V=>({...V.batch===R.id?V:{},...J,batch:R.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:T,onPlay:le,onRun:s(J=>c({batch:R.id,run:J}),"onRun"),refresh:S,reread:r},"batch");if(p&&!l)return a(Jw,{...M,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let J=v.data?.error||v.error?.message;return J?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${$}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:J},"note")]:[i,a(rt,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&B?.length?a(Gw,{batches:B,onBack:s(()=>g(!1),"onBack"),onCompare:D,onDeleted:T,onOpen:s(
J=>c({batch:J}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Wr,{id:"platformer"},"level"),i,a(yv,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:N,
running:!!E,requestFor:_,started:P,refresh:S}},"setup"),B?.length?a(Ow,{batches:B,onAll:s(()=>g(!0),"onAll"),onOpen:s(J=>c({batch:J}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(GN,"Views");var mf=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function Av({shell:e}){let t=Ge(),n=wv(),r=[q,"benchmark",n.key],o=ve({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(rm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(I(()=>typeof F.onEvent=="function"?F.onEvent(td,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return mf(a(GN,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?mf([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):mf([i,a(rt,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(Av,"Benchmark");var Sv=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Ev=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${Ue};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Cv=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var LN="96px",FN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",zN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Kv=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${FN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${zN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${LN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var Nv={id:"benchmark",label:"Benchmark",Page:Av,pad:"flush",css:[Sv,Kv,Ev,Cv],flag:"benchmark"};var hf=[mw,gx,Ew,Nv];var Bv=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Rv=s(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var Mv=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function nd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(nd,"rngOf");var yt=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),zt=32;function Pv(e){let t=Math.ceil(e.W/zt)+1,n=Math.ceil((e.H+64)/zt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/zt)),d=Math.min(t-1,Math.floor((l.x+l.w)/zt)),u=Math.max(0,Math.floor((l.y+64)/zt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/zt));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(Pv,"indexColliders");function os(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/zt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/zt)),d=Math.max(0,Math.floor((n.y-8+64)/zt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/zt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(os,"near");function Ut(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
os(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?os(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)yt(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)yt(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Ut,"physStep");function Tv(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of os(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of os(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(Tv,"solidAt");var ss=2,_v=1e3/60,UN=150,jN=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function qN(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ss),Math.ceil((i.right-n.left)/ss)])}return r}s(qN,"flatSpans");function Iv({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",w="",
C="",k=null,v=null,S=null,B=0,E=null,N=null,R=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ss}px`);let z=s(()=>{k!==null&&l(k),k=null,S=null},"pause"),M=s($=>{if(k=null,g()||
R()){z();return}B+=Math.min(100,$-(S??$)),S=$;let Y=0;for(;B>=_v&&Y<4;)y.step(),B-=_v,Y++;Y&&y.render(),k=i(M)},"frame"),_=s(()=>{if(v=null,g())return;let $={width:e.offsetWidth,height:e.offsetHeight};
if($.width<40||$.height<40){z();return}let Y=Math.ceil($.width/ss),le=Math.ceil($.height/ss),J=!!e.querySelector?.('[data-at-flat="arrival"]'),V=qN(e,t),ae=JSON.stringify(V),oe=vl(e,p),Z=jN(oe.rgb);if(oe.
css!==C&&e.style.setProperty("--cs-at-bg",oe.css),C=oe.css,!y||y.W!==Y||y.H!==le||A!==ae){let xe=y;if(y=n(o),y.build(Y,le,{flat:V}),A=ae,t.style.width=`${Y*ss}px`,t.style.height=`${le*ss}px`,y.attach(
t,Z),R())for(let ce=0;ce<90;ce++)y.step();xe&&Object.assign(y,{score:xe.score,coinsGot:xe.coinsGot}),(J||xe?.arriving)&&(y.arrive(),y.arriving=J),y.render()}else w!==Z&&(y.setPalette(Z),y.render());!!y.
arriving!==J&&(J&&y.arrive(),y.arriving=J,y.render()),w=Z,!R()&&k===null&&(k=i(M))},"sync"),P=s(($,Y=!y)=>{g()||v!==null||E||(Y?E=u(()=>{E=null,_()}):v=c(_,$))},"schedule"),D=s(()=>{E?.(),E=null,v!==null&&
d(v),v=null},"cancelSync"),U=s(()=>{(g()||R())&&z(),!E&&(D(),P(0))},"motionChanged"),T=s(()=>{if(g())z(),e.style.removeProperty("--cs-at-bg"),C="",N?.(),N=null;else if(!N){let $=m("data-at-flat",()=>P(
UN)),Y=x(()=>P(0));N=s(()=>{$(),Y()},"unwatchPage")}D(),P(0,!0)},"visibilityChanged"),W=b(T);return h?.addEventListener("change",U),T(),()=>{z(),D(),N?.(),W(),e.style.removeProperty("--cs-at-bg"),e.style.
removeProperty("--cs-at-ground"),h?.removeEventListener("change",U)}}s(Iv,"runAttract");function Ov(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of WN(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(Ov,"buildSurfaces");function WN(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of os(e,e.sGrid,d))if(yt(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(WN,"standRuns");function $N(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of os(e,e.sGrid,c))if(yt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s($N,"trimSpan");function as(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(as,"surfaceAt");function Pr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=Ut(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:as(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Pr,"simulate");function Gv(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Ut(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(Gv,"trail");function bf(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Ut(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:as(e,r.x+10/2,r.y+28)}return null}s(bf,"landsFrom");var Dv=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Lv(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of Dv)r(Pr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Dv)r(Pr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Pr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Pr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(Lv,"edgesFor");function od(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(od,"withoutMovers");function Fv(e){od(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Lv(e,t))})}s(Fv,"buildEdges");function zv(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of ls(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,S)=>S.y-v.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,x=s((v,S)=>{if(v>=e.gTop-1||S<0||S+2>=e.cols)return!1;for(let B=S;B<S+3;B++)if(!t(B,v)||e.at(B,v)!==0||e.at(B,v-1)!==0||e.at(B,v-2)!==0||e.
at(B,v+1)!==0||B>0&&e.at(B-1,v)!==0&&B===S||e.at(B+1,v)!==0&&B===S+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let S of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(x(m+v,S)){b={r:m+v,c:S};
break}if(b)break}if(!b){i.add(p.id);continue}let{r:y,c:A}=b;for(let v=A;v<A+3;v++)e.grid[y*e.cols+v]=5;let w={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let C=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/zt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/zt));v++)for(let S=Math.max(0,Math.floor(w.x/zt));S<=Math.min(C-1,Math.floor((w.x+w.w)/zt));S++)e.oGrid[v*C+S].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!$N(e,k)){i.add(p.id);continue}e.surfaces.push(k),od(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,Lv(e,v))}),l++}return l}s(zv,"connect");function ls(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(ls,"shortest");function Uv(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(Uv,"firstEdge");function jv(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(b=>{for(let x of e.solids)if(yt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&yt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=s(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=s((b,x)=>{let y=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));od(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let w=Gv(e,A.tx,x.y,A.lx);if(!w)continue;let C=[],k=null;for(let N of w)(!k||Math.hypot(N.x-k.x,N.y-k.y)>=30)&&(C.push({x:Math.round(N.x)-6,y:Math.round(N.y)-8}),k=N);let v=C.slice(1,-1).filter(N=>!i(
{x:N.x,y:N.y,w:12,h:16}));if(v.length<3)continue;let S=Math.floor((v.length-Math.min(4,v.length))/2),B={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},E=d(v.slice(S,S+Math.min(4,v.length)),B);if(E){B.coins=
E,e.arcs.push(B);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(x=>x.length);b++){let x=h[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<m;A++){let w=b.l+A*y,C=w+y,k=C-w>=90&&t()<.6?3:2,v=30,S=t()<.25?52:0,B=(k-1)*v,E=w+B/2+t()*Math.max(
0,C-w-B);d(Array.from({length:k},(N,R)=>({x:Math.round(E+(R-(k-1)/2)*v)-6,y:b.y-22-S})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let C of e.surfaces)
b.x+6>=C.l-1&&b.x+6<=C.r+1&&C.y>=b.y+16&&(!y||C.y<y.y)&&(y=C);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(yt(A,x))return!0;let w={...A,vy:-6.6};for(let C=0;C<90;C++){if(Ut(e,w,
!1),yt(w,x))return!0;if(w.vy===0&&C>2)break}return!1})}s(jv,"placeCoins");function qv(e,t,n,{flat:r=[]}={}){let o=nd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((M,_)=>M<0||M>=i||_<0||_>=l?0:d[_*i+M],"at"),p=s((M,_,P)=>{M>=0&&M<i&&
_>=0&&_<l&&(d[_*i+M]=P)},"set"),m=s(M=>c+M*24,"cellY"),h=s((M,_)=>_>=1,"free"),g=l-2;for(let M=0;M<i;M++)p(M,g,1),p(M,g+1,2);let b=new Uint8Array(i),x=s((M,_)=>{for(let P=Math.max(0,M);P<=Math.min(i-1,
_);P++)b[P]=1},"claim"),y=s((M,_)=>{for(let P=M;P<=_;P++)if(P<2||P>i-3||b[P])return!1;return!0},"open"),A=[],w=s((M,_,P)=>{for(let D=1;D<=P;D++)p(M,g-D,6),p(M+1,g-D,6);A.push({c:M,dir:_,h:P,x:M*24,y:m(
g-P),timer:60+Math.floor(o()*300)}),x(M-1,M+2)},"pipe");for(let[M,_]of r)x(Math.floor(M/24)-1,Math.ceil(_/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let M=Math.floor(i/26);for(let _=0;_<M*3&&A.length<2+M;_++){let P=4+Math.floor(o()*(i-8));y(P-1,P+2)&&w(P,o()<.5?-1:1,2)}}let C=[];if(i>=14){let M=Math.max(1,Math.round(i/18));for(let _=0;_<M*6&&C.length<
M;_++){let D=3+Math.floor(o()*(i-6-2));if(y(D-2,D+2+1)){for(let U=D;U<D+2;U++)p(U,g,0),p(U,g+1,0);C.push({c0:D,c1:D+2-1}),x(D-2,D+2+1)}}}if(l>=9){let M=Math.floor(i/22);for(let _=0,P=0;_<M*6&&P<M;_++){
let D=2+Math.floor(o()*2),U=3+Math.floor(o()*(i-6-2*D));if(y(U-1,U+2*D)){for(let T=0;T<D;T++)for(let W=0;W<=T;W++)p(U+T,g-1-W,8),p(U+2*D-1-T,g-1-W,8);x(U-1,U+2*D),P++}}}if(l>=18){let M=Math.floor(i/30);
for(let _=0,P=0;_<M*8&&P<M;_++){let D=4+Math.floor(o()*Math.min(6,l/4)),U=4+Math.floor(o()*(i-9)),T=y(U-1,U+2);for(let W=1;W<=D+2&&T;W++)for(let $=U-1;$<=U+2;$++)(!h($,g-W)||u($,g-W)!==0)&&(T=!1);if(T){
for(let W=1;W<=D;W++)p(U,g-W,8),p(U+1,g-W,8);p(U-1,g-D,5),p(U+2,g-D,5),x(U-1,U+2),P++}}}let k=[],v=s((M,_,P=3)=>{for(let D=0;D<=P;D++)if(u(M,_+D)!==0&&D>0)return!1;return u(M,_)===0},"clear");{let M=[];
for(let _=g-3;_>=1;_-=3)M.push(_);M[M.length-1]>1&&M.push(1),M.forEach((_,P)=>{let D=P===M.length-1,U=(P%2?0:3)+Math.floor(o()*2),T="";for(;U<i;){let W=D?3+Math.floor(o()*3):3+Math.floor(o()*2),$=[];for(let Z=U;Z<
Math.min(i,U+W);Z++)$.push(Z);let Y=s(Z=>u(Z,_-1)===0&&(_<2||u(Z,_-2)===0),"head"),le=$.filter(Z=>h(Z,_)&&u(Z,_)===0&&Y(Z)&&v(Z,_,2)),J=$.filter(Z=>h(Z,_)&&u(Z,_)===0&&Y(Z)&&v(Z,_,2)),V=o();(D||P===0)&&
(V=0);let ae=V<.52?"ledge":V<.84?"brick":"qline";ae===T&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(_>g-4||J.length<3||J.some(Z=>!h(Z,_+1)||u(Z,_+1)!==0))&&(ae="ledge"),(ae==="brick"||ae==="qline")&&J.
length<3&&(ae="ledge");let oe=!1;if(ae==="ledge")for(let Z of le)p(Z,_,5),oe=!0;else if(ae==="brick"){for(let xe of J)p(xe,_,3);let Z=J[1+Math.floor(o()*(J.length-2))];p(Z,_,4),oe=!0}else if(ae==="isl\
and"){for(let Z of J)p(Z,_,1),p(Z,_+1,2);oe=!0}else{for(let Z=0;Z<J.length;Z+=2)p(J[Z],_,4);oe=!0}oe&&(T=ae),U+=W+(oe?2+Math.floor(o()*2):1)}})}let S=[];if(e>=300&&l>=8)for(let M of[1,-1]){let _=Math.
max(4,Math.floor(i/4)),P=[];for(let T=3;T<g-3;T++)for(let W=0;W<_;W++){let $=M>0?i-1-W:W;(u($,T)===5||u($,T)===3)&&u($,T-1)===0&&u($-M,T-1)===0&&h($,T-1)&&P.push([$,T])}if(!P.length)continue;let[D,U]=P[Math.
floor(o()*P.length)];p(D,U-1,7),S.push({c:D,r:U-1,x:D*24,y:m(U-1),timer:100+Math.floor(o()*200),dir:-M})}let B=null;if(i>=18){for(let M=i-5;M>i-11;M--)if(u(M,g)===1&&u(M,g-1)===0&&u(M+1,g-1)===0){B={x:M*
24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let M of C){let _=g-3,P=M.c0*24-40,D=(M.c1+1)*24-8+48;for(let U=Math.floor(P/24)-1;U<=Math.ceil(D/24);U++)for(let T of[_,_-1])u(U,T)===5&&p(U,T,0);for(let U=Math.
floor(P/24)-2;U<=Math.ceil(D/24)+1;U++)for(let T of[_-2,_-3])(u(U,T)===3||u(U,T)===4)&&p(U,T,5)}let E=[],N=[];for(let M=0;M<l;M++){let _=0;for(;_<i;){let P=u(_,M);if(P===1||P===2||P===3||P===6||P===7||
P===8){let D=_;for(;D+1<i&&[1,2,3,6,7,8].includes(u(D+1,M));)D++;E.push({x:_*24,y:m(M),w:(D-_+1)*24,h:24,kind:"tile"}),_=D+1}else if(P===4){let D={c:_,r:M,x:_*24,y:m(M),active:!0,bump:0,reset:0};k.push(
D),E.push({x:D.x,y:D.y,w:24,h:24,kind:"block",ref:D}),_++}else if(P===5){let D=_;for(;D+1<i&&u(D+1,M)===5;)D++;N.push({x:_*24,y:m(M),w:(D-_+1)*24,h:8,kind:"ledge"}),_=D+1}else _++}}let R=[];for(let M of C){
let _=m(g-3);if(_<48)continue;let P=M.c0*24-40,D=(M.c1+1)*24-8,U={x:P,y:_,w:48,h:8,x0:P,x1:D,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};R.push(U),N.push(U)}let z={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:u,solids:E,oneways:N,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:C,movers:R,cannons:S,flag:B,rng:o,groundY:m(g)};Pv(z),Ov(z),Fv(z),z.steps=zv(z,h),jv(z,o),z.decos=[];for(let M=0;M<i;M++){if(u(M,
g)!==1||u(M,g-1)!==0)continue;let _=o();_<.22?z.decos.push({type:"bush",x:M*24,y:z.groundY}):_<.36?z.decos.push({type:"flower",x:M*24+4,y:z.groundY,ph:Math.floor(o()*60)}):_<.42&&z.decos.push({type:"t\
ree",x:M*24,y:z.groundY})}return z}s(qv,"buildLevel");var Wv={pickGoal(e){let t=this.L,n=this.girl,r=ls(t,e.id),o=[],i=s((m,h,g)=>{let b=null;for(let x of t.surfaces)m>=x.x0-2&&m<=x.x1+2&&x.y>=h&&x.y-h<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,x=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Ut(i,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&yt(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,x=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!yt(l,x))&&!!as(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(bf(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(bf(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:as(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?as(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Pr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=ls(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:as(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Pr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=ls(t,c.id),e.pathsFrom=c.id);let m=Uv(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let x=Pr(t,r,o,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let x=Pr(t,r,o,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Ut(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&yt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)yt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var HN=[-1,1],YN=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],VN={bug:[20,15],spiny:[20,14],blob:[18,13]},$v={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Ut(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Ut(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=VN[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Ut(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Tv(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),yt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!yt(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};yt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,yt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of HN)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of YN)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Hv={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},sd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Hv,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Hv,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var QN=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],xf=QN.map(e=>[...e].reverse().join("")),JN=22,id=12,ad=15,yf=s(([e,t])=>[JN-1-e,t],"ngM"),wf={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(yf),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(yf),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(yf)},Yv=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],XN={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Jv(){return Array.from({length:40},()=>Array(30).fill("."))}s(Jv,"ngGrid");function Tr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Tr,"ngPut");function Ta(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Tr(e,n+l,r+i,o[l])})}s(Ta,"ngStamp");function vf(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Tr(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(vf,"ngLine");function _a(e,t,n,r,o,i){
vf(e,t,n,r,o,i),vf(e,t+1,n,r+1,o,i)}s(_a,"ngThick");var ld=s(e=>e*Math.PI/180,"ngRad");function Vv(e,t,n,r,o,i){let l=e+Math.sin(ld(n))*o,c=t+Math.cos(ld(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(ld(
d))*i,ey:c+Math.cos(ld(d))*i}}s(Vv,"ngLimb");function Xv(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Xv,"ngOutline");function cd(e,t,n=()=>!0){let r=Jv();t(r),Xv(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(cd,"n\
gLayer");var cs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Qv(e){let t=Jv(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(E=>{let[N,R]=e.legs[E];return{k:E,...Vv(n+(E==="f"?1:-2),i,N,-R,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(E=>E.ey)):-e.lift;i+=c;for(let E of l)E.ky+=c,E.ey+=c;let d=e.lean||0,u=i-2,p=u-Yv.length,m=p+1,h=n-id+d,g=p-xf.length+1+(e.lag||0),b=s(E=>{let N=n+d+(E==="\
f"?cs.dx:-cs.dx),[R,z]=e.arms[E];return{sx:N,...Vv(N,m+1,R,z,cs.upper,cs.fore)}},"arm"),x=s((E,N)=>{let R=cs.thick?_a:vf,z=cs.ink||"W";R(E,N.sx,m+1,N.kx,N.ky,z),R(E,N.kx,N.ky,N.ex,N.ey,z),cs.hand&&Tr(
E,N.ex,N.ey+1,"W")},"drawArm"),y=s((E,N,R)=>{let z=Math.round(N.ex),M=Math.round(N.ey)+1;for(let _=-1;_<=(R?2:1);_++)Tr(E,z+_,M,"K");Tr(E,z,M-1,"K"),Tr(E,z+1,M-1,"K")},"shoe"),A=xf.slice(ad),w=A.map(E=>E.
slice(0,id-1)),C=A.map(E=>".".repeat(id-1)+E.slice(id-1));Ta(t,w,h,g+ad);let k=b("b");cd(t,E=>x(E,k));let v=l[0];cd(t,E=>{_a(E,n-2,i,v.kx,v.ky,"W"),_a(E,v.kx,v.ky,v.ex,v.ey,"W")}),y(t,v,!1),Ta(t,XN[e.
skirt||"still"],n-6,u),Ta(t,Yv,n-5+d,p);let S=l[1];if(cd(t,E=>{_a(E,n+1,i+1,S.kx,S.ky,"W"),_a(E,S.kx,S.ky,S.ex,S.ey,"W")},(E,N,R)=>!(R==="K"&&N<i+1)),y(t,S,!0),Ta(t,xf.slice(0,ad),h,g),Ta(t,C,h,g+ad),
e.blink)for(let[E,N]of wf.open)Tr(t,h+E,g+N,"W");if(e.eyes==="x"){for(let[E,N]of wf.hurtW)Tr(t,h+E,g+N,"W");for(let[E,N]of wf.hurtK)Tr(t,h+E,g+N,"K")}let B=b("f");return cd(t,E=>x(E,B)),Xv(t),t.map(E=>E.
join(""))}s(Qv,"ngDraw");var ZN=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Zv(){let e={};for(let[t,n]of Object.entries(ZN))e[t]=Array.isArray(n)?n.
map(Qv):Qv(n);return e}s(Zv,"ngFrames");var e1=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],t1=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],n1=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],kf=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],r1=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],o1=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Af=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],s1=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var i1=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],a1=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],l1=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],c1=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],d1=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],u1=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Dr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Dr,"canvas");function Ir(e,t){let n=Dr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Ir,"sprite");function eB(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(eB,"outlined");function _r(e,t){let n=Ir(e,t);return[n,p1(n)]}s(_r,"pair");function p1(e){let t=Dr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(p1,"flipped");var tB=Zv();function f1(e){let t=sd[e],n=s((i,l)=>{let c=i[0].length+2,d=Ir([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
eB(d,t.girlLine),[d,p1(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(tB).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:i1.map(i=>_r(i,t.bug)),bugFlat:_r(a1,t.bug),spiny:l1.map(i=>_r(i,t.spiny)),blob:c1.map(i=>_r(i,t.blob)),blobFlat:_r(d1,t.blob),bat:u1.map(i=>_r(i,t.bat)),bullet:_r(t1,t.bullet),cannon:_r(
r1,t.cannon),coin:e1.map(i=>Ir(i,t.coin)),coinHud:Ir(o1,t.coin),wing:_r(n1,t.wing),heart:Ir(Af,{K:t.hud[0],R:t.hud[2]}),heartOff:Ir(Af,{K:t.hud[0],R:t.hud[4]}),spark:s1.map(i=>Ir(i,{W:t.spark})),q:Ir(
kf,{K:t.block[3]}),qHi:Ir(kf,{K:t.block[2]})}}s(f1,"makeSprites");var nB={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},rB={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ia=new Map;function m1(e,t){return Ia.has(e)||(Ia.size>300&&Ia.clear(),Ia.set(e,t())),
Ia.get(e)}s(m1,"remember");function dd(e,t){return m1(`t|${e}|${t}`,()=>{let n=Dr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(nB[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(dd,"pixelText");function h1(e,t){return m1(`s|${e}|${t}`,()=>{let n=Dr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=rB[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(h1,"smal\
lText");function g1(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=dd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=dd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=dd("DEMO PLAY",n.hud[3]),p=dd("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(g1,"drawHud");var oB=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),sB=[[3,3],[20,3],[3,20],[20,20]],iB=[[4,4],[19,4],[4,19],[19,19]],aB=[0,0,1,2,3],lB=[-6,-2,2,6],cB=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],b1={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=sd[e],this.spr=f1(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Dr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Dr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(oB);for(let x=0;x<r;x++){let y=x/r*h,A=Math.min(
h-1,Math.floor(y)),w=y-A;for(let C=0;C<n;C++){let k=A;A<h-1&&w>.78&&(k=(C+x)%2===0?A+1:A),A<h-1&&w>.9&&(k=A+1-((C+x*3)%4===0?1:0));let v=(x*n+C)*4,S=b[k];g.data[v]=S[0],g.data[v+1]=S[1],g.data[v+2]=S[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let w=-9;w<=9;w++)w*w+A*A<=81&&(w+4)**2+(A-2)**2>40&&i.fillRect(x+w,y+A,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=s((h,g,b,x,y,A)=>{i.fillStyle=A;for(let w=0;w<n;w++){let C=Math.round(g+h*(.5+.5*Math.sin(w*b+y))+h*.35*Math.sin(w*x+y*2));i.fillRect(w,c-C,1,C)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Dr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let b=e.at(g,h),x=g*24,y=e.oy+h*24;b===1?this.drawGround(p,x,y,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):b===2?this.drawDirt(p,x,y,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):b===3?this.drawBrick(p,x,y):b===5?this.drawLedge(p,x,y,e.at(g-1,h)!==5,e.at(g+1,h)!==5):b===8&&this.drawStone(p,x,y)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of sB)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of iB)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=aB[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(h1(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of lB)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||g1(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of cB)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var Da=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=nd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=qv(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=ls(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Ut(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(Da.prototype,Wv,$v,b1);var x1={id:"platformer",css:[Mv],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=Iv({host:e,canvasEl:r,
makeWorld:s(i=>new Da(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var ud=[x1];var y1=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var w1=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var v1=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ue};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${Ue};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${Ue};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ue};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${ee};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${Ue};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${ee};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${Ue};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var k1=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:\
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

top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primary);cursor:pointer;font:700 18px/.9 ${Ue};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-a\
ccent)}
.cs-brand:hover span{text-decoration:underline;text-underline-offset:4px}.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-strok\
e-secondary);
display:inline-flex;min-width:0;overflow-x:auto;scrollbar-width:none}.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;disp\
lay:inline-flex;
font:700 10.5px/1 ${ee};gap:7px;letter-spacing:.12em;padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg butt\
on:hover{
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
.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:inline-flex;font:400 11px/1 ${ee};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background\
:var(--ui-text-quaternary);
display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{background:var(--ui-green)}.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background\
:var(--ui-accent)}
.cs-tag{font:700 9.5px/1 ${ee};letter-spacing:.1em;padding:4px 6px;text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui\
-green)}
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
solid transparent;color:var(--ui-text-tertiary);cursor:pointer;font:700 10.5px/1 ${ee};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)\
}
.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function A1(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Gl,k1,Mu,v1,w1,...ud.flatMap(n=>n.css??[]),...e.flatMap(t),y1].join("")}s(A1,"composeStyles");var dB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),uB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),S1=/^[a-z][a-z0-9-]*$/,pB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,ii=s(e=>typeof e=="function","isFunction");function fB(e,t=Bv){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!S1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!ii(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...E1(l,d,
dB,n,t,p).map(h=>({...h,owner:l.id}))),!ii(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!S1.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),ii(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...E1(h??{},g,uB,n,t,p||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!pB.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!ii(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(ii))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(fB,"pageProblems");function E1(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!ii(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(E1,"describe");function mB(e,{events:t,slots:n}){let r=fB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(mB,"wirePages");var Sf=mB(hf,{events:ui,slots:fu});gw(A1(hf));var C1=Sf.pages,Ef=s(e=>C1.find(t=>t.id===e)??null,"pageById");function K1(e,t=C1){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(K1,"visiblePages");var hB=un();function N1(e){let t=hB(e);for(let n of Sf.
registers)n(e);for(let{name:n,fn:r}of Sf.listeners)t.add(ui.on(n,o=>{t.active()&&r(o,e)}))}s(N1,"startPages");var pd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ds=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],gB=["games","benchmark"],fd=Object.fromEntries(ds.map(e=>[e.id,gB.includes(e.id)?"keep":"delete"])),Bf=s(
e=>ds.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Ga(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(Ga,"connectionOf");function Rf(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(Rf,"appProfile");var Oa="resetDone",Kf=["history","logs","games","benchmark","chats","settings","toolchain"],bB=6e5,Nf=s(e=>ds.find(t=>t.id===e)?.label??
e,"label");function B1(e,t={},n=ds){let r={...e},o={};for(let{id:c}of ds)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(B1,"settleChoices");function Mf(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Kf.filter(t).map(n=>({id:n,label:Nf(n)})),...t("profile")?[{id:"profile",label:Nf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Mf,"resetSteps");
async function xB(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Ce),Lm(
t,e.route)}s(xB,"deleteStudioProfile");async function Cf(e,t,n={}){let r=await on(e,_m,{part:t,...n},bB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Nf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Cf,"backendPart");function R1(e){let t=$e(e,Oa);return t&&typeof t=="object"?t:null}s(R1,"pendingReset");function Pf(e){Be(
e,Oa,null)}s(Pf,"forgetReset");function yB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Ga(t)}s(yB,"sameInstall");async function M1({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,
install:l,version:c,parts:d,onStep:u=s(()=>{},"onStep")}){let p=Ke(),m=Mf(t),h=new Set,g=s(()=>Bf(d).filter(y=>!h.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of m.entries()){u(y);try{if(A.id!=="update"&&!h.has("profile")){let w=await gn(i);if(w.length)throw new Error(Oo(w,"reset hermretro"))}if(A.
id==="stop")await Cf(o,"stop",{parts:m.map(w=>w.id).filter(w=>Kf.includes(w))});else if(Kf.includes(A.id))b.deleted+=await Cf(o,A.id);else if(A.id==="profile")await xB(i,p),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ce&&(b.ambient="default"),l&&await Cf(l,"links");else if(l){let w=$e(e,hn);if(w&&!yB(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let C=s(k=>Be(e,hn,{at:Date.now(),error:k,connectionId:Ga(l),profile:l.profile}),"mark");Be(e,Oa,b),b.update=await Ui({install:l,resume:!!w,studio:x?null:i,busy:s(
()=>gn(x?null:i),"busy"),confirmInstallIdle:s(async()=>null,"confirmInstallIdle"),installed:s(()=>C(null),"installed"),refused:s(()=>Be(e,hn,null),"refused"),remember:s(k=>{Be(e,hn,null),Be(e,mr,{...k,
from:c}),Be(e,Oa,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&C(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(h.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(h.add(A.id),b.kept=g())}return b.update&&Be(e,Oa,b),b}s(M1,"runReset");var Tf=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],T1="reset",md=s(e=>e.typed.trim().toLowerCase()===T1,"typedReset");function wB(e,t){let n=t[e]??{},r=n.bytes>0?vt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(wB,"detail");function vB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[wB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a($f,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Tf,sizing:"equal",value:e.choices[n]})})]},n))})}s(vB,"Choose");function P1({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ds.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?vt(r[i].bytes):
"")})]},i))})]})}s(P1,"Column");function kB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(P1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(P1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:T1})]}),a(Ua,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(kB,"Confirm");function AB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(AB,"Steps");function SB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
s(SB,"versionLine");function EB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",vt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",SB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(EB,"Done");function CB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(vB,{reset:e});case"confirm":return a(kB,{reset:e});case"running":return a(AB,{
reset:e});default:return a(EB,{reset:e})}}s(CB,"body");function KB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!md(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}s(KB,"footer");var NB={running:"Resetting hermretro",done:"hermretro is reset"};function hd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ft,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(mt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(dt,{children:a(
ut,{children:n?"The reset stopped":NB[e.phase]??"Factory reset hermretro"})}),CB(e),a(Rt,{className:"cs-rst-foot",children:KB(e)})]})})}s(hd,"ResetDialog");var BB="No studio profile",RB="Not made by hermretro";async function _f(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>tt(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(_f,"profileOn");async function _1(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(tt),
i=[...new Set([Ce,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await _f(l,e);if(c)try{let d=await on(c,qt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(_1,"\
statusOn");async function I1(e){let t;try{t=await on(e,Ed,{},12e4)}catch(n){throw be(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(I1,"readPlan");async function MB(){let e=Ga({route:null}),t=Rf(),n=await _1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Ce?o:await _f(Ce,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await I1(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let A=await _1(e,t,[Ce]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=A,d=o,u=await I1(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await _f(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await on(g,Ed,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:p?RB:BB,y=!!m?.linked||m?.profile===
Ce;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof F.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(MB,"readContext");
function gd(e){let t=Ge(),[n,r]=K(()=>{let A=R1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[o,i]=K(fd),[l,c]=K(!1),[d,u]=K(""),p=n.context??null,m=Bf(p?.parts),h=B1(o,p?.locked,m);I(()=>{
if(n.phase!=="loading")return;let A=!0;return MB().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&on(A,qt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(C=>({...C,version:w.plugin.version})),()=>{})},[g]);let b=s(async()=>{
let A=Mf(h.choices);r(C=>({...C,phase:"running",steps:A,step:0})),bn(!0);let w;try{w=await M1({ctx:e,choices:h.choices,...p,onStep:s(C=>r(k=>({...k,step:C})),"onStep")})}finally{bn(!1),h.choices.toolchain===
"delete"&&(Xa(),t.resetQueries({queryKey:Eo}))}r(C=>({...C,phase:"done",summary:w}))},"run"),x=s(()=>{n.phase!=="running"&&(Pf(e),i(fd),u(""),r({phase:"closed"}))},"close"),y=s(async()=>{c(!0);try{let A=n.
summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&Ga({route:null})!==A||w&&Rf()!==w)throw new Error("Hermes is on another connection now.");await F.restartGateway()!==!1&&(Pf(
e),await zi())}catch(A){F.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.
notes,typed:d,type:u,choose:s((A,w)=>{u(""),i(C=>({...C,[A]:w}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(fd).map(A=>[A,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loadin\
g"}),"open"),confirm:s(()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:s(()=>{b()},"run"),canRestart:typeof F.restartGateway=="functi\
on",restarting:l,restart:s(()=>{y()},"restart")}}s(gd,"useReset");function D1({ctx:e}){let t=gd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:pd}),a(Uu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(zf,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(hd,{reset:t})]})}s(D1,"SettingsPage");var O1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var G1={hermes:O1};var F1="background",bd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],L1=me(null);function PB(e){let t=$e(e,F1);return bd.some(n=>n.id===t)?t:bd[0].id}s(PB,"storedLook");function xd(e){
let t=ie(L1)??PB(e),n=Te(r=>{e.storage.set(F1,r),L1.set(r)},[]);return[t,n]}s(xd,"useLook");var yd=new Map(ud.map(e=>[e.id,e]));function TB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(TB,"browserEnv");function z1({background:e,shown:t}){let n=O(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:TB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(z1,"BackgroundSlot");var _B=1230;function U1({id:e}){let t=O(null),[n,r]=K(0);return fe(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/_B),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(z1,{background:yd.get(e),shown:!0})})})}s(U1,"BackgroundPreview");function j1({ctx:e}){let[t]=xd(e),[n,r]=K(pu),o=t==="blank"?null:n,[i,l]=K([]);fe(
()=>{let d=s(()=>r(pu()),"update");return d(),Zh(d)},[]),o&&!yd.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&yd.has(o)&&!i.includes(o)?[...i,
o]:i;return fe(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(z1,{background:yd.get(d),shown:d===o},d))}s(j1,"BackgroundLayer");var IB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function La({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(La,"row");function dn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...La({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(dn,"choiceR\
ow");function Fa({on:e,set:t,...n}){return dn({...n,choices:IB,current:e,choose:t})}s(Fa,"toggleRow");function Bt({run:e,...t}){return{...La(t),open:e??null}}s(Bt,"actionRow");function ho({screen:e,...t}){
return{...La(t),screen:e}}s(ho,"screenRow");function yn(e){return La(e)}s(yn,"infoRow");function q1({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?dn(
{...c,choices:o,current:i,choose:l}):{};return{...La(c),title:n,picked:e,pick:t,verb:r,change:d}}s(q1,"itemRow");function go({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=Ge(),d=i?.[t],u=s(async p=>{let m=await Ne(Wa,{key:t,value:p}).catch(h=>({ok:!1,error:Je(h,"change this sett\
ing")}));if(!m?.ok){F.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:Zt})},"set");return r?
Fa({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?yn({id:t,label:n,gap:o}):Fa({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(go,"useHermesSetting");var DB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function OB(e){let t=ir(e)?[]:ar(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Ko("")},...t]}s(OB,"efforts");function GB({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=dl(e),l=r.flatMap(c=>c.models.map(d=>q1({id:`${c.slug}:${d}`,label:bs(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(GB,"useModelRows");var LB={title:"Model",useRows:GB};function FB({ctx:e,studio:t}){let[n,r]=Yd(),o=dl(e),i=go({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[dn({id:"start",label:"Start with",choices:DB,current:n,choose:r}),ho({id:"model",label:"Model",value:o.pick.model?bs(o.pick.
model):"",screen:LB}),o.effortOpen?dn({id:"effort",label:"Effort",choices:OB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):yn({id:"effort",label:"Effort"}),o.fastOffered&&Fa({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(FB,"useGameRows");var W1={id:"game",label:"Game",useRows:FB};var Df="HermRetro Recorder",zB="https://github.com/HermRetro/hermretro-recorder",$1={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},If={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function H1(){let[e,t]=K(null),[n,r]=K(!1),[o,i]=K(null),l=O(null),
c=O(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await Ze(m,Pm,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&He(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),I(()=>{let u=lt();if(!u){t({state:"unreleased"});return}return l.current={owner:Ke(),revision:nt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(H1,"useRecorder");function UB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=H1(),[l,c]=K(!1),d=t?.release&&If[t.state],u=t?.installed?.version??t?.release?.version,p=s(b=>{c(b),o("prepare")},"ask"),m=l?"Uninstall":r&&If[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
Go,{title:`${m} ${Df} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&yn({id:"\
version",label:"Version",value:u}),yn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),yn({id:"status",label:"Status",value:$1[t?.state]??"…"}),d&&Bt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Bt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Bt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Bt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(zB)},"run")})],dialog:g}}s(UB,"useRecorderRows");var jB={title:Df,useRows:UB};function qB(){let{plan:e}=H1(),t=e?.release&&If[e.state]||
$1[e?.state]||"…";return{rows:[ho({id:"recorder",label:Df,value:t,screen:jB})]}}s(qB,"useRows");var Y1={id:"external",label:"External",useRows:qB};var WB=["loading","choose","confirm"];function Of(e){I(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(Of,"useNotifyError");function $B(){let e=Fo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&He(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=Xi(n?t:null);Of(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>yn({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let m=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(yn({id:"providers",label:"Connected providers",value:m}))}return{start:u.length,
rows:[...u,Bt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),Bt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s($B,"useProvidersRows");var HB={title:"Provider\
s",useRows:$B};function YB(){let e=Fo({checks:!1});return Of(e.error),{rows:[],below:a(Qi,{binding:e.binding.current})}}s(YB,"useImageRows");var VB={title:"Image generation",useRows:YB};function QB({reset:e}){
let t=s(()=>md(e)&&e.run(),"go");return a(Go,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!md(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(QB,"TypeReset");function JB({studio:e,back:t}){let{reset:n}=e,r=O(n),o=O(!1);
return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>WB.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>dn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Tf,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),Bt({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),Bt({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(QB,{reset:n})}}s(JB,"useResetRows");var XB={title:"Re\
set",useRows:JB};function ZB({removal:e}){return a(Go,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:Dl})})}s(ZB,"RemoveDialog");function e2({studio:e}){let t=Fo({checks:!1}),n=O(null),r=Ol({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return Of(t.error),{rows:[go({studio:e,setting:"auto_update",
label:"Auto update"}),yn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&ho({id:"providers",label:"Model providers",gap:!0,screen:HB}),i&&ho({id:"images",label:"Image generation",
screen:VB}),Bt({id:"tools",label:"Game tools",value:l?"Repair":o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),gr(o)&&Bt({id:"profile",label:"Studio p\
rofile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Bt({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),ho({id:"reset",label:"\
Factory reset",tone:"danger",gap:!0,screen:XB})],dialog:r.state==="confirm"&&a(ZB,{removal:r})}}s(e2,"useStudioRows");var V1={id:"studio",label:"Studio",useRows:e2};var t2=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],n2=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],r2=jr.map(e=>({id:e,label:gl(e)}));async function o2(e){let t=await Pt(Im).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await nn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(o2,"openSkinsFolder");function s2({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(s2,"SkinArt");function i2({ctx:e,studio:t}){let[n,r]=Pi(e),o=ve({queryKey:[q,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(In,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=kn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[dn({id:"view",label:"View",choices:t2,current:n.view,choose:s(d=>r({view:d}),"choose")}),dn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),dn({id:"scale",label:"Scale",choices:r2,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),dn({id:"panel",label:"Playtest panel",choices:n2,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),Bt({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{o2(e)},"run")})],beside:a(s2,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(i2,"usePlayerRows");var a2={id:"player",label:"Player",useRows:i2};function l2({ctx:e}){let[t,n]=xd(e);return{rows:[dn({id:"background",label:"Background",choices:bd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(U1,{id:t},t)})}}s(l2,"useLookRows");var c2={id:"look",label:"Look",useRows:l2};function d2({ctx:e,studio:t}){
let n=t.deviceSetup,r=Vi(t.status?.deps?.device_cli);return{rows:[go({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),Bt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),Bt({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(mn.quickstart)},"run")})],dialog:n.dialog}}s(d2,"useChromaticRows");var u2={id:"chromat\
ic",label:"Chromatic",useRows:d2};function p2({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[go({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),go({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}s(p2,"useLabsRows");var f2={id:"labs",label:"Labs",useRows:p2},Q1=[W1,a2,c2,u2,Y1,V1,f2];var m2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function X1(e,t=!1,n=!1){return m2.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(X1,"footHints");function h2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(h2,"Value");var J1=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Z1({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=O(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:J1(["Enter"," "]),onKeyUp:c===
t?void 0:J1([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(h2,{row:l})]},l.id)])})}s(Z1,"OptionRows");var wd=-1;function g2(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(g2,"nextTab");function b2({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:w,start:C=0}=e.useRows({ctx:t,studio:n,back:p}),k=x.filter(Boolean).map((R,z)=>{let M=R.screen?()=>m(R.screen):R.open,_=R.change&&
(P=>{B(z),R.change(P)});return{...R,change:_,open:M&&(()=>{B(z),M(),h()})}}),v=u?o:o==null?C:Math.max(0,k.findIndex(R=>R.id===o)),S=k[v],B=s(R=>{i(u?R:k[R]?.id),c(!0)},"point"),E=s(R=>Math.max(u?wd:0,
Math.min(k.length-1,v+R)),"next"),N=s(R=>E(R)!==v&&B(E(R)),"move");return d.current=(R,z)=>{if(R==="Escape")p();else if(l)if(R==="ArrowUp")N(-1);else if(R==="ArrowDown")N(1);else if(R==="ArrowLeft"||R===
"ArrowRight"){let M=R==="ArrowLeft"?-1:1;v===wd?u(M):S?.change?.(M)}else if(R==="Enter"&&z)(S?.pick??S?.open)?.();else return!1;else return R==="ArrowUp"||R==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(Z1,{at:l?v:null,onHover:s((R,z)=>{B(R),g(z)},"onHover"),onLeave:s(
R=>{c(!1),b(R)},"onLeave"),onPoint:B,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:X1(k,!!u,!l).map(([R,z])=>f("span",{children:[a("kbd",{children:R}),
z]},z))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(R=>R.stopPropagation(),"onKeyDown"),children:w},"dialog")]}s(b2,"OptionsBody");function x2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(x2,"Title");function ek({ctx:e,studio:t,
onClose:n,tabs:r=Q1}){let[o,i]=K(r[0].id),[l,c]=K(0),[{screens:d,lit:u},p]=K({screens:[],lit:!1}),m=O(null),h=O(null),g=O(!1),b=O(!1),x=O(null),y=r.find(E=>E.id===o),A=d.at(-1);I(()=>{let E=m.current,
N=E.ownerDocument,R=N.activeElement,z=new N.defaultView.MutationObserver(()=>{let M=N.activeElement;(M===N.body||E.contains(M)&&M.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return z.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{z.disconnect(),R?.focus?.({preventScroll:!0})}},[]),I(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let w=s((E,N)=>{i(E),c(N),C(!1),m.current?.focus?.({preventScroll:!0})},"pick"),C=s(E=>p(N=>({...N,lit:E})),"setLit"),k=s(E=>p(N=>({...N,screens:E(N.screens)})),"setScreens"),v=s(E=>{let N=!g.
current;p(R=>{let z=E(R.screens);return z===R.screens?R:{screens:z,lit:N}})},"turn"),S=A?{at:A.at,onBack:s(()=>v(E=>E.at(-1)?.key===A.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(N=>[...N.slice(0,-1),{
...N.at(-1),at:E}]),"setAt"),view:A}:{at:l,onBack:n,onTab:s(E=>w(g2(r,o,E),wd),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{x.current=b.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,b.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(C(!0),E.preventDefault(),E.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||Du(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(x2,{screens:d}),a(b2,{...S,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===wd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",
{"aria-selected":E.id===o,onClick:s(()=>w(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,keys:h,lit:u,onHover:s(E=>{let N=m.current?.querySelector("button:focus");N&&!E.contains(
N)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:s(E=>{let N=E.ownerDocument.activeElement;N===x.current&&E.contains(N)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>v(N=>[...N,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:C,studio:t},A?d.map(E=>E.title).join("/"):o)]})})}s(ek,"OptionsMenu");function tk({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(tk,"SettingsButton");function Gf({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=O(null);return I(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Mt,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(L,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f(
"span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(Au,{update:c}):null,!i&&a(tk,{onToggle:o.toggle,open:!!o.menu})]}),o?.menu]})}
s(Gf,"StudioNav");function nk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(rt,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(rt,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Sn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:be(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=be(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Sn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(ps),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Ch,{command:Jf})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(nk,"NotRunning");function y2(e,t){let n=$e(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(y2,"storedTab");function w2({page:e,shell:t}){let[n,r]=K(()=>y2(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Be(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(w2,"TabbedPage");function Lf({page:e,shell:t}){return Array.isArray(e.tabs)?a(w2,{page:e,shell:t}):a(e.Page,{shell:t})}
s(Lf,"PageView");var v2=["failed","running","done"];function rk({reset:e}){return v2.includes(e.phase)&&[a("style",{children:pd},"style"),a(hd,{reset:e},"dialog")]}s(rk,"ResetRun");var ok=s(e=>[Zt[1],Eo[1]].includes(e.queryKey[1]),"backendQuery");async function sk(e,t,n){if(!n())return;let r=Ke(),o=Gm({rescan:!0}),i=s(()=>it()===o,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:ok,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&Xt(r,c.route,
d)&&el(r,c),"routeCurrent");e.prefetchQuery(Rd(l.data)),iu(e,c,u)}e.invalidateQueries({queryKey:[q],predicate:s(c=>!ok(c)&&c.queryKey[1]!=="player","predicate")})}}s(sk,"refreshStudio");function Ff(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Jd():null}}s(Ff,"pageVisit");function ik({ctx:e}){let[t,n]=K({fast:!0,
pollDoctor:!1}),r=ju(e),o=r.workspace,i=Ud(o,r.awaiting),l=ue(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Jm({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ks.Provider,{value:c.backend==="ok",children:a(nl.Provider,{value:c.canOpenPlayer,children:a(k2,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(ik,"StudioPage");function k2({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=Ge(),[l,c]=K(()=>{let Se=$e(e,"page","build");return Ff(Ef(Se)?Se:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:b,statusKey:x}=n,y=b.isFetching||m.isFetching,A=u==="ok",w=$u({backend:u,doctor:m,status:b}),C=it(),k=A?b.data.via_profile??null:null,v=A?!k&&
!!b.data.profile?.is_studio:null;fe(()=>{v!==null&&Fm(C,v)},[C,v]);let S=O(null);(S.current===null||b.data&&!b.isFetching)&&(S.current=Rv(b.data));let B=K1(S.current),E=B.find(Se=>Se.id===d)??B[0],N=E.
id,R=ue(()=>N===d&&l.workspace===t.workspace?l:Ff(N,l.visit+1,t.workspace),[N,d,l,t.workspace]);fe(()=>{A&&R!==l&&c(Se=>Se===l?R:Se)},[A,R,l]);let{buildSelection:z,buildPending:M,buildPlayer:_,visit:P}=R,
D=Te(Se=>{c(Ye=>Ye.page==="build"&&Ye.visit===P?Se(Ye):Ye)},[P]),U=Te(Se=>{D(Ye=>Ye.buildSelection===Se?Ye:{...Ye,buildSelection:Se})},[D]),T=s(Se=>{D(Ye=>({...Ye,buildPending:Se(Ye.buildPending)}))},
"changeBuildPending"),W=!!b.data?.hardware_enabled,$=A&&(!!(m.data||m.verified)||m.isError),[Y,le]=K(null),J=O(null),V=!!Y&&Y.session===o.data?.session&&Y.installation===o.data.installation&&Y.owner===
o.binding?.owner&&Y.revision===o.binding.revision,ae=zo(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";I(()=>{Y&&(!V||!ae)&&le(null)},[Y,V,ae]);
let oe=ae||o.state!=="ready"&&!o.buildReady&&!o.reconciling,Z=V?"emulator":"build",xe=w.find(Se=>Se.id==="toolchain"),ce=A&&xe?.state==="todo",G=o.state==="ready"&&A,H=Fu({ctx:e,enabled:G,polling:G&&ce}),
Q=Iu({ctx:e,installing:H.starting||H.busy,installError:H.updateBlock,confirmInstallIdle:H.confirmIdle,maintain:o.request,running:G,status:b}),ye=No(A?Pt:null);Yu({doctor:m,install:H,setPolling:r,studioActive:G,
toolchainStep:xe});let ge=s((Se,Ye=null)=>{if(!B.some(Or=>Or.id===Se))return;let xo=s(()=>{c(Or=>Se===Or.page&&Ye===null?Or:Ff(Se,Or.visit+1,t.workspace,Ye)),Be(e,"page",Se)},"visitPage");_&&(Se!==d||
Ye!==null)?_.leave(xo):xo()},"go"),_e=O(ge);_e.current=ge,I(()=>Xm((Se,Ye)=>_e.current(Se,Ye)),[]);let pe=O(null);fe(()=>{if(!o.arrived)return;let Se="buildHandoff:"+o.data.installation,Ye=o.data.session;
pe.current===Se+Ye||$e(e,Se)===Ye||(pe.current=Se+Ye,Be(e,$r(t,"buildSelected"),"new"),Be(e,Se,Ye),_e.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let te=s(()=>sk(i,b,g),
"refresh"),ne=Vd({backend:u,canOpenPlayer:p,status:b,statusKey:x,page:N,buildPlayer:_}),{pageLive:re,frameRef:Re,readMetadata:Ve,retainingBuild:je,actionsReady:Me,canUseBackend:st,canHandoff:se,canMovePlayer:we}=ne,
[Oe,ke]=K(!1),de=String(ie(pn).id),Ie=!oe&&Oe,qe=gd(e),at=Jr(e,{options:!0,softwareOnly:!0,visible:Ie}),Pe=du({...ne,returning:o.returning,canOpenPlayer:p,ctx:e,gated:oe,go:ge,isCurrentGateway:g,optionsOpen:Oe,
page:N,running:A}),_t=je||!A&&Pe.playerVisible,At={ambientStudio:!!v,draftFocus:J,preparing:ae?o.data:null,setupModel:o.setupModel,ctx:ae||N==="build"?t:e,page:N,go:ge,refresh:te,refreshing:y,backend:u,
doctor:m,gateway:h,status:b,viaProfile:k,install:H,pluginUpdate:Q,hardwareOn:W,buildSelection:z,buildPending:M,buildPlayer:_,retainingBuild:je,changeBuildPending:T,selectBuild:U,games:Pe.shelf,gameList:Pe.
gameList,libraryError:Pe.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:Pe.play,player:{game:Pe.game,gameError:Pe.gameError,query:Pe.player,focused:Pe.
bridge.focused,rebuilt:Pe.rebuilt,capturesOpen:Pe.capturesOpen,ask:Pe.ask,fullScreen:s(()=>{Pe.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Pe.setDismissed(Pe.currentBuild),
"later"),reload:s(()=>Pe.setEmu(Se=>({id:Pe.game.id,reload:Se.reload+1})),"reload"),refresh:s(()=>{te(),Pe.setEmu(Se=>({id:Se.id,reload:Se.reload+1}))},"refresh"),toggleCaptures:s(()=>Pe.setCapturesOpen(
Se=>!Se),"toggleCaptures")}},gt=!oe&&(A||_t),bt=ue(()=>({key:ne.playerTarget,actionsReady:Me,canUseBackend:st}),[ne.playerTarget,Me,st]),Qe=A?null:a(nk,{backend:u,gateway:h,onRefresh:te,refreshing:y,status:b},
"off"),jt=gt?a(pr.Provider,{value:bt,children:a(Lf,{page:E,shell:At},N==="build"?N+t.workspace:N)},"page"):ae?V?a(Ou,{flow:o,ctx:e},o.data.session):a(Lf,{page:Ef("build"),shell:At},"draft"):oe?a(zu,{flow:o,
ctx:e},"first-run"):Qe,wn=ae?V?"flush":"build":oe?"cs-fr-pad":gt?E.pad??null:null,Jn=G&&$&&!oe?w.find(Se=>!Se.complete):null,bo=gt&&E.OverPlayer?a(E.OverPlayer,{shell:At},"over"):null,ai=Pe.showPlayerStage||
Pe.frameKey?re?a(Cn,{ctx:e,frameKey:Pe.frameKey,frameRef:Re,game:Pe.game,gameError:Pe.gameError,onLoad:Pe.onFrameLoad,player:Pe.player,ready:Pe.bridge.frame.ready,stageRef:Pe.stageRef,visible:Pe.playerVisible,
over:bo},"player"):Pe.onEmulator?a(ur,{onBring:s(()=>Tt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Wf,{className:`h-full cs-studio-scroll${Ie?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":ae?Z:N,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${G1.hermes}")`,"--cs-cart":ye?`url("${ye.cart}")`:void 0},children:[a(jc,{},"style"),!oe&&a(Bu,{update:Q},"update-card"),!oe&&a(Ru,{update:Q},"update-dialog"),a(rk,{reset:qe},"reset-run"),ae?a(Gf,
{pages:B.filter(Se=>["build","games","emulator"].includes(Se.id)),nav:{page:Z},progress:a(Pl,{flow:o,onBuild:V?()=>le(null):null},o.data.operation),onGo:s(Se=>le(Se==="emulator"?{session:o.data.session,
installation:o.data.installation,owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):oe?null:a(Gf,{nav:{page:N,playing:!!(ai&&Pe.game&&Pe.player.data?.url)},onGo:s(Se=>{ke(!1),
ge(Se)},"onGo"),onRefresh:te,progress:o.buildReady?a(Pl,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Oe&&m.verified&&m.refetch(),ke(Se=>!Se)},"toggle"),menu:Oe?a(ek,{ctx:t,onClose:s(()=>ke(
!1),"onClose"),studio:{games:Pe.gameList,read:Ve,ready:Me,scope:ne.metadataScope,status:b.data,statusKey:x,reset:qe,deviceSetup:at}},de):null},pages:B,update:Q,viaProfile:k},"nav"),f("div",{className:wn?
`cs-pad ${wn}`:"cs-pad",inert:Ie||void 0,children:[a(j1,{ctx:e},"background"),Jn?a(Hu,{step:Jn},"repair"):null,jt,oe?null:ai,!oe&&wn&&se&&Pe.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:At,canMovePlayer:we},
"side"):null,!oe&&_t?Qe:null,wn?null:a(Kh,{ctx:e},"foot")]},"pad")]})})}s(k2,"StudioContents");var Ere={id:q,name:"hermretro",register(e){Qm(e),N1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(D1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:jf,data:{
path:us},render:s(()=>a(ik,{ctx:e}),"render")},{id:"nav",area:Hf,order:60,data:{codicon:"game",label:"HermRetro",path:us}},{id:"open",area:Uf,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(us),"run")}}])}};export{Ere as default};
