/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 939d23c18960d1e562c498a32ebb33697fb922f88b77695aab96356543f22e57
 * body: sha256 9f3660a82c05d9093fd33d5560ff0410c5f05845371855322c3bbba54183d307
 */
var Nk=Object.defineProperty;var o=(e,t)=>Nk(e,"name",{value:t,configurable:!0});import{atom as he,Button as U,Codicon as D,CopyButton as Zo,Dialog as ct,DialogContent as dt,DialogFooter as zt,DialogHeader as ot,DialogTitle as st,host as O,Input as Ca,ListRow as fm,MessageTextContent as ii,
PALETTE_AREA as hm,randomUuid as Yn,ROUTES_AREA as gm,SandboxedFrame as bm,ScrollArea as xm,SegmentedControl as ym,SIDEBAR_NAV_AREA as wm,Tip as Et,ToolsetConfigPanel as vm,useQuery as ke,useQueryClient as je,
useTheme as km,useValue as ie}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as N2,memo as Sr,useCallback as Me,useContext as He,useEffect as I,useId as Ka,useLayoutEffect as fe,useMemo as de,
useRef as L,useState as N,useSyncExternalStore as Am}from"react";import{Fragment as Ve,jsx as a,jsxs as m}from"react/jsx-runtime";var W="hermretro",es="/hermretro",wt="demo",ho={id:wt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ee="hermretro",Sm=`hermes plugins enable ${W}`,ts=`/settings?tab=plugins&agent=${W}&profi\
le=${Ee}`,ns=`/capabilities?tab=plugins&plugin=${W}`,Se="HermRetro";function Er(e="accounts",t=Ee,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Er,"providerSettings");function Bk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(Bk,"createEv\
ents");var ai=Bk(),rs=o((e,t)=>ai.on(e,t),"on"),Qn=o((e,t)=>ai.emit(e,t),"emit");function Kn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(Kn,"createRegistration");var be=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
plugin.${W}.benchmark_batch_delete`,benchmark_compare:`plugin.${W}.benchmark_compare`,benchmark_cover:`plugin.${W}.benchmark_cover`,benchmark_export:`plugin.${W}.benchmark_export`,benchmark_keep:`plug\
in.${W}.benchmark_keep`,benchmark_lineup_delete:`plugin.${W}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${W}.benchmark_lineup_save`,benchmark_play:`plugin.${W}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${W}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${W}.benchmark_prompt_save`,benchmark_rate:`plugin.${W}.benchmark_rate`,benchmark_run:`plugin.${W}.benchmark_run`,benchmark_run_start:`\
plugin.${W}.benchmark_run_start`,benchmark_run_stop:`plugin.${W}.benchmark_run_stop`,benchmark_runs:`plugin.${W}.benchmark_runs`,benchmark_setup_save:`plugin.${W}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${W}.benchmark_timeline`,benchmark_transcript:`plugin.${W}.benchmark_transcript`,build:`plugin.${W}.build`,build_restore:`plugin.${W}.build_restore`,builds:`plugin.${W}.builds`,capture_image:`p\
lugin.${W}.capture_image`,captures:`plugin.${W}.captures`,device_install:`plugin.${W}.device_install`,doctor:`plugin.${W}.doctor`,first_run:`plugin.${W}.first_run`,game_build_status:`plugin.${W}.game_\
build_status`,game_check_updates:`plugin.${W}.game_check_updates`,game_contributions:`plugin.${W}.game_contributions`,game_delete:`plugin.${W}.game_delete`,game_go_back:`plugin.${W}.game_go_back`,game_image:`\
plugin.${W}.game_image`,game_inspect:`plugin.${W}.game_inspect`,game_install:`plugin.${W}.game_install`,game_jobs:`plugin.${W}.game_jobs`,game_share:`plugin.${W}.game_share`,game_share_setup:`plugin.${W}\
.game_share_setup`,game_thumb:`plugin.${W}.game_thumb`,game_update:`plugin.${W}.game_update`,game_updates:`plugin.${W}.game_updates`,games:`plugin.${W}.games`,install:`plugin.${W}.install`,page_art:`p\
lugin.${W}.page_art`,player:`plugin.${W}.player`,plugin_setting:`plugin.${W}.plugin_setting`,presentations:`plugin.${W}.presentations`,releases:`plugin.${W}.releases`,remove_tools:`plugin.${W}.remove_\
tools`,reset:`plugin.${W}.reset`,reset_plan:`plugin.${W}.reset_plan`,skins_folder:`plugin.${W}.skins_folder`,status:`plugin.${W}.status`,studio_profile:`plugin.${W}.studio_profile`}),Em=be.asset,Cm=be.
asset_info,Km=be.asset_restore,Nm=be.assets,Bm=be.benchmark,Rm=be.benchmark_batch_delete,Mm=be.benchmark_compare,Pm=be.benchmark_cover,Tm=be.benchmark_export,_m=be.benchmark_keep,Im=be.benchmark_lineup_delete,
Dm=be.benchmark_lineup_save,Om=be.benchmark_play,Gm=be.benchmark_prompt_delete,Lm=be.benchmark_prompt_save,Fm=be.benchmark_rate,zm=be.benchmark_run,Na=be.benchmark_run_start,jm=be.benchmark_run_stop,Um=be.
benchmark_runs,Wm=be.benchmark_setup_save,qm=be.benchmark_timeline,md=be.benchmark_transcript,$m=be.build,Hm=be.build_restore,Ym=be.builds,Qm=be.capture_image,Vm=be.captures,Jm=be.device_install,li=be.
doctor,Vn=be.first_run,Xm=be.game_build_status,Zm=be.game_check_updates,go=be.game_contributions,ci=be.game_delete,ef=be.game_go_back,tf=be.game_image,Jn=be.game_inspect,di=be.game_install,nf=be.game_jobs,
pi=be.game_share,cn=be.game_share_setup,rf=be.game_thumb,fd=be.game_update,I2=be.game_updates,of=be.games,Xn=be.install,sf=be.page_art,dn=be.player,af=be.plugin_setting,Ba=be.presentations,lf=be.releases,
ui=be.remove_tools,cf=be.reset,hd=be.reset_plan,df=be.skins_folder,Rt=be.status,Ra=be.studio_profile;var Rk=Kn(),bo,Mk=0,Ma,gt=he(0),xo=he(0),os=new Map,Zn=new Map;function pf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(pf,"newDiscovery");function ss(){try{
return O.state.profile?.get?.()??null}catch{return null}}o(ss,"activeProfile");var jt=o(()=>O.activeConnectionId?.()??O.state.connectionId?.get()??null,"ambientConnection");function _e(){let e=jt(),t=ss();
if(bo?.connectionId!==e||bo?.profile!==t){let n=bo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?os.set(n.key,s):os.delete(n.key)}bo=
{connectionId:e,profile:t,key:r,id:++Mk,stamp:Symbol(),discovery:pf(os.get(r))},n&&Ma?.(n)}return bo}o(_e,"routingVisit");var is={get:_e,listen(e){let t=O.state.connectionId?.listen?.(e),n=O.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function uf(e,t){Ma=t;let n=Rk(e,()=>{let r=bo;bo=void 0,Ma=void 0,os.clear();for(let{pending:s}of Zn.values())for(let i of s)i();Zn.clear(),r&&t(r)});n.add(O.state.
connectionId?.listen?.(_e)),n.add(O.state.profile?.listen?.(_e))}o(uf,"watchRouting");var it=o(()=>_e().discovery,"currentRouting");function mf({owner:e=_e(),rescan:t=!1}={}){if(e!==_e())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=pf(null,t?0:r,n),Ma?.(e),e.discovery}o(mf,"forgetRoute");var gd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Pa=o((e,t)=>gd(t?.connectionId??
e.connectionId,Ze(t)??e.profile),"targetRouteKey"),Ta=o((e,t)=>(Zn.get(e)?.deletedAt??0)>t,"deletedAfter"),Bn=o((e,t,n=0)=>!Ta(Pa(e,t),n),"routeStillPresent");async function mi(e,t,n={},r,s=gt.get()){
let i=Pa(e,t),l=o(()=>!Ta(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Zn.get(i)??{deletedAt:0,pending:new Set};Zn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h={...n,sync:!1},f=t?O.requestProfile(t,Rt,h,r):O.request(Rt,h,r);u=await Promise.race([f,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Zn.
get(i)===c&&Zn.delete(i)}return{data:u,stillPresent:l,revision:s}}o(mi,"readRouteStatus");function ff(e,t){let n=_e(),r=gd(t?.connectionId??e.connectionId,Ze(t)??Ee),s=Zn.get(r)??{deletedAt:0,pending:new Set};
s.deletedAt=gt.get()+1,Zn.set(r,s);let i=o((c,d)=>c?.route&&gd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of os)i(d)&&os.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.
selection=null),l.scannedAt=0;for(let c of s.pending)c();gt.set(s.deletedAt)}o(ff,"forgetDeletedStudio");var Nn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermr\
etro profile is not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function hf(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,xo.set(xo.get()+1))}o(hf,"setAmbientS\
tudio");function pt(){let{selection:e,ambientStudio:t}=it();return e?.profile===Ee?e:t||ss()===Ee?{route:null,profile:null}:null}o(pt,"studioTarget");var er=o(()=>pt()?.route?.connectionId??jt(),"stud\
ioConnection"),gf=3e4;function Ze(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(Ze,"routeProfile");async function Pk(e,t){if(typeof O.profileRoutes!="function"||typeof O.requestProfile!=
"function")return[];let n=await O.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(Ze(s)===Ee)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(Pk,"profileRoutes");async function*bf(e,t,n){let r=gt.get(),s=new Set;for(;t();){let i=gt.get(),l=await Pk(e,t),c=n?l.filter(d=>Ze(d)===Ee):l.filter(d=>(d?.profile??Ze(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=Pa(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await mi(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:Ze(d),stillPresent:h,revision:r})}catch{}if(n&&!Ta(p,r))return}}if(!c.some(d=>Ta(Pa(e,d),i)))return}}o(bf,"probeRoutes");async function bd(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=bd(e),"resume")}}o(bd,"nextCandidate");function xf(e,t){return bd(bf(e,t,!1))}o(xf,"findRoute");function yf(e,t){return bd(
bf(e,t,!0))}o(yf,"readStudioRoute");var _a=he(0),Ia=o(()=>_a.set(_a.get()+1),"toolsChanged"),yo=15e4;function Da(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||Ze(e.route)===Ee))}o(Da,"verifiedStudio");function wf(e){if(!Da(e))return null;let{owner:t,route:n,revision:r,data:s}=e,i=n?Ee:null,l=n?.connectionId??t.connectionId,
c=o(d=>t===_e()&&r===gt.get()&&d===it(),"current");return{key:JSON.stringify([t.id,r,i,l,s.installation,s.session,s.snapshot,s.operation]),operation:s.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:o((d,p)=>n?O.requestProfile(n,d,p):O.request(d,p),"request"),async status(d,p){if(!c(d))return null;let u=await mi(t,n,{sync:!1},void 0,r);if(!p()||!c(d)||!u.stillPresent())
return null;if(!u.data?.ok)return u;if(!u.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let h={route:n,profile:i??t.profile,connectionId:l};
return{...u,data:{...u.data,via_profile:i,doctorTarget:h}}}}}o(wf,"returningStudio");var Fa=Bt(()=>!0);function xe(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(xe,"describeRequestError");var vf=he(
null);function Af(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ss(),connectionId:jt()}}o(Af,"backendTarget");async function xd(e,t,n,r,s=null,i=null){let l=Af(
s,i);return t===Rt?{...await mi(e,s,n,r),profile:i,target:l}:{data:s?await O.requestProfile(s,t,n,r):await O.request(t,n,r),profile:i,target:l}}o(xd,"requestBackend");function Ut(e,t={},n){let r=_e(),
s=r.discovery;return Sf(r,s,()=>it()===s,e,t,n)}o(Ut,"callBackend");function kf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(kf,"keepFallbackProbe");async function Tk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<gf)return;t.scannedAt=Date.now(),kf(t,xf(e,()=>it()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
kf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Tk,"discoverFallback");async function Sf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ee)try{return await xd(e,r,s,i,l.route,l.profile)}catch(d){if(!xe(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await xd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Rt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!xe(d).notLoaded||!n()||!t.selection?.route&&(await Tk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await xd(e,r,s,i,p.route,p.profile)}catch(u){throw xe(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Sf,"callDiscoveredBackend");async function _k(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Sf(e,t,n,Rt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ee){
let p=t.adoption??={first:yf(e,()=>it()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ee&&(t.scan=null,t.selection={route:u.route,profile:Ee}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ee,doctorTarget:Af(u.
route,Ee)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(_k,"fetchStatus");var Rn=[W,"status"],
wo=[W,"doctor"],Ik=Kn(),Oa;function yd(e,t){return!t?.doctorTarget||Bn(e,t.doctorTarget.route,t.routeRevision)}o(yd,"statusTargetPresent");function Ga(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Ga,"statusMatchesSelectio\
n");function Ef(e){uf(e,n=>{Oa?.cancelQueries({queryKey:Rn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Ik(e,()=>{Oa=void 0}).add(gt.listen(()=>{Oa?.invalidateQueries(
{queryKey:Rn,predicate:o(({queryKey:n,state:r})=>!yd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Ef,"startBackend");function La({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(La,"cancelQuery");async function Dk(e,t,n,r){let s=_e();if(s.profile!==t||s.connectionId!==n)return La(e),null;let i=s.discovery,l=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),c=l?.promise,d=o(()=>it()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let p=r?await r.status(i,d):await _k(s,i,d);if(!d()||!p)return null;
if(p.stillPresent())return p.data?.ok?(i.ambientStudio=!(p.data.via_profile??null)&&!!p.data.profile?.is_studio,{...p.data,routeVisit:s.stamp,routeRevision:p.revision}):p.data}return null}o(Dk,"fetchS\
tatusForQuery");async function vo(e,t,n){if(!t())return La(e),null;try{let r=await n();return t()?r:null}finally{t()||La(e)}}o(vo,"fetchWhileCurrent");async function Ok(e,t){if(e?.route)return O.requestProfile(
e.route,li,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return vo(t,()=>e.profile===ss()&&e.connectionId===jt(),()=>O.request(li,{},6e4))}o(Ok,"fetchDoctor");function wd(e,t=ss()){
let n=e?.doctorTarget;return{queryKey:[...wo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Ok(n,r),
"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(wd,"doctorQueryOptions");function Gk(e,t,n,r){let s=o(({
state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),"settled"),i=e.getQueryCache().findAll({queryKey:Rn}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>s(c)-s(l))[0]?.state;return i?.
status==="success"&&i.data?.ok?i.data:void 0}o(Gk,"lastStatus");function Cf({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:s,awaiting:i}){let l=je();I(()=>{Oa=l},[l]);let c=ie(O.state.gateway);
ie(O.state.connectionId??vf),ie(O.state.profile??vf),ie(gt);let d=_e(),{connectionId:p,profile:u}=d,h=ie(O.state.focusedSessionId),f=c==="open",g=o(()=>d===_e(),"isCurrentGateway"),b=[...Rn,h??null,u,
p];s&&b.push(s.key);let x=ke({queryKey:b,queryFn:o(P=>Dk(P,u,p,s),"queryFn"),enabled:n&&f,refetchInterval:o(P=>e?4e3:s&&P.state?.data?.ok&&!P.state.error?yo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:o(
()=>Gk(l,u,p,s),"placeholderData"),retry:!1}),y=x.data,A=!!y?.ok,w=y?.doctorTarget,v=o(()=>g()&&n&&f&&A&&!x.isError&&yd(d,y)&&(!w||Ga(d,w)&&(y.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),C=!!(w&&
yd(d,y)&&(w.route||w.connectionId===p&&w.profile===u)),E=s&&C&&A&&!x.isError&&!y.restart_needed&&y.engine?.present&&y.engine.verified&&y.engine.identity?s.operation:null,k=wd(x.data,u),K=l.getQueryState?.(
k.queryKey),S=K?.status==="error"||K?.data&&(!K.data.ok||K.data.missing_required?.length!==0),B={...ke({...k,enabled:n&&r&&(!E||t||!!S)&&f&&A&&!x.isError&&C,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,
refetchOnWindowFocus:!1}),verified:E},j="checking";return f?i?j="checking":x.isError?j=xe(x.error).notLoaded?"unavailable":"failed":x.data&&!x.data.ok?j="error":A&&(!s||C&&Ga(d,w))&&(j="ok"):j="offlin\
e",{backend:j,canOpenPlayer:v,connected:f,doctor:B,gateway:c,isCurrentGateway:g,status:x,statusKey:b}}o(Cf,"useBackend");async function Ct(e,t={},n){let r=it().selection?.route;return r?O.requestProfile(
r,e,t,n):O.request(e,t,n)}o(Ct,"callStudio");function za(e,t){let n=_e();return r=>n!==_e()||!t()?(La(r),null):Ct(dn,{id:e},3e4)}o(za,"studioPlayerRequest");async function vd(e=Ct,{catalog:t=!1}={}){let n=await e(
of,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}o(vd,"readGamesShelf");async function Ce(e,t={},n,r){
let s=pt();if(!s)throw new Nn;return s.route?r?O.requestProfile(s.route,e,t,n,r):O.requestProfile(s.route,e,t,n):O.request(e,t,n)}o(Ce,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=xe(
e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function Ye(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(Ye,"stored");function Ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ke,"remember");var fi=null;function Kf(e){return fi=e,()=>{fi===e&&(fi=null)}}o(Kf,"lendGo");async function Ad(e,t){try{return await O.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Ad,"insertText");
async function Lk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Ad(t,n))return!0}return!1}o(Lk,"insertWhenMount\
ed");function ja(e,t){return{target:{profile:e?Ee:null,chatRoute:e},canUseBackend:t}}o(ja,"studioChat");var kd=o(()=>O.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Sd(e,t,{
fresh:n=!1,target:r=pt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);O.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Ad(null,t)){kd();return}if(!s())return;
let c=O.state.focusedSessionId.get();if(c&&await Ad(c,t)){kd();return}}if(!s())return;if(typeof O.newChat=="function")try{if(await(i?O.newChat(r.chatRoute??i):O.newChat()),await Lk(e,"new",t,s)){kd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);O.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Sd,"sendPromptToChat");var Mt=o(e=>!!e&&e.id!==wt&&e.source!==!0,"chatless");function Ht(e,t,n=null,r=()=>!0){if(r()){if(t.id===
wt)return n?Sd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Mt(t)){if(n&&Qn("games.chatPromptRequested",{game:t,prompt:n}),fi){fi("build",t.id);return}Ke(e,"page","build")&&Ke(e,"buildSelected",t.id),O.
navigate(es)}}}o(Ht,"openGameChat");var Nf=5e3,Bf="modelCatalogs",Fk=4,Ed=new Map,Cd=null,hi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ua=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Kd=o((e,t)=>Ua(e).find(n=>n?.slug===
t.slug),"rowOf");function Rf(e){Cd=e??null,Ed.clear()}o(Rf,"keepCatalogs");function Mf(){let e=Ye(Cd,Bf);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Mf,"saved");var Pf=o(e=>Ed.get(e)??{providers:Mf().
find(([t])=>t===e)?.[1]},"settledOn");function Tf(e,t){let n=hi(e),r=hi(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Tf,"keepListed");function zk(e,t){let n=Pf(e),r=Ua(t).map(s=>s.total_models>hi(s).length?Tf(Kd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Ed.set(e,{providers:r}),Ke(Cd,Bf,[...Mf().filter(([s])=>s!==e).slice(1-Fk),[e,r]])}o(zk,"settle");var jk=o((e,t)=>Ua(
t).length?{...t,providers:t.providers.map(n=>Tf(Kd(e,n),n))}:t,"keepModels"),Uk=o((e,t)=>Ua(t).some(n=>hi(Kd(e,n)).some(r=>!hi(n).includes(r))),"leavesOut");function Wa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Pf(l),since:null},u=await r(),h=p.since!==null,f=h&&c-p.
since<Nf;return h&&!f&&!Uk(p.first,u)?(s?.promise===i&&zk(l,u),{answer:u,source:l,since:null}):{answer:jk(p.answer,u),latest:u,source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),
refetchInterval:o(s=>s.state.status==="success"&&s.state.data.since!==null?Nf:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Wa,"catalogRead");var Pt=he(null),qa=new Set,gi=new Map;function $a(e,t=()=>{}){let n=[...qa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o($a,"afterSaves");var Kt=o((e,t=()=>{})=>{if(Pt.get()!==e&&!gi.has(e)){let n=o(s=>()=>{gi.delete(e),s()},
"settled"),r=$a(n(()=>Pt.set(e)),n(t));r&&gi.set(e,r)}},"claimLive"),nn=o(e=>{gi.get(e)?.(),gi.delete(e),Pt.get()===e&&Pt.set(null)},"releaseLive"),as=o((e,t)=>Pt.get()===e?$a(t):t(),"leaveLive");var ls=he({});function _f({gameId:e,...t}){ls.set({...ls.get(),[e]:t})}o(_f,"notePresented");function If(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ce(
Ba,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(xe(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:ls.get(),since:n,
capture:s,startedChat:e}}o(If,"selectionState");async function Nd(e,t){let n=If(e,t);return await n.capture(),n}o(Nd,"playerSelection");function Df(){let e=he(If()),t=he(null),n=null,r=o(i=>as(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Nd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Df,"createBuildPlayerVisit");var Of=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
ting-conic-gradient(var(--ui-bg-quaternary)
0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px;border:0;border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);cursor:zoom-in;display:inline-flex;flex:none;height:40px;justify-cont\
ent:center;
overflow:hidden;padding:0;transition:box-shadow .15s ease,transform .15s ease;width:40px}.cs-b-th:hover{box-shadow:inset 0 0 0 1px var(--ui-accent);transform:translateY(-1px)}.cs-b-th img{height:100%;\

image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-spr{display:block;height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:100%}.cs-b-th.xs{border-ra\
dius:4px;
height:20px;width:20px}.cs-b-th.lg{border-radius:8px;height:84px;width:112px}.cs-b-th.screen{aspect-ratio:160 / 144;border-radius:4px;height:auto;width:100%}.cs-b-th.fresh{animation:cs-b-pop .35s ease\
-out;
box-shadow:inset 0 0 0 1px var(--ui-accent),0 0 0 3px color-mix(in srgb,var(--ui-accent) 22%,transparent)}.cs-b-th.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaterna\
ry);
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Gf=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Lf=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Bd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},X="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",We="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Ff=`.cs-pr{color:var(--ui-text-primary);font-size:13px;overflow-wrap:anywhere}.cs-pr.cs-b-her{max-width:650px;align-items:flex-start}.cs-pr.cs-b-her:not(:empty){margin:16px 0}.cs-pr.cs-share-body{\
padding-block:18px}
.cs-pr-card{box-sizing:border-box;width:100%;padding:16px;border:1px solid var(--ui-stroke-secondary);border-radius:12px;background:color-mix(in srgb,var(--ui-text-primary) 4%,var(--ui-bg-editor))}.cs\
-pr-card+
.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${We};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr-foot{displa\
y:flex;
align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5px}.cs-pr-info\
{
min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs-pr code,.cs\
-pr
time,.cs-pr-files{font:12px/1.6 ${X};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border:1px solid
color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui-accen\
t)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${We};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${We};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

margin:10px 0;white-space:pre-wrap;max-height:210px;overflow:auto}.cs-pr-news{border-left:2px solid var(--ui-accent);padding-left:12px;line-height:1.6}.cs-pr-dot{background:var(--ui-yellow);width:7px;\

height:7px;border-radius:50%}`;var zf=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
argin:0}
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
transform:rotate(360deg)}}`;var jf="96px",Uf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${jf}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${jf}) +
140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-items:center;display:flex;flex-direction:column;pointer-events:auto;text-align:center;width:100px}.cs-b-shelf-cart .cs\
-cart{
filter:drop-shadow(0 6px 6px color-mix(in srgb,black 45%,transparent));width:100px}.cs-b-shelf-cart .cs-cart:hover,.cs-b-shelf-cart .cs-cart:focus-visible{transform:translateY(-10px) rotate(-2deg)}.cs\
-b-shelf-cart
.cap{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;gap:2px;height:var(--cs-b-cap);justify-content:flex-start;padding-top:3px}.cs-b-shelf-cart .cap b,.cs-b-shelf-cart .cap\

small{background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 80%,transparent);max-width:120px;overflow:hidden;padding:0 6px;text-overflow:ellipsis;white-space:nowrap}.cs-b-shelf-cart .cap b\
{
color:var(--ui-text-primary);font-size:12px;font-weight:600;line-height:16px}.cs-b-shelf-cart:has(.cs-cart:hover) .cap b,.cs-b-shelf-cart:has(.cs-cart:focus-visible) .cap b{color:var(--ui-accent)}.cs-\
b-shelf-cart
.cap small{align-items:center;color:var(--ui-text-secondary);display:inline-flex;font-size:10.5px;gap:5px;line-height:15px}.cs-b-shelf-cart.wait .cap small{color:var(--ui-yellow)}.cs-b-shelf-cart .cap\

small .dot{border-radius:50%;flex:none;height:7px;width:7px}.cs-b-shelf-cart .cap small .dot.wait{background:var(--ui-yellow)}.cs-b-shelf-cart .cap small .dot.new{background:var(--ui-accent)}.cs-b-she\
lf-cart
.cap small .cs-b-spin{height:8px;width:8px}.cs-b-shelf-more{align-items:center;aspect-ratio:299 / 340;background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 55%,transparent);border:2px dash\
ed
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${X};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var cs=[],Rd=new Set,Wf=o(()=>{for(let e of Rd)e()},"changed");function Md(){return cs.length?cs[cs.length-1].id:null}o(Md,"wantedBackground");function qf(e){return Rd.add(e),()=>Rd.delete(e)}o(qf,"on\
BackgroundChange");function Cr({id:e}){return fe(()=>{let t={id:e};return cs.push(t),Wf(),()=>{cs.splice(cs.indexOf(t),1),Wf()}},[e]),null}o(Cr,"Background");function Kr(e,t=!0,n={}){let r=ie(is),s=ie(O.state.gateway),i=ie(gt),l=ie(xo),c=pt(),d=er(),p=[W,"models",d,e??"profile"];e||p.push(r.id,i,l);let u=o(()=>er()===d&&(e||_e()===r&&gt.get()===i&&xo.get()===
l),"current"),h=Wa(je(),p,()=>d,()=>Ce("model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),f=ke({...h,select:e?h.select:b=>b.latest??b.answer,queryFn:o(b=>vo(b,u,h.queryFn),"queryFn"),
enabled:t&&s==="open"&&!!c,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n}),g=de(()=>e?f.data:f.isError||f.isPending||!f.data||!c?null:{...f.data,owner:r,revision:i,studio:l,source:d},[e,f.data,
f.isError,f.isPending,c,r,i,l,d]);return{...f,data:g}}o(Kr,"useModelOptions");function Wk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Wk,"noProviderReady");function $f({openedAt:e}){let t=Kr(null,
!0,{refetchOnMount:o(n=>e&&n.state.dataUpdatedAt>=e&&!n.state.error?!0:"always","refetchOnMount")});return t.isPending||t.isError||t.isFetching&&!t.isFetchedAfterMount||!Wk(t.data)?null:m("div",{className:"\
cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),m("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ee} profile yet.`}),` ${Se} needs\
 one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ee}.`]}),m(U,{onClick:o(()=>O.navigate?.(Er("accounts",void 0,er())),"onClick"),size:"\
sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider settings"]})]})}o($f,"ProviderNotice");var Hf="buildStartWith",ko=he(!1),Pd=null,Yf=null;function Qf(e){Yf=e}o(Qf,"setStartPlanListener");function Vf(e){Pd=e??null;try{ko.set(Pd?.storage?.get(Hf,null)==="plan")}catch{}}o(Vf,"restoreStartPl\
an");function Jf(){let e=o(t=>{ko.set(t),Ke(Pd,Hf,t?"plan":"build"),Yf?.(t)},"choose");return[ie(ko),e]}o(Jf,"useStartPlan");function Xf(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ee,t.installation,t.session])}o(Xf,"studioWorkspace");function Nr(e,t){
return e.workspace?t+":"+e.workspace:t}o(Nr,"workspaceKey");function Zf(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Ye(e,t);if(n==null)continue;let r=Nr(e,t);Ke(e,r,n)&&Ke(e,
t,null)}}o(Zf,"restoreWorkspace");var bi=new Map;function eh(e){bi.clear(),Vf(e),Qf(t=>{for(let n of bi.values())n.value.get().idea||n.edit({plan:t})})}o(eh,"registerDrafts");function th(e){let t=Nr(e,"buildNewGame");if(!bi.has(t)){let n=Ye(
e,t),r=he({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:ko.get()}),s=o(l=>{let c={...r.get(),...l};r.set(c),Ke(e,t,c.idea||c.plan!==ko.get()?c:null)},"edit"),i=o(l=>{r.
get()===l&&s({idea:"",plan:ko.get()})},"clear");bi.set(t,{value:r,starting:he(!1),edit:s,clear:i})}return bi.get(t)}o(th,"newGameDraft");var qk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ha({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,picker:s=null,updating:i=!1}){let{value:l,starting:c,edit:d,clear:p}=th(
e),u=ie(l),h=u.idea,f=u.plan?"plan":"build",g=o(v=>d({idea:v}),"setIdea"),b=o(v=>d({plan:v==="plan"}),"setMode"),x=ie(c),y=L(null);fe(()=>{let v=y.current;v&&(v.style.height="auto",v.style.height=`${Math.
min(Math.max(v.scrollHeight,66),220)}px`)},[h]),fe(()=>{let v=y.current;if(!(!v||!t)){if(t.current){let{start:C,end:E,direction:k}=t.current;t.current=null,v.focus(),v.setSelectionRange(C,E,k)}return()=>{
!n&&v.ownerDocument.activeElement===v&&(t.current={start:v.selectionStart,end:v.selectionEnd,direction:v.selectionDirection})}}},[]);let A=o(async()=>{if(!(!n||!r||c.get()||!h.trim()||i)){c.set(!0);try{
await n({idea:h,name:"",plan:f==="plan"})===!0&&p(u)}finally{c.set(!1)}}},"start"),w=o(v=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(v.key)){v.preventDefault();let C=f==="build"?"pl\
an":"build";b(C),v.currentTarget.parentElement?.querySelector(`[data-mode="${C}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:[
"What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:o(v=>g(v.target.value),"\
onChange"),onKeyDown:o(v=>{v.key==="Enter"&&!v.shiftKey&&!v.nativeEvent?.isComposing&&(v.preventDefault(),A())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one s\
tormy night…",ref:y,rows:3,value:h}),m("div",{className:"cs-b-comp-row",children:[s,a("span",{className:"cs-grow"}),a("button",{"aria-label":f==="plan"?"Start planning":"Start building",className:"c\
s-b-send",disabled:!n||!r||x||i||!h.trim(),onClick:o(()=>{A()},"onClick"),title:n?i?"hermretro is updating. You can start in a moment.":f==="plan"?"Start planning":"Start building":"Installing game to\
ols",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a($f,{openedAt:e.openedAt},"providers"),a("div",{"\
aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:qk.map(v=>m("button",{"aria-checked":f===v.id,className:f===v.id?"cs-b-opt on":"cs-b-opt","data-mode":v.id,onClick:o(()=>b(v.
id),"onClick"),onKeyDown:w,role:"radio",tabIndex:f===v.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:v.title}),a("span",{children:v.
text}),a("em",{children:v.ends})]})]},v.id))})]})}o(Ha,"BuildNewGame");function Ya(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ya,"backgroundOf");var $k=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Hk=/^#[0-9a-f]{6}$/i;var Br=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),xi=o(e=>typeof e=="string"&&e.length<=4e6&&$k.test(e)?e:"","cleanImage"),nh=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Hk.test(t)):null,"cleanColors");function rh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Br(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Br(
n,600)]))}o(rh,"cleanMetadata");function Yk(e,t){let n=nh(e?.colors),r=nh(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Br(e?.id,200),name:Br(e?.name,120),role:Br(e?.role,40),
metadata:rh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:xi(e?.image)}}o(Yk,"cleanMark");var Td=o(e=>Array.isArray(e)?e.slice(0,20).map(Yk).filter(t=>t.id):[],"cleanMarks");function oh(e){
return{target:{name:Br(e?.target?.name,120),role:Br(e?.target?.role,40),metadata:rh(e?.target?.metadata)},note:Br(e?.note,2e3),image:xi(e?.image)}}o(oh,"cleanNote");var sh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},ih={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},ah=o(e=>Object.hasOwn(ih,e)?ih[e]:e.length===1?e.toUpperCase():e,"cap"),Qk=new Set(["shift","control","alt","meta","tab","escape"]);function _d(e){
let t=new Map;for(let[r,s]of Object.entries(sh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!Qk.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(sh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(ah(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(_d,"bindingsFor");var lh=_d(),yi=lh.buttons;function ch(e,t=lh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?ah(n):null}
o(ch,"gameKey");var ut=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Tt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),vM=Object.freeze(["full","screen","device"]),kM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Ao=160,pn=144,dh=850/1440,ph=.621177;var Jk="input, textarea, select, [contenteditable]",Xk="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",Zk="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",uh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),eA=2500;function tA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ya(e.parentElement,getComputedStyle).css,ink:t.color}}o(tA,"appColours");function nA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(nA,"themeCss");function Id(e,t){let n=e.target;return!ch(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Jk)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(Xk):!e.key.startsWith("Arrow")||!n?.closest?.(Zk)}o(Id,"forwardsGameKey");function Mn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(uh),[u,h]=N([]),f=L(new Map),g=L(0),b=L({}),x=L(),y=L(!s),A=L(!1),w=L(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let v=Me(_=>{try{t.current?.contentWindow?.postMessage(_,"*")}catch{}},
[]),C=Me((_,T={})=>v({cs:"cmd",...T,type:_}),[]),E=Me(()=>C(b.current.visible?ut.RELEASE:ut.HOLD),[]),k=L(""),K=Me(_=>{let T=t.current?nA(tA(t.current)):"";T&&!(_&&T===k.current)&&(k.current=T,C(ut.THEME,
{css:T}))},[]),S=Me(()=>{for(let{key:_,code:T}of w.current.values())C(ut.KEY,{key:_,code:T,down:!1});w.current.clear()},[]),R=Me(()=>{x.current=void 0,p(uh),h([]),w.current.clear(),A.current=!1;for(let _ of f.
current.values())_();f.current.clear()},[]);I(R,[i,R]),I(()=>{if(!s)return;let _=o(T=>{y.current=!!(s.current&&T.target&&s.current.contains(T.target)),y.current||S()},"arm");return window.addEventListener(
"pointerdown",_,!0),window.addEventListener("focusin",_,!0),()=>{window.removeEventListener("pointerdown",_,!0),window.removeEventListener("focusin",_,!0)}},[]);let B=Me((_,T,G=eA)=>new Promise(z=>{let q=++g.
current;f.current.set(q,(Y=T)=>z(Y)),C(_,{id:q}),e.setTimeout(()=>{f.current.has(q)&&(f.current.delete(q),z(T))},G)}),[]);I(()=>{let _=o((z,q)=>{let Y=f.current.get(z);Y&&(f.current.delete(z),Y(q))},"\
answer"),T={[Tt.LISTENING]:z=>{R(),A.current=z.saves===!0,E(),K(!1)},[Tt.FOCUS]:z=>c(!!z.value),[Tt.SNAP]:z=>_(z.id,xi(z.url)),[Tt.STATE]:z=>{K(!1),x.current=_d(z.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[Tt.MARKS]:z=>h(Td(z.marks)),[Tt.TAKEN]:z=>_(z.id,{image:xi(z.image),marks:Td(z.marks)}),
[Tt.FLUSHED]:z=>_(z.id,z.kept===!0),[Tt.NOTE]:z=>{b.current.onAnnotate?.(oh(z))},[Tt.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},G=o(z=>{let q=t.current,
Y=z.data;q&&z.source===q.contentWindow&&Y&&typeof Y=="object"&&T[Y.cs]?.(Y)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),I(()=>{if(!n)return;
let _=o(T=>{let G=T.type==="keydown",z=T.code||T.key,q=w.current.get(z);if(!G&&q){w.current.delete(z),C(ut.KEY,{...q,down:!1});return}!t.current||!y.current||!Id(T,x.current)||(T.preventDefault(),T.repeat||
(G&&w.current.set(z,{key:T.key,code:T.code}),C(ut.KEY,{key:T.key,code:T.code,down:G})))},"forward");return window.addEventListener("keydown",_),window.addEventListener("keyup",_),window.addEventListener(
"blur",S),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",_),window.removeEventListener("blur",S),S()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
K(!0);let _=new MutationObserver(()=>K(!0));return _.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>_.disconnect()},[n,i]),
I(E,[n,i]),I(()=>{let _=o(()=>A.current?{kept:B(ut.FLUSH,!1),resume:o(()=>C(ut.RESUME),"resume")}:null,"save");return qa.add(_),()=>qa.delete(_)},[]);let j=Me(_=>C(ut.PRESS,{action:_}),[]),P=Me(()=>B(
ut.SNAP,""),[]),M=Me(()=>B(ut.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:j},marks:u,snap:P,send:C,press:j,takeMarks:M}}o(Mn,"usePlayerBridge");function rA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(rA,"createSlots");var Dd=rA();
function Rr({name:e,props:t={},slots:n=Dd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Rr,"Slot");var mh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function et({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:mh,pathLength:100}),a("path",{className:"run",d:mh,pathLength:100})]}),a("span",{children:e})]})}
o(et,"Working");var Yt=Bt(null),jd=Bt(!1),tr=new Map,Pn=new Map,Va=new Set,Mr=new Set,Ld=he(0),fh=200,Od=32*1024*1024,oA=15e3,wi={state:"loading"},hh={state:"none"},Qa=0,Gd=0,Fd=!1,gh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),zd=o(e=>tr.get(e)??Pn.get(e),"findAsset"),bh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>oA,"expired");function Ud(e){let t=Pn.get(e);t&&(Qa-=t.bytes,Pn.delete(e),Va.delete(e))}o(Ud,"dropCac\
hedAsset");function sA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Pn.size<fh&&Qa+r<=Od;if(!(r>Od||!e.listeners.size&&!s))for(e.bytes=r,Pn.set(e.
key,e),e.listeners.size||Va.add(e.key),Qa+=r;Pn.size>fh||Qa>Od;)Ud(Va.values().next().value??Pn.keys().next().value)}o(sA,"keepCachedAsset");async function iA(e){let{path:t,version:n,root:r}=e,s=hh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ce(Em,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(tr.get(e.key)===e&&!(!e.listeners.size&&(tr.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),sA(e);for(let i of e.listeners)i(s)}}o(iA,"loadAsset");
function aA(){for(Fd=!1;Gd<4&&Mr.size;){let e=Mr.values().next().value;if(Mr.delete(e),!e.listeners.size){tr.delete(e.key);continue}Gd+=1,iA(e).finally(()=>{Gd-=1,xh()})}}o(aA,"pumpAssets");function xh(){
!Fd&&Mr.size&&(Fd=!0,queueMicrotask(aA))}o(xh,"scheduleAssetPump");function Wd(e,t,n,r){let s=gh(e,t,n),i=zd(s),l=bh(i);if(i?l?(Ud(s),i.result=wi,i.failedAt=0,Mr.add(i)):Pn.delete(s)&&(Pn.set(s,i),Va.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:wi,failedAt:0},Mr.add(i)),tr.set(s,i),i.listeners.add(r),xh(),l)for(let c of i.listeners)c(i.result);else i.result!==wi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||tr.get(s)!==i||(Mr.delete(i)||i.result!==wi)&&tr.delete(s)})}}o(Wd,"subscribeAsset");function Ja(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Pn)n(s)&&Ud(r);for(let[r,s]of tr)n(s)&&(tr.delete(r),Mr.delete(s));Ld.set(Ld.get()+1)}o(Ja,"forgetAsset");
function qd(){return ie(Ld)}o(qd,"usePutBack");function _t(e,t){let n=qd(),r=He(Yt),s=He(jd),i=e?gh(e,t,r):null,l=i&&!s?bh(zd(i)):!1,c=Me(d=>e&&!s?Wd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Am(c,()=>i?zd(
i)?.result??wi:hh)}o(_t,"useAsset");function Pr(e,t){let n=He(Yt),r=_t(e,t),{state:s,asset:i}=r,l=L(null);fe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Pr,"useAssetPreview");var $d=he(!1);function It(){return!!$d.get()}o(It,"isUpdating");function Xa(){return!!ie($d)}o(Xa,"useUpdating");function un(e){$d.set(!!e)}o(un,"setUpdating");var mn="hermretro is updating. You can s\
tart again in a moment.";var Tr=o(e=>e.key??e.path,"attachmentKey");function Hd(e,t){let n=new Set(e.map(Tr));return[...e,...t.filter(r=>!n.has(Tr(r)))]}o(Hd,"mergeAttachments");var yh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Yd=new Set(["openai-codex","openai-api"]),So=o((e,t)=>Yd.has(e)&&t?.fast===!0,"hasFastMode"),vi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!So(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Qd(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return s.length===1?s[0]:null}o(Qd,"confirmedProvider");function Vd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Qd(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}o(Vd,"allowedDraft");function wh(e,t){if(!pt()||e?.owner!==_e()||e.source!==er()||e.revision!==gt.get()||e.studio!==xo.get()||!Vd(e,t))throw new Error("Choose an available \
studio model.")}o(wh,"requireDraftRoute");var ki="chromatic_present_game",Eo="chromatic_rom_build",vh=new Set([Eo,"chromatic_web_preview"]),Za="chromatic_build_report",_r="delegate_task";var el=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Xd="async_delegation_complete",lA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Xe=o(e=>typeof e=="string"?e:"","text"),fn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),nr=o((e,t=220)=>{let n=Xe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ai(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ai,"helperStatus");var Ah=o(e=>e.status!=="working","settled");function cA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(cA,"withTail");
function dA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(dA,"activityOf");function Sh(e={},t,n=Date.now()){let r=t.payload??{},s=Xe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Ah(i))return e;let c=t.type==="subagent.complete",d=c?Ai(Xe(r.status),!0):
"working",p=t.type==="subagent.tool"&&Xe(r.tool_name)?{name:r.tool_name,text:nr(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&nr(r.text)?{text:nr(r.
text)}:null,h=fn(r.duration_seconds),f={id:s,parentId:Xe(r.parent_id)||i?.parentId||null,depth:fn(r.depth)??i?.depth??1,goal:Xe(r.goal)||i?.goal||"",model:Xe(r.model)||i?.model||null,delegationId:Xe(r.
delegation_id)||i?.delegationId||null,childSession:Xe(r.child_session_id)||i?.childSession||null,taskIndex:fn(r.task_index)??i?.taskIndex??0,taskCount:fn(r.task_count)??i?.taskCount??1,status:d,activity:dA(
i?.activity??null,t.type,p,u),tail:p?cA(i?.tail??[],p):i?.tail??[],summary:c&&nr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Sh,"reduceHelpers");function Eh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Xe(s?.subagent_id),l=r[i];
if(!i||l&&Ah(l))continue;let c=Ai(Xe(s.status)),d=fn(s.started_at),p=Xe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Xe(s.parent_id)||l?.parentId||null,depth:fn(s.depth)??l?.depth??1,goal:Xe(s.goal)||l?.goal||"",model:Xe(s.model)||l?.model||null,delegationId:Xe(s.delegation_id)||l?.delegationId||null,childSession:Xe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Eh,"rosterHelpers");function kh(e,t){return{
index:fn(e.task_index)??t,status:Ai(Xe(e.status)||(e.error?"failed":"completed"),!0),summary:nr(e.summary||e.error,400)||null,duration:fn(e.duration_seconds),subagentId:Xe(e.subagent_id)||null,model:Xe(
e.model)||null}}o(kh,"outcomeOf");var Jd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Ch(e){if(!e||typeof e!="object")return null;let t=Jd(e.results),n=Xe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>nr(d,400)):[],s=Jd(e.refused).map(kh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Xe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Jd(e.units).
map(d=>({delegationId:Xe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>fn(p)!=null):[]})),results:t.map(kh)}}o(Ch,"delegationOf");var pA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},uA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,mA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function fA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(fA,"metadataOf");function hA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(mA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ai(l[2],!0),summary:nr(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ai(t,!0),summary:nr(
r,400)||null,duration:s?Number(s):null}]:[]}o(hA,"noticeTasks");function tl(e){return e?.display_kind?e.display_kind===Xd:lA.test(Xe(e?.text??e?.content))}o(tl,"isHelperNotice");function nl(e,t=Xe(e?.
text)||Xe(e?.content)){let n=fA(e),r=Xe(e?.display_text)||Xe(n.display_text),s=uA.exec(r.trim()),i=hA(t),l=fn(n.task_count)??(i.length||1),d=(fn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?pA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Xe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:nr(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(nl,"helperNotice");function rl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(rl,"noticesOf");function ol(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(ol,"noticedTask");var gA=new Set(["added","changed","removed"]),bA=new Set(["passed","failed","not run","blocked","needs review"]),xA=100,yA=9,wA=160,Qt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ds=o((e,t,n)=>Array.isArray(e)?e.map(r=>Qt(r,n)).filter(Boolean).slice(0,t):[],"lines");function Zd(e,t,n=null){let r=Qt(e,wA);return r?{reason:r,notVerified:ds(t,8,300),notCurrent:Qt(n,300)}:null}
o(Zd,"normalizeUnfinished");function ep(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(ep,"mergeUnfinished");function tp(e){if(!e||typeof e!="object")return null;let t=Qt(e.title,60),n=Qt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Qt(s?.id,yA),text:Qt(s?.text,100),result:bA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,xA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:gA.has(s?.kind)?s.kind:"changed",text:Qt(s?.text,140),asset:Qt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Qt(s?.
check,80),question:Qt(s?.question,140),works:Qt(s?.works,32),issues:ds(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:ds(e.tested,6,100),untested:ds(e.untested,6,100),
checks:r,difficulty:Qt(e.difficulty,240),notes:ds(e.notes,3,200),suggestions:ds(e.suggestions,4,60),unfinished:Zd(e.unfinished,e.notVerified)}}o(tp,"normalizeReport");var Si=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Kh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Si)],failed:t.filter(r=>r.result==="failed").map(
Si),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Si(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Kh,"reportLines");var ps=o((e,t)=>String(e??"")===Za?tp(t):null,"rep\
ortOf");function Tn(e){if(e&&typeof e=="object")return e._multimodal?Tn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Tn,"toolResultObject");function Bh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Bh,"toolBuildRef");function Rh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Rh,"jsonValue");function Nh(e){let t=Rh(e);return t&&typeof t=="object"?t:null}o(Nh,"callArgs");function hn(e,t,n){let r=Nh(n);if(t==="to\
ol_call"){let s=Rh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Nh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(hn,"unwrapCalls");function sl(e){let t=Tn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(sl,"toolFailed");function vA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(vA,
"engineError");var kA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],AA=16;function Co(e){
if(!e||typeof e!="object")return null;let t={};for(let n of kA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,AA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Co,"stepArgs");function il(e,t,n=!0){let r=Tn(t),s=n&&e===Eo?Bh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Za&&i.ok===!0?tp(i.report):null,
u=String(e??"")===ki&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===_r?Ch(i):null;return{error:(c(i.error)??vA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Zd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(il,"stepInfo");function rr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(rr,"withInfo");var al=he(null),np=o(()=>al.get(),"buildShowing"),Ir=he({});function ms(e,t){let n=Ir.get();Ir.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(ms,"injectBuildDraft");var Le=he({}),ll=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Dr=he(new Set),Vt=new Map,Ei=o(e=>Vt.has(e),"isBuildSession"),us=new Map,Mh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...el],fs=he(null),cl=o((e,{key:t,id:n,origin:r})=>fs.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),dl=o(()=>fs.set(null),
"closeHelperPanel"),Ph=o(()=>typeof Yn=="function"?Yn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function rp(){let e=pt()?.route;if(!e||
typeof O.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??jt(),Ze(e)??"default"]),n=us.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>O.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{us.get(t)===r&&us.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",xe(s).message)});us.set(t,r),await r}o(rp,"retainChatRoute");function pl(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(pl,"detachedChat");function Th(){for(let n of us.values())n.then(r=>r?.()).catch(
()=>{});us.clear(),Vt.clear();let e=Le.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=pl(s);Le.set(n)}}o(Th,"releaseBuildChats");async function nt(e,t={},n){
let r=pt();if(!r)throw new Nn;let{route:s}=r;return s?O.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):O.request(e,t,n)}o(nt,"chatRequest");function _h(e=[]){let t=new Set(e);for(let[n,r]of Vt)t.
has(r)&&Vt.delete(n);for(let n of t)Le.get()[n]&&Fe(n,r=>({...pl(r),busy:!1,missing:!0,deleted:!0}))}o(_h,"forgetDeletedChats");function Fe(e,t){let n=Le.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Le.set({...n,[e]:s})}o(Fe,"patchChat");function Ih(e,t){return wh(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Yd.has(e?.provider)?{fast:e.fast}:
{}}}o(Ih,"newChatChoice");var Dh=new Map;async function ul(e,t){let n=Le.get()[e];return n?.runtime?(Fe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:or(e)):{ok:!1}}o(ul,"pic\
kBuildModel");async function or(e,{confirmed:t=!1}={}){let n=Le.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Fe(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await nt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Fe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Fe(e,c=>rr(c,{model:r.model,provider:r.provider}))}r.effort&&(await nt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Fe(e,l=>rr(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await nt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Fe(e,l=>rr(l,{fast:s}))),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Le.get()[e];return i?.
heldPick&&!i.busy&&or(e),{ok:!0}}catch(s){let{message:i}=xe(s);return Dh.set(e,Date.now()),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),O.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(or,"applyBuildPick");async function Oh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Le.get()[e];if((Dh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await or(e)}return{ok:!0}}o(Oh,"settleBuildPick");function Gh(e){Fe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Gh,"cancelBuildPick");var SA=200;function EA(e){let t=rl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===_r&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!ol(t,
s,i)))}))}o(EA,"helpersMayRun");async function Lh(e){let t=Le.get()[e];if(!(!t?.runtime||!EA(t.items??[])))try{let n=await nt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Fe(e,
r=>({...r,helpers:Eh(r.helpers,n.subagents)}))}catch{}}o(Lh,"refreshHelpers");async function ml(e,t){let n=Le.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>nt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>xe(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&O.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(ml,"stopHelpers");async function Fh(e,t,n=null){let r=Le.get()[e]?.runtime;return r?nt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:SA,...n?{cursor:n}:{}}):
null}o(Fh,"readHelperTranscript");var CA=new Set(["signature","projection","data","type"]);function op(e,t){if(Array.isArray(e))e.forEach(n=>op(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))CA.has(n)||op(r,t)}}o(op,"nestedReasoning");function KA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),op(s,r);return n.join(`

`)}o(KA,"detailsText");function zh(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(zh,"displayRows");function jh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??KA(n?.reasoning_details)}o(jh,"storedThough\
t");function sp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(sp,"settledThoughts");function Uh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Uh,"thoughtBeforeWords");function NA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(NA,"messageText");function BA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(BA,"matchingStep");function sr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=zh(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,w,v,C)=>{let E={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:Co(y.args),report:ps(y.name,y.args),state:y.name===Eo?"unknown":"done",startedAt:A},k=i[i.length-1];return r&&Object.assign(E,{sent:y.args,call:`${v}:${w}`,member:C}),k?.kind==="to\
ols"?k.tools.push(E):i.push({kind:"tools",tools:[E]}),E},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=NA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,v=w===null?null:w*1e3;if(y.role==="user"){if(!A.trim())continue;if(tl({...y,text:A})){let E=nl(y,A);b(),i.push({kind:"user",text:E.title,at:v,notice:E});continue}let C=y.display_kind===
"steer";C||b(),i.push({kind:"user",text:A,at:v,followup:C})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:v,took:v&&f?(v-f)/1e3:null});let C=jh(y,l);C&&i.push({kind:"thought",
open:!1,held:!0,text:C,at:v}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:v});for(let E of Array.isArray(y.tool_calls)?y.tool_calls:[]){let k=E?.id??null,K=E?.function?.name??E?.name,S=g?.get(
k)??0,R=hn(k,K,E?.function?.arguments??E?.args).map((B,j)=>x(B,v,k,S,j));g?.set(k,S+1),k&&c.set(k,{name:K,steps:R,finished:new Set})}}else if(y.role==="tool"){d=!0;let C=y.tool_call_id??null,E=y.name??
y.tool_name,k=c.get(C),K=hn(C,E,y.args),S=A||y.content,R=Tn(S),B=sl({result:R}),j=K.length===1&&(!k||k.steps.length===1),P=k?.name==="tool_call"&&K.length===1&&["tool_call","tool"].includes(K[0].name),
M;P&&(j||B)?M=k.steps.filter(_=>!k.finished.has(_)):M=K.map((_,T)=>{let G=BA(k,_,T,K.length)??x(_,v,C,(g?.get(C)??0)-1);return G.args=G.args??Co(_.args),r&&(G.sent=G.sent??_.args),G});for(let _ of M)_.
finishedAt=v,v&&_.startedAt&&(_.duration=Math.max(0,(v-_.startedAt)/1e3)),j&&typeof C=="string"&&w!==null&&(_.resultCall={id:C,timestamp:w}),S&&(r&&(_.returned=S),_.info=il(_.name,S,j)??_.info,B?_.state=
"failed":_.state==="unknown"&&(_.info?.buildRef||R?.ok===!0||R?.structuredContent?.success===!0)&&(_.state="done")),k?.steps.includes(_)&&k.finished.add(_);k&&(P||k.finished.size===k.steps.length)&&c.
delete(C)}v&&(p=v),s&&(f=v)}if(t)for(let[y,{steps:A,finished:w}]of c)for(let v of A.filter(C=>!w.has(C)))Object.assign(v,{state:"running",callId:y,turn:null});else b();return i}o(sr,"historyItems");async function fl(e,t){let n=await Ce(Ym,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(fl,"requestBuildSnapshots");function hl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(hl,"snapshotFor");var RA=400;async function Wh(e){let t=(await nt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Wh,"thoughtsShown");async function MA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Eo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await fl(t,e).catch(()=>!1);return new Set(
r.filter(i=>hl(i,s)))}o(MA,"confirmedBuilds");function qh(e,t,n,r){return[r.some(s=>s.held)?Wh(n).then(s=>({shown:s,confirmed:new Set})):null,MA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(qh,"historyAnswers");function $h(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Le.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,RA);Promise.all(t).then(r)})}o($h,"answersSo\
on");function Hh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:sp(r,t)}o(
Hh,"answered");async function Yh(e,t){if(!Le.get()[e]?.items.some(r=>r.held))return;let n=await Wh(t);n!==null&&Fe(e,r=>({...r,items:sp(r.items,n)}))}o(Yh,"settleThoughts");var hs=o(e=>e.items[e.items.length-1],"lastItem");function lt(e){let t=hs(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(lt,"sea\
lText");function Qh(e,t,n,r){let s=hs(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...lt(e).items,{kind:t,open:!0,text:n,at:r}]}}o(Qh,"appendTe\
xt");function ip(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(ip,"updateTool");function Ko(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Ko,"touched");function PA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===_r&&r.state==="running"))return!0}return!1}o(PA,"waitsOnHelpers");function Ci(e,t){return e.activity===t?e:{...e,activity:t}}o(Ci,"withActi\
vity");function gs(e,t,n=Date.now()){let r=lt(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
gs,"endTurn");function gl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(gl,"lostTurns");function Vh(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>tl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(Vh,"queuedTurns");var ap=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Jh(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&hs(e)?.kind===
"end"))return e;if(el.includes(t.type)){let i=Sh(e.helpers,t,s);return i===e.helpers?e:PA(e)?Ko({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||hs(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Xd){let d=nl(n);e={...lt(e),items:[...lt(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...lt(e),items:[...lt(e).items,d],queued:c}}return{...lt(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return lt(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Ko(Ci({...Qh(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Ko(Ci(i?Qh(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Ko({...e,items:Uh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Ko(Ci(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Ci(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?lt(e):{...lt(e),items:[...lt(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Ko(Ci(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&ip(e,n.tool_id,p=>p)!==e)return e;let i=lt(e),l=hn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Co(p.args),report:ps(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=hs(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Ko(ip(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=hn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??Co(n.args),report:p.report??ps(p.name,i[0]?.args),state:sl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:il(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=ip(e,n.tool_id,l);return{...c!==
e?c:{...lt(e),items:[...lt(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Co(p.args),report:ps(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&hs(e)?.kind==="end")return e;let i=lt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),gs(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...lt(e),waiting:!0,lastEventAt:s,items:[...lt(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=rr(e,n);if(!Array.isArray(n.pending))return i;let l=gl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...lt(e),items:[...lt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?gs(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(Jh,"reduceChat");var ir=null;function Xh(){ir??=new Map}o(Xh,"startPromptChecks");function Zh(){for(let e of ir.values())clearTimeout(e);ir=null}o(Zh,"stopPromptChecks");function TA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(TA,"toolRunning");function _A(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(_A,"mergeOpenRequests");async function IA(e,t){if(ir!==t)return;
t.delete(e);let n=Le.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await nt("session.resume",{session_id:e,omit_messages:!0});if(ir!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Fe(e,i=>{let l=_A(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?gs(l,"complete"):
l}),ir===t&&!Le.get()[e]?.busy&&Le.get()[e]?.heldPick&&or(e)}catch{if(ir!==t)return;Fe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}ir===t&&Le.get()[e]?.busy&&bs(e,TA(Le.get()[e])?2500:4e3)}}o(IA,"\
checkOpenRequests");function bs(e,t=1200){let n=ir;n&&!n.has(e)&&n.set(e,setTimeout(()=>{IA(e,n)},t))}o(bs,"schedulePromptCheck");var Ki={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function bl(e,t){let n=Le.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Le.get()[e]?.openId===r,"active");Fe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await rp(),!s())return;let i=await nt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Vt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Le.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=sr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Fe(e,g=>({...rr(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:Vh(d,p),lost:gl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&bs(e),Lh(e);let f=qh(e,t,l,u);for(let g of f)g.then(b=>{s()&&Fe(e,x=>({...x,items:Hh(x.items,b)}))});if(h){if(await $h(e,f),!s())return;Fe(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=xe(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Fe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(bl,"openBuildChat");
async function Ni(e){if(!Le.get()[e]?.opening){for(let[n,r]of Vt)r===e&&Vt.delete(n);Fe(e,pl),await bl(e)}}o(Ni,"reopenBuildChat");async function lp(e,t,n){await rp();let r=Ih(t,n),s=await nt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Vt.set(l,i),Fe(i,d=>({...rr(d,c),runtime:l,title:e,items:[]})),i}o(lp,"createBuildChat");async function No(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(It())return O.notify({kind:"warning",message:mn}),!1;if(!Le.get()[e]?.runtime&&(await bl(e),It()))return O.notify({kind:"warnin\
g",message:mn}),!1;let d=Le.get()[e],p=d?.runtime&&!d.busy&&d.heldPick?await Oh(e):{ok:!0},u=Le.get()[e];if(i&&(u?.assetChange!==i||!ll(u)))return!1;let h=Date.now(),f=!!u?.runtime,g=!!u?.lost?.length,
b=!!u?.busy||g,x=Ph(),y={kind:"user",text:n,at:h,submission:x,followup:!!u?.busy,...i?{assetChange:i}:{},...u?.info?.model?{model:u.info.model,effort:u.info.effort??""}:{},...r.length?{attachments:r}:
{}};Fe(e,w=>({...w,busy:f&&!g,activity:f&&!g?"thinking":w.activity,turnStartedAt:f&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:h:w.turnStartedAt,lastEventAt:h,failedTurn:null,items:[...lt(w).items,y]})),
c?.();function A(w){let v={kind:"error",text:w};l||(v.resend={text:t,shown:n,attachments:r}),Fe(e,C=>{let E=gs({...C,items:[...C.items,v]},"error");return{...E,failedTurn:[{...y,followup:!1},v,E.items.
at(-1)]}})}if(o(A,"failed"),!u?.runtime)return A("This conversation could not be opened, so the message was not sent."),!s;if(!p.ok)return A("The model change did not go through, so the message was no\
t sent."),!s;bs(e);try{let w=r.length?`${r.map(yh).join(`
`)}
${t}`:t,v=await nt("prompt.submit",{session_id:u.runtime,submission_id:x,text:w});b&&(v?.status==="queued"||v?.status==="streaming")&&Fe(e,C=>{let E=C.items.findIndex(B=>B.submission===x);if(E===-1)return C;
let k={...C.items[E],followup:!1},K=C.items.filter(B=>B.submission!==x);if(v.status==="queued")return{...C,items:K,queued:[...C.queued??[],k]};let S=K.findIndex((B,j)=>j>=E&&B.kind==="end"),R=S===-1?E:
S+1;return{...C,items:[...K.slice(0,R),k,...K.slice(R)]}})}catch(w){let{message:v}=xe(w);return A(v),/not.?found|4007|unknown session/i.test(v)&&Ni(e),!s}return!0}o(No,"sendBuildChat");async function cp(e){
let t=Le.get()[e];t?.runtime&&await nt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(cp,"stopBuildChat");async function eg(e){let t=Le.get()[e];if(!(!t?.runtime||t.resuming)){if(It()){O.
notify({kind:"warning",message:mn});return}Fe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await nt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of gl(s)){if(It()){Fe(e,c=>({...c,resuming:!1})),O.notify({kind:"warning",message:mn});return}await nt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Fe(e,l=>({...l,lost:[],resuming:!1})),i||await No(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Fe(e,r=>({...r,resuming:!1,lostFailure:xe(n).message}))}}}o(eg,"resumeBuildChat");async function dp(e,t,n){let r=Le.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await nt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!xe(l).notLoaded)throw l;if((await nt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=nt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=nt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ki[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Fe(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){O.notify({kind:"error",
message:`Could not answer Hermes: ${xe(l).message}`})}}o(dp,"answerBuildPrompt");function _n(e){let t=pt();t&&typeof O.openSession=="function"&&O.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>O.notify({kind:"error",message:`Could not open the chat: ${xe(n).message}`}))}o(_n,"openInFullChat");var pp=o(e=>ll(e)&&!e.assetChange,"canSendAssetChange");async function tg(e,t,n,r){if(!pp(Le.get()[e]))return!1;let s={path:r[0].path,text:n};Fe(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Le.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Ja(s.path),Fe(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Le.
listen(d);try{return c=await No(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(tg,"sendAssetChange");async function ng(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ce(Hm,{game:e,...t},6e4)}catch(d){return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${xe(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return O.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return O.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return O.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${xe(d).message}`}),!0}return O.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(ng,"restoreProjectBuild");function rg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(rg,"ago");function gn(e,t=1e3){let[n,
r]=N(()=>Date.now());return I(()=>{if(!e)return;let s=null,i=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){i();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{i(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(gn,"useNow");function xs(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(xs,"spanWords");function Bi(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Bi,"clock");function ys(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(ys,"timeOfDay");function ws({since:e}){let t=gn(!!e);return e?Bi(t-e):""}o(ws,"Elapsed");function og({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(ws,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(og,"BuildPill");var DA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function sg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[f,g]=N(!1),b=L(null);I(()=>{
if(!l){h(null);return}let C=!0;p(null),fl(n.id,r).then(K=>C&&p(K)).catch(()=>C&&p(!1));let E=o(K=>{b.current&&!b.current.contains(K.target)&&c(!1)},"onDown"),k=o(K=>{K.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",E),window.addEventListener("keydown",k),()=>{C=!1,window.removeEventListener("mousedown",E),window.removeEventListener("keydown",k)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(C=>({build:C,snapshot:hl(C,d),key:C.key})),A=y.find(({build:C,snapshot:E})=>C.state==="built"||C.state==="unknown"&&E)?.build??null,w=new Set(y.map(C=>C.snapshot?.
id)),v=[];for(let C of Array.isArray(d)?d:[]){let E=String(C.id),k=C.builds?.length||C.reason==="build"&&!C.buildRefs?.length,K=C.reason==="before-restore"||Number.isFinite(C.backup?.at),S=Number.isFinite(
C.backup?.at)?C.backup.at:C.at,R=new Date(S);(K||k&&!w.has(E))&&Number.isFinite(S)&&Number.isFinite(R.getTime())&&v.push({key:`snapshot:${E}`,snapshot:{id:E},at:S,savedAt:DA.format(R),backup:K})}return y.
push(...v.sort((C,E)=>E.at-C.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(D,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:C,snapshot:E,key:k,savedAt:K,
backup:S})=>{let R=C===x,B=C===A,j=!C||C.state!=="failed"&&!(B&&R&&n.state!=="changed"),P=E?.id===u?.snapshot.id&&E?.buildRef===u?.snapshot.buildRef,M=C?.title??(S?"Before-restore backup":"Saved snaps\
hot"),_=C?`build #${C.n}`:`${M.toLowerCase()} from ${K}`,T=C?[C.endAt?ys(C.endAt):null,C.unfinished?"unfinished":null,C.state==="failed"?"didn’t finish":C.state==="unknown"&&!E?"outcome unknown":B?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):S?`${K} · ${E.id}`:K;return m("div",{className:R?"cs-b-brow on":"cs-b-brow",children:[C?a("span",{className:`\
cs-b-bn${C.state==="failed"?" bad":R?"":" old"}`,children:`#${C.n}`}):a(D,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:M}),a("small",{children:T})]}),u?.key===
k?m("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":f?"Restoring…":`Restore ${_}`,disabled:f||t||!P||!j,onClick:o(async()=>{g(!0);try{await i(E,_,C?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":C?`Restore #${C.n}`:"Restore snapshot"}),a(U,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[C?a(U,{onClick:o(()=>{c(!1),s(k)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,j?a(Et,{label:t?`Wait until ${Se} finishes`:E?`Put the game back to ${_}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||f||!E,onClick:o(
()=>h({key:k,snapshot:E}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},k)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(sg,"BuildsMenu");var xl=new Map,Ri;function OA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ri??=new IntersectionObserver(n=>{for(let r of n)xl.get(r.target)?.(r.isIntersecting)}),xl.set(e,t),Ri.
observe(e),()=>{xl.delete(e),Ri.unobserve(e),xl.size||(Ri.disconnect(),Ri=null)}}o(OA,"observe");function vs(e=!0){let t=L(null),[n,r]=N(!1);return I(()=>e&&t.current?OA(t.current,r):void 0,[e]),[t,n]}
o(vs,"useOnScreen");var GA={get:o(()=>null,"get")};function ig(e,t){let n=ie(O.state.profile??GA),r=it().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ke({queryKey:[W,"gameImage",r,i,s],queryFn:o(async()=>{let c=await Ct(
tf,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(ig,"useGameImageQuery");function In(e,t){return ig(e,t).image}o(In,"useGameImage");function Or(e){let[t,n]=vs(!!e?.imageVersion),{image:r,pending:s}=ig(
e,n);return[t,r,s]}o(Or,"useVisibleGameImage");function ks({game:e,...t}){let[n,r,s]=Or(e);return a(Jt,{...t,image:r,imageRef:n,pending:s})}o(ks,"Cartridge");function Jt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=L(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}o(Jt,"CartridgeButton");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Nt,"watchSize");function vt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(vt,"formatBytes");var up=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Mi(e){return`Build ${up(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Mi,"buildPrompt");var mp={gbstudio:"GB Studio",gbdk:"GBDK"},Pi={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function ag(e,{kind:t=!0,now:n=Date.now()}={}){return[t?mp[e.kind]??e.kind??null:null,e.rom?.size?vt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${rg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(ag,"gameMeta");function lg(e){return`The last build of ${up(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(lg,"fixPrompt");function cg({game:e}){let[t,n]=Or(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}o(cg,"SwitcherThumb");function dg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Pi[i.state]??Pi.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(dg,"switcherEntries");var fp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),LA=o(e=>(Pi[e.state]??Pi.unbuilt)[1],"libraryWhen");function pg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[f,g]=N("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,x]=N(""),[y,A]=N(null),w=L(null),v=L(null),C=e.filter(Z=>Z.key!==n),E=C.filter(Z=>Z.state?.waiting).length,k=C.filter(Z=>Z.state?.busy&&!Z.
state?.waiting).length,K=C.some(Z=>Z.state?.unread),S=b.trim().toLowerCase(),R=S?t.filter(Z=>Z.title.toLowerCase().includes(S)):t,B=o(()=>{h(!1),g("menu"),x(""),A(null)},"close");I(()=>{if(!u)return;let Z=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),le=o(H=>{w.current&&!w.current.contains(H.target)?B():y&&!H.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Q=o(H=>{if(H.key==="Escape")H.preventDefault(),y?A(null):f==="library"?(g("menu"),x("")):(B(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(H.key==="ArrowDown"||H.key==="\
ArrowUp"){let te=Z(),oe=te.indexOf(document.activeElement);H.preventDefault(),te[(oe+(H.key==="ArrowDown"?1:-1)+te.length)%te.length]?.focus?.()}},"key");return document.addEventListener("mousedown",le),
window.addEventListener("keydown",Q),()=>{document.removeEventListener("mousedown",le),window.removeEventListener("keydown",Q)}},[u,f,!!y]),I(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Z=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Z.find(le=>le.
getAttribute("aria-current")==="true")??Z[0])?.focus?.()}},[u,f,y?.key]);let j=o(Z=>{B(),s(Z)},"pick"),P=o((Z,le,Q)=>{if(!Z.stored)return;let H=v.current?.getBoundingClientRect?.();A({key:Z.key,x:H?le-
H.left:16,y:H?Q-H.top:16})},"openMenuAt"),M=y?e.find(Z=>Z.key===y.key):null,_=M?m("div",{"aria-label":`${M.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
m("button",{onClick:o(()=>{B(),i(M.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!M.
state?.busy,onClick:o(()=>{B(),M.pending?c(M.pending):l(M.game)},"onClick"),role:"menuitem",title:M.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),
M.pending?"Discard":"Stop editing"]})]}):null,G=e.filter(Z=>Z.game).map(Z=>Z.title),z=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,q=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>j("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Z,le)=>m("button",{"aria-current":n===Z.key?"true":void 0,className:`cs-b-game${Z.
state?.waiting?" wait":""}`,onClick:o(()=>j(Z.key),"onClick"),onContextMenu:o(Q=>{Z.stored&&(Q.preventDefault(),P(Z,Q.clientX,Q.clientY))},"onContextMenu"),onKeyDown:o(Q=>{if(Z.stored&&(Q.key==="Conte\
xtMenu"||Q.shiftKey&&Q.key==="F10")){Q.preventDefault();let H=Q.currentTarget.getBoundingClientRect();P(Z,H.left+40,H.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(cg,{game:Z.game}),
m("span",{className:"nm",children:[a("b",{children:Z.title}),a("small",{children:Z.sub})]}),fp(Z.state),le<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",le+1]}):null]},Z.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Y=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(Z=>x(Z.target.value),"onChange"),onKeyDown:o(Z=>{Z.key==="Enter"&&R[0]&&(Z.preventDefault(),j(R[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:R.map(Z=>m("button",{className:"cs-b-game",onClick:o(()=>j(Z.id),"onClick"),role:"menuitem",type:"button",children:[a(cg,{game:Z}),m("span",{className:"nm",children:[a("b",{children:Z.
title}),a("small",{children:LA(Z)})]}),a("span",{className:"go",children:"Start editing"})]},Z.id))},"shelf"),R.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:S?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?B():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevr\
on-down",size:14})]}),E?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:C.filter(Z=>Z.state?.waiting).map(Z=>Z.title).join(", "),type:"button",children:`${E} needs you`}):k?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${k} working`]}):K?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:v,role:"menu",children:[...f==="library"?Y:q,_]}):null]})}o(pg,"BuildSwitcher");var hp=126,ug=560;function FA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(FA,"shelfOrder");function zA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(zA,"labelNote");function jA(e,t,n){let r=Math.max(1,Math.floor((e+26)/hp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(jA,"shelfFit");function mg({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[i,l]=N({width:5*hp,height:ug});I(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*hp),height:u.clientHeight}),
"measure");return h(),Nt(h,u)},[]);let c=FA(e);if(!c.length||i.height<ug)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,jA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ks,{game:u.game,label:`${u.title}, ${u.sub}`,note:zA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[fp(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(mg,"CartShelf");var As={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function Xt({ctx:e,href:t,children:n,variant:r="link"}){return m(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(D,{name:"link-external",size:12})]})}o(Xt,"ExternalLink");function fg({command:e}){return m("div",{style:{...Bd.row,gap:4},children:[a("code",{className:"font-mono",style:Bd.code,children:e}),
a(Zo,{appearance:"icon",label:"Copy command",text:e})]})}o(fg,"CommandLine");async function Zt(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
O.notify({kind:"info",message:s?n:t})}}o(Zt,"revealOrCopy");var UA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},WA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},qA=new Map(Object.entries(WA).flatMap(([e,t])=>t.map(n=>[n,e]))),hg=o(e=>UA[qA.get(String(e??"").toLowerCase())]??null,"providerBrand");var $A=[`${W}-session`,"page-art"];function Bo(e=null){let{data:t}=ke({queryKey:$A,queryFn:o(()=>e(sf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(Bo,"usePageArt");function gg(e){let t=Bo()?.logos,n=hg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(gg,"useProvider\
Logo");var bg="gameJobs",Ti=he(null),gp=new Set,Ro=he({}),Mo=he(0),HA={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Fr=o(e=>HA[e?.
kind]??"Working…","jobLabel"),tt=o(e=>e?.state==="running","running");function xg(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&bp(e,n.payload)}),t("plugin.hermretro.updates",()=>Mo.set(Mo.get()+1)))}o(xg,"watchJobs");function bp(e,t){let n=Ro.get()[t.id];Ro.set({...Ro.get(),[t.id]:t}),!tt(t)&&n?.state!==
t.state&&(Mo.set(Mo.get()+1),YA(t),QA(e,t))}o(bp,"record");function YA(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Qn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Qn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(YA,"removed");function QA(e,t){Gr(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&O.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&O.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Lr(e,t.id))}o(QA,"settle");function Gr(e){return Ti.get()===null&&
Ti.set(e.storage.get(bg,{})??{}),Ti.get()}o(Gr,"started");function xp(e,t){e.storage.set(bg,t),Ti.set(t)}o(xp,"keep");function Lr(e,t){let{[t]:n,...r}=Gr(e);xp(e,r)}o(Lr,"forget");function Dn(e){return Gr(
e),ie(Ti)}o(Dn,"useStarted");async function en(e,t,n){let r=Yn();xp(e,{...Gr(e),[r]:{method:t,params:n}}),gp.add(r);let s;try{s=await Ce(t,{...n,requestId:r})}catch(i){return i instanceof Nn||xe(i).notLoaded?
(Lr(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{VA(e,r)}return s?.ok===!0&&s.job?(bp(e,s.job),{job:s.job}):(Lr(e,r),{error:s?.error||"The change could not start."})}o(en,"startJob");function VA(e,t){
gp.delete(t);let n=Gr(e)[t];n&&xp(e,{...Gr(e),[t]:{...n,sentAt:Date.now()}})}o(VA,"sent");function JA(e,t,n){return!gp.has(t)&&(Gr(e)[t]?.sentAt??0)<n}o(JA,"couldSee");function Po(e,t,n){let r=je(),s=ie(
Ro),i=ie(Mo),l=Dn(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(tt)||(n??[]).some(u=>tt(u.job)),p=ke({queryKey:[W,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ce(
nf,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),h=p.data.askedAt??0,f=o(b=>!u.has(b)&&JA(e,b,h),"gone");for(let b of p.data.jobs)bp(e,b);for(let b of Object.keys(Gr(e)))f(b)&&Lr(e,b);let g=Object.values(Ro.get()).filter(b=>tt(b)&&
f(b.id));g.length&&(Ro.set(Object.fromEntries(Object.entries(Ro.get()).filter(([b])=>!g.some(x=>x.id===b)))),Mo.set(Mo.get()+1))},[p.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[W,"games"]}),r.invalidateQueries(
{queryKey:[W,"gameBuildStatus"]}))},[i]),s}o(Po,"useJobs");function zr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&tt(r))??n}o(zr,"jobFor");function _i({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=N(null),[l,c]=N("");async function d(p){c("");try{let u=await Ce(cn,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Je(u,"sign in"))}}return o(d,"signIn"),I(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),m("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?m(Ve,{children:[s.userCode?m(Ve,{children:[a("code",{children:s.userCode}),a(Zo,{label:"Copy code",text:s.userCode}),a(Xt,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(U,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(U,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):m(Ve,{children:[a(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),m(Xt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):m(Ve,{children:[t.installer?a(U,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(Xt,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(_i,"GithubSetup");function yl({ctx:e,game:t,busy:n}){let[r,s]=N(!1),i=L(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),m(Ve,{children:[m(U,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(D,{name:"link-external",size:13}),"Share"]}),a(ct,{open:r,onOpenChange:s,children:r?a(nS,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(yl,"S\
hareButton");function yg(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(yg,"size");function yp({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>m("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(D,{name:l,size:14}):null,i]},s))})}o(yp,"Choices");
function ar({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(ar,"Row");function XA({game:e,report:t,github:n}){let r=In(e,!0),s=Bo(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&yg(i.reduce((d,p)=>d+p.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Jt,{disabled:!0,image:r,title:l}):a(D,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(D,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),
"No GitHub access"]})]})}o(XA,"GameSummary");function wp(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(wp,"setupProblem");function ZA({files:e,changed:t,warnings:n}){let[r,s]=N(null),i=L(
null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[
m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(ar,{name:d.path,children:m("code",{children:[l?.has(d.path)?"Changed · ":"",yg(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(ZA,"ReviewDetails");function eS({ctx:e,result:t,close:n}){let r=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.version]}),m("div",{className:"cs-share-actions",children:[r.url?a(Xt,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(U,{variant:"outline",onClick:()=>{Zt(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(U,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(U,{onClick:n,children:"Done"})]})]})}o(eS,"Result");var tS={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function nS({ctx:e,game:t,close:n,opener:r}){let s=Po(e,"share",[t]),i=Dn(e),[l,c]=N(()=>Object.keys(i||{}).find(J=>i[J].params.id===t.id&&[pi,cn].includes(i[J].method))),
d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===cn?"publish":"export")),h=p==="publish",[f,g]=N({mode:"source",format:"folder"}),[b,x]=N(null),[y,A]=N(!1),[w,v]=N(null),[C,E]=N(!1),[k,K]=N(""),
[S,R]=N(!1),[B,j]=N(0),P=L(0),M=o(()=>j(J=>J+1),"refresh"),_=!!(l&&(!d||tt(d))),T=["installCli","installGit"].includes(d?.kind),G=d?.result&&!T?d.result:b?.settled?b:null;I(()=>{d?.state==="failed"?(K(
d.error?.error||"Try again."),c(null),A(!1),x(null)):T&&d?.state==="succeeded"?(c(null),M()):l&&!d&&!i?.[l]&&(c(null),K("Connection lost. Check the destination before retrying."))},[l,d,i,T]);async function z(J){
let se=++P.current;R(!0),K("");try{if(h&&!J){let Be=await Ce(cn,{action:"status"});if(se!==P.current)return;if(!Be?.ok)throw new Error(Be?.error||"Could not check GitHub setup.");if(v(Be),!Be.git||!Be.
gh){x(null);return}}let ce=await Ce(pi,{...f,id:t.id,kind:p,action:"review"});if(se!==P.current)return;if(!ce||ce.error){K(ce?.error||"Could not review the game."),x(Be=>Be&&{...Be,review:null});return}
h&&ce.blocking?.some(wp)?E(!0):h&&ce.github?.signedIn&&E(!1),x(ce),A(!!(J&&ce.review))}catch(ce){se===P.current&&K(Je(ce,"review the game"))}finally{se===P.current&&R(!1)}}o(z,"review"),I(()=>(l||z(!1),
()=>{P.current+=1}),[p,B]);function q(J,se){P.current+=1,R(!1),K(""),A(!1),x(ce=>ce&&{...ce,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(ce=>({...ce,[J]:se,...J==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(J)&&M()}o(q,"change");function Y(){E(!1),x(J=>J&&{...J,blocking:J.blocking?.filter(se=>!wp(se))}),M()}o(Y,"signedIn");function Z(J){
J!==p&&(x(null),v(null),E(!1),A(!1),u(J))}o(Z,"tab");async function le(J){R(!0),K("");let se=J!=="confirm",ce=await en(e,se?cn:pi,se?{action:J,id:t.id}:{action:J,id:t.id,kind:p,review:b.review});R(!1),
ce.error?(K(ce.error),A(!1),x(null)):c(ce.job?.id||ce.requestId)}o(le,"begin");async function Q(){try{let J=await Ce(pi,{action:"cancel",id:t.id,requestId:l});J?.ok||K(J?.error)}catch(J){K(Je(J,"cance\
l sharing"))}}o(Q,"cancel");async function H(){let J=await e.os.pickOpenPath({directories:!0,title:"Export destination"});J&&q("destination",J)}o(H,"browse");function te(J,se,ce,Be){let qe=(y&&se!=="b\
ump"?ce:f[se])??ce??"";return a(ar,{name:J,children:se==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"aria-label":J,value:qe,onChange:De=>q(se,De.target.value)}),
m("button",{type:"button",onClick:()=>{H()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):Be?a("select",{"aria-label":J,value:qe,onChange:De=>q(se,De.target.value),
children:Be.map(De=>a("option",{value:De,children:De},De))}):a("input",{"aria-label":J,value:qe,maxLength:se==="changes"?300:void 0,onChange:De=>q(se,De.target.value)})})}o(te,"field");let oe=b?.manifest,
V=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],$=b?.blocking||[],ue=h&&w&&(!w.gh||!w.git||C),F=ue?$.filter(J=>!wp(J)):$,ne=b?.warnings?.find(J=>J.code==="PUBLIC_HISTORY"),ae=(b?.
warnings||[]).filter(J=>J.code!=="PUBLIC_HISTORY"),ye=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",we=f.format==="zip"?"Export ZIP":"Export folder",Ie=b?.review&&
(!h||y);function pe(J){r.current?.isConnected&&(J.preventDefault(),r.current.focus({preventScroll:!0}))}return o(pe,"restoreFocus"),m(dt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:pe,children:[m(ot,{children:[a(st,{children:"Share game"}),!G&&!_?m(Ve,{children:[a(yp,{label:"Destination",value:p,change:Z,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
G?a(eS,{ctx:e,result:G,close:n}):_?m("div",{className:"cs-share-result",role:"status",children:[tS[d?.step]||"Connecting…",d&&!T&&["starting","checking"].includes(d.step)?a(U,{variant:"outline",onClick:()=>{
Q()},children:"Cancel"}):null,k]}):m(Ve,{children:[m("div",{className:"cs-share-body",children:[a(XA,{game:t,report:b,github:h}),a(ar,{name:"Contents",children:y?a("strong",{children:f.mode==="source"?
"Source":"Game only"}):a(yp,{label:"Contents",value:f.mode,change:J=>q("mode",J),choices:[["source","Source"],["game","Game only"]]})}),oe?a(ar,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,h?ue?m(Ve,{children:[w.git&&w.gh&&V.length?a(ar,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:J=>q("account",J.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),V.map(J=>a("option",{value:J,children:J},J))]})}):null,a(_i,{ctx:e,setup:w,install:le,refresh:Y})]}):b?.github?.signedIn?m(Ve,{children:[V.length>1&&!y?te("Acco\
unt","account",b.github.login,V):m(ar,{name:"Account",children:["@",b.github.login]}),b.published||y?a(ar,{name:"Repository",children:a("code",{children:b.repo.name})}):te("Repository","repo",b.repo.name),
te("License","license",b.licence,b.licenses),te("Copyright","copyright",b.copyright),b.published?te("Version bump","bump","patch",["patch","minor","major"]):null,te("Changelog","changes",b.changes||f.
changes),b.published?m("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(J=>a(ar,{name:"v"+J.version,children:m("code",{children:[J.commit.slice(
0,8)," · ",J.source?"Source":"Game only"]})},J.commit))]}):null]}):null:m(Ve,{children:[a(ar,{name:"Format",children:a(yp,{label:"Format",value:f.format,change:J=>q("format",J),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),te("Destination","destination",b?.destination),te("Name","name",b?.name)]}),k?a("div",{role:"alert",children:k}):null,F.map((J,se)=>a("div",{role:"alert",children:J.message},
se)),ne?a("div",{className:"cs-share-warn",children:ne.message}):null,b?.removed?.length?m("details",{open:!0,children:[m("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(J=>a("div",{children:J},J))]}):null,oe||ae.length?a(ZA,{files:oe,changed:h&&b.changed,warnings:ae}):null]},p),m("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(
!1):n,children:y?"Back":"Cancel"}),ue?a("button",{type:"button",disabled:S,onClick:M,children:"Check again"}):m("button",{type:"button",className:"cs-share-primary",disabled:S||h&&b?.github?.signedIn&&
!f.changes?.trim()&&!k,onClick:()=>Ie?void le("confirm"):void z(!0),children:[a(D,{name:h?"cloud-upload":"desktop-download",size:15}),S?"Checking…":Ie?h?ye:we:h?"Review upload":"Review export"]})]})]})]})}
o(nS,"SharePanel");var wg=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${We};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${X};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secon\
dary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${We};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${X};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${X};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${We};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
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
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${We};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var vg=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${We};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var kg=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${X};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function lr(e,t={},n){try{return await Ce(Jm,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(lr,"askDevice");var vp=he(0),kp=he(0),Ii=new Map,rS=["scanning","dispatching","flashing"],oS={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},sS=o(
()=>vp.set(vp.get()+1),"followFlashes"),Ag=o(()=>kp.set(kp.get()+1),"forgetDeviceStatus");function Sg(e){e?.requestId&&Ii.set(e.requestId,bn(e)?"following":"told"),sS()}o(Sg,"followFlash");var bn=o(e=>!!e&&
e.phase!=="settled","writing");function wl(e){return bn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":oS[e?.outcome]??null}o(wl,"flashLabel");function Eg(e){e.outcome===
"succeeded"?O.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&O.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Eg,"tell");function iS(e){for(let t of e){let n=Ii.get(t.requestId);bn(t)?n!=="told"&&Ii.set(t.requestId,"following"):n==="following"&&(Ii.set(t.requestId,"told"),Eg(t))}}o(iS,
"observe");function Ap(e){let t=je(),n=ie(vp),r=ie(kp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ke({queryKey:[W,"deviceInstall",r],queryFn:o(()=>lr("status"),"queryFn"),enabled:n>
0||s.some(bn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(bn)||rS.includes(u?.session?.state)||s.some(bn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{iS(l),l.some(p=>p.phase==="\
settled"&&Ii.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await lr("check",{game:p.id});u.ok!==!0?O.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?O.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Eg(u.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}o(Ap,"useDeviceOps");function Cg(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Cg,"Art");function Kg({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(Xt,{ctx:e,href:As.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Kg,"Footer");function vl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(vl,"PageHead");function Ss({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(Et,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ss,"AsyncButton");function Ng({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(U,{onClick:o(()=>{Zt(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Ng,"GamesFolder");function kt({children:e}){return a("p",{className:"cs-lede",children:e})}o(kt,"Lede");function Bg({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Bg,"Chip");
function jr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(jr,"Small");function Rg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Rg,"Facts");var To=he(null),Mg=o(()=>ie(To),"useFlash"),aS={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function kl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?aS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(kl,"installBlocked");var Sp=o(e=>To.get()===e,"current");function Es(e,t){let n={...e,...t};return To.set(n),n}o(Es,"show");async function Di(e,t){let n=Es({surface:t,game:e},{step:"finding"}),r=await lr(
"devices",{game:e.id},12e4);if(!Sp(n)){r.session&&lr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Es(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(To.set(null),O.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Es(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Ep(i,s[0].choice)}o(Di,"startFlash");async function Ep(e,t){let n=Es(e,{step:"reading"}),r=await lr("confirm",{session:e.session,choice:t});if(Sp(n)){if(r.ok!==!0){
Al(),O.notify({kind:"error",message:r.error||"The game could not be read."});return}Es(n,{step:"confirm",facts:r})}}o(Ep,"chooseDevice");async function Pg(e){let t=Es(e,{step:"sending"}),n=await lr("f\
lash",{session:e.session,confirm:e.facts.confirm});Sp(t)&&To.set(null),Sg(n.record),n.ok!==!0&&O.notify({kind:"error",message:n.error||"Install failed."})}o(Pg,"confirmFlash");function Al(){let e=To.get();
!e||e.step==="sending"||(To.set(null),e.session&&lr("cancel",{session:e.session}))}o(Al,"closeFlash");var lS=36e5;function Tg(e){let t=je();ke({queryKey:[W,"gameUpdates",e],queryFn:o(async()=>{let n=await Ce(Zm,{});return n&&t.invalidateQueries({queryKey:[W,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:lS,refetchOnWindowFocus:!1,retry:!1})}o(Tg,"useUpdateCheck");function _g(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(_g,"updateLabel");var Dg="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Ig={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function cS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Mt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Ht(e,t,lg(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>Ht(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>Ht(e,t,Mi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se} shows it beside \
the chat when it is built.`,run:o(()=>Ht(e,t,Mi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(cS,"primaryAction");function dS(e,t,n,r){
let s=t.install,i=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!s&&t.source&&i)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let l=s.previous,c=l?.mode&&l.mode!==
s.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),p=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):
null;return[s.mode==="game+source"&&i?r("tools","Build ROM",()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||s.local?r("cloud-download",s.local?"Impor\
t another version":s.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&s.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):null,p?r("history","Version\
 history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",d?`Go back to ${d}`:"Go ba\
ck",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>p||s.local?n.preview(t):n.reinstall(t)):null]}o(dS,"changeRows");function pS({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,
onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,g]=N(!1),[b,x]=N(!1),y=L(null),A=t.displayTitle||t.title,w=cS(e,t,u),v=!["failed","unbuilt","romChanged"].includes(t.state),C=t.card??null,
E=n?.cover??t.cover,k=C?.complete&&(t.imageVersion?E:!0),K=!Mt(t),S=kl(t,{hardwareOn:l,busy:r});I(()=>{if(!f)return;let P=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],
"items"),M=o(T=>{y.current&&!y.current.contains(T.target)&&g(!1)},"onDown"),_=o(T=>{if(T.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(T.key==="ArrowDown"||T.key===
"ArrowUp"){let G=P(),z=G.indexOf(document.activeElement);T.preventDefault(),G[(z+(T.key==="ArrowDown"?1:G.length-1))%G.length]?.focus?.()}},"onKey");return P()[0]?.focus?.(),window.addEventListener("m\
ousedown",M),window.addEventListener("keydown",_),()=>{window.removeEventListener("mousedown",M),window.removeEventListener("keydown",_)}},[f]);let R=o(async P=>{g(!1),x(!0);try{await P()}finally{x(!1)}},
"run"),B=o((P,M,_,{disabled:T=!1,why:G}={})=>m("button",{disabled:T,onClick:o(()=>{R(_)},"onClick"),role:"menuitem",title:G,type:"button",children:[a(D,{name:P,size:13}),a("span",{children:M}),G&&T?a(
"em",{children:G}):null]},M),"item"),j=[...dS(e,t,s,B),t.state==="changed"&&t.webExport?B("play","Play last build",()=>u(t.id)):null,v?B("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!S,
why:S??void 0}):null,i?.outcome==="unknown"&&d?B("question","Check",()=>d(t)):null,K?B("comment-discussion","Open its chat",()=>Ht(e,t)):null,K&&!k&&h?B("sparkle",E?"Finish card":"Make cover art",()=>h(
t)):null,t.projectRoot?B("folder-opened","Show in folder",()=>Zt(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?B("trash","Delete",()=>p(t),{disabled:r,
why:r?"Busy":void 0}):null,a(Rr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:B}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:y,children:[a(Et,{label:w.title,children:m(
"button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{R(w.run)},"onClick"),type:"button",children:[a(D,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expan\
ded":f,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(D,{name:"chevron-down",size:12})}),f&&
!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:j}):null]})}o(pS,"GameActions");function uS({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?
m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(uS,"LayoutTag");function mS({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(mS,"DuplicateTag");var fS={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function hS({game:e,job:t,deviceOp:n}){if(tt(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Fr(t)]});let r=wl(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return bn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",_g(e.install.update)):r?s(fS[n.outcome]??"bad",r):null}o(hS,"ChangeTag");function Og({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,g]=Or(t),b=t.displayTitle||t.title,x=t.card??null,y=tt(n)||bn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!y,[v,C]=Ig[t.state]??
(t.state==="unchecked"?[]:Ig.unbuilt),E=C?ag(t,{kind:!1}):[],k=E[E.length-1];return m("article",{className:"cs-gcard",children:[a(Jt,{disabled:!w,image:f,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:E.join(" · "),children:[C?m("span",{className:`cs-gst ${v}`,children:[a("i",
{}),C]}):null,a("span",{children:k}),a(hS,{deviceOp:s,game:t,job:n}),a(uS,{layout:t.layout}),a(mS,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[a(pS,{ctx:e,game:t,image:f,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(yl,{ctx:e,game:t,busy:y})]})]})}o(Og,"GameCard");var Ur=he(null),gS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Lg(e){let t={
game:e,plan:null};Ur.set(t);let n;try{n=await Ce(ci,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(Ur.get()===t){if(n?.ok!==!0){Ur.set(null),O.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Ur.set({game:e,plan:n})}}o(Lg,"askDelete");var Gg=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function bS(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:gS[e.code]??"Not now"}o(bS,"why");function Fg({ctx:e}){let t=ie(Ur),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{Ur.
set(null);let c=await en(e,ci,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&O.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=bS(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[Gg(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Gg(l.part,
n.choices.length===1)},l.part)}):[];return a(ct,{open:!!t,onOpenChange:o(l=>{l||Ur.set(null)},"onOpenChange"),children:t?m(dt,{className:"cs-delete",children:[a(ot,{children:a(st,{children:`Delete ${r}\
?`})}),n?null:a(et,{quiet:!0,children:"Reading the game…"}),a(zt,{children:[...i,a(U,{onClick:o(()=>Ur.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Fg,
"DeleteDialog");var zg=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function xS(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(xS,"lastFlashedLine");function Sl({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Sl,"Fact");function El({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(El,"Notes");function yS(e){if(e.step==="finding")return a(et,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(El,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Ep(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:zg(t)},t.choice))}),a(El,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(Sl,{label:"Version",value:t.version??"—"}),a(Sl,{label:"Device",value:zg(t.device)}),
a(Sl,{label:"ROM size",value:vt(t.sizeBytes,{unit:"KB"})}),a(Sl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:xS(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(El,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(et,{children:"Re\
ading the game…"}),a(El,{diagnostics:e.diagnostics})]})}o(yS,"body");function wS(e){let t=a(U,{disabled:e.step==="sending",onClick:Al,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{Di(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{Pg(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(wS,"actions");function Cp({surface:e}){let t=Mg(),n=!!(t&&t.surface===e);return a(ct,{open:n,onOpenChange:o(
r=>{r||Al()},"onOpenChange"),children:n?m(dt,{className:"cs-flash",children:[a(ot,{children:a(st,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),yS(t),a(zt,{children:wS(t)})]}):null})}
o(Cp,"FlashDialog");function vS(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(vS,"blocker");var kS=60,jg=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function AS(e,t){return[...e].length>kS?"Too long":t.some(n=>jg(n)===jg(e))?"Taken":null}o(AS,"titleBlocker");var SS=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Kp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Kp,"List");function ES({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Kp,{items:[...e.deleted,...n?[SS(n,"chat")]:[]],title:"Deleted"}),a(Kp,{items:e.replaced,title:"Replaced"}),a(Kp,{items:e.added,title:"Added"})]})}
o(ES,"Changes");function Ug({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);I(()=>h(new Set),[e]),I(()=>rs("game\
s.removed",v=>{v?.left&&h(C=>new Set(C).add(v.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(v=>{i(null),n(v)},"choose"),b=o(async()=>{let v={plan:null};i(v);let C;try{C=await Ce(ci,{action:"plan",
id:l.id})}catch(E){C={ok:!1,error:Je(E,"overwrite games")}}if(C?.ok!==!0){f(),O.notify({kind:"error",message:C?.error||"The game could not be read."});return}i(E=>E===v?{plan:C}:E)},"overwrite"),x=o(()=>[
a(ot,{children:a(st,{children:`You already have ${l.title}`})},"head"),a(zt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let v=p?vS(
p):null;return[a(ot,{children:a(st,{children:`Overwrite ${l.title}?`})},"head"),p?a(ES,{changes:d,plan:p},"changes"):a(et,{quiet:!0,children:"Reading the game…"},"reading"),a(zt,{children:[a(U,{disabled:!p||
!!v,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:v??void 0,variant:"destructive",children:v?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:v})]}):"Overwrite"},"overwrite"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let v=s.title.trim(),C=AS(v,c.taken.filter(K=>!u.
has(K.id)).map(K=>K.title)),E=!!v&&!C,k=o(()=>{E&&g({choice:"rename",holder:l.id,title:v})},"submit");return[a(ot,{children:a(st,{children:"Rename"})},"head"),a(Ca,{"aria-label":"Title",autoFocus:!0,onChange:o(
K=>i({title:K.target.value}),"onChange"),onFocus:o(K=>K.target.select(),"onFocus"),onKeyDown:o(K=>{K.key==="Enter"&&!K.nativeEvent?.isComposing&&(K.preventDefault(),k())},"onKeyDown"),value:s.title},"\
title"),a(zt,{children:[a(U,{disabled:!E,onClick:k,size:"sm",title:C??void 0,variant:"default",children:C?m("span",{children:["Rename",a("em",{className:"cs-why",children:C})]}):"Rename"},"rename"),a(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ct,{open:!!(t&&d),onOpenChange:o(v=>{v||f()},"onOpenChange"),children:t&&d?a(dt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(Ug,"ConflictDialog");var cr="game+source",Wg=o(e=>e.version&&"v"+e.version,"version"),Bp=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),qg=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Np=o(e=>e.filter(Boolean).join(" · "),"join"),Cl=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function $g({game:e,library:t}){let n=Bo(),
r=In(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Jt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o($g,"Cart");function _o({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(_o,"Row");function Hg({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[a($g,{game:e,library:t}),m("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Np([e.author,Wg(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Np([qg(e),Bp(e),e.licence])})]})]})}o(Hg,"Hero");function CS({report:e}){let[t,n]=N(!1);if(!e?.ok)return null;let r=e.files??[];return m(Ve,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Cl(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>m("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:Cl(s.size)})]},s.path))}):
null]})}o(CS,"Files");function Yg({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],h=["game",cr].filter(x=>c[x]?.ok),f=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[cr]?.ok&&!d))],g=[...new Set(f.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return m(Ve,{children:[m("div",{className:"\
dl-origin",children:[a(D,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:m("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(Hg,{game:e}),h.length?a(_o,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(_o,{name:"ROM",children:d?m("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",Cl(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===cr&&e.project?a(_o,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(_o,{name:b?"GitHub account access":"Connection",children:m("div",{className:"dl-yes",children:[a(D,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===cr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(CS,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(Yg,"PackageDetails");function Qg({answer:e,mode:t,
result:n}){let r=t===cr;return m("div",{className:"dl-hero",children:[a($g,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Np([Wg(e),r?Bp(e):qg(e),Cl(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(Qg,"Ready");function Vg({game:e,approval:t}){return m(Ve,
{children:[a(Hg,{game:{...e,...t},library:e}),a(_o,{name:"Imported from",children:a("code",{children:t.origin})}),a(_o,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(_o,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Bp(t)})}),m("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(Vg,"BuildDetails");var KS=64*1024*1024,Rp=192*1024;function Jg(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(Jg,"selected");async function NS(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return Jg(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(NS,"dropped");async function BS(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(BS,"encode");async function Xg(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((f,{file:g})=>f+g.size,0);if(l>KS||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function h(){if(!n())throw new Error("\
Cancelled");let f=await Ce(Jn,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!f?.ok)throw new Error(f?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(h,"flus\
h");try{for(let{file:f,path:g}of s)for(let b=0;b<f.size||b===0;b+=Rp){if(!n())return null;let x=f.slice(b,b+Rp);(p+x.size>Rp||d.length>=64)&&await h(),d.push({path:g,offset:b,data:await BS(x)}),p+=x.size}
return d.length&&await h(),n()?await Ce(Jn,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Ce(Jn,{action:"discard",requestId:t}).catch(()=>{})}}o(Xg,"transferF\
iles");function Zg({select:e}){let t=L(null),n=L(null),r=o(s=>{s.target.files.length&&e(Jg(s.target.files)),s.target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(NS(s.dataTransfer))},children:[a(D,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),m("div",{className:"dl-buttons",children:[m(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(D,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(D,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(Zg,"Import");function RS(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(RS,"origin");var eb=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),tb=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Oi({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}o(Oi,"Primary");function nb({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=N(!!(t.game?.install?.local&&!t.build)),[p,u]=N(()=>RS(t.game)),[h,f]=N(null),[g,b]=N(null),[x,y]=N(null),[A,w]=N("game"),[v,C]=N(!1),[E,k]=N(null),[K,S]=N(
null),[R,B]=N(!1),[j,P]=N(!1),[M,_]=N(null),[T,G]=N(t.build?t.game:null),[z,q]=N(null),Y=L(0),Z=Dn(e),le=r[M],Q=le?.state==="succeeded"&&le.result?.id?le.result:null,H=eb(x),te=s.find(me=>me.id===(H?.
id??x?.conflict?.holder.id)),oe=Object.values(r).find(me=>me.kind==="install"&&me.game===x?.id&&tt(me)),V=j||tt(le)||!!(M&&!le&&Z[M]),$=V||!!oe||te&&tt(zr(r,te)),ue=["SOURCE_MOVED","PREVIEW_EXPIRED"].
includes(le?.error?.code),F=H&&H.commit===x.commit&&(x.local||H.ref===x.source.ref)&&H.mode===A,ne=F&&(H.repair??te?.install?.repair),ae=F&&!ne,ye=c?"Import":"Download",we=ne?"Restore ROM":ae?"Install\
ed":H?.mode===A?"Update":ye+(A===cr?" source":" game"),Ie=Q&&!T,pe=Q?.playable===!0,J=T?"Allow build?":Ie?(pe?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function se(){Y.current++,C(
!1),k(null),y(null),f(null),b(null),S(null),_(null),l(null)}o(se,"reset");async function ce({selection:me,access:Ge=null,build:Re,chooseAccount:En=!1}={}){se();let an=Y.current,St=o(()=>an===Y.current,
"active");C(!0),f(Ge);try{if(En){let at=await Ce(Jn,{action:"accounts"});if(!St())return;at?.accounts?.length?b(at.accounts):S({message:at?.error||"No signed-in GitHub accounts found.",code:"GITHUB_AC\
CESS"});return}let Qe=Re?{action:"buildPreview",id:Re.id}:{previewLink:p.trim(),...Ge?{account:Ge}:{}},ve=me?await Xg(me,Yn(),St,k):await Ce(Jn,Qe,66e4);if(!St())return;if(ve?.ok)if(Re)q(ve.approval);else{
let at=eb(ve),tn=t.source&&at&&at.id===t.game.id&&!ve.local?cr:at?.mode??"game";w(ve.modes[tn]?.ok?tn:ve.modes.game?.ok?"game":cr),y(ve),l(ve.id)}else{let at=Qe.previewLink&&Qe.previewLink.length<=2048&&
ve?.code==="BAD_PARAMS";S({message:at?"Reload HermRetro to preview this game.":tb(ve),code:ve?.code})}}catch(Qe){St()&&S({message:me?Qe.message:Je(Qe,"read game links")})}finally{St()&&C(!1)}}o(ce,"pr\
eview"),I(()=>(t.build?ce({build:t.game}):p&&ce(),()=>{Y.current++}),[]),I(()=>{(le?.state==="needsChoice"||le?.state==="succeeded"&&(!Q||T))&&n()},[le?.state]);async function Be(me){if(V)return;if(!T&&
x.conflict&&!me){B(!0);return}B(!1),P(!0),S(null);let Ge=T?{action:"build",id:T.id,approval:z}:{reviewedSource:x.source,commit:x.commit,mode:A,title:x.title,identity:x.id,...H?{holder:H.id,reviewedMode:!0}:
{},...me?{conflict:me}:{}},Re=await en(e,di,Ge);P(!1),Re.error?S({message:Re.error}):_(Re.job?.id??Re.requestId)}o(Be,"start");async function qe(){if(!V||T)return n();if(tt(le))try{let me=await Ce(di,
{action:"cancel",requestId:le.id,game:le.game});me?.ok?n():S({message:tb(me)})}catch(me){S({message:Je(me,"cancel download")})}}o(qe,"cancel");function De(me){se(),d(me)}o(De,"tab");function $e(me){se(),
u(me)}o($e,"change");function re(){n(),pe?i(Q.id):Ht(e,{id:Q.id,source:!0})}o(re,"finish");function ge(){let me=s.find(Ge=>Ge.id===Q.id)??{...x,id:Q.id};G(me),ce({build:me})}o(ge,"build");let Te=K?.message||
le?.error?.error,Oe=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),ze=v&&E!==null&&E<100?"Importing "+E+"%":"Reading…";return a(ct,{open:!0,onOpenChange:me=>{me||n()},children:m(dt,{className:"cs-share cs-down\
load",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:me=>{me.preventDefault(),t.opener?.focus?.()},children:[m(ot,{children:[a(st,{children:J}),!Ie&&!T?m("div",{className:"\
cs-share-options",children:[m("button",{disabled:V,"aria-pressed":!c,onClick:()=>De(!1),children:[a(D,{name:"github",size:16}),"GitHub"]}),m("button",{disabled:V,"aria-pressed":c,onClick:()=>De(!0),children:[
a(D,{name:"folder-opened",size:16}),"Import"]})]}):null]}),m("div",{className:"cs-share-body",children:[T?z?a(Vg,{game:T,approval:z}):null:Ie?a(Qg,{answer:x,mode:A,result:Q}):x?a(Yg,{answer:x,mode:A,setMode:w,
edit:se,account:h,busy:V}):c?v?null:a(Zg,{select:me=>ce({selection:me})}):m("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[a(D,{name:"\
link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:me=>$e(me.target.value),onKeyDown:me=>{me.key==="Enter"&&p.trim()&&!v&&ce()}}),
p?a("button",{"aria-label":"Clear link",onClick:()=>$e(""),children:a(D,{name:"close",size:15})}):null]}),m("div",{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),Oe?"SSH":h?"@"+h:
"No GitHub account access"]}),g?m("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(me=>m("button",{className:"dl-browse",onClick:()=>ce(
{access:me}),children:["@",me]},me))})]}):null]}),v&&(c||T)?a("p",{role:"status",children:ze}):null,oe&&!V?a("p",{role:"status",children:Fr(oe)}):null,Te?a("p",{role:"alert",children:Te}):null]}),m("d\
iv",{className:"cs-share-actions",children:[a("button",{disabled:V&&!tt(le),onClick:qe,children:Ie?"Done":T?V?"Close":"Not now":"Cancel"}),V&&!T?a("button",{onClick:n,children:"Hide"}):null,T?a(Oi,{icon:"\
tools",disabled:!z||V,onClick:()=>Be(),children:V?"Building…":"Allow build"}):Ie?m("div",{className:"dl-buttons",children:[pe?null:m("button",{onClick:ge,children:[a(D,{name:"tools",size:15}),"Build\
 ROM"]}),a(Oi,{icon:pe?"play":"folder-opened",onClick:re,children:pe?"Play":"Open project"})]}):ue?a(Oi,{icon:"refresh",onClick:()=>c?se():ce(),children:c?"Choose again":"Preview again"}):x?a(Oi,{icon:"\
cloud-download",disabled:$||ae||!x.modes[A]?.ok,onClick:()=>Be(),children:V?Fr(le):we}):c?null:m("div",{className:"dl-buttons",children:[K?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>ce({chooseAccount:!0}),
children:"Use GitHub account"}):null,a(Oi,{icon:"arrow-right",disabled:v||!p.trim(),onClick:()=>ce(),children:v?ze:"Preview"})]})]}),x?.conflict?a(Ug,{conflict:x.conflict,mode:R?A:null,onChoose:Be,onClose:()=>B(
!1)}):null]})})}o(nb,"DownloadDialog");var MS=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function PS(e,t,n){let r=t.expect?.baseline??{},s=e?zr(n,e):null;return!e||tt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(PS,"changedSince");function TS(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(TS,"choiceTitle");function rb({ctx:e,jobs:t,games:n}){let r=Dn(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?PS(i,s,t):!1;I(()=>{s&&l&&Lr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Lr(e,s.id),d==="keep_mine"||!p)return;let u=await en(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&O.notify({kind:"error",message:u.error})},"choose");return a(ct,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Lr(e,s.id)},"onOpenChange"),children:m(dt,{className:"cs-d\
l-choice",children:[a(ot,{children:a(st,{children:TS(s?.expect)})}),a(zt,{children:MS.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(rb,"ChoiceDialog");async function Kl(e,t,n){let r=await en(e,t,n);r.error&&O.notify({kind:"error",message:r.error})}o(Kl,"changeGame");var ob=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Kl(e,di,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Kl(e,fd,{updateId:n.id}),"update"),goBack:o(n=>Kl(e,ef,{id:n.id}),"goBack"),reinstall:o(
n=>Kl(e,fd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function _S({job:e}){return m("article",{className:"cs-gcard",children:[a(ks,{disabled:!0,game:null,label:e.title,title:e.title}),m(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Fr(e)]})})]})]})}o(_S,"Installin\
g");function IS({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>zr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(tt).map(s=>`${n[s.
game]??s.title}: ${Fr(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(IS,"Announcer");function sb({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&tt(l)&&l.game!==s);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(_S,{job:l},l.id))]}):null,a(rb,{ctx:e,games:n,jobs:r}),a(IS,{games:n,jobs:r})]})}o(sb,"Downloaded");function DS({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(DS,"DeviceStrip");function ib({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Ap([e]),s=kl(e,{hardwareOn:t,busy:tt(e.job)||bn(r[e.id]??e.deviceOp)});return[a(Ss,{disabled:!!s,
icon:"desktop-download",run:o(()=>Di(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Cp,{surface:"bar"},"dialog")]}o(ib,"InstallButton");function OS({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(OS,"DeviceChip");function GS({games:e,ops:t}){let n=e.map(r=>[r,wl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(GS,"FlashAnnouncer");function LS({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(LS,"NewGameCard");function FS({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Ng,{ctx:e,path:t.data?.gamesDir},"folder"),[f,g]=N(null),[b,x]=N(null),y=ob(e,g),A=m(U,{onClick:o(K=>g({opener:K.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"\
cloud-download",size:14}),"Download"]},"download"),w=m(U,{onClick:c,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),v=[f?a(nb,{ctx:e,initial:f,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Cp,{surface:"shelf"},"flash"),a(Fg,{ctx:e},"delete"),a(GS,{games:u??[],ops:r.ops},"announce")],C=o(K=>a(Og,{ctx:e,game:K,job:zr(n,
K),changes:y,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Lg,onInstall:o(S=>Di(S,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},K.id),"card"),E=a(sb,{ctx:e,reviewing:b,cards:(u??
[]).filter(K=>K.section==="downloaded").map(C),games:u??[],jobs:n},"downloaded"),k=s?a(kt,{children:s}):null;return s&&!u?.length?[a(vl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:k}),a("div",{children:w})]},"err")]:u?u.length?[a(vl,{title:"Your games",children:[a(OS,{hardwareOn:i,onSetUpDevice:d},"hw"),A,a("span",
{style:{display:"contents"},children:w},"new")]},"head"),k?a("div",{role:"alert",children:k},"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(K=>K.section!=="downloaded").map(C),a(LS,{onNewGame:c},"new")]})]},"mine"),E,h,...v]:[a(DS,{hardwareOn:i,onSetUpDevice:d},
"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(kt,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[A,a(U,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Cg,{})]},"empty"),E,...v]:[a(vl,{title:"Your games"},"head"),a(et,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(FS,"GamesPage");function ab({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Po(e.ctx,e.viaProfile,e.games.
data?.games),s=Ap(e.games.data?.games);return Tg(e.viaProfile),a(FS,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Qn("games.coverReq\
uested",{game:i,prompt:Dg}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(ab,"Games");var lb=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${X};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-a\
ctions{
align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 \
0
0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direct\
ion:column;
gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${X};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:fl\
ex;
flex-direction:column;font:12px ${X};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-downlo\
ad
.cs-share-game .cs-cart{width:132px;flex:none}.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-tit\
le
p{font-size:14px;color:var(--ui-text-primary);line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${X};color:var(--ui-text-secondary)}\

.cs-download .cs-share-title{flex:1;min-width:0}.cs-download .dl-origin,.cs-download .dl-plain,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons,.cs-download \
.dl-choice{
display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;margin:20px 0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${X}}
.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button,.cs-download .dl-plain{color:var(--ui-accent);background:none;border:0;padding:0;font:600 12px/1 ${X}}.cs-download .cs-share-review{
position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-review code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.c\
s-download
.cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 12px/1.5 ${X};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{
font:12px/1.3 ${X};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:16px}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var\
(--ui-accent)
75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-s\
ize:24px}
.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${X};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui\
-stroke-secondary)}
.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${X};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link\
-entry
h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-\
download
.dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-butto\
ns{
justify-content:center}.cs-download .dl-label{font:12px/1.5 ${X}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;
justify-items:center;gap:15px;padding:26px 0}.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .cs-share\
-actions
.dl-plain{color:var(--ui-accent);border:none;padding:0}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;bo\
rder:0}
.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-download .dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert\
]{
color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-wrap:anywhere}.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disable\
d{
cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-game{gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:2\
2px}
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var cb={id:"games",label:"Games",Page:ab,css:[vg,lb,kg,wg],register:xg,listens:{"games.removed":Ag},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[yl],"emulator.barActions":[ib]}};var zS=o(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),pb=o(e=>new Date(e).toLocaleString(),"date"),Mp=o((e,t)=>e+" "+t+(e===1?"":"s"),"count"),jS={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function ub({files:e=[],commits:t}){let n=o(r=>e.reduce((s,i)=>s+
(i[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Mp(t,"commit")+" · ":"",Mp(e.length,"file"),e.some(r=>r.added||r.removed)?m(Ve,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}o(ub,"Files");function US({ctx:e,game:t,pull:n}){let r=In(t,!0),s=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[a(D,{name:s?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:s?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Xt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:pb(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[a(ub,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(Ve,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>m("p",{children:[m("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}o(US,"PullCard");function WS({draft:e,act:t,waiting:n}){let r=e.summary,s=r.destination,i=r.approval;return m("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[s.number?"Commit to #"+s.number:"New pull request"," · ",s.subdir||"/"]}):null,s?.repo?m(Ve,{children:[m("code",{children:[
"@",s.login," · ",s.private?"Private":"Public"," · ",s.repo," → ",s.base,s.tip?" · "+s.tip.slice(0,10):""]}),s.fork?m("code",{children:[s.forkId?"Branch in ":"Create fork ",s.fork,s.branch?" · "+
s.branch:""]}):null]}):null,i?m("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,s?.path?a("code",{children:s.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(ub,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Mp(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[a(U,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(U,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(U,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&s.number?"Update #"+s.number:jS[r.kind]})]})]})}o(WS,"Review");function qS({ctx:e,act:t}){let n=ke(
{queryKey:[W,"contributionSetup"],queryFn:o(()=>Ce(cn,{action:"status"}),"queryFn"),refetchOnMount:"always"});return n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not che\
ck GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(_i,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:()=>{
t("connected")}}),a(U,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"Done"})]}):null}o(qS,"Connect");function $S({game:e,local:t}){let[n,r]=N([]),[s,i]=N(null),[l,c]=N(!1),d=s||t.data,
p=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function u(h){c(!0);try{if(h)i(await Ce(go,{id:e.id,local:!0,account:h}));else{let f=await Ce(Jn,{action:"accounts"});
f?.accounts?.length?r(f.accounts):i({error:f?.error||"No signed-in GitHub accounts found."})}}catch(f){i({error:Je(f,"compare game files")})}finally{c(!1)}}return o(u,"compare"),p?m(Ve,{children:[a("s\
trong",{children:p}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.length?n.map(h=>m(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{u(h)},children:["@",h]},
h)):a(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{u()},children:"Use GitHub account"})}):null]}):d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,
")"]}),d.files.map(h=>a("code",{children:h},h))]}):null}o($S,"Comparison");function db({ctx:e,game:t,data:n,refresh:r,unread:s,busy:i,modal:l=!1,local:c}){let d=Po(e,"contributions",[t]),p=Dn(e),[u,h]=N(
()=>Object.keys(p||{}).find(S=>p[S].params.id===t.id&&[go,cn].includes(p[S].method))),[f,g]=N(""),[b,x]=N(!1),y=d[u],A=b||!!(u&&(!y||tt(y)));I(()=>{!u||tt(y)||!y&&p?.[u]||(y||g("Connection interrupted\
. Check the latest status."),y?.state==="failed"&&g(y.error?.error||"Try again."),h(null),r())},[u,y,p]);async function w(S){x(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(S)){let R=S===
"installCli",B=await en(e,R?cn:go,R?{action:S,id:t.id}:{action:S,id:t.id,review:n.draft?.key});B.error?g(B.error):h(B.job?.id||B.requestId)}else{let R=await Ce(go,{action:S,id:t.id,review:n.draft?.key,
event:n.events.at(-1)?.id});R?.ok||g(R?.error||"Try again."),r()}}catch(R){g(Je(R,"update contributions"))}finally{x(!1)}}o(w,"act");let v=n.pulls.filter(S=>S.state==="open"),C=n.pulls.filter(S=>S.state===
"merged").sort((S,R)=>String(R.mergedAt).localeCompare(String(S.mergedAt))),E=n.pulls.filter(S=>S.state==="closed"),k=o(S=>a(US,{ctx:e,game:t,pull:S},S.number),"card"),K=m(Ve,{children:[A?a("span",{role:"\
status",children:"Working…"}):null,f?a("p",{role:"alert",className:"cs-error",children:f}):null]});if(!l){let S=s.filter(M=>v.some(_=>_.number===M.number)&&(M.kind!=="offline"||n.error)),R=S.filter(
M=>["opened","updated"].includes(M.kind)).at(-1),B=S.filter(M=>!["opened","updated","retired","adopted"].includes(M.kind)),j=s.filter(M=>["synced","patch","build","retired","adopted"].includes(M.kind)),
P=R&&v.find(M=>M.number===R.number);return!A&&!f&&!n.draft&&!n.setup&&!n.pending&&!P&&!B.length&&!j.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[K,P?k(P):null,B.slice(
-4).map(M=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",M.number]})," ",M.text]},M.id)),j.map(M=>M.kind==="patch"?a(U,{variant:"link",size:"sm",onClick:()=>{Zt(e,M.text,"Patch path c\
opied.")},children:"Show patch in folder"},M.id):a("span",{children:M.text},M.id)),s.length&&(S.length||j.length)?a(U,{size:"inline",variant:"link",disabled:A,onClick:()=>{w("ack")},children:"Mark rea\
d"}):null,n.pending&&!A&&!n.draft?m("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting GitHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!A?a(qS,{ctx:e,act:w}):
null,n.draft?a(WS,{draft:n.draft,act:w,waiting:A||i}):null]})}return m("div",{className:"cs-pr cs-share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,
K,!v.length&&E.length?a(U,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w("refresh")},children:"Refresh"}):null,n.error?a("strong",{children:n.error}):null,v.length?m(Ve,{children:[m("div",{className:"\
cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Watching",n.checked?" · "+pb(n.checked*1e3):null,a(U,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w(
n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(U,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",v.length,")"]}),
v.map(k)]}):null,a($S,{game:t,local:c},c.dataUpdatedAt),n.patch?a(U,{size:"sm",variant:"link",onClick:()=>{Zt(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,C.length?m("d\
etails",{children:[m("summary",{children:["History (",C.length,")"]}),C.map(k)]},"merged"):null,E.length?m("details",{children:[m("summary",{children:["Closed (",E.length,")"]}),E.map(k)]},"closed"):null]})}
o(db,"Contributions");function mb(e,t,n,r){let s=je(),i=o(()=>{s.invalidateQueries({queryKey:[W,"contributions",t.id]}),s.invalidateQueries({queryKey:[W,"contributionFiles",t.id]}),s.invalidateQueries(
{queryKey:[W,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&t.source)),[c,d]=N(null),p=l&&c===t.id,u=ke({queryKey:[W,"contributions",t?.id,n],queryFn:o(()=>Ce(
go,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),h=ke({queryKey:[W,"contributionFiles",t?.id,n],queryFn:o(()=>Ce(go,{id:t.id,local:!0}),"queryFn"),enabled:p,refetchOnMount:"\
always",refetchOnWindowFocus:!1});I(()=>{l&&!r&&i()},[t?.id,n,r,l]);let f=u.data;if(!l||!f?.ok)return{};let g=f.pulls.filter(w=>w.state==="open"),b=f.events.slice(f.events.findIndex(w=>w.id===f.ack)+1),
x=b.some(w=>w.kind==="comment"&&g.some(v=>v.number===w.number)),y={game:t,ctx:e,data:f,unread:b,busy:r||f.draft?.session&&f.draft.session!==n,refresh:i},A=t.id+":"+n;return{header:t.install?m(Ve,{children:[
m(U,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[a(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":f.pulls.some(w=>w.state==="merged")?"History":
"Contributions",x||g.some(zS)||f.error?a("span",{className:"cs-pr-dot"}):null]}),a(ct,{open:p,onOpenChange:w=>d(w?t.id:null),children:p?m(dt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",children:[a(ot,{children:a(st,{children:"Contributions"})}),a(db,{...y,modal:!0,local:h},A)]}):null})]}):null,inline:a(db,{...y},A)}}o(mb,"useContributions");var fb="buildDrafts",Cs=new Map;function Pp(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}o(Pp,"key");function hb(e){let t=Ye(e,fb);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}o(hb,"history");function gb(e,t,n){if(!e.workspace||!t.persistent)return;let r=hb(e).filter(i=>i.key!==t.key&&i.key!==n),{text:s}=t.
value.get();s&&s.length<=32768&&r.unshift({key:t.key,text:s}),Ke(e,fb,r.slice(0,20))}o(gb,"save");function bb(e,t,n,r){let s=Pp(e,t,n),i=Cs.get(s);i&&(Cs.delete(s),i.key=Pp(e,r),i.persistent=!0,Cs.set(
i.key,i),gb(e,i,s))}o(bb,"bindDraft");function HS(e,t,n){let r=Pp(e,t,n);if(!Cs.has(r)){let s=!!(t||n?.gameIdentity),i=e.workspace&&s&&hb(e).find(l=>l.key===r);Cs.set(r,{key:r,persistent:s,value:he({text:i?.
text??"",attachments:[]})})}return Cs.get(r)}o(HS,"messageDraft");function YS(e,t,n){let r=o(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&gb(e,t)},"change"),s=o(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:s("text"),setAttachments:s("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=o(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}o(YS,"editMessage");
function xb(e,t,n){let r=HS(e,t,n);return YS(e,r,ie(r.value))}o(xb,"useMessageDraft");var xt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Ks=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Ns=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Nl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||xt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}o(Nl,"AttachmentCh\
ip");var Bs=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var yb=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),wb=new WeakMap;function Wr(e,t){let n=t?t.join(","):"plain",r=wb.get(e);if(r||(r=new Map,wb.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&yb.has(u)){let h=d[yb.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Wr,"paintSheet");function Tp(e){return e<16?0:e/2-8}o(Tp,"spriteOriginX");function dr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Tp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,x=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(dr,"drawSpriteFrame");function Bl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Bl,"spriteAnimations");function Rs(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Rs,"spriteFrameMs");function Gi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Pr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(qr,{animate:n==="lg",loaded:i})})}o(Gi,"AssetThumb");function Ip(e,t){let[n,r]=N(0);return I(()=>{if(!e)return;let s=typeof window<"u"?window.matchMedia?.("(prefers-reduced-mo\
tion: reduce)"):null,i=null,l=o(()=>{i!==null&&(clearInterval(i),i=null)},"stop"),c=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||s?.matches){l();return}i===null&&(i=setInterval(
()=>r(d=>d+1),t))},"sync");return c(),typeof document<"u"&&document.addEventListener("visibilitychange",c),s?.addEventListener?.("change",c),()=>{l(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",c),s?.removeEventListener?.("change",c)}},[e,t]),n}o(Ip,"useSpriteTick");function QS({loaded:e,animate:t=!1}){let n=L(null),r=Io(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?
s.moving:null,l=t&&i?i.frames:null,c=Ip(!!l,Rs(s.animSpeed)),d=l?l[c%l.length]:s.standing?.tiles,p=l?!!i.flip:!!s.standing?.flip,u=s.canvasWidth??s.frameWidth??16,h=s.canvasHeight??s.frameHeight??16;return fe(
()=>{let f=n.current,g=f?.getContext?.("2d");if(!g||!r)return;let b=4,x=u*b,y=h*b;f.width!==x&&(f.width=x),f.height!==y&&(f.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height);let A=Wr(
r,s.palette??null);d?.length?dr(g,A,d,{flip:p,height:h,left:0,scale:b,top:0,width:u}):g.drawImage(A,0,0,s.frameWidth??u,s.frameHeight??h,0,0,u*b,h*b)},[r,d,p,u,h,s.palette?.join(",")]),a("canvas",{"ar\
ia-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${u} / ${h}`}})}o(QS,"SpriteImage");function qr({loaded:e,animate:t=!1}){return e.sprite?a(QS,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,
src:e.dataUrl})}o(qr,"SheetFrame");function Ms({asset:e}){let{state:t,asset:n}=_t(e.path,e.version);return t==="ok"?a(qr,{loaded:n}):null}o(Ms,"AssetImage");function vb({assets:e,onOpen:t,size:n="sm",
freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(Gi,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}\
#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(vb,"AssetStrip");var _p=new WeakMap;function Io(e,t=null){let[n,r]=N(()=>(t&&_p.get(t))??
null);return I(()=>{let s=(t&&_p.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&_p.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Io,"useImage");
function kb({image:e,frame:t,scale:n}){let r=L(null);return fe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),
s.height!==c&&(s.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(kb,"FrameCanvas");var Rl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Ab=/(^|\s)@([^\s@]{0,40})$/;function Sb({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(VS,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Rl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}o(Sb,"MentionPicker");function Ps(e,t){let[n,r]=N(null);return I(()=>{if(!e){r(!1);
return}let s=!0;return Ce(Nm,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Ps,"useProjectAssets");function VS({asset:e}){let{state:t,
asset:n}=_t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(qr,{loaded:n}):null})}o(VS,"AssetTile");function Ml(e,t,n=""){let r=Ir.get(),s=r[e];Ir.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(Ml,"attachToBuild");function Eb({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,
picker:c=null,game:d=null,ask:p=null,review:u=null,ctx:h,conversation:f}){let{text:g,setText:b,attachments:x,setAttachments:y,submit:A}=xb(h,f,d),[w,v]=N(null),[C,E]=N(0),k=ie(Ir)[i??""]??null,K=L(null),
S=Ps(w&&d?d.id:null,w?"open":"closed"),R=(w?.query??"").toLowerCase(),B=Array.isArray(S)?S.filter(T=>!R||String(T.name).toLowerCase().includes(R)||String(T.file??"").toLowerCase().includes(R)).slice(0,
8):S===!1?[]:null;I(()=>{k&&!k.used&&(Ir.set({...Ir.get(),[i??""]:{...k,used:!0}}),k.attach?.length&&y(T=>Hd(T,k.attach)),k.text&&b(T=>T.trim()?`${T.trimEnd()}
${k.text}`:k.text),Bs(()=>K.current?.focus?.()))},[k?.seq,i]),fe(()=>{let T=K.current;T&&(T.style.height="auto",T.style.height=`${Math.min(T.scrollHeight,200)}px`)},[g]);let j=o((T,G)=>{let z=d?Ab.exec(
T.slice(0,G??T.length)):null;z?(v({start:(G??T.length)-z[2].length-1,query:z[2]}),E(0)):v(null)},"track"),P=o(T=>{if(!T||!w||t)return;let G=K.current,z=G?.selectionStart??g.length,q=`${g.slice(0,w.start)}${g.
slice(z)}`.replace(/^\s+$/,"");b(q),y(Y=>Hd(Y,[{path:T.path,name:T.name}])),v(null),Bs(()=>{G?.focus?.(),G?.setSelectionRange?.(w.start,w.start)})},"choose"),M=o(()=>{let T=K.current,G=T?.selectionStart??
g.length,z=g.slice(0,G),q=z&&!/\s$/.test(z)?" @":"@",Y=`${z}${q}${g.slice(G)}`;b(Y),v({start:G+q.length-1,query:""}),E(0),Bs(()=>{T?.focus?.(),T?.setSelectionRange?.(G+q.length,G+q.length)})},"openPic\
ker"),_=o(async()=>{!g.trim()&&!x.length||t||(v(null),await A(r))},"send");return p?m("div",{className:"cs-b-comp asking",children:[l,p,e?a("div",{className:"cs-b-comp-row",children:[a("span",{className:"\
cs-grow"},"grow"),a(Et,{label:`Stop ${Se}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})},
"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,u,w&&d&&!t?a(Sb,{index:C,items:B,onHover:E,onPick:P,query:w.query}):null,x.length?a("div",{className:"cs-b-chips",children:x.map(T=>a(Nl,{
item:T,disabled:t,onRemove:o(G=>y(z=>z.filter(q=>Tr(q)!==Tr(G))),"onRemove")},Tr(T)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>v(null),"onBlur"),onChange:o(T=>{b(T.target.
value),j(T.target.value,T.target.selectionStart)},"onChange"),onKeyDown:o(T=>{if(w&&d){let G=B?.length??0;if(T.key==="Escape"){T.preventDefault(),v(null);return}if(G&&(T.key==="ArrowDown"||T.key==="Ar\
rowUp")){T.preventDefault(),E(z=>(z+(T.key==="ArrowDown"?1:G-1))%G);return}if(G&&(T.key==="Enter"||T.key==="Tab")&&!T.shiftKey){T.preventDefault(),P(B[Math.min(C,G-1)]);return}}T.key==="Enter"&&!T.shiftKey&&
!T.nativeEvent?.isComposing&&(T.preventDefault(),_())},"onKeyDown"),placeholder:n,ref:K,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(Et,{label:"Point at a sprite, background or co\
ver",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Mention an asset",disabled:t,onClick:M,size:"sm",variant:"ghost",children:["@",a("span",{className:"cs-lbl",children:"\
Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(Et,{label:`Stop ${Se}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:_,type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("spa\
n",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Eb,"BuildComposer");var $r=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Hr=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Yr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...$r,["ultra","Ultra","Maximum reasoning"]]:$r).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Yr,"effort\
Levels");var Ts=o(e=>$r.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function mt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(mt,"modelName");
var _s=o(e=>{let{name:t,tags:n}=mt(e);return[t,...n].join(" ")},"modelTitle"),Cb=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Qr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Qr,
"providerMarks");function rn({slug:e,letters:t,className:n,fallback:r}){let s=gg(e),i=km().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(rn,"ProviderMark");var Nb="buildModel",Dp=he({saves:0,unsaved:null});function Gp(e){let t=Ye(e,Nb);return t&&typeof t=="object"?t:{}}o(Gp,"savedDraftModel");function Lp(e,t){Dp.set({saves:Dp.get().saves+1,unsaved:Ke(e,Nb,
t)?null:t})}o(Lp,"saveDraftModel");var JS=o((e,t)=>!e||!Hr(e)&&Yr(e).some(([n])=>n===t),"effortAllowed");function Kb({effort:e,...t},n){return e&&JS(n,e)?{...t,effort:e}:t}o(Kb,"withEffort");var Is=o(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Pl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Op=o((e,t,n)=>Pl(e,t)?.capabilities?.[n]??null,"modelCaps"),Tl=o((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Fp(e,t){let{unsaved:n}=ie(Dp),r=Kr(null,t),s=n??Gp(e),i=s.provider||s.model?s:r.data,l=Vd(r.data,i)?i:null,c=Is(r.data),d=Op(c,l?.provider,l?.model),p=Kb(
{...l!==s?{}:s,model:l?.model,provider:l?.provider},d);return[p,o(h=>{(h.effort??"")!==(p.effort??"")&&!Tl(h,r)||Lp(e,Kb(h,Op(c,h.provider,h.model)))},"update"),r]}o(Fp,"useDraftPick");function _l(e){
let[t,n,r]=Fp(e,!0),s=de(()=>Is(r.data),[r.data]),i=Pl(s,t.provider)?.slug??t.provider,l=Op(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:So(i,l),effortOpen:Tl(t,r),change:o(
c=>n({...t,...c}),"change"),chooseModel:o((c,d)=>n({...t,...vi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(_l,"useNewChatModel");var Do="*starred",Vr=o((e,t)=>`${e}:${t}`,"starKey");function Bb(e,t,n,r){return de(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||mt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Do)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Vr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Bb,"useModelRows");function Rb({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Do,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(rn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}o(Rb,"ProviderRail");function XS({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=mt(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(rn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}o(XS,"ModelRow");function Mb({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:g,withProvider:b}){let x=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(XS,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:f,row:A,starred:u.has(Vr(A.provider,A.model)),withProvider:b},Vr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Mb,"ModelList");
var Li=o(e=>()=>{e(),O.navigate?.(Er("accounts",void 0,er()))},"connectProvider");function Il(e){let[t,n]=N(()=>{let s=Ye(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ke(e,"buildModelStars",[...i])},
"toggle")]}o(Il,"useModelStars");function Dl(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===Do||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Bb(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Dl,"useModelBrowse");function ZS({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Do)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(ZS,"listHead");function eE({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Do?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(eE,"\
listEmpty");function Ol({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:f,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:w,openTab:v,query:C,setQuery:E}=e,k=t.find(K=>K.slug===y)??null;return[a(Rb,{marks:n,onConnect:d,onTab:v,providers:t,tab:w?null:y},"rail"),a(Mb,{empty:eE(e,u,h,f),full:x,groups:A,
head:ZS(e,k,g,p),many:b,marks:n,onChoose:c,onStar:o(K=>s(Vr(K.provider,K.model)),"onStar"),picked:l,placeholder:"Search models",query:C,search:i,setQuery:E,stars:r,withProvider:!w&&y===Do},"list")]}o(
Ol,"ModelBrowser");var zp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Gl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):zp[e.key]&&r.length?r[(s+zp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Gl,"moveFocus");function Fi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=zp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Fi,"radioProps");var tE="Quicker replies. Uses more of your plan";function Pb({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Hr(e),l=Yr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:mt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...Fi(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Pb,"EffortColumn");function Tb({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],tE]].map(([c,d,p,u],h)=>a("button",{...Fi(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}o(Tb,"SpeedBar");var nE=560,rE=500,oE=440;function sE(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(sE,"panelArea");function _b({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[x,y]=N(!1),[A,w]=Il(e),v=L(null),C=L(null),E=i?.data,k=de(()=>Is(E),[E]),K=b?null:E,
S={model:n?.model??t?.model??K?.model??null,provider:n?.provider??t?.provider??K?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},R=de(()=>Qr(k),[k]),B=Pl(k,S.provider),j=B?.
slug??S.provider,P=!!(E&&S.provider&&!B&&Array.isArray(E.providers)),M=B?.capabilities?.[S.model]??null,_=Dl(k,A,B?.slug),T=!_.needle&&_.activeTab===j&&So(j,M),G=S.model?mt(S.model).name:"Default mode\
l",[z,q]=N(null),Y=!!(z&&z.width<rE),Z=!!(z&&z.width<oE);fe(()=>{if(!x||!v.current?.getBoundingClientRect){q(null);return}let H=o(()=>{if(!v.current)return null;let V=v.current.getBoundingClientRect().
left,{start:$,end:ue,clip:F}=sE(v.current),ne=Math.min(nE,ue-$-24),ae=Math.max($+12-V,Math.min(0,ue-12-V-ne));return q(ye=>ye&&ye.left===ae&&ye.width===ne?ye:{left:ae,width:ne}),F},"measure"),te=H(),oe=typeof ResizeObserver==
"function"&&te?new ResizeObserver(()=>H()):null;return oe?.observe(te),window.addEventListener("resize",H),()=>{oe?.disconnect(),window.removeEventListener("resize",H)}},[x]),I(()=>{if(!x)return;_.openTab(
null),Bs(()=>C.current?.focus?.());let H=o(oe=>{v.current&&!v.current.contains(oe.target)&&y(!1)},"away"),te=o(oe=>{oe.key==="Escape"&&(oe.preventDefault(),y(!1))},"key");return document.addEventListener(
"mousedown",H),window.addEventListener("keydown",te),()=>{document.removeEventListener("mousedown",H),window.removeEventListener("keydown",te)}},[x]),I(()=>{s&&y(!0)},[s?.message]);let le=o(H=>{y(!1),
!h&&(b||H.model!==S.model||H.provider!==j)&&l(vi(S.fast,H),H)},"choose"),Q=o(()=>y(!1),"close");return m("div",{className:"cs-b-mp",ref:v,children:[m("button",{"aria-expanded":x,"aria-haspopup":"dialo\
g",className:`cs-b-mp-chip${x?" open":""}${P?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:S.model?`${S.model} · ${B?.name??S.provider??""}`:"Model and effort",type:"button",children:[
P?a(D,{name:"warning",size:12}):a(rn,{className:"cs-b-mp-mark",letters:R.get(B?.slug)??Cb(j),slug:j}),a("span",{className:"cs-b-mp-name",children:P?`${S.provider} is signed out`:G}),P?null:a("span",{className:"\
cs-b-mp-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Ts(S.effort)}),!P&&S.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",
children:a(D,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",size:11})]}),x?m("\
div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${Y?" narrow":""}${Z?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:void 0,children:[s?m("div",{className:"cs-b\
-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use it"}),a(U,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"\
cs-b-mp-body",children:[a(Ol,{browse:_,failed:i?.isError,known:!!E,marks:R,narrow:Y,onChoose:le,onConnect:Li(Q),onStar:w,picked:o(H=>H.model===S.model&&H.provider===j,"picked"),providers:k,search:C,stars:A,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Pb,{caps:M,disabled:h||f,narrow:Y,onEffort:c,shown:S})]}),a(Tb,{disabled:h||!!s,fast:S.fast,held:r,narrow:Y,
onFast:o(H=>d(H,{model:S.model,provider:S.provider}),"onFast"),onManage:Li(Q),speed:T})]}):null]})}o(_b,"ModelPicker");function Ib({ctx:e,stored:t,chat:n,disabled:r}){let s=Kr(n?.runtime??null);return a(
_b,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Gh(t),"onCancelConfirm"),onConfirm:o(()=>{or(t,{confirmed:!0})},
"onConfirm"),onEffort:o(i=>{ul(t,{effort:i})},"onEffort"),onFast:o(i=>{ul(t,{fast:i})},"onFast"),onPick:o((i,l)=>{ul(t,{...i,fastOk:So(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(
Ib,"ChatModelPicker");function jp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(_b,{ctx:e,draft:!0,disabled:i,effortLocked:!Tl(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),
onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(jp,"DraftModelPicker");var Up={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var Db=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Wp=o((e,t,n="a file")=>r=>{let s=xt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
iE={music:"music",sound:"sound","music sound":"music and sound"},aE=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?iE[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),lE={...Up,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:aE,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
matic feed"],play:["Streaming to the Chromatic","Streamed to the Chromatic"],flash:["Writing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(
e=>[`Reading the ${Db(e)} guide`,`Read the ${Db(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Wp("Writing","Wro\
te"),patch:Wp("Editing","Edited"),read_file:Wp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=xt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},zi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Up))t===null&&zi.add(e);var qp=new Set(["rom_build","web_build","web_preview","present_game"]),$p=/\.(png|gif|jpe?g|webp)$/i,
bt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Dt(e){let t=bt(e.name),n=lE[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Dt,"stepWords");function Ob(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(bt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Ob,"stepDetail");function Gb(e,t){return typeof e!="string"||!$p.test(e)?null:Ks(e)?e.replace(/^file:\/\//,""):Ns(t,e)}o(Gb,"image\
Path");function Lb(e,t){return e.state!=="done"||!bt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Gb(n,t)).filter(n=>n&&pr(n)==="Playtest frame")}o(Lb,"capturedFrames");function Fb(e,t){
let n=[],r=o(s=>{let i=Gb(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Fb,"stepImages");function pr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(pr,"assetKind");var cE=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function zb(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(cE)){let i=s[2].trim().replace(/^file:\/\//,""),l=Ks(i)?
i:Ns(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(zb,"replySegments");function ji(e,t){return e.flatMap(n=>zb(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:pr(r.path),step:"In th\
e reply",at:n.at??null})))}o(ji,"replyAssets");function dE({asset:e,line:t,onOpen:n,featured:r}){let s=Ka(),{state:i,code:l,asset:c}=Pr(e.path,e.version);if(i==="none")return ii?a(ii,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(qr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(dE,"ReplyImage");var on=Sr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=zb(e.text,t),i=ji(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(dE,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(ii?a(ii,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Ll=Bt(!1),Ds=Bt({aside:null,tail:null}),Ui=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],On=Object.fromEntries(Ui),Oo=["style","title","cover"],Fl="Approved: ",pE=new RegExp(`^${Fl}(${Ui.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),jb=o(e=>pE.test(e),"isApproval");function Ub(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(Ub,"planStep");var Wb=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function ur(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(ur,"deriveTurns");function Wi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(k=>k.kind==="clarify");for(let k of e.items)if((k.
kind==="assistant"||k.kind==="thought")&&!k.held&&k.text.trim())n.push({type:k.kind==="thought"?"thought":"text",item:k});else if(k.kind==="tools")for(let K of k.tools){let S=bt(K.name),R=S==="build_r\
eport"&&K.state!=="failed"?K.info?.report??K.report:null;R&&(l=R,c=K.info?.reportedAt??K.finishedAt??K.startedAt??null),!zi.has(S)&&!(S==="clarify"&&d)&&n.push({type:"step",tool:K})}else k.kind==="cla\
rify"||k.kind==="approval"?k.answered?n.push({type:"asked",item:k}):r.push(k):k.kind==="error"?s.push(k):k.kind==="end"&&(i=k);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
k=>k.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(k=>k.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,p),x=[...n.slice(h,f),...n.slice(p)].map(k=>k.type==="text"?{type:"note",
item:k.item}:k),y=x.filter(k=>k.type==="step").map(k=>k.tool),A=[],w=[];for(let k of y){let K=Lb(k,t),S=new Map;for(let R of Fb(k,t)){let B=A.findIndex(M=>M.path===R),j=mE.test(bt(k.name))&&(B===-1||A[B].
looked);B!==-1&&A.splice(B,1);let P={path:R,version:k.id,kind:pr(R),step:Dt(k)[1],at:k.startedAt??null,looked:j};A.push(P),S.set(R,P),!K.length&&!j&&P.kind==="Playtest frame"&&w.push(P)}for(let R of K)
w.push(S.get(R))}let v=y.filter(k=>qp.has(bt(k.name))),C=v[v.length-1]??null,E=[...y].reverse().find(k=>bt(k.name)==="present_game"&&k.state==="done")??null;return{intro:g.map(k=>k.item),outro:b.map(k=>k.
item),replies:n.filter(k=>k.type==="text").map(k=>k.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:w,built:v.some(k=>k.state==="done"),buildFailed:C?.state==="failed"?C.info?.error??
"The build failed.":null,buildState:Yp(Hp(e)),report:l,reportAt:c,note:E?.info?.note??null,unfinished:ep(l?.unfinished,E?.info?.unfinished),running:y.find(k=>k.state==="running")??null}}o(Wi,"turnPart\
s");var uE=new Set(["rom_build","web_build"]);function Hp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)uE.has(bt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Hp,"lastCompile");function Yp(e){return e?e.state==="done"?"built":e.state:null}o(Yp,"compileState");function qb(e){return bt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(qb,"isGameBuild");function zl(e){let t=[];return e.forEach((n,r)=>{let s=Hp(n),i=Yp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let g of f.tools){bt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:bt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])pr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=jb(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!ep(l?.unfinished,c),buildRef:qb(s)?s.info?.buildRef??
null:null,resultCall:qb(s)?s.resultCall??null:null,thumb:p})}),t}o(zl,"buildHistory");function $b(e){let t=Yp(Hp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&qp.has(bt(r.name))))}o($b,"turnBuilt");var mE=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function jl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of ji(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(jl,"madeAssets");var fE={failed:"error",stopped:"debug-stop",unknown:"question"},hE=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Go=Sr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Dt(t),d=t.state==="running",p=Ob(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:fE[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:bt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(vb,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:xs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),hE);var gE=[];function Hb(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Go,{assets:gE,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(on,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!zi.has(bt(l.name))));return s(),n}o(Hb,"workBlo\
cks");var bE=o(e=>e.name===_r&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Qb=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(bE):[]),"spawnSteps"),Ul=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Yb=o((e,t)=>!!Ul(e)&&Ul(e).slice(0,400)===Ul(t).slice(0,400),"sameGoal");function Vb(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ul(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Vb,"helperOf");function xE(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(k=>k.index===g)??null,x=i?.results.find(k=>k.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",w=o(k=>y?k.id===y:!r.has(k.id)&&(l.size?l.has(k.delegationId)&&(k.taskIndex==null?Yb(k.goal,A):k.taskIndex===g):(k.taskIndex==null||k.taskIndex===g)&&Yb(k.goal,A)),"matc\
hes"),v=b?null:t.find(k=>!n.has(k.id)&&w(k))??null;v&&n.add(v.id);let C=i?ol(s,i,g):null,E={delegationId:p,callId:u,index:g,goal:A};h.push(Vb(`${e.id}:${g}`,g,A,{found:v,task:C,result:x,id:y,origin:E,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(xE,"spawnHelpers");function yE(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(yE,"noticedHelper");function wE(e){let t=e.flatMap(Qb).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(wE,"namedIds");function Wl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:wE(e),notices:rl(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Qb(d).reverse().map(u=>xE(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Vb(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:yE(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
Wl,"helperGroups");var vE=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ql(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&vE(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(ql,"findHelper");function Jb(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Jb,
"withoutHelperSteps");var kE=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function AE(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return kE.find(([l])=>l.test(i))?.[1]??null}o(AE,"helperProvider");var SE=o(()=>null,"NO\
NE"),qi=Bt(SE);function $l(e){let n=Kr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return de(()=>{let i={model:r,provider:s};return l=>AE(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o($l,"useHelperProviders");var Xb=o(e=>He(qi)(e),"useHelperProvider");function Lo({status:e,model:t=null}){let n=Xb(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(rn,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Lo,"HelperAvatar");var Zb="buildHelperWidth",Hl=320,rx=420,ex=16,tx=o(e=>Number.isInteger(e)&&e>=Hl?e:null,"saved"),nx=o((e,t)=>Math.round(Math.max(Hl,Math.min(e,t-rx))),"fitWidth");function ox(e){let[t,n]=N(()=>tx(Ye(e,
Zb))),r=Me((s,i=!0)=>{let l=tx(s);n(l),i&&Ke(e,Zb,l)},[]);return[t,r]}o(ox,"useHelperWidth");var sx=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function EE(e){let[t,n]=N({now:null,max:null});return fe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Hl,i.clientWidth-rx);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Nt(l,s,i)},[]),t}o(EE,"useBounds");function ix({width:e,onWidth:t}){let n=L(null),r=L(null),[s,i]=N(!1),l=EE(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Hl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?ex:p.key==="ArrowRight"?-ex:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:f}=d(p.currentTarget),g=nx(f+u,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=nx(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(ix,"PanelEdge");var Yl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function ax({name:e,text:t},n){let r=Dt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(xt(t))?`${r} · ${t}`:r}o(ax,"toolLine");function lx(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?ax(t,!t.done):t?.text??""}o(lx,"helperLine");function cx(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>ax(n,t&&r===e.tail.length-1))}o(cx,"helperTail");function mr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(mr,"helperElapsed");function dx(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>mr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&mr(l,t)!=null?l.startedAt+mr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(dx,"groupElapsed");var Jr=o(e=>e==null?"":xs(e),"elapsedWords");var CE=2500,KE=10;function NE(e,t,n,r){let[s,i]=N([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<KE;f++){let g=await Fh(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){h=!xe(f).notLoaded}!l&&r&&h&&(c=setTimeout(u,
CE))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(NE,"useHelperTranscript");function px({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=He(Yt),l=e?.items,c=e?.helpers,d=de(()=>ur(
l??[]),[l]),p=de(()=>ql(Wl(d,c),n),[d,c,n]),u=p?.status==="working",h=gn(u),f=$l(e),g=NE(t,e?.runtime??null,p?.id??null,u),b=de(()=>sr(g,u).filter(v=>v.kind!=="user"),[g,u]),x=L(null),y=L(!0);if(fe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),I(()=>{p||dl()},[p]),!p)return null;let A=Yl[p.status],w=Jr(mr(p,h));return a(qi.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(ix,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(Lo,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${mt(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:dl,type:"button",children:a(D,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
v=>{let C=v.currentTarget;y.current=C.scrollHeight-C.scrollTop-C.clientHeight<48},"onScroll"),ref:x,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Hb(b,i),!u&&p.summary&&!b.some(v=>v.kind==="assistant")?a(on,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Lo,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{ml(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:dl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(px,"HelperPanel");async function Gn(e){let t=await Ce($m,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Gn,"buildRpc");var Qp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],BE=["Right","Left","Up","Down"],RE=/^(.*?)\s*\b(right|left|up|down)$/i,$i=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function ux(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Qp.some(([p])=>p===d.kind)).map(d=>i($i(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Qp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(ux,"pieceSections");function Ql(e){let t=[];for(let n of e){let r=n.name.match(RE),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Ql,"spriteStates");var Vl=o(e=>BE.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Os=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function mx(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(mx,"livelyState");var fx=o(e=>Qp.find(([t])=>t===e)?.[1]??null,"sectionName");function Gs({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=L(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return fe(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
let f=d*s,g=p*s;u.width!==f&&(u.width=f),u.height!==g&&(u.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let b=Wr(e,i);l&&(h.globalAlpha=.28,dr(h,b,l,{flip:r,height:p,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),dr(h,b,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Gs,"SpriteFrameCanvas");function fr(e=t=>t.parentElement){let t=L(null),[n,r]=N(typeof IntersectionObserver!="function");return I(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(fr,"useInList");function ME({piece:e}){let{asset:t}=_t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??xt(e.path)})}o(ME,"PieceName");function Vp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Ms,{asset:e}):null})}o(Vp,"PieceThumb");function PE({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=fr();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Vp,{near:l||
t,piece:e}),l||t?a(ME,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??xt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(PE,"P\
ieceRow");function TE({sprite:e,state:t,position:n}){let r=Os(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Gs,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(TE,"StateRow");function hx({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
PE,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(TE,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(hx,"PieceList");var _E=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function gx({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:_E.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(gx,"ArtRail");var Xr=Bt(()=>{});function Jp({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Jp,"artMarks");function Jl({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=fr(),
l=He(Xr),c=$i(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[m("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Ms,{asset:c}):null,...Jp({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Jl,"ArtTile");function Xl(e,t){let n=He(Yt),[r,s]=N(null);return I(()=>{if(!e){s(null);return}let i=!0;return Ce(Cm,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Xl,"useAssetInfo");function bx(e,t){let n=He(Yt),r=qd(),[s,i]=N({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(p=>Wd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(bx,"useImages");function xx({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Os(e,Vl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return m("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Gs,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(xx,"StateTile");function yx({asset:e,awake:t}){let n=He(Xr),r=$i(e),[s,i]=N(t);t&&!s&&i(!0);let l=Xl(s?e.path:null,e.modifiedAt),{asset:c}=_t(t?r.path:null,r.version),d=Io(c?.dataUrl,c),p=l?.sprite??null,u=de(()=>Ql(
Bl(p)),[p]),h=t&&u.some(g=>Object.values(g.byDirection).some(b=>b.frames.length>1)),f=Ip(h,Rs(p?.animSpeed));return a("div",{className:"cs-b-pm-states",children:u.length?u.map((g,b)=>a(xx,{colors:l?.palette?.
colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:g.name}),"onOpen"),sprite:p,state:g,tick:f},b)):a(Jl,{asset:e,awake:t})})}o(yx,"SpriteSet");function wx({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=fr();return a("div",{className:"cs-b-pm-set",ref:s,children:[m("b",{children:[a("span",{children:e.name},"name"),...Jp({fresh:n,noted:r})]},"nam\
e"),i?a(yx,{asset:e,awake:t},"states"):null]})}o(wx,"SpriteRow");var Xp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],IE=["all","new","noted"],vx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),kx=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function DE(e,t,n){let r=(e||[]).filter(s=>Xp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Xp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(DE,"artFilters");function Ax({game:e,notes:t,since:n}){let r=Ps(e?.
id,e?.sourceDigest),[s,i]=N("all"),[l,c]=fr(()=>null),d=L(null),p=DE(r,t,n),u=new Set(p.new.map(f=>f.path)),h=o(f=>({asset:f,awake:c,fresh:u.has(f.path),noted:!!t[f.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[s]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?m("div",{className:"cs-b-pm-art",children:[a(gx,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Xp.flatMap(([f,g])=>{
let b=p[s].filter(x=>x.kind===f);return b.length?[IE.includes(s)?a("small",{children:g},`h:${f}`):null,...b.map(x=>a(f==="sprite"?wx:Jl,h(x),x.path))]:[]})})]}):null]})}o(Ax,"ArtCard");function Zp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Zp,"playableSha");function OE(e){return e?.web?.buildId??Zp(e)}o(OE,"playableIdentity");function Ls(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=OE(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Ls,"playableUpdate");function Ex(e,t){return t?.isError?xe(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===wt&&t?.data?.error?String(t.data.error):null}o(Ex,"playerFailure");function Ln({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Ex(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Ln,"PlayerNotice");function Sx({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(et,{children:`Starting the player for ${e.title}…`})})}o(Sx,"Starting");
var GE=8e3;function LE(e,t){let[n,r]=N(null);return I(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),GE);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(LE,"useFrameShown");function Fn({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=LE(c??null,s),g=null;if(e){let b=n?.data;Ex(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(kt,{children:b.error}),Mt(e)?null:a(Ss,{icon:"comme\
nt-discussion",run:o(()=>Ht(p,e,Mi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(Sx,{game:e},"starting"),a(bm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Sx,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(et,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(Fn,"PlayerStage");function Zr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(kt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(U,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Zr,"PlayerAway");function Cx({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Cx,"Screen");function zn(e,t=!1){return!!(e?.webExport&&Zp(e)||t&&e?.rom)}o(zn,"canPlayInBuild");function FE({game:e}){let[t,n]=Or(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Cx,{className:"cs-b-p\
c-img",game:e,image:n})})}o(FE,"PlayScreen");function Fo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(FE,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Fo,"PlayCard");var zE={done:"Done",now:"Building",next:"Next"};function jE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Dt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(jE,"doing");function UE({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ks,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[zn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Rr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(UE,"Ready");function Kx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(UE,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:jE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:zE[p.state]})]},u))})]})}o(Kx,"BuildProgress");function WE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(WE,"sections");function Nx({plan:e}){let t=Oo.map(n=>[n,e.approved.includes(n)?Wb(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...WE(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:On[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Se}`})]})]})}o(Nx,"PlanSheet");function Bx({plan:e,work:t,onWork:n}){let r=Ui.findIndex(([s])=>s===Ub(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Ui.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(D,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Bx,"PlanTrack");var qE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Rx({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(qE(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Rx,"QuestionForm");function $E({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${On[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),On[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o($E,"SkipDialog");function Mx({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:On[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a($E,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Mx,"Revie\
wBar");var HE={...yi,"D-pad":["←","↑","↓","→"]},Px=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function YE({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Px(HE[t.
button]??[])}),a("td",{children:Px([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(YE,"Controls");var Tx=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function _x({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Tx("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Tx("Controls",a(YE,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(_x,"BriefCard");var QE="ABCDEFGHIJKL";function VE({stage:e,option:t}){return e==="cover"?a(Jt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(VE,"Pictu\
re");function Ix({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:On[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(VE,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:QE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Ix,"OptionsCard");function eu({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(eu,"LevelCard");function Dx({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(_x,{brief:c}):null:l==="art"?a(Ax,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(eu,{tuning:c.tuning}):null:c.options?.length?a(Ix,{onPick:Oo.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Dx,"StageCard");function Ox({children:e}){let t=L(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Ox,"PlanTa\
il");function JE(e,t,n){let r=Oo.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${On[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Fl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Fl}${s}.`}o(JE,"approvalMessage");var XE=150;function ZE(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=de(()=>({key:i,seq:0}),[i]),c=L(null);fe(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=L(""),p=L({key:null,busy:!1}),u=o(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?Gn({action:"plan",...JSON.parse(i)}).then(f=>{if(c.current!==l||h!==l.seq)return;let g=f?.
ok?{key:i,...f.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,s(g))}).catch(()=>{}):(d.current="",s(null),Promise.resolve())},"load");return I(()=>{let h=p.current.key===i&&p.current.
busy&&t;if(p.current={key:i,busy:t},!h){u();return}let f=setTimeout(()=>{u()},XE);return()=>clearTimeout(f)},[i,t,n]),[r?.key===i&&r.all?r:null,u]}o(ZE,"usePlan");function Gx({ctx:e,game:t,pending:n,chat:r,
send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=ZE(p,u,p&&u?r?.items?.length??0:0),[g,b]=N(!1),[x,y]=N(
null),[A,w]=N({}),v=h?.shown??null;I(()=>{y(null),w({})},[v]),I(()=>{p&&!u&&c()},[u]);let C=h,E=C&&Oo.includes(v)?C.cards[v]?.options??[]:[],k=!!(C&&v)&&!u,K=Object.keys(A).length,S=k&&v==="art",R=k&&
v==="level"?C.cards.level?.tuning??[]:null,B=de(()=>R?.length?a(eu,{tuning:R}):null,[R]),j=C&&k&&!C.building?kx(r?.items):null,P=de(()=>{if(!C)return null;let T=null;return C.building?T=a(Kx,{busy:u,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:C}):k&&!(l&&R?.length)&&(T=a(Dx,{game:t,notes:A,onPick:y,pick:x,plan:C,since:j})),T?a(Ox,{children:T},C.building?"build":v):null},[C,u,C?.building?r:null,e,t,d,
i,k,l,R,A,x,j,v]),M=de(()=>({aside:B,tail:P}),[B,P]);if(!C)return null;let _=o(async T=>{let G=await Gn({action:"approve",...p,pick:x,rest:T,review:C.review,stage:v}).catch(()=>null);G?.ok?s(JE(C,x,T)):
O.notify({kind:"error",message:G?.error??"Could not approve it."}),f()},"approve");return{ask:C.questions.length&&!u?a(Rx,{onSend:o(T=>{s(T)},"onSend"),questions:C.questions},C.questions.join(`
`)):null,notes:S?A:null,onNotes:S?w:null,placeholder:k?"Or say what to change…":null,review:k?a(Mx,{notes:K,onApprove:o(T=>{_(T)},"onApprove"),onNotes:o(()=>{s(vx(A)),w({})},"onNotes"),plan:C,ready:!E.
length||x!=null}):null,sheet:a(Nx,{plan:C}),track:a(Bx,{onWork:o(()=>b(!g),"onWork"),plan:C,work:g}),quiet:!g,view:M}}o(Gx,"usePlanSession");var Lx=0,Hi=Bt(!0),eo=Bt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Fx=he(null),jx=he(null),Ux=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function eC(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||O.state.gateway.get()!=="open"||!t.isActive()||Ux(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?O.requestProfile(i.route,dn,c,d):O.request(dn,c,d),"queryFn")}).catch(
()=>{})}o(eC,"recoverOpen");function Wx(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[W,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Ux(l)+ +(l.state.fetchStatus!=="idle")}]));jx.set({target:t,isCurrent:n,attempts:i})}
o(Wx,"recoverPlayerOpens");function zx(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(zx,"unavailable");function Fs({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=He(Hi)&&d,h=je(),f=ie(jx);ie(O.state.connectionId??Fx),ie(O.state.profile??Fx);let g=_e(),[b,x]=N(null),[y,A]=N(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:zx(s,null),
key:++Lx})),[w,v]=N(null),C=b?.key===y.key?b:null,E=zx(s,C),k=l&&u?Ls(s,C):null,S=y.visit!==g&&(!C||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==E||k&&k!==y.build,R=S&&r&&!!C&&w!==y.key,B=S&&!R?{target:c,visit:g,id:t,reload:n,enabled:r,empty:E,build:k,key:++Lx}:y;B!==y&&A(B),I(()=>{R&&$a(()=>v(y.key))},[R,y.key,c,t,n,k]);let j=de(
()=>[W,"player",...e?[e]:[],B.id,B.reload,B.key],[e,B]),P=ke({queryKey:j,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:M,buildId:_,romSha256:T,builtAt:G}=P.
data??{};return I(()=>{if(!r||!u||!f)return;let z=h.getQueryCache().find({queryKey:j,exact:!0}),q=f.attempts.get(z);q&&(f.attempts.delete(z),eC(h,z,B.id,q,f))},[r,u,f,h,j,B.id]),I(()=>{r&&M&&x({key:B.
key,url:M,buildId:_,romSha256:T,builtAt:G})},[B.key,r,M,_,T,G]),{player:P,opened:`${B.target}:${B.id}:${B.reload}`}}o(Fs,"usePlayerQuery");var tC={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function tu(e){return String(e??"").replace(/^game-/,"")||"frame"}o(tu,"targetKind");function Zl(e,t){let n=tu(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":tC[n]??"Part of the screen"}o(Zl,"targetLabel");function qx(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(qx,"targetRect");async function to(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Ct(Qm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o(to,"saveCapture");function nC(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(nC,"annotationText");async function ec(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let{path:s,failure:i}=await to(t,typeof n.image=="string"?n.image:"");r()&&(await Ht(e,t,nC(t,n,s),r),i&&O.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(ec,"annotateGame");async function tc(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await to(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Ht(e,t,c,r),l&&O.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(tc,"askAboutGame");function $x(e){let[t,n]=N({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ut.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ut.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ut.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ut.MARK_REMOVE,{id:s}),"remove")}}o($x,"useA\
nnotate");function Hx(e){let t=qx(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Hx,"markPosition");function rC(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${tu(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(rC,"markDetail");async function Yx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){O.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await to(t,d.image)),!!l())){if(!i()){c(u);return}oC({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Yx,"sendMarks");function oC({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${Zl(u.
name,u.role)}`,image:u.image,detail:rC(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Ml(e,d,p),l&&O.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(oC,"attachMarks");var Qx="[role^=menuitem]";function nu({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=L(null),p=L(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return I(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(Qx)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Gl(h,h.currentTarget,Qx),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(D,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(D,{name:"check",size:12}):null]},h.id))}):null]})}o(nu,"BarMe\
nu");var no=Object.freeze(["fit",2,3,4]),nc=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),sC=o(e=>({width:Ao*e,height:pn*e}),"screenAt"),iC=o(e=>{let t=Ao*e/ph;return{width:t,height:t/dh}},"deviceAt");function aC(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(aC,"largestStep");function Vx(e,t,n){let r=e==="device"?iC:sC,s=aC(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:no.filter(l=>l==="fit"||l<=s)}}o(Vx,"playerSize");function jn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(jn,"BarButton");function Jx({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:f,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
nu,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(jn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(jn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:u}),a(jn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(jn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(jn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(nu,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:no.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:nc(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{no.includes(y)?r({scale:y}):y==="ask"?p():f(y)},"onPick")}),a(jn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(jn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Jx,"ControlBar");function Xx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(jn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(jn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Xx,"AnnotateBar");function lC({mark:e,onColor:t}){let n=L(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(lC,"Colors");function cC({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:Zl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Hx(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(lC,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(cC,"MarkCard");function Zx({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(cC,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}o(
Zx,"AnnotatePanel");var dC=12,ey=o(e=>String(e).trim().toLowerCase(),"keyOf"),pC={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},ty={failed:0,untested:1,review:1,todo:2};function uC(e){
let t=o((s,i)=>(s??[]).map(l=>({key:ey(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${ey(s.id)}`,text:Si(s),state:pC[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>ty[s.state]-ty[i.state])}o(uC,"reportChecks");var ru=o(()=>({ticks:{},reported:{}}),"emptyBuild");function ny(e,t,n={}){
let r=n[t]??ru(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of uC(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(ny,"checklist");function ry(e,t,n,r){let s=e[t]??ru(),i={...s.ticks};return r?i[n]=!0:delete i[n],sy(
{...e,[t]:{...s,ticks:i}})}o(ry,"withTick");function oy(e,t,n,r){let s=e[t]??ru(),i={...s.ticks};return delete i[n],sy({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(oy,"withReport");function sy(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,dC).map(n=>[n,e[n]]))}o(sy,"trim");function iy(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(iy,"promptFor");function ay(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(ay,"messageFor");var ly="playtest",mC=40,cy=o(e=>{let t=e.storage.get(ly,null);return t&&typeof t=="object"?t:{}},"readAll"),hr=new Map,ou=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function dy(e,t,n){for(let[
r,s]of[...hr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(hr.delete(r),hr.set(ou(e,t,n,d,p),s))}}o(dy,"bindPlaytest");function fC(e){let t=hr.get(e)??he({entries:[],sending:!1});return hr.delete(
e),hr.set(e,t),hr.size>6&&hr.delete(hr.keys().next().value),t}o(fC,"sessionFor");function hC(e,t,n,r){let s=cy(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?ry(i,n,c.key,!0):oy(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(ly,Object.fromEntries([...l.slice(-(mC-1)),[t,i]]))}o(hC,"remember");function py({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>fC(s)),{entries:p,sending:u}=ie(d),h=L(!1);I(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=p.map(([,w])=>w).filter(w=>w.text.trim()),g=cy(e)[t.id],
b=de(()=>ny(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,v)=>{let C=d.get();if(C.sending)return;let E=new Map(C.entries);v?E.set(w,v):E.delete(w),
d.set({entries:[...E],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let w=c.current,v=o(()=>h.current&&w&&c.current===w&&l(),"current"),C=[];d.set({entries:p,sending:!0});
try{for(let[K,S]of f.entries()){if(!S.image)continue;if(!v())return!1;let{path:R,failure:B}=await to(t,S.image);if(!R)return O.notify({kind:"warning",message:"Could not attach frame: "+B}),!1;let j="F\
rame "+(K+1);C.push({path:R,name:j,image:S.image,detail:j+" for item "+(K+1)+": "+R})}if(!v())return!1;let E=ay(t,n,f);return await i(E,E,C,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&hC(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:f,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(py,"usePlaytest");var Yi=o((e,t)=>({x:Math.max(0,Math.min(Ao-1,Math.floor(e))),y:Math.max(0,Math.min(pn-1,Math.floor(t)))}),"position");function su({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Ao*100+"%",top:(e.y+.5)/pn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(su,"Pin");function uy({capture:e,cancel:t}){let[n,r]=N(e.pin),s=L(null);return I(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Yi(80,72);r(Yi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Yi(80,72):Yi(Ao*(c.clientX-d.left)/d.width,pn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(su,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Yi(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(uy,"PinEditor");var Un={key:null,text:"Report issue"},my={text:"",image:"",pin:null},gC=o(e=>e.state!=="done"&&e.state!=="reported","available");function fy({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(su,{point:e.pin})]}):null}o(fy,"Thumbnail");function bC({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(fy,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Un),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(D,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}o(bC,"Review");function xC({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(gC(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(xC,"CheckList");function hy(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:f,items:g,pending:b,update:x,send:y,sending:A}=py(e),[w,v]=N("question"),[C,E]=N(null),[k,K]=N(!1),S=L(null),[R,B]=N(!1),j=L(null),P=L(null),M=b.filter(se=>!f.get(se.key)?.text.trim()),_=C??M[0]??
b[0]??Un,T=_===Un,G=f.get(_.key)??my,z=T?{text:Un.text,replies:[]}:iy(_,s),q=w==="review"&&h.length>0,Y=w==="list"||!q&&!C&&!b.length&&g.length>0,Z=b.findIndex(se=>se.key===_.key),le=!k&&!T&&b.slice(Z+
1).find(se=>!f.get(se.key)?.text.trim()),Q=h.length,H=A||R,te=c&&T&&!Y&&!q;fe(()=>{te&&(S.current=f.get(null))},[te]);let oe=o((se,ce=!1)=>{E(se),K(ce),v("question"),d(!0)},"select"),V=o(()=>{v("revie\
w"),d(!0)},"showReview"),$=o(se=>{E(_);let ce={item:T?null:_,question:z.text,...G,...se},Be=ce.choice==="Other"?"":ce.choice;ce.text=[Be,ce.note?.trim()].filter(Boolean).join(" · "),x(_.key,ce)},"cha\
nge"),ue=o(()=>{le?oe(le):Q?V():(E(null),d(!1))},"next"),F=o(async(se,ce=_)=>{let Be=p.current,qe=f.get(ce.key);B(!0);try{let De=se&&qe?.image||await t.snap();if(!Be||p.current!==Be)return;if(!De){O.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let $e=o(re=>x(ce.key,{...my,item:ce===Un?null:ce,question:ce===Un?Un.text:z.text,...qe,image:De,pin:re}),"apply");E(ce),se?l({
image:De,pin:qe?.pin,apply:$e}):$e(null)}finally{B(!1)}},"capture"),ne=o(()=>{oe(Un),n&&!f.get(null)?.image&&F(!1,Un)},"reportIssue"),ae=o(()=>{x(null,S.current),E(null),k?V():d(!1)},"cancelIssue"),ye=o(
async()=>{await y()&&(E(null),v("question"),d(!1))},"submit");I(()=>{if(!c||!P.current)return;let se=P.current,ce=se.closest(".cs-ip"),Be=se.closest(".cs-b-tx"),qe=ce.offsetHeight;return Nt(De=>{let $e=ce.
offsetHeight-qe;if(qe=ce.offsetHeight,!De.some(re=>re.target===se)){if($e<=0)return;let re=se.getBoundingClientRect(),ge=Be.getBoundingClientRect();if(re.top-$e>=ge.bottom||re.bottom-$e<=ge.top)return}
se.scrollIntoView?.({block:"nearest"})},se,ce)},[c]);let we=T||G.choice==="Other"||G.addNote||G.image||k;I(()=>{c&&we&&!H&&!q&&!Y&&j.current?.focus()},[c,we,H,q,Y,_.key]);let Ie=Q?m("button",{type:"bu\
tton",className:"cs-b-link",onClick:V,children:[a(D,{name:"note",size:14})," Review (",Q,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"cs-b-\
pm-btn","aria-label":"Playtest",onClick:()=>oe(null),children:[a(D,{name:"checklist",size:14}),"Playtest",M.length?a("span",{className:"cs-pt-badge",children:M.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Ie,m("button",{type:"button",className:"cs-ip-btn",disabled:H,onClick:ne,children:[a(D,{name:"flag",size:14}),"Report issue"]})]});
let pe=o(()=>{M.length?oe(M[0]):g.length?v("list"):d(!1)},"back"),J=o(se=>{x(se.item?.key??null,null),Q===1&&oe(se.item??Un)},"remove");return m("fieldset",{ref:P,className:"cs-pt-panel",disabled:H,"a\
ria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":Y?"All checks":T?"Report issue":"Playtest"}),q&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!Y&&!q&&Z>=0?m("span",{className:"cs-pt-progress",children:[Z+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!q&&!Y&&g.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>v("list"),children:["All checks (",g.length,")"]}):null,q?null:Ie,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(D,{name:"\
chevron-down",size:14})})]}),q?a(bC,{answers:h,edit:se=>oe(se,!0),remove:J,send:ye,enabled:u,back:pe}):Y?a(xC,{items:g,choose:se=>oe(se)}):m(Ve,{children:[T?null:m(Ve,{children:[a("div",{className:"cs\
-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((se,ce)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===se,onClick:()=>$(
{choice:se,outcome:se==="Other"?null:ce===0?"works":"issue"}),children:se},se))})]}),we?m("div",{className:"cs-pt-entry",children:[a(fy,{answer:G}),a("textarea",{ref:j,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:se=>$({note:se.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fram\
e",onClick:()=>$({image:"",pin:null}),children:a(D,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
F(!0)},children:[a(D,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{F(!1)},
children:a(D,{name:"device-camera",size:14})}),!we&&G.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>$({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null,a("span",
{className:"cs-grow"}),T?a("button",{type:"button",className:"cs-ip-btn",onClick:ae,children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(_.key,null),children:"Clear"}):
a("button",{type:"button",className:"cs-ip-btn",onClick:ue,children:"Skip"}),G.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:ue,children:[le?"Save & next":"Review",a(D,{name:"\
arrow-right",size:14})]}):null]})]})]})}o(hy,"PlaytestPanel");var yC=["Left","Up","Down","Right"],wC=["A","B","Start","Select"];function vC(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of yC){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===yi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...wC.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(vC,"rows");function gy({controls:e,bindings:t=yi,frameRef:n,active:r,stacked:s}){
let[i,l]=N([]);return I(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Tt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Tt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"PC controls"]}),vC(e,t).map(({label:c,button:d,keys:p,pad:u})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(f=>a("kbd",{className:r&&i.includes(f)?"held":"",children:f},f))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(gy,"PcControls");var yy="inlinePlayer",by={view:"screen",scale:"fit",finish:"",panel:!1},iu=he(null);function wy(e){let t={...by,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:no.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:by.finish,panel:t.panel===!0}}o(wy,"clean");var xy=o(e=>iu.get()??wy(e.storage.get(yy,null)),"current");function rc(e){
let t=ie(iu)??xy(e),n=Me(r=>{let s=wy({...xy(e),...r});e.storage.set(yy,s),iu.set(s)},[]);return[t,n]}o(rc,"usePlayerPrefs");async function kC({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await to(e,n);s()&&(i?Ml(t,[{key:i,path:i,name:"this frame"}],r):(ms(t,r),O.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(kC,"attachFrame");async function vy({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await kC({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(vy,"askAboutMoment");var AC=300,SC=220,ky=176,au=16,EC=40,CC=760,KC=.74;function NC(e,t,n){let[r,s]=N({width:0,height:pn});return fe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:KC));if(t&&n==="screen"){let f=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-f-2*au-EC,x=Math.min(h,3*pn);h=Math.max(x,Math.min(b,4*pn))}s({width:i.clientWidth,height:h})},"measure"),u=Nt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(NC,"useRoom");function BC(e){let[t,n]=N(!1);return I(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(BC,"useFullScreen");function zs({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=ie(Pt),h=u===p,f=He(Fa);I(()=>{(u===null||u==="page")&&Kt(p)},[u,p]),I(()=>()=>nn(p),[p]);let[g,b]=N(0),[x,y]=rc(e),A=f(),w=He(Hi)&&A,{key:v,canUseBackend:C}=He(eo),
{player:E,opened:k}=Fs({scope:"build",id:t.id,reload:g,game:t,queryFn:za(t.id,f),enabled:h,canRequest:A,followBuild:!0,target:v}),K=L(null),S=L(null),R=Me(Ge=>{S.current=Ge,d(Ge)},[d]),B=L(null),j=`${k}\
:${E.data?.buildId??E.data?.romSha256}`,P=h&&E.data?.url?`${j}:${E.data.url}`:null,M=L([]);I(()=>{let Ge=M.current.filter(Re=>Re.frame===S.current);if(M.current=w?[]:Ge,w)for(let Re of Ge)Re.submit()},
[P,w]);let[_,T]=N(null),G=_&&_.frame===P&&h?_:null,z=Mn({ctx:e,frameKey:P,frameRef:S,scopeRef:K,visible:h&&!G}),q=$x(z),{aside:Y}=He(Ds),[Z,le]=N(()=>!Y&&x.panel),[Q,H]=N(!1),te=Z&&!G&&!q.active,oe=NC(
K,te,x.view),V=BC(B),$=!!Y&&!q.active&&!Z,ue=oe.width<(q.active?CC:ky+320+2*au),F=ou(v,t.id,n,i?.n,E.data?.buildId??E.data?.romSha256),ne=L(x.panel);I(()=>{ne.current!==x.panel&&(ne.current=x.panel,le(
x.panel))},[x.panel]),I(()=>T(null),[P,F]),I(()=>{if(!q.active)return;let Ge=o(Re=>{Re.key==="Escape"&&!Re.target?.closest?.("textarea, input")&&q.cancel()},"escape");return window.addEventListener("k\
eydown",Ge),()=>window.removeEventListener("keydown",Ge)},[q.active]);let ae=E.data?.skins??[],ye=L(null),we=o(Ge=>ae.some(Re=>Re.id===Ge),"has"),Ie=ye.current?.frame===P?ye.current.id:null,pe=we(x.finish)?
x.finish:Ie??E.data?.skin??"";we(pe)&&(ye.current={frame:P,id:pe});let J=de(()=>`view=${x.view}&color=${pe}`,[P]),se=!!E.data?.url&&z.frame.ready,ce=o(()=>{z.send(ut.VIEW,{view:x.view}),z.send(ut.FINISH,
{id:pe})},"sync");I(()=>{se&&ce()},[se,x.view,pe]);let Be=ue?0:$?SC:q.active?AC:ky,qe=V?{width:screen.width,height:screen.height}:{width:Math.max(160,oe.width-Be-2*au),height:Math.max(pn,oe.height)},De=Vx(
x.view,x.scale,qe);I(()=>{$&&K.current?.scrollIntoView?.({block:"end"})},[$,De.height]);let $e={onAsk:o(()=>{vy({bridge:z,game:t,stored:n,canUseBackend:C})},"onAsk"),onAnnotate:q.start,onShot:o(()=>z.
press("screenshot"),"onShot")},re=o(async()=>{let Ge=S.current;if(Ge){H(!0);try{await Yx({bridge:z,build:i?.n??null,game:t,notes:q.notes,stored:n,canUseBackend:C,sameFrame:o(()=>S.current===Ge,"sameFr\
ame"),defer:o(Re=>M.current.push({frame:Ge,submit:Re}),"defer")})}finally{H(!1)}}},"done"),ge=a(gy,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:S,active:se&&!G&&!z.frame.paused,stacked:te&&
!ue},j),Te=q.active?a(Zx,{annotate:q,layout:ue?"tabs":"side"}):$?m("div",{className:"cs-ip-aside",children:[ge,Y]}):ge,Oe=E.data?.url&&a(hy,{bridge:z,build:i?.n,canUseBackend:C,ctx:e,enabled:w&&se,frameRef:S,
game:t,note:r,onSend:l,open:Z,ready:se,report:s,sessionKey:F,setOpen:le,onPin:o(Ge=>T({...Ge,frame:P}),"onPin")},F),ze=q.active?a(Xx,{busy:Q,count:q.marks.length,onCancel:q.cancel,onDone:o(()=>{re()},
"onDone"),title:t.title}):a(Jx,{...$e,fits:De.fits,finish:pe,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{B.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Ge=>Ge==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:se,setPrefs:y,skins:ae,title:t.title}),me=h?m("div",{className:G?"cs-ip-stage marking":"cs-ip-stage",children:[a(Ln,{game:t,onRefresh:o(
()=>b(Ge=>Ge+1),"onRefresh"),player:E,refreshing:E.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:G?!0:void 0,ref:B,children:a("div",{className:"cs-ip-fit",style:{width:`${De.
width}px`,height:`${De.height}px`},children:a(Fn,{ctx:e,frameKey:j,frameRef:R,game:t,player:E,query:J,ready:se,visible:!0})})}),G?a(uy,{capture:G,cancel:o(()=>T(null),"cancel")}):null]}):a(Zr,{onBring:o(
()=>Kt(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ue?" narrow":""}${te?" testing":""}`,ref:K,children:[G?null:ze,m("div",{className:"\
cs-ip-body",children:[me,ue?null:Te]}),ue?Te:null,a("div",{hidden:!!(G||q.active||!h),children:Oe})]})}o(zs,"InlinePlayer");var RC=new Set(["project_create","project_create_blank","project_select"]);function Ay(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(RC.has(bt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Ay,"rootOf");var oc=/\s*\((recommended|suggested)\)\s*$/i;function MC({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(b=>s[b.qid]),h=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),f=L(null);I(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),w=r.find(C=>!s[C.qid])??r[r.length-1],v=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=v.length&&(x.preventDefault(),h(w.qid,v[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await dp(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,x)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let w=oc.test(y),v=y.replace(oc,"");return m("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:v}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(w=>({...w,[b.qid]:A})),h(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(U,{onClick:o(()=>_n(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(MC,"BuildQuestions");function Sy({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ki[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{dp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ki[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>_n(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(MC,{item:t,stored:e})]})}o(Sy,"BuildPromptCard");function Ey({chat:e,onStop:t}){let n=gn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Se} is ${Dt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Bi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>_n(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Ey,"BuildStatus");var PC=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Cy(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(Cy,"firstVisibleTurn");function Ky(e,t,n,r){if(!t)return null;
let s=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let p of e[d].querySelectorAll(PC)){let u=p.getBoundingClientRect();!s&&u.top>=n&&u.top<r&&(s=p,i=u.top),u.top<n&&u.
bottom>n&&(l=p,c=u.top)}return s?{node:s,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(Ky,"placeFromTurns");function Ny(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Ky(r,Cy(r,t),t,n)}o(Ny,"readingPlace");var Qi=new Map;function By(e,t,n){if(n)return Qi.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=Cy(i,r);return e&&l?Qi.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Qi.delete(e),Ky(i,l,r,s)}o(By,"trackScrollPlace");function lu(e,t,n){let r=t.findIndex(s=>s.key===Qi.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}o(lu,"placeLimit");function Ry(e,t){let n=Qi.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.
scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Ry,"returnToPlace");function My(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
o(My,"firstSend");function Py(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Py,"settleEntries");var TC={added:"+",changed:"~",removed:"−"};function Ty(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Ks(r)?r:Ns(t,r));return s?{path:s,version:n,kind:pr(s),step:e.text}:null}o(Ty,"changeImage");
function _y(e,t){let n=jl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Ty(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&$p.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:xt(u),unlisted:!0,image:Ty({asset:u,text:xt(u)},t,c)}))],edited:l,primary:i}}o(_y,"buildCardArt");function _C({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Pr(t?e:null,c),u=Pr(e,d),h=He(Yt),[f,g]=N(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let v=await Ce(Km,{path:e,root:h,version:p.asset.versionId},2e4);if(!v?.ok)throw new Error(v?.error??"It could not be put back.");Ja(e,v.path),g("undone")}catch(v){g(null),
O.notify({kind:"error",message:`Could not undo ${x}: ${xe(v).message}`})}},"undo"),A=o((v,C,E)=>a("button",{"aria-label":b?`Look closer at ${C.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:E?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(k=>i?.({path:e,version:E?d:c,kind:pr(e),step:C},k.currentTarget),"onClick"),type:"button",children:a(qr,{loaded:v})}),"side"),w=b&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&f!==
"undone"?a(U,{disabled:f==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),w&&f==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${xt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(_C,"BeforeAfter");function Iy({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:TC[e.kind]??"~"}),e.image?a(Gi,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Iy,"ChangeRow");function IC({change:e,onOpen:t}){let{state:n}=Pr(e.image.path,
e.image.version);return n==="none"?null:a(Iy,{change:e,onOpen:t})}o(IC,"UnlistedRow");function DC({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?IC:
Iy,{change:n,onOpen:t},r))})}o(DC,"ChangeList");function Dy({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,size:13})})}o(Dy,"Mark");function cu({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(Dy,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(cu,"Lines");function js({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(js,"Section");function Oy({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:g}){let[b,x]=N(!1),y=s?.state==="failed",{changes:A,edited:w}=e,{tested:v,failed:C,untested:E}=Kh(l),k=l?.notes??
[],K=l?.difficulty,S=i.unfinished,R=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?xt(t):"Done"),B=l?.summary,j=[...new Set([t,...w])].filter(Boolean),P=[[v.length,"check","ok","play-tested"],
[C.length,"close","bad","failed"],[E.length,"circle-large",null,"not tested"],[k.length,"warning","warn",k.length===1?"note":"notes"]].filter(([G])=>G),M=B||A.length||P.length||K||S||n,_=j.map(G=>a(_C,
{actions:d&&!u,alone:!s&&G===t,from:i.startedAt,onOpen:h,onSend:f,path:G,to:i.endedAt},G)),T=p&&!y;return m("div",{className:y?"cs-b-bc bad":T?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...T?_:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:T?R:void 0,children:R}),y?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?ys(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,S?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...T?[]:_,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([G,z,q,Y])=>m("li",{children:[a(Dy,{icon:z,tone:q}),a("b",{children:G}),a("span",{children:Y})]},Y))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,M?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(D,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[B?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:B}):null,S?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[S.reason,S.notCurrent,...S.notVerified].
filter(Boolean).map((G,z)=>a("p",{children:G},z))]}):null,A.length?a(js,{heading:A.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(DC,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,v.length?a(js,{heading:"Play-tested",wide:!0,children:a(cu,{icon:"check",lines:v,tone:"ok"})}):null,C.length?a(js,{heading:"Failed",wide:!0,children:a(cu,{icon:"close",
lines:C,tone:"bad"})}):null,E.length?a(js,{heading:"Not tested",children:a(cu,{icon:"circle-large",lines:E,one:!0})}):null,k.length?a(js,{heading:"You might notice",children:k.map((G,z)=>a("p",{children:G},
z))}):null,K?a(js,{heading:"Difficulty",children:a("p",{children:K})}):null]}):null]})}o(Oy,"BuildCard");function Gy({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>ms(e,n),"onClick"),type:"button",children:n},n))})}o(Gy,"NextSteps");function Ly({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=_t(c.path,c.version),p=l===e.length-1;return I(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(Gi,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(D,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Ly,"FrameReplay");function Fy({helper:e,now:t}){let n=mr(e,t),r=cx(e),s=[e.model?["Model",mt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Jr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Fy,"HelperCard");function sc({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=lx(e),time:c=null}){let[d,p]=N(!1),u=Yl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Lo,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Jr(mr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
D,{name:"chevron-right",size:12})})]}),d&&s?a(Fy,{helper:e,now:t}):null]})}o(sc,"HelperRow");function OC({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(OC,"Summary");function zy({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=gn(i),c=e.map(d=>a(sc,{helper:d,now:l,onOpen:o(()=>cl(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Lo,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(OC,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Jr(dx(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(zy,"HelperGroup");function jy({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(sc,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>cl(n,e.helper):null,time:ys(t),title:s})})}o(jy,"HelperNotice");function Uy({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await ml(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Uy,"HelperWaiting");var GC="800px 0px",Wy=new WeakMap;function LC(e,t){let n=e.closest(".cs-b-tx"),r=Wy.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:GC})},Wy.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(LC,"whenNear");function qy(){let e=L(null),[t,n]=N(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:LC(e.current,()=>n(!0)),[t]),[e,t]}o(qy,"useNearView");var du=new Map;function $y(e,t){let[n,r]=N(()=>e!=null&&du.has(e)?du.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&du.set(e,c),c}),"set")]}o($y,"useKeptState");var FC=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Hy(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
FC()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Hy,"useFoldBody");var ic="cs-b-fold";function zC({text:e}){let t=L(null),[n,r]=N(!1),[s,i]=N(!1),l=L(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>Nt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(ic,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(zC,"Thought");function ac({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(zC,{text:e.text.trim()}):
a(on,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(ac,"Said");function jC({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(oc,"")},r))}):null]})}o(jC,"Answered");function zo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Bi(e-t):""}),n]})}o(zo,
"TraceRow");function UC({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Ms,{asset:n})},`${n.path}\
#${n.version}`))})}o(UC,"AssetStack");function Vi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Ka(),[u,h]=$y(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,g=Hy(f&&e.entries.length>0),b=L(null),x=L(!1);fe(()=>{let R=b.current?.parentElement.nextElementSibling;!f&&x.current&&(x.current=!1,b.current.focus()),R&&(R.inert=!f)},[f]);let y=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(D,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),v=n&&r?xs(r-n):null,C=t?e.running?Dt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,E=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(R=>R.type==="thought")?"Thought":"Activity",k=new Map;for(let R of e.assets){let B=k.get(R.version)??
[];B.push(R),k.set(R.version,B)}let K=jl(e,i),S=g.drawn?e.entries.map((R,B)=>R.type==="step"?a(zo,{at:R.tool.startedAt,since:n,children:a(Go,{assets:k.get(R.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:R.tool})},R.tool.id??`step${B}`):a(zo,{at:R.item.at,since:n,children:R.type==="asked"?a(jC,{item:R.item}):a(ac,{item:R.item,onOpenAsset:l,root:i,thought:R.type==="thought"})},`${R.type}${B}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),C?a("b",{children:C}):null,E?a("span",{children:E}):null,
t?a("span",{className:"cs-b-dur",children:a(ws,{since:n})}):v?a("span",{className:"cs-b-dur",children:v}):null,a(D,{name:f?"chevron-down":"chevron-right",size:12})]}),K.length&&!f?m("button",{"aria-la\
bel":`See the ${K.length===1?"picture":`${K.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(R=>l?.(K[0],R.currentTarget),"onClick"),type:"button",children:[a(UC,{assets:K}),a("\
span",{children:`${K.length} ${K.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:S})})}):null]})}o(Vi,"Worked");function Yy({user:e,notice:t=null,stored:n}){return e.notice?a(jy,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Nl,{item:r},Tr(r)))}):null,a("span",{children:e.text})]})}o(Yy,"UserMessage");function WC({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:w=null,pickedHelper:v=null}){let C=w?.helpers??[],E=Jb(Wi(e,d),w?.stepIds??
[]),k=C.filter(pe=>pe.status==="working"&&(pe.waited||!t)),K=e.user,S=E.end,R=S?.at??null,B=t||e.items.length>0,j=K?.at??S?.startedAt??null,P=He(Ll),M=t||!P&&E.entries.length>0,_=S?.status==="complete"&&
l?.state==="failed"?"error":S?.status??null,T=E.report,G=!t&&(l||T),z=t?null:_y(E,d),q=l?.state==="failed"?null:z?.primary,Y=E.frames,Z=Y.at(-1)??null,le=[...E.assets];for(let pe of[...Y,...ji(E.replies,
d),...z?.changes.map(J=>J.image)??[]])pe&&!le.some(J=>J.path===pe.path&&J.version===pe.version)&&le.push(pe);let Q=L(null);Q.current=le;let H=Me((pe,J)=>{let se=Q.current,ce=se.findIndex(Be=>Be.path===
pe.path&&Be.version===pe.version);ce===-1?x([...se,pe],se.length,J):x(se,ce,J)},[x]),te=h&&!s,[oe,V]=qy(),$=!t&&l?.state!=="failed"&&!q&&Z?a(Ly,{frames:Y,onOpen:H}):null,ue=q?l?[]:[q]:$?Y.map(pe=>pe.path):
[],F=null,ne=null;i&&c&&(s?ne=G?a("span",{children:`Playable again when ${Se} finishes`}):null:te?F=a(zs,{onSend:y,build:l,ctx:p,game:c,note:E.note,onClose:g,onFrame:b,report:T,stored:u},`player:${c.id}`):
zn(c)?F=a(Fo,{game:c,onPlay:f,state:"ready"}):F=a(Fo,{game:c,state:"unplayable"}));let ae=te||G||q?null:F,ye=G||q?a(Oy,{art:z,primary:q,replay:$,play:te?null:F,at:R,build:l,chatBusy:s,isLast:A,line:!!l&&
!i,onOpenAsset:H,onSend:y,parts:{...E,startedAt:j??null,endedAt:S?.at??null},playLabel:ne,report:T}):$,we=E.outro.map((pe,J)=>a(on,{item:pe,featuredPaths:ue,onOpenAsset:H,root:d},`o${J}`)),Ie=m("secti\
on",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:oe,children:[K?a(Yy,{notice:w?.notice,stored:u,user:K}):null,...e.items.filter(pe=>pe.kind==="user"&&pe.followup).map((pe,J)=>a(Yy,
{user:pe},pe.submission??`followup${J}`)),B?m("div",{className:"cs-b-her",children:[K?.model&&r&&(K.model!==r.model||(K.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${mt(K.model).
name}${K.effort?` · ${Ts(K.effort)}`:""}`}):null,...E.intro.map((pe,J)=>a(on,{item:pe,featuredPaths:ue,onOpenAsset:H,root:d},`i${J}`)),M?a(Vi,{endedAt:S?.at??null,folded:P,foldKey:u&&`${u}:${e.key}`,
live:t,onOpenAsset:H,parts:E,root:d,startedAt:j??n??(t?Date.now():null),status:_},"worked"):null,C.length?a(zy,{helpers:C,picked:v,stored:u},"helpers"):null,k.length?a(Uy,{helpers:k,stored:u},"waiting"):
null,...we,ye,te?F:null,ae&&E.note?m("div",{className:"cs-b-bc",children:[ae,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:E.note})})]}):ae,...E.errors.map((pe,J)=>m(
"div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:pe.text}),
A&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(pe.text)&&a(U,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(Er(/api key/i.test(pe.
text)?"keys":"accounts",void 0,jt())),"onClick"),children:"Reconnect provider"}),A&&!s&&pe.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y(pe.resend.text,pe.resend.shown,pe.resend.attachments??
[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${J}`)),E.buildFailed&&!t&&!G?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(D,{name:"\
error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:E.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y("The build failed. Please \
fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,S?.status==="interrupted"&&A&&!s?m("div",{className:"cs-b-stopped",children:[a("span",{
children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):
null,A&&!s&&!t?a(Gy,{stored:u,suggestions:T?.suggestions}):null]}):null]});return a(jd.Provider,{value:!V,children:Ie})}o(WC,"TurnView");var qC=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"\
sameItems"),Qy=Sr(WC,(e,t)=>qC(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Us=40,Vy=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Jy({ctx:e,chat:t,contributions:n,stored:r,game:s,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:p,empty:u,focusTurn:h=null,
onFocusHandled:f}){let g=He(Ds),b=t?.items??[],x=de(()=>ur(b),[b]),y=L(new Map),A=de(()=>{let F=new Map;for(let ne of zl(x)){let ae=JSON.stringify(ne),ye=y.current.get(ne.key),we=ye&&ye.sig===ae?ye.build:
ne;y.current.set(ne.key,{sig:ae,build:we}),F.set(ne.index,we)}return F},[x]),w=L(new Map),v=de(()=>{let F=new Map;for(let[ne,ae]of Wl(x,t?.helpers)){let ye=JSON.stringify(ae),we=w.current.get(ne);w.current.
set(ne,we&&we.sig===ye?we:{sig:ye,bundle:ae}),F.set(ne,w.current.get(ne).bundle)}return F},[x,t?.helpers]),C=ie(fs),E=de(()=>C?.stored===r?ql(v,C):null,[v,C,r]),k=He(Yt),K=L(null),S=L(!0),[R,B]=N(!1),
[j,P]=N(()=>lu(r,x,Us)??Us),M=L(!1),_=!!t?.busy;fe(()=>{let F=lu(r,x,Us);M.current=F!==null,S.current=F===null,P(F??Us),B(F!==null)},[r]),fe(()=>{My(b)||Py(K.current)},[r,j]);let T=L(null);fe(()=>{let F=K.
current;F&&(M.current?(M.current=!1,Ry(r,F),z()):T.current!=null?(F.scrollTop=F.scrollHeight-T.current,T.current=null):S.current?F.scrollTop=F.scrollHeight:B(!0))},[b,t?.queued,j]);let G=L(null),z=o(()=>{
G.current=Ny(K.current)},"noteReading");I(()=>{let F=K.current,ne=F?.firstElementChild;if(!ne||typeof ResizeObserver!="function")return;let ae=new ResizeObserver(()=>{let we=G.current;T.current==null&&
(S.current?F.scrollTop=F.scrollHeight:we?.node.isConnected&&(F.scrollTop+=we.node.getBoundingClientRect().top-F.getBoundingClientRect().top-we.offset,S.current=!!we.closing&&Vy(F),B(Ie=>Ie&&!S.current)))}),
ye=o(we=>{S.current=!1,G.current={...we.detail,node:we.target,offset:we.target.getBoundingClientRect().top-F.getBoundingClientRect().top}},"hold");return ae.observe(ne),F.addEventListener(ic,ye),()=>{
ae.disconnect(),F.removeEventListener(ic,ye)}},[r]);let q=o(()=>{let F=K.current;F&&(S.current=Vy(F),G.current=By(r,F,S.current),S.current&&R&&B(!1))},"onScroll"),Y=o(()=>{let F=K.current;S.current=!0,
B(!1),F?.scrollTo?.({behavior:"smooth",top:F.scrollHeight})},"jump"),[Z,le]=N(null);I(()=>{if(!h)return;let F=x.findIndex(ae=>ae.key===h.key);if(F===-1)return;if(F<x.length-j){P(x.length-F);return}let ne=K.
current?.querySelector?.(`[data-turn="${h.key}"]`);ne&&(f(null),S.current=!1,ne.scrollIntoView?.({block:"start"}),z(),le({node:ne}))},[h,j,x,f]),I(()=>{if(!Z)return;let{node:F}=Z;F.setAttribute("data-\
flash","true");let ne=setTimeout(()=>F.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ne),F.removeAttribute("data-flash")}},[Z]);let Q=He(Xr),H=Me((F,ne,ae)=>Q({assets:F,index:ne,opener:ae}),
[Q]),te=de(()=>{for(let F=x.length-1;F>=0;F-=1)if($b(x[F]))return F;return-1},[x]),oe=Math.max(0,x.length-j),V=x.length-1,$=de(()=>{let F=[],ne=null;return x.forEach((ae,ye)=>{F[ye]=ne,ae.user?.model&&
(ne={model:ae.user.model,effort:ae.user.effort??""})}),F},[x]),ue=$l(t);return a(qi.Provider,{value:ue,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:K,
children:m("div",{className:"cs-b-col",children:[oe>0?a("div",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let F=K.current;T.current=F?F.scrollHeight-F.scrollTop:null,P(ne=>ne+Us)},"onClick"),
size:"sm",variant:"ghost",children:`Show ${Math.min(oe,Us)} earlier messages`})},"earlier"):null,x.length?null:u,...x.slice(oe).map((F,ne)=>{let ae=oe+ne;return a(Qy,{build:A.get(ae)??null,chatBusy:_,
ctx:e,game:ae===te?s:null,isLast:ae===V,helpers:v.get(F.key)??null,pickedHelper:v.get(F.key)?.helpers.includes(E)?E:null,latestBuild:ae===te,live:_&&ae===V,turnStartedAt:_&&ae===V?t?.turnStartedAt??null:
null,previousModel:$[ae]??null,onClosePlayer:c,onFrame:d,onOpenAsset:H,onPlay:l,onSend:p,playerOpen:ae===te&&i,root:k,stored:r,turn:F},F.key)}),n,...ap(t).map((F,ne)=>m("div",{className:"cs-b-user que\
ued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:F.text})]},`q${ne}`)),t?.
lost?.length&&!_?a($C,{chat:t,stored:r},"lost"):null,te===-1&&(i||zn(s))&&x.length&&!_?a("div",{className:"cs-b-her",children:i?a(zs,{onSend:p,ctx:e,game:s,note:null,onClose:c,onFrame:d,stored:r},`pla\
yer:${s.id}`):a(Fo,{game:s,onPlay:l,state:"ready"})}):null,g.tail]})}),R?m("button",{className:"cs-b-jump",onClick:Y,type:"button",children:[a(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(Jy,
"Transcript");function $C({chat:e,stored:t}){let n=ap(e).length,r=Xa();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(D,{name:"debug-pause",size:14}),a("b",
{children:`${Se} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Conti\
nue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("\
div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(()=>{eg(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o($C,"LostTurnCard");function Xy({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=He(eo),d=ie(t),p=Me(C=>t.set(C?l:null),[t,l]),{openFor:u,since:h,capture:f}=ie(e),g=ie(h),b=ie(ls),x=b[l],y=x?.fromHistory?x:null;
I(()=>{f()},[f,y]),I(()=>{if(!l||s?.busy||s?.opening)return;let C=e.get(),E=x&&x.seq>(C.seen[l]?.seq??0),k=C.startedChat&&[x?.sessionId,x?.conversationId].some(S=>S===C.startedChat||Vt.get(S)===C.startedChat),
K=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;C.since===h&&E&&(k||K)&&e.set({...C,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let A=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&w&&l&&u===l&&zn(r,d===l)),onBound:o(C=>dy(c,l,C),"onBound"),onFrame:p,onPlay:Me(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:ls.get()})),"onClosePlayer")}}o(Xy,"useInlinePlayer");function Zy(e,t,n){let[r]=N(()=>t!==null?t:Ye(e,Nr(e,"buildSelected"),"new")||"new"),s=t??r;return I(()=>{if(t===null){n(s);return}Ke(e,Nr(e,"buildSelected"),t)},[e,n,s,t]),s}o(Zy,"useBuildSelection");function e0({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let f=ie(Le),g=ie(Dr),[b,x]=N({
bound:{},released:{}}),y=Zy(n,u,c),A=de(()=>r.map(re=>{let ge=re.session&&b.released[re.id]!==re.session.storedId?re.session:null,Te=b.bound[re.id],Oe=ge?.storedId,ze=(!Oe||Oe===Te?.replaces?Te?.stored:
null)??Oe??null;return{...re,session:ge,title:re.displayTitle||re.title,buildSession:ze}}),[r,b.bound,b.released]),w=de(()=>[...Array.isArray(d)?d:[],...i.filter(re=>!(d??[]).some(ge=>ge.storedId===re.
storedId))].filter(re=>!A.some(ge=>ge.buildSession===re.storedId)),[d,i,A]),v=y.startsWith("pending:")?y.slice(8):null,C=v?A.find(re=>re.buildSession===v):null;I(()=>{C&&c(C.id)},[C?.id]),I(()=>{w.some(
re=>f[re.storedId]?.busy===!1)&&l()},[w.map(re=>f[re.storedId]?.busy).join(",")]);let E=C??A.find(re=>re.id===y)??null,k=w.find(re=>re.storedId===v)??null,K=y!=="new"&&!E&&!k,S=s&&K&&!v&&h.includes(y),
R=s&&K&&(v?!f[v]?.busy:!S),B=K&&(!s||!v),j=o(re=>{e&&p.choose(re===y?null:()=>c(re))},"select");I(()=>{R&&j("new")},[R,y]),I(()=>(al.set(E?.id??null),()=>al.set(null)),[E?.id]);let P=!!(E?.session&&E.
session.thisProfile===!1),M=P?null:E?.buildSession??k?.storedId??null,_=M?f[M]:null,[T,G]=N({}),z=E&&M&&T[E.id]===M?M:null,q=!!(E&&!P&&(!M||z));I(()=>{G(re=>{let ge=Object.entries(re).filter(([Te,Oe])=>A.
some(ze=>ze.id===Te&&ze.buildSession===Oe));return ge.length===Object.keys(re).length?re:Object.fromEntries(ge)})},[A]);let[Y,Z,le]=Fp(n,y==="new"||q),Q=g.has(E?.id),H=!!(_?.opening||M&&!q&&!_?.runtime&&
!_?.failure&&!_?.missing&&!_?.deleted);I(()=>{M&&_?.runtime&&Yh(M,_.runtime)},[M]),I(()=>{!M||_?.runtime||_?.opening||_?.failure||_?.deleted||(E?.session?.storedId===M&&E.session.exists===!1?Fe(M,re=>re.
missing?re:{...re,missing:!0}):bl(M,E?.id))},[M,_?.runtime]),I(()=>{M&&_&&!_.busy&&(_.lastCompleteAt??0)>(_.seenAt??0)&&Fe(M,re=>({...re,seenAt:Date.now()}))},[M,_?.lastCompleteAt,_?.busy]);let te=Xy(
p,E,_,!B&&!P),oe=o(()=>It()?(O.notify({kind:"warning",message:mn}),!0):!1,"refuseWhileUpdating"),V=o(async({idea:re,name:ge,plan:Te})=>{if(oe())return!1;let Oe=null;try{Oe=await lp(ge.trim()||"New gam\
e",Y,le.data);let ze=await Gn({action:"start",stored:Oe,name:ge.trim()||null,plan:Te}),me=await Nd(Oe,ze?.pending?.createdAt);if(!await No(Oe,re.trim(),re.trim(),[],{mustLand:!0}))return Gn({action:"c\
ancel",stored:Oe}).catch(()=>{}),It()||O.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ge={storedId:Oe,name:ge.trim()||null,createdAt:Date.
now()/1e3};return t(Re=>[...Re,Ge]),p.accept(me,()=>c(`pending:${Oe}`)),l(),!0}catch(ze){return O.notify({kind:"error",message:`Could not start the conversation: ${xe(ze).message}`}),Oe&&Gn({action:"c\
ancel",stored:Oe}).catch(()=>{}),!1}},"startGame"),$=o(async re=>{try{await Gn({action:"cancel",stored:re.storedId})}catch(ge){O.notify({kind:"error",message:`Could not discard it: ${xe(ge).message}`});
return}t(ge=>ge.filter(Te=>Te.storedId!==re.storedId)),j("new"),l()},"discard"),ue=q?null:M,F=ue?_:null,ne=F?.unsettled?null:F?.items??null,ae=b.bound[E?.id],ye=ae&&ae.stored===M?ae.replaces??E.id:M??
E?.id??"",we=L(null);(!F?.busy||we.current===null)&&(we.current=ne);let Ie=de(()=>zl(ur(we.current??[])),[we.current]),pe=o(async(re,ge=[],Te=re,Oe)=>{if(oe())return!1;let ze=p.state.get().capture();if(!q)
return ze&&await ze,M?No(M,re,Te,ge,Oe):!1;let{id:me,title:Ge}=E;if(Dr.get().has(me))return!1;Dr.set(new Set([...Dr.get(),me]));try{let Re=await lp(Ge,Y,le.data);return oe()?!1:(await Promise.all([Gn(
{action:"bind",game:me,stored:Re,...z?{replace:z}:{}}),ze]),te.onBound(Re),bb(n,M,E,Re),x(En=>({...En,bound:{...En.bound,[me]:{stored:Re,replaces:M}}})),l(),await No(Re,re,Te,ge,Oe))}catch(Re){return O.
notify({kind:"error",message:`Could not start the conversation: ${xe(Re).message}`}),!1}finally{Dr.set(new Set([...Dr.get()].filter(Re=>Re!==me)))}},"send"),J=o(()=>{E&&M&&_?.missing&&!Dr.get().has(E.
id)&&G(re=>({...re,[E.id]:M}))},"startOver"),se=o(async re=>{let ge=re?.buildSession;if(ge){try{await Gn({action:"unbind",game:re.id,stored:ge})}catch(Te){O.notify({kind:"error",message:`Could not sto\
p editing ${re.title}: ${xe(Te).message}`});return}nt("session.set_hidden",{session_id:ge,hidden:!1}).catch(Te=>console.warn("[hermretro] could not show the old conversation in the sidebar:",xe(Te).message)),
x(Te=>{let Oe={...Te.bound};return delete Oe[re.id],{...Te,bound:Oe,released:{...Te.released,[re.id]:ge}}}),y===re.id&&j("new"),l()}},"stopEditing"),ce=L({key:"",value:{}}),Be=de(()=>{let re={};for(let[
Te,Oe]of Object.entries(f))re[Te]={busy:!!Oe?.busy,waiting:!!Oe?.items?.some(ze=>(ze.kind==="clarify"||ze.kind==="approval")&&!ze.answered),unread:Te!==M&&(Oe?.lastCompleteAt??0)>(Oe?.seenAt??0)};let ge=JSON.
stringify(re);return ge!==ce.current.key&&(ce.current={key:ge,value:re}),ce.current.value},[f,M]),qe=E?.title??k?.name??(B?"Build":"New game"),De=de(()=>dg(A,w,Be,y),[A,w,Be,y]),$e=de(()=>A.filter(re=>!re.
buildSession&&re.id!==y),[A,y]);return I(()=>{if(!e)return;let re=o(ge=>{if(!(ge.ctrlKey||ge.metaKey)||ge.altKey||ge.shiftKey||!/^[1-9]$/.test(ge.key))return;let Te=De[Number(ge.key)-1];Te&&(ge.preventDefault(),
j(Te.key))},"onKey");return window.addEventListener("keydown",re),()=>window.removeEventListener("keydown",re)},[De,e]),{builds:Ie,composerKey:ye,discard:$,draftOptions:le,draftPick:Y,elsewhere:P,entries:De,
fresh:q,game:E,inlinePlayer:te,library:$e,opening:H,pendingItem:k,refuseWhileUpdating:oe,select:j,selected:y,send:pe,setDraftPick:Z,shownChat:F,shownStored:ue,startGame:V,startingGame:Q,startOver:J,stopEditing:se,
stored:M,title:qe,unreadable:S,waitingForSelection:B}}o(e0,"useBuildConversation");function t0({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=bx(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Tp(f.canvasWidth),x=((Number(f.y)||0)+
1)*8-f.canvasHeight;dr(u,Wr(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:x*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(t0,"SceneCanvas");function n0({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(n0,"CoverInGame");function r0({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(r0,"HintBar");function pu({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(pu,"NoteBar");var xn={width:160,height:144};function o0({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=L(null),{asset:d}=_t(e.path,e.version),p=Io(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return fe(()=>{let f=c.current,g=f?.getContext?.("2d");if(g&&(f.width=xn.width*l,f.height=xn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height),p&&g.drawImage(p,0,0,xn.width,xn.height,
0,0,xn.width*l,xn.height*l),n&&i)){let b=Math.floor((xn.width-u)/2),x=Math.floor((xn.height-h)/2);dr(g,Wr(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(o0,"OnBackground");function HC({background:e,on:t,onPick:n}){let[r,s]=fr();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Vp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(HC,"BackgroundChoice");function s0({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(HC,{background:r,on:r===t,onPick:n},r.key))]})}o(s0,"BackgroundStrip");var YC=[["½×",.5],["1×",1],["2×",2]];function QC({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(QC,"Scrubber");function i0({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(QC,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:YC.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(i0,"PlaybackBar");var VC={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function a0(e,t){let n=L(e);n.current=e,I(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=VC[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(a0,"usePopupKeys");var l0=[1,2,3,4,6,8,12,16],Ji=o(e=>l0.find(t=>t>e)??16,"zoomIn"),Xi=o(e=>[...l0].reverse().find(t=>t<e)??1,"zoomOut");function c0(e){let[t,n]=N({width:0,height:0});return fe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Nt(s,r)},[]),t}o(c0,"useBoxSize");function d0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(d0,"fitScale");function p0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(kb,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(p0,"ImageStage");function JC({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Xi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(Ji(e)),"onClick"),type:"button",children:"+"})]})}o(JC,"ZoomControl");function u0({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=L(null);return I(
()=>{let u=l.current;if(!u||!d)return;let h=o(f=>{f.preventDefault(),i(f.deltaY<0?Ji(s):Xi(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(JC,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}o(u0,"StageViewport");function m0(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(m0,"isCurr\
ent");var Wn="On a background";function lc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(lc,"Segment");function f0({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Ps(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[f,g]=N(()=>({last:h,paths:new Set}));h&&f.last!==h&&g({last:h,paths:new Set(f.paths).add(h.path)});let b=de(()=>ux(e,e[t],u,f.paths),[e,t,u,f.paths]),x=b.flatMap(
([,Ae])=>Ae),[y,A]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(Ae=>Ae.key===y.key)??x.find(Ae=>Ae.path===y.path)??null,v=y.path,{state:C,asset:E}=_t(v,f.paths.
has(v)?null:y.version),k=Io(E?.dataUrl,E),K=s?.lastCompleteAt??0,S=Xl(v,K),R=S?.kind??(E?.sprite?"sprite":E?.kind)??"image",B=R==="sprite"?S?.sprite??null:null,j=de(()=>Ql(Bl(B)),[B]),P=S?.scenes??[],
M=x.filter(Ae=>Ae.kind==="background"),_=R==="sprite"?["Alone",...B&&M.length?[Wn]:[],...P.length?["In game"]:[]]:R==="cover"?["Image","In game"]:R==="background"?["Image",...P.length?["In game"]:[]]:
[],[T,G]=N(null),z=_.includes(T)?T:_[0]??"Image",[q,Y]=N(null),[Z,le]=N(null),[Q,H]=N(0),[te,oe]=N(!0),[V,$]=N(1),[ue,F]=N("fit"),[ne,ae]=N(null),[ye,we]=N(0),Ie=L(null),pe=L(null),J=L(null),se=c0(J),
ce=j[q]??j.find(Ae=>Ae.name===y.state)??j[mx(j)]??null,Be=Vl(ce),qe=Be.includes(Z)?Z:Be[0]??"",De=Os(ce,qe),$e=De?.frames??[],re=$e.length?Q%$e.length:0,ge=(z==="Alone"||z===Wn)&&$e.length>1,Te=z==="A\
lone"&&$e.length>1,Oe=S?.palette?.colors??null,ze=M.find(Ae=>Ae.key===ne)??M[0]??null,me=P[ye]??P[0]??null,Ge=s?.assetChange?.path===v,Re=!!c,an=m0(E,S)&&(Re||!!(d&&pp(s))),St=w?.name??E?.name??xt(v),
Qe=B?.name||St,ve=R==="sprite"?[Qe,j.length>1?ce?.name:""].filter(Boolean).join(" "):St;I(()=>{G(null),F("fit"),H(0),Y(null),we(0),oe(!0)},[v,y.version]),I(()=>H(0),[q,qe]),I(()=>{if(!ge||!te)return;let Ae=setInterval(
()=>H(ln=>(ln+1)%$e.length),Rs(B?.animSpeed)/V);return()=>clearInterval(Ae)},[ge,te,$e.length,B?.animSpeed,V]),fe(()=>{let Ae=r??document.activeElement,ln=Ie.current;return ln?.focus({preventScroll:!0}),
()=>{let si=document.activeElement;Ae?.isConnected&&(ln?.contains(si)||si===document.body)&&Ae.focus({preventScroll:!0})}},[r]);let at=[k?.naturalWidth??0,k?.naturalHeight??0,48];z===Wn?at=[xn.width,xn.
height,48]:z==="In game"&&me?at=[(Number(me.width)||20)*8,(Number(me.height)||18)*8,48]:De&&(at=[B.canvasWidth,B.canvasHeight,140]);let yt=ue==="fit"?d0(se,...at):ue,tn=z!=="In game"||R!=="cover",Ea=o(
Ae=>{G(Ae),F("fit")},"showView"),ri=o(Ae=>A({key:Ae.key,path:Ae.path,version:Ae.version}),"pick"),oi=o(Ae=>ri(x[(x.indexOf(w)+Ae+x.length)%x.length]),"stepPiece"),mo=o(Ae=>{oe(!1),H((re+Ae+$e.length)%
$e.length)},"stepFrame"),Ar=x.length>1&&w;a0({background:_.includes(Wn)?()=>Ea(z===Wn?"Alone":Wn):null,close:p,note:an?()=>pe.current?.focus():null,piece:Ar?oi:null,play:ge?()=>oe(Ae=>!Ae):null,side:Te?
mo:Ar?oi:null,zoom:tn?Ae=>F(Ae>0?Ji(yt):Xi(yt)):null},pe);let Cn;C==="loading"||!k&&C!=="none"?Cn=a("span",{className:"cs-b-th lg loading"}):k?z===Wn?Cn=a(o0,{animation:De,background:ze,colors:Oe,image:k,
scale:yt,sprite:B,tiles:$e[re]}):z==="In game"&&R==="cover"?Cn=a(n0,{game:i,image:k}):z==="In game"&&me?Cn=a(t0,{highlight:B?.id??null,refresh:K,scale:yt,scene:me}):De?Cn=a(Gs,{colors:Oe,flip:De.flip,
image:k,scale:yt,sprite:B,tiles:$e[re]}):Cn=a(p0,{image:k,scale:yt}):Cn=a("p",{className:"cs-small",children:"This picture could not be loaded."});let fo=null;z==="In game"&&R!=="cover"&&P.length>1?fo=
a(lc,{labels:P.map(Ae=>Ae.name),onPick:we,value:P.indexOf(me)}):z!=="In game"&&Be.length>1&&(fo=a(lc,{labels:Be,onPick:o(Ae=>le(Be[Ae]),"onPick"),value:Be.indexOf(qe)}));let Ne=z!=="In game"&&j.length>
1?a(lc,{className:"cs-v-states",labels:j.map(Ae=>Ae.name||Qe),onPick:Y,value:j.indexOf(ce)}):null,rt=o(Ae=>{let{[v]:ln,...si}=l;return c(Ae?{...si,[v]:{name:St,text:Ae}}:si),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:p,children:m("div",{"aria-label":ve,"aria-modal":"true",className:"cs-v",onClick:o(Ae=>Ae.stopPropagation(),"onClick"),ref:Ie,role:"dialog",tabIndex:-1,children:[m("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:R==="sprite"?`Sprites / ${Qe}`:fx(R)??Rl[R]??"Image"}),a("h2",{className:"cs-v-name",title:v,children:ve}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(D,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(hx,{notes:l,onPick:ri,sections:b,
selected:w,sprite:B&&j.length?{colors:Oe,direction:qe,image:k,info:B,onState:Y,stateIndex:j.indexOf(ce),states:j}:null}),m("div",{className:"cs-v-main",children:[_.length>1||fo||Ne?m("div",{className:"\
cs-v-views",children:[_.length>1?a(lc,{labels:_,onPick:o(Ae=>Ea(_[Ae]),"onPick"),value:_.indexOf(z)}):null,Ne,a("span",{className:"cs-grow"}),fo]}):null,a(u0,{dark:z===Wn,frameTag:Te?`Frame ${re+1} / ${$e.
length}`:null,onStep:Ar?oi:null,scale:yt,setZoom:F,stageRef:J,working:Ge,zoomable:tn,children:Cn}),z===Wn?a(s0,{backgrounds:M,onPick:o(Ae=>ae(Ae.key),"onPick"),picked:ze}):null,Te?a(i0,{frame:re,frames:$e.
length,onFrame:o(Ae=>{oe(!1),H(Ae)},"onFrame"),onPlaying:oe,onSpeed:$,onStep:mo,playing:te,speed:V}):null,Re?a(pu,{action:"Save note",disabled:!an,initial:l[v]?.text??"",inputRef:pe,onSubmit:rt,placeholder:"\
Note on this piece"},v):a(pu,{action:"Send",disabled:!an,inputRef:pe,onSubmit:o(Ae=>!!Ae&&d(Ae,Ae,[{path:v,name:E?.name??xt(v)}]),"onSubmit"),placeholder:"Ask for a change"},v),a(r0,{hints:[Ar?["↑ ↓",
"Pieces"]:null,Te?["← →","Frames"]:Ar?["← →","Pieces"]:null,ge?["Space","Play"]:null,tn?["+ −","Zoom"]:null,_.includes(Wn)?["B","Background"]:null,an?["N",Re?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}o(f0,"AssetPopup");function h0({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:h,playerVisit:f,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=ie(fs),[A,w]=ox(e),[v,C]=N(null),[E,k]=N(null),K=e0({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:i,playerVisit:f,
selection:r,unavailable:u}),{builds:S,composerKey:R,discard:B,draftOptions:j,draftPick:P,elsewhere:M,entries:_,fresh:T,game:G,inlinePlayer:{onClosePlayer:z,onFrame:q,onPlay:Y,playerOpen:Z},library:le,
opening:Q,pendingItem:H,refuseWhileUpdating:te,select:oe,selected:V,send:$,setDraftPick:ue,shownChat:F,shownStored:ne,startGame:ae,startingGame:ye,startOver:we,stopEditing:Ie,stored:pe,title:J,unreadable:se,
waitingForSelection:ce}=K,[Be,qe]=N(null);I(()=>qe(null),[ne,G?.id]);let De=o((Qe,ve,at,yt)=>$(Qe,at??[],ve??Qe,yt),"sendFromTurn"),$e=a(pg,{entries:_,library:le,onRequestSeen:o(()=>k(null),"onRequest\
Seen"),request:E,onDiscard:o(Qe=>B(Qe),"onDiscard"),onOpenChat:_n,onSelect:oe,onStop:Ie,selected:V,title:J}),re=Gx({chat:F,ctx:e,game:G,hardwareOn:g,onLibraryChanged:h,onPlay:Y,pending:H,playing:Z,send:o(
Qe=>$(Qe),"send")}),ge=mb(e,!M&&b&&!x?G:null,ne,F?.busy),Te=V==="new"?a("header",{className:"cs-b-head",children:$e}):m("header",{className:"cs-b-head",children:[$e,ge.header,re?re.track:a(og,{builds:S,
chat:F,game:G}),re?null:a("span",{className:"cs-grow"}),G&&!M?a(Rr,{name:"build.gameActions",props:{ctx:e,game:G,busy:!!(x||F?.busy)}}):null,G&&!M?a(sg,{builds:S,busy:!!(F?.busy||F?.opening||F?.missing||
F?.failure||ye||x),game:G,stored:ne,onRestore:o((Qe,ve,at)=>!te()&&ng(G.id,Qe,ve,at,(yt,tn)=>$(yt,[],tn,{mustLand:!0}),h),"onRestore"),onShow:o(Qe=>C({key:Qe,stored:ne}),"onShow")},G.id):null,H&&!F?.busy?
a(U,{onClick:o(()=>{B(H)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Oe=F?.runtime&&F.busy?F.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered):null,ze=a(
"div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Q?"Opening the conversation…":`Tell ${Se} what to make or change in ${J}.`}),Q?a("di\
v",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),me=p||(se?"Could not read the selected game.":null),Ge=me?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:me},"library-error"):null,Re;ce?Re=me?null:a("div",{className:"cs-b-empty",children:a(et,{quiet:!0,children:"Reading your games…"})}):M?Re=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):F?.missing?Re=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(U,{disabled:ye,
onClick:we,size:"sm",children:"Start a new conversation"}):null]}):F?.failure?Re=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${F.failure}`}),
a(U,{onClick:o(()=>{Ni(ne)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!F?.items?.length||F.unsettled)&&!F?.busy?Re=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-\
b-col",children:[ze,ge.inline,(Z||zn(G))&&!Q?a("div",{className:"cs-b-her",children:Z?a(zs,{ctx:e,game:G,onSend:De,note:null,onClose:z,onFrame:q,stored:ne},`player:${G.id}`):a(Fo,{game:G,onPlay:Y,state:"\
ready"})}):null]})}):Re=a(Jy,{chat:F,contributions:ge.inline,ctx:e,empty:ze,game:G,onClosePlayer:z,onFrame:q,onPlay:Y,onSend:De,focusTurn:v?.stored===ne?v:null,onFocusHandled:C,playerOpen:Z,stored:ne},
ne??"none");let En=!ce&&a(Eb,{busy:!!F?.busy,game:G,disabled:!!(!b||x||ye||M||F?.opening||F?.missing||F?.failure||!T&&!F?.runtime),onSend:$,onStop:o(()=>{cp(ne)},"onStop"),picker:M||F?.missing?null:T?
a(jp,{ctx:e,disabled:ye||x,onPick:ue,options:j,pick:P}):ne?a(Ib,{chat:F,ctx:e,disabled:!F?.runtime,stored:ne}):null,placeholder:x?"hermretro is updating. You can send again in a moment.":ye?"Starting \
the conversation…":F?.busy?`Reply to ${Se}…`:re?.placeholder??`Tell ${Se} what to change in ${J}…`,status:F?a(Ey,{chat:{...F,stored:ne},onStop:o(()=>{cp(ne)},"onStop")}):null,ask:Oe&&ne?a(Sy,{item:Oe,
stored:ne},Oe.requestId??"prompt"):re?.ask??null,review:re?.review??null,stored:ne,ctx:e,conversation:pe},`composer:${R}`),an=V==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(Cr,{id:"\
platformer"},"level"),Te,Ge,a(Ha,{ctx:e,draftFocus:t,onStart:ae,modelReady:!!P.model,updating:x,picker:a(jp,{ctx:e,onPick:ue,options:j,pick:P,up:!1})},"new"),a(mg,{entries:_,onAll:o(Qe=>k(ve=>({view:Qe,
seq:(ve?.seq??0)+1})),"onAll"),onSelect:oe,others:le},"shelf")]}):m("div",{className:"cs-b-chat",children:[Te,Ge,m("div",{className:"cs-b-body",children:[...re?[m("div",{className:"cs-b-plan",children:[
m("div",{className:"cs-b-plan-main",children:[a(Ds.Provider,{value:re.view,children:a(Ll.Provider,{value:re.quiet,children:Re})},"body"),En]},"main"),re.sheet]},"plan")]:[Re,En],Be?a(f0,{...Be,chat:F,
game:G,notes:re?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:re?.onNotes,onSend:ne?(...Qe)=>tg(ne,...Qe):null},"popup"):null]})]}),St=V!=="new"&&F&&y?.stored===ne?a(px,{chat:F,onWidth:w,picked:y,stored:ne,
width:A},`helper:${ne}:${y.key}`):null;return a(Yt.Provider,{value:Ay(G,F?.items??[]),children:a(Xr.Provider,{value:qe,children:m("div",{className:"cs-b","data-helper":St?"true":void 0,style:St?sx(A):
void 0,children:[an,St]})})})}o(h0,"BuildPage");async function XC(e){if(It())throw new Error(mn);let{data:t}=await Ut(Ra,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(XC,"createStudioProf\
ile");var uu=null;function mu(e){return uu??=XC(e).finally(()=>{uu=null}),uu}o(mu,"createStudioProfileOnce");var dc=[W,"install"],Zi="installStartPending",g0="start_admitted",ZC=6e4,eK=new Set(["idle","running","done","failed","cancelled","interrupted"]),wn="The install status could not be confirmed.",tK="Th\
e game tools are being installed.";function Ws(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&eK.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ws,"confirmedInstall");function yn(e){return e.storage.get(Zi,null)}o(yn,"pendingStart");function x0(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(x0,"validAdmission");function ro(e,t){return x0(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(ro,"sameAdmission");function fu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(fu,"installBusy");async function b0(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ut(Xn,s,3e4);if(Ws(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=xe(s);n={error:i,unsupported:l}}let r=e.getQueryData(dc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||wn}}o(b0,"fetchInstall");function cc(e,t){return e&&t?.ok===!0&&ro(e.admission,t.expired_admission)}o(cc,"expired");function hu({ctx:e,
enabled:t,polling:n}){let r=je(),s=L(!1),[i,l]=N(null),c=yn(e),d=ke({queryKey:dc,queryFn:o(()=>b0(r,yn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let v=w?.state?w.state.data:w;return yn(e)||v?.ok===
!1||fu(v)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ws(d.data),u=fu(d.data),h=c&&!cc(c,d.data),f=i===!0||!!h&&ro(i,c.admission),g=d.isError?xe(d.error).message:d.data?.error,b=h&&(c.error||
wn)||!p&&(g||d.data&&wn)||null,x=!h&&!u&&p;return I(()=>{cc(c,d.data)&&ro(c.admission,yn(e)?.admission)&&e.storage.set(Zi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
yn(e)||It())return null;s.current=!0,l(!0);let w=null;try{let{data:v}=await Ut(Xn,{action:"prepare_start"},3e4);if(v?.ok!==!0||!x0(v.admission))return{ok:!1,error:v?.error||wn};if(yn(e)||It())return null;
if(e.storage.set(Zi,{admission:v.admission}),!ro(v.admission,yn(e)?.admission))return{ok:!1,error:wn};w=v.admission}catch(v){return{ok:!1,error:xe(v).message||wn}}finally{s.current=!1,l(w)}try{let v;try{
v=(await Ut(Xn,{action:g0,admission:w},ZC)).data}catch(k){v={error:xe(k).message}}let C=ro(w,v?.admission)&&Ws(v,!0),E=v?.ok===!1&&(ro(w,v.admission)&&typeof v.code=="string"&&!!v.code&&v.code!=="UNAV\
AILABLE"||v.error===`Unknown action '${g0}'.`);if(!ro(w,yn(e)?.admission))return null;if(C){if(await r.cancelQueries({queryKey:dc}),!ro(w,yn(e)?.admission))return null;r.setQueryData(dc,v)}if(C||E)e.storage.
set(Zi,null);else{let k=v?.error||wn;e.storage.set(Zi,{admission:w,error:k}),v={...v,ok:!1,code:"UNAVAILABLE",error:k}}return d.refetch?.(),v}finally{l(v=>v===w?null:v)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let w=yn(e),v=await b0(r,w),C=yn(e);return s.current||fu(v)?tK:w&&!cc(w,v)||C&&!cc(C,v)?C?.error||w?.error||wn:Ws(v)?null:v.error},"confirmIdle"),updateBlock:b||(p?null:wn)}}o(
hu,"useInstall");function nK(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(nK,"nodeState");var y0=["firmware","devmode","devicecli","hardware"],rK=["profile","toolchain",...y0],oK={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},qs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ea(e){let[t,n]=N(()=>({...Ye(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ke(e,"setup",l),l}),"update")]}o(ea,"useSetupMemory");function sK(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?
"todo":"done"}o(sK,"toolchainState");function ta({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio?"done":"todo":"wa\
iting",toolchain:s?nK(s.node).ok?sK(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state==="bundled"?"done":i.state===
"unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return rK.map(c=>({id:c,title:oK[c],hardware:y0.includes(c),manual:c in qs,state:l[c],complete:l[c]==="d\
one"}))}o(ta,"computeSteps");var na={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware tools"};function gu({step:e}){return m("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${na[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(U,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(ts),"onClick"),children:"Repair"})]})}o(gu,"RepairBanner");var w0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var v0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var ra="Restart Hermes to load the updated plugin.";function iK(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(iK,"requireAnswer");function Ot({owner:e,route:t,revision:n}){return e===_e()&&Bn(e,t,n)}o(Ot,"bindingCurrent");function oo(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(oo,"repairable");async function k0(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Ot(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await O.requestProfile(s,t,n,r):await O.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(k0,"readAt");async function ft(e,t,n,r){
return iK(await k0(e,t,n,r))}o(ft,"requestAt");async function $s(e){return!!(await ft(e,Rt,{sync:!1,restart_only:!0})).restart_needed}o($s,"restartNeeded");async function oa(e){let t=gt.get(),n={owner:e,
revision:t,route:null},r;try{if(r=await ft(n,Vn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!xe(c).notLoaded)throw c}let i=((typeof O.profileRoutes=="func\
tion"?await O.profileRoutes():[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Ze(d)===Ee)-+(Ze(c)===Ee)),l=!1;for(let c of i){if(r&&Ze(c)!==Ee)continue;let d={
owner:e,revision:t,route:c},p;try{p=await ft(d,Vn)}catch(u){if(xe(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&
Ze(c)===Ee};l||=p.session===r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Ze(d)===Ee),null,...i.filter(d=>Ze(d)!==Ee)]){let d={owner:e,revision:t,route:c};try{let p=await ft(
d,Rt,{sync:!1});if(p.plugin?.id==="hermretro"){let u=Ze(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));
return{...d,activationRoute:h,data:{state:"legacy",status:p}}}}catch(p){if(!xe(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(oa,"readFirstRun");async function A0(e,t=!1){
let n=await oa(_e());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await k0(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r}o(A0,"studioModels");var jo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},aK={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function S0(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(S0,"componentState");var E0={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function bu(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,h)=>u+(h[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>jo[p.id]).join(" + "),detail:vt(l)+(c?" / "+vt(c):"")+(d?" · "+vt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=E0[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+jo[r.id]}}o(bu,"instal\
lActivity");function lK(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(lK,"statusLabel");function xu({flow:e,onBuild:t}){
let[n,r]=N(!1),[s,i]=N(!1),[l,c]=N(""),d=L(null),{data:p,progress:u,retry:h}=e,f=Object.keys(jo).find(k=>S0(u,k)==="failed"),g=bu(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=lK(e,f,b,g);I(()=>{if(!n)return;let k=o(K=>{d.current?.contains(K.target)||r(!1)},"close");return document.addEventListener("pointerdown",
k),()=>document.removeEventListener("pointerdown",k)},[n]);let A=o(async k=>{i(!0),c("");try{await k(),e.reload()}catch(K){c(K.message)}finally{i(!1)}},"act"),w=o((k,K,S=!1)=>a("button",{type:"button",
disabled:s||S,onClick:o(()=>{A(K)},"onClick"),children:k},k),"action"),v=u?.state==="cancelled",C=f&&u.run.components[f].error,E=l||e.error||h&&(C||!v&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:o(k=>{k.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
m("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[a(D,{name:x||h?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(jo).map(([k,K])=>{let S=S0(u,k);return m("div",{children:[K,a("span",{"data-state":S,children:S==="running"&&E0[u.run?.
components?.[k]?.activity?.stage]||aK[S]})]},k)}),E&&a("p",{role:"alert",children:E}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):h?w(f&&!v?"Retry "+jo[f]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&w("Pause",e.cancel,!!u.cancel_requested_at),oo(p)&&w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(xu,
"InstallStatus");var pc=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],so="update",vn="updatePending",cK=3e5;function sn(e,t,n,r){return e.route?O.requestProfile(
e.route,t,n,r):O.request(t,n,r)}o(sn,"requestOn");async function yu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=O.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return null;let s=(await O.profileRoutes().catch(()=>[])??[]).find(i=>Ze(i)===t);return s?{route:s,profile:t}:
null}o(yu,"installTarget");async function uc(e=!1){let t=_e(),n=pt();if(n)return{route:n.route,profile:Ee,owner:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await O.profileRoutes()??[]).find(i=>Ze(i)===Ee&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ee,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(uc,"studioReloadTarget");var dK=new Set(["starting","working","waiting","streaming"]);async function kn(e){
if(!e)return[];let t=await sn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>dK.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(kn,"busyChats");function Hs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Hs,"busySentence");function C0(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}o(C0,"pluginRow");async function mc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(mc,"refreshDesktopHalf");async function pK(e){if(e.owner&&e.owner!==_e())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof O.profileRoutes!="function")return!1;
let i=Ze(t)??e.profile??s.profile;if(t=(await O.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Ze(c)===i),!t||s!==_e())return!1}let n=o(s=>O.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(pK,"reloadStudio");async function K0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ee&&e.profile!==Ee){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await sn(e,Ra,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await pK(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(K0,"loadIntoStudio");async function fc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await sn(e,"plugins.manage",{action:"update",name:W,...n},cK)}catch(w){let v=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:v}):{kind:"partial",error:`Hermes's answer was lost (${v}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await K0({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await mc()}}o(fc,"runUpdate");async function hc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await K0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await mc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(hc,"runReload");async function uK(e){let{status:t}=e.data,n=Ze(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ee)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(ra);let s={profile:n,route:r},i=await hc({install:null,studio:s,busy:o(()=>kn(s),"busy"),loadedNow:o(()=>{if(!Ot(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await ft({...e,route:r},Xn,{action:"status"});return Ws(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:wn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Hs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
ra)}o(uK,"activate");function N0({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await uK(e),Ot(e)&&t()}catch(c){Ot(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>O.navigate(ns),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(N0,"LegacyGateway");function B0({options:e,catalog:t,save:n,refresh:r,manage:s,settings:i,busy:l,saving:c,saved:d}){let[p,u]=N(d?.provider?d:null),h=Qd(t?.providers??[],p?.provider??t?.provider),f=e.includes(h)?h:null,g=p?
f:f??e[0],b=f?.models.includes(t?.model)?t.model:g?.models[0],x=p?g?.models.includes(p.model)?p.model:"":b,y=g?.capabilities?.[x],A=!x||Hr(y)?[]:Yr(y),w=p?.effort??"",v=x&&(!w||A.some(([k])=>k===w)),C=o(
()=>{if(!v)return;let k={provider:g.slug,model:x,...w?{effort:w}:{}};u(k),n(k)},"submit"),E=o(k=>{let K=e.find(S=>S.slug===k);u({provider:k,model:K.models[0]})},"chooseProvider");return m("fieldset",{
disabled:c,children:[e.length?m(Ve,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:g?.slug??"",onChange:k=>E(k.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(k=>a("option",{value:k.slug,children:k.name||k.slug},k.slug))]})]}),g&&m("label",{className:"cs-fr-field",children:["Default model",m("select",{value:x,onChange:k=>u(
{provider:g.slug,model:k.target.value}),children:[!x&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(k=>a("option",{value:k,children:_s(k)},k))]})]}),!!x&&(!!A.length||!v)&&
m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...A].map(([k,K])=>a("button",{"ari\
a-pressed":k===w,onClick:()=>u({provider:g.slug,model:x,effort:k}),children:K},k))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),m("div",{className:"cs-fr-actions",children:[
a("button",{onClick:s,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!v,onClick:C,children:"Use for new games"})]})]})}o(B0,"ProviderDefaults");function Ys({ctx:e,binding:t,request:n,selectModel:r,onDone:s}){let[i,l]=N(null),[c,d]=N(!1),[p,u]=N(!1),[h,f]=N(!1),[g,b]=N(""),x=je(),y=L(0),A=t.data.session,w=!n,v=t.data.studio_route,C=o(async k=>{
let K=++y.current;d(!0),b("");try{if(n&&await $s(t)){K===y.current&&f(!0);return}if(!v&&!k)return;let S=await A0(A,k);if(K!==y.current||!Ot(t))return;l(S),k&&x.invalidateQueries({queryKey:[W,"models",
t.route?.connectionId??jt()]})}catch(S){K===y.current&&(l(null),b(S.message))}finally{K===y.current&&d(!1)}},"load");I(()=>(C(!1),()=>{y.current++}),[A,v]);let E=o(async k=>{if(!Ot(t))return;let K=++y.
current;u(!0),b("");try{if(r?.(k),k&&Lp(e,k),n&&await n("finish_models",{session:A,operation:t.data.operation,snapshot:t.data.snapshot}),K!==y.current||!Ot(t))return;s()}catch(S){K===y.current&&(S.code===
"UNKNOWN_ACTION"?f(!0):b(S.message))}finally{K===y.current&&(u(!1),d(!1))}},"save");return h?a("p",{role:"alert",children:ra}):m("section",{className:"cs-fr-providers",onKeyDown:k=>{k.key!=="Escape"&&
k.key!=="Tab"&&k.stopPropagation()},children:[a("h2",{children:"Model defaults"}),g&&a("p",{role:"alert",children:g}),c&&a("p",{role:"status",children:"Checking models…"}),a(B0,{saved:Gp(e),saving:p,
options:Is(i),catalog:i,busy:c,save:E,settings:w,refresh:()=>C(!0),manage:()=>O.navigate(Er("accounts",void 0,t.route?.connectionId??jt()))})]})}o(Ys,"ProviderPicker");var Uo=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
border-bottom:1px solid var(--ui-stroke-secondary);margin-bottom:10px}.cs-fr-spec,.cs-fr-actions,.cs-fr-model,.cs-fr-list-head,.cs-fr-progress{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.\
cs-fr-spec{
justify-content:space-between}.cs-fr-spec span,:is(.cs-fr,.cs-fr-providers) small,.cs-fr-list-head span{font-size:11px;color:var(--ui-text-secondary)}:is(.cs-fr,.cs-fr-providers) :is(button,select,inp\
ut){
font:inherit;color:var(--ui-text-primary);background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:3px}:is(.cs-fr,.cs-fr-providers) button{cursor:pointer;padding:7px\

12px;font-weight:650}:is(.cs-fr,.cs-fr-providers) button:disabled{opacity:.52;cursor:default}:is(.cs-fr,.cs-fr-providers) button.cs-fr-primary{background:var(--ui-accent);color:var(--ui-bg-editor)}:is\
(.cs-fr,
.cs-fr-providers) :is(button,select,input):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-fr-providers{min-width:0}.cs-maintenance .cs-fr-providers{margin-block:14px}:is(.cs-f\
r,
.cs-fr-providers) select{max-width:100%;font-size:12px}:is(.cs-fr,.cs-fr-providers) input{margin-top:8px;width:100%;padding:5px}.cs-fr-providers fieldset{padding:0;border:0;margin:0;min-width:0}.cs-fr\
-providers
.cs-fr-field{display:grid;gap:6px;margin-block:15px;font-weight:600}.cs-fr-providers .cs-fr-field select{width:100%;font-size:14px;padding:10px}.cs-fr-efforts{display:flex;gap:4px;flex-wrap:wrap}.cs-f\
r-providers
.cs-fr-efforts button{padding:8px;flex:auto;font-size:12px}.cs-fr-efforts button[aria-pressed=true]{color:var(--ui-accent);border-color:var(--ui-accent)}.cs-fr-providers .cs-fr-actions{margin-top:14px\
}
.cs-fr-providers .cs-fr-actions .cs-fr-primary{flex:1;min-height:38px}.cs-opt-body:has(.cs-fr-providers) .cs-opt-list:empty{display:none}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary)\
;
padding-top:12px}.cs-fr-progress div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px monospace}.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr[\
data-scene=checking]{
align-items:center;justify-content:center}@container (max-width:520px){.cs-fr-columns{grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{paddi\
ng:16px}
.cs-fr-list{max-height:30vh}}`;var mK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],R0={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function fK({manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...mK.
map(([s,i])=>m("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),m("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${vt(e.bytes,
{approx:!0})} download · ${vt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(fK,"Welcome");function wu({flow:e,
ctx:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=bu(p),h=p?.run?.staged?u?.percent??
null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,f=p?.active?.length?p.active:p?.current?[p.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:Uo}),a(et,{quiet:!0,children:R0.checking})]}):m("main",{className:"cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:
void 0,children:[a("style",{children:Uo}),a(Cr,{id:"platformer"}),m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${v0}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:w0,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(fK,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(N0,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Ys,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:R0[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||
e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),oo(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&a("p",{role:"alert",children:s}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&p&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?p.state===
"cancelled"?"Paused":p.error||"Installation paused":u?u.label:f.length?`Installing ${f.map(b=>jo[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.
detail??(h===null?"":`${h}%`)}),a("progress",{max:100,value:h??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):p.state==="running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(wu,
"FirstRunScreen");var hK=new Set(["failed","cancelled","interrupted"]),M0="Restart Hermes to finish.",Qs=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),gK={state:"checking"},io=null;function Vs(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Vs,"canDraft");function gc(e,t){let n=!!(Vs(
e)&&e.studio_route&&e.build_ready&&!Qs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}o(gc,"buildAccess");function bc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}o(bc,"sameOperation");function bK(e,t,n){if(Qs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}o(bK,"nextDelay");function vu(e){let t=ie(O.state.gateway),n=ie(gt),r=ie(is),s=ie(_a),i=L(null),[l,c]=N(null),d=L(null),[p,u]=N(null),[h,f]=N(0),g=Me(()=>f(P=>P+1),[]),b=Me(async(P,M={},_)=>{let T=i.
current;if(!T||T.owner!==r)throw new Error("Reconnect to the current studio.");let{session:G,operation:z,snapshot:q}=T.data;if(P==="maintain"&&(!T.data.studio_route||!T.data.completed||(await kn(T)).length))
throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return ft(T,Vn,{session:G,operation:z,snapshot:q,...M,action:P},_)},[r]),x=Me(async()=>{if(i.current?.owner!==r)throw new Error(
"Reconnect to the current studio.");return $s(i.current)},[r]),y=L(null),A=L(null),w=L(null),v=L({}),C=L(null),E=L(null);I(()=>{let P=o(()=>{C.current=E.current},"online"),M=o(()=>{C.current=null},"of\
fline");return window.addEventListener("online",P),window.addEventListener("offline",M),()=>{window.removeEventListener("online",P),window.removeEventListener("offline",M)}},[]),I(()=>{let P=!0,M,_,T=!1,
G=!1,z="",q=o(te=>{if(P){if(te.state==="ready"){let oe=JSON.stringify([r,n,te.arrived??!1,te.data]);if(oe===z)return;z=oe}else z="";u({owner:r,revision:n,tools:s,...te})}},"publish"),Y=o(te=>{P&&(clearTimeout(
M),G=te===3e4||te===yo,M=setTimeout(H,te))},"later"),Z=o(()=>{if(P){if(document.visibilityState==="hidden"){G&&(clearTimeout(M),T=!0);return}T&&(T=!1,Y(0))}},"onVisibility");typeof document<"u"&&document.
addEventListener("visibilitychange",Z);function le(te){io={owner:r,revision:n,data:te,workspace:d.current};let oe=!!(te.session&&y.current===te.session);q({data:te,state:"ready",returning:oe?null:wf(i.
current),arrived:oe}),typeof document<"u"&&document.visibilityState==="hidden"?T=!0:Y(Da(i.current)?yo:3e4)}o(le,"ready");async function Q(te,oe){let $=await b(oe?"verify_build":"verify");if(P){if($?.
studio_route&&Ot(te)&&bc(te.data,$)&&te.data.snapshot===$.snapshot&&!Qs($)){if(!oe&&$.completed&&$.state==="ready"){i.current={...te,data:$},le($);return}if(oe?.state==="running"&&$.build_ready&&$.state===
"installing"){i.current={...te,data:$},q({data:$,state:$.state,progress:oe,...gc($)}),Y(500);return}}Y(0)}}o(Q,"verify");async function H(){G=!1;let te=!1,oe=!1;try{let V=_?{..._,data:await ft(_,Vn)}:
await oa(r);if(!P)return;i.current=V,d.current=Xf(V),Zf({storage:e.storage,workspace:d.current});let $=V.data;if(E.current={installation:$.installation,session:$.session,operation:$.operation},bc(C.current,
$)||(C.current=null),_){let J=_.data;if(V.data.installation===J.installation&&V.data.state===J.state&&V.data.snapshot===J.snapshot&&V.data.studio_route===J.studio_route&&V.data.session===J.session&&V.
data.operation===J.operation){q({state:"error",data:$,...gc($),error:_.problem||"Studio verification could not be confirmed."}),Y(4e3);return}_=null}let ue=$.state;if((ue!=="ready"||!$.studio_route)&&
(io=null),ue==="ready"&&$.studio_route){le($);return}if(["welcome","conflict","legacy","repair_profile"].includes(ue)){q({data:$,state:ue,shown:V}),Y(4e3);return}if(!$.completed&&$.session&&$.provider_decision!==
"legacy"&&(y.current=$.session),ue==="recover"||ue==="installing"&&$.profile_state==="missing"){q({data:$,state:"profile"}),await b("profile"),Y(0);return}if(ue==="verify"||ue==="connect"){if(V.stale){
q({data:$,state:"error",error:M0}),Y(1800);return}q({data:$,state:"connect"}),$.studio_route?(te=!0,await Q(V)):Y(1800);return}if(!["installing","repair"].includes(ue))throw new Error("Reconnect to th\
e updated HermRetro plugin.");ue==="installing"&&$.profile_state==="owned"&&!$.completed&&!$.build_ready&&($.provider_decision==="pending"||Vs($))&&u(J=>J?.owner===r&&J.revision===n&&J.state===ue&&bc(
J.data,$)&&J.data.snapshot===$.snapshot&&J.data.provider_decision===$.provider_decision&&J.data.image_decision===$.image_decision&&!J.buildReady?J:{owner:r,revision:n,state:ue,data:$});let F=(await ft(
V,Xn,{action:"status",progress_only:!0})).install;if(!P)return;if(!F||typeof F.state!="string")throw new Error("The installer could not be reached.");let ne=F.state==="running"||F.elsewhere||F.worker_left,
ae=F.state==="interrupted"&&F.resumable,ye=F.state==="failed"&&F.code==="NETWORK"&&F.retry_network&&bc(C.current,$)&&window.navigator.onLine!==!1,we=$.admitted&&F.run_id===$.operation&&(ae||ye),Ie=ue===
"repair"&&!["cancelled","interrupted"].includes(F.state);if(!ne&&(Ie||we)&&!F.cancel_requested_at&&!$.repair_paused&&A.current!==$.operation){C.current=null,A.current=$.operation;let J=await b("retry_\
install",{automatic:!0});A.current=J.operation??$.operation,Y(0);return}if(!ne&&ue==="installing"&&(!$.admitted||F.run_id!==$.operation)&&(F=(await b("install")).install,!P))return;let pe=!ne&&(hK.has(
F.state)||ue==="repair");if(V.stale&&F.state==="done"&&!ne&&!pe&&!Qs($)){q({data:$,state:"error",error:M0}),Y(1500);return}if(q({data:$,state:"installing",progress:F,retry:pe,...gc($)}),Vs($)&&$.image_decision===
"pending"){oe=!0,await b("skip_image"),Y(0);return}if(Vs($)&&$.studio_route&&$.build_ready===!1&&!Qs($)&&F.state!=="done"&&F.run_id===$.operation&&!F.worker_left&&w.current!==$.operation&&["gbdk","cli"].
every(J=>F.run?.components?.[J]?.state==="done")){await Q(V,F),P&&(w.current=$.operation);return}if(pe){Y(4e3);return}F.state==="done"&&$.studio_route&&!Qs($)&&!ne?(te=!0,await Q(V)):Y(bK($,F,v.current))}catch(V){
if(V.code==="SETUP_CHANGED"||V.code==="INSTALL_IN_PROGRESS")Y(1500);else if(P){io=null,z="";let $=i.current,ue=$?.owner===r&&$.revision===n?$.data:null,F=gc(ue,V.code),ne=!te&&!oe&&ue?.state==="instal\
ling"&&ue.profile_state==="owned"&&ue.provider_decision==="pending";q({state:ne?"installing":"error",error:V.message,data:ue,...F}),te&&(!V.answered||F.buildReady)&&(_={...$,problem:V.message}),(!te||
_)&&Y(4e3)}}}return o(H,"tick"),t==="open"?H():(i.current=null,u(null)),()=>{P=!1,clearTimeout(M),typeof document<"u"&&document.removeEventListener("visibilitychange",Z)}},[t,r,n,s,h,b]);let k=p?.owner===
r&&p.revision===n&&(!p.returning||p.tools===s),K=!p&&io?.owner===r&&io.revision===n,S=k?p:K?{data:io.data,state:"ready"}:gK,R=!k&&p?.state==="ready",B=k?i.current:null,j=K?Da({data:io.data}):R&&!!p.returning;
return{...S,workspace:K?io.workspace:d.current,awaiting:j,reconciling:R,state:t==="open"||S.state==="ready"?S.state:"offline",request:b,reload:g,restartNeeded:x,binding:B,selectModel:o(P=>c({owner:r,session:S.
data.session,pick:P}),"selectModel"),setupModel:l?.owner===r&&l.session===S.data?.session?l.pick:null,read:B?(P,M,_)=>ft(B,P,M,_):null,adopt:o(()=>ft(S.shown,Vn,{action:"adopt",session:S.data.session,
snapshot:S.data.snapshot,adoptable:S.data.adoptable}),"adopt"),cancel:o(async()=>{let P=i.current;if(!P||S.progress?.run_id!==P.data.operation)throw new Error("This install changed.");await ft(P,Xn,{action:"\
cancel",run_id:P.data.operation}),g()},"cancel")}}o(vu,"useFirstRun");function ku(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Sd(e,t,n)}finally{s(!1)}}},"send")}}o(ku,"useSendPrompt");function xK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=ku(e,t,n);return m("div",{className:"cs-actions",children:[m(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(D,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Zo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(xK,"PromptActions");function P0({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(xK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(P0,"PromptBlock");var Au="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function _0({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[qs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(U,{onClick:o(()=>t({[qs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(D,{name:"check",size:14}),"I've done this"]})}o(
_0,"Confirm");function I0({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(kt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(Xt,{ctx:e,href:As.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(_0,{step:t,update:n})]})]})}o(I0,"FirmwareBody");function T0({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(T0,"Keys");function D0({step:e,update:t}){return m("div",{className:"cs-content",children:[a(kt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(T0,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(T0,{keys:["⌘","I"]})]}),a(jr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
D,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(_0,{step:e,update:t})})]})}
o(D0,"DevModeBody");function O0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(kt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(jr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(kt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Rg,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(Xt,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(P0,{ctx:e,chat:r,label:"Install in chat",prompt:Au})]}):a(jr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(O0,"DeviceSoftwareBody");var yK=["Detect the device","Stream","Flash a cartridge","Capture"];function G0({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(kt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:yK.map(n=>a(Bg,{tone:t?"good":"",children:n},n))}),a(jr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>O.navigate(ts),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(D,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(G0,"HardwareBody");var Su="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Eu({status:e,removeTools:t}){let n=je(),[r,s]=N("idle"),i=Xa(),l=o(async()=>{if(It()){
O.notify({kind:"error",message:mn}),s("idle");return}s("working");try{let c=t?await t():(await Ut(ui,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");O.notify({kind:"\
success",message:`Downloaded tools removed (${vt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=xe(c);O.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),Ia(),n.resetQueries({queryKey:wo})}},"remove");return{state:r,updating:i,
ask:o(()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Eu,"useRemoveTools");function L0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Eu(
{status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:Su}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(L0,"RemoveTools");function xc({binding:e}){let t=e?.route?.connectionId??jt(),n=de(()=>({profile:Ee,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!Ot(e)?null:a(vm,{toolset:"image_gen",profile:n},
t)}o(xc,"ImageSettings");function F0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return ft(e,Vn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(F0,"sender");function ao({checks:e=!0}={}){let[t,n]=N(
null),[r,s]=N(""),[i,l]=N(!1),c=ie(O.state.connectionId),d=ie(O.state.profile),p=L(null),u=L(0),h=Me(async()=>{let w=++u.current;try{let v=await oa(_e()),C,E;e&&v.data.completed&&v.data.studio_route&&
(C=await ft(v,Rt,{sync:!1}),E=await ft(v,li)),w===u.current&&(p.current=v,n({first:v.data,data:C,report:E}),s(""))}catch(v){w===u.current&&s(v.message)}},[e]);I(()=>(p.current=null,n(null),h(),()=>{u.
current++}),[h,c,d]);let f=Me((...w)=>F0(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(v){s(v.message)}finally{l(!1)}},"act"),b=Me(()=>$s(p.current),[]),x=Me(()=>ft(p.current,
ui,{},12e4),[]),y=Me((w,v,C)=>ft(p.current,w,v,C),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:f,read:y,act:g,removeTools:x,hold:o(()=>{let w=p.current;return{request:F0(
w),removeTools:o(()=>ft(w,ui,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(ao,"useStudioSetup");var z0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var yc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${z0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${X};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${We};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${X}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${X};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${X};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${X};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var j0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${X}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var wK={firmware:I0,devmode:D0,devicecli:O0,hardware:G0};function Cu({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=ea(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:g,request:b,act:x,
removeTools:y}=ao({ctx:e});I(()=>{n(!1),s(!1)},[h,f]);let A=u.current,w=A?.data.studio_route?ja(A.route,()=>u.current===A&&Ot(A)):void 0,v={data:c?.data,refetch:g},C={data:c?.report},E=(c?.report?.components??
[]).filter(K=>K.detected),k=ta({backend:c?.data?"ok":"checking",status:v,doctor:C,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:yc+j0+Uo}),a("h3",{className:"\
cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...E.map(K=>`${K.label??K.id} ${K.
detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),c?.first.state===
"repair"&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),oo(c?.first)&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},24e4))},"onClick"),
children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(Ys,{ctx:e,binding:A,onDone:o(()=>{n(!1),g()},"onDone")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClic\
k"),children:"Manage model providers"}),a(U,{disabled:p,onClick:o(()=>s(!r),"onClick"),children:"Manage image generation"}),r&&a(xc,{binding:A}),a(L0,{status:v,removeTools:y}),m("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...k.filter(K=>K.hardware).map(K=>m("section",{children:[a("h4",{children:K.title}),a(wK[K.id],{ctx:e,step:K,status:v,update:l,chat:w})]},
K.id))]})]})]})}o(Cu,"SetupSettings");function U0({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await mu(t),O.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(kt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(et,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(et,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(U0,"StudioNeeded");function W0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(W0,"blockRetainedControls");function vK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Id(e)||W0(e)}o(vK,"blockRetainedKeys");function q0({shell:e}){if(!e.preparing)return a(kK,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(Cr,{id:"platformer"}),a(Ha,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(q0,"Build");function kK({shell:e}){let t=de(()=>e.gameList.filter(s=>!Mt(s)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
U0,{status:e.status},"studio-needed");let n=a(h0,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
W0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?vK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(kK,"ConnectedBuild");var sa=new Map,lo=null,AK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Ku(){lo=null;let e=[...sa];sa.clear();
for(let[t,n]of e){Fe(t,s=>n.reduce(Jh,s));let r=Le.get()[t];r&&!r.busy&&r.heldPick&&or(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&bs(t)}}o(Ku,"flushChat\
Events");function SK(e,t){let n=sa.get(e);if(n?n.push(t):sa.set(e,[t]),!AK.has(t.type)){lo&&lo.cancel(),Ku();return}if(!lo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Ku);lo={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Ku,50);lo={cancel:o(()=>clearTimeout(s),"cancel")}}}o(SK,"queueChatEvent");var EK=Kn();
function $0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;Xh();let n=EK(e,()=>{Zh(),lo?.cancel(),lo=null,sa.clear(),Th()});if(t)for(let r of Mh)n.add(t(r,
s=>{if(!n.active())return;let i=Vt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ni(i);return}SK(i,s)}}))}o($0,"watchBuildChats");var H0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var Y0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var Q0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
inline-flex;
font:inherit;font-size:12px;gap:6px;max-width:100%;min-width:0;padding:4px 8px 4px 5px;transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-mp-chip:hover,.cs-b-mp-chip.open{backgro\
und:var(--ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-b-mp-chip.open{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-mp-chip:disabled{cursor:default;opacity:.55}.cs-b-mp-chip.warn{color:var(--ui-yellow)}.cs-b-\
mp-name{
overflow:hidden;text-overflow:ellipsis}.cs-b-mp-dot{color:var(--ui-text-quaternary)}.cs-b-mp-next{border:1px solid color-mix(in srgb,var(--ui-accent) 50%,transparent);border-radius:4px;color:var(--ui-\
accent);
font-size:10px;line-height:15px;padding:0 5px}.cs-b-mp-mark{align-items:center;background:color-mix(in srgb,var(--ui-accent) 22%,var(--ui-bg-quaternary));border-radius:4px;color:var(--ui-text-primary)\
;
display:inline-flex;flex:none;font:800 9px/1 var(--dt-font-sans, inherit);height:16px;justify-content:center;width:16px}.cs-b-logo{align-items:center;background:none;display:inline-flex;justify-conten\
t:center}
.cs-b-logo img{display:block;max-height:100%;max-width:100%;object-fit:contain}.cs-b-logo.plate{background:var(--ui-text-primary);border-radius:4px;padding:2px}.cs-b-mp-pmark{display:inline-flex}.cs-b\
-mp-pmark.cs-b-logo{
height:18px;width:18px}.cs-b-mp-glyph.cs-b-logo{height:14px}.cs-b-mp-bolt{align-items:center;color:var(--ui-yellow);display:inline-flex;flex:none}.cs-b-mp-pop{animation:cs-b-in .14s ease-out;backgroun\
d:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inher\
it;
font-size:12px;padding:0}`;var V0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
-text-primary);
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
gap:4px}`;var J0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
isplay:flex;
flex:none;gap:10px;height:50px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(--u\
i-stroke-secondary);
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
opacity:0;transform:translateY(4px)}}`;var X0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
;display:flex;
flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-hp-edge{bottom:0;cursor:col-resize;left:-4px;position:absolute;top:0;touch-action:none;width:7px;z-index:2}.cs-b-hp-edge::after{b\
ackground:var(--ui-accent);
bottom:0;content:"";left:3px;opacity:0;position:absolute;top:0;transition:opacity .12s;width:2px}.cs-b-hp-edge:hover::after,.cs-b-hp-edge:focus-visible::after,.cs-b-hp-edge[data-dragging]::after{opaci\
ty:1}
.cs-b-hp-edge:focus-visible{outline:none}.cs-b:has(.cs-b-hp-edge[data-dragging]){cursor:col-resize;user-select:none;-webkit-user-select:none}.cs-b-hp-panel-head{align-items:center;border-bottom:1px so\
lid
var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${50}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance:none;\

background:none;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;padding:4px}.cs-b-hp-x:hover{color:var(--ui-text-primary)}.cs-b-hp-panel-body{display:flex;f\
lex:1;
flex-direction:column;gap:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px}.cs-b-hp-task{background:var(--ui-bg-quaternary);border-radius:10px;color:var(--ui-text-secondary);\

font-size:12px;line-height:1.55;overflow-wrap:anywhere;padding:9px 12px;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-b-hp-task b{color:var(--ui-text-tertiary);display:block;font-\
size:10.5px;
font-weight:600;letter-spacing:.04em;margin-bottom:3px;text-transform:uppercase}.cs-b-hp-steps{display:flex;flex-direction:column;gap:2px}.cs-b-hp-panel-foot{align-items:center;border-top:1px solid va\
r(--ui-stroke-tertiary);
color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:10px;padding:10px 16px}@container (max-width: 760px){.cs-b[data-helper]{grid-template-columns:minmax(0,1fr)}.cs-b[data-helper]>.cs-b-cha\
t{
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Z0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
3cqi,28px);
width:100%}.cs-b-new .cs-title{margin:0;text-align:center}.cs-b-new .cs-b-comp{margin:0;max-width:none;width:100%}.cs-b-new .cs-b-comp textarea{max-height:220px;min-height:66px}.cs-b-opts{display:grid\
;
gap:10px;grid-template-columns:1fr 1fr}@container (max-width: 560px){.cs-b-opts{grid-template-columns:1fr}}.cs-b-opt{align-items:flex-start;background:transparent;border:0;box-shadow:inset 0 0 0 1px v\
ar(--ui-stroke-secondary);
color:inherit;cursor:pointer;display:flex;font:inherit;gap:10px;padding:12px 14px;text-align:left}.cs-b-opt:hover{box-shadow:inset 0 0 0 1px var(--ui-stroke-primary, var(--ui-text-tertiary))}.cs-b-opt\
:focus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 8%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-opt-dot{border-radius\
:50%;
box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);flex:none;height:12px;margin-top:3px;width:12px}.cs-b-opt.on .cs-b-opt-dot{background:radial-gradient(var(--ui-accent) 42%,transparent 48%);box-shado\
w:inset
0 0 0 1px var(--ui-accent)}.cs-b-opt b{color:var(--ui-text-primary);display:block;font-size:13.5px;font-weight:600}.cs-b-opt span span{color:var(--ui-text-tertiary);display:block;font-size:12.5px;line\
-height:1.45;
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${X};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var ew=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${We};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var tw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
14px;width:300px}.cs-ip-panel.tabs{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);padding-top:0;width:auto}.cs-ip-sec{display:flex;flex-direction:column;gap:6px}.cs-ip-sh{align-items:cen\
ter;
color:var(--ui-text-quaternary);display:flex;font:700 10px ${X};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
l>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${X};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var nw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var rw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
ap:8px;padding:2px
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var ow=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
ta-settled]:hover,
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
.cs-b-hp-group{transition:none}}`;var sw=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
start;appearance:none;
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${X};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${X}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${X}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${X};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var iw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",aw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${X};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${We};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${X};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${iw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${We};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${iw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var KK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",lw=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${X};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-\
text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${X};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color\
:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${KK};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${X};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>\

i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5px;width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-pm-set,.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only\
-child{
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${We};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var cw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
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
h3{font:400 20px/1.1 ${We};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${We};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${We};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${We};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${We};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function dw({game:e,prompt:t}){if(Mt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ms(n?e.session.storedId:"",t)}o(dw,"coverRequested");var pw={id:"build",label:"Build",
Page:q0,pad:"build",css:[zf,Ff,Z0,J0,sw,Of,aw,tw,rw,H0,Q0,nw,V0,Y0,Gf,Uf,ow,X0,cw,lw,ew,Lf],register:o(e=>{$0(e),eh(e),Rf(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the acti\
ve local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":dw,"games.chatPromptRequested":dw,"emulator.presented":o(e=>_f(e),"emulator.presented"),"games.removed":o(e=>_h(e?.deleted),
"games.removed")}};async function wc(e,t){let n=await e(Xm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(wc,"readGameBuildStatus");function NK({game:e,open:t}){let n=ke({queryKey:[W,"captures",e?.id??null],queryFn:o(()=>Ct(Vm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(jr,{children:Je(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(jr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(NK,"Captures");function vc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===wt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Et,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Rr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Mt(t)?null:a(Ss,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Et,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Et,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(NK,{game:t,
open:p&&i},"caps")]}o(vc,"EmulatorBar");function kc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(U,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(kc,"OverPlayer");var uw=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Ac(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Ac,"rngOf");var ht=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Gt=32;function mw(e){let t=Math.ceil(e.W/Gt)+1,n=Math.ceil((e.H+64)/Gt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Gt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Gt)),p=Math.max(0,Math.floor((l.y+64)/Gt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Gt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(mw,"indexColliders");function Wo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Gt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Gt)),d=Math.max(0,Math.floor((n.y-8+64)/Gt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Gt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(Wo,"near");function Lt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Wo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Wo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)ht(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)ht(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Lt,"physStep");function fw(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Wo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Wo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(fw,"solidAt");var qo=2,hw=1e3/60,BK=150,RK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function MK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/qo),Math.ceil((i.right-n.left)/qo)])}return r}o(MK,"flatSpans");function gw({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",w="",
v="",C=null,E=null,k=null,K=0,S=null,R=null,B=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*qo}px`);let j=o(()=>{C!==null&&l(C),C=null,k=null},"pause"),P=o(Y=>{if(C=null,g()||
B()){j();return}K+=Math.min(100,Y-(k??Y)),k=Y;let Z=0;for(;K>=hw&&Z<4;)y.step(),K-=hw,Z++;Z&&y.render(),C=i(P)},"frame"),M=o(()=>{if(E=null,g())return;let Y={width:e.offsetWidth,height:e.offsetHeight};
if(Y.width<40||Y.height<40){j();return}let Z=Math.ceil(Y.width/qo),le=Math.ceil(Y.height/qo),Q=!!e.querySelector?.('[data-at-flat="arrival"]'),H=MK(e,t),te=JSON.stringify(H),oe=Ya(e,u),V=RK(oe.rgb);if(oe.
css!==v&&e.style.setProperty("--cs-at-bg",oe.css),v=oe.css,!y||y.W!==Z||y.H!==le||A!==te){let $=y;if(y=n(s),y.build(Z,le,{flat:H}),A=te,t.style.width=`${Z*qo}px`,t.style.height=`${le*qo}px`,y.attach(t,
V),B())for(let ue=0;ue<90;ue++)y.step();$&&Object.assign(y,{score:$.score,coinsGot:$.coinsGot}),(Q||$?.arriving)&&(y.arrive(),y.arriving=Q),y.render()}else w!==V&&(y.setPalette(V),y.render());!!y.arriving!==
Q&&(Q&&y.arrive(),y.arriving=Q,y.render()),w=V,!B()&&C===null&&(C=i(P))},"sync"),_=o((Y,Z=!y)=>{g()||E!==null||S||(Z?S=p(()=>{S=null,M()}):E=c(M,Y))},"schedule"),T=o(()=>{S?.(),S=null,E!==null&&d(E),E=
null},"cancelSync"),G=o(()=>{(g()||B())&&j(),!S&&(T(),_(0))},"motionChanged"),z=o(()=>{if(g())j(),e.style.removeProperty("--cs-at-bg"),v="",R?.(),R=null;else if(!R){let Y=h("data-at-flat",()=>_(BK)),Z=x(
()=>_(0));R=o(()=>{Y(),Z()},"unwatchPage")}T(),_(0,!0)},"visibilityChanged"),q=b(z);return f?.addEventListener("change",G),z(),()=>{j(),T(),R?.(),q(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),f?.removeEventListener("change",G)}}o(gw,"runAttract");function xw(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of PK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(xw,"buildSurfaces");function PK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Wo(e,e.sGrid,d))if(ht(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(PK,"standRuns");function TK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Wo(e,e.sGrid,c))if(ht(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(TK,"trimSpan");function Ho(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Ho,"surfaceAt");function gr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let g=Lt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:Ho(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(gr,"simulate");function yw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Lt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(yw,"trail");function Bu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Lt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Ho(e,r.x+10/2,r.y+28)}return null}o(Bu,"landsFrom");var bw=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function ww(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of bw)r(gr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of bw)r(gr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(gr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(gr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(ww,"edgesFor");function Ec(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Ec,"withoutMovers");function vw(e){Ec(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,ww(e,t))})}o(vw,"buildEdges");function kw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Yo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(E=>!d.has(E.id)&&!i.has(E.id)).sort((E,k)=>k.y-E.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((E,k)=>{if(E>=e.gTop-1||k<0||k+2>=e.cols)return!1;for(let K=k;K<k+3;K++)if(!t(K,E)||e.at(K,E)!==0||e.at(K,E-1)!==0||e.at(K,E-2)!==0||e.
at(K,E+1)!==0||K>0&&e.at(K-1,E)!==0&&K===k||e.at(K+1,E)!==0&&K===k+2)return!1;return!0},"tryAt");for(let E of[3,2]){for(let k of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(x(h+E,k)){b={r:h+E,c:k};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let E=A;E<A+3;E++)e.grid[y*e.cols+E]=5;let w={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let v=e.gw;for(let E=Math.
max(0,Math.floor((w.y+64)/Gt));E<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Gt));E++)for(let k=Math.max(0,Math.floor(w.x/Gt));k<=Math.min(v-1,Math.floor((w.x+w.w)/Gt));k++)e.oGrid[E*v+k].push(w);let C={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!TK(e,C)){i.add(u.id);continue}e.surfaces.push(C),Ec(e,()=>{for(let E of e.surfaces)(E===C||Math.abs(E.y-C.y)<160&&E.x1>C.x0-160&&E.x0<C.x1+160)&&e.edges.
set(E.id,ww(e,E))}),l++}return l}o(kw,"connect");function Yo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Yo,"shortest");function Aw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Aw,"firstEdge");function Sw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ht({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ht({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Ec(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let w=yw(e,A.tx,x.y,A.lx);if(!w)continue;let v=[],C=null;for(let R of w)(!C||Math.hypot(R.x-C.x,R.y-C.y)>=30)&&(v.push({x:Math.round(R.x)-6,y:Math.round(R.y)-8}),C=R);let E=v.slice(1,-1).filter(R=>!i(
{x:R.x,y:R.y,w:12,h:16}));if(E.length<3)continue;let k=Math.floor((E.length-Math.min(4,E.length))/2),K={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},S=d(E.slice(k,k+Math.min(4,E.length)),K);if(S){K.coins=
S,e.arcs.push(K);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(x=>x.length);b++){let x=f[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<h;A++){let w=b.l+A*y,v=w+y,C=v-w>=90&&t()<.6?3:2,E=30,k=t()<.25?52:0,K=(C-1)*E,S=w+K/2+t()*Math.max(
0,v-w-K);d(Array.from({length:C},(R,B)=>({x:Math.round(S+(B-(C-1)/2)*E)-6,y:b.y-22-k})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let v of e.surfaces)
b.x+6>=v.l-1&&b.x+6<=v.r+1&&v.y>=b.y+16&&(!y||v.y<y.y)&&(y=v);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ht(A,x))return!0;let w={...A,vy:-6.6};for(let v=0;v<90;v++){if(Lt(e,w,
!1),ht(w,x))return!0;if(w.vy===0&&v>2)break}return!1})}o(Sw,"placeCoins");function Ew(e,t,n,{flat:r=[]}={}){let s=Ac(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((P,M)=>P<0||P>=i||M<0||M>=l?0:d[M*i+P],"at"),u=o((P,M,_)=>{P>=0&&P<i&&
M>=0&&M<l&&(d[M*i+P]=_)},"set"),h=o(P=>c+P*24,"cellY"),f=o((P,M)=>M>=1,"free"),g=l-2;for(let P=0;P<i;P++)u(P,g,1),u(P,g+1,2);let b=new Uint8Array(i),x=o((P,M)=>{for(let _=Math.max(0,P);_<=Math.min(i-1,
M);_++)b[_]=1},"claim"),y=o((P,M)=>{for(let _=P;_<=M;_++)if(_<2||_>i-3||b[_])return!1;return!0},"open"),A=[],w=o((P,M,_)=>{for(let T=1;T<=_;T++)u(P,g-T,6),u(P+1,g-T,6);A.push({c:P,dir:M,h:_,x:P*24,y:h(
g-_),timer:60+Math.floor(s()*300)}),x(P-1,P+2)},"pipe");for(let[P,M]of r)x(Math.floor(P/24)-1,Math.ceil(M/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let P=Math.floor(i/26);for(let M=0;M<P*3&&A.length<2+P;M++){let _=4+Math.floor(s()*(i-8));y(_-1,_+2)&&w(_,s()<.5?-1:1,2)}}let v=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let M=0;M<P*6&&v.length<
P;M++){let T=3+Math.floor(s()*(i-6-2));if(y(T-2,T+2+1)){for(let G=T;G<T+2;G++)u(G,g,0),u(G,g+1,0);v.push({c0:T,c1:T+2-1}),x(T-2,T+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let M=0,_=0;M<P*6&&_<P;M++){
let T=2+Math.floor(s()*2),G=3+Math.floor(s()*(i-6-2*T));if(y(G-1,G+2*T)){for(let z=0;z<T;z++)for(let q=0;q<=z;q++)u(G+z,g-1-q,8),u(G+2*T-1-z,g-1-q,8);x(G-1,G+2*T),_++}}}if(l>=18){let P=Math.floor(i/30);
for(let M=0,_=0;M<P*8&&_<P;M++){let T=4+Math.floor(s()*Math.min(6,l/4)),G=4+Math.floor(s()*(i-9)),z=y(G-1,G+2);for(let q=1;q<=T+2&&z;q++)for(let Y=G-1;Y<=G+2;Y++)(!f(Y,g-q)||p(Y,g-q)!==0)&&(z=!1);if(z){
for(let q=1;q<=T;q++)u(G,g-q,8),u(G+1,g-q,8);u(G-1,g-T,5),u(G+2,g-T,5),x(G-1,G+2),_++}}}let C=[],E=o((P,M,_=3)=>{for(let T=0;T<=_;T++)if(p(P,M+T)!==0&&T>0)return!1;return p(P,M)===0},"clear");{let P=[];
for(let M=g-3;M>=1;M-=3)P.push(M);P[P.length-1]>1&&P.push(1),P.forEach((M,_)=>{let T=_===P.length-1,G=(_%2?0:3)+Math.floor(s()*2),z="";for(;G<i;){let q=T?3+Math.floor(s()*3):3+Math.floor(s()*2),Y=[];for(let V=G;V<
Math.min(i,G+q);V++)Y.push(V);let Z=o(V=>p(V,M-1)===0&&(M<2||p(V,M-2)===0),"head"),le=Y.filter(V=>f(V,M)&&p(V,M)===0&&Z(V)&&E(V,M,2)),Q=Y.filter(V=>f(V,M)&&p(V,M)===0&&Z(V)&&E(V,M,2)),H=s();(T||_===0)&&
(H=0);let te=H<.52?"ledge":H<.84?"brick":"qline";te===z&&te!=="ledge"&&(te="ledge"),te==="island"&&(M>g-4||Q.length<3||Q.some(V=>!f(V,M+1)||p(V,M+1)!==0))&&(te="ledge"),(te==="brick"||te==="qline")&&Q.
length<3&&(te="ledge");let oe=!1;if(te==="ledge")for(let V of le)u(V,M,5),oe=!0;else if(te==="brick"){for(let $ of Q)u($,M,3);let V=Q[1+Math.floor(s()*(Q.length-2))];u(V,M,4),oe=!0}else if(te==="islan\
d"){for(let V of Q)u(V,M,1),u(V,M+1,2);oe=!0}else{for(let V=0;V<Q.length;V+=2)u(Q[V],M,4);oe=!0}oe&&(z=te),G+=q+(oe?2+Math.floor(s()*2):1)}})}let k=[];if(e>=300&&l>=8)for(let P of[1,-1]){let M=Math.max(
4,Math.floor(i/4)),_=[];for(let z=3;z<g-3;z++)for(let q=0;q<M;q++){let Y=P>0?i-1-q:q;(p(Y,z)===5||p(Y,z)===3)&&p(Y,z-1)===0&&p(Y-P,z-1)===0&&f(Y,z-1)&&_.push([Y,z])}if(!_.length)continue;let[T,G]=_[Math.
floor(s()*_.length)];u(T,G-1,7),k.push({c:T,r:G-1,x:T*24,y:h(G-1),timer:100+Math.floor(s()*200),dir:-P})}let K=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(p(P,g)===1&&p(P,g-1)===0&&p(P+1,g-1)===0){K={x:P*
24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let P of v){let M=g-3,_=P.c0*24-40,T=(P.c1+1)*24-8+48;for(let G=Math.floor(_/24)-1;G<=Math.ceil(T/24);G++)for(let z of[M,M-1])p(G,z)===5&&u(G,z,0);for(let G=Math.
floor(_/24)-2;G<=Math.ceil(T/24)+1;G++)for(let z of[M-2,M-3])(p(G,z)===3||p(G,z)===4)&&u(G,z,5)}let S=[],R=[];for(let P=0;P<l;P++){let M=0;for(;M<i;){let _=p(M,P);if(_===1||_===2||_===3||_===6||_===7||
_===8){let T=M;for(;T+1<i&&[1,2,3,6,7,8].includes(p(T+1,P));)T++;S.push({x:M*24,y:h(P),w:(T-M+1)*24,h:24,kind:"tile"}),M=T+1}else if(_===4){let T={c:M,r:P,x:M*24,y:h(P),active:!0,bump:0,reset:0};C.push(
T),S.push({x:T.x,y:T.y,w:24,h:24,kind:"block",ref:T}),M++}else if(_===5){let T=M;for(;T+1<i&&p(T+1,P)===5;)T++;R.push({x:M*24,y:h(P),w:(T-M+1)*24,h:8,kind:"ledge"}),M=T+1}else M++}}let B=[];for(let P of v){
let M=h(g-3);if(M<48)continue;let _=P.c0*24-40,T=(P.c1+1)*24-8,G={x:_,y:M,w:48,h:8,x0:_,x1:T,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};B.push(G),R.push(G)}let j={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:p,solids:S,oneways:R,surfaces:[],edges:new Map,blocks:C,pipes:A,pits:v,movers:B,cannons:k,flag:K,rng:s,groundY:h(g)};mw(j),xw(j),vw(j),j.steps=kw(j,f),Sw(j,s),j.decos=[];for(let P=0;P<i;P++){if(p(P,
g)!==1||p(P,g-1)!==0)continue;let M=s();M<.22?j.decos.push({type:"bush",x:P*24,y:j.groundY}):M<.36?j.decos.push({type:"flower",x:P*24+4,y:j.groundY,ph:Math.floor(s()*60)}):M<.42&&j.decos.push({type:"t\
ree",x:P*24,y:j.groundY})}return j}o(Ew,"buildLevel");var Cw={pickGoal(e){let t=this.L,n=this.girl,r=Yo(t,e.id),s=[],i=o((h,f,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=f&&x.y-f<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=Lt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ht(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ht(l,x))&&!!Ho(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Bu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Bu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Ho(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Ho(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=gr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Yo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Ho(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=gr(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Yo(t,c.id),e.pathsFrom=c.id);let h=Aw(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let x=gr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=gr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Lt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ht(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ht(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var _K=[-1,1],IK=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],DK={bug:[20,15],spiny:[20,14],blob:[18,13]},Kw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Lt(t,s,!1);if(c.wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Lt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=DK[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Lt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;fw(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ht(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!ht(c,d)||Math.abs(c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};ht(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let s=!1;for(let i of this.bullets)i.x+=i.vx,ht(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of _K)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of IK)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Nw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Cc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Nw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Nw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var OK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Ru=OK.map(e=>[...e].reverse().join("")),GK=22,Kc=12,Nc=15,Mu=o(([e,t])=>[GK-1-e,t],"ngM"),Pu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Mu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Mu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Mu)},Bw=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],LK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Pw(){return Array.from({length:40},()=>Array(30).fill("."))}o(Pw,"ngGrid");function br(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(br,"ngPut");function aa(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&br(e,n+l,r+i,s[l])})}o(aa,"ngStamp");function Tu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;br(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Tu,"ngLine");function la(e,t,n,r,s,i){
Tu(e,t,n,r,s,i),Tu(e,t+1,n,r+1,s,i)}o(la,"ngThick");var Bc=o(e=>e*Math.PI/180,"ngRad");function Rw(e,t,n,r,s,i){let l=e+Math.sin(Bc(n))*s,c=t+Math.cos(Bc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Bc(
d))*i,ey:c+Math.cos(Bc(d))*i}}o(Rw,"ngLimb");function Tw(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Tw,"ngOutline");function Rc(e,t,n=()=>!0){let r=Pw();t(r),Tw(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Rc,"n\
gLayer");var Qo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Mw(e){let t=Pw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(S=>{let[R,B]=e.legs[S];return{k:S,...Rw(n+(S==="f"?1:-2),i,R,-B,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(S=>S.ey)):-e.lift;i+=c;for(let S of l)S.ky+=c,S.ey+=c;let d=e.lean||0,p=i-2,u=p-Bw.length,h=u+1,f=n-Kc+d,g=u-Ru.length+1+(e.lag||0),b=o(S=>{let R=n+d+(S==="\
f"?Qo.dx:-Qo.dx),[B,j]=e.arms[S];return{sx:R,...Rw(R,h+1,B,j,Qo.upper,Qo.fore)}},"arm"),x=o((S,R)=>{let B=Qo.thick?la:Tu,j=Qo.ink||"W";B(S,R.sx,h+1,R.kx,R.ky,j),B(S,R.kx,R.ky,R.ex,R.ey,j),Qo.hand&&br(
S,R.ex,R.ey+1,"W")},"drawArm"),y=o((S,R,B)=>{let j=Math.round(R.ex),P=Math.round(R.ey)+1;for(let M=-1;M<=(B?2:1);M++)br(S,j+M,P,"K");br(S,j,P-1,"K"),br(S,j+1,P-1,"K")},"shoe"),A=Ru.slice(Nc),w=A.map(S=>S.
slice(0,Kc-1)),v=A.map(S=>".".repeat(Kc-1)+S.slice(Kc-1));aa(t,w,f,g+Nc);let C=b("b");Rc(t,S=>x(S,C));let E=l[0];Rc(t,S=>{la(S,n-2,i,E.kx,E.ky,"W"),la(S,E.kx,E.ky,E.ex,E.ey,"W")}),y(t,E,!1),aa(t,LK[e.
skirt||"still"],n-6,p),aa(t,Bw,n-5+d,u);let k=l[1];if(Rc(t,S=>{la(S,n+1,i+1,k.kx,k.ky,"W"),la(S,k.kx,k.ky,k.ex,k.ey,"W")},(S,R,B)=>!(B==="K"&&R<i+1)),y(t,k,!0),aa(t,Ru.slice(0,Nc),f,g),aa(t,v,f,g+Nc),
e.blink)for(let[S,R]of Pu.open)br(t,f+S,g+R,"W");if(e.eyes==="x"){for(let[S,R]of Pu.hurtW)br(t,f+S,g+R,"W");for(let[S,R]of Pu.hurtK)br(t,f+S,g+R,"K")}let K=b("f");return Rc(t,S=>x(S,K)),Tw(t),t.map(S=>S.
join(""))}o(Mw,"ngDraw");var FK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function _w(){let e={};for(let[t,n]of Object.entries(FK))e[t]=Array.isArray(n)?n.
map(Mw):Mw(n);return e}o(_w,"ngFrames");var Iw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Dw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Ow=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],_u=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Gw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Lw=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Iu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Fw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var zw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],jw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Uw=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Ww=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],qw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],$w=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function wr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(wr,"canvas");function yr(e,t){let n=wr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(yr,"sprite");function zK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(zK,"outlined");function xr(e,t){let n=yr(e,t);return[n,Hw(n)]}o(xr,"pair");function Hw(e){let t=wr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Hw,"flipped");var jK=_w();function Yw(e){let t=Cc[e],n=o((i,l)=>{let c=i[0].length+2,d=yr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
zK(d,t.girlLine),[d,Hw(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(jK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:zw.map(i=>xr(i,t.bug)),bugFlat:xr(jw,t.bug),spiny:Uw.map(i=>xr(i,t.spiny)),blob:Ww.map(i=>xr(i,t.blob)),blobFlat:xr(qw,t.blob),bat:$w.map(i=>xr(i,t.bat)),bullet:xr(Dw,t.bullet),cannon:xr(
Gw,t.cannon),coin:Iw.map(i=>yr(i,t.coin)),coinHud:yr(Lw,t.coin),wing:xr(Ow,t.wing),heart:yr(Iu,{K:t.hud[0],R:t.hud[2]}),heartOff:yr(Iu,{K:t.hud[0],R:t.hud[4]}),spark:Fw.map(i=>yr(i,{W:t.spark})),q:yr(
_u,{K:t.block[3]}),qHi:yr(_u,{K:t.block[2]})}}o(Yw,"makeSprites");var UK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},WK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ca=new Map;function Qw(e,t){return ca.has(e)||(ca.size>300&&ca.clear(),ca.set(e,t())),
ca.get(e)}o(Qw,"remember");function Mc(e,t){return Qw(`t|${e}|${t}`,()=>{let n=wr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(UK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Mc,"pixelText");function Vw(e,t){return Qw(`s|${e}|${t}`,()=>{let n=wr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=WK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Vw,"smal\
lText");function Jw(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Mc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Mc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Mc("DEMO PLAY",n.hud[3]),u=Mc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(Jw,"drawHud");var qK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),$K=[[3,3],[20,3],[3,20],[20,20]],HK=[[4,4],[19,4],[4,19],[19,19]],YK=[0,0,1,2,3],QK=[-6,-2,2,6],VK=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Xw={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Cc[e],this.spr=Yw(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=wr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-
u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=wr(n,r),i=s.getContext("2d");{let f=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(qK);for(let x=0;x<r;x++){let y=x/r*f,A=Math.min(
f-1,Math.floor(y)),w=y-A;for(let v=0;v<n;v++){let C=A;A<f-1&&w>.78&&(C=(v+x)%2===0?A+1:A),A<f-1&&w>.9&&(C=A+1-((v+x*3)%4===0?1:0));let E=(x*n+v)*4,k=b[C];g.data[E]=k[0],g.data[E+1]=k[1],g.data[E+2]=k[2],
g.data[E+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let w=-9;w<=9;w++)w*w+A*A<=81&&(w+4)**2+(A-2)**2>40&&i.fillRect(x+w,y+A,1,1)}}this.stars=[];let l=[];if(t.stars){let f=Math.round(n*r/1500);for(let g=0;g<
f;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((f,g,b,x,y,A)=>{i.fillStyle=A;for(let w=0;w<n;w++){let v=Math.round(g+f*(.5+.5*Math.sin(w*b+y))+f*.35*Math.sin(w*x+y*2));i.fillRect(w,c-v,1,v)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let f=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:f,i.fillRect(
g.x,g.y,1,1)}let p=this.tiles=wr(n,r),u=p.getContext("2d"),h=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(u,f.x,f.y);for(let f=0;f<
e.rows;f++)for(let g=0;g<e.cols;g++){let b=e.at(g,f),x=g*24,y=e.oy+f*24;b===1?this.drawGround(u,x,y,!h(e.at(g,f-1)),e.at(g-1,f)===0,e.at(g+1,f)===0):b===2?this.drawDirt(u,x,y,e.at(g-1,f)===0,e.at(g+1,
f)===0,f<e.gTop&&e.at(g,f+1)===0):b===3?this.drawBrick(u,x,y):b===5?this.drawLedge(u,x,y,e.at(g-1,f)!==5,e.at(g+1,f)!==5):b===8&&this.drawStone(u,x,y)}for(let f of e.pipes)this.drawPipe(u,f.x,f.y,f.h);
for(let f of e.cannons)this.drawCannon(u,f.x,f.y,f.dir);e.flag&&this.drawPole(u,e.flag);for(let f of e.decos)f.type==="bush"&&this.drawBush(u,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,p=d<48;e.fillStyle=p?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),p&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let p=0;p<24;p++){let u=Math.round(Math.sin(s*.12-p*.5)*1.5*(p/18));this.px(e,p<1?n.hud[0]:n.block[0],c+p,d+u,1,18-Math.floor(p/2)),this.px(e,n.hud[0],
c+p,d+u+18-Math.floor(p/2),1,1),this.px(e,n.hud[0],c+p,d+u-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[u,h]of $K)
this.px(e,n.block[3],c.x+u,d+h,1,1);let p=(s>>4)%6===0;e.drawImage(p?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[p,u]of HK)this.px(e,n.used[1],
c.x+p,d+u,2,2)}}for(let c of t.pits){let d=c.c0*24,p=(c.c1-c.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],d,u,p,this.H-u);for(let h=0;h<p;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,u,1,1);for(let h=0;h<
p;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,u+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=YK[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let p=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(p)-6),Math.round(l.y-10-22*Math.sin(p)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,p;this.arriving?p=d.cheer[s>>4&1]:l.stun>0?p=d.hurt:l.ground?l.cheerT>0?p=d.cheer[l.cheerT>>3&1]:l.landT>0?p=d.land:l.skidT>0&&l.vx!==0?p=d.skid:
l.vx!==0?p=d.run[Math.floor((l.dist||0)/3)%8]:p=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:p=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let u=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(p=d.jumpTop);let h=p[u>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(Vw(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of QK)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||Jw(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,
r,s,i)},drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of VK)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
px(e,l.dirt[2],t+c,n+d+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),s&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.
px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),
this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+18,n+12,5,1)},drawLedge(e,t,n,r,s){let i=this.p;this.px(e,i.ledge[0],t,n,24,
1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)this.px(e,i.ledge[2],t+l,n+4,2,2),this.px(e,i.ledge[0],t+l,n+4,1,1);r&&(this.
px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),s&&(this.px(e,i.ledge[2],t+24-1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+
12,1,2))},drawPipe(e,t,n,r=2){let s=this.p,i=48,l=12,c=r*24-l;this.px(e,s.pipe[3],t,n,i,l),this.px(e,s.pipe[0],t+1,n+1,i-2,l-2),this.px(e,s.pipe[2],t+5,n+1,4,l-2),this.px(e,s.pipe[1],t+i-9,n+1,7,l-2),
this.px(e,s.pipe[3],t+3,n+l,i-6,c),this.px(e,s.pipe[0],t+4,n+l,i-8,c),this.px(e,s.pipe[2],t+8,n+l,4,c),this.px(e,s.pipe[1],t+i-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],
r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],
t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,
n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(
e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLLDD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,l)=>{for(let c=0;c<24;c++){let d=i[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.
px(e,r.dirt[2],t+6,n-22,4,22);for(let s=-40;s<-16;s++)for(let i=-6;i<22;i++){let l=i-8,c=s+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:r.deco[0],t+i,n+s)}},drawEnemy(e,t){let n=this.spr,r=t.kind||
"bug",s=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[s]:n.bug[t.state==="flip"?0:(t.t>>3)%4][s]:r==="spiny"?c=n.spiny[t.state===
"flip"?0:t.t>>3&1][s]:c=t.state==="squish"?n.blobFlat[s]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][s],t.state==="flip"){e.save(),e.translate(i,l),e.scale(1,-1),e.drawImage(c,0,0),
e.restore();return}e.drawImage(c,i,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let s=this.p;this.px(e,s.ledge[0],t,n,r,1),this.px(e,s.ledge[1],t,n+1,r,6),this.px(e,s.ledge[0],
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,s.ledge[2],t+i,n+4,2,2)}};var da=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ac(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Ew(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Yo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let i=s.x+s.vx;(i<s.x0||i>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(Lt(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let i=this.parts[s];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(da.prototype,Cw,Kw,Xw);var Zw={id:"platformer",css:[uw],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=gw({host:e,canvasEl:r,
makeWorld:o(i=>new da(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Pc=[Zw];var ev=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var tv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var nv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${We};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${We};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${We};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${We};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${X};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${We};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${X};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${We};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var rv=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
x solid var(--ui-stroke-secondary);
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
cursor:pointer;font:700 18px/.9 ${We};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${X};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${X};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${X};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${X};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var ov=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${X};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Tc="",Du=new WeakMap,sv="hermretro-page-style";function JK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[yc,rv,ov,nv,tv,...Pc.flatMap(n=>n.css??[]),...e.flatMap(
t),ev].join("")}o(JK,"composeStyles");function iv(e){Tc=JK(e)}o(iv,"installPageStyles");function _c(){return fe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Du.get(e);if(!t){let n=e.
getElementById(sv);n||(n=e.createElement("style"),n.id=sv,e.head.appendChild(n)),t={count:0,node:n},Du.set(e,t)}return t.node.textContent!==Tc&&(t.node.textContent=Tc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Du.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Tc}):null}o(_c,"PageStyle");var av=he(!0),vr=he(0),pa=he({}),Ic=he({}),Js=new Map,Dc=new Set,Ou=o(e=>`side:${e}`,"sideSurface"),lv=o(e=>`${W}.emulator.${e}`,"sideKey");var Oc=o((e,t)=>Ic.set({...Ic.get(),[e]:t}),"wait");function Gc(e,t){if(!t||typeof O.openWorkspace!="function")return!1;let n=lv(t.id),r=Ou(t.id),s=document.documentElement.dataset.shell==="portal";s?
Oc(t.id,!0):Kt(r);try{let i=O.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(ZK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Js.delete(t.id),Oc(t.id,!1),nn(r)},"onClose")});return Js.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Oc(t.id,!1),nn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Gc,"openSideEmulator");function XK(e){let[t,n]=N(typeof ResizeObserver!=
"function");return I(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(XK,"useOnScreen");function ZK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===wt,i=Ou(r),l=ie(Pt),c=ie(vr),[d]=N(()=>typeof O.
paneVisibility=="function"?O.paneVisibility(n):av),p=L(null),u=XK(p),h=ie(d)!==!1&&u,f=!!ie(Ic)[r],g=l===i,b=g&&h&&!s;I(()=>{h&&(f||l===null)&&(Oc(r,!1),Kt(i))},[l,h,f]),I(()=>()=>nn(i),[]);let x=ke({
queryKey:[W,"gameBuildStatus","side",r],queryFn:o(()=>wc(Ct,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=L({checking:b,tick:c}),A=x.data?.code==="NO_GAME";I(()=>rs("game\
s.removed",H=>H?.id===r&&void x.refetch?.()),[r]),I(()=>{A&&!x.isError&&!x.isFetching&&Js.get(r)?.()},[A,x.isError,x.isFetching]),I(()=>{let H=y.current;y.current={checking:b,tick:c},b&&(!H.checking||
c!==H.tick)&&x.refetch?.({cancelRefetch:H.checking})},[b,c]);let w=s?ho:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[v,C]=N(0),[E,k]=N(null),[K,S]=N(!1),R=ie(pa)[r]??null,B=L(R?.seq??
0),[j,P]=N(null);I(()=>{let H=R?.seq??0;H!==B.current&&(B.current=H,k(null),C(te=>te+1))},[R?.seq]);let M=R?.note&&j!==R.seq?R.note:null,{player:_,opened:T}=Fs({scope:"side",id:r,reload:v,game:x.data?.
game,queryFn:o(async()=>(await Ut(dn,{id:r},3e4)).data,"queryFn"),enabled:g}),G=L(null),z=L(null),q=x.isError?null:Ls(x.data?.game,_.data),Y=!!(g&&q&&E!==q),Z=g&&_.data?.url?`${T}:${_.data.url}`:null,
le=Mn({ctx:e,frameKey:Z,frameRef:G,onAnnotate:o(H=>ec(e,w,H),"onAnnotate"),scopeRef:p,visible:g&&h}),Q=!!x.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:p,children:[a(_c,{},"style"),...g?[a(vc,{capturesOpen:K,ctx:e,focused:le.focused,game:w,hardwareOn:Q,onAsk:o(()=>tc(e,w,le.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:o(()=>S(H=>!H),"onToggleCaptures"),player:_},"bar"),M?m("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:M}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>P(R.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},
"note"):null,a(Ln,{game:w,onRefresh:o(()=>C(H=>H+1),"onRefresh"),player:_,refreshing:_.isFetching},"notice"),a(Fn,{ctx:e,frameKey:Z,frameRef:G,game:w,player:_,ready:le.frame.ready,stageRef:z,visible:!0,
over:a(kc,{game:w,onLater:o(()=>k(q),"onLater"),onReload:o(()=>C(H=>H+1),"onReload"),rebuilt:Y},"over")},"player")]:[a(Zr,{onBring:o(()=>Kt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(ZK,
"SideEmulator");function cv({ctx:e,game:t,canMovePlayer:n}){let r=typeof O.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(U,{onClick:o(()=>{n()&&Gc(e,t)&&document.documentElement.dataset.shell==="portal"&&as("page",()=>O.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(cv,"SideEmulatorRow");function eN(e){let t=e?.name==="tool_call"?hn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ki||e.error)return null;let n=Tn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(eN,"presentedGame");function dv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Dc.has(p))return!1;Dc.add(p);let u=pa.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return pa.set(
{...u,[t]:f}),Qn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),vr.set(vr.get()+1),i||np()===t?!1:Gc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(dv,"presentGame");
var tN=Kn();function pv(e){let t=tN(e,()=>{Dc.clear();for(let l of[...Js.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?hn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(vh.has(p))vr.set(vr.get()+1);else if(p===ki){let u=eN(c);u&&dv(e,u,{fromBuild:u.buildConversation===!0||Ei(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;vr.set(vr.get()+1);let p,u=s;try{p=(await Ut(Ba,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of f)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ei(b.sessionId)||Ei(b.conversationId);dv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(pv,"watchBuilds");function uv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=He(eo);return[a(vc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Ln,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(uv,"Emulator");function mv({shell:e}){let{player:t}=e;return a(kc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(mv,"EmulatorOverPlayer");var fv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function nN({shell:e,canMovePlayer:t}){return a(cv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(nN,"BelowPlayer");function rN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(rN,"EmulatorBadge");var hv={id:"emulator",label:"Emulator",Page:uv,Badge:rN,pad:"flush",BelowPlayer:nN,OverPlayer:mv,css:[fv],register:pv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ma={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},po=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Vo(e){if(!po(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Vo,"d\
uration");var fa=o(e=>po(e)?`$${e.toFixed(2)}`:"—","usd"),At=o(e=>po(e)?e.toLocaleString("en-US"):"—","count");function Lc(e){return po(e)?e<1e4?At(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Lc,"compact");function Ft(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ft,"batchTitle");var Lu={gbdk:"GBDK",gbstudio:"GB Studio"},qn=o(e=>po(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Vo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:fa},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:At},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:At},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:At}],ua=o((e,t)=>po(e.of(t))?e.of(t):null,"reported"),Gu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Fc=o(e=>Gu(e)===0,"isRanked");
function Fu(e,t){let n=t.filter(r=>Fc(r)&&ua(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Fu,"best");function gv(e,t,n){let r=Math.max(0,...n.map(i=>ua(e,i)??0)),s=ua(e,t);
return s===null||r===0?0:s/r}o(gv,"share");function bv(e,t,n){let r=o(s=>ua(t,s),"value");return[...e].sort((s,i)=>Gu(s)-Gu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(bv,"boardOrder");
var xv=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:po(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function yv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>ua(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(yv,"totals");var oN=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],wv=o(e=>oN.map(({label:t,metric:n})=>({label:t,run:Fu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function vv(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(po(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(vv,"toolRows");function zu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ma.stopped:
`${t} of ${e.runs.length} finished`}}o(zu,"batchState");function zc({batch:e}){let{state:t,told:n}=zu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(zc,"BatchState");function ju({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ke({enabled:s,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Pm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(ju,"useCover");function jc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>mt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(jc,"run\
Labels");function Xs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=ju({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Jt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?ma[r.state]:"No game"})}o(Xs,"RunCart");function Zs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(rn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Zs,"RunName");var Uc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ma[e.state]??e.state}),"RunState");function Wc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=ju({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=mt(r.model);return a(
Jt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Wc,"StripCart");function kv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=vs(),d=Ft(n),p=qn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Wc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(zc,{batch:n})]})}o(kv,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function qc({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Rm,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(ct,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(dt,{children:[a(ot,{children:a(st,{children:`Delete ${i.title}?`})}),a(zt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(qc,"useDeleteBatches");var sN=8;function Av({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),f=qc({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;f.ask(u,x?Ft(x):`${u.length} batches`)},"askDelete"),b=d?[a(U,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>sN,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(kv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),f.dialog]})}o(
Av,"AllBatches");var iN=5,Sv=212,aN=40,lN=6,cN=o(e=>Math.max(0,Math.min(lN,Math.floor((e+aN)/Sv)-1)),"stacksThatFit");function dN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=vs(),l=Ft(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,iN).map(c=>a(Wc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${qn(n)}, ${zu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(zc,{batch:n})]})]})}o(dN,"BatchStack");function Ev({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=L(null),[l,c]=N(5*Sv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Nt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,cN(l)).map(d=>a(dN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Ev,"BatchShelf");var Uu="benchmark",pN=2e4,uN=3e3,Cv=o(e=>Kt(Uu,e),"takePlayer"),ha=o(({onClick:e})=>m(U,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function Kv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ie(Pt)===Uu,[d,p]=N(0),[u,h]=N(null),f=L(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};I(()=>()=>nn(Uu),[]);
let b=L(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=N({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};I(()=>{let S=c;return S&&t.call(Om,{store:n,batch:r.id,run:s.folder}).then(R=>({data:R?.
ok?R:{error:R?.error||"This game could not be played."}}),R=>({isError:!0,error:R})).then(R=>S&&y({attempt:d,...R})),()=>{S=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,C=Mn({ctx:e,frameKey:w,
frameRef:f,visible:c}).frame.ready,E=o(()=>p(S=>S+1),"again"),k=L({heard:!1,wait:null});I(()=>{let S=k.current={heard:!1,wait:null},R=o(B=>{f.current&&B.source===f.current.contentWindow&&B.data?.cs===
Tt.LISTENING&&(S.heard=!0)},"listen");return window.addEventListener("message",R),()=>{window.removeEventListener("message",R),clearTimeout(S.wait)}},[w]);let K=o(()=>{let S=k.current,R=o(()=>{S.heard||
h(w),S.heard=!1},"judge");clearTimeout(S.wait),S.heard?R():S.wait=setTimeout(R,uN)},"onLoad");return I(()=>{if(!w||C)return;let S=setTimeout(()=>h(w),pN);return()=>clearTimeout(S)},[w,C]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Ln,{game:g,onRefresh:E,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ha,{onClick:E})]})}):a(Fn,{ctx:e,frameKey:w,frameRef:f,game:g,onLoad:K,player:A,ready:C,visible:!0})]})}o(Kv,"PlayView");var mN=[1,2,3,4,5];function $c({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Fm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:mN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o($c,"Stars");var Nv=o(e=>e.stopPropagation(),"keep"),fN={key:"time",down:!1};function hN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(gv(e,t,n)*100)}%`}})})]})}o(hN,"Measure");function gN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(gN,"Head");function bN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Nv,role:"cell",children:!i&&r.result?a($c,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Nv,role:"cell",children:r.game?.playable?a(ha,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(bN,"After");function Bv({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=fN,onSort:p,onRun:u,onPlay:h,refresh:f,reread:g}){let b=Wt.
find(w=>w.key===d.key),x=c?r:bv(r,b,d.down),y=new Map(Wt.map(w=>[w.key,c?null:Fu(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(gN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,v)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Fc(w)?v+1:""}),a("span",{role:"cell",children:a(Xs,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Zs,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Uc,{run:w})]}),...Wt.map(C=>a(hN,{metric:C,off:!c&&!Fc(w),run:w,runs:r,top:y.get(C.key)===w},C.key)),a(bN,{batch:n,label:s.get(w.folder),onPlay:h,refresh:f,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(Bv,"Board");var Rv="Other",Mv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],xN=o(e=>Mv.find(([,t])=>t.test(e))?.[0]??Rv,"kindOf"),yN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Pv(e){let t=vv(e);return[...Mv.map(([n])=>n),Rv].map(n=>({name:n,tools:t.
filter(r=>xN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>yN(n.tools.map(i=>i.counts[s])))}))}o(Pv,"toolKinds");var wN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function vN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:wN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(vN,"kindRows");function Tv({runs:e,labels:t,open:n=[],onOpen:r}){let s=Pv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>vN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Tv,"ToolTable");function kN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=wv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Xs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(kN,"Verdicts");
function AN({batch:e,runs:t}){let n=yv(t),r=e.effort?$r.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Vo(n.seconds)],["Cost",
fa(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(AN,"Asked");function _v({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:g,refresh:b,reread:x,again:y}){let A=qt(
{call:t.call,store:n,reread:x}),w=qc({target:t,store:n,reread:x,onDeleted:h}),v=A.busy||w.busy,C=A.problem||w.problem,E=r.state==="running",k=gn(E),{runs:K}=r,S=K.filter(M=>!["waiting","running"].includes(
M.state)).length,R=E?K.map(M=>xv(M,k)):K,B=o(async()=>{await A.ask(jm,{batch:r.id}),b()},"stop"),j=o(async()=>{let M=await A.ask(Tm,{batch:r.id});M&&await Zt(e,M.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=o(async()=>{let M=await A.ask(Na,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:K.
map(({provider:_,model:T})=>({provider:_,model:T})),effort:r.effort,turns:r.turns});M?y.started(M.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Ft(
r)}),a("span",{className:"cs-bm-note",children:qn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:E?`Running · ${Math.min(S+1,K.length)}\
 of ${K.length}`:r.state}),E?a(U,{disabled:v,onClick:B,size:"sm",variant:"outline",children:"Stop"}):null,E?null:a(U,{disabled:v,onClick:j,size:"sm",variant:"outline",children:"Export"}),E?null:a(U,{disabled:v,
onClick:o(()=>w.ask([r.id],Ft(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),E?null:a(U,{disabled:v||y.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(AN,{batch:r,
runs:R})]}),C?a("p",{className:"cs-bm-note",role:"alert",children:C}):null,E?null:a(kN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Bv,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(M=>p(
{sort:M}),"onSort"),refresh:b,reread:x,running:E,runs:R,sort:c.sort,store:n,target:t}),E?null:a(Tv,{labels:s,onOpen:o(M=>p({open:M}),"onOpen"),open:c.open,runs:K}),w.dialog]})}o(_v,"BatchView");var SN="custom";function Hc(e){let t=ke({...Wa(je(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return de(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==SN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Hc,"useCatalog");var Dv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Ov=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function EN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
Dv(l.map(c.of).filter(Ov))])),rating:Dv(i.map(c=>c.rating).filter(Ov))}})}o(EN,"modelRows");var CN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Gv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ke({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Mm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=de(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=de(()=>EN(c??[]),[c]),p=de(()=>jc([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Ft(f)}),a("span",{className:"cs-bm-note",children:qn(f)}),a("span",{className:"cs-bm-note",children:Lu[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Wt.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Zs,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:Lu[f.kind]},"kind")]})}),a("td",{children:`${At(f.finished)} of ${At(
f.runs)}`}),...Wt.map(g=>a("td",{className:CN(d.filter(b=>b.kind===f.kind),g.key)===f?"best":"",children:f.values[g.key]===null?"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(et,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Gv,"CompareVie\
w");var Lv=o((e,t)=>e.map((n,r)=>a(on,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Fv({items:e,running:t}){let n=ur(e);return n.flatMap((r,s)=>{let i=Wi(r,null),l=t&&
s===n.length-1;return[...Lv(i.intro,`i${r.key}`),i.entries.length||l?a(Vi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Lv(i.outro,`o${r.key}`)]})}o(Fv,"SimpleChat");var KN=6,NN=600,BN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Wu=o(e=>e<10?`${e.toFixed(1)} s`:Vo(e),"stepSeconds");function RN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(RN,"sentCode");function MN(e){let t=Tn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(MN,"returnedCode");function PN(e){let t=e.split(BN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(PN,"colored");function zv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,KN).join(`
`).slice(0,NN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?PN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(zv,"Clamped");var jv=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Uv=Sr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},f=RN(e,h.args),g=de(()=>typeof h.returned=="string"&&h.returned?MN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(ws,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Wu(d)}`}):null,g?a("span",{children:`returned ${Lc(r??n.length)} characters`}):null]}),a(jv,
{label:"Sent",children:f?a(zv,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(jv,{label:"Returned",children:a(zv,{bad:l==="failed",code:g,more:b})}):null]})});var TN=[];function _N(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(zo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(Go,{assets:TN,named:!0,tool:e}),a(Uv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(_N,"stepView");function IN(e){return a(zo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Wu(e.took)}`}):null]})},`call${e.number}`)}o(IN,"callView");function DN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>_N(s,n,r)):e.kind==="call"?IN(e):e.kind==="thought"||e.
kind==="assistant"?a(zo,{at:e.at,since:n,children:a(ac,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(DN,"itemView");function Wv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>DN(s,i,n,r))})})}o(Wv,"TechnicalChat");var ON=2e3,GN=200,LN=32e3,FN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function zN(e){let{message:t,notLoaded:n}=xe(e);return n||e?.code===4007||FN.test(t.trim())}o(zN,"ref\
used");function jN(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:GN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),f=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(zN(x)){l(!0);return}f+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(ON*2**f,LN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(jN,"useChatRows");var qv=[["s\
imple","Simple"],["technical","Technical"]],UN=qv.map(([e])=>e);function $v({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=jN(e,t,n),d=de(()=>sr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=N("simple"),f=L(null),g=L(!0);return fe(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:qv.map(([b,x],y)=>a("button",{...Fi(UN,u,y,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Fv,{items:d,running:n}):a(Wv,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o($v,"LiveChat");async function WN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(md,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(WN,"readStored");function Hv({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let i=de(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ke({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>WN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=de(()=>c?sr(c.messages,!1,null,!0,!0):null,[c]),p=Me(async u=>{let h=await s.current(md,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:hn(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Hv,"useStoredChat");function qN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(qN,"clockAt");var $N=o(e=>Dt({name:e})[1],"words");function Yv({target:e,store:t,batch:n,run:r}){let s=ke({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(qm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Yv,"useTimeline");function Qv({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:qN(t.at)}),a("span",{children:$N(t.tool)}),t.calls>1?a("small",{children:`×${At(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${At(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${At(e.more)} more`}):null]}):null}o(Qv,"Timeline");var HN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Vv=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),At(n)]),"byUse"),Jo=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function qu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(qu,"List");function YN({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(Jo,{label:"Time",value:Vo(t)}),a(Jo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:fa(e.cost?.usd)}),a(Jo,{label:"Model calls",value:At(e.calls)}),a(Jo,{label:"Tool calls",value:At(e.tool_calls)}),a(Jo,{bad:e.tool_errors>0,label:"Mistakes",value:At(e.tool_errors)}),a(Jo,
{label:"Builds",value:At(e.builds)}),e.kind?a(Jo,{label:"Made with",value:mp[e.kind]}):null]})}o(YN,"Facts");function Jv({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=je(),f=qt({call:e.call,store:t,reread:u}),g=Yv({target:e,store:t,batch:n.id,run:r}),b=Hv({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,w=gn(y),v=o(
async()=>{await f.ask(_m,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[W,"games"]}),p())},"keep"),C=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,E=Vv(A?.tools),
k=Vv(g?.errors),K=a(Qv,{data:g}),S=[r.game?.playable?a(ha,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:f.busy||r.kept,onClick:v,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>_n(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ft(n)} · ${qn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Xs,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(Zs,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Uc,{run:r}),x?a($c,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),S.length?a("div",{className:"cs-bm-bar",children:S}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),A?a(YN,{numbers:A,seconds:C}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a($v,{
fallback:K,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):K,m("aside",{className:"cs-bm-side",children:[A?a(qu,{label:"Tokens",rows:HN.map(([R,B])=>[R,Lc(A.tokens?.[B])])}):
null,E.length?a(qu,{label:"Tools",rows:E}):null,k.length?a(qu,{label:"Mistakes",rows:k}):null]})]})]})}o(Jv,"RunView");var QN=600,VN=new Set(["STORE_CHANGED","FLAG_OFF"]),ga={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Xv=o(e=>Object.keys(ga).find(t=>ga[t].fields.includes(e)),"groupOf"),JN={prompt:null,text:"",models:[],
effort:"high"},$u=new Map;function XN(e,t){let n=new Set,r=new Set,s={...JN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(E=>E())},"show"),w=o(E=>{let k=JSON.stringify(s.models);for(let[K,{fields:S}]of Object.entries(ga))r.has(K)||(s={...s,...Object.fromEntries(S.filter(R=>R in E).
map(R=>[R,E[R]]))});g+=JSON.stringify(s.models)===k?0:1},"refresh");async function v(){if(u){h=!0;return}if(p||!c||!r.size)return;let E=[...r],k=Object.fromEntries(E.flatMap(R=>ga[R].fields.map(B=>[B,
s[B]]))),K=[];r.clear(),u=!0,h=!1;try{let R=await c(Wm,{store:e,...k});if(R?.ok){i=null,K=E.filter(j=>!ga[j].kept(R.setup,k));let B=g;w(Object.fromEntries(Object.entries(R.setup).filter(([j])=>!E.includes(
Xv(j))))),b=g===B?b:Date.now()}else K=E,VN.has(R?.code)?(p=!0,d()):i=R?.error||"The benchmark could not be saved.";A()}catch{K=E}finally{u=!1,x=Date.now()}let S=r.size>0||h;K.forEach(R=>r.add(R)),S&&v()}
o(v,"send");let C=o(()=>{clearTimeout(y),y=setTimeout(()=>{v()},QN)},"later");return{get:o(()=>l,"get"),listen:o(E=>(n.add(E),()=>n.delete(E)),"listen"),change:o(E=>{f+="prompt"in E?1:0,Object.keys(E).
forEach(k=>r.add(Xv(k))),s={...s,...E},A(),C()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(y),v()},"flush"),reach:o((E,k)=>{c=E,d=k},"reach"),answered:o((E,k)=>{p=!1,!u&&k>x&&(w(E),
A()),r.size&&C()},"answered")}}o(XN,"makeDraft");function Zv(e,t){let n=JSON.stringify([e,t.store]);return $u.has(n)||$u.set(n,XN(t.store,t.setup)),$u.get(n)}o(Zv,"draftFor");function ba({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
D,{name:"check",size:13}):null},"tick"),r]})}o(ba,"MenuChoice");var Hu="[role^=menuitem]";function Yc(){let[e,t]=N(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return I(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(Hu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Yc,"usePop");var Qc=o(e=>e.target.matches(Hu)?Gl(e,e.currentTarget,Hu):null,"menuKeys");function e1({effort:e,onChange:t}){let n=Yc(),r=$r.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Qc,role:"menu",children:$r.map(([i,l])=>a(ba,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(e1,"EffortMenu");function t1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Il(e),d=L(null),{providers:p}=t,u=de(()=>Qr(p),[p]),h=de(()=>new Set(n.map(g=>Vr(g.provider,g.model))),[n]),f=Dl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ol,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Li(()=>{}):null,onStar:c,picked:o(g=>h.has(Vr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(t1,"ModelPanel");var ZN=80;function Vc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=Yc(),[g,b]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;I(()=>{f.open||(b(null),h())},[f.open]);let w=o(async K=>{let S=f.opening(),R=await K;S()?R&&f.close():h()},"answered"),v=o((K,S)=>{w(p(K,S))},"save"),C=o(K=>{f.close(),d(K)},"\
choose"),E=o((K,S,R)=>m("button",{disabled:S,onClick:R,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),K]},K),"action"),k=g===null?[n?E("Save changes",A||!r||!s,()=>v(
n.name,n.id)):null,E("Save as new",A||!r,()=>b("")),n?E("Delete",A,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:ZN,onChange:o(
K=>b(K.target.value),"onChange"),onKeyDown:o(K=>{K.key==="Enter"&&g.trim()&&!A&&v(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(U,{disabled:A||!g.trim(),onClick:o(()=>v(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(D,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:Qc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(K=>a(ba,{disabled:A,on:K.id===n?.id,onClick:o(()=>C(K.id),"onClick"),children:K.name},K.id)),a(ba,{disabled:A,on:!n,onClick:o(()=>C(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),k,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Vc,"SavedMenu");var n1=24,eB=6,o1=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),r1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function tB({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=mt(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(o1,{}):a(rn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}o(tB,"ModelChip");function s1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=qt({call:l,store:n.store,reread:c}),[f,g]=N(!1),b=L(null),[x,y]=N(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(B=>x?B.id===x.id:r1(B.models,
u))??null:null;I(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let v=de(()=>Qr(i.providers),[i.providers]),C=o(B=>{let j=u.filter(P=>P.provider!==B.provider||P.model!==B.model);(j.length<u.length||u.length<
n1)&&(y({id:w?.id??null}),r.change({models:j.length<u.length?j:[...u,B]}))},"toggle"),E=o(async(B,j)=>{let P=await h.ask(Dm,{id:j,name:B,models:u});return P&&(d({lineups:P.lineups}),y({id:P.lineup})),
!!P},"save"),k=o(async()=>{let B=await h.ask(Im,{id:w.id});return B&&(d({lineups:B.lineups}),y({id:null})),!!B},"remove"),K=o(B=>{let j=p.find(P=>P.id===B);y({id:j?.id??null}),j&&r.change({models:j.models})},
"choose"),S=o(B=>v.get(B.provider)??B.provider.slice(0,1).toUpperCase(),"mark"),R=o(B=>`${B.provider}:${B.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,eB).map(B=>a("i",{children:a(rn,{className:"cs-bm-chip-mark",letters:S(B),slug:B.
provider})},R(B)))},"marks"):null,u.every(i.available)?null:a(o1,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(ct,{open:f,onOpenChange:g,children:f?m(dt,{className:"cs-bm-sheet",onCloseAutoFocus:o(B=>{B.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ot,{children:a(st,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Vc,{busy:h.busy,changed:w?!r1(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:K,onClosed:h.forget,onDelete:k,onSave:E,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(B=>a(tB,{mark:S(B),missing:!i.available(B),onRemove:o(()=>C(B),"onRemove"),pair:B,provider:i.providers.find(j=>j.slug===B.provider)},R(B)))}),a(
t1,{catalog:i,ctx:e,full:u.length>=n1,models:u,onToggle:C,settingsHere:t.here})]}):null},"sheet")]}o(s1,"ModelsBox");var nB=8e3;function i1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),x=await c.
ask(Lm,{id:g,name:f,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(Gm,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Vc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:nB,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(i1,"PromptBox");function a1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Na,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}o(a1,"RunBox");function l1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Zv(t.key,n),c=ie(l),d=Hc(t),p=qt({call:t.call,reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(i1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
s1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(e1,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(a1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(l1,"Setup");function c1(){let e=_e(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new Nn;if(_e()!==e)throw new Error(
"The connection changed.");return n?O.requestProfile(n,s,i):O.request(s,i)},"call")}}o(c1,"benchmarkTarget");var d1=2e3,Jc="plugin.hermretro.benchmark";function p1({target:e,store:t,open:n}){let r=ke({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Um,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?d1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ke({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(zm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?d1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");I(()=>typeof O.
onEvent=="function"?O.onEvent(Jc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(p1,"useWatch");var rB=o(()=>Yn().replaceAll("-","").slice(0,16),"requestId");function oB({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[f,g]=N(!1),[b,x]=N({}),y=L(
null),[A]=N(()=>Date.now()),w=Hc(t),v=de(()=>Qr(w.providers),[w.providers]),{history:C,batch:E,refresh:k}=p1({target:t,store:n.store,open:l?.batch??null}),K=C.data?.ok?C.data.batches:null,S=K?.find(Q=>Q.
state==="running")??null,R=!!K&&C.dataUpdatedAt>=A;I(()=>{l===void 0&&R&&c(S?{batch:S.id}:null)},[l,R,S]);let B=l&&E.data?.ok&&E.data.batch.id===l.batch?E.data.batch:null,j=B&&l.run?B.runs.find(Q=>Q.folder===
l.run):null,P={catalog:w,marks:v,store:n.store,target:t},M=o(Q=>(y.current?.asked!==Q&&(y.current={asked:Q,request:rB()}),y.current.request),"requestFor"),_=o(Q=>{y.current=null,k(),c({batch:Q.id})},"\
started"),T=o(Q=>{c(null),h(Q)},"compare"),G=o(Q=>{c(H=>H&&Q.includes(H.batch)?null:H),p(H=>H&&Q.includes(H.batch)?null:H),h(H=>H?.some(te=>Q.includes(te))?null:H)},"close"),z=o(Q=>{k(),G(Q)},"left");
I(()=>typeof O.onEvent=="function"?O.onEvent(Jc,Q=>Q?.payload?.deleted&&G(Q.payload.batches??[Q.payload.batch])):void 0,[]),I(()=>{K&&!K.length&&g(!1)},[K]);let q=de(()=>jc(B?.runs??[],w),[B,w]),Y=f?"\
All batches":"Benchmark",Z=d&&B?.id===d.batch?B.runs.find(Q=>Q.folder===d.run):null,le=o(Q=>{Cv(()=>p(null)),p({batch:B.id,run:Q})},"onPlay");if(Z)return a(Kv,{...P,back:j?q.get(j.folder):Ft(B),batch:B,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:Z},`play ${Z.folder}`);if(j)return a(Jv,{...P,batch:B,label:q.get(j.folder),onBack:o(()=>c({batch:B.id}),"onBack"),onPlay:le,refresh:k,reread:r,run:j},"run");
if(B)return a(_v,{...P,again:{off:!!S,requestFor:M,started:_},arranged:b.batch===B.id?b:{},back:Y,batch:B,ctx:e.ctx,labels:q,onArrange:o(Q=>x(H=>({...H.batch===B.id?H:{},...Q,batch:B.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:le,onRun:o(Q=>c({batch:B.id,run:Q}),"onRun"),refresh:k,reread:r},"batch");if(u&&!l)return a(Gv,{...P,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let Q=E.data?.error||E.error?.message;return Q?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Y}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Q},"note")]:[i,a(et,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&K?.length?a(Av,{batches:K,onBack:o(()=>g(!1),"onBack"),onCompare:T,onDeleted:z,onOpen:o(
Q=>c({batch:Q}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Cr,{id:"platformer"},"level"),i,a(l1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:R,
running:!!S,requestFor:M,started:_,refresh:k}},"setup"),K?.length?a(Ev,{batches:K,onAll:o(()=>g(!0),"onAll"),onOpen:o(Q=>c({batch:Q}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(oB,"Views");var Yu=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function u1({shell:e}){let t=je(),n=c1(),r=[W,"benchmark",n.key],s=ke({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Bm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(I(()=>typeof O.onEvent=="function"?O.onEvent(Jc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return Yu(a(oB,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?Yu([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):Yu([i,a(et,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(u1,"Benchmark");var m1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${X}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var f1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${We};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var h1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var sB="96px",iB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",aB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",g1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${iB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${aB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${sB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var b1={id:"benchmark",label:"Benchmark",Page:u1,pad:"flush",css:[m1,g1,f1,h1],flag:"benchmark"};var Qu=[pw,cb,hv,b1];var x1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),y1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var lB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),cB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),w1=/^[a-z][a-z0-9-]*$/,dB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,ei=o(e=>typeof e=="function","isFunction");function pB(e,t=x1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!w1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!ei(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...v1(l,d,
lB,n,t,u).map(f=>({...f,owner:l.id}))),!ei(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!w1.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),ei(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),i.push(...v1(f??{},g,cB,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!dB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!ei(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(ei))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(pB,"pageProblems");function v1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!ei(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(v1,"describe");function uB(e,{events:t,slots:n}){let r=pB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(uB,"wirePages");var Vu=uB(Qu,{events:ai,slots:Dd});iv(Qu);var k1=Vu.pages,Ju=o(e=>k1.find(t=>t.id===e)??null,"pageById");function A1(e,t=k1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(A1,"visiblePages");var mB=Kn();function S1(e){let t=mB(e);for(let n of Vu.
registers)n(e);for(let{name:n,fn:r}of Vu.listeners)t.add(ai.on(n,s=>{t.active()&&r(s,e)}))}o(S1,"startPages");var Xc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Xo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],fB=["games","benchmark"],Zc=Object.fromEntries(Xo.map(e=>[e.id,fB.includes(e.id)?"keep":"delete"])),tm=o(
e=>Xo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ya(e){return e?.route?.connectionId||O.activeConnectionId?.()||"local"}o(ya,"connectionOf");function nm(){try{return O.
state.profile?.get?.()??null}catch{return null}}o(nm,"appProfile");var xa="resetDone",Zu=["history","logs","games","benchmark","chats","settings","toolchain"],hB=6e5,em=o(e=>Xo.find(t=>t.id===e)?.label??
e,"label");function E1(e,t={},n=Xo){let r={...e},s={};for(let{id:c}of Xo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(E1,"settleChoices");function rm(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Zu.filter(t).map(n=>({id:n,label:em(n)})),...t("profile")?[{id:"profile",label:em("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(rm,"resetSteps");
async function gB(e,t){if(typeof O.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await O.deleteProfile(e.route??Ee),ff(
t,e.route)}o(gB,"deleteStudioProfile");async function Xu(e,t,n={}){let r=await sn(e,cf,{part:t,...n},hB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${em(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Xu,"backendPart");function C1(e){let t=Ye(e,xa);return t&&typeof t=="object"?t:null}o(C1,"pendingReset");function om(e){Ke(
e,xa,null)}o(om,"forgetReset");function bB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ya(t)}o(bB,"sameInstall");async function K1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=_e(),h=rm(t),f=new Set,g=o(()=>tm(d).filter(y=>!f.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of h.entries()){p(y);try{if(A.id!=="update"&&!f.has("profile")){let w=await kn(i);if(w.length)throw new Error(Hs(w,"reset hermretro"))}if(A.
id==="stop")await Xu(s,"stop",{parts:h.map(w=>w.id).filter(w=>Zu.includes(w))});else if(Zu.includes(A.id))b.deleted+=await Xu(s,A.id);else if(A.id==="profile")await gB(i,u),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ee&&(b.ambient="default"),l&&await Xu(l,"links");else if(l){let w=Ye(e,vn);if(w&&!bB(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let v=o(C=>Ke(e,vn,{at:Date.now(),error:C,connectionId:ya(l),profile:l.profile}),"mark");Ke(e,xa,b),b.update=await fc({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>kn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>v(null),"installed"),refused:o(()=>Ke(e,vn,null),"refused"),remember:o(C=>{Ke(e,vn,null),Ke(e,so,{...C,
from:c}),Ke(e,xa,{...b,update:{kind:"updated",restart:C.restart}})},"remember")}),b.update.kind==="partial"&&v(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(f.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(f.add(A.id),b.kept=g())}return b.update&&Ke(e,xa,b),b}o(K1,"runReset");var sm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],B1="reset",ed=o(e=>e.typed.trim().toLowerCase()===B1,"typedReset");function xB(e,t){let n=t[e]??{},r=n.bytes>0?vt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(xB,"detail");function yB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[xB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(ym,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:sm,sizing:"equal",value:e.choices[n]})})]},n))})}o(yB,"Choose");function N1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Xo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?vt(r[i].bytes):
"")})]},i))})]})}o(N1,"Column");function wB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(N1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(N1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:B1})]}),a(Ca,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(wB,"Confirm");function vB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(vB,"Steps");function kB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(kB,"versionLine");function AB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",vt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",kB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(AB,"Done");function SB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(yB,{reset:e});case"confirm":return a(wB,{reset:e});case"running":return a(vB,{
reset:e});default:return a(AB,{reset:e})}}o(SB,"body");function EB(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!ed(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(EB,"footer");var CB={running:"Resetting hermretro",done:"hermretro is reset"};function td({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ct,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(dt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ot,{children:a(
st,{children:n?"The reset stopped":CB[e.phase]??"Factory reset hermretro"})}),SB(e),a(zt,{className:"cs-rst-foot",children:EB(e)})]})})}o(td,"ResetDialog");var KB="No studio profile",NB="Not made by hermretro";async function im(e,t){let r=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).find(s=>Ze(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(im,"profileOn");async function R1(e,t,n=[]){let s=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Ze),
i=[...new Set([Ee,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await im(l,e);if(c)try{let d=await sn(c,Rt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(R1,"\
statusOn");async function M1(e){let t;try{t=await sn(e,hd,{},12e4)}catch(n){throw xe(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(M1,"readPlan");async function BB(){let e=ya({route:null}),t=nm(),n=await R1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ee?s:await im(Ee,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await M1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await R1(e,t,[Ee]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await M1(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await im(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await sn(g,hd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?NB:KB,y=!!h?.linked||h?.profile===
Ee;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof O.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(BB,"readContext");
function nd(e){let t=je(),[n,r]=N(()=>{let A=C1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=N(Zc),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=tm(u?.parts),f=E1(s,u?.locked,h);I(()=>{
if(n.phase!=="loading")return;let A=!0;return BB().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&sn(A,Rt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(v=>({...v,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=rm(f.choices);r(v=>({...v,phase:"running",steps:A,step:0})),un(!0);let w;try{w=await K1({ctx:e,choices:f.choices,...u,onStep:o(v=>r(C=>({...C,step:v})),"onStep")})}finally{un(!1),f.choices.toolchain===
"delete"&&(Ia(),t.resetQueries({queryKey:wo}))}r(v=>({...v,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(om(e),i(Zc),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.
summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&ya({route:null})!==A||w&&nm()!==w)throw new Error("Hermes is on another connection now.");await O.restartGateway()!==!1&&(om(
e),await mc())}catch(A){O.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.
notes,typed:d,type:p,choose:o((A,w)=>{p(""),i(v=>({...v,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Zc).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loadin\
g"}),"open"),confirm:o(()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof O.restartGateway=="functi\
on",restarting:l,restart:o(()=>{y()},"restart")}}o(nd,"useReset");function P1({ctx:e}){let t=nd(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Xc}),a(Cu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(fm,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(td,{reset:t})]})}o(P1,"SettingsPage");var T1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var _1={hermes:T1};var D1="background",rd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],I1=he(null);function RB(e){let t=Ye(e,D1);return rd.some(n=>n.id===t)?t:rd[0].id}o(RB,"storedLook");function od(e){
let t=ie(I1)??RB(e),n=Me(r=>{e.storage.set(D1,r),I1.set(r)},[]);return[t,n]}o(od,"useLook");var sd=new Map(Pc.map(e=>[e.id,e]));function MB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.nodeType===1&&(f.matches?.(l)||f.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(MB,"browserEnv");function O1({background:e,shown:t}){let n=L(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:MB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(O1,"BackgroundSlot");var PB=1230;function G1({id:e}){let t=L(null),[n,r]=N(0);return fe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/PB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(O1,{background:sd.get(e),shown:!0})})})}o(G1,"BackgroundPreview");function L1({ctx:e}){let[t]=od(e),[n,r]=N(Md),s=t==="blank"?null:n,[i,l]=N([]);fe(
()=>{let d=o(()=>r(Md()),"update");return d(),qf(d)},[]),s&&!sd.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&sd.has(s)&&!i.includes(s)?[...i,
s]:i;return fe(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(O1,{background:sd.get(d),shown:d===s},d))}o(L1,"BackgroundLayer");function F1({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(F1,"SettingsButton");var z1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function j1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=z1[n]??z1.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(j1,"UpdateChip");function am({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,p=L(null);return I(()=>{let u=p.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=p.current?.getBoundingClientRect();u&&u.left<h.left?p.current.scrollLeft-=h.left-u.left:u&&u.right>h.right&&(p.current.scrollLeft+=u.right-h.right)},[d]),m("header",{className:"cs-top",onClickCapture:o(
u=>{s?.menu&&!u.target.closest(".cs-opt, .cs-opt-gear")&&(u.stopPropagation(),s.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Et,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:h,Badge:f})=>m("button",{"aria-current":d===u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onCli\
ck"),type:"button",children:[h,f?a(f,{nav:t}):null]},u))}),m("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:m(
"span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(j1,{update:c}):null,!i&&a(F1,{onToggle:s.toggle,open:!!s.menu})]}),s?.menu]})}
o(am,"StudioNav");function U1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(et,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(et,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(kt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:xe(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=xe(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(kt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>O.navigate(ns),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(fg,{command:Sm})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(U1,"NotRunning");var TB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function wa({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(wa,"row");function $t({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...wa({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o($t,"choiceR\
ow");function va({on:e,set:t,...n}){return $t({...n,choices:TB,current:e,choose:t})}o(va,"toggleRow");function An({run:e,...t}){return{...wa(t),open:e??null}}o(An,"actionRow");function uo({screen:e,...t}){
return{...wa(t),screen:e}}o(uo,"screenRow");function ti(e){return wa(e)}o(ti,"infoRow");function W1({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?$t(
{...c,choices:s,current:i,choose:l}):{};return{...wa(c),title:n,picked:e,pick:t,verb:r,change:d}}o(W1,"itemRow");function Sn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=je(),d=i?.[t],p=o(async u=>{let h=await Ce(af,{key:t,value:u}).catch(f=>({ok:!1,error:Je(f,"change this sett\
ing")}));if(!h?.ok){O.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:Rn})},"set");return r?
va({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?ti({id:t,label:n,gap:s}):va({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(Sn,"useHermesSetting");function _B(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(_B,"shown");function IB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[qs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(IB,"action");function DB({studio:e}){let t=Sn({studio:e,setting:"hardware_enabled",label:na.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>An({id:s.id,label:na[s.id],..._B(s),run:IB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(DB,"useSetupRows");var q1={
title:"Set up",useRows:DB};function OB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[Sn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),uo({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:q1})]}}o(OB,"useChromaticRows");var $1={id:"chromatic",label:"Chromatic",useRows:OB};function GB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=_l(e),l=r.flatMap(c=>c.models.map(d=>W1({id:`${c.slug}:${d}`,label:_s(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(GB,"useModelRows");var H1={title:"Model",useRows:GB};var LB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function FB(e){let t=Hr(e)?[]:Yr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Ts("")},...t]}o(FB,"efforts");function zB({ctx:e,studio:t}){
let[n,r]=Jf(),s=_l(e),i=Sn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[$t({id:"start",label:"Start with",choices:LB,current:n,choose:r}),uo({id:"mod\
el",label:"Model",value:s.pick.model?_s(s.pick.model):"",screen:H1}),s.effortOpen?$t({id:"effort",label:"Effort",choices:FB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):ti({id:"effor\
t",label:"Effort"}),s.fastOffered&&va({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(zB,"useGameRows");var Y1={id:"game",label:"Game",useRows:zB};function jB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Sn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),Sn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(jB,"useLabsRows");var Q1={id:"labs",label:"Labs",useRows:jB};function UB({ctx:e}){let[t,n]=od(e);return{rows:[$t({id:"background",label:"Background",choices:rd,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(G1,{id:t},t)})}}o(UB,"useLookRows");var V1={id:"look",label:"Look",useRows:UB};var WB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],qB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],$B=no.map(e=>({id:e,label:nc(e)}));async function HB(e){let t=await Ct(df).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){O.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Zt(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(HB,"openSkinsFolder");function YB({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(YB,"SkinArt");function QB({ctx:e,studio:t}){let[n,r]=rc(e),s=ke({queryKey:[W,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(dn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=In(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[$t({id:"view",label:"View",choices:WB,current:n.view,choose:o(d=>r({view:d}),"choose")}),$t({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),$t({id:"scale",label:"Scale",choices:$B,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),$t({id:"panel",label:"Playtest panel",choices:qB,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),An({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{HB(e)},"run")})],beside:a(YB,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(QB,"usePlayerRows");var J1={id:"player",label:"Player",useRows:QB};function lm(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}o(lm,"containTab");function id({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=L(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=o(d=>{d.key==="Escape"&&t(),lm(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(id,"Opt\
ionsDialog");function ni(e){I(()=>{e&&O.notify({kind:"error",message:e})},[e])}o(ni,"useNotifyError");function VB(){let e=ao({checks:!1});return ni(e.error),{rows:[],below:a(xc,{binding:e.binding.current})}}o(VB,"useImageRows");var X1={title:"Image generation",useRows:VB};function JB({ctx:e,back:t}){let n=ao({checks:!1}),r=n.state?.first;return ni(n.error),{rows:[],below:r?.completed&&r.studio_route&&m("div",{children:[a("style",{children:Uo}),a(Ys,{ctx:e,binding:n.binding.
current,onDone:t},r.session)]})}}o(JB,"useProvidersRows");var Z1={title:"Providers",useRows:JB};var XB=["loading","choose","confirm"];function ZB({reset:e}){let t=o(()=>ed(e)&&e.run(),"go");return a(id,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!ed(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(ZB,"TypeReset");
function e2({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>XB.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>$t({id:i,label:l,note:n.forced[i]??n.notes[i],choices:sm,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),An({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),An({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(ZB,{reset:n})}}o(e2,"useResetRows");var ek={title:"Reset",useRows:e2};function t2({removal:e}){return a(id,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Su})})}o(t2,"RemoveDialog");function n2({studio:e}){let t=ao({checks:!1}),n=L(null),r=Eu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=s?.state==="repair",c=o((d,p)=>()=>!t.busy&&void t.act(()=>t.request(d,{},p)),"run");return ni(t.error),{rows:[Sn({studio:e,setting:"auto_update",label:"Auto\
 update"}),ti({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&uo({id:"providers",label:"Model providers",gap:!0,screen:Z1}),i&&uo({id:"images",label:"Image generation",screen:X1}),
An({id:"tools",label:"Game tools",value:l?"Repair":s?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),oo(s)&&An({id:"profile",label:"Studio profile",value:"\
Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&An({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),uo({id:"reset",label:"Factory reset",
tone:"danger",gap:!0,screen:ek})],dialog:r.state==="confirm"&&a(t2,{removal:r})}}o(n2,"useStudioRows");var tk={id:"studio",label:"Studio",useRows:n2};var nk=[Y1,J1,V1,$1,tk,Q1];var r2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function ok(e,t=!1,n=!1){return r2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(ok,"footHints");function o2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(o2,"Value");var rk=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function sk({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=L(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:rk(["Enter"," "]),onKeyUp:c===
t?void 0:rk([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(o2,{row:l})]},l.id)])})}o(sk,"OptionRows");var ad=-1;function s2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(s2,"nextTab");function i2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:w,start:v=0}=e.useRows({ctx:t,studio:n,back:u}),C=x.filter(Boolean).map((B,j)=>{let P=B.screen?()=>h(B.screen):B.open,M=B.change&&
(_=>{K(j),B.change(_)});return{...B,change:M,open:P&&(()=>{K(j),P(),f()})}}),E=p?s:s==null?v:Math.max(0,C.findIndex(B=>B.id===s)),k=C[E],K=o(B=>{i(p?B:C[B]?.id),c(!0)},"point"),S=o(B=>Math.max(p?ad:0,
Math.min(C.length-1,E+B)),"next"),R=o(B=>S(B)!==E&&K(S(B)),"move");return d.current=(B,j)=>{if(B==="Escape")u();else if(l)if(B==="ArrowUp")R(-1);else if(B==="ArrowDown")R(1);else if(B==="ArrowLeft"||B===
"ArrowRight"){let P=B==="ArrowLeft"?-1:1;E===ad?p(P):k?.change?.(P)}else if(B==="Enter"&&j)(k?.pick??k?.open)?.();else return!1;else return B==="ArrowUp"||B==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(sk,{at:l?E:null,onHover:o((B,j)=>{K(B),g(j)},"onHover"),onLeave:o(
B=>{c(!1),b(B)},"onLeave"),onPoint:K,rows:C}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:ok(C,!!p,!l).map(([B,j])=>m("span",{children:[a("kbd",{children:B}),
j]},j))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(B=>B.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(i2,"OptionsBody");function a2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(a2,"Title");function ik({ctx:e,studio:t,
onClose:n,tabs:r=nk}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=L(null),f=L(null),g=L(!1),b=L(!1),x=L(null),y=r.find(S=>S.id===s),A=d.at(-1);I(()=>{let S=h.current,
R=S.ownerDocument,B=R.activeElement,j=new R.defaultView.MutationObserver(()=>{let P=R.activeElement;(P===R.body||S.contains(P)&&P.matches(":disabled"))&&(S.querySelector(".cs-opt-dlg-box")??S).focus({
preventScroll:!0})});return j.observe(S,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{j.disconnect(),B?.focus?.({preventScroll:!0})}},[]),I(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let w=o((S,R)=>{i(S),c(R),v(!1),h.current?.focus?.({preventScroll:!0})},"pick"),v=o(S=>u(R=>({...R,lit:S})),"setLit"),C=o(S=>u(R=>({...R,screens:S(R.screens)})),"setScreens"),E=o(S=>{let R=!g.
current;u(B=>{let j=S(B.screens);return j===B.screens?B:{screens:j,lit:R}})},"turn"),k=A?{at:A.at,onBack:o(()=>E(S=>S.at(-1)?.key===A.key?S.slice(0,-1):S),"onBack"),setAt:o(S=>C(R=>[...R.slice(0,-1),{
...R.at(-1),at:S}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(S=>w(s2(r,s,S),ad),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:o(S=>{S.target===S.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(S=>{g.current=S.detail>0},"onClickCapture"),onFocus:o(S=>{x.current=b.current?S.target:null},"onFocus"),onKeyDown:o(S=>{S.stopPropagation(),
g.current=!1,b.current=!1,!(S.metaKey||S.ctrlKey||S.altKey||S.shiftKey)&&f.current?.(S.key,S.target===S.currentTarget)&&(v(!0),S.preventDefault(),S.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:o(S=>{S.target.closest(".cs-opt-dlg-slot")||lm(S,S.currentTarget)},"onKeyDownCapture"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
a(a2,{screens:d}),a(i2,{...k,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&l===ad?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(S=>a("button",
{"aria-selected":S.id===s,onClick:o(()=>w(S.id,0),"onClick"),role:"tab",type:"button",children:S.label},S.id))}),ctx:e,keys:f,lit:p,onHover:o(S=>{let R=h.current?.querySelector("button:focus");R&&!S.contains(
R)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(S=>{let R=S.ownerDocument.activeElement;R===x.current&&S.contains(R)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:o(S=>E(R=>[...R,{...S,at:null,key:Symbol(S.title)}]),"onOpen"),setLit:v,studio:t},A?d.map(S=>S.title).join("/"):s)]})})}o(ik,"OptionsMenu");function l2(e,t){let n=Ye(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(l2,"storedTab");function c2({page:e,shell:t}){let[n,r]=N(()=>l2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(c2,"TabbedPage");function cm({page:e,shell:t}){return Array.isArray(e.tabs)?a(c2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(cm,"PageView");var d2=he(null),cd="emulatorGame";function ak(e){let t=Ye(e,cd);return typeof t=="string"&&t?t:null}o(ak,"pickedGame");function lk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=L(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(lk,"useMountedGame");function ka(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(ka,"playerBackend");var ld=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function ck({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:s,buildPlayer:i}){
let l=je(),c=L(null),d=L(!1),p=L(null),u=_e(),h=it().selection,f=ka(u,h),g=n.data?.routeRevision??0,b=e==="ok",x=b&&t()&&Bn(u,f.route,g),y=b||e==="checking",A=c.current,w=A&&Bn(A.owner,A.route,A.revision),
v=w&&A.key===f.key,C=v||w&&A.owner===u&&A.connection===f.connection&&!!A.route!=!!f.route,E=w&&(y&&A.owner===u||(h?.route?v:u.connectionId===A.owner.connectionId&&(A.route||u.profile===A.owner.profile))),
k=x?{...f,owner:u,revision:g,frameKey:C?A.frameKey:JSON.stringify([f.key,g]),token:v?A.token:{}}:(y||e==="failed")&&E?A:null,K=x;fe(()=>(c.current=k,d.current=K,()=>{d.current=!1}),[k,K]);let S=ie(Pt),
R=S==="page",B=L(null),j=ie(i?.mountedGame??d2),P=!K&&!!(k&&R&&B.current),M=!K&&!!(k&&s==="build"&&i&&(j||p.current===i));fe(()=>{p.current=M?i:null},[M,i]);let _=o(()=>!!(k&&u===_e()&&c.current?.token===
k.token&&Bn(k.owner,k.route,k.revision)),"stillCurrent"),T=o(()=>ka(u,it().selection).key===k.key,"onServingBackend"),G=L(null);fe(()=>{G.current=()=>d.current&&_()&&t()&&T()});let z=k?.token,q=Me(()=>!!(z&&
u===_e()&&z===c.current?.token&&G.current?.()),[u,z]),Y=o(()=>{if(!_()||!ld(k,c.current))return!1;let Q=O.state.focusedSessionId.get()??null,H=l.getQueryData([...Rn,Q,u.profile,u.connectionId,...r.slice(
5)]);return H?.routeVisit!==u.stamp||ld(k,ka(u,H.doctorTarget))},"metadataCurrent");return{liveOwner:S,pageLive:R,frameRef:B,buildFrame:j,retainingEmulator:P,retainingBuild:M,canUseBackend:q,actionsReady:K,
canMovePlayer:o(()=>Y()&&ld(k,ka(u,it().selection)),"canMovePlayer"),readMetadata:o((Q,H)=>vo(Q,Y,()=>H((te,oe)=>{let V=ka(u,it().selection),$=ld(k,V)?V.route:k.route;return $?O.requestProfile($,te,oe):
O.request(te,oe)})),"readMetadata"),canHandoff:!!(k&&f.key===k.key),playerTarget:k?.frameKey??"null",gamesProfile:k?.viaProfile??null,metadataScope:k?.key??null}}o(ck,"usePlayerContinuity");function dk({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:s,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[W,"games",t.profile,t.scope,t.key]:[W,"games",s,i],p=it(),u=o((K,S)=>t?
vo(K,()=>t.current(p),()=>S(t.request)):l(K,S),"read"),h=JSON.stringify(d),[f,g]=N(null);f&&e&&(f.scope!==h||f.id!==c)&&g(null);let b=o(K=>({enabled:(e||!!t)&&K,refetchInterval:K?S=>t&&S.state?.data&&
!S.state.error?yo:3e4:!1,refetchOnWindowFocus:K,staleTime:2e3,retry:!1}),"rules"),x=ke({...b(n),queryKey:[...d,"catalog"],queryFn:o(K=>u(K,S=>vd(S,{catalog:!0})),"queryFn")}),y=ke({...b(r&&!n),queryKey:d,
queryFn:o(K=>u(K,vd),"queryFn"),placeholderData:o(()=>x.data,"placeholderData")}),A=!x.data&&y.data?{...x,data:y.data}:x,w=Array.isArray(y.data?.games)?y.data.games:[],v=(y.data??x.data)?.demo,C={...ho,
...v&&typeof v=="object"?v:{},id:wt},E=f?.scope===h&&f.id===c?x.data?.games.find(K=>K.id===c):null;return{games:y,demo:C,gameList:w,shelf:n?A:y,catalogPick:E,seedPlay:o(K=>g({id:K,scope:h}),"seedPlay")}}
o(dk,"useGamesShelf");function pk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=je();I(()=>rs("games.removed",l=>{let c={queryKey:[W,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(pk,"useRemovedGames");function uk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(uk,"shrinkFrame");function mk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=L(null),u=L(new Set),h=je();return fe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,x=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let v=await i(),C=x(w)?await uk(v):"";if(x(w)){if(!C){f.attempts+=1,A();return}u.current.add(r);try{await Ct(rf,{id:r,png:C}),h.invalidateQueries({queryKey:[W,"games"]})}catch(E){console.
warn("[hermretro] title screen not saved:",xe(E).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),x(w)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(w)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
mk,"useTitleScreen");function fk({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:f,page:g,pageLive:b,playerTarget:x,
readMetadata:y,returning:A,retainingBuild:w,retainingEmulator:v,running:C}){let E=g==="emulator",[k,K]=N(()=>({id:ak(s),reload:0})),[S,R]=N(!1),[B,j]=N(null),[P,M]=N(!1),_=!!(k.id&&k.id!==wt),T=e&&_,G=ke(
{queryKey:[W,"gameBuildStatus",c,k.id,h],queryFn:o(ze=>y(ze,me=>wc(me,k.id)),"queryFn"),enabled:T,refetchInterval:T&&E&&b?5e3:!1,refetchOnWindowFocus:E&&b,retry:!1}),z=G.data?.game,{games:q,shelf:Y,demo:Z,
gameList:le,catalogPick:Q,seedPlay:H}=dk({enabled:e,returning:A,showingGames:g==="games",usingShelf:g==="games"||g==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:k.id});pk({emulator:v?
k.id:null,inline:w?t:null,refetchBuild:G.refetch,refetchShelf:q.refetch,isCurrentGateway:p});let te=Y.isError?Je(Y.error,"list your games"):null,oe=le.find(ze=>ze.id===k.id),V=G.data?.code==="NO_GAME"&&
!G.isFetching&&!G.isError,$=_&&(C||v)&&V,ue=$||k.id===wt||!k.id?Z:z?{...Q??oe,...z}:Q??oe??null,F=lk({frameRef:b?i:null,target:x,profile:c,selection:k,game:ue}),ne=F?null:G.isError?Je(G.error,"read th\
e game build"):te;I(()=>{$&&(K(ze=>({id:null,reload:ze.reload})),Ke(s,cd,null))},[$,k.id]),I(()=>{E&&F&&R(!0)},[E,F?.id]),I(()=>{E&&C&&u===null&&Kt("page")},[E,C,u]),I(()=>()=>nn("page"),[]);let{player:ae,
opened:ye}=Fs({id:F?.id??null,reload:k.reload,game:z,queryFn:za(F?.id,()=>!!ue&&n()),enabled:(C||v)&&S&&!!F&&b,canRequest:e&&!!ue,target:x}),we=L(null),Ie=Ls(G.isError?null:z,ae.data),pe=!!(b&&Ie&&B!==
Ie),J=C&&!l&&(S||E),se=(J||v)&&b&&F&&ae.data?.url&&!ae.isError&&!ae.data.error?`${ye}:${ae.data.url}`:null,ce=!!(J||se)&&b&&E,Be=Mn({ctx:s,frameKey:se,frameRef:i,onAnnotate:o(ze=>ec(s,F,ze,r),"onAnnot\
ate"),visible:ce&&!f}),qe=o(()=>tc(s,F,Be.snap,r),"ask"),De=G.isError?null:z,$e=In(De,e&&E&&b),re=e&&E&&b&&De?.id===F?.id&&$e&&!$e.thumb?De?.id:null,ge=ce&&Be.frame.ready&&!Be.frame.paused,Te=mk({ctx:s,
frameKey:se,frameRef:i,gameId:re,playing:ge,snap:Be.snap,canUseBackend:r});return{ask:qe,bridge:Be,capturesOpen:P,currentBuild:Ie,frameKey:se,game:F,gameError:ne,gameList:le,games:q,libraryError:te,onEmulator:E,
onFrameLoad:Te,play:o(ze=>{as("page",()=>{H(ze),K(me=>({id:ze,reload:me.reload+1})),Ke(s,cd,ze)}),d("emulator")},"play"),player:ae,playerVisible:ce,rebuilt:pe,selected:ue,setCapturesOpen:M,setDismissed:j,
setEmu:K,shelf:Y,showPlayerStage:J,stageRef:we}}o(fk,"useStudioEmulator");var p2=["failed","running","done"];function hk({reset:e}){return p2.includes(e.phase)&&[a("style",{children:Xc},"style"),a(td,{reset:e},"dialog")]}o(hk,"ResetRun");function gk({ctx:e,flow:t}){let n=ie(Pt),r=n==="setup",s=L(null);I(()=>{n===null&&Kt("setup")},[n]),I(()=>()=>nn("setup"),[]);let i=ke({queryKey:[W,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(dn,{id:wt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Mn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Ln,{game:ho,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Fn,{ctx:e,game:ho,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(Zr,{onBring:o(()=>Kt("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(gk,"SetupDemo");function bk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=L(null),h=L(!1),f=L({fetching:!1,at:0,answerAt:0});I(()=>{let g=f.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),I(()=>{if(i==="running"&&(h.current=!0),!p||u.current===p)return;let g=Number(d)*1e3||
0,b=f.current,x=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?b.at>=g:!!(e.data||e.isError)&&x>=g;u.current=p;let A=!h.current&&e.verified&&e.verified===t.data.install.run_id;
h.current=!1,!A&&(!g||!y)&&e.refetch?.()},[p,i,e.isFetching]),I(()=>{let g=s&&s.state!=="done"&&s.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(x=>x.fast===b.fast&&x.pollDoctor===b.pollDoctor?x:
b)},[s?.state,l])}o(bk,"useInstallVerification");var xk=o(e=>[Rn[1],wo[1]].includes(e.queryKey[1]),"backendQuery");async function yk(e,t,n){if(!n())return;let r=_e(),s=mf({rescan:!0}),i=o(()=>it()===s,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:xk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Bn(r,c.route,
d)&&Ga(r,c),"routeCurrent");e.prefetchQuery(wd(l.data)),Wx(e,c,p)}e.invalidateQueries({queryKey:[W],predicate:o(c=>!xk(c)&&c.queryKey[1]!=="player","predicate")})}}o(yk,"refreshStudio");var u2=[["new","New"],["fixed","Fixed"]];function m2({release:e,dated:t}){let n=u2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(m2,
"Release");function Aa({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(m2,{dated:t.length>1,release:n},n.version))}):null}o(
Aa,"ReleaseNotes");function $n({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(D,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(D,{name:"close",size:16})}):null]})}o($n,"UpdateHead");var Hn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),kr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Sa({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(D,{name:"clock",size:13}),e]}):null}o(Sa,"WaitLine");function dd({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(dd,"UpdateButton");function wk({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,I(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a($n,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Aa,{releases:e.notes},"n"),a(Sa,{text:e.blocked},"w"),a(Hn,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(kr,{},"fill"),a(dd,{update:e},"go")]},"f")]})}):
null}o(wk,"UpdateCard");function f2({step:e,waiting:t}){let n=t?.length?pc.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):pc;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(D,{name:"check",size:13}):s===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(f2,"Steps");function h2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(h2,"Findings");var pd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function g2(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a($n,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/pc.length*100}%`}})},"bar"),a(f2,{step:e.step,waiting:e.waiting},"s"),a(Hn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a($n,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[pd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(h2,{review:e.review},"f"):null]},"b"),a(Hn,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(kr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a($n,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:pd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Hn,{children:[r,a(kr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a($n,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:pd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Sa,{text:e.blocked},"w"),a(Hn,{children:[r,a(kr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a($n,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:pd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Hn,{children:[a(kr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a($n,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Aa,{releases:e.
installedNotes},"n"),a(Hn,{children:[m("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),"Ready to use"]},"ok"),a(kr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a($n,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Aa,{releases:e.notes},"n"),e.notes.length?null:m(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(D,{name:"link-external",size:12})]},"new"),a(Sa,{text:e.blocked},"w"),a(Hn,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(kr,{},"fill"),a(dd,{update:e},"go")]},"f")]}}o(g2,"content");var b2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function vk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(b2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:g2(e,s?i:null)})}):null}o(vk,"UpdateDialog");function kk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=L(null),[f,g]=N(0);return I(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,un(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[W,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[W]:null}catch{h.current=null}finally{l.current=!1,un(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(kk,"useMaintenance");function Ak(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Ak,"parts");function Sk(e,t){let[n,r]=[Ak(e),Ak(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Sk,"isNewer");function dm(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Sk(r.version,t)&&(!n||!Sk(r.version,n)))}o(dm,"releasesBetween");var ud=30*6e4,x2=15*6e4,y2=5e3,w2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Ek="updateLater";function pm(e){let t=Ye(e,vn);return t&&typeof t=="\
object"?t:null}o(pm,"pendingUpdate");function v2(e){let t=Ye(e,so);return t&&Ke(e,so,null),t&&Date.now()-Number(t.at??0)<x2?t:null}o(v2,"takeMarker");function k2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(k2,"queuedSentence");var um={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Ck({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=je(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ke({queryKey:[W,"plugin-update",p],queryFn:o(async()=>{let F=await yu(
d);return F?{target:F,row:C0(await sn(F,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:ud,staleTime:ud/2,refetchOnWindowFocus:!1,retry:!1}),f=ke(
{queryKey:[W,"releases"],queryFn:o(async()=>(await Ut(lf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:ud,staleTime:ud/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let F=v2(e);if(F)return{
phase:F.restart?"restart":"done",step:0,announce:!!F.restart,restartFor:"hermes",from:F.from??null};let ne=pm(e);return ne?{phase:"partial",step:0,error:ne.error??null}:{phase:"idle",step:0}}),[x,y]=N(
()=>g.phase==="done"),[A,w]=N(()=>Ye(e,Ek)),v=!!t.data?.restart_needed,C=L(!1),E=L({tried:!1,after:-1}),k=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&O.notify({kind:"\
warning",message:`hermretro was updated. ${um.hermes} to finish loading it.`})},[]);let K=h.data?.row??null,S=h.data?.target??null,R=f.data?.ok?f.data.releases:[],B=dm(R,u),j=B[0]?.version??null,P=!!S&&
(K?.update_available===!0||B.length>0&&!!K&&!K.pinned_sha),M=K?.update_target??null,_=!!(A&&(j&&A.version===j||M&&A.target===M||!j&&!M&&A.version===null)),T=n&&v&&!!d&&!d.linked,G=P&&g.phase==="idle"&&
(!_||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||T,z=ke({queryKey:[W,"update-busy"],queryFn:o(async()=>kn(await uc(k)),"queryFn"),enabled:n&&G,refetchInterval:y2,retry:!1}),q=g.raced&&
(z.dataUpdatedAt??0)>g.racedAt,Y=!q&&g.raced||(Array.isArray(z.data)?z.data:[]);I(()=>{q&&b(F=>({...F,raced:void 0,racedAt:void 0}))},[q]);let Z=o(F=>r?w2(F):s||(Y.length?Hs(Y,F):null),"blockedFor"),le=Z(
"update"),Q=kk({maintain:l,running:n,ready:P,revision:M??j,blocked:le,busy:C,phase:g.phase,enabled:!v&&t.data?.auto_update&&!d?.linked&&!K?.pinned_sha&&Array.isArray(z.data),sampledAt:z.dataUpdatedAt,
confirmInstallIdle:i,queryClient:c}),H=o(()=>{let F={version:j,target:M};w(F),Ke(e,Ek,F)},"later"),te=o(async(F={})=>{if(C.current||!S)return;if(y(!0),le){s||b(we=>({...we,queued:F}));return}C.current=
!0,un(!0),b({phase:"updating",step:0});let ne=!!pm(e),ae;try{let we=null;try{we=await uc(k)}catch(Ie){ae={kind:"failed",error:`Could not reach the hermretro profile (${String(Ie?.message??Ie)})`}}ae??=
await fc({install:S,studio:we,options:F,resume:ne,busy:o(()=>kn(we),"busy"),confirmInstallIdle:i,onStep:o(Ie=>b(pe=>({...pe,step:Ie})),"onStep"),onWaiting:o(Ie=>b(pe=>({...pe,waiting:Ie})),"onWaiting"),
installed:o(()=>Ke(e,vn,{at:Date.now(),error:null}),"installed"),refused:o(()=>Ke(e,vn,null),"refused"),remember:o(Ie=>{Ke(e,vn,null),Ke(e,so,{...Ie,from:u})},"remember")})}finally{C.current=!1,un(!1)}
c.invalidateQueries({queryKey:[W]}),ae.kind==="partial"||pm(e)&&["failed","blocked"].includes(ae.kind)?(Ke(e,vn,{at:Date.now(),error:ae.error??null}),b({phase:"partial",step:0,error:ae.error??null})):
ae.kind==="updated"?b({phase:ae.restart||!ae.pageRefreshed?"restart":"done",step:2,restartFor:ae.restart?"hermes":"app",from:u}):ae.kind==="current"?(b({phase:"idle",step:0}),y(!1),H(),O.notify({kind:"\
success",message:"hermretro is already up to date."})):ae.kind==="busy"?b(we=>({phase:ne?"partial":"idle",step:0,error:ne?we.error??null:null,queued:ne?!1:F,raced:ae.chats,racedAt:z.dataUpdatedAt??0})):
ae.kind==="review"?b({phase:"review",step:0,review:ae}):b({phase:"failed",step:0,error:ae.error})},"start"),oe=o(async()=>{if(C.current)return;C.current=!0,un(!0),b({phase:"updating",step:1});let F;try{
let ne=null;try{let ye=_e();ne=await uc(k)??{...ye.discovery.selection,owner:ye}}catch(ye){F={kind:"failed",error:`Could not reach the hermretro profile (${String(ye?.message??ye)})`}}let ae=await yu(
d);!F&&!ae&&p&&p!==Ee&&(F={kind:"failed",error:`Could not reach the ${p} profile, where hermretro is installed`}),F??=await hc({install:ae,studio:ne,busy:o(()=>kn(ne),"busy"),confirmInstallIdle:i,loadedNow:o(
()=>Ke(e,so,{result:"updated",restart:!1,at:Date.now(),from:u}),"loadedNow")})}finally{C.current=!1,un(!1)}(F.kind!=="reloaded"||!F.pageRefreshed)&&Ke(e,so,null),F.kind==="busy"?(E.current={tried:!1,after:Date.
now()},b({phase:"idle",step:0})):F.kind==="failed"?b({phase:"partial",step:0,error:F.error,reloadOnly:!0}):b({phase:F.kind==="reloaded"&&F.pageRefreshed?"done":"restart",step:2,restartFor:F.kind==="re\
start"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[W]})},"reload"),V=T&&["idle","failed"].includes(g.phase)&&Array.isArray(z.data)&&(z.dataUpdatedAt??0)>E.current.after&&!Z("reload");I(()=>{
v||(E.current={tried:!1,after:-1})},[v]),I(()=>{V&&!E.current.tried&&!C.current&&(E.current={...E.current,tried:!0},oe())},[V,Q]),I(()=>{g.queued&&g.phase==="idle"&&!le&&!C.current&&te(g.queued)},[g.queued,
g.phase,le]);let $=g.phase,ue=o(()=>b(F=>F.phase==="done"?{phase:"idle",step:0}:F),"finished");return{visible:$!=="idle"||P,ready:P,card:P&&$==="idle"&&!g.queued&&!x&&!_,checked:!!K,linked:!!d?.linked,
phase:$,step:g.step,blocked:g.queued&&le&&!s?k2(Y,r):le,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:j,notes:B,installedNotes:g.from?
dm(R,g.from,u):R.filter(F=>F.version===u),restartAdvice:um[g.restartFor]??um.hermes,open:x,setOpen:o(F=>{y(F),F||ue()},"setOpen"),start:o(()=>{te()},"start"),finish:o(()=>{g.reloadOnly?oe():te()},"fin\
ish"),agree:o(()=>{te(g.review?.retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:H,whatsNew:o(()=>{e.os?.openExternal?.(As.releases)},"whatsNew"),openPlugins:o(()=>O.
navigate(ns),"openPlugins")}}o(Ck,"usePluginUpdate");function mm(e,t,n,r=null){let s=e==="build";return{page:e,visit:t,workspace:n,buildSelection:s?r:null,buildPending:[],buildPlayer:s?Df():null}}o(mm,"pageVisit");function Kk({ctx:e}){let[t,n]=N({fast:!0,
pollDoctor:!1}),r=vu(e),s=r.workspace,i=de(()=>({...e,workspace:s,openedAt:Date.now()}),[e,s,r.awaiting]),l=Cf({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||!!r.
buildReady,checkTools:!r.buildReady});return a(Hi.Provider,{value:l.backend==="ok",children:a(Fa.Provider,{value:l.canOpenPlayer,children:a(A2,{ctx:e,buildCtx:i,backendState:l,setPolling:n,flow:r})})})}
o(Kk,"StudioPage");function A2({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:s}){let i=je(),[l,c]=ea(e),[d,p]=N(()=>{let Ne=Ye(e,"page","build");return mm(Ju(Ne)?Ne:"build",0,t.workspace)}),u=d.page,
{backend:h,canOpenPlayer:f,doctor:g,gateway:b,isCurrentGateway:x,status:y,statusKey:A}=n,w=y.isFetching||g.isFetching,v=h==="ok",C=ta({backend:h,doctor:g,memory:l,status:y}),E=it(),k=v?y.data.via_profile??
null:null,K=v?!k&&!!y.data.profile?.is_studio:null;fe(()=>{K!==null&&hf(E,K)},[E,K]);let S=L(null);(S.current===null||y.data&&!y.isFetching)&&(S.current=y1(y.data));let R=A1(S.current),B=R.find(Ne=>Ne.
id===u)??R[0],j=B.id,P=de(()=>j===u&&d.workspace===t.workspace?d:mm(j,d.visit+1,t.workspace),[j,u,d,t.workspace]);fe(()=>{v&&P!==d&&p(Ne=>Ne===d?P:Ne)},[v,P,d]);let{buildSelection:M,buildPending:_,buildPlayer:T,
visit:G}=P,z=Me(Ne=>{p(rt=>rt.page==="build"&&rt.visit===G?Ne(rt):rt)},[G]),q=Me(Ne=>{z(rt=>rt.buildSelection===Ne?rt:{...rt,buildSelection:Ne})},[z]),Y=o(Ne=>{z(rt=>({...rt,buildPending:Ne(rt.buildPending)}))},
"changeBuildPending"),Z=!!y.data?.hardware_enabled,le=v&&(!!(g.data||g.verified)||g.isError),[Q,H]=N(null),te=L(null),oe=!!Q&&Q.session===s.data?.session&&Q.installation===s.data.installation&&Q.owner===
s.binding?.owner&&Q.revision===s.binding.revision,V=Vs(s.data)&&(!s.buildReady||oe)||oe&&s.data.state==="ready"&&s.data.studio_route||s.arrived&&h==="checking";I(()=>{Q&&(!oe||!V)&&H(null)},[Q,oe,V]);
let $=V||s.state!=="ready"&&!s.buildReady&&!s.reconciling,ue=oe?"emulator":"build",F=C.find(Ne=>Ne.id==="toolchain"),ne=v&&F?.state==="todo",ae=s.state==="ready"&&v,ye=hu({ctx:e,enabled:ae,polling:ae&&
ne}),we=Ck({ctx:e,installing:ye.starting||ye.busy,installError:ye.updateBlock,confirmInstallIdle:ye.confirmIdle,maintain:s.request,running:ae,status:y}),Ie=Bo(v?Ct:null);bk({doctor:g,install:ye,setPolling:r,
studioActive:ae,toolchainStep:F});let pe=o((Ne,rt=null)=>{if(!R.some(ln=>ln.id===Ne))return;let Ae=o(()=>{p(ln=>Ne===ln.page&&rt===null?ln:mm(Ne,ln.visit+1,t.workspace,rt)),Ke(e,"page",Ne)},"visitPage");
T&&(Ne!==u||rt!==null)?T.leave(Ae):Ae()},"go"),J=L(pe);J.current=pe,I(()=>Kf((Ne,rt)=>J.current(Ne,rt)),[]);let se=L(null);fe(()=>{if(!s.arrived)return;let Ne="buildHandoff:"+s.data.installation,rt=s.
data.session;se.current===Ne+rt||Ye(e,Ne)===rt||(se.current=Ne+rt,Ke(e,Nr(t,"buildSelected"),"new"),Ke(e,Ne,rt),J.current("build","new"))},[e,s.arrived,s.data?.installation,s.data?.session]);let ce=o(
()=>yk(i,y,x),"refresh"),Be=o(()=>{c({hardwareWanted:!0}),O.navigate(ts)},"setUpDevice"),qe=ck({backend:h,canOpenPlayer:f,status:y,statusKey:A,page:j,buildPlayer:T}),{pageLive:De,frameRef:$e,readMetadata:re,
retainingBuild:ge,actionsReady:Te,canUseBackend:Oe,canHandoff:ze,canMovePlayer:me}=qe,[Ge,Re]=N(!1),En=String(ie(is).id),an=!$&&Ge,St=nd(e),Qe=ku(e,Au,ja(y.data?.doctorTarget?.route??null,f)),ve=fk({...qe,
returning:s.returning,canOpenPlayer:f,ctx:e,gated:$,go:pe,isCurrentGateway:x,optionsOpen:Ge,page:j,running:v}),at=ge||!v&&ve.playerVisible,yt={ambientStudio:!!K,draftFocus:te,preparing:V?s.data:null,setupModel:s.
setupModel,ctx:V||j==="build"?t:e,page:j,go:pe,refresh:ce,refreshing:w,backend:h,doctor:g,gateway:b,status:y,viaProfile:k,install:ye,pluginUpdate:we,hardwareOn:Z,setUpDevice:Be,buildSelection:M,buildPending:_,
buildPlayer:T,retainingBuild:ge,changeBuildPending:Y,selectBuild:q,games:ve.shelf,gameList:ve.gameList,libraryError:ve.libraryError,gamesChanged:o(()=>{i.invalidateQueries({queryKey:[W,"games"]})},"ga\
mesChanged"),play:ve.play,player:{game:ve.game,gameError:ve.gameError,query:ve.player,focused:ve.bridge.focused,rebuilt:ve.rebuilt,capturesOpen:ve.capturesOpen,ask:ve.ask,fullScreen:o(()=>{ve.stageRef.
current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>ve.setDismissed(ve.currentBuild),"later"),reload:o(()=>ve.setEmu(Ne=>({id:ve.game.id,reload:Ne.reload+1})),"reload"),refresh:o(
()=>{ce(),ve.setEmu(Ne=>({id:Ne.id,reload:Ne.reload+1}))},"refresh"),toggleCaptures:o(()=>ve.setCapturesOpen(Ne=>!Ne),"toggleCaptures")}},tn=!$&&(v||at),Ea=de(()=>({key:qe.playerTarget,actionsReady:Te,
canUseBackend:Oe}),[qe.playerTarget,Te,Oe]),ri=v?null:a(U1,{backend:h,gateway:b,onRefresh:ce,refreshing:w,status:y},"off"),oi=tn?a(eo.Provider,{value:Ea,children:a(cm,{page:B,shell:yt},j==="build"?j+t.
workspace:j)},"page"):V?oe?a(gk,{flow:s,ctx:e},s.data.session):a(cm,{page:Ju("build"),shell:yt},"draft"):$?a(wu,{flow:s,ctx:e},"first-run"):ri,mo=V?oe?"flush":"build":$?"cs-fr-pad":tn?B.pad??null:null,
Ar=ae&&le&&!$?C.find(Ne=>!Ne.hardware&&!Ne.complete):null,Cn=tn&&B.OverPlayer?a(B.OverPlayer,{shell:yt},"over"):null,fo=ve.showPlayerStage||ve.frameKey?De?a(Fn,{ctx:e,frameKey:ve.frameKey,frameRef:$e,
game:ve.game,gameError:ve.gameError,onLoad:ve.onFrameLoad,player:ve.player,ready:ve.bridge.frame.ready,stageRef:ve.stageRef,visible:ve.playerVisible,over:Cn},"player"):ve.onEmulator?a(Zr,{onBring:o(()=>Kt(
"page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(xm,{className:an?"h-full cs-opt-lock":"h-full",style:{height:"100%",containerType:"size"},children:m("div",{className:"\
cs-page","data-page":V?ue:j,inert:s.reconciling||s.awaiting||void 0,style:{visibility:s.reconciling?"hidden":void 0,"--cs-hermes":`url("${_1.hermes}")`,"--cs-cart":Ie?`url("${Ie.cart}")`:void 0},children:[
a(_c,{},"style"),!$&&a(wk,{update:we},"update-card"),!$&&a(vk,{update:we},"update-dialog"),a(hk,{reset:St},"reset-run"),V?a(am,{pages:R.filter(Ne=>["build","games","emulator"].includes(Ne.id)),nav:{page:ue},
progress:a(xu,{flow:s,onBuild:oe?()=>H(null):null},s.data.operation),onGo:o(Ne=>H(Ne==="emulator"?{session:s.data.session,installation:s.data.installation,owner:s.binding.owner,revision:s.binding.revision}:
null),"onGo")},"early-nav"):$?null:a(am,{nav:{page:j,playing:!!(fo&&ve.game&&ve.player.data?.url)},onGo:o(Ne=>{Re(!1),pe(Ne)},"onGo"),onRefresh:ce,progress:s.buildReady?a(xu,{flow:s},s.data.operation):
null,options:{toggle:o(()=>{!Ge&&g.verified&&g.refetch(),Re(Ne=>!Ne)},"toggle"),menu:Ge?a(ik,{ctx:e,onClose:o(()=>Re(!1),"onClose"),studio:{games:ve.gameList,read:re,ready:Te,scope:qe.metadataScope,status:y.
data,statusKey:A,steps:C,updateSetup:c,deviceSoftware:Qe,reset:St}},En):null},pages:R,update:we,viaProfile:k},"nav"),m("div",{className:mo?`cs-pad ${mo}`:"cs-pad",inert:an||void 0,children:[a(L1,{ctx:e},
"background"),Ar?a(gu,{step:Ar},"repair"):null,oi,$?null:fo,!$&&mo&&ze&&ve.selected&&B.BelowPlayer?a(B.BelowPlayer,{shell:yt,canMovePlayer:me},"side"):null,!$&&at?ri:null,mo?null:a(Kg,{ctx:e},"foot")]},
"pad")]})})}o(A2,"StudioContents");var fae={id:W,name:"hermretro",register(e){Ef(e),S1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(P1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:gm,data:{
path:es},render:o(()=>a(Kk,{ctx:e}),"render")},{id:"nav",area:wm,order:60,data:{codicon:"game",label:"HermRetro",path:es}},{id:"open",area:hm,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>O.navigate(es),"run")}}])}};export{fae as default};
