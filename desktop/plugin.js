/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 6d879986d20c73d144564382fc9a880a7ca9388b396944cb5d760b3f42896888
 * body: sha256 eca96b3ab09074d41ee7cd8e0111198f4cb2e0fbe7643ee090e4fd958d00447c
 */
var Lk=Object.defineProperty;var s=(e,t)=>Lk(e,"name",{value:t,configurable:!0});import{atom as he,Button as j,Codicon as O,CopyButton as Va,Dialog as ht,DialogContent as gt,DialogFooter as Pt,DialogHeader as ut,DialogTitle as pt,host as F,Input as Qa,ListRow as im,MessageTextContent as bi,
PALETTE_AREA as am,randomUuid as Jn,ROUTES_AREA as lm,SandboxedFrame as cm,ScrollArea as dm,SegmentedControl as um,SIDEBAR_NAV_AREA as pm,Tip as Mt,ToolsetConfigPanel as fm,useQuery as ke,useQueryClient as Ge,
useTheme as mm,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Ot,createElement as fR,memo as Gr,useCallback as Me,useContext as Ye,useEffect as I,useId as Ja,useLayoutEffect as ue,useMemo as de,
useRef as D,useState as K,useSyncExternalStore as hm}from"react";import{Fragment as We,jsx as a,jsxs as f}from"react/jsx-runtime";var q="hermretro",fs="/hermretro",Kt="demo",wo={id:Kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Be="hermretro",gm=`hermes plugins enable ${q}`,bm=`/settings?tab=plugins&agent=${q}&profi\
le=${Be}`,ms=`/capabilities?tab=plugins&plugin=${q}`,Ee="HermRetro";function Lr(e="accounts",t=Be,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Lr,"providerSettings");function Fk(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(Fk,"createEv\
ents");var xi=Fk(),hs=s((e,t)=>xi.on(e,t),"on"),Xn=s((e,t)=>xi.emit(e,t),"emit");function fn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(fn,"createRegistration");var xe=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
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
ugin.${q}.status`,studio_profile:`plugin.${q}.studio_profile`}),xm=xe.asset,ym=xe.asset_info,wm=xe.asset_restore,vm=xe.assets,km=xe.benchmark,Am=xe.benchmark_batch_delete,Sm=xe.benchmark_compare,Em=xe.
benchmark_cover,Cm=xe.benchmark_export,Km=xe.benchmark_keep,Nm=xe.benchmark_lineup_delete,Bm=xe.benchmark_lineup_save,Rm=xe.benchmark_play,Pm=xe.benchmark_prompt_delete,Mm=xe.benchmark_prompt_save,Tm=xe.
benchmark_rate,_m=xe.benchmark_run,Xa=xe.benchmark_run_start,Im=xe.benchmark_run_stop,Dm=xe.benchmark_runs,Om=xe.benchmark_setup_save,Gm=xe.benchmark_timeline,_d=xe.benchmark_transcript,Id=xe.build,Lm=xe.
build_restore,Fm=xe.builds,zm=xe.capture_image,Um=xe.captures,gs=xe.device_install,Dd=xe.device_software,yi=xe.doctor,Dn=xe.first_run,jm=xe.game_build_status,qm=xe.game_check_updates,vo=xe.game_contributions,
wi=xe.game_delete,Za=xe.game_go_back,Wm=xe.game_image,Zn=xe.game_inspect,Jt=xe.game_install,Od=xe.game_jobs,ko=xe.game_share,er=xe.game_share_setup,$m=xe.game_thumb,vi=xe.game_update,wR=xe.game_updates,
Hm=xe.games,tr=xe.install,Ym=xe.page_art,On=xe.player,el=xe.plugin_setting,tl=xe.presentations,Vm=xe.recorder,Qm=xe.releases,ki=xe.remove_tools,Jm=xe.reset,Gd=xe.reset_plan,Xm=xe.skins_folder,$t=xe.status,
nl=xe.studio_profile;var zk=fn(),Ao,Uk=0,rl,ot=he(0),So=he(0),bs=new Map,nr=new Map;function Zm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Zm,"newDiscovery");function xs(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(xs,"activeProfile");var Xt=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function Ce(){let e=Xt(),t=xs();
if(Ao?.connectionId!==e||Ao?.profile!==t){let n=Ao,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?bs.set(n.key,o):bs.delete(n.key)}Ao=
{connectionId:e,profile:t,key:r,id:++Uk,stamp:Symbol(),discovery:Zm(bs.get(r))},n&&rl?.(n)}return Ao}s(Ce,"routingVisit");var mn={get:Ce,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function eh(e,t){rl=t;let n=zk(e,()=>{let r=Ao;Ao=void 0,rl=void 0,bs.clear();for(let{pending:o}of nr.values())for(let i of o)i();nr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(Ce)),n.add(F.state.profile?.listen?.(Ce))}s(eh,"watchRouting");var at=s(()=>Ce().discovery,"currentRouting");function th({owner:e=Ce(),rescan:t=!1}={}){if(e!==Ce())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Zm(null,t?0:r,n),rl?.(e),e.discovery}s(th,"forgetRoute");var Ld=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ol=s((e,t)=>Ld(t?.connectionId??
e.connectionId,rt(t)??e.profile),"targetRouteKey"),sl=s((e,t)=>(nr.get(e)?.deletedAt??0)>t,"deletedAfter"),Zt=s((e,t,n=0)=>!sl(ol(e,t),n),"routeStillPresent");async function Ai(e,t,n={},r,o=ot.get()){
let i=ol(e,t),l=s(()=>!sl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=nr.get(i)??{deletedAt:0,pending:new Set};nr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let h={...n,sync:!1},m=wt(t,$t,h,r);p=await Promise.race([m,d])}catch(h){if(l())throw h}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&nr.get(i)===c&&nr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Ai,"readRouteStatus");function wt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(wt,"requestRoute");function nh(e,t){let n=Ce(),r=Ld(t?.connectionId??e.connectionId,rt(t)??Be),o=nr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=ot.get()+1,nr.set(r,o);let i=s(
(c,d)=>c?.route&&Ld(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of bs)i(d)&&bs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();ot.set(o.deletedAt)}s(nh,"forgetDeletedStudio");var Gn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function rh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,So.set(So.get()+1))}s(rh,"setAmbientStudio");function ct(){let{selection:e,ambientStudio:t}=at();
return e?.profile===Be?e:t||xs()===Be?{route:null,profile:null}:null}s(ct,"studioTarget");var rr=s(()=>ct()?.route?.connectionId??Xt(),"studioConnection"),oh=3e4;function rt(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(rt,"routeProfile");async function jk(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(rt(o)===Be)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(jk,"profileRoutes");async function*sh(e,t,n){
let r=ot.get(),o=new Set;for(;t();){let i=ot.get(),l=await jk(e,t),c=n?l.filter(d=>rt(d)===Be):l.filter(d=>(d?.profile??rt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=ol(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:h}=await Ai(e,d,{},void 0,r),m=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;h()&&m&&(yield{
data:p,route:d,profile:rt(d),stillPresent:h,revision:r})}catch{}if(n&&!sl(u,r))return}}if(!c.some(d=>sl(ol(e,d),i)))return}}s(sh,"probeRoutes");async function Fd(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Fd(e),"resume")}}s(Fd,"nextCandidate");function ih(e,t){return Fd(sh(e,t,!1))}s(ih,"findRoute");function ah(e,t){return Fd(sh(e,t,!0))}s(ah,"readStudioRoute");var il=he(0),al=s(()=>il.set(il.get()+1),"toolsChanged"),Eo=15e4;function Co(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||rt(e.route)===Be))}s(Co,"verifiedStudio");function lh(e){if(!Co(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Be:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===Ce()&&r===ot.get()&&d===at(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>wt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Ai(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let h={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:h}}}}}s(lh,"returningStudio");var ul=Ot(()=>!0);function Ae(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ae,"describeRequestError");var ch=he(
null);function uh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:xs(),connectionId:Xt()}}s(uh,"backendTarget");async function zd(e,t,n,r,o=null,i=null){let l=uh(
o,i);return t===$t?{...await Ai(e,o,n,r),profile:i,target:l}:{data:await wt(o,t,n,r),profile:i,target:l}}s(zd,"requestBackend");function Ht(e,t={},n){let r=Ce(),o=r.discovery;return ph(r,o,()=>at()===
o,e,t,n)}s(Ht,"callBackend");function dh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(dh,"keepFallbackProbe");async function qk(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<oh)return;t.scannedAt=Date.now(),dh(t,ih(e,()=>at()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){dh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(qk,"discoverFallback");async function ph(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Be)try{return await zd(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ae(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await zd(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===$t&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ae(d).notLoaded||!n()||!t.selection?.route&&(await qk(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await zd(e,r,o,i,u.route,u.profile)}catch(p){throw Ae(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(ph,"callDiscoveredBackend");async function Wk(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await ph(e,t,n,$t,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Be){let u=t.adoption??=
{first:ah(e,()=>at()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Be&&(t.scan=null,t.selection={route:p.route,profile:Be}),t.selection.route===p.route))return{data:{...p.data,via_profile:Be,doctorTarget:uh(p.route,Be)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(Wk,"fetchStatus");var en=[q,"status"],Ko=[q,"doctor"],$k=fn(),ll;
function Ud(e,t){return!t?.doctorTarget||Zt(e,t.doctorTarget.route,t.routeRevision)}s(Ud,"statusTargetPresent");function cl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(cl,"statusMatchesSelection");function fh(e){eh(e,n=>{ll?.cancelQueries(
{queryKey:en,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),$k(e,()=>{ll=void 0}).add(ot.listen(()=>{ll?.invalidateQueries({queryKey:en,predicate:s(({queryKey:n,state:r})=>!Ud(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(fh,"startBackend");function dl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(dl,"\
cancelQuery");async function Hk(e,t,n,r){let o=Ce();if(o.profile!==t||o.connectionId!==n)return dl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>at()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await Wk(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(Hk,"fetchStatusForQuery");async function No(e,t,n){
if(!t())return dl(e),null;try{let r=await n();return t()?r:null}finally{t()||dl(e)}}s(No,"fetchWhileCurrent");async function Yk(e,t){if(e?.route)return F.requestProfile(e.route,yi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return No(t,()=>e.profile===xs()&&e.connectionId===Xt(),()=>F.request(yi,{},6e4))}s(Yk,"fetchDoctor");function jd(e,t=xs()){let n=e?.doctorTarget;return{queryKey:[
...Ko,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>Yk(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(jd,"doctorQueryOptions");function Vk(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:en}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(Vk,"lastStatus");function mh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=Ge();I(()=>{ll=l},[l]);let c=oe(F.state.gateway);oe(F.state.connectionId??ch),oe(F.state.
profile??ch),oe(ot);let d=Ce(),{connectionId:u,profile:p}=d,h=oe(F.state.focusedSessionId),m=c==="open",g=s(()=>d===Ce(),"isCurrentGateway"),x=[...en,h??null,p,u];o&&x.push(o.key);let b=ke({queryKey:x,
queryFn:s(T=>Hk(T,p,u,o),"queryFn"),enabled:n&&m,refetchInterval:s(T=>e?4e3:o&&T.state?.data?.ok&&!T.state.error?Eo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>Vk(l,p,u,o),"placeholderD\
ata"),retry:!1}),y=b.data,A=!!y?.ok,v=y?.doctorTarget,S=s(()=>g()&&n&&m&&A&&!b.isError&&Ud(d,y)&&(!v||cl(d,v)&&(y.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&Ud(d,y)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&A&&!b.isError&&!y.restart_needed&&y.engine?.present&&y.engine.verified&&y.engine.identity?o.operation:null,C=jd(b.data,p),N=l.getQueryState?.(C.queryKey),E=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),R={...ke({...C,enabled:n&&r&&(!w||t||!!E)&&m&&A&&!b.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
U="checking";return m?i?U="checking":b.isError?U=Ae(b.error).notLoaded?"unavailable":"failed":b.data&&!b.data.ok?U="error":A&&(!o||k&&cl(d,v))&&(U="ok"):U="offline",{backend:U,canOpenPlayer:S,connected:m,
doctor:R,gateway:c,isCurrentGateway:g,status:b,statusKey:x}}s(mh,"useBackend");async function Tt(e,t={},n){let r=at().selection?.route;return wt(r,e,t,n)}s(Tt,"callStudio");function pl(e,t){let n=Ce();
return r=>n!==Ce()||!t()?(dl(r),null):Tt(On,{id:e},3e4)}s(pl,"studioPlayerRequest");async function qd(e=Tt,{catalog:t=!1}={}){let n=await e(Hm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(qd,"readGamesShelf");async function we(e,t={},n,r){let o=ct();if(!o)throw new Gn;return wt(o.route,e,t,n,r)}s(
we,"callStudioOnly");function Ve(e,t){let{message:n,notLoaded:r}=Ae(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(Ve,"studioEr\
ror");function Qe(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Qe,"stored");function Re(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Re,"remember");var Si=null;function hh(e){return Si=e,()=>{Si===e&&(Si=null)}}s(hh,"lendGo");async function $d(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s($d,"insertText");
async function Qk(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await $d(t,n))return!0}return!1}s(Qk,"insertWhenMount\
ed");var Wd=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Jk(e,t,{fresh:n=!1,target:r=ct(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await $d(null,t)){Wd();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await $d(c,t)){Wd();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await Qk(e,"new",t,o)){Wd();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(Jk,"\
sendPromptToChat");var Gt=s(e=>!!e&&e.id!==Kt&&e.source!==!0,"chatless");function tn(e,t,n=null,r=()=>!0){if(r()){if(t.id===Kt)return n?Jk(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Gt(t)){if(n&&Xn("g\
ames.chatPromptRequested",{game:t,prompt:n}),Si){Si("build",t.id);return}Re(e,"page","build")&&Re(e,"buildSelected",t.id),F.navigate(fs)}}}s(tn,"openGameChat");var or=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],sr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function ir(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...or,["ultra","Ultra","Maximum reasoning"]]:or).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(ir,"effort\
Levels");var Bo=s(e=>or.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function bt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(bt,"modelName");
var ys=s(e=>{let{name:t,tags:n}=bt(e);return[t,...n].join(" ")},"modelTitle"),Hd=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Fr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Fr,
"providerMarks");var Xk={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},Zk={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},eA=new Map(Object.entries(Zk).flatMap(([e,t])=>t.map(n=>[n,e]))),gh=s(e=>Xk[eA.get(String(e??"").toLowerCase())]??null,"providerBrand");var tA=[`${q}-session`,"page-art"];function Ro(e=null){let{data:t}=ke({queryKey:tA,queryFn:s(()=>e(Ym,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Ro,"usePageArt");function bh(e){let t=Ro()?.logos,n=gh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(bh,"useProvider\
Logo");function nn({slug:e,letters:t,className:n,fallback:r}){let o=bh(e),i=mm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(nn,"ProviderMark");var Po="*starred",ar=s((e,t)=>`${e}:${t}`,"starKey");function xh(e,t,n,r){return de(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||bt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Po)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(ar(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(xh,"useModelRows");function yh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Po,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(nn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(yh,"ProviderRail");function nA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=bt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(nn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(nA,"ModelRow");function wh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:h,onStar:m,empty:g,withProvider:x}){let b=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(y=>i(y.target.value),"onChange"),onKeyDown:s(y=>{y.key==="Ente\
r"&&b&&!(u&&!c(b))&&(y.preventDefault(),h(b))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(nA,{closed:u&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:m,row:A,starred:p.has(ar(A.provider,A.model)),withProvider:x},ar(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(wh,"ModelList");
var ws=s(e=>()=>{e(),F.navigate?.(Lr("accounts",void 0,rr()))},"connectProvider");function Ei(e){let[t,n]=K(()=>{let o=Qe(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Re(e,"buildModelStars",[...i])},
"toggle")]}s(Ei,"useModelStars");function Ci(e,t,n=null){let[r,o]=K(null),[i,l]=K(""),c=r===Po||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=xh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(h=>{o(h),l("")},"openTab"),query:i,setQuery:l}}s(Ci,"useModelBrowse");function rA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Po)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(rA,"listHead");function oA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Po?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(oA,"\
listEmpty");function Ki({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:h,known:m,narrow:g=!1,many:x=!1,full:b=!1}){let{
activeTab:y,groups:A,needle:v,openTab:S,query:k,setQuery:w}=e,C=t.find(N=>N.slug===y)??null;return[a(yh,{marks:n,onConnect:d,onTab:S,providers:t,tab:v?null:y},"rail"),a(wh,{empty:oA(e,p,h,m),full:b,groups:A,
head:rA(e,C,g,u),many:x,marks:n,onChoose:c,onStar:s(N=>o(ar(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&y===Po},"list")]}s(
Ki,"ModelBrowser");var vh=5e3,kh="modelCatalogs",sA=4,Yd=new Map,Vd=null,Ni=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),fl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Qd=s((e,t)=>fl(e).find(n=>n?.slug===
t.slug),"rowOf");function Jd(e){Vd=e??null,Yd.clear()}s(Jd,"keepCatalogs");function Ah(){let e=Qe(Vd,kh);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Ah,"saved");var Sh=s(e=>Yd.get(e)??{providers:Ah().
find(([t])=>t===e)?.[1]},"settledOn");function Eh(e,t){let n=Ni(e),r=Ni(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Eh,"keepListed");function iA(e,t){let n=Sh(e),r=fl(t).map(o=>o.total_models>Ni(o).length?Eh(Qd(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));Yd.set(e,{providers:r}),Re(Vd,kh,[...Ah().filter(([o])=>o!==e).slice(1-sA),[e,r]])}s(iA,"settle");var aA=s((e,t)=>fl(
t).length?{...t,providers:t.providers.map(n=>Eh(Qd(e,n),n))}:t,"keepModels"),lA=s((e,t)=>fl(t).some(n=>Ni(Qd(e,n)).some(r=>!Ni(n).includes(r))),"leavesOut");function Bi(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Sh(c),since:null},h=await r(),m=p.since!==null,
g=m&&d-p.since<vh;return m&&!g&&!lA(p.first,h)?(i?.promise===l&&o()&&iA(c,h),{answer:h,source:c,since:null}):{answer:aA(p.answer,h),latest:h,source:c,since:g?p.since:Date.now(),first:g?p.first:m?null:
h}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?vh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Bi,"catalogRead");var ml=new Set(["openai-codex","openai-api"]),zr=s((e,t)=>ml.has(e)&&t?.fast===!0,"hasFastMode"),vs=s((e,t)=>({model:t.model,provider:t.provider,...e&&!zr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function hl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(hl,"confirmedProvider");function Xd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=hl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(Xd,"allowedDraft");function Zd(e,t){if(!ct()||!e?.latest()||e.owner!==Ce()||e.source!==rr()||e.revision!==ot.get()||e.studio!==So.get()||!Xd(e,t))throw new Error("Choose \
an available studio model.")}s(Zd,"requireDraftRoute");function Ri(e,t){let n=D(t);n.current=t,I(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Ri,"useModelReturn");var eu=0,Ch=he(0);function tu(e,t){let n=de(()=>he(++eu),
[e,t]);return Ri(!0,()=>n.set(++eu)),ue(()=>()=>n.set(++eu),[n]),n}s(tu,"useDraftCatalogVisit");function Mo(e,t=!0,n=Ch){let r=oe(mn),o=oe(F.state.gateway),i=oe(ot),l=oe(So),c=ct(),d=rr(),u=Ge(),p=oe(
n),h=[q,"models",d,e??"profile",r.id,i,l,p],m=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&rr()===d&&Ce()===r&&ot.get()===i&&So.get()===l,"current"),x=Bi(u,h,()=>d,()=>we("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),b=s(S=>No(S,g,x.queryFn),"queryFn"),y=ke({...x,select:e?x.select:S=>S.latest??S.answer,queryFn:b,enabled:m,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Ri(m&&
n===Ch,()=>y.refetch?.({cancelRefetch:!1}));let A=u.getQueryState?.(h)?.dataUpdateCount,v=de(()=>{if(e)return y.data;if(y.isError||y.isPending||!y.data||!c)return null;let S=s((w,C)=>({...w,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(h);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===C},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:h,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:h,queryFn:b,staleTime:0,retry:!1});let w=u.getQueryState(h);return!g()||!w?.
data?null:S(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...S(y.data,A),afterInstall:k}},[e,y.data,y.isError,y.isPending,c,r,i,l,d,A,n,p]);return{...y,data:v}}s(Mo,"useModel\
Options");var Nh="buildModel",nu=he({saves:0,unsaved:null});function gl(e){let t=Qe(e,Nh);return t&&typeof t=="object"?t:{}}s(gl,"savedDraftModel");function bl(e,t){nu.set({saves:nu.get().saves+1,unsaved:Re(e,Nh,
t)?null:t})}s(bl,"saveDraftModel");var cA=s((e,t)=>!e||!sr(e)&&ir(e).some(([n])=>n===t),"effortAllowed");function Kh({effort:e,...t},n){return e&&cA(n,e)?{...t,effort:e}:t}s(Kh,"withEffort");var To=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Pi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),ru=s((e,t,n)=>Pi(e,t)?.capabilities?.[n]??null,"modelCaps"),Mi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function xl(e,t){let{unsaved:n}=oe(nu),r=Mo(null,t,e.modelVisit),o=n??gl(e),i=o.provider||o.model?o:r.data,l=Xd(r.data,i)?i:null,c=To(r.data),d=ru(c,l?.provider,
l?.model),u=Kh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(h=>{(h.effort??"")!==(u.effort??"")&&!Mi(h,r)||bl(e,Kh(h,ru(c,h.provider,h.model)))},"update"),r]}s(xl,"useDraftPick");
function yl(e){let[t,n,r]=xl(e,!0),o=de(()=>To(r.data),[r.data]),i=Pi(o,t.provider)?.slug??t.provider,l=ru(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:zr(i,l),effortOpen:Mi(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...vs(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(yl,"useNewChatModel");var Bh="buildStartWith",Ur=he(!1),ou=null,Rh=null;function su(e){Rh=e}s(su,"setStartPlanListener");function iu(e){ou=e??null;try{Ur.set(ou?.storage?.get(Bh,null)==="plan")}catch{}}s(iu,"restoreStartPl\
an");function au(){let e=s(t=>{Ur.set(t),Re(ou,Bh,t?"plan":"build"),Rh?.(t)},"choose");return[oe(Ur),e]}s(au,"useStartPlan");async function Ti(e,t){let n=await e(jm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Ti,"readGameBuildStatus");async function lr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Tt(zm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ve(n,"save screenshots")}}}s(lr,"saveCapture");function dA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(dA,"annotationText");async function _i(e,t,n,r=()=>!0){if(!t||Gt(t)||!r())return;let{path:o,failure:i}=await lr(t,typeof n.image=="string"?n.image:"");r()&&(await tn(e,t,dA(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(_i,"annotateGame");async function Ii(e,t,n,r=()=>!0){if(!t||Gt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await lr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await tn(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Ii,"askAboutGame");var Lt=he(null),ks=new Set,Di=new Map;function wl(e,t=()=>{}){let n=[...ks].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(wl,"afterSaves");var _t=s((e,t=()=>{})=>{if(Lt.get()!==e&&!Di.has(e)){let n=s(o=>()=>{Di.delete(e),o()},
"settled"),r=wl(n(()=>Lt.set(e)),n(t));r&&Di.set(e,r)}},"claimLive"),hn=s(e=>{Di.get(e)?.(),Di.delete(e),Lt.get()===e&&Lt.set(null)},"releaseLive"),As=s((e,t)=>Lt.get()===e?wl(t):t(),"leaveLive");var uA=he(null),kl="emulatorGame";function Ph(e){let t=Qe(e,kl);return typeof t=="string"&&t?t:null}s(Ph,"pickedGame");function Mh({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=D(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ue(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(Mh,"useMountedGame");function Oi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Oi,"playerBackend");var vl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function lu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=Ge(),c=D(null),d=D(!1),u=D(null),p=Ce(),h=at().selection,m=Oi(p,h),g=n.data?.routeRevision??0,x=e==="ok",b=x&&t()&&Zt(p,m.route,g),y=x||e==="checking",A=c.current,v=A&&Zt(A.owner,A.route,A.revision),
S=v&&A.key===m.key,k=S||v&&A.owner===p&&A.connection===m.connection&&!!A.route!=!!m.route,w=v&&(y&&A.owner===p||(h?.route?S:p.connectionId===A.owner.connectionId&&(A.route||p.profile===A.owner.profile))),
C=b?{...m,owner:p,revision:g,frameKey:k?A.frameKey:JSON.stringify([m.key,g]),token:S?A.token:{}}:(y||e==="failed")&&w?A:null,N=b;ue(()=>(c.current=C,d.current=N,()=>{d.current=!1}),[C,N]);let E=oe(Lt),
B=E==="page",R=D(null),U=oe(i?.mountedGame??uA),T=!N&&!!(C&&B&&R.current),P=!N&&!!(C&&o==="build"&&i&&(U||u.current===i));ue(()=>{u.current=P?i:null},[P,i]);let M=s(()=>!!(C&&p===Ce()&&c.current?.token===
C.token&&Zt(C.owner,C.route,C.revision)),"stillCurrent"),L=s(()=>Oi(p,at().selection).key===C.key,"onServingBackend"),z=D(null);ue(()=>{z.current=()=>d.current&&M()&&t()&&L()});let G=C?.token,W=Me(()=>!!(G&&
p===Ce()&&G===c.current?.token&&z.current?.()),[p,G]),H=s(()=>{if(!M()||!vl(C,c.current))return!1;let Q=F.state.focusedSessionId.get()??null,$=l.getQueryData([...en,Q,p.profile,p.connectionId,...r.slice(
5)]);return $?.routeVisit!==p.stamp||vl(C,Oi(p,$.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:B,frameRef:R,buildFrame:U,retainingEmulator:T,retainingBuild:P,canUseBackend:W,actionsReady:N,
canMovePlayer:s(()=>H()&&vl(C,Oi(p,at().selection)),"canMovePlayer"),readMetadata:s((Q,$)=>No(Q,H,()=>$((ie,re)=>{let ee=Oi(p,at().selection),Se=vl(C,ee)?ee.route:C.route;return wt(Se,ie,re)})),"readM\
etadata"),canHandoff:!!(C&&m.key===C.key),playerTarget:C?.frameKey??"null",gamesProfile:C?.viaProfile??null,metadataScope:C?.key??null}}s(lu,"usePlayerContinuity");var _o=he({});function cu({gameId:e,...t}){_o.set({..._o.get(),[e]:t})}s(cu,"notePresented");function Th(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=we(
tl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ae(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:_o.get(),since:n,
capture:o,startedChat:e}}s(Th,"selectionState");async function Al(e,t){let n=Th(e,t);return await n.capture(),n}s(Al,"playerSelection");function du(){let e=he(Th()),t=he(null),n=null,r=s(i=>As(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Al():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(du,"createBuildPlayerVisit");var xt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Ft=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),TM=Object.freeze(["full","screen","device"]),_M=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Io=160,Sn=144,_h=850/1440,Ih=.621177;var jr=Object.freeze(["fit",2,3,4]),Sl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),pA=s(e=>({width:Io*e,height:Sn*e}),"screenAt"),fA=s(e=>{let t=Io*e/Ih;return{width:t,height:t/_h}},"deviceAt");function mA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(mA,"largestStep");function Dh(e,t,n){let r=e==="device"?fA:pA,o=mA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:jr.filter(l=>l==="fit"||l<=o)}}s(Dh,"playerSize");var Lh="inlinePlayer",Oh={view:"screen",scale:"fit",finish:"",panel:!1},uu=he(null);function Fh(e){let t={...Oh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:jr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Oh.finish,panel:t.panel===!0}}s(Fh,"clean");var Gh=s(e=>uu.get()??Fh(e.storage.get(Lh,null)),"current");function Gi(e){
let t=oe(uu)??Gh(e),n=Me(r=>{let o=Fh({...Gh(e),...r});e.storage.set(Lh,o),uu.set(o)},[]);return[t,n]}s(Gi,"usePlayerPrefs");var El=new Map,Li;function hA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Li??=new IntersectionObserver(n=>{for(let r of n)El.get(r.target)?.(r.isIntersecting)}),El.set(e,t),Li.
observe(e),()=>{El.delete(e),Li.unobserve(e),El.size||(Li.disconnect(),Li=null)}}s(hA,"observe");function Do(e=!0){let t=D(null),[n,r]=K(!1);return I(()=>e&&t.current?hA(t.current,r):void 0,[e]),[t,n]}
s(Do,"useOnScreen");var gA={get:s(()=>null,"get")};function zh(e,t){let n=oe(F.state.profile??gA),r=at().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ke({queryKey:[q,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Tt(
Wm,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(zh,"useGameImageQuery");function rn(e,t){return zh(e,t).image}s(rn,"useGameImage");function cr(e){let[t,n]=Do(!!e?.imageVersion),{image:r,pending:o}=zh(
e,n);return[t,r,o]}s(cr,"useVisibleGameImage");function Oo({game:e,...t}){let[n,r,o]=cr(e);return a(It,{...t,image:r,imageRef:n,pending:o})}s(Oo,"Cartridge");function It({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,h=e?.cover,m=D(!1);return m.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!h?f("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(It,"CartridgeButton");var pu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ss(e){return`Build ${pu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ss,"buildPrompt");function fu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[q,"games",t.profile,t.scope,t.key]:[q,"games",o,i],u=at(),p=s((N,E)=>t?
No(N,()=>t.current(u),()=>E(t.request)):l(N,E),"read"),h=JSON.stringify(d),[m,g]=K(null);m&&e&&(m.scope!==h||m.id!==c)&&g(null);let x=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?E=>t&&E.state?.data&&
!E.state.error?Eo:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),b=ke({...x(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,E=>qd(E,{catalog:!0})),"queryFn")}),y=ke({...x(r&&!n),queryKey:d,
queryFn:s(N=>p(N,qd),"queryFn"),placeholderData:s(()=>b.data,"placeholderData")}),A=!b.data&&y.data?{...b,data:y.data}:b,v=Array.isArray(y.data?.games)?y.data.games:[],S=(y.data??b.data)?.demo,k={...wo,
...S&&typeof S=="object"?S:{},id:Kt},w=m?.scope===h&&m.id===c?b.data?.games.find(N=>N.id===c):null;return{games:y,demo:k,gameList:v,shelf:n?A:y,catalogPick:w,seedPlay:s(N=>g({id:N,scope:h}),"seedPlay")}}
s(fu,"useGamesShelf");function vt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(vt,"formatBytes");function Uh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(Uh,"ago");function mu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=D(n);i.current=n,I(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(mu,"useVisibleInterval");function En(e,t=1e3){let[n,r]=K(()=>Date.now());return mu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(En,"useNow");function Es(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Es,"spanWords");function Fi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Fi,"clock");function Cs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Cs,"timeOfDay");function Ks({since:e}){let t=En(!!e);return e?Fi(t-e):""}s(Ks,"Elapsed");var Cl={gbstudio:"GB Studio",gbdk:"GBDK"},Ns={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function hu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Cl[e.kind]??e.kind??null:null,e.rom?.size?vt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Uh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(hu,"gameMeta");function gu(e){return`The last build of ${pu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(gu,"fixPrompt");function bu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=Ge();I(()=>hs("games.removed",l=>{let c={queryKey:[q,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(bu,"useRemovedGames");var xu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",ze="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var gn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Dt({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(Dt,"ExternalLink");function jh({command:e}){return f("div",{style:{...xu.row,gap:4},children:[a("code",{className:"font-mono",style:xu.code,children:e}),a(Va,{appearance:"icon",label:"Copy command",
text:e})]})}s(jh,"CommandLine");async function on(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(on,
"revealOrCopy");function qh({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Dt,{ctx:e,href:gn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(qh,"Footer");function Bs({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Bs,"PageHead");function Rs({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=K(!1);return a(Mt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Rs,"AsyncButton");function Cn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Cn,"Lede");function zi({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(zi,
"Small");var Wh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function et({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Wh,pathLength:100}),a("path",{className:"run",d:Wh,pathLength:100})]}),a("span",{children:e})]})}
s(et,"Working");function Kl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Kl,"playableSha");function bA(e){return e?.web?.buildId??Kl(e)}s(bA,"playableIdentity");function Go(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=bA(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Go,"playableUpdate");function Hh(e,t){return t?.isError?Ae(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ve(t.error,"run the player"):e?.
id===Kt&&t?.data?.error?String(t.data.error):null}s(Hh,"playerFailure");function Kn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Hh(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Kn,"PlayerNotice");function $h({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(et,{children:`Starting the player for ${e.title}…`})})}s($h,"Starting");
var xA=8e3;function yA(e,t){let[n,r]=K(null);return I(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),xA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(yA,"useFrameShown");function Nn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:h=null}){let m=yA(c??null,o),g=null;if(e){let x=n?.data;Hh(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Cn,{children:x.error}),Gt(e)?null:a(Rs,{icon:"comme\
nt-discussion",run:s(()=>tn(u,e,Ss(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[m?null:a($h,{game:e},"starting"),a(cm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a($h,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(et,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}s(Nn,"PlayerStage");function dr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Cn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(dr,"PlayerAway");var Ms=he(new Map),Ps=null;function Yh(e){return oe(Ms).get(e)??{}}s(Yh,"useInstallation");function Vh(e,t){ue(()=>{if(t)return Ps=e,()=>{Ps===e&&(Ps=null)}},[e,t])}s(Vh,"usePlayingRequest");function yu(e,t){
Ms.set(new Map(Ms.get()).set(e,t))}s(yu,"update");function wu(e,t){return Ms.get().get(e)?.pending?!1:(yu(e,{pending:t,held:null,saving:[]}),!0)}s(wu,"restoreSwap");async function vu(e,t){let n=Ms.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Ps?.id===e?Ps:null,o=r?[...ks].map(l=>l()).filter(Boolean):[];if(yu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Ui(e,t,!1),"Could not save the game. Try again."}s(vu,"holdForSwap");function Ui(e,t,n){let r=Ms.get().get(e);if(r?.pending===t){if(!n&&r.held===Ps)for(let o of r.
saving)o.resume();yu(e,{revision:n?t:r.revision})}}s(Ui,"finishSwap");var Qh=0,Ts=Ot(!0),ur=Ot({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Jh=he(null),Zh=he(null),eg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function wA(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||eg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>wt(i.route,On,c,d),"queryFn")}).catch(()=>{})}s(wA,"recoverOpen");function ku(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[q,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:eg(l)+ +(l.state.fetchStatus!=="idle")}]));Zh.set({target:t,isCurrent:n,attempts:i})}s(ku,"recoverPlayerOpens");function Xh(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Xh,"unavailable");function Lo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=Ye(Ts),{revision:p,
pending:h,held:m}=Yh(t),g=u&&d&&!h,x=Ge(),b=oe(Zh);oe(F.state.connectionId??Jh),oe(F.state.profile??Jh);let y=Ce(),[A,v]=K(null),[S,k]=K(()=>({target:c,visit:y,id:t,reload:n,revision:p,enabled:r,empty:Xh(
o,null),key:++Qh})),[w,C]=K(null),N=A?.key===S.key?A:null,E=Xh(o,N),B=l&&g?Go(o,N):null,R=S.visit!==y&&(!N||c===null&&S.visit.connectionId!==y.connectionId),U=S.id===t&&S.revision!==p,T=U||R||S.target!==
c||S.id!==t||S.reload!==n||S.enabled!==r||S.empty!==E||B&&B!==S.build,P=T&&!U&&r&&!!N&&w!==S.key,M=T&&!P?{target:c,visit:y,id:t,reload:n,revision:p,enabled:r,empty:E,build:B,key:++Qh}:S;M!==S&&k(M),I(
()=>{P&&wl(()=>C(S.key))},[P,S.key,c,t,n,B]);let L=de(()=>[q,"player",...e?[e]:[],M.id,M.reload,M.key],[e,M]),z=ke({queryKey:L,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),G=h&&M!==m?{isPending:!0}:z,{url:W,buildId:H,romSha256:V,builtAt:se}=G.data??{};return Vh(M,r&&!!W),I(()=>{if(!r||!g||!b)return;let Q=x.getQueryCache().find({queryKey:L,exact:!0}),$=b.attempts.
get(Q);$&&(b.attempts.delete(Q),wA(x,Q,M.id,$,b))},[r,g,b,x,L,M.id]),I(()=>{r&&W&&v({key:M.key,url:W,buildId:H,romSha256:V,builtAt:se})},[M.key,r,W,H,V,se]),{player:G,opened:`${M.target}:${M.id}:${M.reload}\
:${M.revision??""}`}}s(Lo,"usePlayerQuery");function Nl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Nl,"backgroundOf");var vA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,kA=/^#[0-9a-f]{6}$/i;var qr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ji=s(e=>typeof e=="string"&&e.length<=4e6&&vA.test(e)?e:"","cleanImage"),tg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&kA.test(t)):null,"cleanColors");function ng(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[qr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:qr(
n,600)]))}s(ng,"cleanMetadata");function AA(e,t){let n=tg(e?.colors),r=tg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:qr(e?.id,200),name:qr(e?.name,120),role:qr(e?.role,40),
metadata:ng(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ji(e?.image)}}s(AA,"cleanMark");var Au=s(e=>Array.isArray(e)?e.slice(0,20).map(AA).filter(t=>t.id):[],"cleanMarks");function rg(e){
return{target:{name:qr(e?.target?.name,120),role:qr(e?.target?.role,40),metadata:ng(e?.target?.metadata)},note:qr(e?.note,2e3),image:ji(e?.image)}}s(rg,"cleanNote");var og={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},sg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},ig=s(e=>Object.hasOwn(sg,e)?sg[e]:e.length===1?e.toUpperCase():e,"cap"),SA=new Set(["shift","control","alt","meta","tab","escape"]);function Su(e){
let t=new Map;for(let[r,o]of Object.entries(og)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!SA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(og).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(ig(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Su,"bindingsFor");var ag=Su(),qi=ag.buttons;function lg(e,t=ag){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?ig(n):null}
s(lg,"gameKey");var CA="input, textarea, select, [contenteditable]",KA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",NA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",cg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),BA=2500;function RA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Nl(e.parentElement,getComputedStyle).css,ink:t.color}}s(RA,"appColours");function PA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(PA,"themeCss");function Eu(e,t){let n=e.target;return!lg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(CA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(KA):!e.key.startsWith("Arrow")||!n?.closest?.(NA)}s(Eu,"forwardsGameKey");function Ln({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=K(!1),[
d,u]=K(cg),[p,h]=K([]),m=D(new Map),g=D(0),x=D({}),b=D(),y=D(!o),A=D(!1),v=D(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let S=Me(M=>{try{t.current?.contentWindow?.postMessage(M,"*")}catch{}},
[]),k=Me((M,L={})=>S({cs:"cmd",...L,type:M}),[]),w=Me(()=>k(x.current.visible?xt.RELEASE:xt.HOLD),[]),C=D(""),N=Me(M=>{let L=t.current?PA(RA(t.current)):"";L&&!(M&&L===C.current)&&(C.current=L,k(xt.THEME,
{css:L}))},[]),E=Me(()=>{for(let{key:M,code:L}of v.current.values())k(xt.KEY,{key:M,code:L,down:!1});v.current.clear()},[]),B=Me(()=>{b.current=void 0,u(cg),h([]),v.current.clear(),A.current=!1;for(let M of m.
current.values())M();m.current.clear()},[]);I(B,[i,B]),I(()=>{if(!o)return;let M=s(L=>{y.current=!!(o.current&&L.target&&o.current.contains(L.target)),y.current||E()},"arm");return window.addEventListener(
"pointerdown",M,!0),window.addEventListener("focusin",M,!0),()=>{window.removeEventListener("pointerdown",M,!0),window.removeEventListener("focusin",M,!0)}},[]);let R=Me((M,L,z=BA)=>new Promise(G=>{let W=++g.
current;m.current.set(W,(H=L)=>G(H)),k(M,{id:W}),e.setTimeout(()=>{m.current.has(W)&&(m.current.delete(W),G(L))},z)}),[]);I(()=>{let M=s((G,W)=>{let H=m.current.get(G);H&&(m.current.delete(G),H(W))},"\
answer"),L={[Ft.LISTENING]:G=>{B(),A.current=G.saves===!0,w(),N(!1)},[Ft.FOCUS]:G=>c(!!G.value),[Ft.SNAP]:G=>M(G.id,ji(G.url)),[Ft.STATE]:G=>{N(!1),b.current=Su(G.controls),u({key:x.current.frameKey,buttons:b.
current.buttons,ready:!0,paused:!!G.paused,muted:!!G.muted,annotating:!!G.annotating,recording:!!G.recording})},[Ft.MARKS]:G=>h(Au(G.marks)),[Ft.TAKEN]:G=>M(G.id,{image:ji(G.image),marks:Au(G.marks)}),
[Ft.FLUSHED]:G=>M(G.id,G.kept===!0),[Ft.NOTE]:G=>{x.current.onAnnotate?.(rg(G))},[Ft.LOG]:G=>G.level==="error"&&console.warn("[Chromatic player]",String(G.text??"").slice(0,500))},z=s(G=>{let W=t.current,
H=G.data;W&&G.source===W.contentWindow&&H&&typeof H=="object"&&L[H.cs]?.(H)},"onMessage");return window.addEventListener("message",z),()=>window.removeEventListener("message",z)},[]),I(()=>{if(!n)return;
let M=s(L=>{let z=L.type==="keydown",G=L.code||L.key,W=v.current.get(G);if(!z&&W){v.current.delete(G),k(xt.KEY,{...W,down:!1});return}!t.current||!y.current||!Eu(L,b.current)||(L.preventDefault(),L.repeat||
(z&&v.current.set(G,{key:L.key,code:L.code}),k(xt.KEY,{key:L.key,code:L.code,down:z})))},"forward");return window.addEventListener("keydown",M),window.addEventListener("keyup",M),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",M),window.removeEventListener("keyup",M),window.removeEventListener("blur",E),E()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let M=new MutationObserver(()=>N(!0));return M.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>M.disconnect()},[n,i]),
I(w,[n,i]),I(()=>{let M=s(()=>A.current?{kept:R(xt.FLUSH,!1),resume:s(()=>k(xt.RESUME),"resume")}:null,"save");return ks.add(M),()=>ks.delete(M)},[]);let U=Me(M=>k(xt.PRESS,{action:M}),[]),T=Me(()=>R(
xt.SNAP,""),[]),P=Me(()=>R(xt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:U},marks:p,snap:T,send:k,press:U,takeMarks:P}}s(Ln,"usePlayerBridge");function dg(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(dg,"shrinkFrame");function ug({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=K(null),u=D(null),p=D(new Set),h=Ge();return ue(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let m=u.current,g=0,x,b=s(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=s(async v=>{
if(!b(v))return;let S=await i(),k=b(v)?await dg(S):"";if(b(v)){if(!k){m.attempts+=1,A();return}p.current.add(r);try{await Tt($m,{id:r,png:k}),h.invalidateQueries({queryKey:[q,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ae(w).message)}}},"capture"),A=s(()=>{let v=++g;x?.(),b(v)&&m.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{y(v)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,o,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}s(
ug,"useTitleScreen");function Cu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:h,optionsOpen:m,page:g,pageLive:x,playerTarget:b,
readMetadata:y,returning:A,retainingBuild:v,retainingEmulator:S,running:k}){let w=g==="emulator",[C,N]=K(()=>({id:Ph(o),reload:0})),[E,B]=K(!1),[R,U]=K(null),[T,P]=K(!1),M=!!(C.id&&C.id!==Kt),L=e&&M,z=ke(
{queryKey:[q,"gameBuildStatus",c,C.id,h],queryFn:s(Oe=>y(Oe,Y=>Ti(Y,C.id)),"queryFn"),enabled:L,refetchInterval:L&&w&&x?5e3:!1,refetchOnWindowFocus:w&&x,retry:!1}),G=z.data?.game,{games:W,shelf:H,demo:V,
gameList:se,catalogPick:Q,seedPlay:$}=fu({enabled:e,returning:A,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:C.
id});bu({emulator:S?C.id:null,inline:v?t:null,refetchBuild:z.refetch,refetchShelf:W.refetch,isCurrentGateway:u});let ie=H.isError?Ve(H.error,"list your games"):null,re=se.find(Oe=>Oe.id===C.id),ee=z.data?.
code==="NO_GAME"&&!z.isFetching&&!z.isError,Se=M&&(k||S)&&ee,ae=Se||C.id===Kt||!C.id?V:G?{...Q??re,...G}:Q??re??null,_=Mh({frameRef:x?i:null,target:b,profile:c,selection:C,game:ae}),J=_?null:z.isError?
Ve(z.error,"read the game build"):ie;I(()=>{Se&&(N(Oe=>({id:null,reload:Oe.reload})),Re(o,kl,null))},[Se,C.id]),I(()=>{w&&_&&B(!0)},[w,_?.id]),I(()=>{w&&k&&p===null&&_t("page")},[w,k,p]),I(()=>()=>hn(
"page"),[]);let{player:te,opened:fe}=Lo({id:_?.id??null,reload:C.reload,game:G,queryFn:pl(_?.id,()=>!!ae&&n()),enabled:(k||S)&&E&&!!_&&x,canRequest:e&&!!ae,target:b}),ye=D(null),_e=Go(z.isError?null:G,
te.data),pe=!!(x&&_e&&R!==_e),Ie=k&&!l&&(E||w),ce=(Ie||S)&&x&&_&&te.data?.url&&!te.isError&&!te.data.error?`${fe}:${te.data.url}`:null,le=!!(Ie||ce)&&x&&w,je=Ln({ctx:o,frameKey:ce,frameRef:i,onAnnotate:s(
Oe=>_i(o,_,Oe,r),"onAnnotate"),visible:le&&!m}),st=s(()=>Ii(o,_,je.snap,r),"ask"),$e=z.isError?null:G,Ue=rn($e,e&&w&&x),ne=e&&w&&x&&$e?.id===_?.id&&Ue&&!Ue.thumb?$e?.id:null,be=le&&je.frame.ready&&!je.
frame.paused,De=ug({ctx:o,frameKey:ce,frameRef:i,gameId:ne,playing:be,snap:je.snap,canUseBackend:r});return{ask:st,bridge:je,capturesOpen:T,currentBuild:_e,frameKey:ce,game:_,gameError:J,gameList:se,games:W,
libraryError:ie,onEmulator:w,onFrameLoad:De,play:s(Oe=>{As("page",()=>{$(Oe),N(Y=>({id:Oe,reload:Y.reload+1})),Re(o,kl,Oe)}),d("emulator")},"play"),player:te,playerVisible:le,rebuilt:pe,selected:ae,setCapturesOpen:P,
setDismissed:U,setEmu:N,shelf:H,showPlayerStage:Ie,stageRef:ye}}s(Cu,"useStudioEmulator");var pg="96px",fg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${X};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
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
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${X};font-style:normal;letter-spaci\
ng:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,mg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,hg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${pg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${pg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
font:700 18px ${X};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:\
2px
solid var(--ui-accent);outline-offset:4px}`,gg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var _s=[],Ku=new Set,bg=s(()=>{for(let e of Ku)e()},"changed");function Nu(){return _s.length?_s[_s.length-1].id:null}s(Nu,"wantedBackground");function xg(e){return Ku.add(e),()=>Ku.delete(e)}s(xg,"on\
BackgroundChange");function Wr({id:e}){return ue(()=>{let t={id:e};return _s.push(t),bg(),()=>{_s.splice(_s.indexOf(t),1),bg()}},[e]),null}s(Wr,"Background");function MA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(MA,"noProviderReady");function yg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!MA(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Be} profile yet.`}),` ${Ee} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Be}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(Lr("accounts",void 0,rr())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(yg,"ProviderNoti\
ce");function wg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Be,t.installation,t.session])}s(wg,"studioWorkspace");function $r(e,t){
return e.workspace?t+":"+e.workspace:t}s($r,"workspaceKey");function vg(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Qe(e,t);if(n==null)continue;let r=$r(e,t);Re(e,r,n)&&Re(e,
t,null)}}s(vg,"restoreWorkspace");var Wi=new Map;function kg(e){Wi.clear(),iu(e),su(t=>{for(let n of Wi.values())n.value.get().idea||n.edit({plan:t})})}s(kg,"registerDrafts");function Ag(e){let t=$r(e,"buildNewGame");if(!Wi.has(t)){let n=Qe(
e,t),r=he({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Ur.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Re(e,t,c.idea||c.plan!==Ur.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Ur.get()})},"clear");Wi.set(t,{value:r,starting:he(!1),edit:o,clear:i})}return Wi.get(t)}s(Ag,"newGameDraft");var TA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Bl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Ag(e),h=oe(c),m=h.idea,g=h.plan?"plan":"build",x=s(k=>u({idea:k}),"setIdea"),b=s(k=>u({plan:k==="plan"}),"setMode"),y=oe(d),A=D(null);ue(()=>{let k=A.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[m]),ue(()=>{let k=A.current;if(!(!k||!t)){if(t.current){let{start:w,end:C,direction:N}=t.current;t.current=null,k.focus(),k.setSelectionRange(
w,C,N)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!m.trim()||
l)){d.set(!0);try{await n({idea:m,name:"",plan:g==="plan"})===!0&&p(h)}finally{d.set(!1)}}},"start"),S=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g===
"build"?"plan":"build";b(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:y,onChange:s(k=>x(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:A,rows:3,value:m}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||y||l||!m.trim(),onClick:s(()=>{v()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:y?"Starting…":"Start"},"label")]})]})]}),n&&a(yg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:TA.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>b(k.id),"onClick"),onKeyDown:S,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Bl,"BuildNewGame");function _A(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(_A,"createSlots");var Bu=_A();
function Hr({name:e,props:t={},slots:n=Bu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Hr,"Slot");var sn=Ot(null),Iu=Ot(!1),pr=new Map,Fn=new Map,Pl=new Set,Yr=new Set,Mu=he(0),Sg=200,Ru=32*1024*1024,IA=15e3,$i={state:"loading"},Eg={state:"none"},Rl=0,Pu=0,Tu=!1,Cg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),_u=s(e=>pr.get(e)??Fn.get(e),"findAsset"),Kg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>IA,"expired");function Du(e){let t=Fn.get(e);t&&(Rl-=t.bytes,Fn.delete(e),Pl.delete(e))}s(Du,"dropCac\
hedAsset");function DA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=Fn.size<Sg&&Rl+r<=Ru;if(!(r>Ru||!e.listeners.size&&!o))for(e.bytes=r,Fn.set(e.
key,e),e.listeners.size||Pl.add(e.key),Rl+=r;Fn.size>Sg||Rl>Ru;)Du(Pl.values().next().value??Fn.keys().next().value)}s(DA,"keepCachedAsset");async function OA(e){let{path:t,version:n,root:r}=e,o=Eg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await we(xm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(pr.get(e.key)===e&&!(!e.listeners.size&&(pr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),DA(e);for(let i of e.listeners)i(o)}}s(OA,"loadAsset");
function GA(){for(Tu=!1;Pu<4&&Yr.size;){let e=Yr.values().next().value;if(Yr.delete(e),!e.listeners.size){pr.delete(e.key);continue}Pu+=1,OA(e).finally(()=>{Pu-=1,Ng()})}}s(GA,"pumpAssets");function Ng(){
!Tu&&Yr.size&&(Tu=!0,queueMicrotask(GA))}s(Ng,"scheduleAssetPump");function Ou(e,t,n,r){let o=Cg(e,t,n),i=_u(o),l=Kg(i);if(i?l?(Du(o),i.result=$i,i.failedAt=0,Yr.add(i)):Fn.delete(o)&&(Fn.set(o,i),Pl.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:$i,failedAt:0},Yr.add(i)),pr.set(o,i),i.listeners.add(r),Ng(),l)for(let c of i.listeners)c(i.result);else i.result!==$i&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||pr.get(o)!==i||(Yr.delete(i)||i.result!==$i)&&pr.delete(o)})}}s(Ou,"subscribeAsset");function Ml(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of Fn)n(o)&&Du(r);for(let[r,o]of pr)n(o)&&(pr.delete(r),Yr.delete(o));Mu.set(Mu.get()+1)}s(Ml,"forgetAsset");
function Gu(){return oe(Mu)}s(Gu,"usePutBack");function zt(e,t){let n=Gu(),r=Ye(sn),o=Ye(Iu),i=e?Cg(e,t,r):null,l=i&&!o?Kg(_u(i)):!1,c=Me(d=>e&&!o?Ou(e,t,r,d):()=>{},[e,t,r,n,l,o]);return hm(c,()=>i?_u(
i)?.result??$i:Eg)}s(zt,"useAsset");function Vr(e,t){let n=Ye(sn),r=zt(e,t),{state:o,asset:i}=r,l=D(null);ue(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Vr,"useAssetPreview");var Bg={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Lu({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=Bg[n]??Bg.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Lu,"UpdateChip");var Tl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],fr="update",bn="updatePending",LA=3e5;function an(e,t,n,r){return wt(e.route,t,n,r)}s(
an,"requestOn");async function Fu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=F.state.profile?.get?.()??null}catch{n=null}if(t===n)return{route:null,profile:t};if(typeof F.
profileRoutes!="function"||typeof F.requestProfile!="function")return null;let o=(await F.profileRoutes().catch(()=>[])??[]).find(i=>rt(i)===t);return o?{route:o,profile:t}:null}s(Fu,"installTarget");
async function _l(e=!1){let t=Ce(),n=ct();if(n)return{route:n.route,profile:Be,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function"){if(e)throw new Error("this Hermes ca\
nnot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>rt(i)===Be&&(i.connectionId??"local")===(t.connectionId??"local"));if(o)return{route:o,profile:Be,owner:t};
if(e)throw new Error("the hermretro profile is not reachable right now");return null}s(_l,"studioReloadTarget");var FA=new Set(["starting","working","waiting","streaming"]);async function xn(e){if(!e)
return[];let t=await an(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>FA.has(n?.status)).map(
n=>String(n.title||n.preview||"a chat").trim())}s(xn,"busyChats");function Fo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You ca\
n ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}s(Fo,"busySentence");function Rg(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}s(Rg,"pluginRow");async function Hi(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}s(Hi,"refreshDesktopHalf");async function zA(e){if(e.owner&&e.owner!==Ce())return!1;let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!="function")return!1;
let i=rt(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&rt(c)===i),!t||o!==Ce())return!1}let n=s(o=>F.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}s(zA,"reloadStudio");async function Pg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Be&&e.profile!==Be){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await an(e,nl,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}o(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await zA(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(Pg,"loadIntoStudio");async function Yi({install:e,studio:t,options:n={},resume:r=!1,busy:o=s(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=s(()=>{},"onStep"),onWaiting:c=s(()=>{},"onWaiting"),installed:d=s(()=>{},"installed"),refused:u=s(()=>{},"refused"),remember:p=s(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await o()}catch(v){return{kind:"failed",error:`Could not check whether a game is being built (${String(v?.message??v)})`}}if(g.length)return{kind:"busy",chats:g};let x=await i();if(x)return{
kind:"failed",error:x};l(0),d();let b=s(v=>(r||u(),v),"refuse"),y;try{y=await an(e,"plugins.manage",{action:"update",name:q,...n},LA)}catch(v){let S=String(v?.message??v??"The update did not finish.");
return typeof v?.code=="number"?b({kind:"failed",error:S}):{kind:"partial",error:`Hermes's answer was lost (${S}), so the update may not have finished`}}if(y?.scan_blocked){let v=Array.isArray(y.scan_findings)?
y.scan_findings:[];return b(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:v,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return b(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return b({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return b({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let v=await Pg({install:e,studio:t,busy:o,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!v.ok)return{kind:"partial",error:v.error};A=!v.reloaded||A}return l(
2),p({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await Hi()}}s(Yi,"runUpdate");async function Vi({install:e,studio:t,busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await Pg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.ok?u.reloaded?(o(),{kind:"reloaded",pageRefreshed:await Hi()}):
{kind:"restart"}:{kind:"failed",error:u.error}}s(Vi,"runReload");var zu=he(!1);function Nt(){return!!zu.get()}s(Nt,"isUpdating");function Qi(){return!!oe(zu)}s(Qi,"useUpdating");function yn(e){zu.set(!!e)}s(yn,"setUpdating");var ln="hermretro is updating. You can s\
tart again in a moment.";var Uu={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Il(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Uu[e.key]&&r.length?r[(o+Uu[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Il,"moveFocus");function Ji(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Uu[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(Ji,"radioProps");var Is="[role^=menuitem]";function Bn(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=D({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},I(()=>{if(!e)return;let h=i??window,m=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(c&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return h.addEventListener(r,m,o),l&&window.addEventListener("keydown",g,o),()=>{h.removeEventListener(r,m,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(Bn,"useDismiss");function ju(){let[e,t]=K(!1),n=D(null),r=D(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return Bn(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
I(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Is))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(ju,
"usePop");var qu=s(e=>e.target.matches(Is)?Il(e,e.currentTarget,Is):null,"menuKeys");var UA=[["new","New"],["fixed","Fixed"]];function jA({release:e,dated:t}){let n=UA.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(jA,
"Release");function Xi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(jA,{dated:t.length>1,release:n},n.version))}):null}s(
Xi,"ReleaseNotes");function zn({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(O,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,o?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(zn,"UpdateHead");var Un=s(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),mr=s(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Zi({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(O,{name:"clock",size:13}),e]}):null}s(Zi,"WaitLine");function Dl({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
s(Dl,"UpdateButton");function Wu({update:e}){let t=D(null),{card:n,later:r}=e;return Bn(!!n,t,r),n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dial\
og",children:[a(zn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.latest},"h"),a(Xi,{releases:e.notes},"n"),a(Zi,{text:e.blocked},"w"),a(Un,{children:[a(j,{onClick:r,size:"sm",variant:"g\
host",children:"Later"},"later"),a(mr,{},"fill"),a(Dl,{update:e},"go")]},"f")]})}):null}s(Wu,"UpdateCard");function qA({step:e,waiting:t}){let n=t?.length?Tl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Tl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(qA,"Steps");function WA({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(WA,"Findings");var Ol=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function $A(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(zn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Tl.length*100}%`}})},"bar"),a(qA,{step:e.step,waiting:e.waiting},"s"),a(Un,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(zn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Ol(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(WA,{review:e.review},"f"):null]},"b"),a(Un,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(mr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(zn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ol(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Un,{children:[r,a(mr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(zn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Ol(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Zi,{text:e.blocked},"w"),a(Un,{children:[r,a(mr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(zn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ol(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Un,{children:[a(mr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(zn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Xi,{releases:e.
installedNotes},"n"),a(Un,{children:[f("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),"Ready to use"]},"ok"),a(mr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(zn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Xi,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(Zi,{text:e.blocked},"w"),a(Un,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(mr,{},"fill"),a(Dl,{update:e},"go")]},"f")]}}s($A,"content");var HA='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function $u({
update:e}){let{open:t,phase:n,setOpen:r}=e,o=n!=="updating",i=s(()=>r(!1),"close"),l=D(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,u=s(()=>[...l.current?.
querySelectorAll(HA)??[]],"inside");(u()[0]??l.current)?.focus();let p=s(h=>{if(h.key!=="Tab")return;let m=u();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),x=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[x].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!o)return;let d=s(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,o]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:s(d=>{o&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:$A(e,o?i:null)})}):null}s($u,"UpdateDialog");var Hu=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${X};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${X};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${X}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${X};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${X};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${X};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;function Mg({maintain:e,running:t,ready:n,revision:r,enabled:o,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let h=D(null),[m,g]=K(0);return I(()=>{!e||!t||!n||!r||!o||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,yn(!0),(async()=>{let x=null;try{if(await u()){h.current=null;return}x=[q,"status"];let b=await e("maintain",{revision:r},315e3);x=["updat\
ed","current"].includes(b.result)?[q]:null}catch{h.current=null}finally{l.current=!1,yn(!1),g(b=>b+1),x&&p.invalidateQueries({queryKey:x})}})())},[t,n,r,d,i,c,e,o]),m}s(Mg,"useMaintenance");function Tg(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Tg,"parts");function _g(e,t){let[n,r]=[Tg(e),Tg(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(_g,"isNewer");function Yu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>_g(r.version,t)&&(!n||!_g(r.version,n)))}s(Yu,"releasesBetween");var Gl=30*6e4,YA=15*6e4,VA=5e3,QA=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Ig="updateLater";function Vu(e){let t=Qe(e,bn);return t&&typeof t=="\
object"?t:null}s(Vu,"pendingUpdate");function JA(e){let t=Qe(e,fr);return t&&Re(e,fr,null),t&&Date.now()-Number(t.at??0)<YA?t:null}s(JA,"takeMarker");function XA(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}s(XA,"queuedSentence");var Qu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Ju({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i,
maintain:l}){let c=Ge(),d=t.data?.plugin?.installed_in??null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,h=ke({queryKey:[q,"plugin-update",u],queryFn:s(async()=>{let _=await Fu(
d);return _?{target:_,row:Rg(await an(_,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:Gl,staleTime:Gl/2,refetchOnWindowFocus:!1,retry:!1}),m=ke(
{queryKey:[q,"releases"],queryFn:s(async()=>(await Ht(Qm,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:Gl,staleTime:Gl/2,refetchOnWindowFocus:!1,retry:!1}),[g,x]=K(()=>{let _=JA(e);if(_)return{
phase:_.restart?"restart":"done",step:0,announce:!!_.restart,restartFor:"hermes",from:_.from??null};let J=Vu(e);return J?{phase:"partial",step:0,error:J.error??null}:{phase:"idle",step:0}}),[b,y]=K(()=>g.
phase==="done"),[A,v]=K(()=>Qe(e,Ig)),S=!!t.data?.restart_needed,k=D(!1),w=D({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&F.notify({kind:"w\
arning",message:`hermretro was updated. ${Qu.hermes} to finish loading it.`})},[]);let N=h.data?.row??null,E=h.data?.target??null,B=m.data?.ok?m.data.releases:[],R=Yu(B,p),U=R[0]?.version??null,T=!!E&&
(N?.update_available===!0||R.length>0&&!!N&&!N.pinned_sha),P=N?.update_target??null,M=!!(A&&(U&&A.version===U||P&&A.target===P||!U&&!P&&A.version===null)),L=n&&S&&!!d&&!d.linked,z=T&&g.phase==="idle"&&
(!M||b||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||L,G=ke({queryKey:[q,"update-busy"],queryFn:s(async()=>xn(await _l(C)),"queryFn"),enabled:n&&z,refetchInterval:VA,retry:!1}),W=g.raced&&
(G.dataUpdatedAt??0)>g.racedAt,H=!W&&g.raced||(Array.isArray(G.data)?G.data:[]);I(()=>{W&&x(_=>({..._,raced:void 0,racedAt:void 0}))},[W]);let V=s(_=>r?QA(_):o||(H.length?Fo(H,_):null),"blockedFor"),se=V(
"update"),Q=Mg({maintain:l,running:n,ready:T,revision:P??U,blocked:se,busy:k,phase:g.phase,enabled:!S&&t.data?.auto_update&&!d?.linked&&!N?.pinned_sha&&Array.isArray(G.data),sampledAt:G.dataUpdatedAt,
confirmInstallIdle:i,queryClient:c}),$=s(()=>{let _={version:U,target:P};v(_),Re(e,Ig,_)},"later"),ie=s(async(_={})=>{if(k.current||!E)return;if(y(!0),se){o||x(ye=>({...ye,queued:_}));return}k.current=
!0,yn(!0),x({phase:"updating",step:0});let J=!!Vu(e),te;try{let ye=null;try{ye=await _l(C)}catch(_e){te={kind:"failed",error:`Could not reach the hermretro profile (${String(_e?.message??_e)})`}}te??=
await Yi({install:E,studio:ye,options:_,resume:J,busy:s(()=>xn(ye),"busy"),confirmInstallIdle:i,onStep:s(_e=>x(pe=>({...pe,step:_e})),"onStep"),onWaiting:s(_e=>x(pe=>({...pe,waiting:_e})),"onWaiting"),
installed:s(()=>Re(e,bn,{at:Date.now(),error:null}),"installed"),refused:s(()=>Re(e,bn,null),"refused"),remember:s(_e=>{Re(e,bn,null),Re(e,fr,{..._e,from:p})},"remember")})}finally{k.current=!1,yn(!1)}
c.invalidateQueries({queryKey:[q]}),te.kind==="partial"||Vu(e)&&["failed","blocked"].includes(te.kind)?(Re(e,bn,{at:Date.now(),error:te.error??null}),x({phase:"partial",step:0,error:te.error??null})):
te.kind==="updated"?x({phase:te.restart||!te.pageRefreshed?"restart":"done",step:2,restartFor:te.restart?"hermes":"app",from:p}):te.kind==="current"?(x({phase:"idle",step:0}),y(!1),$(),F.notify({kind:"\
success",message:"hermretro is already up to date."})):te.kind==="busy"?x(ye=>({phase:J?"partial":"idle",step:0,error:J?ye.error??null:null,queued:J?!1:_,raced:te.chats,racedAt:G.dataUpdatedAt??0})):te.
kind==="review"?x({phase:"review",step:0,review:te}):x({phase:"failed",step:0,error:te.error})},"start"),re=s(async()=>{if(k.current)return;k.current=!0,yn(!0),x({phase:"updating",step:1});let _;try{let J=null;
try{let fe=Ce();J=await _l(C)??{...fe.discovery.selection,owner:fe}}catch(fe){_={kind:"failed",error:`Could not reach the hermretro profile (${String(fe?.message??fe)})`}}let te=await Fu(d);!_&&!te&&u&&
u!==Be&&(_={kind:"failed",error:`Could not reach the ${u} profile, where hermretro is installed`}),_??=await Vi({install:te,studio:J,busy:s(()=>xn(J),"busy"),confirmInstallIdle:i,loadedNow:s(()=>Re(e,
fr,{result:"updated",restart:!1,at:Date.now(),from:p}),"loadedNow")})}finally{k.current=!1,yn(!1)}(_.kind!=="reloaded"||!_.pageRefreshed)&&Re(e,fr,null),_.kind==="busy"?(w.current={tried:!1,after:Date.
now()},x({phase:"idle",step:0})):_.kind==="failed"?x({phase:"partial",step:0,error:_.error,reloadOnly:!0}):x({phase:_.kind==="reloaded"&&_.pageRefreshed?"done":"restart",step:2,restartFor:_.kind==="re\
start"?"hermes":"app",from:p}),c.invalidateQueries({queryKey:[q]})},"reload"),ee=L&&["idle","failed"].includes(g.phase)&&Array.isArray(G.data)&&(G.dataUpdatedAt??0)>w.current.after&&!V("reload");I(()=>{
S||(w.current={tried:!1,after:-1})},[S]),I(()=>{ee&&!w.current.tried&&!k.current&&(w.current={...w.current,tried:!0},re())},[ee,Q]),I(()=>{g.queued&&g.phase==="idle"&&!se&&!k.current&&ie(g.queued)},[g.
queued,g.phase,se]);let Se=g.phase,ae=s(()=>x(_=>_.phase==="done"?{phase:"idle",step:0}:_),"finished");return{visible:Se!=="idle"||T,ready:T,card:T&&Se==="idle"&&!g.queued&&!b&&!M,checked:!!N,linked:!!d?.
linked,phase:Se,step:g.step,blocked:g.queued&&se&&!o?XA(H,r):se,queued:!!g.queued,queueable:!o,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:p,latest:U,notes:R,installedNotes:g.
from?Yu(B,g.from,p):B.filter(_=>_.version===p),restartAdvice:Qu[g.restartFor]??Qu.hermes,open:b,setOpen:s(_=>{y(_),_||ae()},"setOpen"),start:s(()=>{ie()},"start"),finish:s(()=>{g.reloadOnly?re():ie()},
"finish"),agree:s(()=>{ie(g.review?.retry??{})},"agree"),cancel:s(()=>{x({phase:"idle",step:0}),y(!1)},"cancel"),later:$,whatsNew:s(()=>{e.os?.openExternal?.(gn.releases)},"whatsNew"),openPlugins:s(()=>F.
navigate(ms),"openPlugins")}}s(Ju,"usePluginUpdate");function Xu(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Xu,"containTab");function zo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=D(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),Xu(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(zo,"Opt\
ionsDialog");var Qr="Restart Hermes to load the updated plugin.";function ZA(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(ZA,"requireAnswer");function Je({owner:e,route:t,revision:n}){return e===Ce()&&Zt(e,t,n)}s(Je,"bindingCurrent");function hr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(hr,"repairable");async function Dg(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>Je(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await wt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(Dg,"readAt");async function tt(e,t,n,r){return ZA(await Dg(
e,t,n,r))}s(tt,"requestAt");async function Ds(e){return!!(await tt(e,$t,{sync:!1,restart_only:!0})).restart_needed}s(Ds,"restartNeeded");function eS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=at();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Co(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return tt(l,Dn,{},5e3).then(c=>!Je(
l)||i!==at()||i.selection?.route!==o||r!==ot.get()||!Co({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(eS,"returningProbe");async function ea(e,t){let n=ot.get(),r={owner:e,revision:n,route:null},
o=eS(r,t),i;try{if(i=await tt(r,Dn),i.studio_route||["welcome","conflict"].includes(i.state))return{...r,data:i}}catch(u){if(!Ae(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state===
"owned"){let u=await o;if(u&&Je(u)&&at().selection?.route===u.route&&["installation","session","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes==
"function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===(e.connectionId??"local")).sort((u,p)=>+(rt(p)===Be)-+(rt(u)===Be)),d=!1;for(let u of c){if(i&&rt(u)!==Be)continue;
let p={owner:e,revision:n,route:u},h;try{h=await tt(p,Dn)}catch(m){if(Ae(m).notLoaded)continue;throw m}if(!(i&&h.installation!==i.installation)){if(h.studio_route||!i)return{...p,data:h,stale:!h.studio_route&&
rt(u)===Be};d||=h.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[...c.filter(p=>rt(p)===Be),null,...c.filter(p=>rt(p)!==Be)]){let p={owner:e,revision:n,route:u};try{let h=await tt(
p,$t,{sync:!1});if(h.plugin?.id==="hermretro"){let m=rt(u)??h.profile?.name??e.profile,g=c.find(x=>x.connectionId===(e.connectionId??"local")&&x.targetProfile===m&&x.profile===(u?.profile??e.profile));
return{...p,activationRoute:g,data:{state:"legacy",status:h}}}}catch(h){if(!Ae(h).notLoaded)throw h}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(ea,"readFirstRun");async function Og(e,t=!1){
let n=await ea(Ce());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Dg(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r}s(Og,"studioModels");function ta(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(ta,"deviceSoftware");function tS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=K(!1),u="Set up Chromatic",h=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],m=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",vt(n.bytes)]}),n&&a(Dt,{ctx:e,href:gn.terms,children:"ModRetro’s terms"}),!t&&a(Dt,{ctx:e,href:gn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(zo,{title:u,
onCancel:i,actions:h,children:m}):a(ht,{open:!0,onOpenChange:g=>{g||i()},children:f(gt,{children:[a(ut,{children:a(pt,{children:u})}),m,a(Pt,{children:h.map(({label:g,run:x,disabled:b},y)=>a(j,{size:"\
sm",variant:y?"default":"outline",disabled:b,onClick:x,children:g},y))})]})})}s(tS,"SetupDialog");function Jr(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=Ge(),c=D(null),
[d,u]=K(null),[p,h]=K(!1),m=oe(mn);I(()=>(u(null),h(!1),()=>{c.current=null}),[m]);let g=s(w=>{c.current===w&&(c.current=null,u(null),h(!1))},"finish");I(()=>{let w=c.current;!i&&w&&!w.submitted&&g(w)},
[i]);let x=s(w=>{if(c.current!==w||!Je(w.target)||(n?n.current!==w.target:ct()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),b=s((w,C)=>{c.current===w&&(g(w),w.submitted&&
l.invalidateQueries({queryKey:en}),F.notify({kind:"error",message:Ve(C,"set up your Chromatic")}))},"failed"),y=s(w=>{x(w),g(w),l.invalidateQueries({queryKey:en}),r?.(),w.ready?.(w.target)},"done"),A=s(
async(w,C)=>{if(c.current)return;let N=n?n.current:{owner:Ce(),revision:ot.get(),route:ct()?.route},E={target:N,ready:C};c.current=E,h(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");x(E);let B=w?await tt(N,gs,{action:"prepare",game:w.id}):await tt(N,Dd,{action:"prepare"});x(E);let{download:R,hardware_enabled:U}=B;if(typeof U!="boolean"||R!==null&&R?.terms!==gn.
terms)throw new Error("Could not verify the Chromatic setup.");let T=!o&&!U;if(!R&&!T)return y(E);h(!1),u({task:E,download:R,enable:T})}catch(B){b(E,B)}},"start"),k=d&&a(tS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:C,enable:N}=d;if(!w.submitted){w.submitted=!0,h(!0);try{if(x(w),C){let E=await tt(w.target,Dd,{action:"install",reviewed:C,acceptVendorTerms:!0},24e4);if(x(w),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await tt(w.target,el,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");y(w)}catch(E){b(w,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:A,pending:p,dialog:k}}s(Jr,"u\
seDeviceSetup");function Zu({ctx:e,flow:t}){let n=oe(Lt),r=n==="setup",o=D(null);I(()=>{n===null&&_t("setup")},[n]),I(()=>()=>hn("setup"),[]);let i=ke({queryKey:[q,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(On,{id:Kt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Ln({ctx:e,frameRef:o,frameKey:l,visible:r});
return r?i.isError?a(Kn,{game:wo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Nn,{ctx:e,game:wo,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(dr,{onBring:s(()=>_t("setu\
p"),"onBring"),where:"Playing beside the chat"})}s(Zu,"SetupDemo");function na({binding:e}){let t=e?.route?.connectionId??Xt(),n=de(()=>({profile:Be,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!Je(e)?null:a(fm,{toolset:"image_gen",profile:n},
t)}s(na,"ImageSettings");var Uo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},nS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Gg(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Gg,"componentState");var Lg={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function ep(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,h)=>p+(h[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Uo[u.id]).join(" + "),detail:vt(l)+(c?" / "+vt(c):"")+(d?" · "+vt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Lg[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Uo[r.id]}}s(ep,"instal\
lActivity");function rS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(rS,"statusLabel");function Ll({flow:e,onBuild:t}){
let[n,r]=K(!1),[o,i]=K(!1),[l,c]=K(""),d=D(null),{data:u,progress:p,retry:h}=e,m=Object.keys(Uo).find(C=>Gg(p,C)==="failed"),g=ep(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,b=e.state==="error"||e.state==="offline",y=rS(e,m,x,g);Bn(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let A=s(async C=>{i(!0),c("");try{await C(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),v=s((C,N,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{A(N)},"onClick"),children:C},C),"action"),S=p?.state==="cancelled",k=m&&p.run.components[m].error,
w=l||e.error||h&&(k||!S&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(C=>{C.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(b||h),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:b||h?"warning":"cloud-download",size:14}),a("span",{role:"status",children:y}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Uo).map(([C,N])=>{let E=Gg(p,C);return f(
"div",{children:[N,a("span",{"data-state":E,children:E==="running"&&Lg[p.run?.components?.[C]?.activity?.stage]||nS[E]})]},C)}),w&&a("p",{role:"alert",children:w}),b?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):h?v(m&&!S?"Retry "+Uo[m]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),hr(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Ll,"InstallStatus");var Fg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var zg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var zl=[q,"install"],ra="installStartPending",Ug="start_admitted",oS=6e4,sS=new Set(["idle","running","done","failed","cancelled","interrupted"]),Pn="The install status could not be confirmed.",iS="Th\
e game tools are being installed.";function Os(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&sS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Os,"confirmedInstall");function Rn(e){return e.storage.get(ra,null)}s(Rn,"pendingStart");function qg(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(qg,"validAdmission");function Xr(e,t){return qg(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(Xr,"sameAdmission");function tp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}s(tp,"installBusy");async function jg(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);
let{data:i}=await Ht(tr,o,3e4);if(Os(i))return i;n=i}catch(o){let{message:i,notLoaded:l}=Ae(o);n={error:i,unsupported:l}}let r=e.getQueryData(zl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Pn}}s(jg,"fetchInstall");function Fl(e,t){return e&&t?.ok===!0&&Xr(e.admission,t.expired_admission)}s(Fl,"expired");function np({ctx:e,
enabled:t,polling:n}){let r=Ge(),o=D(!1),[i,l]=K(null),c=Rn(e),d=ke({queryKey:zl,queryFn:s(()=>jg(r,Rn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let S=v?.state?v.state.data:v;return Rn(e)||S?.ok===
!1||tp(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Os(d.data),p=tp(d.data),h=c&&!Fl(c,d.data),m=i===!0||!!h&&Xr(i,c.admission),g=d.isError?Ae(d.error).message:d.data?.error,x=h&&(c.error||
Pn)||!u&&(g||d.data&&Pn)||null,b=!h&&!p&&u;return I(()=>{Fl(c,d.data)&&Xr(c.admission,Rn(e)?.admission)&&e.storage.set(ra,null)},[e,c,d.data]),{...d,busy:p,canStart:b,start:s(async()=>{if(!t||!b||o.current||
Rn(e)||Nt())return null;o.current=!0,l(!0);let v=null;try{let{data:S}=await Ht(tr,{action:"prepare_start"},3e4);if(S?.ok!==!0||!qg(S.admission))return{ok:!1,error:S?.error||Pn};if(Rn(e)||Nt())return null;
if(e.storage.set(ra,{admission:S.admission}),!Xr(S.admission,Rn(e)?.admission))return{ok:!1,error:Pn};v=S.admission}catch(S){return{ok:!1,error:Ae(S).message||Pn}}finally{o.current=!1,l(v)}try{let S;try{
S=(await Ht(tr,{action:Ug,admission:v},oS)).data}catch(C){S={error:Ae(C).message}}let k=Xr(v,S?.admission)&&Os(S,!0),w=S?.ok===!1&&(Xr(v,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAV\
AILABLE"||S.error===`Unknown action '${Ug}'.`);if(!Xr(v,Rn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:zl}),!Xr(v,Rn(e)?.admission))return null;r.setQueryData(zl,S)}if(k||w)e.storage.
set(ra,null);else{let C=S?.error||Pn;e.storage.set(ra,{admission:v,error:C}),S={...S,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),S}finally{l(S=>S===v?null:S)}},"start"),starting:m,unavailable:x,
confirmIdle:s(async()=>{let v=Rn(e),S=await jg(r,v),k=Rn(e);return o.current||tp(S)?iS:v&&!Fl(v,S)||k&&!Fl(k,S)?k?.error||v?.error||Pn:Os(S)?null:S.error},"confirmIdle"),updateBlock:x||(u?null:Pn)}}s(
np,"useInstall");async function aS(e){let{status:t}=e.data,n=rt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Be)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Qr);let o={profile:n,route:r},i=await Vi({install:null,studio:o,busy:s(()=>xn(o),"busy"),loadedNow:s(()=>{if(!Je(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await tt({...e,route:r},tr,{action:"status"});return Os(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:Pn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Fo(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Qr)}s(aS,"activate");function Wg({binding:e,reload:t}){let[n,r]=K(!1),[o,i]=K(""),l=s(async()=>{r(!0);try{await aS(e),Je(e)&&t()}catch(c){Je(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a("p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(ms),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Wg,"LegacyGateway");function oa(e,{paused:t,beforeLoad:n}={}){let[r,o]=K(null),[i,l]=K(!1),[c,d]=K(""),u=Ge(),p=D(null),h=e?.data.session,m=e?.data.studio_route,g=e?.route?.connectionId??Xt(),x=s(()=>u.invalidateQueries(
{queryKey:[q,"models",g]}),"invalidate"),b=s(()=>F.navigate(Lr("accounts",void 0,g)),"manage"),y=s(async A=>{let v={again:!1};p.current=v;let S=s(()=>p.current===v,"current");l(!0),d("");try{if(n&&!await n(
S)){v.again=!1;return}if(!m&&!A)return;let k=await Og(h,A);if(!S()||!Je(e))return;v.again||o(k),A&&x()}catch(k){S()&&!v.again&&(o(null),d(k.message))}finally{S()&&(p.current=null,v.again&&Je(e)?y(!1):
l(!1))}},"load");return Ri(!t&&m,()=>{p.current?p.current.again=!0:y(!1)}),ue(()=>(o(null),e&&y(!1),()=>{p.current=null}),[h,m]),{catalog:r,busy:i,error:c,manage:b,invalidate:x,refresh:s(()=>y(!0),"re\
fresh")}}s(oa,"useProviderCatalog");function $g({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=K(d?.provider?d:null),h=hl(t?.providers??[],u?.provider??t?.provider),m=e.includes(h)?h:null,g=u?
m:m??e[0],x=m?.models.includes(t?.model)?t.model:g?.models[0],b=u?g?.models.includes(u.model)?u.model:"":x,y=g?.capabilities?.[b],A=!b||sr(y)?[]:ir(y),v=u?.effort??"",S=b&&(!v||A.some(([C])=>C===v)),k=s(
()=>{if(!S)return;let C={provider:g.slug,model:b,...v?{effort:v}:{}};p(C),n(C)},"submit"),w=s(C=>{let N=e.find(E=>E.slug===C);p({provider:C,model:N.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(We,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:C=>w(C.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(C=>a("option",{value:C.slug,children:C.name||C.slug},C.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:b,onChange:C=>p(
{provider:g.slug,model:C.target.value}),children:[!b&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(C=>a("option",{value:C,children:ys(C)},C))]})]}),!!b&&(!!A.length||!S)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...A].map(([C,N])=>a("button",{"ari\
a-pressed":C===v,onClick:()=>p({provider:g.slug,model:b,effort:C}),children:N},C))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!S,onClick:k,children:"Use for new games"})]})]})}s($g,"ProviderDefaults");function Ul({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=K(!1),[c,d]=K(!1),[u,p]=K(""),h=!n,m=s(async w=>n&&await Ds(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:x,error:b,manage:y,
invalidate:A,refresh:v}=oa(t,{paused:c,beforeLoad:m}),S=D(0);I(()=>()=>{S.current++},[t.data.session]);let k=s(async w=>{if(!Je(t))return;let C=++S.current,N=s(()=>C===S.current,"current");l(!0),p("");
try{if(r?.(w),w&&(bl(e,w),h&&A()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!Je(t))return;o()}catch(E){N()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:Qr}):f("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||b)&&a("p",{role:"alert",children:u||b}),x&&a("p",{role:"status",children:"Checking models…"}),a($g,{saved:gl(e),saving:i,options:To(g),catalog:g,busy:x,
save:k,settings:h,refresh:()=>{p(""),v()},manage:y})]})}s(Ul,"ProviderPicker");var sa=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var lS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Hg={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function cS({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...lS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${vt(e.bytes,
{approx:!0})} download · ${vt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(cS,"Welcome");function rp({flow:e,
ctx:t}){let[n,r]=K(!1),[o,i]=K(""),l=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(b){i(b.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=ep(u),h=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,m=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:sa}),a(et,{quiet:!0,children:Hg.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:
void 0,children:[a("style",{children:sa}),a(Wr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${zg}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Fg,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(cS,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(Wg,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Ul,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Hg[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),hr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:m.length?`Installing ${m.map(x=>Uo[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(h===null?"":`${h}%`)}),a("progress",{max:100,value:h??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(rp,
"FirstRunScreen");var jl="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function ql({status:e,removeTools:t}){let n=Ge(),[r,o]=K("idle"),i=Qi(),l=s(async()=>{if(Nt()){
F.notify({kind:"error",message:ln}),o("idle");return}o("working");try{let c=t?await t():(await Ht(ki,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${vt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ae(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),al(),n.resetQueries({queryKey:Ko})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(ql,"useRemoveTools");function Yg({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=ql(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:jl}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Yg,"RemoveTools");function Vg(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return tt(e,Dn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Vg,"sender");function jo({checks:e=!0}={}){let[t,n]=K(
null),[r,o]=K(""),[i,l]=K(!1),c=oe(F.state.connectionId),d=oe(F.state.profile),u=D(null),p=D(0),h=Me(async()=>{let v=++p.current;try{let S=await ea(Ce()),k,w;e&&S.data.completed&&S.data.studio_route&&
(k=await tt(S,$t,{sync:!1}),w=await tt(S,yi)),v===p.current&&(u.current=S,n({first:S.data,data:k,report:w}),o(""))}catch(S){v===p.current&&o(S.message)}},[e]);I(()=>(u.current=null,n(null),h(),()=>{p.
current++}),[h,c,d]);let m=Me((...v)=>Vg(u.current)(...v),[]),g=s(async v=>{l(!0);try{await v(),await h()}catch(S){o(S.message)}finally{l(!1)}},"act"),x=Me(()=>Ds(u.current),[]),b=Me(()=>tt(u.current,
ki,{},12e4),[]),y=Me((v,S,k)=>tt(u.current,v,S,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:h,request:m,read:y,act:g,removeTools:b,hold:s(()=>{let v=u.current;return{request:Vg(
v),removeTools:s(()=>tt(v,ki,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(jo,"useStudioSetup");var Qg=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Wl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Qg}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${X};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${ze};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${X}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${X};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${X};letter-spacing:.1em;padding:10px;text-align:center;text-transform:upp\
ercase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function op({ctx:e}){let[t,n]=K(!1),[r,o]=K(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:h,request:m,act:g,removeTools:x}=jo({ctx:e});I(()=>{n(!1),o(!1)},[u,p]);let b=d.current,
y=Jr(e,{softwareOnly:!0,binding:d,refresh:h}),A=i?.data?.deps?.device_cli,v=ta(A),S={data:i?.data,refetch:h},k=(i?.report?.components??[]).filter(w=>w.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Wl+sa}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await m(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>m("retry_install"))},"onClick"),children:"Repair game tools"}),hr(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>m("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Ul,{ctx:e,binding:b,onDone:s(()=>{n(!1),
h()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(na,{binding:b}),
a(Yg,{status:S,removeTools:x}),f("details",{children:[a("summary",{children:"Chromatic"}),A?.state==="unsupported"?a(zi,{tone:"warn",children:A.detail}):a(j,{disabled:c||!v.missing||y.pending,onClick:s(
()=>{y.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Dt,{ctx:e,href:gn.quickstart,children:"Firmware & activation"}),y.dialog]})]})]})}s(op,"Setu\
pSettings");var dS=new Set(["failed","cancelled","interrupted"]),Jg="Restart Hermes to finish.",Gs=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),uS={state:"checking"},gr=null;function qo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(qo,"canDraft");function $l(e,t){let n=!!(qo(
e)&&e.studio_route&&e.build_ready&&!Gs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s($l,"buildAccess");function Hl(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Hl,"sameOperation");function pS(e,t,n){if(Gs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(pS,"nextDelay");function sp(e){let t=oe(F.state.gateway),n=oe(ot),r=oe(mn),o=oe(il),i=D(null),[l,c]=K(null),d=D(null),[u,p]=K(null),[h,m]=K(0),g=Me(()=>m(T=>T+1),[]),x=Me(async(T,P={},M)=>{let L=i.
current;if(!L||L.owner!==r)throw new Error("Reconnect to the current studio.");let{session:z,operation:G,snapshot:W}=L.data;if(T==="maintain"&&(!L.data.studio_route||!L.data.completed||(await xn(L)).length))
throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return tt(L,Dn,{session:z,operation:G,snapshot:W,...P,action:T},M)},[r]),b=Me(async()=>{if(i.current?.owner!==r)throw new Error(
"Reconnect to the current studio.");return Ds(i.current)},[r]),y=D(null),A=D(null),v=D(null),S=D({}),k=D(null),w=D(null);I(()=>{let T=s(()=>{k.current=w.current},"online"),P=s(()=>{k.current=null},"of\
fline");return window.addEventListener("online",T),window.addEventListener("offline",P),()=>{window.removeEventListener("online",T),window.removeEventListener("offline",P)}},[]),I(()=>{let T=!0,P,M,L=!1,
z=!1,G="",W=s(re=>{if(T){if(re.state==="ready"){let ee=JSON.stringify([r,n,re.arrived??!1,re.data]);if(ee===G)return;G=ee}else G="";p({owner:r,revision:n,tools:o,...re})}},"publish"),H=s(re=>{T&&(clearTimeout(
P),z=re===3e4||re===Eo,P=setTimeout(ie,re))},"later"),V=s(()=>{if(T){if(document.visibilityState==="hidden"){z&&(clearTimeout(P),L=!0);return}L&&(L=!1,H(0))}},"onVisibility");typeof document<"u"&&document.
addEventListener("visibilitychange",V);function se(re){gr={owner:r,revision:n,route:i.current.route,data:re,workspace:d.current};let ee=!!(re.session&&y.current===re.session);W({data:re,state:"ready",
returning:ee?null:lh(i.current),arrived:ee}),typeof document<"u"&&document.visibilityState==="hidden"?L=!0:H(Co(i.current)?Eo:3e4)}s(se,"ready");async function Q(re,ee){let ae=await x(ee?"verify_build":
"verify");if(T){if(ae?.studio_route&&Je(re)&&Hl(re.data,ae)&&re.data.snapshot===ae.snapshot&&!Gs(ae)){if(!ee&&ae.completed&&ae.state==="ready"){i.current={...re,data:ae},se(ae);return}if(ee?.state==="\
running"&&ae.build_ready&&ae.state==="installing"){i.current={...re,data:ae},W({data:ae,state:ae.state,progress:ee,...$l(ae)}),H(500);return}}H(0)}}s(Q,"verify");let $=!u&&!w.current?gr:null;async function ie(){
z=!1;let re=$;$=null;let ee=!1,Se=!1;try{let ae=M?{...M,data:await tt(M,Dn)}:await ea(r,re);if(!T)return;i.current=ae,d.current=wg(ae),vg({storage:e.storage,workspace:d.current});let _=ae.data;if(w.current=
{installation:_.installation,session:_.session,operation:_.operation},Hl(k.current,_)||(k.current=null),M){let le=M.data;if(ae.data.installation===le.installation&&ae.data.state===le.state&&ae.data.snapshot===
le.snapshot&&ae.data.studio_route===le.studio_route&&ae.data.session===le.session&&ae.data.operation===le.operation){W({state:"error",data:_,...$l(_),error:M.problem||"Studio verification could not be\
 confirmed."}),H(4e3);return}M=null}let J=_.state;if((J!=="ready"||!_.studio_route)&&(gr=null),J==="ready"&&_.studio_route){se(_);return}if(["welcome","conflict","legacy","repair_profile"].includes(J)){
W({data:_,state:J,shown:ae}),H(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(y.current=_.session),J==="recover"||J==="installing"&&_.profile_state==="missing"){W({data:_,state:"\
profile"}),await x("profile"),H(0);return}if(J==="verify"||J==="connect"){if(ae.stale){W({data:_,state:"error",error:Jg}),H(1800);return}W({data:_,state:"connect"}),_.studio_route?(ee=!0,await Q(ae)):
H(1800);return}if(!["installing","repair"].includes(J))throw new Error("Reconnect to the updated HermRetro plugin.");J==="installing"&&_.profile_state==="owned"&&!_.completed&&!_.build_ready&&(_.provider_decision===
"pending"||qo(_))&&p(le=>le?.owner===r&&le.revision===n&&le.state===J&&Hl(le.data,_)&&le.data.snapshot===_.snapshot&&le.data.studio_route===_.studio_route&&le.data.provider_decision===_.provider_decision&&
le.data.image_decision===_.image_decision&&!le.buildReady?le:{owner:r,revision:n,state:J,data:_});let te=(await tt(ae,tr,{action:"status",progress_only:!0})).install;if(!T)return;if(!te||typeof te.state!=
"string")throw new Error("The installer could not be reached.");let fe=te.state==="running"||te.elsewhere||te.worker_left,ye=te.state==="interrupted"&&te.resumable,_e=te.state==="failed"&&te.code==="N\
ETWORK"&&te.retry_network&&Hl(k.current,_)&&window.navigator.onLine!==!1,pe=_.admitted&&te.run_id===_.operation&&(ye||_e),Ie=J==="repair"&&!["cancelled","interrupted"].includes(te.state);if(!fe&&(Ie||
pe)&&!te.cancel_requested_at&&!_.repair_paused&&A.current!==_.operation){k.current=null,A.current=_.operation;let le=await x("retry_install",{automatic:!0});A.current=le.operation??_.operation,H(0);return}
if(!fe&&J==="installing"&&(!_.admitted||te.run_id!==_.operation)&&(te=(await x("install")).install,!T))return;let ce=!fe&&(dS.has(te.state)||J==="repair");if(ae.stale&&te.state==="done"&&!fe&&!ce&&!Gs(
_)){W({data:_,state:"error",error:Jg}),H(1500);return}if(W({data:_,state:"installing",progress:te,retry:ce,...$l(_)}),qo(_)&&_.image_decision==="pending"){Se=!0,await x("skip_image"),H(0);return}if(qo(
_)&&_.studio_route&&_.build_ready===!1&&!Gs(_)&&te.state!=="done"&&te.run_id===_.operation&&!te.worker_left&&v.current!==_.operation&&["gbdk","cli"].every(le=>te.run?.components?.[le]?.state==="done")){
await Q(ae,te),T&&(v.current=_.operation);return}if(ce){H(4e3);return}te.state==="done"&&_.studio_route&&!Gs(_)&&!fe?(ee=!0,await Q(ae)):H(pS(_,te,S.current))}catch(ae){if(ae.code==="SETUP_CHANGED"||ae.
code==="INSTALL_IN_PROGRESS")H(1500);else if(T){gr=null,G="";let _=i.current,J=_?.owner===r&&_.revision===n?_.data:null,te=$l(J,ae.code),fe=!ee&&!Se&&J?.state==="installing"&&J.profile_state==="owned"&&
J.provider_decision==="pending";W({state:fe?"installing":"error",error:ae.message,data:J,...te}),ee&&(!ae.answered||te.buildReady)&&(M={..._,problem:ae.message}),(!ee||M)&&H(4e3)}}}return s(ie,"tick"),
t==="open"?ie():(i.current=null,p(null)),()=>{T=!1,clearTimeout(P),typeof document<"u"&&document.removeEventListener("visibilitychange",V)}},[t,r,n,o,h,x]);let C=u?.owner===r&&u.revision===n&&(!u.returning||
u.tools===o),N=!u&&gr?.owner===r&&gr.revision===n,E=C?u:N?{data:gr.data,state:"ready"}:uS,B=!C&&u?.state==="ready",R=C?i.current:null,U=N?Co({data:gr.data}):B&&!!u.returning;return{...E,workspace:N?gr.
workspace:d.current,awaiting:U,reconciling:B,state:t==="open"||E.state==="ready"?E.state:"offline",request:x,reload:g,restartNeeded:b,binding:R,selectModel:s(T=>c({owner:r,session:E.data.session,pick:T}),
"selectModel"),setupModel:l?.owner===r&&l.session===E.data?.session?l.pick:null,read:R?(T,P,M)=>tt(R,T,P,M):null,adopt:s(()=>tt(E.shown,Dn,{action:"adopt",session:E.data.session,snapshot:E.data.snapshot,
adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{let T=i.current;if(!T||E.progress?.run_id!==T.data.operation)throw new Error("This install changed.");await tt(T,tr,{action:"cancel",run_id:T.data.
operation}),g()},"cancel")}}s(sp,"useFirstRun");async function fS(e){if(Nt())throw new Error(ln);let{data:t}=await Ht(nl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(fS,"createStudioProf\
ile");var ip=null;function ap(e){return ip??=fS(e).finally(()=>{ip=null}),ip}s(ap,"createStudioProfileOnce");function mS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(mS,"nodeState");var Xg={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function hS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(hS,"toolchainState");function lp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?mS(r.node).ok?hS(r,n):"blocked":"waiting"};return Object.keys(
Xg).map(i=>({id:i,title:Xg[i],state:o[i],complete:o[i]==="done"}))}s(lp,"computeSteps");var Zg={profile:"Studio profile",toolchain:"Game toolchain"};function cp({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${Zg[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(bm),"onClick"),children:"Repair"})]})}s(cp,"RepairBanner");function dp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=D(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=D(null),h=D(!1),m=D({fetching:!1,at:0,answerAt:0});I(()=>{let g=m.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),I(()=>{if(i==="running"&&(h.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=m.current,b=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?x.at>=g:!!(e.data||e.isError)&&b>=g;p.current=u;let A=!h.current&&e.verified&&e.verified===t.data.install.run_id;
h.current=!1,!A&&(!g||!y)&&e.refetch?.()},[u,i,e.isFetching]),I(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&l};n(b=>b.fast===x.fast&&b.pollDoctor===x.pollDoctor?b:
x)},[o?.state,l])}s(dp,"useInstallVerification");var ia=new WeakMap;async function eb(e){if(!e)return null;let{owner:t}=e;try{if(!await gS()&&!ia.has(t))return e;let r=Symbol();ia.set(t,r);let o=await e.afterInstall();return o?.latest()&&ia.get(t)===
r&&ia.delete(t),o}catch(n){throw ia.set(t,Symbol()),n}}s(eb,"prepareBuildChat");async function gS(){let e=await we(Id,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(Qr):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(gS,"waitForPlugins");async function jn(e){let t=await we(Id,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(jn,"buildRpc");var Zr=s(e=>e.key??e.path,"attachmentKey");function up(e,t){let n=new Set(e.map(Zr));return[...e,...t.filter(r=>!n.has(Zr(r)))]}s(up,"mergeAttachments");var tb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var aa="chromatic_present_game",Wo="chromatic_rom_build",nb=new Set([Wo,"chromatic_web_preview"]),Yl="chromatic_build_report",eo="delegate_task";var Vl=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],fp="async_delegation_complete",bS=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var nt=s(e=>typeof e=="string"?e:"","text"),Mn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),br=s((e,t=220)=>{let n=nt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function la(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(la,"helperStatus");var ob=s(e=>e.status!=="working","settled");function xS(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(xS,"withTail");
function yS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(yS,"activityOf");function sb(e={},t,n=Date.now()){let r=t.payload??{},o=nt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&ob(i))return e;let c=t.type==="subagent.complete",d=c?la(nt(r.status),!0):
"working",u=t.type==="subagent.tool"&&nt(r.tool_name)?{name:r.tool_name,text:br(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&br(r.text)?{text:br(r.
text)}:null,h=Mn(r.duration_seconds),m={id:o,parentId:nt(r.parent_id)||i?.parentId||null,depth:Mn(r.depth)??i?.depth??1,goal:nt(r.goal)||i?.goal||"",model:nt(r.model)||i?.model||null,delegationId:nt(r.
delegation_id)||i?.delegationId||null,childSession:nt(r.child_session_id)||i?.childSession||null,taskIndex:Mn(r.task_index)??i?.taskIndex??0,taskCount:Mn(r.task_count)??i?.taskCount??1,status:d,activity:yS(
i?.activity??null,t.type,u,p),tail:u?xS(i?.tail??[],u):i?.tail??[],summary:c&&br(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[o]:m},x=Object.keys(
g);for(let b of x.slice(0,Math.max(0,x.length-60)))delete g[b];return g}s(sb,"reduceHelpers");function ib(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=nt(o?.subagent_id),l=r[i];
if(!i||l&&ob(l))continue;let c=la(nt(o.status)),d=Mn(o.started_at),u=nt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:nt(o.parent_id)||l?.parentId||null,depth:Mn(o.depth)??l?.depth??1,goal:nt(o.goal)||l?.goal||"",model:nt(o.model)||l?.model||null,delegationId:nt(o.delegation_id)||l?.delegationId||null,childSession:nt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(ib,"rosterHelpers");function rb(e,t){return{
index:Mn(e.task_index)??t,status:la(nt(e.status)||(e.error?"failed":"completed"),!0),summary:br(e.summary||e.error,400)||null,duration:Mn(e.duration_seconds),subagentId:nt(e.subagent_id)||null,model:nt(
e.model)||null}}s(rb,"outcomeOf");var pp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function ab(e){if(!e||typeof e!="object")return null;let t=pp(e.results),n=nt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>br(d,400)):[],o=pp(e.refused).map(rb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>nt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:pp(e.units).
map(d=>({delegationId:nt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Mn(u)!=null):[]})),results:t.map(rb)}}s(ab,"delegationOf");var wS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},vS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,kS=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function AS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(AS,"metadataOf");function SS(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(kS)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:la(l[2],!0),summary:br(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:la(t,!0),summary:br(
r,400)||null,duration:o?Number(o):null}]:[]}s(SS,"noticeTasks");function Ql(e){return e?.display_kind?e.display_kind===fp:bS.test(nt(e?.text??e?.content))}s(Ql,"isHelperNotice");function Jl(e,t=nt(e?.
text)||nt(e?.content)){let n=AS(e),r=nt(e?.display_text)||nt(n.display_text),o=vS.exec(r.trim()),i=SS(t),l=Mn(n.task_count)??(i.length||1),d=(Mn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?wS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:nt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:br(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(Jl,"helperNotice");function Xl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(Xl,"noticesOf");function Zl(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(Zl,"noticedTask");var ES=new Set(["added","changed","removed"]),CS=new Set(["passed","failed","not run","blocked","needs review"]),KS=100,NS=9,BS=160,cn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Ls=s((e,t,n)=>Array.isArray(e)?e.map(r=>cn(r,n)).filter(Boolean).slice(0,t):[],"lines");function mp(e,t,n=null){let r=cn(e,BS);return r?{reason:r,notVerified:Ls(t,8,300),notCurrent:cn(n,300)}:null}
s(mp,"normalizeUnfinished");function hp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(hp,"mergeUnfinished");function gp(e){if(!e||typeof e!="object")return null;let t=cn(e.title,60),n=cn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:cn(o?.id,NS),text:cn(o?.text,100),result:CS.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,KS);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:ES.has(o?.kind)?o.kind:"changed",text:cn(o?.text,140),asset:cn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:cn(o?.
check,80),question:cn(o?.question,140),works:cn(o?.works,32),issues:Ls(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:Ls(e.tested,6,100),untested:Ls(e.untested,6,100),
checks:r,difficulty:cn(e.difficulty,240),notes:Ls(e.notes,3,200),suggestions:Ls(e.suggestions,4,60),unfinished:mp(e.unfinished,e.notVerified)}}s(gp,"normalizeReport");var ca=s(e=>`${e.id} · ${e.text}`,
"checkLine");function lb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ca)],failed:t.filter(r=>r.result==="failed").map(
ca),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ca(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(lb,"reportLines");var Fs=s((e,t)=>String(e??"")===Yl?gp(t):null,"rep\
ortOf");function qn(e){if(e&&typeof e=="object")return e._multimodal?qn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(qn,"toolResultObject");function db(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(db,"toolBuildRef");function ub(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(ub,"jsonValue");function cb(e){let t=ub(e);return t&&typeof t=="object"?t:null}s(cb,"callArgs");function Tn(e,t,n){let r=cb(n);if(t==="to\
ol_call"){let o=ub(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:cb(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Tn,"unwrapCalls");function ec(e){let t=qn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(ec,"toolFailed");function RS(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(RS,
"engineError");var PS=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],MS=16;function $o(e){
if(!e||typeof e!="object")return null;let t={};for(let n of PS){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,MS).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
s($o,"stepArgs");function tc(e,t,n=!0){let r=qn(t),o=n&&e===Wo?db(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=s(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Yl&&i.ok===!0?gp(i.report):null,
p=String(e??"")===aa&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===eo?ab(i):null;return{error:(c(i.error)??RS(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,unfinished:p?mp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}s(tc,"stepInfo");function xr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}s(xr,"withInfo");var nc=he(null),bp=s(()=>nc.get(),"buildShowing"),to=he({});function Us(e,t){let n=to.get();to.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Us,"injectBuildDraft");var Le=he({}),rc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),no=he(new Set),dn=new Map,da=s(e=>dn.has(e),"isBuildSession"),zs=new Map,pb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Vl],js=he(null),xp=s((e,{key:t,id:n,origin:r})=>js.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),oc=s(()=>js.set(null),
"closeHelperPanel"),fb=s(()=>typeof Jn=="function"?Jn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function yp(){let e=ct()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Xt(),rt(e)??"default"]),n=zs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{zs.get(t)===r&&zs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ae(o).message)});zs.set(t,r),await r}s(yp,"retainChatRoute");function sc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(sc,"detachedChat");function mb(){for(let n of zs.values())n.then(r=>r?.()).catch(
()=>{});zs.clear(),dn.clear();let e=Le.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=sc(o);Le.set(n)}}s(mb,"releaseBuildChats");async function dt(e,t={},n){
let r=ct();if(!r)throw new Gn;return wt(r.route,e,t,n,{spawnPriority:"foreground"})}s(dt,"chatRequest");function hb(e=[]){let t=new Set(e);for(let[n,r]of dn)t.has(r)&&dn.delete(n);for(let n of t)Le.get()[n]&&
Fe(n,r=>({...sc(r),busy:!1,missing:!0,deleted:!0}))}s(hb,"forgetDeletedChats");function Fe(e,t){let n=Le.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Le.set({...n,[e]:o})}s(Fe,"\
patchChat");function gb(e,t){return Zd(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&ml.has(e?.provider)?{fast:e.fast}:
{}}}s(gb,"newChatChoice");var bb=new Map;async function ic(e,t){let n=Le.get()[e];return n?.runtime?(Fe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:yr(e)):{ok:!1}}s(ic,"pic\
kBuildModel");async function yr(e,{confirmed:t=!1}={}){let n=Le.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Fe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await dt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Fe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Fe(e,c=>xr(c,{model:r.model,provider:r.provider}))}r.effort&&(await dt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Fe(e,l=>xr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await dt("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Fe(e,l=>xr(l,{fast:o}))),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,h=c&&c!==r?c:null;return h?{...p,heldPick:h}:p});let i=Le.get()[e];return i?.
heldPick&&!i.busy&&yr(e),{ok:!0}}catch(o){let{message:i}=Ae(o);return bb.set(e,Date.now()),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(yr,"applyBuildPick");async function xb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Le.get()[e];if((bb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await yr(e)}return{ok:!0}}s(xb,"settleBuildPick");function yb(e){Fe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(yb,"cancelBuildPick");var TS=200;function _S(e){let t=Xl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===eo&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!Zl(t,
o,i)))}))}s(_S,"helpersMayRun");async function wb(e){let t=Le.get()[e];if(!(!t?.runtime||!_S(t.items??[])))try{let n=await dt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Fe(e,
r=>({...r,helpers:ib(r.helpers,n.subagents)}))}catch{}}s(wb,"refreshHelpers");async function ac(e,t){let n=Le.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>dt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ae(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(ac,"stopHelpers");async function vb(e,t,n=null){let r=Le.get()[e]?.runtime;return r?dt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:TS,...n?{cursor:n}:{}}):
null}s(vb,"readHelperTranscript");var IS=new Set(["signature","projection","data","type"]);function wp(e,t){if(Array.isArray(e))e.forEach(n=>wp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))IS.has(n)||wp(r,t)}}s(wp,"nestedReasoning");function DS(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),wp(o,r);return n.join(`

`)}s(DS,"detailsText");function kb(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(kb,"displayRows");function Ab(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??DS(n?.reasoning_details)}s(Ab,"storedThough\
t");function vp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(vp,"settledThoughts");function Sb({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Sb,"thoughtBeforeWords");function OS(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(OS,"messageText");function GS(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(GS,"matchingStep");function wr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=kb(n),c=new Map,d=!1,u=null,p=0,h=0,m=null,g=r?new Map:null,x=s(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),b=s((y,A,v,S,k)=>{let w={id:`history-${p++}`,gatewayId:y.
id,name:y.name,args:$o(y.args),report:Fs(y.name,y.args),state:y.name===Wo?"unknown":"done",startedAt:A},C=i[i.length-1];return r&&Object.assign(w,{sent:y.args,call:`${S}:${v}`,member:k}),C?.kind==="to\
ols"?C.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=OS(y),v=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,S=v===null?null:v*1e3;if(y.role==="user"){if(!A.trim())continue;if(Ql({...y,text:A})){let w=Jl(y,A);x(),i.push({kind:"user",text:w.title,at:S,notice:w});continue}let k=y.display_kind===
"steer";k||x(),i.push({kind:"user",text:A,at:S,followup:k})}else if(y.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++h,at:S,took:S&&m?(S-m)/1e3:null});let k=Ab(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:S}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:S});for(let w of Array.isArray(y.tool_calls)?y.tool_calls:[]){let C=w?.id??null,N=w?.function?.name??w?.name,E=g?.get(
C)??0,B=Tn(C,N,w?.function?.arguments??w?.args).map((R,U)=>b(R,S,C,E,U));g?.set(C,E+1),C&&c.set(C,{name:N,steps:B,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,w=y.name??
y.tool_name,C=c.get(k),N=Tn(k,w,y.args),E=A||y.content,B=qn(E),R=ec({result:B}),U=N.length===1&&(!C||C.steps.length===1),T=C?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(N[0].name),
P;T&&(U||R)?P=C.steps.filter(M=>!C.finished.has(M)):P=N.map((M,L)=>{let z=GS(C,M,L,N.length)??b(M,S,k,(g?.get(k)??0)-1);return z.args=z.args??$o(M.args),r&&(z.sent=z.sent??M.args),z});for(let M of P)M.
finishedAt=S,S&&M.startedAt&&(M.duration=Math.max(0,(S-M.startedAt)/1e3)),U&&typeof k=="string"&&v!==null&&(M.resultCall={id:k,timestamp:v}),E&&(r&&(M.returned=E),M.info=tc(M.name,E,U)??M.info,R?M.state=
"failed":M.state==="unknown"&&(M.info?.buildRef||B?.ok===!0||B?.structuredContent?.success===!0)&&(M.state="done")),C?.steps.includes(M)&&C.finished.add(M);C&&(T||C.finished.size===C.steps.length)&&c.
delete(k)}S&&(u=S),o&&(m=S)}if(t)for(let[y,{steps:A,finished:v}]of c)for(let S of A.filter(k=>!v.has(k)))Object.assign(S,{state:"running",callId:y,turn:null});else x();return i}s(wr,"historyItems");async function lc(e,t){let n=await we(Fm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(lc,"requestBuildSnapshots");function cc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(cc,"snapshotFor");var LS=400;async function Eb(e){let t=(await dt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Eb,"thoughtsShown");async function FS(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Wo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await lc(t,e).catch(()=>!1);return new Set(
r.filter(i=>cc(i,o)))}s(FS,"confirmedBuilds");function Cb(e,t,n,r){return[r.some(o=>o.held)?Eb(n).then(o=>({shown:o,confirmed:new Set})):null,FS(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Cb,"historyAnswers");function Kb(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Le.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,LS);Promise.all(t).then(r)})}s(Kb,"answersSo\
on");function Nb(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:vp(r,t)}s(
Nb,"answered");async function Bb(e,t){if(!Le.get()[e]?.items.some(r=>r.held))return;let n=await Eb(t);n!==null&&Fe(e,r=>({...r,items:vp(r.items,n)}))}s(Bb,"settleThoughts");var qs=s(e=>e.items[e.items.length-1],"lastItem");function dc(e){let t=qs(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(dc,"closeThought");function ft(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:dc(e)}s(ft,"sealText");function zS(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...dc(
e),reply:{text:t,at:n}}}s(zS,"holdWords");function US(e,t,n){let r=qs(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=ft(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(US,"appendThought");function kp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(kp,"updateTool");function Ho(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Ho,"touched");function jS(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===eo&&r.state==="running"))return!0}return!1}s(jS,"waitsOnHelpers");function ua(e,t){
return e.activity===t?e:{...e,activity:t}}s(ua,"withActivity");function Ws(e,t,n=Date.now()){let r=ft(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Ws,"endTurn");function uc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(uc,"lostTurns");function Rb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ql(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(Rb,"queuedTurns");var Ap=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Pb(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&qs(e)?.kind==="end"&&!e.reply))return e;if(Vl.includes(t.type)){let i=sb(e.helpers,t,o);return i===e.helpers?e:jS(e)?Ho({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||qs(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===fp){let d=Jl(n);e={...ft(e),items:[...ft(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...ft(e),items:[...ft(e).items,d],queued:c}}return{...ft(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return ft(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Ho(ua({...zS(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Ho(ua(i?US(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Ho({...e,items:Sb(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Ho(ua(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?ua(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?ft(e):{...ft(e),items:[...ft(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Ho(ua(ft(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&kp(e,n.tool_id,u=>u)!==
e)return e;let i=ft(e),l=Tn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:$o(u.args),report:Fs(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=qs(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Ho(kp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Tn(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??$o(n.args),report:u.report??Fs(u.name,i[0]?.args),state:ec(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:tc(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=kp(e,n.tool_id,l);return{...c!==e?c:{...ft(e),items:[...ft(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:$o(u.args),report:Fs(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&qs(e)?.kind==="end"&&!e.reply)return e;let i=ft(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Ws(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...ft(e),waiting:!0,lastEventAt:o,items:[...ft(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=xr(e,n);if(!Array.
isArray(n.pending))return i;let l=uc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,h)=>p.id!==c[h].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...ft(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...ft(e),items:[...ft(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Ws(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(Pb,"reduceChat");var vr=null;function Mb(){vr??=new Map}s(Mb,"startPromptChecks");function Tb(){for(let e of vr.values())clearTimeout(e);vr=null}s(Tb,"stopPromptChecks");function qS(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(qS,"toolRunning");function WS(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?ft(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(WS,"mergeOpenRequests");async function $S(e,t){
if(vr!==t)return;t.delete(e);let n=Le.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await dt("session.resume",{session_id:e,omit_messages:!0});if(vr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Fe(e,i=>{let l=WS(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Ws(l,"complete"):l}),vr===t&&!Le.get()[e]?.busy&&Le.get()[e]?.heldPick&&yr(e)}catch{if(vr!==t)return;Fe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}vr===t&&Le.get()[e]?.busy&&$s(e,qS(Le.get()[e])?
2500:4e3)}}s($S,"checkOpenRequests");function $s(e,t=1200){let n=vr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{$S(e,n)},t))}s($s,"schedulePromptCheck");var pa={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function pc(e,t){let n=Le.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>Le.get()[e]?.openId===r,"active");Fe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await yp(),!o())return;let i=await dt("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&dn.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Le.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=wr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Fe(e,g=>({...xr(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:Rb(d,u),lost:uc(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&$s(e),wb(e);let m=Cb(e,t,l,p);for(let g of m)g.then(x=>{o()&&Fe(e,b=>({...b,items:Nb(b.items,x)}))});if(h){if(await Kb(e,m),!o())return;Fe(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=Ae(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Fe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(pc,"openBuildChat");async function fa(e){if(!Le.get()[e]?.opening){for(let[n,r]of dn)r===e&&dn.delete(n);Fe(e,sc),await pc(e)}}s(fa,"reopenBuildChat");async function Sp(e,t,n){await yp();let r=await eb(
n);if(Nt())throw new Error(ln);let o=gb(t,r),i=await dt("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==
o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return dn.set(c,l),Fe(l,u=>({...xr(u,d),runtime:c,title:e,items:[]})),
l}s(Sp,"createBuildChat");async function Yo(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Nt())return F.notify({kind:"warning",message:ln}),!1;if(!Le.get()[e]?.
runtime&&(await pc(e),Nt()))return F.notify({kind:"warning",message:ln}),!1;let d=Le.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await xb(e):{ok:!0},p=Le.get()[e];if(i&&(p?.assetChange!==i||!rc(p)))return!1;
let h=Date.now(),m=!!p?.runtime,g=!!p?.lost?.length,x=!!p?.busy||g,b=fb(),y={kind:"user",text:n,at:h,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};Fe(e,v=>({...v,busy:m&&!g,activity:m&&!g?"thinking":v.activity,turnStartedAt:m&&!g?v.busy&&v.turnStartedAt?v.turnStartedAt:h:v.turnStartedAt,lastEventAt:h,
failedTurn:null,items:[...dc(v).items,y]})),c?.();function A(v){let S={kind:"error",text:v};l||(S.resend={text:t,shown:n,attachments:r}),Fe(e,k=>{let w=Ws({...k,items:[...k.items,S]},"error");return{...w,
failedTurn:[{...y,followup:!1},S,w.items.at(-1)]}})}if(s(A,"failed"),!p?.runtime)return A("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return A("The model change \
did not go through, so the message was not sent."),!o;$s(e);try{let v=r.length?`${r.map(tb).join(`
`)}
${t}`:t,S=await dt("prompt.submit",{session_id:p.runtime,submission_id:b,text:v});x&&(S?.status==="queued"||S?.status==="streaming")&&Fe(e,k=>{let w=k.items.findIndex(R=>R.submission===b);if(w===-1)return k;
let C={...k.items[w],followup:!1},N=k.items.filter(R=>R.submission!==b);if(S.status==="queued")return{...k,items:N,queued:[...k.queued??[],C]};let E=N.findIndex((R,U)=>U>=w&&R.kind==="end"),B=E===-1?w:
E+1;return{...k,items:[...N.slice(0,B),C,...N.slice(B)]}})}catch(v){let{message:S}=Ae(v);return A(S),/not.?found|4007|unknown session/i.test(S)&&fa(e),!o}return!0}s(Yo,"sendBuildChat");async function Ep(e){
let t=Le.get()[e];t?.runtime&&await dt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Ep,"stopBuildChat");async function _b(e){let t=Le.get()[e];if(!(!t?.runtime||t.resuming)){if(Nt()){F.
notify({kind:"warning",message:ln});return}Fe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await dt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of uc(o)){if(Nt()){Fe(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:ln});return}await dt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Fe(e,l=>({...l,lost:[],resuming:!1})),i||await Yo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Fe(e,r=>({...r,resuming:!1,lostFailure:Ae(n).message}))}}}s(_b,"resumeBuildChat");async function Cp(e,t,n){let r=Le.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await dt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ae(l).notLoaded)throw l;if((await dt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=dt("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=dt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[pa[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Fe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${Ae(l).message}`})}}s(Cp,"answerBuildPrompt");function Wn(e){let t=ct();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${Ae(n).message}`}))}s(Wn,"openInFullChat");var Kp=s(e=>rc(e)&&!e.assetChange,"canSendAssetChange");async function Ib(e,t,n,r){if(!Kp(Le.get()[e]))return!1;let o={path:r[0].path,text:n};Fe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Le.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Ml(o.path),Fe(e,h=>({...h,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Le.
listen(d);try{return c=await Yo(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(Ib,"sendAssetChange");async function Db(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await we(Lm,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ae(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ae(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Db,"restoreProjectBuild");function Ob({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ks,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(Ob,"BuildPill");var HS=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Gb({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=K(!1),[d,u]=K(null),[p,h]=K(null),[m,g]=K(!1),x=D(null);Bn(l,
x,()=>c(!1),{event:"mousedown",capture:!1}),I(()=>{if(!l){h(null);return}let k=!0;return u(null),lc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let b=e[e.length-1]??null,y=[
...e].reverse().map(k=>({build:k,snapshot:cc(k,d),key:k.key})),A=y.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(y.map(k=>k.snapshot?.id)),S=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),C=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,N=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,B=new Date(E);(N||C&&!v.has(w))&&Number.isFinite(E)&&Number.isFinite(B.getTime())&&S.push({key:`snapshot:${w}`,snapshot:{id:w},at:E,savedAt:HS.format(B),backup:N})}return y.push(...S.sort((k,w)=>w.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:x,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:w,key:C,savedAt:N,backup:E})=>{let B=k===
b,R=k===A,U=!k||k.state!=="failed"&&!(R&&B&&n.state!=="changed"),T=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,P=k?.title??(E?"Before-restore backup":"Saved snapshot"),M=k?`build #${k.n}`:
`${P.toLowerCase()} from ${N}`,L=k?[k.endAt?Cs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":R?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${N} · ${w.id}`:N;return f("div",{className:B?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":B?"":" old"}`,children:`#${k.n}`}):a(O,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:L})]}),p?.key===C?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":m?"Restoring…":`Restore ${M}`,disabled:m||t||!T||!U,onClick:s(async()=>{g(!0);try{await i(w,M,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:m?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:m,onClick:s(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,U?a(Mt,{label:t?`Wait until ${Ee} finishes`:w?`Put the game back to ${M}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||m||!w,onClick:s(()=>h({key:C,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Gb,"BuildsMenu");function St(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(St,"watchSize");function Lb({game:e}){let[t,n]=cr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(Lb,"SwitcherThumb");function Fb(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ee} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Ns[i.state]??Ns.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(Fb,"switcherEntries");var Np=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ee} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),YS=s(e=>(Ns[e.state]??Ns.unbuilt)[1],"libraryWhen");function zb({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,h]=K(!1),[m,g]=K("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),u())},[d?.seq]);let[x,b]=K(""),[y,A]=K(null),v=D(null),S=D(null),k=e.filter(V=>V.key!==n),w=k.filter(V=>V.state?.waiting).length,C=k.filter(V=>V.state?.busy&&!V.
state?.waiting).length,N=k.some(V=>V.state?.unread),E=x.trim().toLowerCase(),B=E?t.filter(V=>V.title.toLowerCase().includes(E)):t,R=s(()=>{h(!1),g("menu"),b(""),A(null)},"close");I(()=>{if(!p)return;let V=s(
()=>[...v.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),se=s($=>{v.current&&!v.current.contains($.target)?R():y&&!$.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Q=s($=>{if($.key==="Escape")$.preventDefault(),y?A(null):m==="library"?(g("menu"),b("")):(R(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if($.key==="ArrowDown"||$.key==="\
ArrowUp"){let ie=V(),re=ie.indexOf(document.activeElement);$.preventDefault(),ie[(re+($.key==="ArrowDown"?1:-1)+ie.length)%ie.length]?.focus?.()}},"key");return document.addEventListener("mousedown",se),
window.addEventListener("keydown",Q),()=>{document.removeEventListener("mousedown",se),window.removeEventListener("keydown",Q)}},[p,m,!!y]),I(()=>{if(p)if(y)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let V=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(V.find(se=>se.
getAttribute("aria-current")==="true")??V[0])?.focus?.()}},[p,m,y?.key]);let U=s(V=>{R(),o(V)},"pick"),T=s((V,se,Q)=>{if(!V.stored)return;let $=S.current?.getBoundingClientRect?.();A({key:V.key,x:$?se-
$.left:16,y:$?Q-$.top:16})},"openMenuAt"),P=y?e.find(V=>V.key===y.key):null,M=P?f("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:s(()=>{R(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!P.
state?.busy,onClick:s(()=>{R(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${Ee} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,z=e.filter(V=>V.game).map(V=>V.title),G=z.length?z.length===1?`${z[0]} is already open above.`:z.length===2?`${z[0]} and ${z[1]} are already open above.`:
`${z.length} games you’re editing are already open above.`:null,W=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>U("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((V,se)=>f("button",{"aria-current":n===V.key?"true":void 0,className:`cs-b-game${V.
state?.waiting?" wait":""}`,onClick:s(()=>U(V.key),"onClick"),onContextMenu:s(Q=>{V.stored&&(Q.preventDefault(),T(V,Q.clientX,Q.clientY))},"onContextMenu"),onKeyDown:s(Q=>{if(V.stored&&(Q.key==="Conte\
xtMenu"||Q.shiftKey&&Q.key==="F10")){Q.preventDefault();let $=Q.currentTarget.getBoundingClientRect();T(V,$.left+40,$.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Lb,{game:V.game}),
f("span",{className:"nm",children:[a("b",{children:V.title}),a("small",{children:V.sub})]}),Np(V.state),se<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",se+1]}):null]},V.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),b("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(V=>b(V.target.value),"onChange"),onKeyDown:s(V=>{V.key==="Enter"&&B[0]&&(V.preventDefault(),U(B[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:B.map(V=>f("button",{className:"cs-b-game",onClick:s(()=>U(V.id),"onClick"),role:"menuitem",type:"button",children:[a(Lb,{game:V}),f("span",{className:"nm",children:[a("b",{children:V.
title}),a("small",{children:YS(V)})]}),a("span",{className:"go",children:"Start editing"})]},V.id))},"shelf"),B.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),G?a("p",{className:"cs-b-sw-foot",children:G},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?R():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>h(!0),"onClick"),title:k.filter(V=>V.state?.waiting).map(V=>V.title).join(", "),type:"button",children:`${w} needs you`}):C?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:S,role:"menu",children:[...m==="library"?H:W,M]}):null]})}s(zb,"BuildSwitcher");var Bp=126,Ub=560;function VS(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(VS,"shelfOrder");function QS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(QS,"labelNote");function JS(e,t,n){let r=Math.max(1,Math.floor((e+26)/Bp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(JS,"shelfFit");function jb({entries:e,others:t,onSelect:n,onAll:r}){let o=D(
null),[i,l]=K({width:5*Bp,height:Ub});I(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let h=s(()=>l({width:Math.min(p.clientWidth-48,8*Bp),height:p.clientHeight}),
"measure");return h(),St(h,p)},[]);let c=VS(e);if(!c.length||i.height<Ub)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,JS(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Oo,{game:p.game,label:`${p.title}, ${p.sub}`,note:QS(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Np(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(jb,"CartShelf");var fc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function qb(e,t,n){try{let r=await we(ko,{action:e,game:t,...n},12e4);return r?.ok?r:{error:r?.
error||"Discover is unavailable. Try again."}}catch(r){return{error:Ve(r,"reach Discover")}}}s(qb,"discover");function Wb(e,t,n,r){let[o,i]=K(!1),[l,c]=K(!1),[d,u]=K({}),[p,h]=K(null),m=e.rom?.sha256,
g=p?.build===m?p?.answer:null,[x,b]=K(0);I(()=>{if(!o)return;let C=!0;return qb("discoverCheck",e.id).then(N=>{C&&h({build:m,answer:N})}),()=>{C=!1}},[o,x,e.id,m]);function y(C){r(),u(N=>({...N,...C}))}
s(y,"edit");function A(C){i(C),h(null),y({rights:!1})}s(A,"toggle");function v(){r(),h(null),b(C=>C+1)}s(v,"recheck");let S=[...new Set(g?.screenshots||[])],k={title:d.title??(n?.title||t?.title||e.displayTitle||
e.title||g?.title||""),description:d.description??(n?.description||t?.description||g?.description||t?.tagline||""),genre:d.genre??(n?.genre||t?.genres?.find(C=>fc.includes(C))||"Other"),screenshots:d.
screenshots??S.slice(0,1),rights:d.rights||!1},w=!l&&g?.ok&&!g.checks.some(C=>C.status==="failed")&&k.title.trim()&&k.title.length<=64&&k.description.trim()&&k.description.length<=500&&fc.includes(k.genre)&&
k.screenshots.length&&k.screenshots.length<=3&&k.rights;return{enabled:o,toggle:A,reading:l,setReading:c,edit:y,captured:S,local:g,recheck:v,listing:k,ready:w}}s(Wb,"useListing");function mc(e,t,n,r){
let[o,i]=K(()=>r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=D(0);async function d(p,h){let m=++c.current;i(x=>p==="discoverSubmit"?{busy:p,listing:h.commit===n?x.listing:null}:{...x,busy:p,error:null});
let g=await qb(p,e,{account:t,...h});m===c.current&&i(x=>g.error?{...x,busy:null,error:g.error,failed:p}:{...g,listing:g.listing||x.listing})}s(d,"run");let u=s(()=>d("discoverStatus"),"refresh");return I(
()=>(l||(i({}),t&&n&&u()),()=>{c.current+=1}),[e,t,n,l]),{...o,refresh:u,submit:s(p=>d("discoverSubmit",{rights:!0,...p?{commit:p}:{}}),"submit"),withdraw:s(()=>d("discoverWithdraw",{number:o.number}),
"withdraw")}}s(mc,"useSubmission");var XS={checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",rejected:"Rejected",withdrawn:"Withdrawn",publishing:"Publishing",live:"Live",none:"Not sub\
mitted"};function Rp({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share t\
his game and its artwork."]})}s(Rp,"Rights");function hc({ctx:e,submission:t,version:n,editing:r,justPublished:o,commit:i}){let[l,c]=K(null),[d,u]=K(!1),{status:p,error:h,busy:m,number:g,feedback:x,url:b,
listing:y,failed:A}=t,v=!!g&&["checking","inReview","changesRequested","failed","none"].includes(p),S=A==="discoverSubmit",k=!r&&(y||o)&&["none","withdrawn","changesRequested","failed","rejected"].includes(
p),w=p==="none"?"Submit":"Resubmit",C={discoverSubmit:"Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function N(E){u(!1),c(E)}return s(N,"choose"),!o&&!h&&!m&&(!p||p===
"none"&&!y)?null:f("section",{className:"cs-share-status","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",C[m]||
XS[p]||(S?"Submission failed":"Status unavailable")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?f(Dt,{ctx:e,href:b,children:["#",g]}):null,f("button",{type:"button",disabled:!!m,
onClick:()=>{N(null),t.refresh()},children:[a(O,{name:"refresh",size:13}),"Refresh"]})]}),x?a("div",{className:"cs-share-feedback",children:x}):null,h?a("div",{role:"alert",children:h}):null,!m&&l==="\
withdraw"?f("div",{className:"cs-share-bar",children:[f("strong",{children:["Withdraw submission #",g,"?"]}),a("button",{type:"button",onClick:()=>N(null),children:"Keep submission"}),a("button",{type:"\
button",onClick:()=>{N(null),t.withdraw()},children:"Confirm withdrawal"})]}):!m&&k&&l==="submit"?f(We,{children:[f("strong",{children:[y?.title&&y.title+" · ","v",n]}),a(Rp,{checked:d,onChange:u}),f(
"div",{className:"cs-share-bar",children:[a("button",{type:"button",onClick:()=>N(null),children:"Back"}),a("button",{type:"button",disabled:!d,onClick:()=>{N(null),t.submit(i)},children:"Confirm subm\
ission"})]})]}):!m&&(S||k||v)?f("div",{className:"cs-share-bar",children:[S?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):k?f("button",{type:"button",onClick:()=>N(
"submit"),children:[w," v",n]}):null,v?a("button",{type:"button",onClick:()=>N("withdraw"),children:"Withdraw"}):null]}):null]})}s(hc,"DiscoverStatus");function $b({ctx:e,result:t,close:n,game:r}){let o=mc(r,t.account,t.commit,t.submission),i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Upl\
oad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(hc,{ctx:e,submission:o,version:i.version,commit:i.commit,justPublished:!0}):null,
f("div",{className:"cs-share-actions",children:[i.url?a(Dt,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{on(e,i.path,"Export path copied.")},children:"Show in folde\
r"}),i.url?a(j,{variant:"outline",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s($b,"ShareResult");var Mp="gameJobs",ma=he(null),bc=new Set,Vo=he({}),gc=new Map,Pp=0,Qo=he(0),ZS={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},so=s(e=>ZS[e?.kind]??"Working…","jobLabel"),Ze=s(e=>e?.state==="running","running");function Hb(e){for(let[n,r]of Object.entries(e.storage.get(Mp,{})??{})){let o=Yb(r?.method,r?.params??{});
o&&wu(o,n)&&Vb(e,o,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&xc(e,n.payload)}),t("plugin.hermretro.up\
dates",()=>Qo.set(Qo.get()+1)))}s(Hb,"watchJobs");function xc(e,t){let n=Vo.get()[t.id];n&&!Ze(n)||(Vo.set({...Vo.get(),[t.id]:t}),!Ze(t)&&n?.state!==t.state&&(Qo.set(Qo.get()+1),_p(t.id,t.state==="su\
cceeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),eE(t),tE(e,t)))}s(xc,"record");function eE(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="ins\
tall"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Xn("games.removed",{id:e.game,part:t.part,
deleted:t.deleted??[],left:r})}n&&Xn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(eE,"removed");function tE(e,t){ro(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANC\
ELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoi\
ce"&&oo(e,t.id))}s(tE,"settle");function ro(e){return ma.get()===null&&ma.set(e.storage.get(Mp,{})??{}),ma.get()}s(ro,"started");function Tp(e,t){e.storage.set(Mp,t),ma.set(t)}s(Tp,"keep");function oo(e,t){
let{[t]:n,...r}=ro(e);_p(t,!1),Tp(e,r)}s(oo,"forget");function wn(e){return ro(e),oe(ma)}s(wn,"useStarted");function Yb(e,t){if(e===vi)return t.updateId;if(e===Za)return t.id;if(e===Jt)return t.holder}
s(Yb,"swapTarget");function Vb(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(Pp||r||bc.has(n))){r=!0;try{let i=await we(Od,{ids:[n]});if(!gc.has(n)||!i?.ok||!Array.isArray(i.jobs))return;let l=i.jobs.
find(c=>c.id===n);l?xc(e,l):Qb(e,n)}catch{}finally{r=!1}}},2e3);gc.set(n,{id:t,stop:o})}s(Vb,"followSwap");function _p(e,t){let n=gc.get(e);n&&(gc.delete(e),n.stop(),Ui(n.id,e,t))}s(_p,"endSwap");function Qb(e,t){
_p(t,!0),oo(e,t)}s(Qb,"lostSwap");async function Ut(e,t,n){let r=Jn(),o=Yb(t,n);if(o){let l=Ce(),c=await vu(o,r);if(c)return{error:c};if(l!==Ce())return Ui(o,r,!1),{error:"The connection changed. Try \
again."};Vb(e,o,r)}Tp(e,{...ro(e),[r]:{method:t,params:n}}),bc.add(r);let i;try{i=await we(t,{...n,requestId:r})}catch(l){return l instanceof Gn||Ae(l).notLoaded?(oo(e,r),{error:Ve(l,"install games")}):
{requestId:r}}finally{nE(e,r)}return i?.ok===!0&&i.job?(xc(e,i.job),{job:i.job}):(oo(e,r),{error:i?.error||"The change could not start."})}s(Ut,"startJob");function nE(e,t){bc.delete(t);let n=ro(e)[t];
n&&Tp(e,{...ro(e),[t]:{...n,sentAt:Date.now()}})}s(nE,"sent");function rE(e,t,n){return!bc.has(t)&&(ro(e)[t]?.sentAt??0)<n}s(rE,"couldSee");function kr(e,t,n){let r=Ge(),o=oe(Vo),i=oe(Qo),l=wn(e),d=Object.
keys(l??{}).some(p=>!o[p])||Object.values(o).some(Ze)||(n??[]).some(p=>Ze(p.job));I(()=>(Pp++,()=>{Pp--}),[]);let u=ke({queryKey:[q,"gameJobs",t],queryFn:s(async()=>{let p=Date.now();return{...await we(
Od,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.
jobs.map(x=>x.id)),h=u.data.askedAt??0,m=s(x=>!p.has(x)&&rE(e,x,h),"gone");for(let x of u.data.jobs)xc(e,x);for(let x of Object.keys(ro(e)))m(x)&&Qb(e,x);let g=Object.values(Vo.get()).filter(x=>Ze(x)&&
m(x.id));g.length&&(Vo.set(Object.fromEntries(Object.entries(Vo.get()).filter(([x])=>!g.some(b=>b.id===x)))),Qo.set(Qo.get()+1))},[u.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries(
{queryKey:[q,"gameBuildStatus"]}))},[i]),o}s(kr,"useJobs");function io(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ze(r))??n}s(io,"jobFor");var Ip=s(e=>"data:image/png;base64,"+e,"png");async function oE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Ip(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(oE,"readScr\
eenshot");function sE({editor:e}){let t=D(null),[n,r]=K(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(h){let m=[...h.target.files];if(h.target.
value="",!!m.length){if(i.length+m.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(m.map(oE));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");l({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(h){r(""),l({screenshots:i.includes(h)?i.filter(
m=>m!==h):[...i,h]})}return s(p,"toggle"),f("div",{role:"group","aria-label":"Screenshots",children:[f("div",{className:"cs-share-bar",children:[f("strong",{children:["Screenshots · ",i.length,"/3"]}),
a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.current.click(),children:[a(O,{name:"add",size:13}),
c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((h,m)=>{let g=i.indexOf(h)+1;return f("button",{type:"button",disabled:c||!g&&i.length===3,"aria-label":"Screenshot "+
(m+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(h),children:[a("img",{alt:"",src:Ip(h)}),g?a("span",{children:g}):null]},m)})}),n?a("div",{role:"alert",children:n}):null,!n&&e.local?.ok&&
!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(sE,"Screenshots");function iE({local:e,recheck:t}){if(!e)return a("strong",{role:"status",children:"Ch\
ecking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===1?" warning":" warnings")].filter(Boolean).join(" \
· ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[a("summary",{"data-status":r?"failed":o?"warni\
ng":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(O,{name:c==="passed"?"check":c==="warning"?"warning":"error",size:14}),
f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Recheck"]})]})}s(iE,"Checks");function Jb({editor:e}){
let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=D(null);return I(()=>{t&&c.current?.scrollIntoView?.({block:"start"})},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("\
label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[
f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",
{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.target.value}),children:fc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("tex\
tarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o({description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the t\
itle to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the description to 500 characters."}):null,a(sE,{editor:e}),a(iE,{local:i,recheck:l}),a(Rp,{checked:r.rights,
onChange:d=>o({rights:d})})]}):null]})}s(Jb,"DiscoverListing");function Xb({game:e,listing:t,report:n}){let r=rn(e,!0),o=D(null);return I(()=>{o.current?.scrollIntoView?.({block:"nearest"})},[]),f("se\
ction",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{children:[a("h3",{
children:t.title}),f("code",{children:["@",n.github.login," · ",t.genre," · v",n.version]})]})]}),a("div",{className:"cs-share-feedback",children:t.description}),a("div",{className:"cs-share-shots",
children:t.screenshots.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Ip(i)},l))})]})}s(Xb,"DiscoverPreview");function ha({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(We,{children:[a("cod\
e",{children:o}),a(Va,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(We,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Dt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(We,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Dt,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(ha,"GithubSetup");function yc({ctx:e,game:t,busy:n}){let[r,o]=K(!1),i=D(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,o(!0)}return s(l,"show"),f(We,{children:[f(j,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(O,{name:"link-external",size:13}),"Share"]}),r?a(dE,{opener:i,ctx:e,game:t,setOpen:o},t.id):null]})}s(yc,"ShareButton");function Zb(e){return e<1024?e+"\
 B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}s(Zb,"size");function Dp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,
children:t.map(([o,i,l])=>f("button",{type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(Dp,"Choices");function Ar({name:e,children:t}){return f("di\
v",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Ar,"Row");function aE({game:e,report:t,github:n}){let r=rn(e,!0),o=Ro(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+
t.version,i&&i.length+(i.length===1?" file":" files"),i&&Zb(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.
cart}")`:void 0},children:o?a(It,{disabled:!0,image:r,title:l}):a(O,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(
" · ")})]}),n?f("strong",{children:[a(O,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(aE,"GameSu\
mmary");function Op(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}s(Op,"setupProblem");function lE({files:e,changed:t,warnings:n}){let[r,o]=K(null),i=D(null),l=r==="files"&&t?new Set(t):null;
I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-re\
view",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"but\
ton",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.
map(d=>a(Ar,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",Zb(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):
null]})}s(lE,"ReviewDetails");var cE={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"\
Installing…"};function dE({ctx:e,game:t,setOpen:n,opener:r}){let o=s(()=>n(!1),"close"),i=kr(e,"share",[t]),l=wn(e),[c,d]=K(()=>Object.keys(l||{}).find(Y=>l[Y].params.id===t.id&&[ko,er].includes(l[Y].
method))),u=i[c],[p,h]=K(()=>l?.[c]?.params.kind||(l?.[c]?.method===er?"publish":"export")),m=p==="publish",[g,x]=K({mode:"source",format:"folder"}),[b,y]=K(null),[A,v]=K(!1),[S,k]=K(null),[w,C]=K(!1),
[N,E]=K(""),[B,R]=K(!1),[U,T]=K(0),[P,M]=K(null),L=D(0),z=s(()=>T(Y=>Y+1),"refresh"),G=!!(c&&(!u||Ze(u))),W=["installCli","installGit"].includes(u?.kind),H=u?.result&&!W?u.result:b?.settled?b:null,V=m&&
b?.github?.signedIn?b.github.login:null,se=mc(t.id,V,b?.published?.commit),Q=Wb(t,b?.card||t.card,se.listing,re),$=V&&Q.enabled?Q.listing:null;I(()=>{u?.state==="failed"?(M(null),E(u.error?.error||"Tr\
y again."),d(null),v(!1),y(Y=>P&&Y?{...Y,review:null}:null)):W&&u?.state==="succeeded"?(d(null),z()):c&&!u&&!l?.[c]&&(M(null),d(null),v(!1),y(null),E("Connection lost. Check the destination before ret\
rying."))},[c,u,l,W]);async function ie(Y){let ge=++L.current;R(!0),E("");try{if(m&&!Y){let ve=await we(er,{action:"status"});if(ge!==L.current)return;if(!ve?.ok)throw new Error(ve?.error||"Could not \
check GitHub setup.");if(k(ve),!ve.git||!ve.gh){y(null);return}}let me=Y&&$?{...$,title:$.title.trim(),description:$.description.trim()}:null,lt=await we(ko,{...g,id:t.id,kind:p,action:"review",...me?
{account:V,discover:me}:{}},me?12e4:void 0);if(ge!==L.current)return;if(!lt||lt.error){E(lt?.error||"Could not review the game."),y(ve=>ve&&{...ve,review:null});return}m&&lt.blocking?.some(Op)?C(!0):m&&
lt.github?.signedIn&&C(!1),y(lt),M(Y&&lt.review?me:null),v(!!(Y&&lt.review&&(!Q.enabled||me)))}catch(me){ge===L.current&&E(Ve(me,"review the game"))}finally{ge===L.current&&R(!1)}}s(ie,"review"),I(()=>(c||
ie(!1),()=>{L.current+=1}),[p,U]);function re(){L.current+=1,M(null),R(!1),E(""),v(!1),y(Y=>Y&&{...Y,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}s(re,"invalidate");function ee(Y,ge){
Y==="account"?(Q.toggle(!1),y(null)):re(),x(me=>({...me,[Y]:ge,...Y==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(Y)&&z()}s(ee,"change");function Se(){C(
!1),y(Y=>Y&&{...Y,blocking:Y.blocking?.filter(ge=>!Op(ge))}),z()}s(Se,"signedIn");function ae(Y){Y!==p&&(Q.enabled&&Q.toggle(!1),M(null),y(null),k(null),C(!1),v(!1),h(Y))}s(ae,"tab");async function _(Y){
R(!0),E("");let ge=Y!=="confirm",me=await Ut(e,ge?er:ko,ge?{action:Y,id:t.id}:{action:Y,id:t.id,kind:p,review:b.review,...P?{submit:!0}:{}});R(!1),me.error?(M(null),E(me.error),v(!1),y(lt=>P&&lt?{...lt,
review:null}:null)):d(me.job?.id||me.requestId)}s(_,"begin");async function J(){try{let Y=await we(ko,{action:"cancel",id:t.id,requestId:c});Y?.ok||E(Y?.error)}catch(Y){E(Ve(Y,"cancel sharing"))}}s(J,
"cancel");async function te(){let Y=await e.os.pickOpenPath({directories:!0,title:"Export destination"});Y&&ee("destination",Y)}s(te,"browse");function fe(Y,ge,me,lt){let ve=(A&&ge!=="bump"?me:g[ge])??
me??"",At=ge==="changes"&&be;return a(Ar,{name:At?Y+" *":Y,children:ge==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":Y,value:ve,onChange:it=>ee(
ge,it.target.value)}),f("button",{type:"button",onClick:()=>{te()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):A?a("strong",{children:ve}):lt?a("select",{"aria-label":Y,value:ve,onChange:it=>ee(
ge,it.target.value),children:lt.map(it=>a("option",{value:it,children:it},it))}):a("input",{"aria-label":Y,value:ve,required:At,maxLength:ge==="changes"?300:void 0,onChange:it=>ee(ge,it.target.value)})})}
s(fe,"field");let ye=b?.manifest,_e=[...new Set([b?.github?.login,...S?.accounts||[]].filter(Boolean))],pe=b?.blocking||[],Ie=m&&S&&(!S.gh||!S.git||w),ce=Ie?pe.filter(Y=>!Op(Y)):pe,le=b?.warnings?.find(
Y=>Y.code==="PUBLIC_HISTORY"),je=(b?.warnings||[]).filter(Y=>Y.code!=="PUBLIC_HISTORY"),st=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",$e=g.format==="zip"?"Ex\
port ZIP":"Export folder",Ue=b?.review&&(!m||A),ne=m&&V&&!A,be=!!ne&&(!$||!!b.published),De=B||be&&!g.changes?.trim()||ne&&$&&!Q.ready||m&&["discoverSubmit","discoverWithdraw"].includes(se.busy),Pe=G||
B&&Ue;function Oe(Y){r.current?.isConnected&&(Y.preventDefault(),r.current.focus({preventScroll:!0}))}return s(Oe,"restoreFocus"),a(ht,{open:!0,onOpenChange:n,children:f(gt,{className:"cs-share",bodyClassName:"\
cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:Oe,children:[f(ut,{children:[a(pt,{children:"Share game"}),!H&&!Pe?f(We,{children:[a(Dp,{label:"Destination",value:p,change:ae,choices:[
["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file witho\
ut uploading it."})]}):null]}),H?a($b,{ctx:e,result:H,close:o,game:t.id}):Pe?f("div",{className:"cs-share-result",role:"status",children:[cE[u?.step]||"Connecting…",u&&!W&&["starting","checking"].includes(
u.step)?a(j,{variant:"outline",onClick:()=>{J()},children:"Cancel"}):null,N]}):f(We,{children:[f("div",{className:"cs-share-body",children:[a(aE,{game:t,report:b,github:m}),a(Ar,{name:"Contents",children:A?
a("strong",{children:g.mode==="source"?"Source":"Game only"}):a(Dp,{label:"Contents",value:g.mode,change:Y=>ee("mode",Y),choices:[["source","Source"],["game","Game only"]]})}),ye?a(Ar,{name:"ROM",children:a(
"code",{children:b.rom||"Not included"})}):null,m?Ie?f(We,{children:[S.git&&S.gh&&_e.length?a(Ar,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:Y=>ee("account",Y.target.
value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),_e.map(Y=>a("option",{value:Y,children:Y},Y))]})}):null,a(ha,{ctx:e,setup:S,install:_,refresh:Se})]}):b?.github?.signedIn?
f(We,{children:[_e.length>1&&!A?fe("Account","account",b.github.login,_e):f(Ar,{name:"Account",children:["@",b.github.login]}),b.published||A?a(Ar,{name:"Repository",children:a("code",{children:b.repo.
name})}):fe("Repository","repo",b.repo.name),fe("License","license",b.licence,b.licenses),fe("Copyright","copyright",b.copyright),b.published?fe("Version bump","bump","patch",["patch","minor","major"]):
null,fe("Changelog","changes",b.changes||g.changes),!A&&b.published?a(hc,{ctx:e,submission:se,version:b.published.version,commit:b.published.commit,editing:Q.enabled},V):null,A?P&&a(Xb,{game:t,listing:P,
report:b}):a(Jb,{editor:Q}),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(Y=>a(Ar,{name:"v"+Y.version,children:f("code",{children:[
Y.commit.slice(0,8)," · ",Y.source?"Source":"Game only"]})},Y.commit))]}):null]}):null:f(We,{children:[a(Ar,{name:"Format",children:a(Dp,{label:"Format",value:g.format,change:Y=>ee("format",Y),choices:[
["folder","Folder"],["zip","ZIP"]]})}),fe("Destination","destination",b?.destination),fe("Name","name",b?.name)]}),N?a("div",{role:"alert",children:N}):null,ce.map((Y,ge)=>a("div",{role:"alert",children:Y.
message},ge)),le?a("div",{className:"cs-share-warn",children:le.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,"\
)"]}),b.removed.map(Y=>a("div",{children:Y},Y))]}):null,ye||je.length?a(lE,{files:ye,changed:m&&b.changed,warnings:je}):null]},p+A),f("div",{className:"cs-share-actions",children:[a("button",{type:"bu\
tton",onClick:A?()=>v(!1):o,children:A?"Back":"Cancel"}),Ie?a("button",{type:"button",disabled:B,onClick:z,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:!!De,
onClick:()=>Ue?void _("confirm"):void ie(!0),children:[a(O,{name:m?"cloud-upload":"desktop-download",size:15}),B?"Checking…":Ue?P?"Publish & submit":m?st:$e:$?"Preview listing":m?"Review upload":"Re\
view export"]})]})]})]})})}s(dE,"SharePanel");var ex=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${ze};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
m,
.cs-share-preview,.cs-share-status{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:12px;padding:14px;background:var(--ui-bg-secondary);border-left:3px solid var(--ui-accent);margin-bl\
ock:0
14px}.cs-share-status{margin:8px 0;padding-block:10px;gap:7px}.cs-share-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.cs-share-form label:not(.cs-share-check),.cs-share-bar>st\
rong,
.cs-share-checks summary{font:700 12px/1.4 ${X};color:var(--ui-text-secondary)}.cs-share-form :is(input:not([type]),select,textarea){display:block;width:100%;min-width:0;margin-top:5px;padding:7px
9px;box-sizing:border-box;font:400 13px/1.4 ${X};color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-form textarea{resize:\
vertical;
min-height:56px}.cs-share-form textarea:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-bar{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap}.cs-share-bar>:fir\
st-child{
margin-right:auto}.cs-share-bar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;min-height:30px;cursor:pointer;font:700 11px/1.3 ${X};background:var(--ui-b\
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
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var tx=ex+`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=di\
alog-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${ze};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${X};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secon\
dary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${ze};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${X};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${X};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${ze};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${X};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:sti\
cky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${X}}.cs-s\
hare-actions{
justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,.cs-share-path button{color:var(--ui-text-secondary);border:1px sol\
id
var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-share-actions button:hover,.cs-share-path button:hover{background:var(-\
-ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${ze};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var nx=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${X};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${ze};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${X};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${X};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${X};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
:uppercase}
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${X};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var rx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${X};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var ba=new Map,uE=fn();function ga(e){clearTimeout(ba.get(e)?.timer),ba.delete(e)}s(ga,"forget");function ox(e){let t=uE(e,()=>ba.forEach((r,o)=>ga(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of ba)
Zt(o.owner,null,o.revision)?Ce().key===o.owner.key&&(ga(r),$n("cancel",{session:r},o)):ga(r)},"resume");t.add(mn.listen(n)),t.add(ot.listen(n))}s(ox,"watchDeviceCleanup");async function $n(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await we(gs,o,r);if(!Zt(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!Je(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,gs,o,r);
if(e==="cancel"&&Ce().key!==n.owner.key){let{session:i}=t;return ga(i),ba.set(i,{target:n,timer:setTimeout(()=>ga(i),12e4)}),{ok:!1}}return await F.request(gs,o,r)}catch(o){return{ok:!1,error:Ve(o,"in\
stall on your Chromatic")}}}s($n,"askDevice");var Gp=he(0),Lp=he(0),xa=new Map,pE=["scanning","dispatching","flashing"],fE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},mE=s(
()=>Gp.set(Gp.get()+1),"followFlashes"),sx=s(()=>Lp.set(Lp.get()+1),"forgetDeviceStatus");function ix(e){e?.requestId&&xa.set(e.requestId,_n(e)?"following":"told"),mE()}s(ix,"followFlash");var _n=s(e=>!!e&&
e.phase!=="settled","writing");function wc(e){return _n(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":fE[e?.outcome]??null}s(wc,"flashLabel");function ax(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(ax,"tell");function hE(e){for(let t of e){let n=xa.get(t.requestId);_n(t)?n!=="told"&&xa.set(t.requestId,"following"):n==="following"&&(xa.set(t.requestId,"told"),ax(t))}}s(hE,
"observe");function Fp(e){let t=Ge(),n=oe(Gp),r=oe(Lp),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ke({queryKey:[q,"deviceInstall",r],queryFn:s(()=>$n("status"),"queryFn"),enabled:n>
0||o.some(_n),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(_n)||pE.includes(p?.session?.state)||o.some(_n)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{hE(l),l.some(u=>u.phase==="\
settled"&&xa.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await $n("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&ax(p.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}s(Fp,"useDeviceOps");function lx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(lx,"Art");function cx({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{on(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(cx,"GamesFolder");var Sr=he(null);function dx(){let e=oe(Sr),t=oe(mn),n=oe(ot);return I(()=>{e&&e===Sr.get()&&!Je(e.target)&&wa()},[e,t,n]),e&&Je(e.target)?e:null}s(dx,"useFlash");var gE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function kc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?gE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(kc,"installBlocked");var vc=s(e=>Sr.get()===e&&Je(e.target),"current");function Hs(e,t){let n={...e,...t};return Sr.set(n),
n}s(Hs,"show");async function ya(e,t,n){if(!Je(n))return;let r=Hs({surface:t,game:e,target:n},{step:"finding"}),o=await $n("devices",{game:e.id},n,12e4);if(!vc(r)){o.session&&$n("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?Hs(r,{step:"none",diagnostics:o.diagnostics??[]}):(Sr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=Hs(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await zp(l,i[0].choice)}s(ya,"startFlash");
async function zp(e,t){if(!vc(e))return;let n=Hs(e,{step:"reading"}),r=await $n("confirm",{session:e.session,choice:t},e.target);if(vc(n)){if(r.ok!==!0){wa(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}Hs(n,{step:"confirm",facts:r})}}s(zp,"chooseDevice");async function ux(e){if(!vc(e))return;let t=Hs(e,{step:"sending"}),n=await $n("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Sr.get()===t&&Sr.set(null),Je(e.target)&&(ix(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(ux,"confirmFlash");function wa(){let e=Sr.get();
!e||e.step==="sending"||(Sr.set(null),e.session&&$n("cancel",{session:e.session},e.target))}s(wa,"closeFlash");var bE=36e5;function px(e){let t=Ge();ke({queryKey:[q,"gameUpdates",e],queryFn:s(async()=>{let n=await we(qm,{});return n&&t.invalidateQueries({queryKey:[q,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:bE,refetchOnWindowFocus:!1,retry:!1})}s(px,"useUpdateCheck");function fx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}s(fx,"updateLabel");var hx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",mx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function xE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Gt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>tn(e,t,gu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:s(()=>tn(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:s(()=>tn(e,t,Ss(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ee} shows it beside \
the chat when it is built.`,run:s(()=>tn(e,t,Ss(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(xE,"primaryAction");function yE(e,t,n,r){
let o=t.install,i=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!o&&t.source&&i)return[r("tools","Build ROM",()=>n.build(t))];if(!o||!n)return[];let l=o.previous,c=l?.mode&&l.mode!==
o.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),u=o.origin?.startsWith("https://github.com/")?o.origin.replace(/\.git$/,""):
null;return[o.mode==="game+source"&&i?r("tools","Build ROM",()=>n.build(t)):null,o.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,u||o.local?r("cloud-download",o.local?"Impor\
t another version":o.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(u&&o.mode==="game"))):null,u?r("github","View on GitHub",()=>e.os.openExternal(u)):null,u?r("history","Version\
 history",()=>e.os.openExternal(u+"/commits/"+encodeURIComponent(o.branch||"HEAD"))):null,o.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",d?`Go back to ${d}`:"Go ba\
ck",()=>n.goBack(t)):null,o.repair?r("refresh","Reinstall",()=>u||o.local?n.preview(t):n.reinstall(t)):null]}s(yE,"changeRows");function wE({ctx:e,game:t,image:n,busy:r,changes:o,deviceOp:i,hardwareOn:l,
onInstall:c,onCheck:d,onDelete:u,onPlay:p,onMakeCover:h}){let[m,g]=K(!1),[x,b]=K(!1),y=D(null),A=t.displayTitle||t.title,v=xE(e,t,p),S=!["failed","unbuilt","romChanged"].includes(t.state),k=t.card??null,
w=n?.cover??t.cover,C=k?.complete&&(t.imageVersion?w:!0),N=!Gt(t),E=kc(t,{busy:r});I(()=>{if(!m)return;let T=s(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),P=s(
L=>{y.current&&!y.current.contains(L.target)&&g(!1)},"onDown"),M=s(L=>{if(L.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(L.key==="ArrowDown"||L.key==="ArrowUp"){
let z=T(),G=z.indexOf(document.activeElement);L.preventDefault(),z[(G+(L.key==="ArrowDown"?1:z.length-1))%z.length]?.focus?.()}},"onKey");return T()[0]?.focus?.(),window.addEventListener("mousedown",P),
window.addEventListener("keydown",M),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",M)}},[m]);let B=s(async T=>{g(!1),b(!0);try{await T()}finally{b(!1)}},"run"),R=s(
(T,P,M,{disabled:L=!1,why:z}={})=>f("button",{disabled:L,onClick:s(()=>{B(M)},"onClick"),role:"menuitem",title:z,type:"button",children:[a(O,{name:T,size:13}),a("span",{children:P}),z&&L?a("em",{children:z}):
null]},P),"item"),U=[...yE(e,t,o,R),t.state==="changed"&&t.webExport?R("play","Play last build",()=>p(t.id)):null,S?R("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!E,why:E??void 0}):null,
i?.outcome==="unknown"&&d?R("question","Check",()=>d(t)):null,N?R("comment-discussion","Open its chat",()=>tn(e,t)):null,N&&!C&&h?R("sparkle",w?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?
R("folder-opened","Show in folder",()=>on(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,u?R("trash","Delete",()=>u(t),{disabled:r,why:r?"Busy":void 0}):
null,a(Hr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:R}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,children:[a(Mt,{label:v.title,children:f("button",{className:`\
main ${v.tone??"solid"}`,disabled:r||x||v.disabled===!0,onClick:s(()=>{B(v.run)},"onClick"),type:"button",children:[a(O,{name:v.icon,size:13}),v.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"\
menu","aria-label":`More for ${A}`,className:`caret ${v.tone??"solid"}`,disabled:r,onClick:s(()=>g(!m),"onClick"),type:"button",children:a(O,{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${A}\
 actions`,className:"cs-gmenu",role:"menu",children:U}):null]})}s(wE,"GameActions");function vE({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.
problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(vE,"LayoutTag");function kE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(kE,"DuplicateTag");var AE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function SE({game:e,job:t,deviceOp:n}){if(Ze(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),so(t)]});let r=wc(n),o=s((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return _n(n)?o("warn",r):n?.outcome==="unknown"?o("bad",
r):e.install?.update?.available?o("good",fx(e.install.update)):r?o(AE[n.outcome]??"bad",r):null}s(SE,"ChangeTag");function gx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let[h,m,g]=cr(t),x=t.displayTitle||t.title,b=t.card??null,y=b?.tagline||b?.description,A=Ze(n)||_n(o),v=!["unbuilt","failed","romChanged"].includes(t.state),
S=v&&!A,[k,w]=mx[t.state]??(t.state==="unchecked"?[]:mx.unbuilt),C=w?hu(t,{kind:!1}):[],N=C[C.length-1];return f("article",{className:"cs-gcard",children:[a(It,{disabled:!S,image:m,imageRef:h,pending:g,
label:S?`Play ${x}`:x,note:v?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:S,title:x}),f("div",{className:"info",children:[a("h3",{title:x,children:x}),t.state===
"failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):y?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.genres?.length?b.genres.join(" · "):null].filter(Boolean).
join(`
`),children:y}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:C.join(" · "),children:[w?f("span",{className:`cs-gst ${k}`,children:[a("i",{}),w]}):
null,a("span",{children:N}),a(SE,{deviceOp:o,game:t,job:n}),a(vE,{layout:t.layout}),a(kE,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(wE,{ctx:e,game:t,image:m,busy:A,
changes:r,deviceOp:o,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u}),a(yc,{ctx:e,game:t,busy:A})]})]})}s(gx,"GameCard");var ao=he(null),EE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function xx(e){let t={
game:e,plan:null};ao.set(t);let n;try{n=await we(wi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ve(r,"delete games")}}if(ao.get()===t){if(n?.ok!==!0){ao.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}ao.set({game:e,plan:n})}}s(xx,"askDelete");var bx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function CE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:EE[e.code]??"Not now"}s(CE,"why");function yx({ctx:e}){let t=oe(ao),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{ao.
set(null);let c=await Ut(e,wi,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=CE(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[bx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):bx(l.part,
n.choices.length===1)},l.part)}):[];return a(ht,{open:!!t,onOpenChange:s(l=>{l||ao.set(null)},"onOpenChange"),children:t?f(gt,{className:"cs-delete",children:[a(ut,{children:a(pt,{children:`Delete ${r}\
?`})}),n?null:a(et,{quiet:!0,children:"Reading the game…"}),a(Pt,{children:[...i,a(j,{onClick:s(()=>ao.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(yx,
"DeleteDialog");var wx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function KE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(KE,"lastFlashedLine");function Ac({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Ac,"Fact");function Sc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Sc,"Notes");function NE(e){if(e.step==="finding")return a(et,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Sc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{zp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:wx(t)},t.choice))}),a(Sc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Ac,{label:"Version",value:t.version??"—"}),a(Ac,{label:"Device",value:wx(t.device)}),
a(Ac,{label:"ROM size",value:vt(t.sizeBytes,{unit:"KB"})}),a(Ac,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:KE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Sc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(et,{children:"Re\
ading the game…"}),a(Sc,{diagnostics:e.diagnostics})]})}s(NE,"body");function BE(e){let t=a(j,{disabled:e.step==="sending",onClick:wa,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{ya(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{ux(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(BE,"actions");function Up({surface:e}){let t=dx(),n=!!(t&&t.surface===e);return a(ht,{open:n,
onOpenChange:s(r=>{r||wa()},"onOpenChange"),children:n?f(gt,{className:"cs-flash",children:[a(ut,{children:a(pt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),NE(t),a(Pt,{children:BE(
t)})]}):null})}s(Up,"FlashDialog");function RE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(RE,"blocker");var PE=60,vx=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function ME(e,t){return[...e].length>PE?"Too long":t.some(n=>vx(n)===vx(e))?"Taken":null}s(ME,"titleBlocker");var TE=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function jp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(jp,"List");function _E({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(jp,{items:[...e.deleted,...n?[TE(n,"chat")]:[]],title:"Deleted"}),a(jp,{items:e.replaced,title:"Replaced"}),a(jp,{items:e.added,title:"Added"})]})}
s(_E,"Changes");function kx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=K(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,h]=K(()=>new Set);I(()=>h(new Set),[e]),I(()=>hs("game\
s.removed",S=>{S?.left&&h(k=>new Set(k).add(S.id))}),[]);let m=s(()=>{i(null),r()},"close"),g=s(S=>{i(null),n(S)},"choose"),x=s(async()=>{let S={plan:null};i(S);let k;try{k=await we(wi,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:Ve(w,"overwrite games")}}if(k?.ok!==!0){m(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===S?{plan:k}:w)},"overwrite"),b=s(()=>[
a(ut,{children:a(pt,{children:`You already have ${l.title}`})},"head"),a(Pt,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=s(()=>{let S=u?RE(
u):null;return[a(ut,{children:a(pt,{children:`Overwrite ${l.title}?`})},"head"),u?a(_E,{changes:d,plan:u},"changes"):a(et,{quiet:!0,children:"Reading the game…"},"reading"),a(Pt,{children:[a(j,{disabled:!u||
!!S,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(j,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=s(()=>{let S=o.title.trim(),k=ME(S,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),w=!!S&&!k,C=s(()=>{w&&g({choice:"rename",holder:l.id,title:S})},"submit");return[a(ut,{children:a(pt,{children:"Rename"})},"head"),a(Qa,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),C())},"onKeyDown"),value:o.title},"\
title"),a(Pt,{children:[a(j,{disabled:!w,onClick:C,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ht,{open:!!(t&&d),onOpenChange:s(S=>{S||m()},"onOpenChange"),children:t&&d?a(gt,{className:"cs-dl\
-conflict",children:s(()=>o===null?b():"title"in o?A():y(),"shown")()}):null})}s(kx,"ConflictDialog");var Er="game+source",Ax=s(e=>e.version&&"v"+e.version,"version"),Wp=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Sx=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),qp=s(e=>e.filter(Boolean).join(" · "),"join"),Ec=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Ex({game:e,library:t}){let n=Ro(),
r=rn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(It,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Ex,"Cart");function Jo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Jo,"Row");function Cx({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Ex,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:qp([e.author,Ax(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:qp([Sx(e),Wp(e),e.licence])})]})]})}s(Cx,"Hero");function IE({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(We,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Ec(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Ec(o.size)})]},o.path))}):
null]})}s(IE,"Files");function Kx({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],h=["game",Er].filter(b=>c[b]?.ok),m=[...e.warnings??[],...Object.values(
c).flatMap(b=>b?.problems??[]).filter(b=>!(b.code==="NO_ROM"&&c[Er]?.ok&&!d))],g=[...new Set(m.map(b=>b.message))],x=l.url.startsWith("https://github.com/");return f(We,{children:[f("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(Cx,{game:e}),h.length?a(Jo,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(b=>a("button",{disabled:i,"aria-pressed":t===b,onClick:()=>n(b),children:b==="ga\
me"?"Game only":"Source"},b))})}):null,a(Jo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Ec(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===Er&&e.project?a(Jo,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(Jo,{name:x?"GitHub account access":"Connection",children:f("div",{className:"dl-yes",children:[a(O,{name:"\
shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Er?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(IE,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(b=>a("li",{children:b},b))}):null]})}s(Kx,"PackageDetails");function Nx({answer:e,mode:t,
result:n}){let r=t===Er;return f("div",{className:"dl-hero",children:[a(Ex,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:qp([Ax(e),r?Wp(e):Sx(e),Ec(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(Nx,"Ready");function Bx({game:e,approval:t}){return f(We,
{children:[a(Cx,{game:{...e,...t},library:e}),a(Jo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Jo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Jo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Wp(t)})}),f("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Bx,"BuildDetails");var DE=64*1024*1024,$p=192*1024;function Rx(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Rx,"selected");async function OE(e){let t=[...e.items??[]].map(o=>o.webkitGetAsEntry?.());
if(!t.some(o=>o?.isDirectory))return Rx(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(o,i){let l=i+o.name;if(o.isFile){let d=await new Promise((u,p)=>o.
file(u,p));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=o.createReader();for(;;){let d=await new Promise((u,p)=>c.readEntries(u,p));if(!d.length)return;
for(let u of d)await r(u,l+"/")}}return s(r,"visit"),await r(t[0],""),n}s(OE,"dropped");async function GE(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}s(GE,"encode");async function Px(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is empty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error(
"Choose one game at a time.");let l=o.reduce((m,{file:g})=>m+g.size,0);if(l>DE||o.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],u=0,p=0;async function h(){if(!n())throw new Error("\
Cancelled");let m=await we(Zn,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!m?.ok)throw new Error(m?.error||"Choose the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(h,"flus\
h");try{for(let{file:m,path:g}of o)for(let x=0;x<m.size||x===0;x+=$p){if(!n())return null;let b=m.slice(x,x+$p);(u+b.size>$p||d.length>=64)&&await h(),d.push({path:g,offset:x,data:await GE(b)}),u+=b.size}
return d.length&&await h(),n()?await we(Zn,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&we(Zn,{action:"discard",requestId:t}).catch(()=>{})}}s(Px,"transferF\
iles");function Mx({select:e}){let t=D(null),n=D(null),r=s(o=>{o.target.files.length&&e(Rx(o.target.files)),o.target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:o=>o.preventDefault(),
onDrop:o=>{o.preventDefault(),e(OE(o.dataTransfer))},children:[a(O,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),f("div",{className:"dl-buttons",children:[f(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(O,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(O,{name:"\
folder",size:15}),"Choose folder"]})]})]})}s(Mx,"Import");function LE(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(LE,"origin");var Tx=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),_x=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function va({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(va,"Primary");function Ix({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=K(!!(t.game?.install?.local&&!t.build)),[u,p]=K(()=>LE(t.game)),[h,m]=K(null),[g,x]=K(null),[b,y]=K(null),[A,v]=K("game"),[S,k]=K(!1),[w,C]=K(null),[N,E]=K(
null),[B,R]=K(!1),[U,T]=K(!1),[P,M]=K(null),[L,z]=K(t.build?t.game:null),[G,W]=K(null),H=D(0),V=wn(e),se=r[P],Q=se?.state==="succeeded"&&se.result?.id?se.result:null,$=Tx(b),ie=o.find(Y=>Y.id===($?.id??
b?.conflict?.holder.id)),re=Object.values(r).find(Y=>Y.kind==="install"&&Y.game===b?.id&&Ze(Y)),ee=U||Ze(se)||!!(P&&!se&&V[P]),Se=ee||!!re||ie&&Ze(io(r,ie)),ae=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
se?.error?.code),_=$&&$.commit===b.commit&&(b.local||$.ref===b.source.ref)&&$.mode===A,J=_&&($.repair??ie?.install?.repair),te=_&&!J,fe=c?"Import":"Download",ye=J?"Restore ROM":te?"Installed":$?.mode===
A?"Update":fe+(A===Er?" source":" game"),_e=Q&&!L,pe=Q?.playable===!0,Ie=L?"Allow build?":_e?(pe?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function ce(){H.current++,k(!1),C(null),
y(null),m(null),x(null),E(null),M(null),l(null)}s(ce,"reset");async function le({selection:Y,access:ge=null,build:me,chooseAccount:lt=!1}={}){ce();let ve=H.current,At=s(()=>ve===H.current,"active");k(
!0),m(ge);try{if(lt){let He=await we(Zn,{action:"accounts"});if(!At())return;He?.accounts?.length?x(He.accounts):E({message:He?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}
let it=me?{action:"buildPreview",id:me.id}:{previewLink:u.trim(),...ge?{account:ge}:{}},mt=Y?await Px(Y,Jn(),At,C):await we(Zn,it,66e4);if(!At())return;if(mt?.ok)if(me)W(mt.approval);else{let He=Tx(mt),
pn=t.source&&He&&He.id===t.game.id&&!mt.local?Er:He?.mode??"game";v(mt.modes[pn]?.ok?pn:mt.modes.game?.ok?"game":Er),y(mt),l(mt.id)}else{let He=it.previewLink&&it.previewLink.length<=2048&&mt?.code===
"BAD_PARAMS";E({message:He?"Reload HermRetro to preview this game.":_x(mt),code:mt?.code})}}catch(it){At()&&E({message:Y?it.message:Ve(it,"read game links")})}finally{At()&&k(!1)}}s(le,"preview"),I(()=>(t.
build?le({build:t.game}):u&&le(),()=>{H.current++}),[]),I(()=>{(se?.state==="needsChoice"||se?.state==="succeeded"&&(!Q||L))&&n()},[se?.state]);async function je(Y){if(ee)return;if(!L&&b.conflict&&!Y){
R(!0);return}R(!1),T(!0),E(null);let ge=L?{action:"build",id:L.id,approval:G}:{reviewedSource:b.source,commit:b.commit,mode:A,title:b.title,identity:b.id,...$?{holder:$.id,reviewedMode:!0}:{},...Y?{conflict:Y}:
{}},me=await Ut(e,Jt,ge);T(!1),me.error?E({message:me.error}):M(me.job?.id??me.requestId)}s(je,"start");async function st(){if(!ee||L)return n();if(Ze(se))try{let Y=await we(Jt,{action:"cancel",requestId:se.
id,game:se.game});Y?.ok?n():E({message:_x(Y)})}catch(Y){E({message:Ve(Y,"cancel download")})}}s(st,"cancel");function $e(Y){ce(),d(Y)}s($e,"tab");function Ue(Y){ce(),p(Y)}s(Ue,"change");function ne(){
n(),pe?i(Q.id):tn(e,{id:Q.id,source:!0})}s(ne,"finish");function be(){let Y=o.find(ge=>ge.id===Q.id)??{...b,id:Q.id};z(Y),le({build:Y})}s(be,"build");let De=N?.message||se?.error?.error,Pe=/^(ssh:\/\/|[^/]+@)/.
test(u.trim()),Oe=S&&w!==null&&w<100?"Importing "+w+"%":"Reading…";return a(ht,{open:!0,onOpenChange:Y=>{Y||n()},children:f(gt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:Y=>{Y.preventDefault(),t.opener?.focus?.()},children:[f(ut,{children:[a(pt,{children:Ie}),!_e&&!L?f("div",{className:"cs-share-options",children:[f("button",{disabled:ee,
"aria-pressed":!c,onClick:()=>$e(!1),children:[a(O,{name:"github",size:16}),"GitHub"]}),f("button",{disabled:ee,"aria-pressed":c,onClick:()=>$e(!0),children:[a(O,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),f("div",{className:"cs-share-body",children:[L?G?a(Bx,{game:L,approval:G}):null:_e?a(Nx,{answer:b,mode:A,result:Q}):b?a(Kx,{answer:b,mode:A,setMode:v,edit:ce,account:h,busy:ee}):c?S?null:
a(Mx,{select:Y=>le({selection:Y})}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(O,{name:"link",size:15}),a("input",{"aria-lab\
el":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:u,onChange:Y=>Ue(Y.target.value),onKeyDown:Y=>{Y.key==="Enter"&&u.trim()&&!S&&le()}}),u?a("button",{"aria-label":"Clear \
link",onClick:()=>Ue(""),children:a(O,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),Pe?"SSH":h?"@"+h:"No GitHub account access"]}),g?f(
"div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(Y=>f("button",{className:"dl-browse",onClick:()=>le({access:Y}),children:[
"@",Y]},Y))})]}):null]}),S&&(c||L)?a("p",{role:"status",children:Oe}):null,re&&!ee?a("p",{role:"status",children:so(re)}):null,De?a("p",{role:"alert",children:De}):null]}),f("div",{className:"cs-share\
-actions",children:[a("button",{disabled:ee&&!Ze(se),onClick:st,children:_e?"Done":L?ee?"Close":"Not now":"Cancel"}),ee&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(va,{icon:"tools",disabled:!G||
ee,onClick:()=>je(),children:ee?"Building…":"Allow build"}):_e?f("div",{className:"dl-buttons",children:[pe?null:f("button",{onClick:be,children:[a(O,{name:"tools",size:15}),"Build ROM"]}),a(va,{icon:pe?
"play":"folder-opened",onClick:ne,children:pe?"Play":"Open project"})]}):ae?a(va,{icon:"refresh",onClick:()=>c?ce():le(),children:c?"Choose again":"Preview again"}):b?a(va,{icon:"cloud-download",disabled:Se||
te||!b.modes[A]?.ok,onClick:()=>je(),children:ee?so(se):ye}):c?null:f("div",{className:"dl-buttons",children:[N?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>le({chooseAccount:!0}),children:"Use Git\
Hub account"}):null,a(va,{icon:"arrow-right",disabled:S||!u.trim(),onClick:()=>le(),children:S?Oe:"Preview"})]})]}),b?.conflict?a(kx,{conflict:b.conflict,mode:B?A:null,onChoose:je,onClose:()=>R(!1)}):
null]})})}s(Ix,"DownloadDialog");var FE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function zE(e,t,n){let r=t.expect?.baseline??{},o=e?io(n,e):null;return!e||Ze(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(zE,"changedSince");var UE={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function jE(e){if(!e?.saveWarning)return FE;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(jE,"choices");function qE(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${UE[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(qE,"choiceTitle");function ka({ctx:e,jobs:t,games:n}){let r=wn(e),o=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=o?n.find(d=>d.id===o.game)??
null:null,l=o?zE(i,o,t):!1;I(()=>{o&&l&&oo(e,o.id)},[o?.id,l]);let c=s(async d=>{let u=r[o.id];if(oo(e,o.id),d==="keep_mine"||!u)return;let p=await Ut(e,u.method,{...u.params,choice:d,expect:o.expect});
p.error&&F.notify({kind:"error",message:p.error})},"choose");return a(ht,{open:!!(o&&!l),onOpenChange:s(d=>{!d&&o&&oo(e,o.id)},"onOpenChange"),children:f(gt,{className:"cs-dl-choice",children:[a(ut,{children:a(
pt,{children:qE(o?.expect,i)})}),a(Pt,{children:jE(o?.expect).map(([d,u])=>a(j,{onClick:s(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:u},d))})]})})}s(ka,"Choic\
eDialog");async function Cc(e,t,n){let r=await Ut(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Cc,"changeGame");var Dx=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Cc(e,Jt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Cc(e,vi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Cc(e,Za,{id:n.id}),"goBack"),reinstall:s(n=>Cc(e,vi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function WE({job:e}){return f("article",{className:"cs-gcard",children:[
a(Oo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),so(e)]})})]})]})}s(WE,"Installing");function $E({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>io(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(Ze).map(o=>`${n[o.game]??o.title}: ${so(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s($E,"Announcer");function Ox({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&Ze(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(WE,{job:l},l.id))]}):null,a(ka,{ctx:e,games:n,jobs:r}),
a($E,{games:n,jobs:r})]})}s(Ox,"Downloaded");function HE({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(HE,"DeviceStrip");function Gx({ctx:e,game:t,label:n="Install"}){let r=Jr(e),{ops:o}=Fp([t]),i=kc(t,{busy:Ze(t.job)||_n(o[t.id]??t.deviceOp)});return[a(Rs,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>ya(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Up,{surface:"bar"},"dialog"),r.dialog]}s(Gx,"InstallButton");function YE({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(YE,"DeviceChip");function VE({games:e,ops:t}){let n=e.map(r=>[r,wc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(VE,"FlashAnnouncer");function QE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(QE,"NewGameCard");function JE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=Jr(e),p=s(
()=>{u.start()},"onSetUpDevice"),h=t.data?.games,m=a(cx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=K(null),[b,y]=K(null),A=Dx(e,x),v=f(j,{onClick:s(E=>x({opener:E.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Download"]},"download"),S=f(j,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),k=[g?a(Ix,{ctx:e,
initial:g,games:h??[],jobs:n,onPlay:l,onReview:y,close:s(()=>{x(null),y(null)},"close")},"download"):null,a(Up,{surface:"shelf"},"flash"),u.dialog,a(yx,{ctx:e},"delete"),a(VE,{games:h??[],ops:r.ops},"\
announce")],w=s(E=>a(gx,{ctx:e,game:E,job:io(n,E),changes:A,deviceOp:r.ops[E.id]??E.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:xx,onInstall:s(B=>u.start(B,R=>ya(B,"shelf",R)),"onInstall"),onMakeCover:d,
onPlay:l},E.id),"card"),C=a(Ox,{ctx:e,reviewing:b,cards:(h??[]).filter(E=>E.section==="downloaded").map(w),games:h??[],jobs:n},"downloaded"),N=o?a(Cn,{children:o}):null;return o&&!h?.length?[a(Bs,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:S})]},"err")]:h?h.length?[a(Bs,{title:"Your games",children:[
a(YE,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:S},"new")]},"head"),N?a("div",{role:"alert",children:N},"err"):null,f("section",{"aria-label":"My games",className:"\
cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...h.filter(E=>E.section!=="downloaded").map(w),a(QE,{onNewGame:c},"new")]})]},"mine"),
C,m,...k]:[a(HE,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(Cn,
{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[v,a(j,{onClick:c,size:"sm",variant:"default",children:"\
Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),m]}),a(lx,{})]},"empty"),C,...k]:[a(Bs,{title:"\
Your games"},"head"),a(et,{quiet:!0,children:"Reading your games…"},"wait")]}s(JE,"GamesPage");function Lx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could n\
ot be read.":null,r=kr(e.ctx,e.viaProfile,e.games.data?.games),o=Fp(e.games.data?.games);return px(e.viaProfile),a(JE,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.
hardwareOn,onMakeCover:s(i=>{Xn("games.coverRequested",{game:i,prompt:hx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Lx,"Games");var Fx=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${X};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
condary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${X};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${X};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${X};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width:\
0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${X}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgrou\
nd:none;
border:0;padding:0;font:600 12px/1 ${X}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-re\
view
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${X};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${X};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:1\
6px}
.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;pad\
ding:36px
16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${X};padding:10px 16px;color:var(-\
-ui-text-primary);
background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${X};color:var(--ui-\
green)}
.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color\
:var(--ui-accent);
padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-s\
econdary)}
.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .dl-label{font:12px/1.5 ${X}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:12\
4px}
.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-downlo\
ad
.dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-ori\
gin>
button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-download .dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)\
}
.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-wrap:anywhere}.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media\
(max-width:530px),(max-height:600px){
.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-game{gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var zx={id:"games",label:"Games",Page:Lx,css:[nx,Fx,rx,tx],register(e){Hb(e),ox(e)},listens:{"games.removed":sx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a C\
odicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[yc],"emulator.barActions":[Gx]}};var XE=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),jx=s(e=>new Date(e).toLocaleString(),"date"),Hp=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),ZE={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function qx({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?Hp(t,"commit")+" · ":"",Hp(e.length,"file"),e.some(r=>r.added||r.removed)?f(We,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(qx,"Files");function eC({ctx:e,game:t,pull:n}){let r=rn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Dt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:jx(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(qx,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(We,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(eC,"PullCard");function tC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(We,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(qx,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",Hp(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:ZE[r.kind]})]})]})}s(tC,"Review");function nC({ctx:e,act:t}){let n=ke(
{queryKey:[q,"contributionSetup"],queryFn:s(()=>we(er,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(ha,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(nC,"Connect");function rC({game:e,local:t}){let[n,r]=K([]),[o,i]=K(null),[l,c]=K(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(h){
c(!0);try{if(h)i(await we(vo,{id:e.id,local:!0,account:h}));else{let m=await we(Zn,{action:"accounts"});m?.accounts?.length?r(m.accounts):i({error:m?.error||"No signed-in GitHub accounts found."})}}catch(m){
i({error:Ve(m,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(We,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(h=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(h)},children:["@",h]},h)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(h=>a("code",{children:h},h))]}):null}s(rC,"Comparison");function Ux({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=kr(e,"contributions",[t]),u=wn(e),[p,h]=K(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[vo,er].includes(u[E].method))),[m,g]=K(""),
[x,b]=K(!1),y=d[p],A=x||!!(p&&(!y||Ze(y)));I(()=>{!p||Ze(y)||!y&&u?.[p]||(y||g("Connection interrupted. Check the latest status."),y?.state==="failed"&&g(y.error?.error||"Try again."),h(null),r())},[p,
y,u]);async function v(E){b(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let B=E==="installCli",R=await Ut(e,B?er:vo,B?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
R.error?g(R.error):h(R.job?.id||R.requestId)}else{let B=await we(vo,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});B?.ok||g(B?.error||"Try again."),r()}}catch(B){g(Ve(B,"update cont\
ributions"))}finally{b(!1)}}s(v,"act");let S=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,B)=>String(B.mergedAt).localeCompare(String(E.mergedAt))),w=n.pulls.filter(
E=>E.state==="closed"),C=s(E=>a(eC,{ctx:e,game:t,pull:E},E.number),"card"),N=f(We,{children:[A?a("span",{role:"status",children:"Working…"}):null,m?a("p",{role:"alert",className:"cs-error",children:m}):
null]});if(!l){let E=o.filter(P=>S.some(M=>M.number===P.number)&&(P.kind!=="offline"||n.error)),B=E.filter(P=>["opened","updated"].includes(P.kind)).at(-1),R=E.filter(P=>!["opened","updated","retired",
"adopted"].includes(P.kind)),U=o.filter(P=>["synced","patch","build","retired","adopted"].includes(P.kind)),T=B&&S.find(P=>P.number===B.number);return!A&&!m&&!n.draft&&!n.setup&&!n.pending&&!T&&!R.length&&
!U.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,T?C(T):null,R.slice(-4).map(P=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",P.number]})," ",P.text]},
P.id)),U.map(P=>P.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{on(e,P.text,"Patch path copied.")},children:"Show patch in folder"},P.id):a("span",{children:P.text},P.id)),o.length&&(E.length||
U.length)?a(j,{size:"inline",variant:"link",disabled:A,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!A&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!A?a(nC,{ctx:e,act:v}):null,n.draft?a(tC,{draft:n.draft,act:v,waiting:A||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!S.length&&w.length?a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,S.length?f(We,{children:[f("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+jx(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:A,onClick:()=>{v("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",S.length,")"]}),S.map(C)]}):null,a(rC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
on(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(C)]},"merged"):null,w.length?f(
"details",{children:[f("summary",{children:["Closed (",w.length,")"]}),w.map(C)]},"closed"):null]})}s(Ux,"Contributions");function Wx(e,t,n,r){let o=Ge(),i=s(()=>{o.invalidateQueries({queryKey:[q,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[q,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[q,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=K(null),u=l&&c===t.id,p=ke({queryKey:[q,"contributions",t?.id,n],queryFn:s(()=>we(vo,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),h=ke({queryKey:[
q,"contributionFiles",t?.id,n],queryFn:s(()=>we(vo,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});I(()=>{l&&!r&&i()},[t?.id,n,r,l]);let m=p.data;if(!l||!m?.
ok)return{};let g=m.pulls.filter(v=>v.state==="open"),x=m.events.slice(m.events.findIndex(v=>v.id===m.ack)+1),b=x.some(v=>v.kind==="comment"&&g.some(S=>S.number===v.number)),y={game:t,ctx:e,data:m,unread:x,
busy:r||m.draft?.session&&m.draft.session!==n,refresh:i},A=t.id+":"+n;return{header:t.install?f(We,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":m.pulls.some(v=>v.state==="merged")?"History":"Contributions",b||g.some(XE)||m.error?a("span",{className:"cs-pr-dot"}):null]}),a(ht,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(ut,{children:a(pt,{children:"Contributions"})}),a(Ux,
{...y,modal:!0,local:h},A)]}):null})]}):null,inline:a(Ux,{...y},A)}}s(Wx,"useContributions");var $x="buildDrafts",Ys=new Map;function Yp(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Yp,"key");function Hx(e){let t=Qe(e,$x);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(Hx,"history");function Yx(e,t,n){if(!e.workspace||!t.persistent)return;let r=Hx(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Re(e,$x,r.slice(0,20))}s(Yx,"save");function Vx(e,t,n,r){let o=Yp(e,t,n),i=Ys.get(o);i&&(Ys.delete(o),i.key=Yp(e,r),i.persistent=!0,Ys.set(
i.key,i),Yx(e,i,o))}s(Vx,"bindDraft");function oC(e,t,n){let r=Yp(e,t,n);if(!Ys.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&Hx(e).find(l=>l.key===r);Ys.set(r,{key:r,persistent:o,value:he({text:i?.
text??"",attachments:[]})})}return Ys.get(r)}s(oC,"messageDraft");function sC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Yx(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(sC,"editMessage");
function Qx(e,t,n){let r=oC(e,t,n);return sC(e,r,oe(r.value))}s(Qx,"useMessageDraft");var Et=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Vs=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Qs=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Kc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Et(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(Kc,"AttachmentCh\
ip");var Js=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Jx=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Xx=new WeakMap;function lo(e,t){let n=t?t.join(","):"plain",r=Xx.get(e);if(r||(r=new Map,Xx.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Jx.has(p)){let h=d[Jx.get(p)];c[u]=h>>16&
255,c[u+1]=h>>8&255,c[u+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(lo,"paintSheet");function Vp(e){return e<16?0:e/2-8}s(Vp,"spriteOriginX");function Cr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=Vp(r);for(let p of n??[]){let h=u+(Number(p.x)||0),m=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-h-8:h,b=o-16-m;e.save(),e.translate(i+(x+(g?8:0))*c,l+(b+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Cr,"drawSpriteFrame");function Nc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Nc,"spriteAnimations");function Xs(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(Xs,"spriteFrameMs");function Aa({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Vr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(co,{animate:n==="lg",loaded:i})})}s(Aa,"AssetThumb");function Jp(e,t){let[n,r]=K(0);return mu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Jp,"useSpriteTick");function iC({loaded:e,
animate:t=!1}){let n=D(null),r=Xo(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Jp(!!l,Xs(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,h=o.canvasHeight??o.frameHeight??16;return ue(()=>{let m=n.current,g=m?.getContext?.("2d");if(!g||!r)return;let x=4,b=p*x,y=h*x;m.width!==b&&(m.width=b),
m.height!==y&&(m.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height);let A=lo(r,o.palette??null);d?.length?Cr(g,A,d,{flip:u,height:h,left:0,scale:x,top:0,width:p}):g.drawImage(A,0,0,
o.frameWidth??p,o.frameHeight??h,0,0,p*x,h*x)},[r,d,u,p,h,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${h}`}})}s(iC,"SpriteImage");function co({
loaded:e,animate:t=!1}){return e.sprite?a(iC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(co,"SheetFrame");function Zs({asset:e}){let{state:t,asset:n}=zt(e.path,e.version);return t===
"ok"?a(co,{loaded:n}):null}s(Zs,"AssetImage");function Zx({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Aa,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Zx,"AssetStrip");var Qp=new WeakMap;function Xo(e,t=null){let[n,r]=K(()=>(t&&Qp.get(t))??null);return I(()=>{let o=(t&&Qp.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&Qp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(Xo,"useImage");function ey({image:e,frame:t,scale:n}){let r=D(null);return ue(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(ey,"FrameCanvas");var Bc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var ty=/(^|\s)@([^\s@]{0,40})$/;function ny({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(aC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Bc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ee} draws them.`}):null]})}s(ny,"MentionPicker");function ei(e,t){let[n,r]=K(null);return I(()=>{if(!e){r(!1);
return}let o=!0;return we(vm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(ei,"useProjectAssets");function aC({asset:e}){let{state:t,
asset:n}=zt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(co,{loaded:n}):null})}s(aC,"AssetTile");function Rc(e,t,n=""){let r=to.get(),o=r[e];to.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Rc,"attachToBuild");function ry({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:h=null,review:m=null,ctx:g,conversation:x}){let{text:b,setText:y,attachments:A,setAttachments:v,submit:S}=Qx(g,x,p),[k,w]=K(
null),[C,N]=K(0),E=oe(to)[c??""]??null,B=D(null),R=ei(k&&p?p.id:null,k?"open":"closed"),U=(k?.query??"").toLowerCase(),T=Array.isArray(R)?R.filter(G=>!U||String(G.name).toLowerCase().includes(U)||String(
G.file??"").toLowerCase().includes(U)).slice(0,8):R===!1?[]:null;I(()=>{E&&!E.used&&(to.set({...to.get(),[c??""]:{...E,used:!0}}),E.attach?.length&&v(G=>up(G,E.attach)),E.text&&y(G=>G.trim()?`${G.trimEnd()}\

${E.text}`:E.text),Js(()=>B.current?.focus?.()))},[E?.seq,c]),ue(()=>{let G=B.current;G&&(G.style.height="auto",G.style.height=`${Math.min(G.scrollHeight,200)}px`)},[b]),ue(()=>{n&&w(null)},[n]);let P=s(
(G,W)=>{let H=p?ty.exec(G.slice(0,W??G.length)):null;H?(w({start:(W??G.length)-H[2].length-1,query:H[2]}),N(0)):w(null)},"track"),M=s(G=>{if(!G||!k||t)return;let W=B.current,H=W?.selectionStart??b.length,
V=`${b.slice(0,k.start)}${b.slice(H)}`.replace(/^\s+$/,"");y(V),v(se=>up(se,[{path:G.path,name:G.name}])),w(null),Js(()=>{W?.focus?.(),W?.setSelectionRange?.(k.start,k.start)})},"choose"),L=s(()=>{let G=B.
current,W=G?.selectionStart??b.length,H=b.slice(0,W),V=H&&!/\s$/.test(H)?" @":"@",se=`${H}${V}${b.slice(W)}`;y(se),w({start:W+V.length-1,query:""}),N(0),Js(()=>{G?.focus?.(),G?.setSelectionRange?.(W+V.
length,W+V.length)})},"openPicker"),z=s(async()=>{!b.trim()&&!A.length||t||r||(w(null),await S(i))},"send");return h?f("div",{className:"cs-b-comp asking",children:[d,h,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Mt,{label:`Stop ${Ee}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,m,k&&p&&!t?a(ny,{index:C,items:T,onHover:N,onPick:M,query:k.query}):null,A.length?a("div",{className:"cs-b-ch\
ips",children:A.map(G=>a(Kc,{item:G,disabled:t,onRemove:s(W=>v(H=>H.filter(V=>Zr(V)!==Zr(W))),"onRemove")},Zr(G)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(G=>{y(G.target.value),t||P(G.target.value,G.target.selectionStart)},"onChange"),onKeyDown:s(G=>{if(!t&&k&&p){let W=T?.length??0;if(G.key==="Escape"){G.preventDefault(),w(null);return}
if(W&&(G.key==="ArrowDown"||G.key==="ArrowUp")){G.preventDefault(),N(H=>(H+(G.key==="ArrowDown"?1:W-1))%W);return}if(W&&(G.key==="Enter"||G.key==="Tab")&&!G.shiftKey){G.preventDefault(),M(T[Math.min(C,
W-1)]);return}}G.key==="Enter"&&!G.shiftKey&&!G.nativeEvent?.isComposing&&(G.preventDefault(),z())},"onKeyDown"),placeholder:o,ref:B,rows:1,value:b}),f("div",{className:"cs-b-comp-row",children:[p?a(Mt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:L,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Mt,{label:`Stop ${Ee}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!b.trim()&&!A.length,onClick:z,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(ry,"BuildComposer");var lC="Quicker replies. Uses more of your plan";function oy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=sr(e),l=ir(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:bt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],h)=>f("button",{...Ji(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&o(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(oy,"EffortColumn");function sy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],lC]].map(([c,d,u,p],h)=>a("button",{...Ji(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ee} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s(sy,"SpeedBar");var cC=560,dC=500,uC=440;function pC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(pC,"panelArea");function iy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:x=!1}){let[b,y]=K(!1),[A,v]=Ei(e),S=D(null),k=D(null),w=i?.data,C=de(()=>To(w),[w]),N=x?null:w,
E={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},B=de(()=>Fr(C),[C]),R=Pi(C,E.provider),U=R?.
slug??E.provider,T=!!(w&&E.provider&&!R&&Array.isArray(w.providers)),P=R?.capabilities?.[E.model]??null,M=Ci(C,A,R?.slug),L=!M.needle&&M.activeTab===U&&zr(U,P),z=E.model?bt(E.model).name:"Default mode\
l",[G,W]=K(null),H=!!(G&&G.width<dC),V=!!(G&&G.width<uC);ue(()=>{if(!b||!S.current?.getBoundingClientRect){W(null);return}let $=s(()=>{if(!S.current)return null;let ee=S.current.getBoundingClientRect().
left,{start:Se,end:ae,clip:_}=pC(S.current),J=Math.min(cC,ae-Se-24),te=Math.max(Se+12-ee,Math.min(0,ae-12-ee-J));return W(fe=>fe&&fe.left===te&&fe.width===J?fe:{left:te,width:J}),_},"measure"),ie=$(),
re=ie?St($,ie):null;return window.addEventListener("resize",$),()=>{re?.(),window.removeEventListener("resize",$)}},[b]),Bn(b,S,()=>y(!1),{event:"mousedown",capture:!1,target:document,preventEscape:!0}),
I(()=>{b&&(M.openTab(null),Js(()=>k.current?.focus?.()))},[b]),I(()=>{o&&y(!0)},[o?.message]);let se=s($=>{y(!1),!h&&(x||$.model!==E.model||$.provider!==U)&&l(vs(E.fast,$),$)},"choose"),Q=s(()=>y(!1),
"close");return f("div",{className:"cs-b-mp",ref:S,children:[f("button",{"aria-expanded":b,"aria-haspopup":"dialog",className:`cs-b-mp-chip${b?" open":""}${T?" warn":""}`,disabled:h,onClick:s(()=>{!b&&
(i?.data||i?.isError)&&!i.isFetching&&i.refetch?.({cancelRefetch:!1}),y(!b)},"onClick"),title:E.model?`${E.model} · ${R?.name??E.provider??""}`:"Model and effort",type:"button",children:[T?a(O,{name:"\
warning",size:12}):a(nn,{className:"cs-b-mp-mark",letters:B.get(R?.slug)??Hd(U),slug:U}),a("span",{className:"cs-b-mp-name",children:T?`${E.provider} is signed out`:z}),T?null:a("span",{className:"cs-\
b-mp-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:Bo(E.effort)}),!T&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ee} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),b?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${H?" narrow":""}${V?" tiny":""}`,role:"dialog",style:G?{left:G.left,width:G.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confirm",
children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs-b-\
mp-body",children:[a(Ki,{browse:M,failed:i?.isError,known:!!w,marks:B,narrow:H,onChoose:se,onConnect:ws(Q),onStar:v,picked:s($=>$.model===E.model&&$.provider===U,"picked"),providers:C,search:k,stars:A,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(oy,{caps:P,disabled:h||m,narrow:H,onEffort:c,shown:E})]}),a(sy,{disabled:h||!!o,fast:E.fast,held:r,narrow:H,
onFast:s($=>d($,{model:E.model,provider:E.provider}),"onFast"),onManage:ws(Q),speed:L})]}):null]})}s(iy,"ModelPicker");function ay({ctx:e,stored:t,chat:n,disabled:r}){let o=Mo(n?.runtime??null,!!n?.runtime);
return a(iy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>yb(t),"onCancelConfirm"),onConfirm:s(()=>{
yr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{ic(t,{effort:i})},"onEffort"),onFast:s(i=>{ic(t,{fast:i})},"onFast"),onPick:s((i,l)=>{ic(t,{...i,fastOk:zr(l.provider,l.caps)})},"onPick"),options:o,value:n?.
info??null})}s(ay,"ChatModelPicker");function Xp({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(iy,{ctx:e,draft:!0,disabled:i,effortLocked:!Mi(t,r),up:o,onEffort:s(l=>n({...t,effort:l}),
"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Xp,"DraftModelPicker");var Zp={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var ly=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),ef=s((e,t,n="a file")=>r=>{let o=Et(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
fC={music:"music",sound:"sound","music sound":"music and sound"},mC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?fC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),hC={...Zp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:mC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${ly(e)} guide`,`Read the ${ly(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:ef("Writing","Wro\
te"),patch:ef("Editing","Edited"),read_file:ef("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Et(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Sa=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Zp))t===null&&Sa.add(e);var tf=new Set(["rom_build","web_build","web_preview","present_game"]),nf=/\.(png|gif|jpe?g|webp)$/i,
kt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function jt(e){let t=kt(e.name),n=hC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(jt,"stepWords");function cy(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(kt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(cy,"stepDetail");function dy(e,t){return typeof e!="string"||!nf.test(e)?null:Vs(e)?e.replace(/^file:\/\//,""):Qs(t,e)}s(dy,"image\
Path");function uy(e,t){return e.state!=="done"||!kt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>dy(n,t)).filter(n=>n&&Kr(n)==="Playtest frame")}s(uy,"capturedFrames");function py(e,t){
let n=[],r=s(o=>{let i=dy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(py,"stepImages");function Kr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Kr,"assetKind");var gC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function fy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(gC)){let i=o[2].trim().replace(/^file:\/\//,""),l=Vs(i)?
i:Qs(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(fy,"replySegments");function Ea(e,t){return e.flatMap(n=>fy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Kr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ea,"replyAssets");function bC({asset:e,line:t,onOpen:n,featured:r}){let o=Ja(),{state:i,code:l,asset:c}=Vr(e.path,e.version);if(i==="none")return bi?a(bi,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(co,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(bC,"ReplyImage");var vn=Gr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=fy(e.text,t),i=Ea(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(m=>m.path===c.path),p=a(bC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(bi?a(bi,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Mc=Ot(!1),ti=Ot({aside:null,tail:null}),Pc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],uo=Object.fromEntries(Pc),ni=["style","title","cover"],Tc="Approved: ",xC=new RegExp(`^${Tc}(${Pc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),my=s(e=>xC.test(e),"isApproval");function yC(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(yC,"planStep");var wC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function hy({plan:e,work:t,onWork:n}){let r=Pc.findIndex(([o])=>o===yC(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Pc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(hy,"PlanTrack");function vC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(vC,"sections");function gy({plan:e}){let t=ni.map(
n=>[n,e.approved.includes(n)?wC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...vC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:uo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Ee}`})]})]})}s(gy,"PlanSheet");function Nr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Nr,"deriveTurns");function Ca(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.
kind==="tools")for(let N of C.tools){let E=kt(N.name),B=E==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;B&&(l=B,c=N.info?.reportedAt??N.finishedAt??N.startedAt??null),!Sa.has(E)&&
!(E==="clarify"&&d)&&n.push({type:"step",tool:N})}else C.kind==="clarify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?o.push(C):C.kind==="end"&&(i=C);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(C=>C.type!=="text"),h=p===-1||p>=u?u:p,m=Math.max(h,n.slice(0,u).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,h),x=n.slice(m,u),b=[
...n.slice(h,m),...n.slice(u)].map(C=>C.type==="text"?{type:"note",item:C.item}:C),y=b.filter(C=>C.type==="step").map(C=>C.tool),A=[],v=[];for(let C of y){let N=uy(C,t),E=new Map;for(let B of py(C,t)){
let R=A.findIndex(P=>P.path===B),U=AC.test(kt(C.name))&&(R===-1||A[R].looked);R!==-1&&A.splice(R,1);let T={path:B,version:C.id,kind:Kr(B),step:jt(C)[1],at:C.startedAt??null,looked:U};A.push(T),E.set(B,
T),!N.length&&!U&&T.kind==="Playtest frame"&&v.push(T)}for(let B of N)v.push(E.get(B))}let S=y.filter(C=>tf.has(kt(C.name))),k=S[S.length-1]??null,w=[...y].reverse().find(C=>kt(C.name)==="present_game"&&
C.state==="done")??null;return{intro:g.map(C=>C.item),outro:x.map(C=>C.item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:b,steps:y,prompts:r,errors:o,end:i,assets:A,frames:v,built:S.some(
C=>C.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??"The build failed.":null,buildState:of(rf(e)),report:l,reportAt:c,note:w?.info?.note??null,unfinished:hp(l?.unfinished,w?.info?.unfinished),
running:y.find(C=>C.state==="running")??null}}s(Ca,"turnParts");var kC=new Set(["rom_build","web_build"]);function rf(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)kC.has(
kt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(rf,"lastCompile");function of(e){return e?e.state==="done"?"built":e.state:null}s(of,"compileState");function by(e){return kt(
e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(by,"isGameBuild");function _c(e){let t=[];return e.forEach((n,r)=>{let o=rf(n),i=of(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let m of n.
items)if(m.kind==="end")d=m.at??d;else if(m.kind==="tools")for(let g of m.tools){kt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:kt(g.name)==="present_game"&&g.state==="d\
one"&&(c=g.info?.unfinished??null);for(let x of g.state==="failed"?[]:g.info?.images??[])Kr(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),
h=my(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!hp(l?.unfinished,c),buildRef:by(o)?o.info?.buildRef??
null:null,resultCall:by(o)?o.resultCall??null:null,thumb:u})}),t}s(_c,"buildHistory");function xy(e){let t=of(rf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&tf.has(kt(r.name))))}s(xy,"turnBuilt");var AC=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Ic(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ea(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(Ic,"madeAssets");var SC={failed:"error",stopped:"debug-stop",unknown:"question"},EC=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Zo=Gr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=jt(t),d=t.state==="running",u=cy(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:SC[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:kt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Zx,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Es(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),EC);var CC=[];function yy(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Zo,{assets:CC,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(vn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Sa.has(kt(l.name))));return o(),n}s(yy,"workBlo\
cks");var KC=s(e=>e.name===eo&&(!e.args?.action||e.args.action==="spawn"),"spawns"),vy=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(KC):[]),"spawnSteps"),Dc=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),wy=s((e,t)=>!!Dc(e)&&Dc(e).slice(0,400)===Dc(t).slice(0,400),"sameGoal");function ky(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Dc(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(ky,"helperOf");function NC(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let x=i?.refused.find(C=>C.index===g)??null,b=i?.results.find(C=>C.index===g)??x,y=i?.subagentIds[g]??
b?.subagentId??null,A=c[g]??"",v=s(C=>y?C.id===y:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?wy(C.goal,A):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&wy(C.goal,A)),"matc\
hes"),S=x?null:t.find(C=>!n.has(C.id)&&v(C))??null;S&&n.add(S.id);let k=i?Zl(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:A};h.push(ky(`${e.id}:${g}`,g,A,{found:S,task:k,result:b,id:y,origin:w,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}s(NC,"spawnHelpers");function BC(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(BC,"noticedHelper");function RC(e){let t=e.flatMap(vy).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(RC,"namedIds");function Oc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:RC(e),notices:Xl(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=vy(d).reverse().map(p=>NC(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>ky(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:BC(i,d.user.notice)}:null;(p.length||h)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(m=>m.stepId),notice:h})}return c}s(
Oc,"helperGroups");var PC=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Gc(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&PC(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(Gc,"findHelper");function Ay(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Ay,
"withoutHelperSteps");var MC=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function TC(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return MC.find(([l])=>l.test(i))?.[1]??null}s(TC,"helperProvider");var _C=s(()=>null,"NO\
NE"),Ka=Ot(_C);function Lc(e){let n=Mo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return de(()=>{let i={model:r,provider:o};return l=>TC(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Lc,"useHelperProviders");var Sy=s(e=>Ye(Ka)(e),"useHelperProvider");var Fc={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Ey({name:e,text:t},n){let r=jt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Et(t))?`${r} · ${t}`:r}s(Ey,"toolLine");function Cy(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Ey(t,!t.done):t?.text??""}s(Cy,"helperLine");function Ky(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Ey(n,t&&r===e.tail.length-1))}s(Ky,"helperTail");function po(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(po,"helperElapsed");function Ny(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>po(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&po(l,t)!=null?l.startedAt+po(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(Ny,"groupElapsed");var ri=s(e=>e==null?"":Es(e),"elapsedWords");function Na({status:e,model:t=null}){let n=Sy(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(nn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Na,"HelperAvatar");function IC({helper:e,now:t}){let n=po(e,t),r=Ky(e),o=[e.model?["Model",bt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",ri(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(IC,"HelperCard");function By({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=Cy(e),time:c=null}){let[d,u]=K(!1),p=Fc[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Na,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??ri(po(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(IC,{helper:e,now:t}):null]})}s(By,"HelperRow");function DC({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(DC,"Summary");function Ry({helpers:e,stored:t,picked:n=null}){let[r,o]=K(!1),i=e.some(d=>d.status==="working"),l=En(i),c=e.
map(d=>a(By,{helper:d,now:l,onOpen:s(()=>xp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Na,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(DC,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:ri(Ny(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(Ry,"HelperGroup");function Py({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(By,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>xp(n,e.helper):null,time:Cs(t),title:o})})}s(Py,"HelperNotice");function My({helpers:e,stored:t}){let[n,r]=K(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await ac(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(My,"HelperWaiting");var Ty="buildHelperWidth",zc=320,Oy=420,_y=16,Iy=s(e=>Number.isInteger(e)&&e>=zc?e:null,"saved"),Dy=s((e,t)=>Math.round(Math.max(zc,Math.min(e,t-Oy))),"fitWidth");function Gy(e){let[t,n]=K(()=>Iy(Qe(e,
Ty))),r=Me((o,i=!0)=>{let l=Iy(o);n(l),i&&Re(e,Ty,l)},[]);return[t,r]}s(Gy,"useHelperWidth");var Ly=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function OC(e){let[t,n]=K({now:null,max:null});return ue(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(zc,i.clientWidth-Oy);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),St(l,o,i)},[]),t}s(OC,"useBounds");function Fy({width:e,onWidth:t}){let n=D(null),r=D(null),[o,i]=K(!1),l=OC(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":zc,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?_y:u.key==="ArrowRight"?-_y:0;if(p&&!r.current){u.preventDefault();let{
room:h,width:m}=d(u.currentTarget),g=Dy(m+p,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=Dy(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(Fy,"PanelEdge");var GC=2500,LC=10;function FC(e,t,n,r){let[o,i]=K([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let h=!0;try{for(let m=0;m<LC;m++){let g=await vb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(m){h=!Ae(m).notLoaded}!l&&r&&h&&(c=setTimeout(p,
GC))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(FC,"useHelperTranscript");function zy({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Ye(sn),l=e?.items,c=e?.helpers,d=de(()=>Nr(
l??[]),[l]),u=de(()=>Gc(Oc(d,c),n),[d,c,n]),p=u?.status==="working",h=En(p),m=Lc(e),g=FC(t,e?.runtime??null,u?.id??null,p),x=de(()=>wr(g,p).filter(S=>S.kind!=="user"),[g,p]),b=D(null),y=D(!0);if(ue(()=>{
y.current&&b.current&&(b.current.scrollTop=b.current.scrollHeight)},[x]),I(()=>{u||oc()},[u]),!u)return null;let A=Fc[u.status],v=ri(po(u,h));return a(Ka.Provider,{value:m,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(Fy,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Na,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${bt(u.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:oc,type:"button",children:a(O,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
S=>{let k=S.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:b,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...yy(x,i),!p&&u.summary&&!x.some(S=>S.kind==="assistant")?a(vn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Na,{model:u.model,status:u.status}),a("span",{children:[A,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{ac(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:oc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(zy,"HelperPanel");function Uc(e,t){let n=Ye(sn),[r,o]=K(null);return I(()=>{if(!e){o(null);return}let i=!0;return we(ym,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Uc,"useAssetInfo");function Uy(e,t){let n=Ye(sn),r=Gu(),[o,i]=K({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(u=>Ou(u,t,n,({asset:p})=>{if(!p)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[u]:h})),h.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(Uy,"useImages");var sf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],zC=["Right","Left","Up","Down"],UC=/^(.*?)\s*\b(right|left|up|down)$/i,jc=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function jy(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>sf.some(([u])=>u===d.kind)).map(d=>i(jc(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...sf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(jy,"pieceSections");function qc(e){let t=[];for(let n of e){let r=n.name.match(UC),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(qc,"spriteStates");var Wc=s(e=>zC.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),oi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function qy(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(qy,"livelyState");var Wy=s(e=>sf.find(([t])=>t===e)?.[1]??null,"sectionName");function $y(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s($y,"isCurrent");var es=Ot(()=>{}),Hy=[1,2,3,4,6,8,12,16],$c=s(e=>Hy.find(t=>t>e)??16,"zoomIn"),Hc=s(e=>[...Hy].reverse().find(t=>t<e)??1,"zoomOut");function Yy(e){let[t,n]=K({width:0,height:0});return ue(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),St(o,r)},[]),t}s(Yy,"useBoxSize");function Vy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(Vy,"fitScale");function Qy({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(ey,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(Qy,"ImageStage");function si({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=D(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ue(()=>{let p=c.current,h=p?.getContext?.("2d");if(!h||!e)return;let m=d*o,g=u*o;p.width!==m&&(p.width=m),p.height!==g&&(p.
height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,p.width,p.height);let x=lo(e,i);l&&(h.globalAlpha=.28,Cr(h,x,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),h.globalAlpha=1),Cr(h,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(si,"SpriteFrameCanvas");function jC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(Hc(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t($c(e)),"onClick"),type:"button",children:"+"})]})}s(jC,
"ZoomControl");function Jy({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=D(null);return I(()=>{let p=l.current;if(!p||!d)return;let h=s(m=>{m.preventDefault(),
i(m.deltaY<0?$c(o):Hc(o))},"onWheel");return p.addEventListener("wheel",h,{passive:!1}),()=>p.removeEventListener("wheel",h)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let h=l.current;p.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:h.scrollLeft,top:h.scrollTop},
h.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let h=l.current;u.current&&h&&(h.scrollLeft=u.current.left-(p.clientX-u.current.x),h.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(jC,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ee} is working on it`})]}):null]})}s(Jy,"StageViewport");function ts(e=t=>t.parentElement){let t=D(null),[n,r]=K(typeof IntersectionObserver!="function");return I(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(ts,"useInList");function qC({piece:e}){let{asset:t}=zt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Et(e.path)})}s(qC,"PieceName");function af({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Zs,{asset:e}):null})}s(af,"PieceThumb");function WC({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=ts();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(af,{near:l||
t,piece:e}),l||t?a(qC,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Et(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(WC,"P\
ieceRow");function $C({sprite:e,state:t,position:n}){let r=oi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(si,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s($C,"StateRow");function Xy({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
WC,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,h)=>a($C,{position:h,sprite:r,state:p},`${c.key}:${h}`)):[]]})])})}s(Xy,"PieceList");var lf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],HC=["all","new","noted"],YC=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],Zy=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),e0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function VC(e,t,n){let r=(e||[]).filter(o=>lf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(lf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(VC,"artFilters");function t0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(t0,"artMarks");function QC({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:YC.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(QC,"ArtRail");function n0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=ts(),l=Ye(es),c=jc(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(Zs,{asset:c}):null,...t0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(n0,"ArtTile");function JC({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=oi(e,Wc(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(si,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(JC,"StateTile");function XC({asset:e,awake:t}){let n=Ye(es),r=jc(e),
[o,i]=K(t);t&&!o&&i(!0);let l=Uc(o?e.path:null,e.modifiedAt),{asset:c}=zt(t?r.path:null,r.version),d=Xo(c?.dataUrl,c),u=l?.sprite??null,p=de(()=>qc(Nc(u)),[u]),h=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),m=Jp(h,Xs(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(JC,{colors:l?.palette?.colors??null,image:d,onOpen:s(b=>n({assets:[r],index:0,
opener:b,state:g.name}),"onOpen"),sprite:u,state:g,tick:m},x)):a(n0,{asset:e,awake:t})})}s(XC,"SpriteSet");function ZC({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=ts();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...t0({fresh:n,noted:r})]},"name"),i?a(XC,{asset:e,awake:t},"states"):null]})}s(ZC,"SpriteRow");function r0({game:e,notes:t,
since:n}){let r=ei(e?.id,e?.sourceDigest),[o,i]=K("all"),[l,c]=ts(()=>null),d=D(null),u=VC(r,t,n),p=new Set(u.new.map(m=>m.path)),h=s(m=>({asset:m,awake:c,fresh:p.has(m.path),noted:!!t[m.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(QC,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:lf.
flatMap(([m,g])=>{let x=u[o].filter(b=>b.kind===m);return x.length?[HC.includes(o)?a("small",{children:g},`h:${m}`):null,...x.map(b=>a(m==="sprite"?ZC:n0,h(b),b.path))]:[]})})]}):null]})}s(r0,"ArtCard");function o0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(o0,"Screen");function Hn(e,t=!1){return!!(e?.webExport&&Kl(e)||t&&e?.rom)}s(Hn,"canPlayInBuild");function eK({game:e}){let[t,n]=cr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(o0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(eK,"PlayScreen");function ns({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(eK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(ns,"PlayCard");var tK={done:"Done",now:"Building",next:"Next"};function nK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?jt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(nK,"doing");function rK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Oo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Hn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(rK,"Ready");function s0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(rK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:nK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:tK[u.state]})]},p))})]})}s(s0,"BuildProgress");var oK={...qi,"D-pad":["←","↑","↓","→"]},sK="ABCDEFGHIJKL",i0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),a0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function iK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:i0(oK[t.button]??[])}),a("td",{children:i0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(iK,"Controls");function aK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),a0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?a0("Controls",a(iK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(aK,"BriefCard");function lK({stage:e,option:t}){return e==="cover"?a(It,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(lK,"Picture");function cK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:uo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(lK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:sK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(cK,"OptionsCard");function dK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${uo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),uo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(dK,"SkipDialog");function l0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=K(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:uo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(dK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(l0,"ReviewBar");function cf({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(cf,"LevelCard");function c0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(aK,{brief:c}):null:l==="art"?a(r0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(cf,{tuning:c.tuning}):null:c.options?.length?a(cK,{onPick:ni.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(c0,"StageCard");function d0({children:e}){let t=D(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(d0,"PlanTail");var uK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function u0({questions:e,onSend:t}){let[n,r]=K(0),[o,i]=K(()=>e.map(()=>"")),l=D(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((h,m)=>m===n?u:h);i(
p),c?t(uK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,h)=>h===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(u0,"QuestionForm");function pK(e,t,n){let r=ni.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${uo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Tc}${o}. Skip the rest of the reviews and build the\
 game.`:`${Tc}${o}.`}s(pK,"approvalMessage");var fK=150;function mK(e,t,n){let[r,o]=K(null),i=e?JSON.stringify(e):null,l=de(()=>({key:i,seq:0}),[i]),c=D(null);ue(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=D(""),u=D({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?jn({action:"plan",...JSON.parse(i)}).then(m=>{if(c.current!==l||h!==l.seq)return;let g=m?.
ok?{key:i,...m.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return I(()=>{let h=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!h){p();return}let m=setTimeout(()=>{p()},fK);return()=>clearTimeout(m)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(mK,"usePlan");function p0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[h,m]=mK(u,p,u&&p?r?.items?.length??0:0),[g,x]=K(!1),[b,y]=K(
null),[A,v]=K({}),S=h?.shown??null;I(()=>{y(null),v({})},[S]),I(()=>{u&&!p&&c()},[p]);let k=h,w=k&&ni.includes(S)?k.cards[S]?.options??[]:[],C=!!(k&&S)&&!p,N=Object.keys(A).length,E=C&&S==="art",B=C&&
S==="level"?k.cards.level?.tuning??[]:null,R=de(()=>B?.length?a(cf,{tuning:B}):null,[B]),U=k&&C&&!k.building?e0(r?.items):null,T=de(()=>{if(!k)return null;let L=null;return k.building?L=a(s0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):C&&!(l&&B?.length)&&(L=a(c0,{game:t,notes:A,onPick:y,pick:b,plan:k,since:U})),L?a(d0,{children:L},k.building?"build":S):null},[k,p,k?.building?r:null,e,t,d,
i,C,l,B,A,b,U,S]),P=de(()=>({aside:R,tail:T}),[R,T]);if(!k)return null;let M=s(async L=>{let z=await jn({action:"approve",...u,pick:b,rest:L,review:k.review,stage:S}).catch(()=>null);z?.ok?o(pK(k,b,L)):
F.notify({kind:"error",message:z?.error??"Could not approve it."}),m()},"approve");return{ask:k.questions.length&&!p?a(u0,{onSend:s(L=>{o(L)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:E?A:null,onNotes:E?v:null,placeholder:C?"Or say what to change…":null,review:C?a(l0,{notes:N,onApprove:s(L=>{M(L)},"onApprove"),onNotes:s(()=>{o(Zy(A)),v({})},"onNotes"),plan:k,ready:!w.
length||b!=null}):null,sheet:a(gy,{plan:k}),track:a(hy,{onWork:s(()=>x(!g),"onWork"),plan:k,work:g}),quiet:!g,view:P}}s(p0,"usePlanSession");var hK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function df(e){return String(e??"").replace(/^game-/,"")||"frame"}s(df,"targetKind");function Yc(e,t){let n=df(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":hK[n]??"Part of the screen"}s(Yc,"targetLabel");function f0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(f0,"targetRect");function m0(e){let[t,n]=K({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(xt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(xt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(xt.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(xt.MARK_REMOVE,{id:o}),"remove")}}s(m0,"useA\
nnotate");function h0(e){let t=f0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(h0,"markPosition");function gK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${df(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(gK,"markDetail");async function g0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await lr(t,d.image)),!!l())){if(!i()){c(p);return}bK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(g0,"sendMarks");function bK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${Yc(p.
name,p.role)}`,image:p.image,detail:gK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Rc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(bK,"attachMarks");function uf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=K(!1),d=D(null),u=D(null),p=s((h=!0)=>{c(!1),h&&u.current?.focus()},"close");return Bn(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),I(()=>{l&&d.current?.querySelector(Is)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(h=>h.key==="Tab"?p(!1):Il(h,h.currentTarget,Is),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:s(
()=>{p(),o(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(O,{name:h.icon,size:13}):
null,a("span",{children:h.label}),h.checked?a(O,{name:"check",size:12}):null]},h.id))}):null]})}s(uf,"BarMenu");function Yn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Yn,"BarButton");function b0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:h,onMore:m,onFull:g,onClose:x}){let b=o.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&b?a(
uf,{icon:"symbol-color",items:o.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===b.id})),label:"Chromatic finish",onPick:s(y=>r({finish:y}),"onPick"),text:b.name}):null,a(Yn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Yn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ee}`,onClick:p}),a(Yn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Yn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Yn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(uf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:jr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Sl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ee}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(y=>{jr.includes(y)?r({scale:y}):y==="ask"?u():m(y)},"onPick")}),a(Yn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Yn,{icon:"close",label:"\
Close the game",local:!0,onClick:x})]})}s(b0,"ControlBar");function x0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Yn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Yn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(x0,"AnnotateBar");function xK({mark:e,onColor:t}){let n=D(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(xK,"Colors");function yK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Yc(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:h0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(xK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(yK,"MarkCard");function y0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(yK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ee}. Change its colours here to try them on the frozen frame.`})]})}s(
y0,"AnnotatePanel");var wK=12,w0=s(e=>String(e).trim().toLowerCase(),"keyOf"),vK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},v0={failed:0,untested:1,review:1,todo:2};function kK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:w0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${w0(o.id)}`,text:ca(o),state:vK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>v0[o.state]-v0[i.state])}s(kK,"reportChecks");var pf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function k0(e,t,n={}){
let r=n[t]??pf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of kK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(k0,"checklist");function A0(e,t,n,r){let o=e[t]??pf(),i={...o.ticks};return r?i[n]=!0:delete i[n],E0(
{...e,[t]:{...o,ticks:i}})}s(A0,"withTick");function S0(e,t,n,r){let o=e[t]??pf(),i={...o.ticks};return delete i[n],E0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(S0,"withReport");function E0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,wK).map(n=>[n,e[n]]))}s(E0,"trim");function C0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(C0,"promptFor");function K0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(K0,"messageFor");var N0="playtest",AK=40,B0=s(e=>{let t=e.storage.get(N0,null);return t&&typeof t=="object"?t:{}},"readAll"),Br=new Map,ff=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function R0(e,t,n){for(let[
r,o]of[...Br]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Br.delete(r),Br.set(ff(e,t,n,d,u),o))}}s(R0,"bindPlaytest");function SK(e){let t=Br.get(e)??he({entries:[],sending:!1});return Br.delete(
e),Br.set(e,t),Br.size>6&&Br.delete(Br.keys().next().value),t}s(SK,"sessionFor");function EK(e,t,n,r){let o=B0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?A0(i,n,c.key,!0):S0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(N0,Object.fromEntries([...l.slice(-(AK-1)),[t,i]]))}s(EK,"remember");function P0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=K(()=>SK(o)),{entries:u,sending:p}=oe(d),h=D(!1);I(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=u.map(([,v])=>v).filter(v=>v.text.trim()),g=B0(e)[t.id],
x=de(()=>k0(r,n,n?g:{}),[r,n,g]),b=x.filter(v=>["fixed","failed","untested","review"].includes(v.state)),y=s((v,S)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);S?w.set(v,S):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),A=s(async()=>{if(!l()||d.get().sending||!m.length)return!1;let v=c.current,S=s(()=>h.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[N,E]of m.entries()){if(!E.image)continue;if(!S())return!1;let{path:B,failure:R}=await lr(t,E.image);if(!B)return F.notify({kind:"warning",message:"Could not attach frame: "+R}),!1;let U="F\
rame "+(N+1);k.push({path:B,name:U,image:E.image,detail:U+" for item "+(N+1)+": "+B})}if(!S())return!1;let w=K0(t,n,m);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&EK(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:m,items:x,pending:b,update:y,drafts:new Map(u),sending:p,send:A}}s(P0,"usePlaytest");var Ba=s((e,t)=>({x:Math.max(0,Math.min(Io-1,Math.floor(e))),y:Math.max(0,Math.min(Sn-1,Math.floor(t)))}),"position");function mf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Io*100+"%",top:(e.y+.5)/Sn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(mf,"Pin");function M0({capture:e,cancel:t}){let[n,r]=K(e.pin),o=D(null);return I(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??Ba(80,72);r(Ba(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ba(80,72):Ba(Io*(c.clientX-d.left)/d.width,Sn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(mf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ba(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(M0,"PinEditor");var Vn={key:null,text:"Report issue"},T0={text:"",image:"",pin:null},CK=s(e=>e.state!=="done"&&e.state!=="reported","available");function _0({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(mf,{point:e.pin})]}):null}s(_0,"Thumbnail");function KK({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(We,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(_0,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Vn),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s(KK,"Review");function NK({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(CK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(NK,"CheckList");function I0(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:h,
drafts:m,items:g,pending:x,update:b,send:y,sending:A}=P0(e),[v,S]=K("question"),[k,w]=K(null),[C,N]=K(!1),E=D(null),[B,R]=K(!1),U=D(null),T=D(null),P=x.filter(ce=>!m.get(ce.key)?.text.trim()),M=k??P[0]??
x[0]??Vn,L=M===Vn,z=m.get(M.key)??T0,G=L?{text:Vn.text,replies:[]}:C0(M,o),W=v==="review"&&h.length>0,H=v==="list"||!W&&!k&&!x.length&&g.length>0,V=x.findIndex(ce=>ce.key===M.key),se=!C&&!L&&x.slice(V+
1).find(ce=>!m.get(ce.key)?.text.trim()),Q=h.length,$=A||B,ie=c&&L&&!H&&!W;ue(()=>{ie&&(E.current=m.get(null))},[ie]);let re=s((ce,le=!1)=>{w(ce),N(le),S("question"),d(!0)},"select"),ee=s(()=>{S("revi\
ew"),d(!0)},"showReview"),Se=s(ce=>{w(M);let le={item:L?null:M,question:G.text,...z,...ce},je=le.choice==="Other"?"":le.choice;le.text=[je,le.note?.trim()].filter(Boolean).join(" · "),b(M.key,le)},"c\
hange"),ae=s(()=>{se?re(se):Q?ee():(w(null),d(!1))},"next"),_=s(async(ce,le=M)=>{let je=u.current,st=m.get(le.key);R(!0);try{let $e=ce&&st?.image||await t.snap();if(!je||u.current!==je)return;if(!$e){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Ue=s(ne=>b(le.key,{...T0,item:le===Vn?null:le,question:le===Vn?Vn.text:G.text,...st,image:$e,pin:ne}),"apply");w(le),
ce?l({image:$e,pin:st?.pin,apply:Ue}):Ue(null)}finally{R(!1)}},"capture"),J=s(()=>{re(Vn),n&&!m.get(null)?.image&&_(!1,Vn)},"reportIssue"),te=s(()=>{b(null,E.current),w(null),C?ee():d(!1)},"cancelIssu\
e"),fe=s(async()=>{await y()&&(w(null),S("question"),d(!1))},"submit");I(()=>{if(!c||!T.current)return;let ce=T.current,le=ce.closest(".cs-ip"),je=ce.closest(".cs-b-tx"),st=le.offsetHeight;return St($e=>{
let Ue=le.offsetHeight-st;if(st=le.offsetHeight,!$e.some(ne=>ne.target===ce)){if(Ue<=0)return;let ne=ce.getBoundingClientRect(),be=je.getBoundingClientRect();if(ne.top-Ue>=be.bottom||ne.bottom-Ue<=be.
top)return}ce.scrollIntoView?.({block:"nearest"})},ce,le)},[c]);let ye=L||z.choice==="Other"||z.addNote||z.image||C;I(()=>{c&&ye&&!$&&!W&&!H&&U.current?.focus()},[c,ye,$,W,H,M.key]);let _e=Q?f("button",
{type:"button",className:"cs-b-link",onClick:ee,children:[a(O,{name:"note",size:14})," Review (",Q,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>re(null),children:[a(O,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),_e,f("button",{type:"button",className:"cs-ip-btn",disabled:$,onClick:J,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let pe=s(()=>{P.length?re(P[0]):g.length?S("list"):d(!1)},"back"),Ie=s(ce=>{b(ce.item?.key??null,null),Q===1&&re(ce.item??Vn)},"remove");return f("fieldset",{ref:T,className:"cs-pt-panel",disabled:$,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:W?"Review feedback":H?"All checks":L?"Report issue":"Playtest"}),W&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!H&&!W&&V>=0?f("span",{className:"cs-pt-progress",children:[V+1," of ",x.length]}):null,a("span",{className:"cs-grow"}),!W&&!H&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>S("list"),children:["All checks (",g.length,")"]}):null,W?null:_e,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),W?a(KK,{answers:h,edit:ce=>re(ce,!0),remove:Ie,send:fe,enabled:p,back:pe}):H?a(NK,{items:g,choose:ce=>re(ce)}):f(We,{children:[L?null:f(We,{children:[a("div",{className:"c\
s-pt-question",children:G.text}),a("div",{className:"cs-pt-row",children:[...G.replies,"Other"].map((ce,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":z.choice===ce,onClick:()=>Se(
{choice:ce,outcome:ce==="Other"?null:le===0?"works":"issue"}),children:ce},ce))})]}),ye?f("div",{className:"cs-pt-entry",children:[a(_0,{answer:z}),a("textarea",{ref:U,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:z.note??"",onChange:ce=>Se({note:ce.target.value,addNote:!0})}),z.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>Se({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
_(!0)},children:[a(O,{name:"location",size:14}),z.pin?"Edit pin":"Pinpoint"]}),z.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{_(!1)},
children:a(O,{name:"device-camera",size:14})}),!ye&&z.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>Se({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),L?a("button",{type:"button",className:"cs-ip-btn",onClick:te,children:"Cancel"}):z.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>b(M.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:ae,children:"Skip"}),z.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:ae,children:[se?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}s(I0,"PlaytestPanel");var BK=["Left","Up","Down","Right"],RK=["A","B","Start","Select"];function PK(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of BK){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===qi[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...RK.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(PK,"rows");function D0({controls:e,bindings:t=qi,frameRef:n,active:r,stacked:o}){
let[i,l]=K([]);return I(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Ft.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Ft.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),PK(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(h=>a("div",{className:p?
"cs-pc-pad":"",children:h.map(m=>a("kbd",{className:r&&i.includes(m)?"held":"",children:m},m))},h[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(D0,"PcControls");async function MK({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await lr(e,n);o()&&(i?Rc(t,[{key:i,path:i,name:"this frame"}],r):(Us(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(MK,"attachFrame");async function O0({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await MK({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(O0,"askAboutMoment");var TK=300,_K=220,G0=176,hf=16,IK=40,DK=760,OK=.74;function GK(e,t,n){let[r,o]=K({width:0,height:Sn});return ue(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let h=Math.round(window.innerHeight*(t?.38:OK));if(t&&n==="screen"){let m=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),x=c.clientHeight-g-m-2*hf-IK,b=Math.min(h,3*Sn);h=Math.max(b,Math.min(x,4*Sn))}o({width:i.clientWidth,height:h})},"measure"),p=St(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(GK,"useRoom");function LK(e){let[t,n]=K(!1);return I(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(LK,"useFullScreen");function ii({ctx:e,game:t,stored:n,note:r,report:o,build:i,onSend:l,onClose:c,
onFrame:d}){let u=`build:${t.id}`,p=oe(Lt),h=p===u,m=Ye(ul);I(()=>{(p===null||p==="page")&&_t(u)},[p,u]),I(()=>()=>hn(u),[u]);let[g,x]=K(0),[b,y]=Gi(e),A=m(),v=Ye(Ts)&&A,{key:S,canUseBackend:k}=Ye(ur),
{player:w,opened:C}=Lo({scope:"build",id:t.id,reload:g,game:t,queryFn:pl(t.id,m),enabled:h,canRequest:A,followBuild:!0,target:S}),N=D(null),E=D(null),B=Me(ge=>{E.current=ge,d(ge)},[d]),R=D(null),U=`${C}\
:${w.data?.buildId??w.data?.romSha256}`,T=h&&w.data?.url?`${U}:${w.data.url}`:null,P=D([]);I(()=>{let ge=P.current.filter(me=>me.frame===E.current);if(P.current=v?[]:ge,v)for(let me of ge)me.submit()},
[T,v]);let[M,L]=K(null),z=M&&M.frame===T&&h?M:null,G=Ln({ctx:e,frameKey:T,frameRef:E,scopeRef:N,visible:h&&!z}),W=m0(G),{aside:H}=Ye(ti),[V,se]=K(()=>!H&&b.panel),[Q,$]=K(!1),ie=V&&!z&&!W.active,re=GK(
N,ie,b.view),ee=LK(R),Se=!!H&&!W.active&&!V,ae=re.width<(W.active?DK:G0+320+2*hf),_=ff(S,t.id,n,i?.n,w.data?.buildId??w.data?.romSha256),J=D(b.panel);I(()=>{J.current!==b.panel&&(J.current=b.panel,se(
b.panel))},[b.panel]),I(()=>L(null),[T,_]),I(()=>{if(!W.active)return;let ge=s(me=>{me.key==="Escape"&&!me.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.addEventListener("k\
eydown",ge),()=>window.removeEventListener("keydown",ge)},[W.active]);let te=w.data?.skins??[],fe=D(null),ye=s(ge=>te.some(me=>me.id===ge),"has"),_e=fe.current?.frame===T?fe.current.id:null,pe=ye(b.finish)?
b.finish:_e??w.data?.skin??"";ye(pe)&&(fe.current={frame:T,id:pe});let Ie=de(()=>`view=${b.view}&color=${pe}`,[T]),ce=!!w.data?.url&&G.frame.ready,le=s(()=>{G.send(xt.VIEW,{view:b.view}),G.send(xt.FINISH,
{id:pe})},"sync");I(()=>{ce&&le()},[ce,b.view,pe]);let je=ae?0:Se?_K:W.active?TK:G0,st=ee?{width:screen.width,height:screen.height}:{width:Math.max(160,re.width-je-2*hf),height:Math.max(Sn,re.height)},
$e=Dh(b.view,b.scale,st);I(()=>{Se&&N.current?.scrollIntoView?.({block:"end"})},[Se,$e.height]);let Ue={onAsk:s(()=>{O0({bridge:G,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:W.start,onShot:s(
()=>G.press("screenshot"),"onShot")},ne=s(async()=>{let ge=E.current;if(ge){$(!0);try{await g0({bridge:G,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:k,sameFrame:s(()=>E.current===ge,"\
sameFrame"),defer:s(me=>P.current.push({frame:ge,submit:me}),"defer")})}finally{$(!1)}}},"done"),be=a(D0,{controls:t.card?.controls,bindings:G.frame.buttons,frameRef:E,active:ce&&!z&&!G.frame.paused,stacked:ie&&
!ae},U),De=W.active?a(y0,{annotate:W,layout:ae?"tabs":"side"}):Se?f("div",{className:"cs-ip-aside",children:[be,H]}):be,Pe=w.data?.url&&a(I0,{bridge:G,build:i?.n,canUseBackend:k,ctx:e,enabled:v&&ce,frameRef:E,
game:t,note:r,onSend:l,open:V,ready:ce,report:o,sessionKey:_,setOpen:se,onPin:s(ge=>L({...ge,frame:T}),"onPin")},_),Oe=W.active?a(x0,{busy:Q,count:W.marks.length,onCancel:W.cancel,onDone:s(()=>{ne()},
"onDone"),title:t.title}):a(b0,{...Ue,fits:$e.fits,finish:pe,frame:G.frame,build:i?.n,onClose:c,onFull:s(()=>{R.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(ge=>ge==="restart"?G.
press("restart"):G.press("record-video"),"onMore"),prefs:b,ready:ce,setPrefs:y,skins:te,title:t.title}),Y=h?f("div",{className:z?"cs-ip-stage marking":"cs-ip-stage",children:[a(Kn,{game:t,onRefresh:s(
()=>x(ge=>ge+1),"onRefresh"),player:w,refreshing:w.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:z?!0:void 0,ref:R,children:a("div",{className:"cs-ip-fit",style:{width:`${$e.
width}px`,height:`${$e.height}px`},children:a(Nn,{ctx:e,frameKey:U,frameRef:B,game:t,player:w,query:Ie,ready:ce,visible:!0})})}),z?a(M0,{capture:z,cancel:s(()=>L(null),"cancel")}):null]}):a(dr,{onBring:s(
()=>_t(u),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ae?" narrow":""}${ie?" testing":""}`,ref:N,children:[z?null:Oe,f("div",{className:"\
cs-ip-body",children:[Y,ae?null:De]}),ae?De:null,a("div",{hidden:!!(z||W.active||!h),children:Pe})]})}s(ii,"InlinePlayer");var FK=new Set(["project_create","project_create_blank","project_select"]);function L0(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(FK.has(kt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(L0,"rootOf");var Vc=/\s*\((recommended|suggested)\)\s*$/i;function zK({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=K({}),[l,c]=K({}),[d,u]=K(!1),p=r.every(x=>o[x.qid]),h=s((x,b)=>i(y=>({...y,[x]:b})),"pick"),m=D(null);I(()=>{let x=s(b=>{let y=b.target;if(b.metaKey||b.ctrlKey||b.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(b.key),v=r.find(k=>!o[k.qid])??r[r.length-1],S=Array.isArray(v?.choices)?v.choices:[];A>=1&&A<=S.length&&(b.preventDefault(),h(v.qid,S[A-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await Cp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((x,b)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${b+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((y,A)=>{let v=Vc.test(y),S=y.replace(Vc,"");return f("button",{"aria-pressed":o[x.qid]===y,className:"\
cs-b-choice",onClick:s(()=>h(x.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:S}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(y=>{let A=y.target.value;c(v=>({...v,[x.qid]:A})),h(x.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[x.qid]??""})]},x.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ee} is waiting for you`}),a(j,{onClick:s(()=>Wn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(zK,"BuildQuestions");function F0({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>pa[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ee} needs your OK`:`${Ee} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Cp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:pa[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>Wn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(zK,{item:t,stored:e})]})}s(F0,"BuildPromptCard");function z0({chat:e,onStop:t}){let n=En(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=o?[...o.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Ee} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ee} is ${jt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Ee} is writing`:e.activity==="compacting"?`${Ee} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ee} is getting the next step ready`:`${Ee} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ee} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Fi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>Wn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(z0,"BuildStatus");var UK=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function U0(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(U0,"firstVisibleTurn");function j0(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(UK)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(j0,"placeFromTurns");function q0(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return j0(r,U0(r,t),t,n)}s(q0,"readingPlace");var Ra=new Map;function W0(e,t,n){if(n)return Ra.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=U0(i,r);return e&&l?Ra.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Ra.delete(e),j0(i,l,r,o)}s(W0,"trackScrollPlace");function gf(e,t,n){let r=t.findIndex(o=>o.key===Ra.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(gf,"placeLimit");function $0(e,t){let n=Ra.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s($0,"returnToPlace");function H0(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(H0,"firstSend");function Y0(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(Y0,"settleEntries");var jK={added:"+",changed:"~",removed:"−"};function V0(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(Vs(r)?r:Qs(t,r));return o?{path:o,version:n,kind:Kr(o),step:e.text}:null}s(V0,"changeImage");
function Q0(e,t){let n=Ic(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:V0(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&nf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(h=>h.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Et(p),unlisted:!0,image:V0({asset:p,text:Et(p)},t,c)}))],edited:l,primary:i}}s(Q0,"buildCardArt");function qK({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Vr(t?e:null,c),p=Vr(e,d),h=Ye(sn),[m,g]=K(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let b=p.asset.sprite?.name||p.asset.name,
y=s(async()=>{g("busy");try{let S=await we(wm,{path:e,root:h,version:u.asset.versionId},2e4);if(!S?.ok)throw new Error(S?.error??"It could not be put back.");Ml(e,S.path),g("undone")}catch(S){g(null),
F.notify({kind:"error",message:`Could not undo ${b}: ${Ae(S).message}`})}},"undo"),A=s((S,k,w)=>a("button",{"aria-label":x?`Look closer at ${k.toLowerCase()} version of ${b}`:`Look closer at ${b}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(C=>i?.({path:e,version:w?d:c,kind:Kr(e),step:k},C.currentTarget),"onClick"),type:"button",children:a(co,{loaded:S})}),"side"),v=x&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[x?A(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(p.asset,x?"A\
fter":b,!0),x?null:a("span",{className:"cs-b-ba-cap",children:b}),v&&m!=="undone"?a(j,{disabled:m==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&m!==
"undone"?a(j,{disabled:m==="busy",onClick:s(()=>{y()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),v&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${b}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Et(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(qK,"BeforeAfter");function J0({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:jK[e.kind]??"~"}),e.image?a(Aa,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(J0,"ChangeRow");function WK({change:e,onOpen:t}){let{state:n}=Vr(e.image.path,
e.image.version);return n==="none"?null:a(J0,{change:e,onOpen:t})}s(WK,"UnlistedRow");function $K({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?WK:
J0,{change:n,onOpen:t},r))})}s($K,"ChangeList");function X0({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(X0,"Mark");function bf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(X0,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(bf,"Lines");function ai({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(ai,"Section");function Z0({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:h,onSend:m,playLabel:g}){let[x,b]=K(!1),y=o?.state==="failed",{changes:A,edited:v}=e,{tested:S,failed:k,untested:w}=lb(l),C=l?.notes??
[],N=l?.difficulty,E=i.unfinished,B=y?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Et(t):"Done"),R=l?.summary,U=[...new Set([t,...v])].filter(Boolean),T=[[S.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([z])=>z),P=R||A.length||T.length||N||E||n,M=U.map(z=>a(qK,
{actions:d&&!p,alone:!o&&z===t,from:i.startedAt,onOpen:h,onSend:m,path:z,to:i.endedAt},z)),L=u&&!y;return f("div",{className:y?"cs-b-bc bad":L?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
y?null:r,...L?M:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:L?B:void 0,children:B}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Cs(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,E?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...L?[]:M,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([z,G,W,H])=>f("li",{children:[a(X0,{icon:G,tone:W}),a("b",{children:z}),a("span",{children:H})]},H))}):null,y&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ee} to fix it`})}):null,P?f("button",{"aria-expanded":x,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>b(!x),"onClick"),type:"button",children:["Details",a(O,{name:x?"chevron-down":"chevron-right",size:11})]}):null]}),x?f("div",{className:"cs-b-bc-details",children:[R?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:R}):null,E?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].
filter(Boolean).map((z,G)=>a("p",{children:z},G))]}):null,A.length?a(ai,{heading:A.every(z=>z.kind==="added")?"Made":"Changed",wide:!0,children:a($K,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,S.length?a(ai,{heading:"Play-tested",wide:!0,children:a(bf,{icon:"check",lines:S,tone:"ok"})}):null,k.length?a(ai,{heading:"Failed",wide:!0,children:a(bf,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(ai,{heading:"Not tested",children:a(bf,{icon:"circle-large",lines:w,one:!0})}):null,C.length?a(ai,{heading:"You might notice",children:C.map((z,G)=>a("p",{children:z},
G))}):null,N?a(ai,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(Z0,"BuildCard");function ew({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Us(e,n),"onClick"),type:"button",children:n},n))})}s(ew,"NextSteps");function tw({frames:e,onOpen:t}){let[n,r]=K(0),[o,i]=K(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=zt(c.path,c.version),u=l===e.length-1;return I(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Aa,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(tw,"FrameReplay");var HK="800px 0px",nw=new WeakMap;function YK(e,t){let n=e.closest(".cs-b-tx"),r=nw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:HK})},nw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(YK,"whenNear");function rw(){let e=D(null),[t,n]=K(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:YK(e.current,()=>n(!0)),[t]),[e,t]}s(rw,"useNearView");var xf=new Map;function ow(e,t){let[n,r]=K(()=>e!=null&&xf.has(e)?xf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&xf.set(e,c),c}),"set")]}s(ow,"useKeptState");var VK=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function sw(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
VK()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(sw,"useFoldBody");var Qc="cs-b-fold";function QK({text:e}){let t=D(null),[n,r]=K(!1),[o,i]=K(!1),l=D(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ue(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ue(()=>St(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(Qc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(QK,"Thought");function Jc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(QK,{text:e.text.trim()}):
a(vn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(Jc,"Said");function JK({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Vc,"")},r))}):null]})}s(JK,"Answered");function rs({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Fi(e-t):""}),n]})}s(rs,
"TraceRow");function XK({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Zs,{asset:n})},`${n.path}\
#${n.version}`))})}s(XK,"AssetStack");function Pa({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=Ja(),[p,h]=ow(c&&`fold:${c}`,null),m=p?.live===
t?p.shown:t&&!d,g=sw(m&&e.entries.length>0),x=D(null),b=D(!1);ue(()=>{let B=x.current?.parentElement.nextElementSibling;!m&&b.current&&(b.current=!1,x.current.focus()),B&&(B.inert=!m)},[m]);let y=e.steps.
length,A=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),S=n&&r?Es(r-n):null,k=t?e.running?jt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,w=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(B=>B.type==="thought")?"Thought":"Activity",C=new Map;for(let B of e.assets){let R=C.get(B.version)??
[];R.push(B),C.set(B.version,R)}let N=Ic(e,i),E=g.drawn?e.entries.map((B,R)=>B.type==="step"?a(rs,{at:B.tool.startedAt,since:n,children:a(Zo,{assets:C.get(B.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:B.tool})},B.tool.id??`step${R}`):a(rs,{at:B.item.at,since:n,children:B.type==="asked"?a(JK,{item:B.item}):a(Jc,{item:B.item,onOpenAsset:l,root:i,thought:B.type==="thought"})},`${B.type}${R}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:x,onClick:s(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:v}),k?a("b",{children:k}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(Ks,{since:n})}):S?a("span",{className:"cs-b-dur",children:S}):null,a(O,{name:m?"chevron-down":"chevron-right",size:12})]}),N.length&&!m?f("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(B=>l?.(N[0],B.currentTarget),"onClick"),type:"button",children:[a(XK,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:s(()=>b.current=!1,
"onBlur"),onFocus:s(()=>b.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:E})})}):null]})}s(Pa,"Worked");function iw({user:e,notice:t=null,stored:n}){return e.notice?a(Py,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Kc,{item:r},Zr(r)))}):null,a("span",{children:e.text})]})}s(iw,"UserMessage");function ZK({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:x,onOpenAsset:b,onSend:y,isLast:A,helpers:v=null,pickedHelper:S=null}){let k=v?.helpers??[],w=Ay(Ca(e,d),v?.stepIds??
[]),C=k.filter(pe=>pe.status==="working"&&(pe.waited||!t)),N=e.user,E=w.end,B=E?.at??null,R=t||e.items.length>0,U=N?.at??E?.startedAt??null,T=Ye(Mc),P=t||!T&&w.entries.length>0,M=E?.status==="complete"&&
l?.state==="failed"?"error":E?.status??null,L=w.report,z=!t&&(l||L),G=t?null:Q0(w,d),W=l?.state==="failed"?null:G?.primary,H=w.frames,V=H.at(-1)??null,se=[...w.assets];for(let pe of[...H,...Ea(w.replies,
d),...G?.changes.map(Ie=>Ie.image)??[]])pe&&!se.some(Ie=>Ie.path===pe.path&&Ie.version===pe.version)&&se.push(pe);let Q=D(null);Q.current=se;let $=Me((pe,Ie)=>{let ce=Q.current,le=ce.findIndex(je=>je.
path===pe.path&&je.version===pe.version);le===-1?b([...ce,pe],ce.length,Ie):b(ce,le,Ie)},[b]),ie=h&&!o,[re,ee]=rw(),Se=!t&&l?.state!=="failed"&&!W&&V?a(tw,{frames:H,onOpen:$}):null,ae=W?l?[]:[W]:Se?H.
map(pe=>pe.path):[],_=null,J=null;i&&c&&(o?J=z?a("span",{children:`Playable again when ${Ee} finishes`}):null:ie?_=a(ii,{onSend:y,build:l,ctx:u,game:c,note:w.note,onClose:g,onFrame:x,report:L,stored:p},
`player:${c.id}`):Hn(c)?_=a(ns,{game:c,onPlay:m,state:"ready"}):_=a(ns,{game:c,state:"unplayable"}));let te=ie||z||W?null:_,fe=z||W?a(Z0,{art:G,primary:W,replay:Se,play:ie?null:_,at:B,build:l,chatBusy:o,
isLast:A,line:!!l&&!i,onOpenAsset:$,onSend:y,parts:{...w,startedAt:U??null,endedAt:E?.at??null},playLabel:J,report:L}):Se,ye=w.outro.map((pe,Ie)=>a(vn,{item:pe,featuredPaths:ae,onOpenAsset:$,root:d},`\
o${Ie}`)),_e=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:re,children:[N?a(iw,{notice:v?.notice,stored:p,user:N}):null,...e.items.filter(pe=>pe.kind==="user"&&pe.followup).
map((pe,Ie)=>a(iw,{user:pe},pe.submission??`followup${Ie}`)),R?f("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${bt(
N.model).name}${N.effort?` · ${Bo(N.effort)}`:""}`}):null,...w.intro.map((pe,Ie)=>a(vn,{item:pe,featuredPaths:ae,onOpenAsset:$,root:d},`i${Ie}`)),P?a(Pa,{endedAt:E?.at??null,folded:T,foldKey:p&&`${p}\
:${e.key}`,live:t,onOpenAsset:$,parts:w,root:d,startedAt:U??n??(t?Date.now():null),status:M},"worked"):null,k.length?a(Ry,{helpers:k,picked:S,stored:p},"helpers"):null,C.length?a(My,{helpers:C,stored:p},
"waiting"):null,...ye,fe,ie?_:null,te&&w.note?f("div",{className:"cs-b-bc",children:[te,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.note})})]}):te,...w.errors.
map((pe,Ie)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:pe.
text}),A&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(pe.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Lr(/api key/i.
test(pe.text)?"keys":"accounts",void 0,Xt())),"onClick"),children:"Reconnect provider"}),A&&!o&&pe.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>y(pe.resend.text,pe.resend.shown,pe.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Ie}`)),w.buildFailed&&!t&&!z?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),A&&!o?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ee} to fix it`})}):null]}):null,E?.status==="interrupted"&&A&&!o?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!o&&!t?a(ew,{stored:p,suggestions:L?.suggestions}):null]}):null]});return a(Iu.Provider,{value:!ee,children:_e})}s(ZK,"TurnView");var eN=s((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),aw=Gr(ZK,(e,t)=>eN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var li=40,lw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function cw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:h=null,
onFocusHandled:m}){let g=Ye(ti),x=t?.items??[],b=!!t?.busy,y=de(()=>Nr(x,b),[x,b]),A=D(new Map),v=de(()=>{let _=new Map;for(let J of _c(y)){let te=JSON.stringify(J),fe=A.current.get(J.key),ye=fe&&fe.sig===
te?fe.build:J;A.current.set(J.key,{sig:te,build:ye}),_.set(J.index,ye)}return _},[y]),S=D(new Map),k=de(()=>{let _=new Map;for(let[J,te]of Oc(y,t?.helpers)){let fe=JSON.stringify(te),ye=S.current.get(
J);S.current.set(J,ye&&ye.sig===fe?ye:{sig:fe,bundle:te}),_.set(J,S.current.get(J).bundle)}return _},[y,t?.helpers]),w=oe(js),C=de(()=>w?.stored===r?Gc(k,w):null,[k,w,r]),N=Ye(sn),E=D(null),B=D(!0),[R,
U]=K(!1),[T,P]=K(()=>gf(r,y,li)??li),M=D(!1);ue(()=>{let _=gf(r,y,li);M.current=_!==null,B.current=_===null,P(_??li),U(_!==null)},[r]),ue(()=>{H0(x)||Y0(E.current)},[r,T]);let L=D(null);ue(()=>{let _=E.
current;_&&(M.current?(M.current=!1,$0(r,_),G()):L.current!=null?(_.scrollTop=_.scrollHeight-L.current,L.current=null):B.current?_.scrollTop=_.scrollHeight:U(!0))},[x,t?.queued,T]);let z=D(null),G=s(()=>{
z.current=q0(E.current)},"noteReading");I(()=>{let _=E.current,J=_?.firstElementChild;if(!J||typeof ResizeObserver!="function")return;let te=new ResizeObserver(()=>{let ye=z.current;L.current==null&&(B.
current?_.scrollTop=_.scrollHeight:ye?.node.isConnected&&(_.scrollTop+=ye.node.getBoundingClientRect().top-_.getBoundingClientRect().top-ye.offset,B.current=!!ye.closing&&lw(_),U(_e=>_e&&!B.current)))}),
fe=s(ye=>{B.current=!1,z.current={...ye.detail,node:ye.target,offset:ye.target.getBoundingClientRect().top-_.getBoundingClientRect().top}},"hold");return te.observe(J),_.addEventListener(Qc,fe),()=>{te.
disconnect(),_.removeEventListener(Qc,fe)}},[r]);let W=s(()=>{let _=E.current;_&&(B.current=lw(_),z.current=W0(r,_,B.current),B.current&&R&&U(!1))},"onScroll"),H=s(()=>{let _=E.current;B.current=!0,U(
!1),_?.scrollTo?.({behavior:"smooth",top:_.scrollHeight})},"jump"),[V,se]=K(null);I(()=>{if(!h)return;let _=y.findIndex(te=>te.key===h.key);if(_===-1)return;if(_<y.length-T){P(y.length-_);return}let J=E.
current?.querySelector?.(`[data-turn="${h.key}"]`);J&&(m(null),B.current=!1,J.scrollIntoView?.({block:"start"}),G(),se({node:J}))},[h,T,y,m]),I(()=>{if(!V)return;let{node:_}=V;_.setAttribute("data-fla\
sh","true");let J=setTimeout(()=>_.removeAttribute("data-flash"),1600);return()=>{clearTimeout(J),_.removeAttribute("data-flash")}},[V]);let Q=Ye(es),$=Me((_,J,te)=>Q({assets:_,index:J,opener:te}),[Q]),
ie=de(()=>{for(let _=y.length-1;_>=0;_-=1)if(xy(y[_]))return _;return-1},[y]),re=Math.max(0,y.length-T),ee=y.length-1,Se=de(()=>{let _=[],J=null;return y.forEach((te,fe)=>{_[fe]=J,te.user?.model&&(J={
model:te.user.model,effort:te.user.effort??""})}),_},[y]),ae=Lc(t);return a(Ka.Provider,{value:ae,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:W,ref:E,children:f(
"div",{className:"cs-b-col",children:[re>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let _=E.current;L.current=_?_.scrollHeight-_.scrollTop:null,P(J=>J+li)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(re,li)} earlier messages`})},"earlier"):null,y.length?null:p,...y.slice(re).map((_,J)=>{let te=re+J;return a(aw,{build:v.get(te)??null,chatBusy:b,ctx:e,game:te===ie?o:
null,isLast:te===ee,helpers:k.get(_.key)??null,pickedHelper:k.get(_.key)?.helpers.includes(C)?C:null,latestBuild:te===ie,live:b&&te===ee,turnStartedAt:b&&te===ee?t?.turnStartedAt??null:null,previousModel:Se[te]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:$,onPlay:l,onSend:u,playerOpen:te===ie&&i,root:N,stored:r,turn:_},_.key)}),n,...Ap(t).map((_,J)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Ee} reads this when it finishes`}),a("span",{children:_.text})]},`q${J}`)),t?.lost?.length&&!b?a(tN,{chat:t,stored:r},
"lost"):null,ie===-1&&(i||Hn(o))&&y.length&&!b?a("div",{className:"cs-b-her",children:i?a(ii,{onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(ns,{game:o,onPlay:l,state:"\
ready"})}):null,g.tail]})}),R?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(cw,"Transcript");function tN({chat:e,stored:t}){
let n=Ap(e).length,r=Qi();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Ee} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${Ee} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${Ee} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.
resuming||r),onClick:s(()=>{_b(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(tN,"LostTurnCard");function dw({state:e,mountedGame:t,leave:n},r,o,i){let l=r?.id,{key:c}=Ye(ur),d=oe(t),u=Me(k=>t.set(k?l:null),[t,l]),{openFor:p,since:h,capture:m}=oe(e),g=oe(h),x=oe(_o),b=x[l],y=b?.fromHistory?b:null;
I(()=>{m()},[m,y]),I(()=>{if(!l||o?.busy||o?.opening)return;let k=e.get(),w=b&&b.seq>(k.seen[l]?.seq??0),C=k.startedChat&&[b?.sessionId,b?.conversationId].some(E=>E===k.startedChat||dn.get(E)===k.startedChat),
N=Number.isFinite(b?.t)?typeof g=="number"&&b.t>g:!y&&g!==void 0;k.since===h&&w&&(C||N)&&e.set({...k,openFor:l,seen:x})},[e,l,x,b,y,h,g,o?.busy,o?.opening]);let A=g!==void 0,v=i&&!o?.busy&&!o?.opening&&
!o?.missing&&!o?.failure;return{playerOpen:!!(A&&v&&l&&p===l&&Hn(r,d===l)),onBound:s(k=>R0(c,l,k),"onBound"),onFrame:u,onPlay:Me(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(()=>e.
set({...e.get(),openFor:null,seen:_o.get()})),"onClosePlayer")}}s(dw,"useInlinePlayer");function uw(e,t,n){let[r]=K(()=>t!==null?t:Qe(e,$r(e,"buildSelected"),"new")||"new"),o=t??r;return I(()=>{if(t===null){n(o);return}Re(e,$r(e,"buildSelected"),t)},[e,n,o,t]),o}s(uw,"useBuildSelection");function pw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:h}){let m=oe(Le),g=oe(no),[x,b]=K({
bound:{},released:{}}),y=uw(n,p,c),A=de(()=>r.map(ne=>{let be=ne.session&&x.released[ne.id]!==ne.session.storedId?ne.session:null,De=x.bound[ne.id],Pe=be?.storedId,Oe=(!Pe||Pe===De?.replaces?De?.stored:
null)??Pe??null;return{...ne,session:be,title:ne.displayTitle||ne.title,buildSession:Oe}}),[r,x.bound,x.released]),v=de(()=>[...Array.isArray(d)?d:[],...i.filter(ne=>!(d??[]).some(be=>be.storedId===ne.
storedId))].filter(ne=>!A.some(be=>be.buildSession===ne.storedId)),[d,i,A]),S=y.startsWith("pending:")?y.slice(8):null,k=S?A.find(ne=>ne.buildSession===S):null;I(()=>{k&&c(k.id)},[k?.id]),I(()=>{v.some(
ne=>m[ne.storedId]?.busy===!1)&&l()},[v.map(ne=>m[ne.storedId]?.busy).join(",")]);let w=k??A.find(ne=>ne.id===y)??null,C=v.find(ne=>ne.storedId===S)??null,N=y!=="new"&&!w&&!C,E=o&&N&&!S&&h.includes(y),
B=o&&N&&(S?!m[S]?.busy:!E),R=N&&(!o||!S),U=s(ne=>{e&&u.choose(ne===y?null:()=>c(ne))},"select");I(()=>{B&&U("new")},[B,y]),I(()=>(nc.set(w?.id??null),()=>nc.set(null)),[w?.id]);let T=!!(w?.session&&w.
session.thisProfile===!1),P=T?null:w?.buildSession??C?.storedId??null,M=P?m[P]:null,[L,z]=K({}),G=w&&P&&L[w.id]===P?P:null,W=!!(w&&!T&&(!P||G));I(()=>{z(ne=>{let be=Object.entries(ne).filter(([De,Pe])=>A.
some(Oe=>Oe.id===De&&Oe.buildSession===Pe));return be.length===Object.keys(ne).length?ne:Object.fromEntries(be)})},[A]);let[H,V,se]=xl(n,y==="new"||W),Q=g.has(w?.id),$=!!(M?.opening||P&&!W&&!M?.runtime&&
!M?.failure&&!M?.missing&&!M?.deleted);I(()=>{P&&M?.runtime&&Bb(P,M.runtime)},[P]),I(()=>{!P||M?.runtime||M?.opening||M?.failure||M?.deleted||(w?.session?.storedId===P&&w.session.exists===!1?Fe(P,ne=>ne.
missing?ne:{...ne,missing:!0}):pc(P,w?.id))},[P,M?.runtime]),I(()=>{P&&M&&!M.busy&&(M.lastCompleteAt??0)>(M.seenAt??0)&&Fe(P,ne=>({...ne,seenAt:Date.now()}))},[P,M?.lastCompleteAt,M?.busy]);let ie=dw(
u,w,M,!R&&!T),re=s(()=>Nt()?(F.notify({kind:"warning",message:ln}),!0):!1,"refuseWhileUpdating"),ee=s(async({idea:ne,name:be,plan:De})=>{if(re())return!1;let Pe=null;try{Pe=await Sp(be.trim()||"New ga\
me",H,se.data);let Oe=await jn({action:"start",stored:Pe,name:be.trim()||null,plan:De}),Y=await Al(Pe,Oe?.pending?.createdAt);if(!await Yo(Pe,ne.trim(),ne.trim(),[],{mustLand:!0}))return jn({action:"c\
ancel",stored:Pe}).catch(()=>{}),Nt()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let ge={storedId:Pe,name:be.trim()||null,createdAt:Date.
now()/1e3};return t(me=>[...me,ge]),u.accept(Y,()=>c(`pending:${Pe}`)),l(),!0}catch(Oe){return F.notify({kind:"error",message:`Could not start the conversation: ${Ae(Oe).message}`}),Pe&&jn({action:"ca\
ncel",stored:Pe}).catch(()=>{}),!1}},"startGame"),Se=s(async ne=>{try{await jn({action:"cancel",stored:ne.storedId})}catch(be){F.notify({kind:"error",message:`Could not discard it: ${Ae(be).message}`});
return}t(be=>be.filter(De=>De.storedId!==ne.storedId)),U("new"),l()},"discard"),ae=W?null:P,_=ae?M:null,J=_?.unsettled?null:_?.items??null,te=x.bound[w?.id],fe=te&&te.stored===P?te.replaces??w.id:P??w?.
id??"",ye=D(null);(!_?.busy||ye.current===null)&&(ye.current=J);let _e=de(()=>_c(Nr(ye.current??[])),[ye.current]),pe=s(async(ne,be=[],De=ne,Pe)=>{if(re())return!1;let Oe=u.state.get().capture();if(!W)
return Oe&&await Oe,P?Yo(P,ne,De,be,Pe):!1;let{id:Y,title:ge}=w;if(no.get().has(Y))return!1;no.set(new Set([...no.get(),Y]));try{let me=await Sp(ge,H,se.data);return re()?!1:(await Promise.all([jn({action:"\
bind",game:Y,stored:me,...G?{replace:G}:{}}),Oe]),ie.onBound(me),Vx(n,P,w,me),b(lt=>({...lt,bound:{...lt.bound,[Y]:{stored:me,replaces:P}}})),l(),await Yo(me,ne,De,be,Pe))}catch(me){return F.notify({kind:"\
error",message:`Could not start the conversation: ${Ae(me).message}`}),!1}finally{no.set(new Set([...no.get()].filter(me=>me!==Y)))}},"send"),Ie=s(()=>{w&&P&&M?.missing&&!no.get().has(w.id)&&z(ne=>({...ne,
[w.id]:P}))},"startOver"),ce=s(async ne=>{let be=ne?.buildSession;if(be){try{await jn({action:"unbind",game:ne.id,stored:be})}catch(De){F.notify({kind:"error",message:`Could not stop editing ${ne.title}\
: ${Ae(De).message}`});return}dt("session.set_hidden",{session_id:be,hidden:!1}).catch(De=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ae(De).message)),b(De=>{let Pe={
...De.bound};return delete Pe[ne.id],{...De,bound:Pe,released:{...De.released,[ne.id]:be}}}),y===ne.id&&U("new"),l()}},"stopEditing"),le=D({key:"",value:{}}),je=de(()=>{let ne={};for(let[De,Pe]of Object.
entries(m))ne[De]={busy:!!Pe?.busy,waiting:!!Pe?.items?.some(Oe=>(Oe.kind==="clarify"||Oe.kind==="approval")&&!Oe.answered),unread:De!==P&&(Pe?.lastCompleteAt??0)>(Pe?.seenAt??0)};let be=JSON.stringify(
ne);return be!==le.current.key&&(le.current={key:be,value:ne}),le.current.value},[m,P]),st=w?.title??C?.name??(R?"Build":"New game"),$e=de(()=>Fb(A,v,je,y),[A,v,je,y]),Ue=de(()=>A.filter(ne=>!ne.buildSession&&
ne.id!==y),[A,y]);return I(()=>{if(!e)return;let ne=s(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let De=$e[Number(be.key)-1];De&&(be.preventDefault(),U(De.
key))},"onKey");return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[$e,e]),{builds:_e,composerKey:fe,discard:Se,draftOptions:se,draftPick:H,elsewhere:T,entries:$e,
fresh:W,game:w,inlinePlayer:ie,library:Ue,opening:$,pendingItem:C,refuseWhileUpdating:re,select:U,selected:y,send:pe,setDraftPick:V,shownChat:_,shownStored:ae,startGame:ee,startingGame:Q,startOver:Ie,
stopEditing:ce,stored:P,title:st,unreadable:E,waitingForSelection:R}}s(pw,"useBuildConversation");function fw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=Uy(o,`scene:${r}`),l=D(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ue(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let h=e.background?
i[e.background]:null;h&&p.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let x=(Number(m.x)||0)*8-Vp(m.canvasWidth),b=((Number(m.y)||0)+
1)*8-m.canvasHeight;Cr(p,lo(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:x*t,scale:t,top:b*t,width:m.canvasWidth}),n&&m.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,b*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(fw,"SceneCanvas");function mw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(mw,"CoverInGame");var nN=[["½×",.5],["1×",1],["2×",2]];function hw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(hw,"HintBar");function yf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=K(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(yf,"NoteBar");function rN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(rN,"Scrubber");function gw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(rN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:nN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(gw,"PlaybackBar");var In={width:160,height:144};function bw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=D(null),{asset:d}=zt(e.path,e.version),u=Xo(d?.dataUrl,d),{canvasWidth:p,canvasHeight:h}=t;
return ue(()=>{let m=c.current,g=m?.getContext?.("2d");if(g&&(m.width=In.width*l,m.height=In.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height),u&&g.drawImage(u,0,0,In.width,In.height,
0,0,In.width*l,In.height*l),n&&i)){let x=Math.floor((In.width-p)/2),b=Math.floor((In.height-h)/2);Cr(g,lo(n,r),i,{flip:o?.flip,height:h,left:x*l,scale:l,top:b*l,width:p})}},[u,n,i,o,l,r?.join(","),p,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(bw,"OnBackground");function oN({background:e,on:t,onPick:n}){let[r,o]=ts();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(af,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(oN,"BackgroundChoice");function xw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(oN,{background:r,on:r===t,onPick:n},r.key))]})}s(xw,"BackgroundStrip");var sN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function yw(e,t){let n=D(e);n.current=e,I(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=sN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(yw,"usePopupKeys");var Qn="On a background";function Xc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Xc,"Segment");function ww({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=ei(
i?.id,i?.sourceDigest),h=o?.lastAssetChange,[m,g]=K(()=>({last:h,paths:new Set}));h&&m.last!==h&&g({last:h,paths:new Set(m.paths).add(h.path)});let x=de(()=>jy(e,e[t],p,m.paths),[e,t,p,m.paths]),b=x.flatMap(
([,Ne])=>Ne),[y,A]=K(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=b.find(Ne=>Ne.key===y.key)??b.find(Ne=>Ne.path===y.path)??null,S=y.path,{state:k,asset:w}=zt(S,m.paths.
has(S)?null:y.version),C=Xo(w?.dataUrl,w),N=o?.lastCompleteAt??0,E=Uc(S,N),B=E?.kind??(w?.sprite?"sprite":w?.kind)??"image",R=B==="sprite"?E?.sprite??null:null,U=de(()=>qc(Nc(R)),[R]),T=E?.scenes??[],
P=b.filter(Ne=>Ne.kind==="background"),M=B==="sprite"?["Alone",...R&&P.length?[Qn]:[],...T.length?["In game"]:[]]:B==="cover"?["Image","In game"]:B==="background"?["Image",...T.length?["In game"]:[]]:
[],[L,z]=K(null),G=M.includes(L)?L:M[0]??"Image",[W,H]=K(null),[V,se]=K(null),[Q,$]=K(0),[ie,re]=K(!0),[ee,Se]=K(1),[ae,_]=K("fit"),[J,te]=K(null),[fe,ye]=K(0),_e=D(null),pe=D(null),Ie=D(null),ce=Yy(Ie),
le=U[W]??U.find(Ne=>Ne.name===y.state)??U[qy(U)]??null,je=Wc(le),st=je.includes(V)?V:je[0]??"",$e=oi(le,st),Ue=$e?.frames??[],ne=Ue.length?Q%Ue.length:0,be=(G==="Alone"||G===Qn)&&Ue.length>1,De=G==="A\
lone"&&Ue.length>1,Pe=E?.palette?.colors??null,Oe=P.find(Ne=>Ne.key===J)??P[0]??null,Y=T[fe]??T[0]??null,ge=o?.assetChange?.path===S,me=!!c,ve=$y(w,E)&&(me||!!(d&&Kp(o))),At=v?.name??w?.name??Et(S),it=R?.
name||At,mt=B==="sprite"?[it,U.length>1?le?.name:""].filter(Boolean).join(" "):At;I(()=>{z(null),_("fit"),$(0),H(null),ye(0),re(!0)},[S,y.version]),I(()=>$(0),[W,st]),I(()=>{if(!be||!ie)return;let Ne=setInterval(
()=>$(hi=>(hi+1)%Ue.length),Xs(R?.animSpeed)/ee);return()=>clearInterval(Ne)},[be,ie,Ue.length,R?.animSpeed,ee]),ue(()=>{let Ne=r??document.activeElement,hi=_e.current;return hi?.focus({preventScroll:!0}),
()=>{let gi=document.activeElement;Ne?.isConnected&&(hi?.contains(gi)||gi===document.body)&&Ne.focus({preventScroll:!0})}},[r]);let He=[C?.naturalWidth??0,C?.naturalHeight??0,48];G===Qn?He=[In.width,In.
height,48]:G==="In game"&&Y?He=[(Number(Y.width)||20)*8,(Number(Y.height)||18)*8,48]:$e&&(He=[R.canvasWidth,R.canvasHeight,140]);let Ct=ae==="fit"?Vy(ce,...He):ae,pn=G!=="In game"||B!=="cover",An=s(Ne=>{
z(Ne),_("fit")},"showView"),xo=s(Ne=>A({key:Ne.key,path:Ne.path,version:Ne.version}),"pick"),fi=s(Ne=>xo(b[(b.indexOf(v)+Ne+b.length)%b.length]),"stepPiece"),mi=s(Ne=>{re(!1),$((ne+Ne+Ue.length)%Ue.length)},
"stepFrame"),Ke=b.length>1&&v;yw({background:M.includes(Qn)?()=>An(G===Qn?"Alone":Qn):null,close:u,note:ve?()=>pe.current?.focus():null,piece:Ke?fi:null,play:be?()=>re(Ne=>!Ne):null,side:De?mi:Ke?fi:null,
zoom:pn?Ne=>_(Ne>0?$c(Ct):Hc(Ct)):null},pe);let Xe;k==="loading"||!C&&k!=="none"?Xe=a("span",{className:"cs-b-th lg loading"}):C?G===Qn?Xe=a(bw,{animation:$e,background:Oe,colors:Pe,image:C,scale:Ct,sprite:R,
tiles:Ue[ne]}):G==="In game"&&B==="cover"?Xe=a(mw,{game:i,image:C}):G==="In game"&&Y?Xe=a(fw,{highlight:R?.id??null,refresh:N,scale:Ct,scene:Y}):$e?Xe=a(si,{colors:Pe,flip:$e.flip,image:C,scale:Ct,sprite:R,
tiles:Ue[ne]}):Xe=a(Qy,{image:C,scale:Ct}):Xe=a("p",{className:"cs-small",children:"This picture could not be loaded."});let yo=null;G==="In game"&&B!=="cover"&&T.length>1?yo=a(Xc,{labels:T.map(Ne=>Ne.
name),onPick:ye,value:T.indexOf(Y)}):G!=="In game"&&je.length>1&&(yo=a(Xc,{labels:je,onPick:s(Ne=>se(je[Ne]),"onPick"),value:je.indexOf(st)}));let Or=G!=="In game"&&U.length>1?a(Xc,{className:"cs-v-st\
ates",labels:U.map(Ne=>Ne.name||it),onPick:H,value:U.indexOf(le)}):null,Gk=s(Ne=>{let{[S]:hi,...gi}=l;return c(Ne?{...gi,[S]:{name:At,text:Ne}}:gi),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:u,children:f("div",{"aria-label":mt,"aria-modal":"true",className:"cs-v",onClick:s(Ne=>Ne.stopPropagation(),"onClick"),ref:_e,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",
children:[a("span",{className:"cs-v-crumb",children:B==="sprite"?`Sprites / ${it}`:Wy(B)??Bc[B]??"Image"}),a("h2",{className:"cs-v-name",title:S,children:mt}),a("span",{className:"cs-grow"}),a("button",
{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Xy,{notes:l,onPick:xo,sections:x,selected:v,sprite:R&&
U.length?{colors:Pe,direction:st,image:C,info:R,onState:H,stateIndex:U.indexOf(le),states:U}:null}),f("div",{className:"cs-v-main",children:[M.length>1||yo||Or?f("div",{className:"cs-v-views",children:[
M.length>1?a(Xc,{labels:M,onPick:s(Ne=>An(M[Ne]),"onPick"),value:M.indexOf(G)}):null,Or,a("span",{className:"cs-grow"}),yo]}):null,a(Jy,{dark:G===Qn,frameTag:De?`Frame ${ne+1} / ${Ue.length}`:null,onStep:Ke?
fi:null,scale:Ct,setZoom:_,stageRef:Ie,working:ge,zoomable:pn,children:Xe}),G===Qn?a(xw,{backgrounds:P,onPick:s(Ne=>te(Ne.key),"onPick"),picked:Oe}):null,De?a(gw,{frame:ne,frames:Ue.length,onFrame:s(Ne=>{
re(!1),$(Ne)},"onFrame"),onPlaying:re,onSpeed:Se,onStep:mi,playing:ie,speed:ee}):null,me?a(yf,{action:"Save note",disabled:!ve,initial:l[S]?.text??"",inputRef:pe,onSubmit:Gk,placeholder:"Note on this \
piece"},S):a(yf,{action:"Send",disabled:!ve,inputRef:pe,onSubmit:s(Ne=>!!Ne&&d(Ne,Ne,[{path:S,name:w?.name??Et(S)}]),"onSubmit"),placeholder:"Ask for a change"},S),a(hw,{hints:[Ke?["↑ ↓","Pieces"]:
null,De?["← →","Frames"]:Ke?["← →","Pieces"]:null,be?["Space","Play"]:null,pn?["+ −","Zoom"]:null,M.includes(Qn)?["B","Background"]:null,ve?["N",me?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}s(ww,"AssetPopup");function vw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:h,playerVisit:m,hardwareOn:g=!1,backendReady:x=!0,
updating:b=!1}){let y=oe(js),[A,v]=Gy(e),[S,k]=K(null),[w,C]=K(null),N=pw({backendReady:x,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:o,pendingGames:i,playerVisit:m,
selection:r,unavailable:p}),{builds:E,composerKey:B,discard:R,draftOptions:U,draftPick:T,elsewhere:P,entries:M,fresh:L,game:z,inlinePlayer:{onClosePlayer:G,onFrame:W,onPlay:H,playerOpen:V},library:se,
opening:Q,pendingItem:$,refuseWhileUpdating:ie,select:re,selected:ee,send:Se,setDraftPick:ae,shownChat:_,shownStored:J,startGame:te,startingGame:fe,startOver:ye,stopEditing:_e,stored:pe,title:Ie,unreadable:ce,
waitingForSelection:le}=N,[je,st]=K(null);I(()=>st(null),[J,z?.id]);let $e=s((He,Ct,pn,An)=>Se(He,pn??[],Ct??He,An),"sendFromTurn"),Ue=a(zb,{entries:M,library:se,onRequestSeen:s(()=>C(null),"onRequest\
Seen"),request:w,onDiscard:s(He=>R(He),"onDiscard"),onOpenChat:Wn,onSelect:re,onStop:_e,selected:ee,title:Ie}),ne=p0({chat:_,ctx:e,game:z,hardwareOn:g,onLibraryChanged:h,onPlay:H,pending:$,playing:V,send:s(
He=>Se(He),"send")}),be=Wx(e,!P&&x&&!b?z:null,J,_?.busy),De=ee==="new"?a("header",{className:"cs-b-head",children:Ue}):f("header",{className:"cs-b-head",children:[Ue,be.header,ne?ne.track:a(Ob,{builds:E,
chat:_,game:z}),ne?null:a("span",{className:"cs-grow"}),z&&!P?a(Hr,{name:"build.gameActions",props:{ctx:e,game:z,busy:!!(b||_?.busy)}}):null,z&&!P?a(Gb,{builds:E,busy:!!(_?.busy||_?.opening||_?.missing||
_?.failure||fe||b),game:z,stored:J,onRestore:s((He,Ct,pn)=>!ie()&&Db(z.id,He,Ct,pn,(An,xo)=>Se(An,[],xo,{mustLand:!0}),h),"onRestore"),onShow:s(He=>k({key:He,stored:J}),"onShow")},z.id):null,$&&!_?.busy?
a(j,{onClick:s(()=>{R($)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Pe=_?.runtime&&_.busy?_.items?.find(He=>(He.kind==="clarify"||He.kind==="approval")&&!He.answered):null,Oe=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Q?"Opening the conversation…":`Tell ${Ee} what to make or change in ${Ie}.`}),Q?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),Y=u||(ce?"Could not read the selected game.":null),ge=Y?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:Y},"library-error"):null,me;le?me=Y?null:a("div",{className:"cs-b-empty",children:a(et,{quiet:!0,children:"Reading your games…"})}):P?me=a("div",{className:"cs-b-empty",children:a("p",
{className:"cs-small",children:`This game’s conversation is in the ${z.session.profileName?`“${z.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here\
.`})}):_?.missing?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),z?a(j,{disabled:fe,
onClick:ye,size:"sm",children:"Start a new conversation"}):null]}):_?.failure?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${_.failure}`}),
a(j,{onClick:s(()=>{fa(J)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!_?.items?.length||_.unsettled)&&!_?.busy?me=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[Oe,be.inline,(V||Hn(z))&&!Q?a("div",{className:"cs-b-her",children:V?a(ii,{ctx:e,game:z,onSend:$e,note:null,onClose:G,onFrame:W,stored:J},`player:${z.id}`):a(ns,{game:z,onPlay:H,state:"\
ready"})}):null]})}):me=a(cw,{chat:_,contributions:be.inline,ctx:e,empty:Oe,game:z,onClosePlayer:G,onFrame:W,onPlay:H,onSend:$e,focusTurn:S?.stored===J?S:null,onFocusHandled:k,playerOpen:V,stored:J},J??
"none");let lt=!!(T.model&&!U.isFetching),ve=!x||b||fe||P||_?.missing||_?.failure||_?.deleted,At=!le&&a(ry,{busy:!!_?.busy,game:z,disabled:!!(ve||_?.opening||!L&&!_?.runtime),awaitingModel:L&&!lt,draftOnly:!!(!ve&&
J&&Q&&z?.session?.exists!==!1),onSend:Se,onStop:s(()=>{Ep(J)},"onStop"),picker:P||_?.missing?null:L?a(Xp,{ctx:e,disabled:fe||b,onPick:ae,options:U,pick:T}):J?a(ay,{chat:_,ctx:e,disabled:!_?.runtime,stored:J}):
null,placeholder:b?"hermretro is updating. You can send again in a moment.":fe?"Starting the conversation…":_?.busy?`Reply to ${Ee}…`:ne?.placeholder??`Tell ${Ee} what to change in ${Ie}…`,status:_?
a(z0,{chat:{..._,stored:J},onStop:s(()=>{Ep(J)},"onStop")}):null,ask:Pe&&J?a(F0,{item:Pe,stored:J},Pe.requestId??"prompt"):ne?.ask??null,review:ne?.review??null,stored:J,ctx:e,conversation:pe},`compos\
er:${B}`),it=ee==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Wr,{id:"platformer"},"level"),De,ge,a(Bl,{ctx:e,draftFocus:t,onStart:te,modelReady:lt,options:U,updating:b,picker:a(Xp,{
ctx:e,onPick:ae,options:U,pick:T,up:!1})},"new"),a(jb,{entries:M,onAll:s(He=>C(Ct=>({view:He,seq:(Ct?.seq??0)+1})),"onAll"),onSelect:re,others:se},"shelf")]}):f("div",{className:"cs-b-chat",children:[
De,ge,f("div",{className:"cs-b-body",children:[...ne?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(ti.Provider,{value:ne.view,children:a(Mc.Provider,{value:ne.
quiet,children:me})},"body"),At]},"main"),ne.sheet]},"plan")]:[me,At],je?a(ww,{...je,chat:_,game:z,notes:ne?.notes,onClose:s(()=>st(null),"onClose"),onNotes:ne?.onNotes,onSend:J?(...He)=>Ib(J,...He):null},
"popup"):null]})]}),mt=ee!=="new"&&_&&y?.stored===J?a(zy,{chat:_,onWidth:v,picked:y,stored:J,width:A},`helper:${J}:${y.key}`):null;return a(sn.Provider,{value:L0(z,_?.items??[]),children:a(es.Provider,
{value:st,children:f("div",{className:"cs-b","data-helper":mt?"true":void 0,style:mt?Ly(A):void 0,children:[it,mt]})})})}s(vw,"BuildPage");function kw({status:e}){let t=e.data?.profile,[n,r]=K(!1),[o,i]=K(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await ap(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Cn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(et,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(et,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(kw,"StudioNeeded");function Aw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Aw,"blockRetainedControls");function iN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Eu(e)||Aw(e)}s(iN,"blockRetainedKeys");function Sw({shell:e}){if(!e.preparing)return a(aN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Wr,{id:"platformer"}),a(Bl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Sw,"Build");function aN({shell:e}){let t=de(()=>e.gameList.filter(o=>!Gt(o)),[e.gameList]);if(!e.retainingBuild&&!ct()&&!e.ambientStudio)return a(
kw,{status:e.status},"studio-needed");let n=a(vw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Aw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?iN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(aN,"ConnectedBuild");var Ma=new Map,fo=null,lN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function wf(){fo=null;let e=[...Ma];Ma.clear();
for(let[t,n]of e){Fe(t,o=>n.reduce(Pb,o));let r=Le.get()[t];r&&!r.busy&&r.heldPick&&yr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&$s(t)}}s(wf,"flushChat\
Events");function cN(e,t){let n=Ma.get(e);if(n?n.push(t):Ma.set(e,[t]),!lN.has(t.type)){fo&&fo.cancel(),wf();return}if(!fo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(wf);fo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(wf,50);fo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(cN,"queueChatEvent");var dN=fn();
function Ew(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;Mb();let n=dN(e,()=>{Tb(),fo?.cancel(),fo=null,Ma.clear(),mb()});if(t)for(let r of pb)n.add(t(r,
o=>{if(!n.active())return;let i=dn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){fa(i);return}cN(i,o)}}))}s(Ew,"watchBuildChats");var Cw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Kw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var uN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Nw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${X};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${X};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${X};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${ze};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${X};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${X};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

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
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${X};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${X};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{
padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${uN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${X};font-style:normal\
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
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Bw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
10px ${X};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-he\
ight:1.45;
margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;fle\
x-direction:column;
gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${X};height:18px;\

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
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${ze};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
accent)}
.cs-pc-row{align-items:center;display:flex;font-size:12.5px;gap:6px;justify-content:space-between;padding:10px 0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-row:last-ch\
ild{
padding-bottom:0}.cs-pc-name{font-weight:600;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);display:block;font-size:11.5px;font-weight:400}.cs-pc-cap\
s{
display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--ui-stroke-secondary);border-bo\
ttom-width:2px;
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${X};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${X};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-ma\
rgin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${X}}.cs-pt-question{font-size:14.5px;font-weight:600;\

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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Pw=50,Mw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Pw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
font:10.5px/20px ${X};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-d\
irection:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${X}}.cs-b-said\
{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${X}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:\
normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${X};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${X};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${X};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,_w=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
rap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${X};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${X};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Iw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Pw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${X};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${ze};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${X};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${X};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Dw} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${X};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${ze};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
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
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${X};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${X};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${X};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Gw({game:e,prompt:t}){if(Gt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Us(n?e.session.storedId:"",t)}s(Gw,"coverRequested");var Lw={id:"build",label:"Build",
Page:Sw,pad:"build",css:[fg,Mw,Ow,Bw,Tw,Cw,_w,mg,Kw,hg,Iw,Nw,Rw,gg],register:s(e=>{Ew(e),kg(e),Jd(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Gw,"games.chatPromptRequested":Gw,"emulator.presented":s(e=>cu(e),"emulator.presented"),"games.removed":s(e=>hb(e?.deleted),"games.removed")}};function Fw(e){return ke({queryKey:[q,"discoverList",e],queryFn:s(async()=>{let t=await we(Jt,{action:"discoverList"},3e4);if(!t?.ok||!Array.isArray(t.games))throw new Error(t?.error||"Could not load \
Discover.");return t.games},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1})}s(Fw,"useCatalogue");function Ta(e,t,n,r=!0){return ke({queryKey:[q,"discoverAsset",e,t,n],queryFn:s(async()=>{
let o=await we(Jt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!o?.ok||!o.base64)throw new Error(o?.error||"Could not load image.");return"data:image/png;base64,"+o.base64},"queryFn"),enabled:r,staleTime:1/0,
retry:!1})}s(Ta,"useImage");function zw(e,t,n,r){let o=t.trim().toLowerCase(),i=e.filter(c=>(!n||c.genre===n)&&[c.title,c.repository.split("/")[0],c.genre,c.description].some(d=>d.toLowerCase().includes(
o))),l=s((c,d)=>c.title.localeCompare(d.title),"byTitle");return r==="creator"?i.sort((c,d)=>c.repository.localeCompare(d.repository)||l(c,d)):r==="genre"?i.sort((c,d)=>c.genre.localeCompare(d.genre)||
l(c,d)):i.sort(r==="reverse"?(c,d)=>l(d,c):l)}s(zw,"results");function pN({viaProfile:e,game:t,shot:n,index:r}){let o=Ta(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(pN,"Screenshot");function fN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=K(!1),[h,m]=K(null),[g,x]=K(null),b=D(!1),y=wn(r),A=n[g],v=u||Ze(A)||!!(g&&!A&&y[g]),S=!!(d&&!c.repair||A?.
state==="succeeded"),k=S?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";I(()=>(b.current=!0,()=>{b.current=!1}),[]);async function w(){if(!v){if(S)return t.go("games");p(!0),x(null),m(null);
try{let N=await we(Jt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!b.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let E=N.alreadyInstalled?.find(R=>R.sameSource),B=await Ut(r,Jt,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...E?{holder:E.
id,reviewedMode:!0}:{}});if(B.error)throw new Error(B.error);x(B.job?.id??B.requestId)}catch(N){m(N.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let C=h||A?.error?.error;return f(We,
{children:[f(j,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(O,{name:v?"loading":S?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),C?a("p",{className:"cs-err\
or",role:"alert",children:C}):null]})}s(fN,"AddGame");function Uw({game:e,shell:t,jobs:n,back:r}){let{ctx:o,viaProfile:i}=t,l=Ta(i,e.id,e.cover.sha256),c=D(null);return I(()=>{c.current?.focus(),c.current?.
scrollIntoView?.({block:"start"})},[]),f(We,{children:[f("button",{type:"button",className:"cs-dis-back",ref:c,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"\
cs-dis-game",children:[a(It,{title:e.title,image:{thumb:l.data,cover:!0},pending:l.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre,
" · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),
f("div",{className:"cs-row",children:[f(j,{size:"sm",onClick:()=>{o.os.openExternal("https://hermretro.com/discover/?game="+encodeURIComponent(e.id))},children:[a(O,{name:"play",size:15}),"Play",a(O,{
name:"link-external",size:12})]}),a(fN,{game:e,shell:t,jobs:n})]})]})]}),a("div",{className:"cs-dis-shots",children:e.screenshots.map((d,u)=>a(pN,{viaProfile:i,game:e,shot:d,index:u},d.path))}),e.changelog?
f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(Uw,"GameDetail");function mN({game:e,viaProfile:t,open:n}){let[r,o]=Do(),i=Ta(t,e.id,e.cover.sha256,o);return f("button",{type:"button",className:"cs-dis-cover",ref:r,onClick:l=>n(e,l.currentTarget),children:[i.data?a(
"img",{className:"cs-screen",alt:"",draggable:!1,src:i.data}):a("span",{className:"cs-screen ph",children:i.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.title}),f("span",{className:"\
cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(mN,"Cover");function jw({shell:e}){let{ctx:t,viaProfile:n,gameList:r}=e,o=Fw(n),i=o.data??
[],l=kr(t,n,r),[c,d]=K(""),[u,p]=K(""),[h,m]=K("title"),[g,x]=K(null),b=D(null),y=D(null),A=[...new Set(i.map(w=>w.genre))].sort(),v=zw(i,c,u,h),S=i.find(w=>w.id===g);I(()=>{if(S||!b.current)return;y.
current?.querySelectorAll("button")[b.current.index]?.focus(),b.current=null},[S]);function k(w,C){b.current={index:[...y.current.querySelectorAll("button")].indexOf(C)},x(w.id)}return s(k,"open"),f("\
section",{className:"cs-dis",children:[S?a(Uw,{game:S,shell:e,jobs:l,back:()=>x(null)},S.commit):f(We,{children:[a(Bs,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:o.isFetching,
onClick:()=>{o.refetch()},children:[a(O,{name:"refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search",
"aria-label":"Search games",placeholder:"Search games",value:c,onChange:w=>d(w.target.value)})]}),f("select",{"aria-label":"Genre",value:u,onChange:w=>p(w.target.value),children:[a("option",{value:"",
children:"All genres"}),A.map(w=>a("option",{children:w},w))]}),f("select",{"aria-label":"Sort by",value:h,onChange:w=>m(w.target.value),children:[a("option",{value:"title",children:"Title A–Z"}),a(
"option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creator"}),a("option",{value:"genre",children:"Genre"})]})]}),o.isError?a("p",{role:"alert",className:"cs-error",
children:o.error?.message||"Could not load Discover."}):o.isPending?a(et,{quiet:!0,children:"Loading games…"}):v.length?a("div",{ref:y,className:"cs-dis-grid",children:v.map(w=>a(mN,{game:w,viaProfile:n,
open:k},w.id))}):a("p",{role:"status",children:i.length?"No matching games":"No games yet"})]}),e.games.data?a(ka,{ctx:t,jobs:l,games:r}):null]})}s(jw,"DiscoverPage");var qw=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
-dis-tools
label,.cs-dis-tools select{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);color:var(--ui-text-primary);font:12px/1.4 ${X};min-width:0;padding:0 12px;height:38px}.cs-dis-too\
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
.cs-dis-meta{display:flex;justify-content:space-between;gap:8px;font:11px/1.4 ${X};color:var(--ui-text-secondary)}.cs-dis-meta span+span{flex:none;color:var(--ui-accent)}.cs-dis-back{all:unset;align-i\
tems:center;
display:inline-flex;gap:8px;cursor:pointer;color:var(--ui-text-secondary);font:700 12px/1.4 ${X};justify-self:start;scroll-margin-top:85px}.cs-dis-back:hover{color:var(--ui-accent)}.cs-dis-back:focus-\
visible{
outline:2px solid var(--ui-accent);outline-offset:4px}.cs-dis-game{display:grid;align-items:center;grid-template-columns:minmax(160px,min(28%,270px)) minmax(0,1fr);gap:clamp(24px,4cqi,64px)}.cs-dis-ga\
me
.cs-cart{pointer-events:none}.cs-dis-info{display:flex;flex-direction:column;gap:14px;overflow-wrap:anywhere;align-items:start}.cs-dis-author{color:var(--ui-accent);font:13px/1.4 ${X}}.cs-dis .cs-lede\
{
white-space:pre-wrap;overflow-wrap:anywhere}.cs-dis .cs-error{flex-basis:100%}.cs-dis-shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:clamp(12px,2cqi,24px);ma\
x-width:1020px}
.cs-dis-shots .cs-screen{max-width:320px}@container (max-width: 620px){.cs-dis-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-dis-tools label{grid-column:1 / -1}.cs-dis-grid{grid-template-col\
umns:repeat(2,minmax(0,1fr))}
.cs-dis-cover strong{font-size:16px}.cs-dis-meta{flex-wrap:wrap;gap:3px 8px}.cs-dis-game{grid-template-columns:minmax(0,1fr)}.cs-dis-game .cs-cart{width:min(52%,184px);justify-self:center}.cs-dis-shot\
s{
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var Ww={id:"discover",label:"Discover",Page:jw,css:[qw]};function hN({game:e,open:t}){let n=ke({queryKey:[q,"captures",e?.id??null],queryFn:s(()=>Tt(Um,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(zi,{children:Ve(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(zi,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(hN,"Captures");function Zc({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Mt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Gt(t)?null:a(Rs,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Mt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Mt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(hN,{game:t,
open:u&&i},"caps")]}s(Zc,"EmulatorBar");function ed({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(ed,"OverPlayer");var td="",vf=new WeakMap,$w="hermretro-page-style";function Hw(e){td=e}s(Hw,"installPageStyles");function nd(){return ue(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=vf.get(e);
if(!t){let n=e.getElementById($w);n||(n=e.createElement("style"),n.id=$w,e.head.appendChild(n)),t={count:0,node:n},vf.set(e,t)}return t.node.textContent!==td&&(t.node.textContent=td),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),vf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:td}):null}s(nd,"PageStyle");var Yw=he(!0),Rr=he(0),_a=he({}),rd=he({}),ci=new Map,od=new Set,kf=s(e=>`side:${e}`,"sideSurface"),Vw=s(e=>`${q}.emulator.${e}`,"sideKey");var sd=s((e,t)=>rd.set({...rd.get(),[e]:t}),"wait");function id(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=Vw(t.id),r=kf(t.id),o=document.documentElement.dataset.shell==="portal";o?
sd(t.id,!0):_t(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(bN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{ci.delete(t.id),sd(t.id,!1),hn(r)},"onClose")});return ci.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return sd(t.id,!1),hn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(id,"openSideEmulator");function gN(e){let[t,n]=K(typeof ResizeObserver!=
"function");return I(()=>St(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(gN,"useOnScreen");function bN({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Kt,i=kf(r),l=oe(Lt),c=oe(Rr),[d]=K(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):Yw),u=D(null),p=gN(u),h=oe(d)!==!1&&p,m=!!oe(rd)[r],g=l===i,x=g&&h&&!o;I(()=>{h&&(m||l===null)&&(sd(r,!1),_t(i))},[l,h,m]),I(()=>()=>hn(i),[]);let b=ke({
queryKey:[q,"gameBuildStatus","side",r],queryFn:s(()=>Ti(Tt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),y=D({checking:x,tick:c}),A=b.data?.code==="NO_GAME";I(()=>hs("game\
s.removed",$=>$?.id===r&&void b.refetch?.()),[r]),I(()=>{A&&!b.isError&&!b.isFetching&&ci.get(r)?.()},[A,b.isError,b.isFetching]),I(()=>{let $=y.current;y.current={checking:x,tick:c},x&&(!$.checking||
c!==$.tick)&&b.refetch?.({cancelRefetch:$.checking})},[x,c]);let v=o?wo:b.data?.game??(b.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,k]=K(0),[w,C]=K(null),[N,E]=K(!1),B=oe(_a)[r]??null,R=D(B?.seq??
0),[U,T]=K(null);I(()=>{let $=B?.seq??0;$!==R.current&&(R.current=$,C(null),k(ie=>ie+1))},[B?.seq]);let P=B?.note&&U!==B.seq?B.note:null,{player:M,opened:L}=Lo({scope:"side",id:r,reload:S,game:b.data?.
game,queryFn:s(async()=>(await Ht(On,{id:r},3e4)).data,"queryFn"),enabled:g}),z=D(null),G=D(null),W=b.isError?null:Go(b.data?.game,M.data),H=!!(g&&W&&w!==W),V=g&&M.data?.url?`${L}:${M.data.url}`:null,
se=Ln({ctx:e,frameKey:V,frameRef:z,onAnnotate:s($=>_i(e,v,$),"onAnnotate"),scopeRef:u,visible:g&&h}),Q=!!b.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(nd,{},"style"),...g?[a(Zc,{capturesOpen:N,ctx:e,focused:se.focused,game:v,hardwareOn:Q,onAsk:s(()=>Ii(e,v,se.snap),"onAsk"),onFull:s(()=>{G.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>E($=>!$),"onToggleCaptures"),player:M},"bar"),P?f("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>T(B.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Kn,{game:v,onRefresh:s(()=>k($=>$+1),"onRefresh"),player:M,refreshing:M.isFetching},"notice"),a(Nn,{ctx:e,frameKey:V,frameRef:z,game:v,player:M,ready:se.frame.ready,stageRef:G,visible:!0,
over:a(ed,{game:v,onLater:s(()=>C(W),"onLater"),onReload:s(()=>k($=>$+1),"onReload"),rebuilt:H},"over")},"player")]:[a(dr,{onBring:s(()=>_t(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(bN,
"SideEmulator");function Qw({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&id(e,t)&&document.documentElement.dataset.shell==="portal"&&As("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(Qw,"SideEmulatorRow");function xN(e){let t=e?.name==="tool_call"?Tn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==aa||e.error)return null;let n=qn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(xN,"presentedGame");function Jw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
od.has(u))return!1;od.add(u);let p=_a.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let m={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return _a.set(
{...p,[t]:m}),Xn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),Rr.set(Rr.get()+1),i||bp()===t?!1:id(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Jw,"presentGame");
var yN=fn();function Xw(e){let t=yN(e,()=>{od.clear();for(let l of[...ci.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Tn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(nb.has(u))Rr.set(Rr.get()+1);else if(u===aa){let p=xN(c);p&&Jw(e,p,{fromBuild:p.buildConversation===!0||da(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Rr.set(Rr.get()+1);let u,p=o;try{u=(await Ht(tl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let h=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of m)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>h&&g.set(x.gameId,x);for(let x of g.values()){let b=x.buildConversation===!0||da(x.sessionId)||da(x.conversationId);Jw(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:b,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(Xw,"watchBuilds");function Zw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Ye(ur);return[a(Zc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Kn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(Zw,"Emulator");function ev({shell:e}){let{player:t}=e;return a(ed,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(ev,"EmulatorOverPlayer");var tv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${X};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${X};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function wN({shell:e,canMovePlayer:t}){return a(Qw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(wN,"BelowPlayer");function vN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(vN,"EmulatorBadge");var nv={id:"emulator",label:"Emulator",Page:Zw,Badge:vN,pad:"flush",BelowPlayer:wN,OverPlayer:ev,css:[tv],register:Xw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Da={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},mo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function os(e){if(!mo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(os,"d\
uration");var Oa=s(e=>mo(e)?`$${e.toFixed(2)}`:"—","usd"),Bt=s(e=>mo(e)?e.toLocaleString("en-US"):"—","count");function ad(e){return mo(e)?e<1e4?Bt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(ad,"compact");function Vt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(Vt,"batchTitle");var Sf={gbdk:"GBDK",gbstudio:"GB Studio"},Pr=s(e=>mo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Yt=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:os},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Oa},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Bt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Bt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Bt}],Ia=s((e,t)=>mo(e.of(t))?e.of(t):null,"reported"),Af=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),ld=s(e=>Af(e)===0,"isRanked");
function Ef(e,t){let n=t.filter(r=>ld(r)&&Ia(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Ef,"best");function rv(e,t,n){let r=Math.max(0,...n.map(i=>Ia(e,i)??0)),o=Ia(e,t);
return o===null||r===0?0:o/r}s(rv,"share");function ov(e,t,n){let r=s(o=>Ia(t,o),"value");return[...e].sort((o,i)=>Af(o)-Af(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(ov,"boardOrder");
var sv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:mo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function iv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ia(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Yt[0]),usd:n(Yt[1])}}s(iv,"totals");var kN=[{label:"\
Fastest",metric:Yt[0]},{label:"Cheapest to finish",metric:Yt[1]},{label:"Fewest mistakes",metric:Yt[3]}],av=s(e=>kN.map(({label:t,metric:n})=>({label:t,run:Ef(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function lv(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(mo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(lv,"toolRows");function Qt({call:e,store:t,reread:n}){let[r,o]=K(!1),[i,l]=K(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(Qt,"useStoreChange");function Cf({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ke({enabled:o,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Em,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Cf,"useCover");function cd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>bt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(cd,"run\
Labels");function di({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=Cf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(It,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Da[r.state]:"No game"})}s(di,"RunCart");function ui({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(nn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(ui,"RunName");var dd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Da[e.state]??e.state}),"RunState");var AN=5,cv=212,SN=40,EN=6,CN=s(e=>Math.max(0,Math.min(EN,Math.floor((e+SN)/cv)-1)),"stacksThatFit");function dv(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Da.stopped:`${t} of ${e.runs.length} finished`}}s(dv,"batchState");function uv({batch:e}){let{state:t,told:n}=dv(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(uv,"BatchState");function pv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=Cf({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=bt(r.model);return a(It,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(pv,"StripCart");function fv({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Do(),d=Vt(n),u=Pr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(pv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(uv,{batch:n})]})}s(fv,"BatchRow");function KN({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Do(),l=Vt(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,AN).map(c=>a(pv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Pr(n)}, ${dv(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(uv,{batch:n})]})]})}
s(KN,"BatchStack");function mv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=D(null),[l,c]=K(5*cv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),St(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,CN(l)).map(d=>a(KN,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(mv,"BatchShelf");var NN=8;function Kf({target:e,store:t,reread:n,onDeleted:r}){let o=Qt({call:e.call,store:t,reread:n}),[i,l]=K(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(Am,{batches:u});p&&r(p.deleted)},
"remove"),d=a(ht,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(gt,{children:[a(ut,{children:a(pt,{children:`Delete ${i.title}?`})}),a(Pt,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Kf,"useDeleteBatches");function hv({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=K(null),p=(d??
[]).filter(b=>r.some(y=>y.id===b&&y.state!=="running")),h=s(b=>u(p.includes(b)?p.filter(y=>y!==b):[...p,b]),"tick"),m=Kf({target:e,store:t,reread:n,onDeleted:s(b=>{u(y=>y?.filter(A=>!b.includes(A))??null),
c(b)},"onDeleted")}),g=s(()=>{let b=p.length===1?r.find(y=>y.id===p[0]):null;m.ask(p,b?Vt(b):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:m.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>NN,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(b=>a(fv,{batch:b,onOpen:s(()=>i(b.id),"onOpen"),
onTick:d?()=>h(b.id):null,store:t,target:e,ticked:p.includes(b.id)},b.id))}),m.dialog]})}s(hv,"AllBatches");var Nf="benchmark",BN=2e4,RN=3e3,gv=s(e=>_t(Nf,e),"takePlayer"),Ga=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function bv({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(Lt)===Nf,[d,u]=K(0),[p,h]=K(null),m=D(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};I(()=>()=>hn(Nf),[]);
let x=D(c);I(()=>{c?x.current=!0:x.current&&l()},[c]);let[b,y]=K({attempt:-1}),A=b.attempt===d?b:{isFetching:!0};I(()=>{let E=c;return E&&t.call(Rm,{store:n,batch:r.id,run:o.folder}).then(B=>({data:B?.
ok?B:{error:B?.error||"This game could not be played."}}),B=>({isError:!0,error:B})).then(B=>E&&y({attempt:d,...B})),()=>{E=!1}},[d,c]);let v=c&&A.data?.url?`${d}:${A.data.url}`:null,k=Ln({ctx:e,frameKey:v,
frameRef:m,visible:c}).frame.ready,w=s(()=>u(E=>E+1),"again"),C=D({heard:!1,wait:null});I(()=>{let E=C.current={heard:!1,wait:null},B=s(R=>{m.current&&R.source===m.current.contentWindow&&R.data?.cs===
Ft.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",B),()=>{window.removeEventListener("message",B),clearTimeout(E.wait)}},[v]);let N=s(()=>{let E=C.current,B=s(()=>{E.heard||
h(v),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?B():E.wait=setTimeout(B,RN)},"onLoad");return I(()=>{if(!v||k)return;let E=setTimeout(()=>h(v),BN);return()=>clearTimeout(E)},[v,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Kn,{game:g,onRefresh:w,
player:A,refreshing:A.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Ga,{onClick:w})]})}):a(Nn,{ctx:e,frameKey:v,frameRef:m,game:g,onLoad:N,player:A,ready:k,visible:!0})]})}s(bv,"PlayView");var PN=[1,2,3,4,5];function ud({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=Qt({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(Tm,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:PN.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(ud,"Stars");var xv=s(e=>e.stopPropagation(),"keep"),MN={key:"time",down:!1};function TN({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(rv(e,t,n)*100)}%`}})})]})}s(TN,"Measure");function _N({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Yt.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(_N,"Head");function IN({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:xv,role:"cell",children:!i&&r.result?a(ud,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:xv,role:"cell",children:r.game?.playable?a(Ga,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(IN,"After");function yv({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=MN,onSort:u,onRun:p,onPlay:h,refresh:m,reread:g}){let x=Yt.
find(v=>v.key===d.key),b=c?r:ov(r,x,d.down),y=new Map(Yt.map(v=>[v.key,c?null:Ef(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(_N,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...b.map((v,S)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&ld(v)?S+1:""}),a("span",{role:"cell",children:a(di,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(ui,{catalog:i,label:o.
get(v.folder),marks:l,run:v}),a(dd,{run:v})]}),...Yt.map(k=>a(TN,{metric:k,off:!c&&!ld(v),run:v,runs:r,top:y.get(k.key)===v},k.key)),a(IN,{batch:n,label:o.get(v.folder),onPlay:h,refresh:m,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}s(yv,"Board");var wv="Other",vv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],DN=s(e=>vv.find(([,t])=>t.test(e))?.[0]??wv,"kindOf"),ON=s(e=>e.reduce((t,n)=>t+n,0),"total");function kv(e){let t=lv(e);return[...vv.map(([n])=>n),wv].map(n=>({name:n,tools:t.
filter(r=>DN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>ON(n.tools.map(i=>i.counts[o])))}))}s(kv,"toolKinds");var GN=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function LN({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:GN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(LN,"kindRows");function Av({runs:e,labels:t,open:n=[],onOpen:r}){let o=kv(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>LN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Av,"ToolTable");function FN({target:e,store:t,batch:n,labels:r,onRun:o}){let i=av(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(di,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(FN,"Verdicts");
function zN({batch:e,runs:t}){let n=iv(t),r=e.effort?or.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",os(n.seconds)],["Cost",
Oa(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(zN,"Asked");function Sv({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:h,onPlay:m,onRun:g,refresh:x,reread:b,again:y}){let A=Qt(
{call:t.call,store:n,reread:b}),v=Kf({target:t,store:n,reread:b,onDeleted:h}),S=A.busy||v.busy,k=A.problem||v.problem,w=r.state==="running",C=En(w),{runs:N}=r,E=N.filter(P=>!["waiting","running"].includes(
P.state)).length,B=w?N.map(P=>sv(P,C)):N,R=s(async()=>{await A.ask(Im,{batch:r.id}),x()},"stop"),U=s(async()=>{let P=await A.ask(Cm,{batch:r.id});P&&await on(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=s(async()=>{let P=await A.ask(Xa,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:M,model:L})=>({provider:M,model:L})),effort:r.effort,turns:r.turns});P?y.started(P.batch):x()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Vt(
r)}),a("span",{className:"cs-bm-note",children:Pr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(E+1,N.length)}\
 of ${N.length}`:r.state}),w?a(j,{disabled:S,onClick:R,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(j,{disabled:S,onClick:U,size:"sm",variant:"outline",children:"Export"}),w?null:a(j,{disabled:S,
onClick:s(()=>v.ask([r.id],Vt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(j,{disabled:S||y.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(zN,{batch:r,
runs:B})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(FN,{batch:r,labels:o,onRun:g,store:n,target:t}),a(yv,{batch:r,catalog:i,labels:o,marks:l,onPlay:m,onRun:g,onSort:s(P=>u(
{sort:P}),"onSort"),refresh:x,reread:b,running:w,runs:B,sort:c.sort,store:n,target:t}),w?null:a(Av,{labels:o,onOpen:s(P=>u({open:P}),"onOpen"),open:c.open,runs:N}),v.dialog]})}s(Sv,"BatchView");var UN="custom";function pd(e){let t=ke({...Bi(Ge(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return de(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==UN&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(pd,"useCatalog");var Cv=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Kv=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function jN(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Yt.map(c=>[c.key,
Cv(l.map(c.of).filter(Kv))])),rating:Cv(i.map(c=>c.rating).filter(Kv))}})}s(jN,"modelRows");var qN=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Nv({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ke({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Sm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=de(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=de(()=>jN(c??[]),[c]),u=de(()=>cd([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Vt(m)}),a("span",{className:"cs-bm-note",children:Pr(m)}),a("span",{className:"cs-bm-note",children:Sf[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Yt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(ui,{catalog:r,label:u.get(m.run.folder),marks:o,run:m.run},"name"),a("span",{className:"cs-bm-note",children:Sf[m.kind]},"kind")]})}),a("td",{children:`${Bt(m.finished)} of ${Bt(
m.runs)}`}),...Yt.map(g=>a("td",{className:qN(d.filter(x=>x.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(et,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Nv,"CompareVie\
w");var Bv=s((e,t)=>e.map((n,r)=>a(vn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Rv({items:e,running:t}){let n=Nr(e);return n.flatMap((r,o)=>{let i=Ca(r,null),l=t&&
o===n.length-1;return[...Bv(i.intro,`i${r.key}`),i.entries.length||l?a(Pa,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Bv(i.outro,`o${r.key}`)]})}s(Rv,"SimpleChat");var WN=6,$N=600,HN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Bf=s(e=>e<10?`${e.toFixed(1)} s`:os(e),"stepSeconds");function YN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(YN,"sentCode");function VN(e){let t=qn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(VN,"returnedCode");function QN(e){let t=e.split(HN);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(QN,"colored");function Pv({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=K(!1),c=e.split(`
`,WN).join(`
`).slice(0,$N),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?QN(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(Pv,"Clamped");var Mv=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Tv=Gr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=K(null),h=u??{args:t,returned:n},m=YN(e,h.args),g=de(()=>typeof h.returned=="string"&&h.returned?VN(h.returned):null,
[h.returned]),x=o&&!u?async()=>{let b=await o();return p(b),!!b}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ks,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Bf(d)}`}):null,g?a("span",{children:`returned ${ad(r??n.length)} characters`}):null]}),a(Mv,
{label:"Sent",children:m?a(Pv,{code:m,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Mv,{label:"Returned",children:a(Pv,{bad:l==="failed",code:g,more:x})}):null]})});var JN=[];function XN(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(rs,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(Zo,{assets:JN,named:!0,tool:e}),a(Tv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(XN,"stepView");function ZN(e){return a(rs,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Bf(e.took)}`}):null]})},`call${e.number}`)}s(ZN,"callView");function e2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>XN(o,n,r)):e.kind==="call"?ZN(e):e.kind==="thought"||e.
kind==="assistant"?a(rs,{at:e.at,since:n,children:a(Jc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(e2,"itemView");function _v({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>e2(o,i,n,r))})})}s(_v,"TechnicalChat");var t2=2e3,n2=200,r2=32e3,o2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function s2(e){let{message:t,notLoaded:n}=Ae(e);return n||e?.code===4007||o2.test(t.trim())}s(s2,"ref\
used");function i2(e,t,n){let[r,o]=K([]),[i,l]=K(!1),c=D(e.call),d=D({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,h=null,m=0,g=s(async()=>{let x=!1;try{for(;!x;){let b=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:n2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let y=b?.rows??[];u.rows=b?.reset?[...y]:[...u.rows,...y],u.cursor=b?.next_cursor??u.cursor,o(u.rows),m=0,x=!y.length||!b?.next_cursor}}catch(b){
if(p)return;if(s2(b)){l(!0);return}m+=1}!p&&(n||!x)&&(h=setTimeout(g,Math.min(t2*2**m,r2)))},"pull");return g(),()=>{p=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}s(i2,"useChatRows");var Iv=[["s\
imple","Simple"],["technical","Technical"]],a2=Iv.map(([e])=>e);function Dv({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=i2(e,t,n),d=de(()=>wr(l,n,null,!0),[l,n]),u=d.
find(x=>x.kind==="user")?.at,[p,h]=K("simple"),m=D(null),g=D(!0);return ue(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Iv.map(([x,b],y)=>a("button",{...Ji(a2,p,y,h,!1),"aria-checked":x===p,onClick:s(
()=>h(x),"onClick"),role:"radio",type:"button",children:b},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let b=x.currentTarget;g.current=b.scrollHeight-b.scrollTop-b.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(Rv,{items:d,running:n}):a(_v,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(Dv,"LiveChat");async function l2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(_d,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(l2,"readStored");function Ov({target:e,store:t,batch:n,run:r}){
let o=D(e.call);o.current=e.call;let i=de(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ke({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>l2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=de(()=>c?wr(c.messages,!1,null,!0,!0):null,[c]),u=Me(async p=>{let h=await o.current(_d,{...i,call:p.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:Tn(p.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:m.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(Ov,"useStoredChat");function c2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(c2,"clockAt");var d2=s(e=>jt({name:e})[1],"words");function Gv({target:e,store:t,batch:n,run:r}){let o=ke({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Gm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(Gv,"useTimeline");function Lv({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:c2(t.at)}),a("span",{children:d2(t.tool)}),t.calls>1?a("small",{children:`×${Bt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Bt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Bt(e.more)} more`}):null]}):null}s(Lv,"Timeline");var u2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Fv=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Bt(n)]),"byUse"),ss=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Rf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(Rf,"List");function p2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(ss,{label:"Time",value:os(t)}),a(ss,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Oa(e.cost?.usd)}),a(ss,{label:"Model calls",value:Bt(e.calls)}),a(ss,{label:"Tool calls",value:Bt(e.tool_calls)}),a(ss,{bad:e.tool_errors>0,label:"Mistakes",value:Bt(e.tool_errors)}),a(ss,
{label:"Builds",value:Bt(e.builds)}),e.kind?a(ss,{label:"Made with",value:Cl[e.kind]}):null]})}s(p2,"Facts");function zv({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let h=Ge(),m=Qt({call:e.call,store:t,reread:p}),g=Gv({target:e,store:t,batch:n.id,run:r}),x=Ov({target:e,store:t,batch:n.id,run:r}),b=r.result,y=r.state==="running",A=b??r.live,v=En(y),S=s(
async()=>{await m.ask(Km,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[q,"games"]}),u())},"keep"),k=b?b.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=Fv(A?.tools),
C=Fv(g?.errors),N=a(Lv,{data:g}),E=[r.game?.playable?a(Ga,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:m.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>Wn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Vt(n)} · ${Pr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(di,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(ui,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
dd,{run:r}),b?a(ud,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),A?a(p2,{numbers:A,seconds:k}):null]}),b?.error?a("p",{className:"cs-bm-note",role:"alert",children:b.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Dv,{
fallback:N,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:x,target:e}):N,f("aside",{className:"cs-bm-side",children:[A?a(Rf,{label:"Tokens",rows:u2.map(([B,R])=>[B,ad(A.tokens?.[R])])}):
null,w.length?a(Rf,{label:"Tools",rows:w}):null,C.length?a(Rf,{label:"Mistakes",rows:C}):null]})]})]})}s(zv,"RunView");var f2=600,m2=new Set(["STORE_CHANGED","FLAG_OFF"]),La={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},Uv=s(e=>Object.keys(La).find(t=>La[t].fields.includes(e)),"groupOf"),h2={prompt:null,text:"",models:[],
effort:"high"},Pf=new Map;function g2(e,t){let n=new Set,r=new Set,o={...h2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,h=!1,m=0,g=0,x=0,b=0,y=null,A=s(()=>{l=
{...o,problem:i,taken:g,alone:x},n.forEach(w=>w())},"show"),v=s(w=>{let C=JSON.stringify(o.models);for(let[N,{fields:E}]of Object.entries(La))r.has(N)||(o={...o,...Object.fromEntries(E.filter(B=>B in w).
map(B=>[B,w[B]]))});g+=JSON.stringify(o.models)===C?0:1},"refresh");async function S(){if(p){h=!0;return}if(u||!c||!r.size)return;let w=[...r],C=Object.fromEntries(w.flatMap(B=>La[B].fields.map(R=>[R,
o[R]]))),N=[];r.clear(),p=!0,h=!1;try{let B=await c(Om,{store:e,...C});if(B?.ok){i=null,N=w.filter(U=>!La[U].kept(B.setup,C));let R=g;v(Object.fromEntries(Object.entries(B.setup).filter(([U])=>!w.includes(
Uv(U))))),x=g===R?x:Date.now()}else N=w,m2.has(B?.code)?(u=!0,d()):i=B?.error||"The benchmark could not be saved.";A()}catch{N=w}finally{p=!1,b=Date.now()}let E=r.size>0||h;N.forEach(B=>r.add(B)),E&&S()}
s(S,"send");let k=s(()=>{clearTimeout(y),y=setTimeout(()=>{S()},f2)},"later");return{get:s(()=>l,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{m+="prompt"in w?1:0,Object.keys(w).
forEach(C=>r.add(Uv(C))),o={...o,...w},A(),k()},"change"),choices:s(()=>m,"choices"),flush:s(()=>{clearTimeout(y),S()},"flush"),reach:s((w,C)=>{c=w,d=C},"reach"),answered:s((w,C)=>{u=!1,!p&&C>b&&(v(w),
A()),r.size&&k()},"answered")}}s(g2,"makeDraft");function jv(e,t){let n=JSON.stringify([e,t.store]);return Pf.has(n)||Pf.set(n,g2(t.store,t.setup)),Pf.get(n)}s(jv,"draftFor");var b2=80;function Mf({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(Mf,"MenuChoice");function qv({effort:e,onChange:t}){let n=ju(),r=or.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:qu,role:"menu",children:or.map(([i,l])=>a(Mf,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(qv,"EffortMenu");function fd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:h}){let m=ju(),[g,x]=K(
null),b=`${e[0].toUpperCase()}${e.slice(1)}`,y=`Unsaved ${e}`,A=i||c;I(()=>{m.open||(x(null),h())},[m.open]);let v=s(async N=>{let E=m.opening(),B=await N;E()?B&&m.close():h()},"answered"),S=s((N,E)=>{
v(u(N,E))},"save"),k=s(N=>{m.close(),d(N)},"choose"),w=s((N,E,B)=>f("button",{disabled:E,onClick:B,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),C=g===
null?[n?w("Save changes",A||!r||!o,()=>S(n.name,n.id)):null,w("Save as new",A||!r,()=>x("")),n?w("Delete",A,()=>{v(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${b}\
 name`,autoFocus:!0,maxLength:b2,onChange:s(N=>x(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!A&&S(g,null)},"onKeyDown"),placeholder:`${b} name`,value:g}),a(j,{disabled:A||!g.
trim(),onClick:s(()=>S(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??y}`,className:"cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(O,{name:"chevron-down",size:12})]}),m.open?f("div",
{className:"cs-bm-menu",onKeyDown:qu,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(N=>a(Mf,{disabled:A,on:N.id===n?.id,onClick:s(()=>k(N.id),"onClick"),children:N.name},N.
id)),a(Mf,{disabled:A,on:!n,onClick:s(()=>k(null),"onClick"),children:y},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
fd,"SavedMenu");var Wv=24,x2=6,Hv=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),$v=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function y2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Ei(e),d=D(null),{providers:u}=t,
p=de(()=>Fr(u),[u]),h=de(()=>new Set(n.map(g=>ar(g.provider,g.model))),[n]),m=Ci(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ki,{browse:m,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?ws(()=>{}):null,onStar:c,picked:s(g=>h.has(ar(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(y2,"ModelPanel");function w2({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=bt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Hv,{}):a(nn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(w2,"ModelChip");function Yv({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,h=Qt({call:l,store:n.store,reread:c}),[m,g]=K(!1),x=D(null),[b,y]=K(null),A=n.lineups!==null&&n.asked>=o.alone,v=A?u.find(R=>b?R.id===b.id:$v(R.models,
p))??null:null;I(()=>{y(null),n.asked<o.alone&&c()},[o.taken]);let S=de(()=>Fr(i.providers),[i.providers]),k=s(R=>{let U=p.filter(T=>T.provider!==R.provider||T.model!==R.model);(U.length<p.length||p.length<
Wv)&&(y({id:v?.id??null}),r.change({models:U.length<p.length?U:[...p,R]}))},"toggle"),w=s(async(R,U)=>{let T=await h.ask(Bm,{id:U,name:R,models:p});return T&&(d({lineups:T.lineups}),y({id:T.lineup})),
!!T},"save"),C=s(async()=>{let R=await h.ask(Nm,{id:v.id});return R&&(d({lineups:R.lineups}),y({id:null})),!!R},"remove"),N=s(R=>{let U=u.find(T=>T.id===R);y({id:U?.id??null}),U&&r.change({models:U.models})},
"choose"),E=s(R=>S.get(R.provider)??R.provider.slice(0,1).toUpperCase(),"mark"),B=s(R=>`${R.provider}:${R.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,x2).map(R=>a("i",{children:a(nn,{className:"cs-bm-chip-mark",letters:E(R),slug:R.
provider})},B(R)))},"marks"):null,p.every(i.available)?null:a(Hv,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(ht,{open:m,onOpenChange:g,children:m?f(gt,{className:"cs-bm-sheet",onCloseAutoFocus:s(R=>{R.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ut,{children:a(pt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(fd,{busy:h.busy,changed:v?!$v(v.models,p):!0,chosen:v,items:u,off:!A,onChoose:N,onClosed:h.forget,onDelete:C,onSave:w,
problem:h.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(R=>a(w2,{mark:E(R),missing:!i.available(R),onRemove:s(()=>k(R),"onRemove"),pair:R,provider:i.providers.find(U=>U.slug===R.provider)},B(R)))}),a(
y2,{catalog:i,ctx:e,full:p.length>=Wv,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(Yv,"ModelsBox");var v2=8e3;function Vv({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=Qt({call:r,store:e.store,reread:o}),d=l.find(m=>m.id===n.prompt)??null,u=s(async(m,g)=>{let x=t.choices(),b=await c.
ask(Mm,{id:g,name:m,text:n.text});return b&&(i({prompts:b.prompts}),t.choices()===x&&t.change({prompt:b.prompt})),!!b},"save"),p=s(async()=>{let{id:m}=d,g=await c.ask(Pm,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=s(m=>{let g=l.find(x=>x.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(fd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:v2,onChange:s(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(Vv,"PromptBox");function k2({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Xa,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(k2,"RunBox");function Qv({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=jv(t.key,n),c=oe(l),d=pd(t),u=Qt({call:t.call,
reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Vv,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(Yv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(qv,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(k2,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(Qv,"Setup");function Jv(){let e=Ce(),t=ct(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Gn;if(Ce()!==e)throw new Error(
"The connection changed.");return wt(n,o,i)},"call")}}s(Jv,"benchmarkTarget");var Xv=2e3,md="plugin.hermretro.benchmark";function Zv({target:e,store:t,open:n}){let r=ke({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Dm,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?Xv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ke({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(_m,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?Xv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");I(()=>typeof F.
onEvent=="function"?F.onEvent(md,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(Zv,"useWatch");var A2=s(()=>Jn().replaceAll("-","").slice(0,16),"requestId");function S2({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=K(void 0),[d,u]=K(null),[p,h]=K(null),[m,g]=K(!1),[x,b]=K({}),y=D(
null),[A]=K(()=>Date.now()),v=pd(t),S=de(()=>Fr(v.providers),[v.providers]),{history:k,batch:w,refresh:C}=Zv({target:t,store:n.store,open:l?.batch??null}),N=k.data?.ok?k.data.batches:null,E=N?.find(Q=>Q.
state==="running")??null,B=!!N&&k.dataUpdatedAt>=A;I(()=>{l===void 0&&B&&c(E?{batch:E.id}:null)},[l,B,E]);let R=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,U=R&&l.run?R.runs.find(Q=>Q.folder===
l.run):null,T={catalog:v,marks:S,store:n.store,target:t},P=s(Q=>(y.current?.asked!==Q&&(y.current={asked:Q,request:A2()}),y.current.request),"requestFor"),M=s(Q=>{y.current=null,C(),c({batch:Q.id})},"\
started"),L=s(Q=>{c(null),h(Q)},"compare"),z=s(Q=>{c($=>$&&Q.includes($.batch)?null:$),u($=>$&&Q.includes($.batch)?null:$),h($=>$?.some(ie=>Q.includes(ie))?null:$)},"close"),G=s(Q=>{C(),z(Q)},"left");
I(()=>typeof F.onEvent=="function"?F.onEvent(md,Q=>Q?.payload?.deleted&&z(Q.payload.batches??[Q.payload.batch])):void 0,[]),I(()=>{N&&!N.length&&g(!1)},[N]);let W=de(()=>cd(R?.runs??[],v),[R,v]),H=m?"\
All batches":"Benchmark",V=d&&R?.id===d.batch?R.runs.find(Q=>Q.folder===d.run):null,se=s(Q=>{gv(()=>u(null)),u({batch:R.id,run:Q})},"onPlay");if(V)return a(bv,{...T,back:U?W.get(U.folder):Vt(R),batch:R,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:V},`play ${V.folder}`);if(U)return a(zv,{...T,batch:R,label:W.get(U.folder),onBack:s(()=>c({batch:R.id}),"onBack"),onPlay:se,refresh:C,reread:r,run:U},"run");
if(R)return a(Sv,{...T,again:{off:!!E,requestFor:P,started:M},arranged:x.batch===R.id?x:{},back:H,batch:R,ctx:e.ctx,labels:W,onArrange:s(Q=>b($=>({...$.batch===R.id?$:{},...Q,batch:R.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:G,onPlay:se,onRun:s(Q=>c({batch:R.id,run:Q}),"onRun"),refresh:C,reread:r},"batch");if(p&&!l)return a(Nv,{...T,ids:p,onBack:s(()=>h(null),"onBack")},"compare");
if(l){let Q=w.data?.error||w.error?.message;return Q?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Q},"note")]:[i,a(et,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&N?.length?a(hv,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:L,onDeleted:G,onOpen:s(
Q=>c({batch:Q}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Wr,{id:"platformer"},"level"),i,a(Qv,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:B,
running:!!E,requestFor:P,started:M,refresh:C}},"setup"),N?.length?a(mv,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Q=>c({batch:Q}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(S2,"Views");var Tf=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function e1({shell:e}){let t=Ge(),n=Jv(),r=[q,"benchmark",n.key],o=ke({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(km),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(I(()=>typeof F.onEvent=="function"?F.onEvent(md,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return Tf(a(S2,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?Tf([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):Tf([i,a(et,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(e1,"Benchmark");var t1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${X};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${X};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${X}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${X};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${X};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${X}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var n1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${X};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${X};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${X}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${X};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${X};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var r1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${X};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${X};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${X};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${X};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${X};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var E2="96px",C2="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",K2="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",o1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${C2}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${K2}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${E2}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${X};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var s1={id:"benchmark",label:"Benchmark",Page:e1,pad:"flush",css:[t1,o1,n1,r1],flag:"benchmark"};var _f=[Lw,zx,Ww,nv,s1];var i1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),a1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var l1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function hd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(hd,"rngOf");var yt=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),qt=32;function c1(e){let t=Math.ceil(e.W/qt)+1,n=Math.ceil((e.H+64)/qt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/qt)),d=Math.min(t-1,Math.floor((l.x+l.w)/qt)),u=Math.max(0,Math.floor((l.y+64)/qt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/qt));for(let h=u;h<=p;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(c1,"indexColliders");function is(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/qt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/qt)),d=Math.max(0,Math.floor((n.y-8+64)/qt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/qt));for(let p=d;p<=u;p++)for(let h=l;h<=
c;h++)for(let m of t[p*e.gw+h])m._st!==i&&(m._st=i,o.push(m));if(r)for(let p of r)o.push(p);return o}s(is,"near");function Wt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
is(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?is(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)yt(t,m)&&(t.vx>0&&u+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&u>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)yt(t,m)&&(t.vy>0&&p<=m.y+.01?(t.y=m.y-t.h,t.vy=0,o=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&p<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=m)}return{ground:o,bumped:i,wall:l}}s(Wt,"physStep");function d1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of is(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of is(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(d1,"solidAt");var as=2,u1=1e3/60,N2=150,B2=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function R2(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/as),Math.ceil((i.right-n.left)/as)])}return r}s(R2,"flatSpans");function p1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:x,onThemeChange:b}=r,y=null,A="",v="",
S="",k=null,w=null,C=null,N=0,E=null,B=null,R=s(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*as}px`);let U=s(()=>{k!==null&&l(k),k=null,C=null},"pause"),T=s(H=>{if(k=null,g()||
R()){U();return}N+=Math.min(100,H-(C??H)),C=H;let V=0;for(;N>=u1&&V<4;)y.step(),N-=u1,V++;V&&y.render(),k=i(T)},"frame"),P=s(()=>{if(w=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){U();return}let V=Math.ceil(H.width/as),se=Math.ceil(H.height/as),Q=!!e.querySelector?.('[data-at-flat="arrival"]'),$=R2(e,t),ie=JSON.stringify($),re=Nl(e,p),ee=B2(re.rgb);if(re.
css!==S&&e.style.setProperty("--cs-at-bg",re.css),S=re.css,!y||y.W!==V||y.H!==se||A!==ie){let Se=y;if(y=n(o),y.build(V,se,{flat:$}),A=ie,t.style.width=`${V*as}px`,t.style.height=`${se*as}px`,y.attach(
t,ee),R())for(let ae=0;ae<90;ae++)y.step();Se&&Object.assign(y,{score:Se.score,coinsGot:Se.coinsGot}),(Q||Se?.arriving)&&(y.arrive(),y.arriving=Q),y.render()}else v!==ee&&(y.setPalette(ee),y.render());
!!y.arriving!==Q&&(Q&&y.arrive(),y.arriving=Q,y.render()),v=ee,!R()&&k===null&&(k=i(T))},"sync"),M=s((H,V=!y)=>{g()||w!==null||E||(V?E=u(()=>{E=null,P()}):w=c(P,H))},"schedule"),L=s(()=>{E?.(),E=null,
w!==null&&d(w),w=null},"cancelSync"),z=s(()=>{(g()||R())&&U(),!E&&(L(),M(0))},"motionChanged"),G=s(()=>{if(g())U(),e.style.removeProperty("--cs-at-bg"),S="",B?.(),B=null;else if(!B){let H=h("data-at-f\
lat",()=>M(N2)),V=b(()=>M(0));B=s(()=>{H(),V()},"unwatchPage")}L(),M(0,!0)},"visibilityChanged"),W=x(G);return m?.addEventListener("change",z),G(),()=>{U(),L(),B?.(),W(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",z)}}s(p1,"runAttract");function m1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of P2(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(m1,"buildSurfaces");function P2(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of is(e,e.sGrid,d))if(yt(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(P2,"standRuns");function M2(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of is(e,e.sGrid,c))if(yt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(M2,"trimSpan");function cs(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(cs,"surfaceAt");function Mr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let h=i.x+10/2,m=Math.abs(o-h)>1.2?Math.sign(o-h):0;i.vx=m*1.4;let g=Wt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(p===0)continue;return{s:cs(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Mr,"simulate");function h1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Wt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(h1,"trail");function Df(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Wt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:cs(e,r.x+10/2,r.y+28)}return null}s(Df,"landsFrom");var f1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function g1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(p==="walk"?0:p==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:h})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of f1)r(Mr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of f1)r(Mr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Mr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Mr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(g1,"edgesFor");function bd(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(bd,"withoutMovers");function b1(e){bd(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,g1(e,t))})}s(b1,"buildEdges");function x1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of ds(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,C)=>C.y-w.y);if(!u.length)break;let p=u[0],
h=o(p.y),m=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,b=s((w,C)=>{if(w>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let N=C;N<C+3;N++)if(!t(N,w)||e.at(N,w)!==0||e.at(N,w-1)!==0||e.at(N,w-2)!==0||e.
at(N,w+1)!==0||N>0&&e.at(N-1,w)!==0&&N===C||e.at(N+1,w)!==0&&N===C+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let C of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(b(h+w,C)){x={r:h+w,c:C};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:y,c:A}=x;for(let w=A;w<A+3;w++)e.grid[y*e.cols+w]=5;let v={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let S=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/qt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/qt));w++)for(let C=Math.max(0,Math.floor(v.x/qt));C<=Math.min(S-1,Math.floor((v.x+v.w)/qt));C++)e.oGrid[w*S+C].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!M2(e,k)){i.add(p.id);continue}e.surfaces.push(k),bd(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,g1(e,w))}),l++}return l}s(x1,"connect");function ds(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(ds,"shortest");function y1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(y1,"firstEdge");function w1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let b of e.solids)if(yt({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},b))return!0;for(let b of e.oneways)if(!b.mover&&yt({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},b))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),l=n*r>38e4?56:42,c=s(x=>e.coinSpots.some(b=>Math.hypot(b.x-x.x,b.y-x.y)<l),"crowded"),d=s((x,b)=>{let y=[];for(let A of x){
let v={x:A.x,y:A.y,w:12,h:16};if(i(v)||c(v))return null;y.push(A)}for(let A of y)b&&(A.arc=b),e.coinSpots.push(A);return y},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));bd(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let b=e.surfaces[x],y=(e.edges.get(x)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=b.y+4).sort(()=>t()-.5);for(let A of y){
let v=h1(e,A.tx,b.y,A.lx);if(!v)continue;let S=[],k=null;for(let B of v)(!k||Math.hypot(B.x-k.x,B.y-k.y)>=30)&&(S.push({x:Math.round(B.x)-6,y:Math.round(B.y)-8}),k=B);let w=S.slice(1,-1).filter(B=>!i(
{x:B.x,y:B.y,w:12,h:16}));if(w.length<3)continue;let C=Math.floor((w.length-Math.min(4,w.length))/2),N={from:x,to:A.to,tx:A.tx,lx:A.lx,coins:[]},E=d(w.slice(C,C+Math.min(4,w.length)),N);if(E){N.coins=
E,e.arcs.push(N);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&m[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of m)x.sort(()=>t()-
.5);let g=[];for(let x=0;m.some(b=>b.length);x++){let b=m[x%4];b.length&&g.push(b.shift())}for(let x of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===x.id||A.to===x.id)&&t()<(l<50?.2:.6))
continue;let b=Math.max(1,Math.floor((x.r-x.l)/200)),y=(x.r-x.l)/b;for(let A=0;A<b&&e.coinSpots.length<h;A++){let v=x.l+A*y,S=v+y,k=S-v>=90&&t()<.6?3:2,w=30,C=t()<.25?52:0,N=(k-1)*w,E=v+N/2+t()*Math.max(
0,S-v-N);d(Array.from({length:k},(B,R)=>({x:Math.round(E+(R-(k-1)/2)*w)-6,y:x.y-22-C})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let b={x:x.x,y:x.y,w:12,h:16},y=null;for(let S of e.surfaces)
x.x+6>=S.l-1&&x.x+6<=S.r+1&&S.y>=x.y+16&&(!y||S.y<y.y)&&(y=S);if(!y)return!1;let A={x:x.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(yt(A,b))return!0;let v={...A,vy:-6.6};for(let S=0;S<90;S++){if(Wt(e,v,
!1),yt(v,b))return!0;if(v.vy===0&&S>2)break}return!1})}s(w1,"placeCoins");function v1(e,t,n,{flat:r=[]}={}){let o=hd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((T,P)=>T<0||T>=i||P<0||P>=l?0:d[P*i+T],"at"),p=s((T,P,M)=>{T>=0&&T<i&&
P>=0&&P<l&&(d[P*i+T]=M)},"set"),h=s(T=>c+T*24,"cellY"),m=s((T,P)=>P>=1,"free"),g=l-2;for(let T=0;T<i;T++)p(T,g,1),p(T,g+1,2);let x=new Uint8Array(i),b=s((T,P)=>{for(let M=Math.max(0,T);M<=Math.min(i-1,
P);M++)x[M]=1},"claim"),y=s((T,P)=>{for(let M=T;M<=P;M++)if(M<2||M>i-3||x[M])return!1;return!0},"open"),A=[],v=s((T,P,M)=>{for(let L=1;L<=M;L++)p(T,g-L,6),p(T+1,g-L,6);A.push({c:T,dir:P,h:M,x:T*24,y:h(
g-M),timer:60+Math.floor(o()*300)}),b(T-1,T+2)},"pipe");for(let[T,P]of r)b(Math.floor(T/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!x[1]&&!x[2]&&(v(1,1,2),b(0,4)),!x[i-3]&&!x[i-2]&&(v(i-3,-1,2),b(i-5,i-1));
let T=Math.floor(i/26);for(let P=0;P<T*3&&A.length<2+T;P++){let M=4+Math.floor(o()*(i-8));y(M-1,M+2)&&v(M,o()<.5?-1:1,2)}}let S=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let P=0;P<T*6&&S.length<
T;P++){let L=3+Math.floor(o()*(i-6-2));if(y(L-2,L+2+1)){for(let z=L;z<L+2;z++)p(z,g,0),p(z,g+1,0);S.push({c0:L,c1:L+2-1}),b(L-2,L+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let P=0,M=0;P<T*6&&M<T;P++){
let L=2+Math.floor(o()*2),z=3+Math.floor(o()*(i-6-2*L));if(y(z-1,z+2*L)){for(let G=0;G<L;G++)for(let W=0;W<=G;W++)p(z+G,g-1-W,8),p(z+2*L-1-G,g-1-W,8);b(z-1,z+2*L),M++}}}if(l>=18){let T=Math.floor(i/30);
for(let P=0,M=0;P<T*8&&M<T;P++){let L=4+Math.floor(o()*Math.min(6,l/4)),z=4+Math.floor(o()*(i-9)),G=y(z-1,z+2);for(let W=1;W<=L+2&&G;W++)for(let H=z-1;H<=z+2;H++)(!m(H,g-W)||u(H,g-W)!==0)&&(G=!1);if(G){
for(let W=1;W<=L;W++)p(z,g-W,8),p(z+1,g-W,8);p(z-1,g-L,5),p(z+2,g-L,5),b(z-1,z+2),M++}}}let k=[],w=s((T,P,M=3)=>{for(let L=0;L<=M;L++)if(u(T,P+L)!==0&&L>0)return!1;return u(T,P)===0},"clear");{let T=[];
for(let P=g-3;P>=1;P-=3)T.push(P);T[T.length-1]>1&&T.push(1),T.forEach((P,M)=>{let L=M===T.length-1,z=(M%2?0:3)+Math.floor(o()*2),G="";for(;z<i;){let W=L?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let ee=z;ee<
Math.min(i,z+W);ee++)H.push(ee);let V=s(ee=>u(ee,P-1)===0&&(P<2||u(ee,P-2)===0),"head"),se=H.filter(ee=>m(ee,P)&&u(ee,P)===0&&V(ee)&&w(ee,P,2)),Q=H.filter(ee=>m(ee,P)&&u(ee,P)===0&&V(ee)&&w(ee,P,2)),$=o();
(L||M===0)&&($=0);let ie=$<.52?"ledge":$<.84?"brick":"qline";ie===G&&ie!=="ledge"&&(ie="ledge"),ie==="island"&&(P>g-4||Q.length<3||Q.some(ee=>!m(ee,P+1)||u(ee,P+1)!==0))&&(ie="ledge"),(ie==="brick"||ie===
"qline")&&Q.length<3&&(ie="ledge");let re=!1;if(ie==="ledge")for(let ee of se)p(ee,P,5),re=!0;else if(ie==="brick"){for(let Se of Q)p(Se,P,3);let ee=Q[1+Math.floor(o()*(Q.length-2))];p(ee,P,4),re=!0}else if(ie===
"island"){for(let ee of Q)p(ee,P,1),p(ee,P+1,2);re=!0}else{for(let ee=0;ee<Q.length;ee+=2)p(Q[ee],P,4);re=!0}re&&(G=ie),z+=W+(re?2+Math.floor(o()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),M=[];for(let G=3;G<g-3;G++)for(let W=0;W<P;W++){let H=T>0?i-1-W:W;(u(H,G)===5||u(H,G)===3)&&u(H,G-1)===0&&u(H-T,G-1)===0&&m(H,G-1)&&M.push([H,G])}if(!M.length)continue;
let[L,z]=M[Math.floor(o()*M.length)];p(L,z-1,7),C.push({c:L,r:z-1,x:L*24,y:h(z-1),timer:100+Math.floor(o()*200),dir:-T})}let N=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(u(T,g)===1&&u(T,g-1)===0&&u(T+
1,g-1)===0){N={x:T*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let T of S){let P=g-3,M=T.c0*24-40,L=(T.c1+1)*24-8+48;for(let z=Math.floor(M/24)-1;z<=Math.ceil(L/24);z++)for(let G of[P,P-1])u(z,G)===
5&&p(z,G,0);for(let z=Math.floor(M/24)-2;z<=Math.ceil(L/24)+1;z++)for(let G of[P-2,P-3])(u(z,G)===3||u(z,G)===4)&&p(z,G,5)}let E=[],B=[];for(let T=0;T<l;T++){let P=0;for(;P<i;){let M=u(P,T);if(M===1||
M===2||M===3||M===6||M===7||M===8){let L=P;for(;L+1<i&&[1,2,3,6,7,8].includes(u(L+1,T));)L++;E.push({x:P*24,y:h(T),w:(L-P+1)*24,h:24,kind:"tile"}),P=L+1}else if(M===4){let L={c:P,r:T,x:P*24,y:h(T),active:!0,
bump:0,reset:0};k.push(L),E.push({x:L.x,y:L.y,w:24,h:24,kind:"block",ref:L}),P++}else if(M===5){let L=P;for(;L+1<i&&u(L+1,T)===5;)L++;B.push({x:P*24,y:h(T),w:(L-P+1)*24,h:8,kind:"ledge"}),P=L+1}else P++}}
let R=[];for(let T of S){let P=h(g-3);if(P<48)continue;let M=T.c0*24-40,L=(T.c1+1)*24-8,z={x:M,y:P,w:48,h:8,x0:M,x1:L,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};R.push(z),B.push(z)}let U={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:E,oneways:B,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:S,movers:R,cannons:C,flag:N,rng:o,groundY:h(g)};c1(U),m1(U),b1(U),U.steps=x1(U,m),w1(U,o),U.decos=[];for(let T=0;T<
i;T++){if(u(T,g)!==1||u(T,g-1)!==0)continue;let P=o();P<.22?U.decos.push({type:"bush",x:T*24,y:U.groundY}):P<.36?U.decos.push({type:"flower",x:T*24+4,y:U.groundY,ph:Math.floor(o()*60)}):P<.42&&U.decos.
push({type:"tree",x:T*24,y:U.groundY})}return U}s(v1,"buildLevel");var k1={pickGoal(e){let t=this.L,n=this.girl,r=ds(t,e.id),o=[],i=s((h,m,g)=>{let x=null;for(let b of t.surfaces)h>=b.x0-2&&h<=b.x1+2&&b.y>=m&&b.y-m<=g&&(!x||b.y<x.y)&&(x=b);return x},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&o.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(x=>x.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&o.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&o.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&o.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let x=Math.abs(h.y-t.groundY)<1,b=(t.groundY-h.y)/t.groundY;o.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(x?1.5:1+.35*b),cost:r.dist.get(h.id),
far:!0})}let u=null,p=-1;for(let h of o){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>p&&(p=m,u=h)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Wt(i,l,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&yt(l,u)){if(!(r.stompable&&l.vy>0&&m<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,b=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!yt(l,b))&&!!cs(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Df(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Df(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:cs(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?cs(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Mr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=ds(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:cs(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of p)if(d.box?this.safeJump(r,o,h,d.box):(()=>{let m=Mr(
t,r,o,"jump",h);return m&&m.s&&m.rise>=d.need})()){u=h;break}if(u===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let h=p.
x-r;Math.abs(h)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=ds(t,c.id),e.pathsFrom=c.id);let h=y1(
e.paths,c.id,p.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,h=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let x of m){let b=Mr(t,r,o,"jump",r+x);if(b&&b.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
h*40,-h*40,h*70,-h*70]){let b=Mr(t,r,o,"walk",r+x);if(b&&b.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Wt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&yt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)yt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var T2=[-1,1],_2=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],I2={bug:[20,15],spiny:[20,14],blob:[18,13]},A1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Wt(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Wt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=I2[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Wt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;d1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),yt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!yt(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};yt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,yt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of T2)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of _2)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var S1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},xd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:S1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:S1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var D2=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Of=D2.map(e=>[...e].reverse().join("")),O2=22,yd=12,wd=15,Gf=s(([e,t])=>[O2-1-e,t],"ngM"),Lf={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Gf),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Gf),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Gf)},E1=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],G2={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function N1(){return Array.from({length:40},()=>Array(30).fill("."))}s(N1,"ngGrid");function Tr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Tr,"ngPut");function za(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Tr(e,n+l,r+i,o[l])})}s(za,"ngStamp");function Ff(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Tr(e,t,n,i),!(t===r&&n===o);){let h=2*p;h>=c&&(p+=c,t+=d),h<=l&&(p+=l,n+=u)}}s(Ff,"ngLine");function Ua(e,t,n,r,o,i){
Ff(e,t,n,r,o,i),Ff(e,t+1,n,r+1,o,i)}s(Ua,"ngThick");var vd=s(e=>e*Math.PI/180,"ngRad");function C1(e,t,n,r,o,i){let l=e+Math.sin(vd(n))*o,c=t+Math.cos(vd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(vd(
d))*i,ey:c+Math.cos(vd(d))*i}}s(C1,"ngLimb");function B1(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(B1,"ngOutline");function kd(e,t,n=()=>!0){let r=N1();t(r),B1(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(kd,"n\
gLayer");var us={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function K1(e){let t=N1(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(E=>{let[B,R]=e.legs[E];return{k:E,...C1(n+(E==="f"?1:-2),i,B,-R,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(E=>E.ey)):-e.lift;i+=c;for(let E of l)E.ky+=c,E.ey+=c;let d=e.lean||0,u=i-2,p=u-E1.length,h=p+1,m=n-yd+d,g=p-Of.length+1+(e.lag||0),x=s(E=>{let B=n+d+(E==="\
f"?us.dx:-us.dx),[R,U]=e.arms[E];return{sx:B,...C1(B,h+1,R,U,us.upper,us.fore)}},"arm"),b=s((E,B)=>{let R=us.thick?Ua:Ff,U=us.ink||"W";R(E,B.sx,h+1,B.kx,B.ky,U),R(E,B.kx,B.ky,B.ex,B.ey,U),us.hand&&Tr(
E,B.ex,B.ey+1,"W")},"drawArm"),y=s((E,B,R)=>{let U=Math.round(B.ex),T=Math.round(B.ey)+1;for(let P=-1;P<=(R?2:1);P++)Tr(E,U+P,T,"K");Tr(E,U,T-1,"K"),Tr(E,U+1,T-1,"K")},"shoe"),A=Of.slice(wd),v=A.map(E=>E.
slice(0,yd-1)),S=A.map(E=>".".repeat(yd-1)+E.slice(yd-1));za(t,v,m,g+wd);let k=x("b");kd(t,E=>b(E,k));let w=l[0];kd(t,E=>{Ua(E,n-2,i,w.kx,w.ky,"W"),Ua(E,w.kx,w.ky,w.ex,w.ey,"W")}),y(t,w,!1),za(t,G2[e.
skirt||"still"],n-6,u),za(t,E1,n-5+d,p);let C=l[1];if(kd(t,E=>{Ua(E,n+1,i+1,C.kx,C.ky,"W"),Ua(E,C.kx,C.ky,C.ex,C.ey,"W")},(E,B,R)=>!(R==="K"&&B<i+1)),y(t,C,!0),za(t,Of.slice(0,wd),m,g),za(t,S,m,g+wd),
e.blink)for(let[E,B]of Lf.open)Tr(t,m+E,g+B,"W");if(e.eyes==="x"){for(let[E,B]of Lf.hurtW)Tr(t,m+E,g+B,"W");for(let[E,B]of Lf.hurtK)Tr(t,m+E,g+B,"K")}let N=x("f");return kd(t,E=>b(E,N)),B1(t),t.map(E=>E.
join(""))}s(K1,"ngDraw");var L2=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function R1(){let e={};for(let[t,n]of Object.entries(L2))e[t]=Array.isArray(n)?n.
map(K1):K1(n);return e}s(R1,"ngFrames");var P1=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],M1=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],T1=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],zf=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],_1=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],I1=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Uf=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],D1=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var O1=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],G1=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],L1=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],F1=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],z1=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],U1=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Dr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Dr,"canvas");function Ir(e,t){let n=Dr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Ir,"sprite");function F2(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(F2,"outlined");function _r(e,t){let n=Ir(e,t);return[n,j1(n)]}s(_r,"pair");function j1(e){let t=Dr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(j1,"flipped");var z2=R1();function q1(e){let t=xd[e],n=s((i,l)=>{let c=i[0].length+2,d=Ir([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
F2(d,t.girlLine),[d,j1(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(z2).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:O1.map(i=>_r(i,t.bug)),bugFlat:_r(G1,t.bug),spiny:L1.map(i=>_r(i,t.spiny)),blob:F1.map(i=>_r(i,t.blob)),blobFlat:_r(z1,t.blob),bat:U1.map(i=>_r(i,t.bat)),bullet:_r(M1,t.bullet),cannon:_r(
_1,t.cannon),coin:P1.map(i=>Ir(i,t.coin)),coinHud:Ir(I1,t.coin),wing:_r(T1,t.wing),heart:Ir(Uf,{K:t.hud[0],R:t.hud[2]}),heartOff:Ir(Uf,{K:t.hud[0],R:t.hud[4]}),spark:D1.map(i=>Ir(i,{W:t.spark})),q:Ir(
zf,{K:t.block[3]}),qHi:Ir(zf,{K:t.block[2]})}}s(q1,"makeSprites");var U2={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},j2={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ja=new Map;function W1(e,t){return ja.has(e)||(ja.size>300&&ja.clear(),ja.set(e,t())),
ja.get(e)}s(W1,"remember");function Ad(e,t){return W1(`t|${e}|${t}`,()=>{let n=Dr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(U2[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Ad,"pixelText");function $1(e,t){return W1(`s|${e}|${t}`,()=>{let n=Dr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=j2[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s($1,"smal\
lText");function H1(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Ad("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Ad("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Ad("DEMO PLAY",n.hud[3]),p=Ad("WORLD 1-1",n.hud[1]),h=r-6-u.width;e.frame%70<48&&t.drawImage(u,h,o+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,o+2),r>420&&
l+14+p.width<m-12&&t.drawImage(p,l+14,o+2)}s(H1,"drawHud");var q2=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),W2=[[3,3],[20,3],[3,20],[20,20]],$2=[[4,4],[19,4],[4,19],[19,19]],H2=[0,0,1,2,3],Y2=[-6,-2,2,6],V2=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Y1={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=xd[e],this.spr=q1(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Dr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Dr(n,r),i=o.getContext("2d");{let m=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(q2);for(let b=0;b<r;b++){let y=b/r*m,A=Math.min(
m-1,Math.floor(y)),v=y-A;for(let S=0;S<n;S++){let k=A;A<m-1&&v>.78&&(k=(S+b)%2===0?A+1:A),A<m-1&&v>.9&&(k=A+1-((S+b*3)%4===0?1:0));let w=(b*n+S)*4,C=x[k];g.data[w]=C[0],g.data[w+1]=C[1],g.data[w+2]=C[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let y=b/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,b,1,1);if(t.moon){let b=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let v=-9;v<=9;v++)v*v+A*A<=81&&(v+4)**2+(A-2)**2>40&&i.fillRect(b+v,y+A,1,1)}}this.stars=[];let l=[];if(t.stars){let m=Math.round(n*r/1500);for(let g=0;g<
m;g++){let x=this.rng(),b={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};b.tw?this.
stars.push(b):l.push(b)}}let c=e.groundY,d=s((m,g,x,b,y,A)=>{i.fillStyle=A;for(let v=0;v<n;v++){let S=Math.round(g+m*(.5+.5*Math.sin(v*x+y))+m*.35*Math.sin(v*b+y*2));i.fillRect(v,c-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let m=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:m,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Dr(n,r),p=u.getContext("2d"),h=s(m=>m===1||m===2||m===3||m===4||m===6||m===7||m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(p,m.x,m.y);for(let m=0;m<
e.rows;m++)for(let g=0;g<e.cols;g++){let x=e.at(g,m),b=g*24,y=e.oy+m*24;x===1?this.drawGround(p,b,y,!h(e.at(g,m-1)),e.at(g-1,m)===0,e.at(g+1,m)===0):x===2?this.drawDirt(p,b,y,e.at(g-1,m)===0,e.at(g+1,
m)===0,m<e.gTop&&e.at(g,m+1)===0):x===3?this.drawBrick(p,b,y):x===5?this.drawLedge(p,b,y,e.at(g-1,m)!==5,e.at(g+1,m)!==5):x===8&&this.drawStone(p,b,y)}for(let m of e.pipes)this.drawPipe(p,m.x,m.y,m.h);
for(let m of e.cannons)this.drawCannon(p,m.x,m.y,m.dir);e.flag&&this.drawPole(p,e.flag);for(let m of e.decos)m.type==="bush"&&this.drawBush(p,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,h]of W2)
this.px(e,n.block[3],c.x+p,d+h,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of $2)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let h=0;h<u;h++)(h+(o>>3))%6<2&&this.px(e,n.water[1],d+h,p,1,1);for(let h=0;h<
u;h+=1)(h*3+(o>>4))%11===0&&this.px(e,n.water[1],d+h,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=H2[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let h=u[p>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage($1(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of Y2)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||H1(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of V2)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var qa=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=hd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=v1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=ds(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Wt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(qa.prototype,k1,A1,Y1);var V1={id:"platformer",css:[l1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=p1({host:e,canvasEl:r,
makeWorld:s(i=>new qa(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Sd=[V1];var Q1=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var J1=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var X1=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${X};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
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
b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${X};letter-spacing:.12em;margin-top:4px;white-space:normal}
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${ze};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${X};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${ze};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${X};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${ze};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1 ${X};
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var Z1=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:\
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
font:700 10.5px/1 ${X};gap:7px;letter-spacing:.12em;padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg butto\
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
.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:inline-flex;font:400 11px/1 ${X};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:\
var(--ui-text-quaternary);
display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{background:var(--ui-green)}.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background\
:var(--ui-accent)}
.cs-tag{font:700 9.5px/1 ${X};letter-spacing:.1em;padding:4px 6px;text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui-\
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
solid transparent;color:var(--ui-text-tertiary);cursor:pointer;font:700 10.5px/1 ${X};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}\

.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function ek(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Wl,Z1,Hu,X1,J1,...Sd.flatMap(n=>n.css??[]),...e.flatMap(t),Q1].join("")}s(ek,"composeStyles");var Q2=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),J2=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),tk=/^[a-z][a-z0-9-]*$/,X2=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,pi=s(e=>typeof e=="function","isFunction");function Z2(e,t=i1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!tk.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!pi(l.Page)&&u.length>
0&&u.every(m=>m?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...nk(l,d,
Q2,n,t,p).map(m=>({...m,owner:l.id}))),!pi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of u){let g=`${d} (tab ${m?.id})`;(!tk.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),pi(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...nk(m??{},g,J2,n,t,p||m?.flag!=null).
map(x=>({...x,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!X2.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!pi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(pi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(Z2,"pageProblems");function nk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!pi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(nk,"describe");function eB(e,{events:t,slots:n}){let r=Z2(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(eB,"wirePages");var jf=eB(_f,{events:xi,slots:Bu});Hw(ek(_f));var rk=jf.pages,qf=s(e=>rk.find(t=>t.id===e)??null,"pageById");function ok(e,t=rk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(ok,"visiblePages");var tB=fn();function sk(e){let t=tB(e);for(let n of jf.
registers)n(e);for(let{name:n,fn:r}of jf.listeners)t.add(xi.on(n,o=>{t.active()&&r(o,e)}))}s(sk,"startPages");var Ed=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ps=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],nB=["games","benchmark"],Cd=Object.fromEntries(ps.map(e=>[e.id,nB.includes(e.id)?"keep":"delete"])),Yf=s(
e=>ps.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function $a(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s($a,"connectionOf");function Vf(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(Vf,"appProfile");var Wa="resetDone",$f=["history","logs","games","benchmark","chats","settings","toolchain"],rB=6e5,Hf=s(e=>ps.find(t=>t.id===e)?.label??
e,"label");function ik(e,t={},n=ps){let r={...e},o={};for(let{id:c}of ps)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(ik,"settleChoices");function Qf(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...$f.filter(t).map(n=>({id:n,label:Hf(n)})),...t("profile")?[{id:"profile",label:Hf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Qf,"resetSteps");
async function oB(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Be),nh(
t,e.route)}s(oB,"deleteStudioProfile");async function Wf(e,t,n={}){let r=await an(e,Jm,{part:t,...n},rB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Hf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Wf,"backendPart");function ak(e){let t=Qe(e,Wa);return t&&typeof t=="object"?t:null}s(ak,"pendingReset");function Jf(e){Re(
e,Wa,null)}s(Jf,"forgetReset");function sB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===$a(t)}s(sB,"sameInstall");async function lk({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,
install:l,version:c,parts:d,onStep:u=s(()=>{},"onStep")}){let p=Ce(),h=Qf(t),m=new Set,g=s(()=>Yf(d).filter(y=>!m.has(y.id)).map(y=>y.label),"kept"),x={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},b=t.profile==="delete";for(let[y,A]of h.entries()){u(y);try{if(A.id!=="update"&&!m.has("profile")){let v=await xn(i);if(v.length)throw new Error(Fo(v,"reset hermretro"))}if(A.
id==="stop")await Wf(o,"stop",{parts:h.map(v=>v.id).filter(v=>$f.includes(v))});else if($f.includes(A.id))x.deleted+=await Wf(o,A.id);else if(A.id==="profile")await oB(i,p),m.add("profile").add("chats").
add("history").add("settings"),x.kept=g(),x.ambient===Be&&(x.ambient="default"),l&&await Wf(l,"links");else if(l){let v=Qe(e,bn);if(v&&!sB(v,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let S=s(k=>Re(e,bn,{at:Date.now(),error:k,connectionId:$a(l),profile:l.profile}),"mark");Re(e,Wa,x),x.update=await Yi({install:l,resume:!!v,studio:b?null:i,busy:s(
()=>xn(b?null:i),"busy"),confirmInstallIdle:s(async()=>null,"confirmInstallIdle"),installed:s(()=>S(null),"installed"),refused:s(()=>Re(e,bn,null),"refused"),remember:s(k=>{Re(e,bn,null),Re(e,fr,{...k,
from:c}),Re(e,Wa,{...x,update:{kind:"updated",restart:k.restart}})},"remember")}),x.update.kind==="partial"&&S(x.update.error??null)}}catch(v){x.failed={step:A.label,error:String(v?.message??v)},x.deleted+=
v?.removed??0,v?.partly&&(m.add(A.id),x.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(m.add(A.id),x.kept=g())}return x.update&&Re(e,Wa,x),x}s(lk,"runReset");var Xf=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],dk="reset",Kd=s(e=>e.typed.trim().toLowerCase()===dk,"typedReset");function iB(e,t){let n=t[e]??{},r=n.bytes>0?vt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(iB,"detail");function aB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[iB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(um,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Xf,sizing:"equal",value:e.choices[n]})})]},n))})}s(aB,"Choose");function ck({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ps.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?vt(r[i].bytes):
"")})]},i))})]})}s(ck,"Column");function lB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(ck,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(ck,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:dk})]}),a(Qa,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(lB,"Confirm");function cB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(cB,"Steps");function dB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
s(dB,"versionLine");function uB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",vt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",dB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(uB,"Done");function pB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(aB,{reset:e});case"confirm":return a(lB,{reset:e});case"running":return a(cB,{
reset:e});default:return a(uB,{reset:e})}}s(pB,"body");function fB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Kd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}s(fB,"footer");var mB={running:"Resetting hermretro",done:"hermretro is reset"};function Nd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ht,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(gt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ut,{children:a(
pt,{children:n?"The reset stopped":mB[e.phase]??"Factory reset hermretro"})}),pB(e),a(Pt,{className:"cs-rst-foot",children:fB(e)})]})})}s(Nd,"ResetDialog");var hB="No studio profile",gB="Not made by hermretro";async function Zf(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>rt(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(Zf,"profileOn");async function uk(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(rt),
i=[...new Set([Be,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Zf(l,e);if(c)try{let d=await an(c,$t,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(uk,"\
statusOn");async function pk(e){let t;try{t=await an(e,Gd,{},12e4)}catch(n){throw Ae(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(pk,"readPlan");async function bB(){let e=$a({route:null}),t=Vf(),n=await uk(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Be?o:await Zf(Be,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await pk(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let A=await uk(e,t,[Be]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=A,d=o,u=await pk(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Zf(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let x=g?await an(g,Gd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,b=c?null:p?gB:hB,y=!!h?.linked||h?.profile===
Be;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:b,profile:b??(y?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof F.deleteProfile!="function"?"Update Hermes to delete it":x?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(bB,"readContext");
function Bd(e){let t=Ge(),[n,r]=K(()=>{let A=ak(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[o,i]=K(Cd),[l,c]=K(!1),[d,u]=K(""),p=n.context??null,h=Yf(p?.parts),m=ik(o,p?.locked,h);I(()=>{
if(n.phase!=="loading")return;let A=!0;return bB().then(v=>A&&r({phase:"choose",context:v}),v=>A&&r({phase:"failed",error:String(v?.message??v)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&an(A,$t,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(S=>({...S,version:v.plugin.version})),()=>{})},[g]);let x=s(async()=>{
let A=Qf(m.choices);r(S=>({...S,phase:"running",steps:A,step:0})),yn(!0);let v;try{v=await lk({ctx:e,choices:m.choices,...p,onStep:s(S=>r(k=>({...k,step:S})),"onStep")})}finally{yn(!1),m.choices.toolchain===
"delete"&&(al(),t.resetQueries({queryKey:Ko}))}r(S=>({...S,phase:"done",summary:v}))},"run"),b=s(()=>{n.phase!=="running"&&(Jf(e),i(Cd),u(""),r({phase:"closed"}))},"close"),y=s(async()=>{c(!0);try{let A=n.
summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(A&&$a({route:null})!==A||v&&Vf()!==v)throw new Error("Hermes is on another connection now.");await F.restartGateway()!==!1&&(Jf(
e),await Hi())}catch(A){F.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.
notes,typed:d,type:u,choose:s((A,v)=>{u(""),i(S=>({...S,[A]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Cd).map(A=>[A,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loadin\
g"}),"open"),confirm:s(()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(A=>({...A,phase:"choose"}))},"back"),close:b,run:s(()=>{x()},"run"),canRestart:typeof F.restartGateway=="functi\
on",restarting:l,restart:s(()=>{y()},"restart")}}s(Bd,"useReset");function fk({ctx:e}){let t=Bd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Ed}),a(op,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(im,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Nd,{reset:t})]})}s(fk,"SettingsPage");var mk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var hk={hermes:mk};var bk="background",Rd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],gk=he(null);function xB(e){let t=Qe(e,bk);return Rd.some(n=>n.id===t)?t:Rd[0].id}s(xB,"storedLook");function Pd(e){
let t=oe(gk)??xB(e),n=Me(r=>{e.storage.set(bk,r),gk.set(r)},[]);return[t,n]}s(Pd,"useLook");var Md=new Map(Sd.map(e=>[e.id,e]));function yB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(m=>m.nodeType===1&&(m.matches?.(l)||m.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}s(yB,"browserEnv");function xk({background:e,shown:t}){let n=D(null);return ue(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:yB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(xk,"BackgroundSlot");var wB=1230;function yk({id:e}){let t=D(null),[n,r]=K(0);return ue(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/wB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(xk,{background:Md.get(e),shown:!0})})})}s(yk,"BackgroundPreview");function wk({ctx:e}){let[t]=Pd(e),[n,r]=K(Nu),o=t==="blank"?null:n,[i,l]=K([]);ue(
()=>{let d=s(()=>r(Nu()),"update");return d(),xg(d)},[]),o&&!Md.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Md.has(o)&&!i.includes(o)?[...i,
o]:i;return ue(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(xk,{background:Md.get(d),shown:d===o},d))}s(wk,"BackgroundLayer");var vB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Ha({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(Ha,"row");function un({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Ha({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(un,"choiceR\
ow");function Ya({on:e,set:t,...n}){return un({...n,choices:vB,current:e,choose:t})}s(Ya,"toggleRow");function Rt({run:e,...t}){return{...Ha(t),open:e??null}}s(Rt,"actionRow");function go({screen:e,...t}){
return{...Ha(t),screen:e}}s(go,"screenRow");function kn(e){return Ha(e)}s(kn,"infoRow");function vk({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?un(
{...c,choices:o,current:i,choose:l}):{};return{...Ha(c),title:n,picked:e,pick:t,verb:r,change:d}}s(vk,"itemRow");function bo({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=Ge(),d=i?.[t],u=s(async p=>{let h=await we(el,{key:t,value:p}).catch(m=>({ok:!1,error:Ve(m,"change this sett\
ing")}));if(!h?.ok){F.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:en})},"set");return r?
Ya({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?kn({id:t,label:n,gap:o}):Ya({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(bo,"useHermesSetting");var kB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function AB(e){let t=sr(e)?[]:ir(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Bo("")},...t]}s(AB,"efforts");function SB({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=yl(e),l=r.flatMap(c=>c.models.map(d=>vk({id:`${c.slug}:${d}`,label:ys(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(SB,"useModelRows");var EB={title:"Model",useRows:SB};function CB({ctx:e,studio:t}){let[n,r]=au(),o=yl(e),i=bo({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[un({id:"start",label:"Start with",choices:kB,current:n,choose:r}),go({id:"model",label:"Model",value:o.pick.model?ys(o.pick.
model):"",screen:EB}),o.effortOpen?un({id:"effort",label:"Effort",choices:AB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):kn({id:"effort",label:"Effort"}),o.fastOffered&&Ya({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(CB,"useGameRows");var kk={id:"game",label:"Game",useRows:CB};var tm="HermRetro Recorder",KB="https://github.com/HermRetro/hermretro-recorder",Ak={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},em={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Sk(){let[e,t]=K(null),[n,r]=K(!1),[o,i]=K(null),l=D(null),
c=D(!1);async function d(u,p){let h=l.current;if(!(c.current||!h)){c.current=!0,r(!0);try{let m=await tt(h,Vm,{action:u,reviewed:p},18e4);if(h!==l.current)return;t(m.plan),u==="prepare"?i(m.plan):u===
"verify"&&["installed","update"].includes(m.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(m){h===l.current&&Je(h)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:m.message}))}finally{c.current=!1,h===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),I(()=>{let u=ct();if(!u){t({state:"unreleased"});return}return l.current={owner:Ce(),revision:ot.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Sk,"useRecorder");function NB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Sk(),[l,c]=K(!1),d=t?.release&&em[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{c(x),o("prepare")},"ask"),h=l?"Uninstall":r&&em[r.state],m=l?r?.installed:r?.release,g=h&&m&&a(
zo,{title:`${h} ${tm} ${m.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":h,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&kn({id:"\
version",label:"Version",value:u}),kn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),kn({id:"status",label:"Status",value:Ak[t?.state]??"…"}),d&&Rt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Rt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Rt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Rt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(KB)},"run")})],dialog:g}}s(NB,"useRecorderRows");var BB={title:tm,useRows:NB};function RB(){let{plan:e}=Sk(),t=e?.release&&em[e.state]||
Ak[e?.state]||"…";return{rows:[go({id:"recorder",label:tm,value:t,screen:BB})]}}s(RB,"useRows");var Ek={id:"external",label:"External",useRows:RB};var PB=["loading","choose","confirm"];function nm(e){I(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(nm,"useNotifyError");function MB(){let e=jo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&Je(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=oa(n?t:null);nm(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>kn({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let h=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(kn({id:"providers",label:"Connected providers",value:h}))}return{start:u.length,
rows:[...u,Rt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),Rt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(MB,"useProvidersRows");var TB={title:"Provider\
s",useRows:MB};function _B(){let e=jo({checks:!1});return nm(e.error),{rows:[],below:a(na,{binding:e.binding.current})}}s(_B,"useImageRows");var IB={title:"Image generation",useRows:_B};function DB({reset:e}){
let t=s(()=>Kd(e)&&e.run(),"go");return a(zo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Kd(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(DB,"TypeReset");function OB({studio:e,back:t}){let{reset:n}=e,r=D(n),o=D(!1);
return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>PB.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>un({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Xf,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),Rt({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),Rt({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(DB,{reset:n})}}s(OB,"useResetRows");var GB={title:"Re\
set",useRows:OB};function LB({removal:e}){return a(zo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:jl})})}s(LB,"RemoveDialog");function FB({studio:e}){let t=jo({checks:!1}),n=D(null),r=ql({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return nm(t.error),{rows:[bo({studio:e,setting:"auto_update",
label:"Auto update"}),kn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&go({id:"providers",label:"Model providers",gap:!0,screen:TB}),i&&go({id:"images",label:"Image generation",
screen:IB}),Rt({id:"tools",label:"Game tools",value:l?"Repair":o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),hr(o)&&Rt({id:"profile",label:"Studio p\
rofile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Rt({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),go({id:"reset",label:"\
Factory reset",tone:"danger",gap:!0,screen:GB})],dialog:r.state==="confirm"&&a(LB,{removal:r})}}s(FB,"useStudioRows");var Ck={id:"studio",label:"Studio",useRows:FB};var zB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],UB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],jB=jr.map(e=>({id:e,label:Sl(e)}));async function qB(e){let t=await Tt(Xm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await on(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(qB,"openSkinsFolder");function WB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(WB,"SkinArt");function $B({ctx:e,studio:t}){let[n,r]=Gi(e),o=ke({queryKey:[q,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(On,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=rn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[un({id:"view",label:"View",choices:zB,current:n.view,choose:s(d=>r({view:d}),"choose")}),un({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),un({id:"scale",label:"Scale",choices:jB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),un({id:"panel",label:"Playtest panel",choices:UB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),Rt({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{qB(e)},"run")})],beside:a(WB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s($B,"usePlayerRows");var HB={id:"player",label:"Player",useRows:$B};function YB({ctx:e}){let[t,n]=Pd(e);return{rows:[un({id:"background",label:"Background",choices:Rd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(yk,{id:t},t)})}}s(YB,"useLookRows");var VB={id:"look",label:"Look",useRows:YB};function QB({ctx:e,studio:t}){
let n=t.deviceSetup,r=ta(t.status?.deps?.device_cli);return{rows:[bo({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),Rt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),Rt({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(gn.quickstart)},"run")})],dialog:n.dialog}}s(QB,"useChromaticRows");var JB={id:"chromat\
ic",label:"Chromatic",useRows:QB};function XB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[bo({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),bo({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}s(XB,"useLabsRows");var ZB={id:"labs",label:"Labs",useRows:XB},Kk=[kk,HB,VB,JB,Ek,Ck,ZB];var eR=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Bk(e,t=!1,n=!1){return eR.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(Bk,"footHints");function tR({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(tR,"Value");var Nk=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Rk({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=D(
null);return ue(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Nk(["Enter"," "]),onKeyUp:c===
t?void 0:Nk([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(tR,{row:l})]},l.id)])})}s(Rk,"OptionRows");var Td=-1;function nR(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(nR,"nextTab");function rR({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:h,onRun:m,onHover:g,onLeave:x}){let{rows:b,beside:y,below:A,dialog:v,start:S=0}=e.useRows({ctx:t,studio:n,back:p}),k=b.filter(Boolean).map((R,U)=>{let T=R.screen?()=>h(R.screen):R.open,P=R.change&&
(M=>{N(U),R.change(M)});return{...R,change:P,open:T&&(()=>{N(U),T(),m()})}}),w=u?o:o==null?S:Math.max(0,k.findIndex(R=>R.id===o)),C=k[w],N=s(R=>{i(u?R:k[R]?.id),c(!0)},"point"),E=s(R=>Math.max(u?Td:0,
Math.min(k.length-1,w+R)),"next"),B=s(R=>E(R)!==w&&N(E(R)),"move");return d.current=(R,U)=>{if(R==="Escape")p();else if(l)if(R==="ArrowUp")B(-1);else if(R==="ArrowDown")B(1);else if(R==="ArrowLeft"||R===
"ArrowRight"){let T=R==="ArrowLeft"?-1:1;w===Td?u(T):C?.change?.(T)}else if(R==="Enter"&&U)(C?.pick??C?.open)?.();else return!1;else return R==="ArrowUp"||R==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(Rk,{at:l?w:null,onHover:s((R,U)=>{N(R),g(U)},"onHover"),onLeave:s(
R=>{c(!1),x(R)},"onLeave"),onPoint:N,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:Bk(k,!!u,!l).map(([R,U])=>f("span",{children:[a("kbd",{children:R}),
U]},U))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(R=>R.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(rR,"OptionsBody");function oR({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(oR,"Title");function Pk({ctx:e,studio:t,
onClose:n,tabs:r=Kk}){let[o,i]=K(r[0].id),[l,c]=K(0),[{screens:d,lit:u},p]=K({screens:[],lit:!1}),h=D(null),m=D(null),g=D(!1),x=D(!1),b=D(null),y=r.find(E=>E.id===o),A=d.at(-1);I(()=>{let E=h.current,
B=E.ownerDocument,R=B.activeElement,U=new B.defaultView.MutationObserver(()=>{let T=B.activeElement;(T===B.body||E.contains(T)&&T.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return U.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{U.disconnect(),R?.focus?.({preventScroll:!0})}},[]),I(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((E,B)=>{i(E),c(B),S(!1),h.current?.focus?.({preventScroll:!0})},"pick"),S=s(E=>p(B=>({...B,lit:E})),"setLit"),k=s(E=>p(B=>({...B,screens:E(B.screens)})),"setScreens"),w=s(E=>{let B=!g.
current;p(R=>{let U=E(R.screens);return U===R.screens?R:{screens:U,lit:B}})},"turn"),C=A?{at:A.at,onBack:s(()=>w(E=>E.at(-1)?.key===A.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(B=>[...B.slice(0,-1),{
...B.at(-1),at:E}]),"setAt"),view:A}:{at:l,onBack:n,onTab:s(E=>v(nR(r,o,E),Td),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{b.current=x.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,x.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&m.current?.(E.key,E.target===E.currentTarget)&&(S(!0),E.preventDefault(),E.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||Xu(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
a(oR,{screens:d}),a(rR,{...C,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===Td?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",
{"aria-selected":E.id===o,onClick:s(()=>v(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,keys:m,lit:u,onHover:s(E=>{let B=h.current?.querySelector("button:focus");B&&!E.contains(
B)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:s(E=>{let B=E.ownerDocument.activeElement;B===b.current&&E.contains(B)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>w(B=>[...B,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:S,studio:t},A?d.map(E=>E.title).join("/"):o)]})})}s(Pk,"OptionsMenu");function Mk({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(Mk,"SettingsButton");function rm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=D(null);return I(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=u.current?.getBoundingClientRect();p&&p.left<h.left?u.current.scrollLeft-=h.left-p.left:p&&p.right>h.right&&(u.current.scrollLeft+=p.right-h.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Mt,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:h,Badge:m})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[h,m?a(m,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f(
"span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(Lu,{update:c}):null,!i&&a(Mk,{onToggle:o.toggle,open:!!o.menu})]}),o?.menu]})}
s(rm,"StudioNav");function Tk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(et,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(et,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Cn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ae(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ae(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Cn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(ms),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(jh,{command:gm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(Tk,"NotRunning");function sR(e,t){let n=Qe(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(sR,"storedTab");function iR({page:e,shell:t}){let[n,r]=K(()=>sR(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Re(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(iR,"TabbedPage");function om({page:e,shell:t}){return Array.isArray(e.tabs)?a(iR,{page:e,shell:t}):a(e.Page,{shell:t})}
s(om,"PageView");var aR=["failed","running","done"];function _k({reset:e}){return aR.includes(e.phase)&&[a("style",{children:Ed},"style"),a(Nd,{reset:e},"dialog")]}s(_k,"ResetRun");var Ik=s(e=>[en[1],Ko[1]].includes(e.queryKey[1]),"backendQuery");async function Dk(e,t,n){if(!n())return;let r=Ce(),o=th({rescan:!0}),i=s(()=>at()===o,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:Ik,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&Zt(r,c.route,
d)&&cl(r,c),"routeCurrent");e.prefetchQuery(jd(l.data)),ku(e,c,u)}e.invalidateQueries({queryKey:[q],predicate:s(c=>!Ik(c)&&c.queryKey[1]!=="player","predicate")})}}s(Dk,"refreshStudio");function sm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?du():null}}s(sm,"pageVisit");function Ok({ctx:e}){let[t,n]=K({fast:!0,
pollDoctor:!1}),r=sp(e),o=r.workspace,i=tu(o,r.awaiting),l=de(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=mh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ts.Provider,{value:c.backend==="ok",children:a(ul.Provider,{value:c.canOpenPlayer,children:a(lR,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(Ok,"StudioPage");function lR({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=Ge(),[l,c]=K(()=>{let Ke=Qe(e,"page","build");return sm(qf(Ke)?Ke:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:h,gateway:m,isCurrentGateway:g,status:x,statusKey:b}=n,y=x.isFetching||h.isFetching,A=u==="ok",v=lp({backend:u,doctor:h,status:x}),S=at(),k=A?x.data.via_profile??null:null,w=A?!k&&
!!x.data.profile?.is_studio:null;ue(()=>{w!==null&&rh(S,w)},[S,w]);let C=D(null);(C.current===null||x.data&&!x.isFetching)&&(C.current=a1(x.data));let N=ok(C.current),E=N.find(Ke=>Ke.id===d)??N[0],B=E.
id,R=de(()=>B===d&&l.workspace===t.workspace?l:sm(B,l.visit+1,t.workspace),[B,d,l,t.workspace]);ue(()=>{A&&R!==l&&c(Ke=>Ke===l?R:Ke)},[A,R,l]);let{buildSelection:U,buildPending:T,buildPlayer:P,visit:M}=R,
L=Me(Ke=>{c(Xe=>Xe.page==="build"&&Xe.visit===M?Ke(Xe):Xe)},[M]),z=Me(Ke=>{L(Xe=>Xe.buildSelection===Ke?Xe:{...Xe,buildSelection:Ke})},[L]),G=s(Ke=>{L(Xe=>({...Xe,buildPending:Ke(Xe.buildPending)}))},
"changeBuildPending"),W=!!x.data?.hardware_enabled,H=A&&(!!(h.data||h.verified)||h.isError),[V,se]=K(null),Q=D(null),$=!!V&&V.session===o.data?.session&&V.installation===o.data.installation&&V.owner===
o.binding?.owner&&V.revision===o.binding.revision,ie=qo(o.data)&&(!o.buildReady||$)||$&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";I(()=>{V&&(!$||!ie)&&se(null)},[V,$,ie]);
let re=ie||o.state!=="ready"&&!o.buildReady&&!o.reconciling,ee=$?"emulator":"build",Se=v.find(Ke=>Ke.id==="toolchain"),ae=A&&Se?.state==="todo",_=o.state==="ready"&&A,J=np({ctx:e,enabled:_,polling:_&&
ae}),te=Ju({ctx:e,installing:J.starting||J.busy,installError:J.updateBlock,confirmInstallIdle:J.confirmIdle,maintain:o.request,running:_,status:x}),fe=Ro(A?Tt:null);dp({doctor:h,install:J,setPolling:r,
studioActive:_,toolchainStep:Se});let ye=s((Ke,Xe=null)=>{if(!N.some(Or=>Or.id===Ke))return;let yo=s(()=>{c(Or=>Ke===Or.page&&Xe===null?Or:sm(Ke,Or.visit+1,t.workspace,Xe)),Re(e,"page",Ke)},"visitPage");
P&&(Ke!==d||Xe!==null)?P.leave(yo):yo()},"go"),_e=D(ye);_e.current=ye,I(()=>hh((Ke,Xe)=>_e.current(Ke,Xe)),[]);let pe=D(null);ue(()=>{if(!o.arrived)return;let Ke="buildHandoff:"+o.data.installation,Xe=o.
data.session;pe.current===Ke+Xe||Qe(e,Ke)===Xe||(pe.current=Ke+Xe,Re(e,$r(t,"buildSelected"),"new"),Re(e,Ke,Xe),_e.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let Ie=s(
()=>Dk(i,x,g),"refresh"),ce=lu({backend:u,canOpenPlayer:p,status:x,statusKey:b,page:B,buildPlayer:P}),{pageLive:le,frameRef:je,readMetadata:st,retainingBuild:$e,actionsReady:Ue,canUseBackend:ne,canHandoff:be,
canMovePlayer:De}=ce,[Pe,Oe]=K(!1),Y=String(oe(mn).id),ge=!re&&Pe,me=Bd(e),lt=Jr(e,{options:!0,softwareOnly:!0,visible:ge}),ve=Cu({...ce,returning:o.returning,canOpenPlayer:p,ctx:e,gated:re,go:ye,isCurrentGateway:g,
optionsOpen:Pe,page:B,running:A}),At=$e||!A&&ve.playerVisible,it={ambientStudio:!!w,draftFocus:Q,preparing:ie?o.data:null,setupModel:o.setupModel,ctx:ie||B==="build"?t:e,page:B,go:ye,refresh:Ie,refreshing:y,
backend:u,doctor:h,gateway:m,status:x,viaProfile:k,install:J,pluginUpdate:te,hardwareOn:W,buildSelection:U,buildPending:T,buildPlayer:P,retainingBuild:$e,changeBuildPending:G,selectBuild:z,games:ve.shelf,
gameList:ve.gameList,libraryError:ve.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:ve.play,player:{game:ve.game,gameError:ve.gameError,query:ve.player,
focused:ve.bridge.focused,rebuilt:ve.rebuilt,capturesOpen:ve.capturesOpen,ask:ve.ask,fullScreen:s(()=>{ve.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>ve.setDismissed(
ve.currentBuild),"later"),reload:s(()=>ve.setEmu(Ke=>({id:ve.game.id,reload:Ke.reload+1})),"reload"),refresh:s(()=>{Ie(),ve.setEmu(Ke=>({id:Ke.id,reload:Ke.reload+1}))},"refresh"),toggleCaptures:s(()=>ve.
setCapturesOpen(Ke=>!Ke),"toggleCaptures")}},mt=!re&&(A||At),He=de(()=>({key:ce.playerTarget,actionsReady:Ue,canUseBackend:ne}),[ce.playerTarget,Ue,ne]),Ct=A?null:a(Tk,{backend:u,gateway:m,onRefresh:Ie,
refreshing:y,status:x},"off"),pn=mt?a(ur.Provider,{value:He,children:a(om,{page:E,shell:it},B==="build"?B+t.workspace:B)},"page"):ie?$?a(Zu,{flow:o,ctx:e},o.data.session):a(om,{page:qf("build"),shell:it},
"draft"):re?a(rp,{flow:o,ctx:e},"first-run"):Ct,An=ie?$?"flush":"build":re?"cs-fr-pad":mt?E.pad??null:null,xo=_&&H&&!re?v.find(Ke=>!Ke.complete):null,fi=mt&&E.OverPlayer?a(E.OverPlayer,{shell:it},"ove\
r"):null,mi=ve.showPlayerStage||ve.frameKey?le?a(Nn,{ctx:e,frameKey:ve.frameKey,frameRef:je,game:ve.game,gameError:ve.gameError,onLoad:ve.onFrameLoad,player:ve.player,ready:ve.bridge.frame.ready,stageRef:ve.
stageRef,visible:ve.playerVisible,over:fi},"player"):ve.onEmulator?a(dr,{onBring:s(()=>_t("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(dm,{className:`h-full cs-stud\
io-scroll${ge?" cs-opt-lock":""}`,style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":ie?ee:B,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?
"hidden":void 0,"--cs-hermes":`url("${hk.hermes}")`,"--cs-cart":fe?`url("${fe.cart}")`:void 0},children:[a(nd,{},"style"),!re&&a(Wu,{update:te},"update-card"),!re&&a($u,{update:te},"update-dialog"),a(
_k,{reset:me},"reset-run"),ie?a(rm,{pages:N.filter(Ke=>["build","games","emulator"].includes(Ke.id)),nav:{page:ee},progress:a(Ll,{flow:o,onBuild:$?()=>se(null):null},o.data.operation),onGo:s(Ke=>se(Ke===
"emulator"?{session:o.data.session,installation:o.data.installation,owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):re?null:a(rm,{nav:{page:B,playing:!!(mi&&ve.game&&ve.
player.data?.url)},onGo:s(Ke=>{Oe(!1),ye(Ke)},"onGo"),onRefresh:Ie,progress:o.buildReady?a(Ll,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Pe&&h.verified&&h.refetch(),Oe(Ke=>!Ke)},"toggle"),
menu:Pe?a(Pk,{ctx:t,onClose:s(()=>Oe(!1),"onClose"),studio:{games:ve.gameList,read:st,ready:Ue,scope:ce.metadataScope,status:x.data,statusKey:b,reset:me,deviceSetup:lt}},Y):null},pages:N,update:te,viaProfile:k},
"nav"),f("div",{className:An?`cs-pad ${An}`:"cs-pad",inert:ge||void 0,children:[a(wk,{ctx:e},"background"),xo?a(cp,{step:xo},"repair"):null,pn,re?null:mi,!re&&An&&be&&ve.selected&&E.BelowPlayer?a(E.BelowPlayer,
{shell:it,canMovePlayer:De},"side"):null,!re&&At?Ct:null,An?null:a(qh,{ctx:e},"foot")]},"pad")]})})}s(lR,"StudioContents");var Ese={id:q,name:"hermretro",register(e){fh(e),sk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(fk,{ctx:e}),"render")}),e.registerMany([{id:"page",area:lm,data:{
path:fs},render:s(()=>a(Ok,{ctx:e}),"render")},{id:"nav",area:pm,order:60,data:{codicon:"game",label:"HermRetro",path:fs}},{id:"open",area:am,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(fs),"run")}}])}};export{Ese as default};
