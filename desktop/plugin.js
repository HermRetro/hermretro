/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 d748c8eb27bcefdade391e52ca348842d5bae3b46c1c0d9d7c3e30d879b9ccff
 * body: sha256 0909d327cbd439a8d281e4eca7d205f01967b07e8c603473df06f816fbda78ac
 */
var Ik=Object.defineProperty;var o=(e,t)=>Ik(e,"name",{value:t,configurable:!0});import{atom as he,Button as U,Codicon as O,CopyButton as ns,Dialog as ct,DialogContent as dt,DialogFooter as jt,DialogHeader as it,DialogTitle as at,host as G,Input as Ka,ListRow as wm,MessageTextContent as ai,
PALETTE_AREA as vm,randomUuid as Yn,ROUTES_AREA as km,SandboxedFrame as Am,ScrollArea as Sm,SegmentedControl as Em,SIDEBAR_NAV_AREA as Cm,Tip as St,ToolsetConfigPanel as Km,useQuery as ve,useQueryClient as je,
useTheme as Nm,useValue as ie}from"@hermes/plugin-sdk";import{createContext as Rt,createElement as L2,memo as Kr,useCallback as Me,useContext as Ye,useEffect as D,useId as Na,useLayoutEffect as me,useMemo as de,
useRef as L,useState as N,useSyncExternalStore as Bm}from"react";import{Fragment as Ve,jsx as a,jsxs as m}from"react/jsx-runtime";var q="hermretro",rs="/hermretro",wt="demo",bo={id:wt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ee="hermretro",Rm=`hermes plugins enable ${q}`,os=`/settings?tab=plugins&agent=${q}&profi\
le=${Ee}`,ss=`/capabilities?tab=plugins&plugin=${q}`,Ae="HermRetro";function Nr(e="accounts",t=Ee,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Nr,"providerSettings");function Dk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(Dk,"createEv\
ents");var li=Dk(),is=o((e,t)=>li.on(e,t),"on"),Qn=o((e,t)=>li.emit(e,t),"emit");function Cn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(Cn,"createRegistration");var xe=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
plugin.${q}.benchmark_batch_delete`,benchmark_compare:`plugin.${q}.benchmark_compare`,benchmark_cover:`plugin.${q}.benchmark_cover`,benchmark_export:`plugin.${q}.benchmark_export`,benchmark_keep:`plug\
in.${q}.benchmark_keep`,benchmark_lineup_delete:`plugin.${q}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${q}.benchmark_lineup_save`,benchmark_play:`plugin.${q}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${q}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${q}.benchmark_prompt_save`,benchmark_rate:`plugin.${q}.benchmark_rate`,benchmark_run:`plugin.${q}.benchmark_run`,benchmark_run_start:`\
plugin.${q}.benchmark_run_start`,benchmark_run_stop:`plugin.${q}.benchmark_run_stop`,benchmark_runs:`plugin.${q}.benchmark_runs`,benchmark_setup_save:`plugin.${q}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${q}.benchmark_timeline`,benchmark_transcript:`plugin.${q}.benchmark_transcript`,build:`plugin.${q}.build`,build_restore:`plugin.${q}.build_restore`,builds:`plugin.${q}.builds`,capture_image:`p\
lugin.${q}.capture_image`,captures:`plugin.${q}.captures`,device_install:`plugin.${q}.device_install`,doctor:`plugin.${q}.doctor`,first_run:`plugin.${q}.first_run`,game_build_status:`plugin.${q}.game_\
build_status`,game_check_updates:`plugin.${q}.game_check_updates`,game_contributions:`plugin.${q}.game_contributions`,game_delete:`plugin.${q}.game_delete`,game_go_back:`plugin.${q}.game_go_back`,game_image:`\
plugin.${q}.game_image`,game_inspect:`plugin.${q}.game_inspect`,game_install:`plugin.${q}.game_install`,game_jobs:`plugin.${q}.game_jobs`,game_share:`plugin.${q}.game_share`,game_share_setup:`plugin.${q}\
.game_share_setup`,game_thumb:`plugin.${q}.game_thumb`,game_update:`plugin.${q}.game_update`,game_updates:`plugin.${q}.game_updates`,games:`plugin.${q}.games`,install:`plugin.${q}.install`,page_art:`p\
lugin.${q}.page_art`,player:`plugin.${q}.player`,plugin_setting:`plugin.${q}.plugin_setting`,presentations:`plugin.${q}.presentations`,releases:`plugin.${q}.releases`,remove_tools:`plugin.${q}.remove_\
tools`,reset:`plugin.${q}.reset`,reset_plan:`plugin.${q}.reset_plan`,skins_folder:`plugin.${q}.skins_folder`,status:`plugin.${q}.status`,studio_profile:`plugin.${q}.studio_profile`}),Mm=xe.asset,Pm=xe.
asset_info,Tm=xe.asset_restore,_m=xe.assets,Im=xe.benchmark,Dm=xe.benchmark_batch_delete,Om=xe.benchmark_compare,Gm=xe.benchmark_cover,Lm=xe.benchmark_export,Fm=xe.benchmark_keep,zm=xe.benchmark_lineup_delete,
jm=xe.benchmark_lineup_save,Um=xe.benchmark_play,Wm=xe.benchmark_prompt_delete,qm=xe.benchmark_prompt_save,$m=xe.benchmark_rate,Hm=xe.benchmark_run,Ba=xe.benchmark_run_start,Ym=xe.benchmark_run_stop,Qm=xe.
benchmark_runs,Vm=xe.benchmark_setup_save,Jm=xe.benchmark_timeline,bd=xe.benchmark_transcript,xd=xe.build,Xm=xe.build_restore,Zm=xe.builds,ef=xe.capture_image,tf=xe.captures,nf=xe.device_install,ci=xe.
doctor,Kn=xe.first_run,rf=xe.game_build_status,of=xe.game_check_updates,xo=xe.game_contributions,di=xe.game_delete,sf=xe.game_go_back,af=xe.game_image,Vn=xe.game_inspect,pi=xe.game_install,lf=xe.game_jobs,
ui=xe.game_share,Jn=xe.game_share_setup,cf=xe.game_thumb,yd=xe.game_update,$2=xe.game_updates,df=xe.games,Xn=xe.install,pf=xe.page_art,pn=xe.player,uf=xe.plugin_setting,Ra=xe.presentations,mf=xe.releases,
mi=xe.remove_tools,ff=xe.reset,wd=xe.reset_plan,hf=xe.skins_folder,Mt=xe.status,Ma=xe.studio_profile;var Ok=Cn(),yo,Gk=0,Pa,pt=he(0),wo=he(0),as=new Map,Zn=new Map;function gf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(gf,"newDiscovery");function ls(){try{
return G.state.profile?.get?.()??null}catch{return null}}o(ls,"activeProfile");var Yt=o(()=>G.activeConnectionId?.()??G.state.connectionId?.get()??null,"ambientConnection");function _e(){let e=Yt(),t=ls();
if(yo?.connectionId!==e||yo?.profile!==t){let n=yo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?as.set(n.key,s):as.delete(n.key)}yo=
{connectionId:e,profile:t,key:r,id:++Gk,stamp:Symbol(),discovery:gf(as.get(r))},n&&Pa?.(n)}return yo}o(_e,"routingVisit");var cs={get:_e,listen(e){let t=G.state.connectionId?.listen?.(e),n=G.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function bf(e,t){Pa=t;let n=Ok(e,()=>{let r=yo;yo=void 0,Pa=void 0,as.clear();for(let{pending:s}of Zn.values())for(let i of s)i();Zn.clear(),r&&t(r)});n.add(G.state.
connectionId?.listen?.(_e)),n.add(G.state.profile?.listen?.(_e))}o(bf,"watchRouting");var nt=o(()=>_e().discovery,"currentRouting");function xf({owner:e=_e(),rescan:t=!1}={}){if(e!==_e())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=gf(null,t?0:r,n),Pa?.(e),e.discovery}o(xf,"forgetRoute");var vd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Ta=o((e,t)=>vd(t?.connectionId??
e.connectionId,Xe(t)??e.profile),"targetRouteKey"),_a=o((e,t)=>(Zn.get(e)?.deletedAt??0)>t,"deletedAfter"),Bn=o((e,t,n=0)=>!_a(Ta(e,t),n),"routeStillPresent");async function fi(e,t,n={},r,s=pt.get()){
let i=Ta(e,t),l=o(()=>!_a(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Zn.get(i)??{deletedAt:0,pending:new Set};Zn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h={...n,sync:!1},f=t?G.requestProfile(t,Mt,h,r):G.request(Mt,h,r);u=await Promise.race([f,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Zn.
get(i)===c&&Zn.delete(i)}return{data:u,stillPresent:l,revision:s}}o(fi,"readRouteStatus");function yf(e,t){let n=_e(),r=vd(t?.connectionId??e.connectionId,Xe(t)??Ee),s=Zn.get(r)??{deletedAt:0,pending:new Set};
s.deletedAt=pt.get()+1,Zn.set(r,s);let i=o((c,d)=>c?.route&&vd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of as)i(d)&&as.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.
selection=null),l.scannedAt=0;for(let c of s.pending)c();pt.set(s.deletedAt)}o(yf,"forgetDeletedStudio");var Nn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermr\
etro profile is not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function wf(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,wo.set(wo.get()+1))}o(wf,"setAmbientS\
tudio");function ut(){let{selection:e,ambientStudio:t}=nt();return e?.profile===Ee?e:t||ls()===Ee?{route:null,profile:null}:null}o(ut,"studioTarget");var er=o(()=>ut()?.route?.connectionId??Yt(),"stud\
ioConnection"),vf=3e4;function Xe(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(Xe,"routeProfile");async function Lk(e,t){if(typeof G.profileRoutes!="function"||typeof G.requestProfile!=
"function")return[];let n=await G.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(Xe(s)===Ee)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(Lk,"profileRoutes");async function*kf(e,t,n){let r=pt.get(),s=new Set;for(;t();){let i=pt.get(),l=await Lk(e,t),c=n?l.filter(d=>Xe(d)===Ee):l.filter(d=>(d?.profile??Xe(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=Ta(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await fi(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:Xe(d),stillPresent:h,revision:r})}catch{}if(n&&!_a(p,r))return}}if(!c.some(d=>_a(Ta(e,d),i)))return}}o(kf,"probeRoutes");async function kd(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=kd(e),"resume")}}o(kd,"nextCandidate");function Af(e,t){return kd(kf(e,t,!1))}o(Af,"findRoute");function Sf(e,t){return kd(
kf(e,t,!0))}o(Sf,"readStudioRoute");var Ia=he(0),Da=o(()=>Ia.set(Ia.get()+1),"toolsChanged"),vo=15e4;function ko(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||Xe(e.route)===Ee))}o(ko,"verifiedStudio");function Ef(e){if(!ko(e))return null;let{owner:t,route:n,revision:r,data:s}=e,i=n?Ee:null,l=n?.connectionId??t.connectionId,
c=o(d=>t===_e()&&r===pt.get()&&d===nt(),"current");return{key:JSON.stringify([t.id,r,i,l,s.installation,s.session,s.snapshot,s.operation]),operation:s.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:o((d,p)=>n?G.requestProfile(n,d,p):G.request(d,p),"request"),async status(d,p){if(!c(d))return null;let u=await fi(t,n,{sync:!1},void 0,r);if(!p()||!c(d)||!u.stillPresent())
return null;if(!u.data?.ok)return u;if(!u.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let h={route:n,profile:i??t.profile,connectionId:l};
return{...u,data:{...u.data,via_profile:i,doctorTarget:h}}}}}o(Ef,"returningStudio");var Fa=Rt(()=>!0);function ye(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ye,"describeRequestError");var Cf=he(
null);function Nf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ls(),connectionId:Yt()}}o(Nf,"backendTarget");async function Ad(e,t,n,r,s=null,i=null){let l=Nf(
s,i);return t===Mt?{...await fi(e,s,n,r),profile:i,target:l}:{data:s?await G.requestProfile(s,t,n,r):await G.request(t,n,r),profile:i,target:l}}o(Ad,"requestBackend");function Ut(e,t={},n){let r=_e(),
s=r.discovery;return Bf(r,s,()=>nt()===s,e,t,n)}o(Ut,"callBackend");function Kf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Kf,"keepFallbackProbe");async function Fk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<vf)return;t.scannedAt=Date.now(),Kf(t,Af(e,()=>nt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Kf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Fk,"discoverFallback");async function Bf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ee)try{return await Ad(e,r,s,i,l.route,l.profile)}catch(d){if(!ye(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Ad(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Mt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ye(d).notLoaded||!n()||!t.selection?.route&&(await Fk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Ad(e,r,s,i,p.route,p.profile)}catch(u){throw ye(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Bf,"callDiscoveredBackend");async function zk(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Bf(e,t,n,Mt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ee){
let p=t.adoption??={first:Sf(e,()=>nt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ee&&(t.scan=null,t.selection={route:u.route,profile:Ee}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ee,doctorTarget:Nf(u.
route,Ee)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(zk,"fetchStatus");var Rn=[q,"status"],
Ao=[q,"doctor"],jk=Cn(),Oa;function Sd(e,t){return!t?.doctorTarget||Bn(e,t.doctorTarget.route,t.routeRevision)}o(Sd,"statusTargetPresent");function Ga(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Ga,"statusMatchesSelectio\
n");function Rf(e){bf(e,n=>{Oa?.cancelQueries({queryKey:Rn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),jk(e,()=>{Oa=void 0}).add(pt.listen(()=>{Oa?.invalidateQueries(
{queryKey:Rn,predicate:o(({queryKey:n,state:r})=>!Sd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Rf,"startBackend");function La({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(La,"cancelQuery");async function Uk(e,t,n,r){let s=_e();if(s.profile!==t||s.connectionId!==n)return La(e),null;let i=s.discovery,l=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),c=l?.promise,d=o(()=>nt()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let p=r?await r.status(i,d):await zk(s,i,d);if(!d()||!p)return null;
if(p.stillPresent())return p.data?.ok?(i.ambientStudio=!(p.data.via_profile??null)&&!!p.data.profile?.is_studio,{...p.data,routeVisit:s.stamp,routeRevision:p.revision}):p.data}return null}o(Uk,"fetchS\
tatusForQuery");async function So(e,t,n){if(!t())return La(e),null;try{let r=await n();return t()?r:null}finally{t()||La(e)}}o(So,"fetchWhileCurrent");async function Wk(e,t){if(e?.route)return G.requestProfile(
e.route,ci,{},6e4);if(!e)throw new Error("The toolchain profile is unavailable.");return So(t,()=>e.profile===ls()&&e.connectionId===Yt(),()=>G.request(ci,{},6e4))}o(Wk,"fetchDoctor");function Ed(e,t=ls()){
let n=e?.doctorTarget;return{queryKey:[...Ao,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Wk(n,r),
"queryFn"),staleTime:o(r=>r.state.status==="success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Ed,"doctorQueryOptions");function qk(e,t,n,r){let s=o(({
state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),"settled"),i=e.getQueryCache().findAll({queryKey:Rn}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>s(c)-s(l))[0]?.state;return i?.
status==="success"&&i.data?.ok?i.data:void 0}o(qk,"lastStatus");function Mf({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:s,awaiting:i}){let l=je();D(()=>{Oa=l},[l]);let c=ie(G.state.gateway);
ie(G.state.connectionId??Cf),ie(G.state.profile??Cf),ie(pt);let d=_e(),{connectionId:p,profile:u}=d,h=ie(G.state.focusedSessionId),f=c==="open",g=o(()=>d===_e(),"isCurrentGateway"),b=[...Rn,h??null,u,
p];s&&b.push(s.key);let x=ve({queryKey:b,queryFn:o(P=>Uk(P,u,p,s),"queryFn"),enabled:n&&f,refetchInterval:o(P=>e?4e3:s&&P.state?.data?.ok&&!P.state.error?vo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:o(
()=>qk(l,u,p,s),"placeholderData"),retry:!1}),y=x.data,A=!!y?.ok,w=y?.doctorTarget,S=o(()=>g()&&n&&f&&A&&!x.isError&&Sd(d,y)&&(!w||Ga(d,w)&&(y.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),v=!!(w&&
Sd(d,y)&&(w.route||w.connectionId===p&&w.profile===u)),k=s&&v&&A&&!x.isError&&!y.restart_needed&&y.engine?.present&&y.engine.verified&&y.engine.identity?s.operation:null,E=Ed(x.data,u),K=l.getQueryState?.(
E.queryKey),C=K?.status==="error"||K?.data&&(!K.data.ok||K.data.missing_required?.length!==0),R={...ve({...E,enabled:n&&r&&(!k||t||!!C)&&f&&A&&!x.isError&&v,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,
refetchOnWindowFocus:!1}),verified:k},j="checking";return f?i?j="checking":x.isError?j=ye(x.error).notLoaded?"unavailable":"failed":x.data&&!x.data.ok?j="error":A&&(!s||v&&Ga(d,w))&&(j="ok"):j="offlin\
e",{backend:j,canOpenPlayer:S,connected:f,doctor:R,gateway:c,isCurrentGateway:g,status:x,statusKey:b}}o(Mf,"useBackend");async function Et(e,t={},n){let r=nt().selection?.route;return r?G.requestProfile(
r,e,t,n):G.request(e,t,n)}o(Et,"callStudio");function za(e,t){let n=_e();return r=>n!==_e()||!t()?(La(r),null):Et(pn,{id:e},3e4)}o(za,"studioPlayerRequest");async function Cd(e=Et,{catalog:t=!1}={}){let n=await e(
df,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}o(Cd,"readGamesShelf");async function Ke(e,t={},n,r){
let s=ut();if(!s)throw new Nn;return s.route?r?G.requestProfile(s.route,e,t,n,r):G.requestProfile(s.route,e,t,n):G.request(e,t,n)}o(Ke,"callStudioOnly");function Ze(e,t){let{message:n,notLoaded:r}=ye(
e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}o(Ze,"studioError");function Qe(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(Qe,"stored");function Ce(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ce,"remember");var hi=null;function Pf(e){return hi=e,()=>{hi===e&&(hi=null)}}o(Pf,"lendGo");async function Nd(e,t){try{return await G.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Nd,"insertText");
async function $k(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Nd(t,n))return!0}return!1}o($k,"insertWhenMount\
ed");function ja(e,t){return{target:{profile:e?Ee:null,chatRoute:e},canUseBackend:t}}o(ja,"studioChat");var Kd=o(()=>G.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Bd(e,t,{
fresh:n=!1,target:r=ut(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);G.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Nd(null,t)){Kd();return}if(!s())return;
let c=G.state.focusedSessionId.get();if(c&&await Nd(c,t)){Kd();return}}if(!s())return;if(typeof G.newChat=="function")try{if(await(i?G.newChat(r.chatRoute??i):G.newChat()),await $k(e,"new",t,s)){Kd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);G.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Bd,"sendPromptToChat");var Pt=o(e=>!!e&&e.id!==wt&&e.source!==!0,"chatless");function Qt(e,t,n=null,r=()=>!0){if(r()){if(t.id===
wt)return n?Bd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Pt(t)){if(n&&Qn("games.chatPromptRequested",{game:t,prompt:n}),hi){hi("build",t.id);return}Ce(e,"page","build")&&Ce(e,"buildSelected",t.id),G.
navigate(rs)}}}o(Qt,"openGameChat");var Tf=5e3,_f="modelCatalogs",Hk=4,Rd=new Map,Md=null,gi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ua=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Pd=o((e,t)=>Ua(e).find(n=>n?.slug===
t.slug),"rowOf");function If(e){Md=e??null,Rd.clear()}o(If,"keepCatalogs");function Df(){let e=Qe(Md,_f);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Df,"saved");var Of=o(e=>Rd.get(e)??{providers:Df().
find(([t])=>t===e)?.[1]},"settledOn");function Gf(e,t){let n=gi(e),r=gi(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Gf,"keepListed");function Yk(e,t){let n=Of(e),r=Ua(t).map(s=>s.total_models>gi(s).length?Gf(Pd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Rd.set(e,{providers:r}),Ce(Md,_f,[...Df().filter(([s])=>s!==e).slice(1-Hk),[e,r]])}o(Yk,"settle");var Qk=o((e,t)=>Ua(
t).length?{...t,providers:t.providers.map(n=>Gf(Pd(e,n),n))}:t,"keepModels"),Vk=o((e,t)=>Ua(t).some(n=>gi(Pd(e,n)).some(r=>!gi(n).includes(r))),"leavesOut");function Wa(e,t,n,r,s=()=>!0){return{queryKey:t,
queryFn:o(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),p=e.getQueryData(t),u=p&&p.source===c?p:{answer:Of(c),since:null},h=await r(),f=u.since!==null,
g=f&&d-u.since<Tf;return f&&!g&&!Vk(u.first,h)?(i?.promise===l&&s()&&Yk(c,h),{answer:h,source:c,since:null}):{answer:Qk(u.answer,h),latest:h,source:c,since:g?u.since:Date.now(),first:g?u.first:f?null:
h}},"queryFn"),refetchInterval:o(i=>i.state.status==="success"&&i.state.data.since!==null?Tf:!1,"refetchInterval"),select:o(i=>i.answer,"select")}}o(Wa,"catalogRead");var Tt=he(null),qa=new Set,bi=new Map;function $a(e,t=()=>{}){let n=[...qa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o($a,"afterSaves");var Ct=o((e,t=()=>{})=>{if(Tt.get()!==e&&!bi.has(e)){let n=o(s=>()=>{bi.delete(e),s()},
"settled"),r=$a(n(()=>Tt.set(e)),n(t));r&&bi.set(e,r)}},"claimLive"),rn=o(e=>{bi.get(e)?.(),bi.delete(e),Tt.get()===e&&Tt.set(null)},"releaseLive"),ds=o((e,t)=>Tt.get()===e?$a(t):t(),"leaveLive");var ps=he({});function Lf({gameId:e,...t}){ps.set({...ps.get(),[e]:t})}o(Lf,"notePresented");function Ff(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ke(
Ra,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ye(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:ps.get(),since:n,
capture:s,startedChat:e}}o(Ff,"selectionState");async function Td(e,t){let n=Ff(e,t);return await n.capture(),n}o(Td,"playerSelection");function zf(){let e=he(Ff()),t=he(null),n=null,r=o(i=>ds(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Td():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(zf,"createBuildPlayerVisit");var jf=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Uf=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Wf=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var _d={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},V="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",We="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var qf=`.cs-pr{color:var(--ui-text-primary);font-size:13px;overflow-wrap:anywhere}.cs-pr.cs-b-her{max-width:650px;align-items:flex-start}.cs-pr.cs-b-her:not(:empty){margin:16px 0}.cs-pr.cs-share-body{\
padding-block:18px}
.cs-pr-card{box-sizing:border-box;width:100%;padding:16px;border:1px solid var(--ui-stroke-secondary);border-radius:12px;background:color-mix(in srgb,var(--ui-text-primary) 4%,var(--ui-bg-editor))}.cs\
-pr-card+
.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${We};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr-foot{displa\
y:flex;
align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5px}.cs-pr-info\
{
min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs-pr code,.cs\
-pr
time,.cs-pr-files{font:12px/1.6 ${V};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border:1px solid
color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui-accen\
t)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${We};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${We};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

margin:10px 0;white-space:pre-wrap;max-height:210px;overflow:auto}.cs-pr-news{border-left:2px solid var(--ui-accent);padding-left:12px;line-height:1.6}.cs-pr-dot{background:var(--ui-yellow);width:7px;\

height:7px;border-radius:50%}`;var $f=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var Hf="96px",Yf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Hf}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Hf}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${V};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var us=[],Id=new Set,Qf=o(()=>{for(let e of Id)e()},"changed");function Dd(){return us.length?us[us.length-1].id:null}o(Dd,"wantedBackground");function Vf(e){return Id.add(e),()=>Id.delete(e)}o(Vf,"on\
BackgroundChange");function Br({id:e}){return me(()=>{let t={id:e};return us.push(t),Qf(),()=>{us.splice(us.indexOf(t),1),Qf()}},[e]),null}o(Br,"Background");function Jk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Jk,"noProviderReady");function Jf({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!Jk(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),m("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ee} profile yet.`}),` ${Ae} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ee}\
.`]}),m(U,{onClick:o(()=>G.navigate?.(Nr("accounts",void 0,er())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}o(Jf,"ProviderNoti\
ce");var Xf="buildStartWith",Eo=he(!1),Od=null,Zf=null;function eh(e){Zf=e}o(eh,"setStartPlanListener");function th(e){Od=e??null;try{Eo.set(Od?.storage?.get(Xf,null)==="plan")}catch{}}o(th,"restoreStartPl\
an");function nh(){let e=o(t=>{Eo.set(t),Ce(Od,Xf,t?"plan":"build"),Zf?.(t)},"choose");return[ie(Eo),e]}o(nh,"useStartPlan");function rh(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ee,t.installation,t.session])}o(rh,"studioWorkspace");function Rr(e,t){
return e.workspace?t+":"+e.workspace:t}o(Rr,"workspaceKey");function oh(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Qe(e,t);if(n==null)continue;let r=Rr(e,t);Ce(e,r,n)&&Ce(e,
t,null)}}o(oh,"restoreWorkspace");var xi=new Map;function sh(e){xi.clear(),th(e),eh(t=>{for(let n of xi.values())n.value.get().idea||n.edit({plan:t})})}o(sh,"registerDrafts");function ih(e){let t=Rr(e,"buildNewGame");if(!xi.has(t)){let n=Qe(
e,t),r=he({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Eo.get()}),s=o(l=>{let c={...r.get(),...l};r.set(c),Ce(e,t,c.idea||c.plan!==Eo.get()?c:null)},"edit"),i=o(l=>{r.
get()===l&&s({idea:"",plan:Eo.get()})},"clear");xi.set(t,{value:r,starting:he(!1),edit:s,clear:i})}return xi.get(t)}o(ih,"newGameDraft");var Xk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ha({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:s,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:p,
clear:u}=ih(e),h=ie(c),f=h.idea,g=h.plan?"plan":"build",b=o(v=>p({idea:v}),"setIdea"),x=o(v=>p({plan:v==="plan"}),"setMode"),y=ie(d),A=L(null);me(()=>{let v=A.current;v&&(v.style.height="auto",v.style.
height=`${Math.min(Math.max(v.scrollHeight,66),220)}px`)},[f]),me(()=>{let v=A.current;if(!(!v||!t)){if(t.current){let{start:k,end:E,direction:K}=t.current;t.current=null,v.focus(),v.setSelectionRange(
k,E,K)}return()=>{!n&&v.ownerDocument.activeElement===v&&(t.current={start:v.selectionStart,end:v.selectionEnd,direction:v.selectionDirection})}}},[]);let w=o(async()=>{if(!(!n||!r||d.get()||!f.trim()||
l)){d.set(!0);try{await n({idea:f,name:"",plan:g==="plan"})===!0&&u(h)}finally{d.set(!1)}}},"start"),S=o(v=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(v.key)){v.preventDefault();let k=g===
"build"?"plan":"build";x(k),v.currentTarget.parentElement?.querySelector(`[data-mode="${k}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:y,onChange:o(v=>b(
v.target.value),"onChange"),onKeyDown:o(v=>{v.key==="Enter"&&!v.shiftKey&&!v.nativeEvent?.isComposing&&(v.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:A,rows:3,value:f}),m("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||y||l||!f.trim(),onClick:o(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:y?"Starting…":"Start"},"label")]})]})]}),n&&a(Jf,{options:s},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:Xk.map(v=>m("button",{"aria-checked":g===v.id,className:g===v.id?"cs-b-opt on":"cs-b-opt","data-mode":v.id,onClick:o(
()=>x(v.id),"onClick"),onKeyDown:S,role:"radio",tabIndex:g===v.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:v.title}),a("span",
{children:v.text}),a("em",{children:v.ends})]})]},v.id))})]})}o(Ha,"BuildNewGame");function Ya(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ya,"backgroundOf");var Zk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,eA=/^#[0-9a-f]{6}$/i;var Mr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),yi=o(e=>typeof e=="string"&&e.length<=4e6&&Zk.test(e)?e:"","cleanImage"),ah=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&eA.test(t)):null,"cleanColors");function lh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Mr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Mr(
n,600)]))}o(lh,"cleanMetadata");function tA(e,t){let n=ah(e?.colors),r=ah(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Mr(e?.id,200),name:Mr(e?.name,120),role:Mr(e?.role,40),
metadata:lh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:yi(e?.image)}}o(tA,"cleanMark");var Gd=o(e=>Array.isArray(e)?e.slice(0,20).map(tA).filter(t=>t.id):[],"cleanMarks");function ch(e){
return{target:{name:Mr(e?.target?.name,120),role:Mr(e?.target?.role,40),metadata:lh(e?.target?.metadata)},note:Mr(e?.note,2e3),image:yi(e?.image)}}o(ch,"cleanNote");var dh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},ph={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},uh=o(e=>Object.hasOwn(ph,e)?ph[e]:e.length===1?e.toUpperCase():e,"cap"),nA=new Set(["shift","control","alt","meta","tab","escape"]);function Ld(e){
let t=new Map;for(let[r,s]of Object.entries(dh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!nA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(dh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(uh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Ld,"bindingsFor");var mh=Ld(),wi=mh.buttons;function fh(e,t=mh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?uh(n):null}
o(fh,"gameKey");var mt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),_t=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),SM=Object.freeze(["full","screen","device"]),EM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Co=160,un=144,hh=850/1440,gh=.621177;var oA="input, textarea, select, [contenteditable]",sA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",iA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",bh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),aA=2500;function lA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ya(e.parentElement,getComputedStyle).css,ink:t.color}}o(lA,"appColours");function cA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(cA,"themeCss");function Fd(e,t){let n=e.target;return!fh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(oA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(sA):!e.key.startsWith("Arrow")||!n?.closest?.(iA)}o(Fd,"forwardsGameKey");function Mn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(bh),[u,h]=N([]),f=L(new Map),g=L(0),b=L({}),x=L(),y=L(!s),A=L(!1),w=L(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let S=Me(_=>{try{t.current?.contentWindow?.postMessage(_,"*")}catch{}},
[]),v=Me((_,F={})=>S({cs:"cmd",...F,type:_}),[]),k=Me(()=>v(b.current.visible?mt.RELEASE:mt.HOLD),[]),E=L(""),K=Me(_=>{let F=t.current?cA(lA(t.current)):"";F&&!(_&&F===E.current)&&(E.current=F,v(mt.THEME,
{css:F}))},[]),C=Me(()=>{for(let{key:_,code:F}of w.current.values())v(mt.KEY,{key:_,code:F,down:!1});w.current.clear()},[]),B=Me(()=>{x.current=void 0,p(bh),h([]),w.current.clear(),A.current=!1;for(let _ of f.
current.values())_();f.current.clear()},[]);D(B,[i,B]),D(()=>{if(!s)return;let _=o(F=>{y.current=!!(s.current&&F.target&&s.current.contains(F.target)),y.current||C()},"arm");return window.addEventListener(
"pointerdown",_,!0),window.addEventListener("focusin",_,!0),()=>{window.removeEventListener("pointerdown",_,!0),window.removeEventListener("focusin",_,!0)}},[]);let R=Me((_,F,z=aA)=>new Promise(I=>{let W=++g.
current;f.current.set(W,($=F)=>I($)),v(_,{id:W}),e.setTimeout(()=>{f.current.has(W)&&(f.current.delete(W),I(F))},z)}),[]);D(()=>{let _=o((I,W)=>{let $=f.current.get(I);$&&(f.current.delete(I),$(W))},"\
answer"),F={[_t.LISTENING]:I=>{B(),A.current=I.saves===!0,k(),K(!1)},[_t.FOCUS]:I=>c(!!I.value),[_t.SNAP]:I=>_(I.id,yi(I.url)),[_t.STATE]:I=>{K(!1),x.current=Ld(I.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!I.paused,muted:!!I.muted,annotating:!!I.annotating,recording:!!I.recording})},[_t.MARKS]:I=>h(Gd(I.marks)),[_t.TAKEN]:I=>_(I.id,{image:yi(I.image),marks:Gd(I.marks)}),
[_t.FLUSHED]:I=>_(I.id,I.kept===!0),[_t.NOTE]:I=>{b.current.onAnnotate?.(ch(I))},[_t.LOG]:I=>I.level==="error"&&console.warn("[Chromatic player]",String(I.text??"").slice(0,500))},z=o(I=>{let W=t.current,
$=I.data;W&&I.source===W.contentWindow&&$&&typeof $=="object"&&F[$.cs]?.($)},"onMessage");return window.addEventListener("message",z),()=>window.removeEventListener("message",z)},[]),D(()=>{if(!n)return;
let _=o(F=>{let z=F.type==="keydown",I=F.code||F.key,W=w.current.get(I);if(!z&&W){w.current.delete(I),v(mt.KEY,{...W,down:!1});return}!t.current||!y.current||!Fd(F,x.current)||(F.preventDefault(),F.repeat||
(z&&w.current.set(I,{key:F.key,code:F.code}),v(mt.KEY,{key:F.key,code:F.code,down:z})))},"forward");return window.addEventListener("keydown",_),window.addEventListener("keyup",_),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",_),window.removeEventListener("blur",C),C()}},[n]),D(()=>{if(!n||!i||typeof MutationObserver!="function")return;
K(!0);let _=new MutationObserver(()=>K(!0));return _.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>_.disconnect()},[n,i]),
D(k,[n,i]),D(()=>{let _=o(()=>A.current?{kept:R(mt.FLUSH,!1),resume:o(()=>v(mt.RESUME),"resume")}:null,"save");return qa.add(_),()=>qa.delete(_)},[]);let j=Me(_=>v(mt.PRESS,{action:_}),[]),P=Me(()=>R(
mt.SNAP,""),[]),M=Me(()=>R(mt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:j},marks:u,snap:P,send:v,press:j,takeMarks:M}}o(Mn,"usePlayerBridge");function dA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(dA,"createSlots");var zd=dA();
function Pr({name:e,props:t={},slots:n=zd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Pr,"Slot");var xh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function et({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:xh,pathLength:100}),a("path",{className:"run",d:xh,pathLength:100})]}),a("span",{children:e})]})}
o(et,"Working");var Vt=Rt(null),Hd=Rt(!1),tr=new Map,Pn=new Map,Va=new Set,Tr=new Set,Wd=he(0),yh=200,jd=32*1024*1024,pA=15e3,vi={state:"loading"},wh={state:"none"},Qa=0,Ud=0,qd=!1,vh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),$d=o(e=>tr.get(e)??Pn.get(e),"findAsset"),kh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>pA,"expired");function Yd(e){let t=Pn.get(e);t&&(Qa-=t.bytes,Pn.delete(e),Va.delete(e))}o(Yd,"dropCac\
hedAsset");function uA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Pn.size<yh&&Qa+r<=jd;if(!(r>jd||!e.listeners.size&&!s))for(e.bytes=r,Pn.set(e.
key,e),e.listeners.size||Va.add(e.key),Qa+=r;Pn.size>yh||Qa>jd;)Yd(Va.values().next().value??Pn.keys().next().value)}o(uA,"keepCachedAsset");async function mA(e){let{path:t,version:n,root:r}=e,s=wh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ke(Mm,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(tr.get(e.key)===e&&!(!e.listeners.size&&(tr.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),uA(e);for(let i of e.listeners)i(s)}}o(mA,"loadAsset");
function fA(){for(qd=!1;Ud<4&&Tr.size;){let e=Tr.values().next().value;if(Tr.delete(e),!e.listeners.size){tr.delete(e.key);continue}Ud+=1,mA(e).finally(()=>{Ud-=1,Ah()})}}o(fA,"pumpAssets");function Ah(){
!qd&&Tr.size&&(qd=!0,queueMicrotask(fA))}o(Ah,"scheduleAssetPump");function Qd(e,t,n,r){let s=vh(e,t,n),i=$d(s),l=kh(i);if(i?l?(Yd(s),i.result=vi,i.failedAt=0,Tr.add(i)):Pn.delete(s)&&(Pn.set(s,i),Va.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:vi,failedAt:0},Tr.add(i)),tr.set(s,i),i.listeners.add(r),Ah(),l)for(let c of i.listeners)c(i.result);else i.result!==vi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||tr.get(s)!==i||(Tr.delete(i)||i.result!==vi)&&tr.delete(s)})}}o(Qd,"subscribeAsset");function Ja(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Pn)n(s)&&Yd(r);for(let[r,s]of tr)n(s)&&(tr.delete(r),Tr.delete(s));Wd.set(Wd.get()+1)}o(Ja,"forgetAsset");
function Vd(){return ie(Wd)}o(Vd,"usePutBack");function It(e,t){let n=Vd(),r=Ye(Vt),s=Ye(Hd),i=e?vh(e,t,r):null,l=i&&!s?kh($d(i)):!1,c=Me(d=>e&&!s?Qd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Bm(c,()=>i?$d(
i)?.result??vi:wh)}o(It,"useAsset");function _r(e,t){let n=Ye(Vt),r=It(e,t),{state:s,asset:i}=r,l=L(null);me(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(_r,"useAssetPreview");var Jd=he(!1);function Kt(){return!!Jd.get()}o(Kt,"isUpdating");function Xa(){return!!ie(Jd)}o(Xa,"useUpdating");function mn(e){Jd.set(!!e)}o(mn,"setUpdating");var on="hermretro is updating. You can s\
tart again in a moment.";var Ko="Restart Hermes to load the updated plugin.";function hA(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(hA,"requireAnswer");function ft({owner:e,route:t,revision:n}){return e===_e()&&Bn(e,t,n)}o(ft,"bindingCurrent");function Ir(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Ir,"repairable");async function Sh(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>ft(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await G.requestProfile(s,t,n,r):await G.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(Sh,"readAt");async function lt(e,t,n,r){
return hA(await Sh(e,t,n,r))}o(lt,"requestAt");async function ms(e){return!!(await lt(e,Mt,{sync:!1,restart_only:!0})).restart_needed}o(ms,"restartNeeded");function gA(e,t){let{owner:n,revision:r}=e,s=t?.
route,i=nt();if(!s?.connectionId||s.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!ko(t)||i.selection?.route!==s)return null;let l={owner:n,revision:r,route:s};return lt(l,Kn,
{},5e3).then(c=>!ft(l)||i!==nt()||i.selection?.route!==s||r!==pt.get()||!ko({route:s,data:c})?null:{...l,data:c}).catch(()=>null)}o(gA,"returningProbe");async function ki(e,t){let n=pt.get(),r={owner:e,
revision:n,route:null},s=gA(r,t),i;try{if(i=await lt(r,Kn),i.studio_route||["welcome","conflict"].includes(i.state))return{...r,data:i}}catch(p){if(!ye(p).notLoaded)throw p}if(s&&i?.state==="connect"&&
i.completed&&i.profile_state==="owned"){let p=await s;if(p&&ft(p)&&nt().selection?.route===p.route&&["installation","session","operation","snapshot"].every(u=>i[u]===p.data[u]&&i[u]===t.data[u]))return p}
let c=((typeof G.profileRoutes=="function"?await G.profileRoutes():[])??[]).filter(p=>!p?.connectionId||p.connectionId===(e.connectionId??"local")).sort((p,u)=>+(Xe(u)===Ee)-+(Xe(p)===Ee)),d=!1;for(let p of c){
if(i&&Xe(p)!==Ee)continue;let u={owner:e,revision:n,route:p},h;try{h=await lt(u,Kn)}catch(f){if(ye(f).notLoaded)continue;throw f}if(!(i&&h.installation!==i.installation)){if(h.studio_route||!i)return{
...u,data:h,stale:!h.studio_route&&Xe(p)===Ee};d||=h.session===i.session}}if(i)return{...r,data:i,stale:d};for(let p of[...c.filter(u=>Xe(u)===Ee),null,...c.filter(u=>Xe(u)!==Ee)]){let u={owner:e,revision:n,
route:p};try{let h=await lt(u,Mt,{sync:!1});if(h.plugin?.id==="hermretro"){let f=Xe(p)??h.profile?.name??e.profile,g=c.find(b=>b.connectionId===(e.connectionId??"local")&&b.targetProfile===f&&b.profile===
(p?.profile??e.profile));return{...u,activationRoute:g,data:{state:"legacy",status:h}}}}catch(h){if(!ye(h).notLoaded)throw h}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}
o(ki,"readFirstRun");async function Eh(e,t=!1){let n=await ki(_e());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Sh(n,"model.option\
s",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}o(Eh,"studioModels");var Ai=new WeakMap;async function Ch(e){if(!e)return null;let{owner:t}=e;try{if(!await bA()&&!Ai.has(t))return e;let r=Symbol();Ai.set(t,r);let s=await e.afterInstall();return s?.latest()&&Ai.get(t)===
r&&Ai.delete(t),s}catch(n){throw Ai.set(t,Symbol()),n}}o(Ch,"prepareBuildChat");async function bA(){let e=await Ke(xd,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(Ko):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}o(bA,"waitForPlugins");async function Tn(e){let t=await Ke(xd,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Tn,"buildRpc");var Dr=o(e=>e.key??e.path,"attachmentKey");function Xd(e,t){let n=new Set(e.map(Dr));return[...e,...t.filter(r=>!n.has(Dr(r)))]}o(Xd,"mergeAttachments");var Kh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Zd=new Set(["openai-codex","openai-api"]),No=o((e,t)=>Zd.has(e)&&t?.fast===!0,"hasFastMode"),Si=o((e,t)=>({model:t.model,provider:t.provider,...e&&!No(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function ep(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return s.length===1?s[0]:null}o(ep,"confirmedProvider");function tp(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=ep(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}o(tp,"allowedDraft");function Nh(e,t){if(!ut()||!e?.latest()||e.owner!==_e()||e.source!==er()||e.revision!==pt.get()||e.studio!==wo.get()||!tp(e,t))throw new Error("Choose \
an available studio model.")}o(Nh,"requireDraftRoute");var Ei="chromatic_present_game",Bo="chromatic_rom_build",Bh=new Set([Bo,"chromatic_web_preview"]),Za="chromatic_build_report",Or="delegate_task";var el=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],rp="async_delegation_complete",xA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Je=o(e=>typeof e=="string"?e:"","text"),fn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),nr=o((e,t=220)=>{let n=Je(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ci(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ci,"helperStatus");var Mh=o(e=>e.status!=="working","settled");function yA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(yA,"withTail");
function wA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(wA,"activityOf");function Ph(e={},t,n=Date.now()){let r=t.payload??{},s=Je(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Mh(i))return e;let c=t.type==="subagent.complete",d=c?Ci(Je(r.status),!0):
"working",p=t.type==="subagent.tool"&&Je(r.tool_name)?{name:r.tool_name,text:nr(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&nr(r.text)?{text:nr(r.
text)}:null,h=fn(r.duration_seconds),f={id:s,parentId:Je(r.parent_id)||i?.parentId||null,depth:fn(r.depth)??i?.depth??1,goal:Je(r.goal)||i?.goal||"",model:Je(r.model)||i?.model||null,delegationId:Je(r.
delegation_id)||i?.delegationId||null,childSession:Je(r.child_session_id)||i?.childSession||null,taskIndex:fn(r.task_index)??i?.taskIndex??0,taskCount:fn(r.task_count)??i?.taskCount??1,status:d,activity:wA(
i?.activity??null,t.type,p,u),tail:p?yA(i?.tail??[],p):i?.tail??[],summary:c&&nr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Ph,"reduceHelpers");function Th(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Je(s?.subagent_id),l=r[i];
if(!i||l&&Mh(l))continue;let c=Ci(Je(s.status)),d=fn(s.started_at),p=Je(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Je(s.parent_id)||l?.parentId||null,depth:fn(s.depth)??l?.depth??1,goal:Je(s.goal)||l?.goal||"",model:Je(s.model)||l?.model||null,delegationId:Je(s.delegation_id)||l?.delegationId||null,childSession:Je(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Th,"rosterHelpers");function Rh(e,t){return{
index:fn(e.task_index)??t,status:Ci(Je(e.status)||(e.error?"failed":"completed"),!0),summary:nr(e.summary||e.error,400)||null,duration:fn(e.duration_seconds),subagentId:Je(e.subagent_id)||null,model:Je(
e.model)||null}}o(Rh,"outcomeOf");var np=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function _h(e){if(!e||typeof e!="object")return null;let t=np(e.results),n=Je(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>nr(d,400)):[],s=np(e.refused).map(Rh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Je(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:np(e.units).
map(d=>({delegationId:Je(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>fn(p)!=null):[]})),results:t.map(Rh)}}o(_h,"delegationOf");var vA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},kA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,AA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function SA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(SA,"metadataOf");function EA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(AA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ci(l[2],!0),summary:nr(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ci(t,!0),summary:nr(
r,400)||null,duration:s?Number(s):null}]:[]}o(EA,"noticeTasks");function tl(e){return e?.display_kind?e.display_kind===rp:xA.test(Je(e?.text??e?.content))}o(tl,"isHelperNotice");function nl(e,t=Je(e?.
text)||Je(e?.content)){let n=SA(e),r=Je(e?.display_text)||Je(n.display_text),s=kA.exec(r.trim()),i=EA(t),l=fn(n.task_count)??(i.length||1),d=(fn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?vA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Je(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:nr(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(nl,"helperNotice");function rl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(rl,"noticesOf");function ol(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(ol,"noticedTask");var CA=new Set(["added","changed","removed"]),KA=new Set(["passed","failed","not run","blocked","needs review"]),NA=100,BA=9,RA=160,Jt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),fs=o((e,t,n)=>Array.isArray(e)?e.map(r=>Jt(r,n)).filter(Boolean).slice(0,t):[],"lines");function op(e,t,n=null){let r=Jt(e,RA);return r?{reason:r,notVerified:fs(t,8,300),notCurrent:Jt(n,300)}:null}
o(op,"normalizeUnfinished");function sp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(sp,"mergeUnfinished");function ip(e){if(!e||typeof e!="object")return null;let t=Jt(e.title,60),n=Jt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Jt(s?.id,BA),text:Jt(s?.text,100),result:KA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,NA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:CA.has(s?.kind)?s.kind:"changed",text:Jt(s?.text,140),asset:Jt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Jt(s?.
check,80),question:Jt(s?.question,140),works:Jt(s?.works,32),issues:fs(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:fs(e.tested,6,100),untested:fs(e.untested,6,100),
checks:r,difficulty:Jt(e.difficulty,240),notes:fs(e.notes,3,200),suggestions:fs(e.suggestions,4,60),unfinished:op(e.unfinished,e.notVerified)}}o(ip,"normalizeReport");var Ki=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Ih(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ki)],failed:t.filter(r=>r.result==="failed").map(
Ki),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Ki(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Ih,"reportLines");var hs=o((e,t)=>String(e??"")===Za?ip(t):null,"rep\
ortOf");function _n(e){if(e&&typeof e=="object")return e._multimodal?_n(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(_n,"toolResultObject");function Oh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Oh,"toolBuildRef");function Gh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Gh,"jsonValue");function Dh(e){let t=Gh(e);return t&&typeof t=="object"?t:null}o(Dh,"callArgs");function hn(e,t,n){let r=Dh(n);if(t==="to\
ol_call"){let s=Gh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Dh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(hn,"unwrapCalls");function sl(e){let t=_n(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(sl,"toolFailed");function MA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(MA,
"engineError");var PA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],TA=16;function Ro(e){
if(!e||typeof e!="object")return null;let t={};for(let n of PA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,TA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Ro,"stepArgs");function il(e,t,n=!0){let r=_n(t),s=n&&e===Bo?Oh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Za&&i.ok===!0?ip(i.report):null,
u=String(e??"")===Ei&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===Or?_h(i):null;return{error:(c(i.error)??MA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?op(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(il,"stepInfo");function rr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(rr,"withInfo");var al=he(null),ap=o(()=>al.get(),"buildShowing"),Gr=he({});function bs(e,t){let n=Gr.get();Gr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(bs,"injectBuildDraft");var Le=he({}),ll=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Lr=he(new Set),Xt=new Map,Ni=o(e=>Xt.has(e),"isBuildSession"),gs=new Map,Lh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...el],xs=he(null),cl=o((e,{key:t,id:n,origin:r})=>xs.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),dl=o(()=>xs.set(null),
"closeHelperPanel"),Fh=o(()=>typeof Yn=="function"?Yn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function lp(){let e=ut()?.route;if(!e||
typeof G.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Yt(),Xe(e)??"default"]),n=gs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>G.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{gs.get(t)===r&&gs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ye(s).message)});gs.set(t,r),await r}o(lp,"retainChatRoute");function pl(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(pl,"detachedChat");function zh(){for(let n of gs.values())n.then(r=>r?.()).catch(
()=>{});gs.clear(),Xt.clear();let e=Le.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=pl(s);Le.set(n)}}o(zh,"releaseBuildChats");async function rt(e,t={},n){
let r=ut();if(!r)throw new Nn;let{route:s}=r;return s?G.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):G.request(e,t,n)}o(rt,"chatRequest");function jh(e=[]){let t=new Set(e);for(let[n,r]of Xt)t.
has(r)&&Xt.delete(n);for(let n of t)Le.get()[n]&&Fe(n,r=>({...pl(r),busy:!1,missing:!0,deleted:!0}))}o(jh,"forgetDeletedChats");function Fe(e,t){let n=Le.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Le.set({...n,[e]:s})}o(Fe,"patchChat");function Uh(e,t){return Nh(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Zd.has(e?.provider)?{fast:e.fast}:
{}}}o(Uh,"newChatChoice");var Wh=new Map;async function ul(e,t){let n=Le.get()[e];return n?.runtime?(Fe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:or(e)):{ok:!1}}o(ul,"pic\
kBuildModel");async function or(e,{confirmed:t=!1}={}){let n=Le.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Fe(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await rt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Fe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Fe(e,c=>rr(c,{model:r.model,provider:r.provider}))}r.effort&&(await rt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Fe(e,l=>rr(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await rt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Fe(e,l=>rr(l,{fast:s}))),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Le.get()[e];return i?.
heldPick&&!i.busy&&or(e),{ok:!0}}catch(s){let{message:i}=ye(s);return Wh.set(e,Date.now()),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),G.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(or,"applyBuildPick");async function qh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Le.get()[e];if((Wh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await or(e)}return{ok:!0}}o(qh,"settleBuildPick");function $h(e){Fe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o($h,"cancelBuildPick");var _A=200;function IA(e){let t=rl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Or&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!ol(t,
s,i)))}))}o(IA,"helpersMayRun");async function Hh(e){let t=Le.get()[e];if(!(!t?.runtime||!IA(t.items??[])))try{let n=await rt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Fe(e,
r=>({...r,helpers:Th(r.helpers,n.subagents)}))}catch{}}o(Hh,"refreshHelpers");async function ml(e,t){let n=Le.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>rt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ye(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&G.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(ml,"stopHelpers");async function Yh(e,t,n=null){let r=Le.get()[e]?.runtime;return r?rt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:_A,...n?{cursor:n}:{}}):
null}o(Yh,"readHelperTranscript");var DA=new Set(["signature","projection","data","type"]);function cp(e,t){if(Array.isArray(e))e.forEach(n=>cp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))DA.has(n)||cp(r,t)}}o(cp,"nestedReasoning");function OA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),cp(s,r);return n.join(`

`)}o(OA,"detailsText");function Qh(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Qh,"displayRows");function Vh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??OA(n?.reasoning_details)}o(Vh,"storedThough\
t");function dp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(dp,"settledThoughts");function Jh({items:e,reply:t},n,r){let s=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,s),{kind:"thought",open:!1,text:n,at:(t??e[s])?.at??r},...e.slice(s)]}o(Jh,"thoughtBeforeWords");function GA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(GA,"messageText");function LA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(LA,"matchingStep");function sr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Qh(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,w,S,v)=>{let k={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:Ro(y.args),report:hs(y.name,y.args),state:y.name===Bo?"unknown":"done",startedAt:A},E=i[i.length-1];return r&&Object.assign(k,{sent:y.args,call:`${S}:${w}`,member:v}),E?.kind==="to\
ols"?E.tools.push(k):i.push({kind:"tools",tools:[k]}),k},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=GA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,S=w===null?null:w*1e3;if(y.role==="user"){if(!A.trim())continue;if(tl({...y,text:A})){let k=nl(y,A);b(),i.push({kind:"user",text:k.title,at:S,notice:k});continue}let v=y.display_kind===
"steer";v||b(),i.push({kind:"user",text:A,at:S,followup:v})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:S,took:S&&f?(S-f)/1e3:null});let v=Vh(y,l);v&&i.push({kind:"thought",
open:!1,held:!0,text:v,at:S}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:S});for(let k of Array.isArray(y.tool_calls)?y.tool_calls:[]){let E=k?.id??null,K=k?.function?.name??k?.name,C=g?.get(
E)??0,B=hn(E,K,k?.function?.arguments??k?.args).map((R,j)=>x(R,S,E,C,j));g?.set(E,C+1),E&&c.set(E,{name:K,steps:B,finished:new Set})}}else if(y.role==="tool"){d=!0;let v=y.tool_call_id??null,k=y.name??
y.tool_name,E=c.get(v),K=hn(v,k,y.args),C=A||y.content,B=_n(C),R=sl({result:B}),j=K.length===1&&(!E||E.steps.length===1),P=E?.name==="tool_call"&&K.length===1&&["tool_call","tool"].includes(K[0].name),
M;P&&(j||R)?M=E.steps.filter(_=>!E.finished.has(_)):M=K.map((_,F)=>{let z=LA(E,_,F,K.length)??x(_,S,v,(g?.get(v)??0)-1);return z.args=z.args??Ro(_.args),r&&(z.sent=z.sent??_.args),z});for(let _ of M)_.
finishedAt=S,S&&_.startedAt&&(_.duration=Math.max(0,(S-_.startedAt)/1e3)),j&&typeof v=="string"&&w!==null&&(_.resultCall={id:v,timestamp:w}),C&&(r&&(_.returned=C),_.info=il(_.name,C,j)??_.info,R?_.state=
"failed":_.state==="unknown"&&(_.info?.buildRef||B?.ok===!0||B?.structuredContent?.success===!0)&&(_.state="done")),E?.steps.includes(_)&&E.finished.add(_);E&&(P||E.finished.size===E.steps.length)&&c.
delete(v)}S&&(p=S),s&&(f=S)}if(t)for(let[y,{steps:A,finished:w}]of c)for(let S of A.filter(v=>!w.has(v)))Object.assign(S,{state:"running",callId:y,turn:null});else b();return i}o(sr,"historyItems");async function fl(e,t){let n=await Ke(Zm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(fl,"requestBuildSnapshots");function hl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(hl,"snapshotFor");var FA=400;async function Xh(e){let t=(await rt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Xh,"thoughtsShown");async function zA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Bo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await fl(t,e).catch(()=>!1);return new Set(
r.filter(i=>hl(i,s)))}o(zA,"confirmedBuilds");function Zh(e,t,n,r){return[r.some(s=>s.held)?Xh(n).then(s=>({shown:s,confirmed:new Set})):null,zA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Zh,"historyAnswers");function eg(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Le.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,FA);Promise.all(t).then(r)})}o(eg,"answersSo\
on");function tg(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:dp(r,t)}o(
tg,"answered");async function ng(e,t){if(!Le.get()[e]?.items.some(r=>r.held))return;let n=await Xh(t);n!==null&&Fe(e,r=>({...r,items:dp(r.items,n)}))}o(ng,"settleThoughts");var ys=o(e=>e.items[e.items.length-1],"lastItem");function gl(e){let t=ys(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(gl,"closeThought");function st(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:gl(e)}o(st,"sealText");function jA(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...gl(
e),reply:{text:t,at:n}}}o(jA,"holdWords");function UA(e,t,n){let r=ys(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let s=st(e);return{...s,items:[
...s.items,{kind:"thought",open:!0,text:t,at:n}]}}o(UA,"appendThought");function pp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.
length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}o(pp,"updateTool");function Mo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Mo,"touched");function WA(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Or&&r.state==="running"))return!0}return!1}o(WA,"waitsOnHelpers");function Bi(e,t){
return e.activity===t?e:{...e,activity:t}}o(Bi,"withActivity");function ws(e,t,n=Date.now()){let r=st(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(ws,"endTurn");function bl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}o(bl,"lostTurns");function rg(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>tl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}o(rg,"queuedTurns");var up=o(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function og(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ys(e)?.kind==="end"&&!e.reply))return e;if(el.includes(t.type)){let i=Ph(e.helpers,t,s);return i===e.helpers?e:WA(e)?Mo({...e,helpers:i},s):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||ys(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===rp){let d=nl(n);e={...st(e),items:[...st(e).items,{kind:"user",text:d.title,at:s,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:s}:{...l,at:s};e={...st(e),items:[...st(e).items,d],queued:c}}return{...st(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return st(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Mo(Bi({...jA(e,i,s),turnText:(e.turnText??0)+i.length},"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Mo(Bi(i?UA(e,i,s):e,"thinking"),s):e}case"reasoning.available":return e.busy&&n.text?Mo({...e,items:Jh(e,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Mo(Bi(e,"compacting"),s):e.activity==="compacting"&&i==="ready"?Bi(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?st(e):{...st(e),items:[...st(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:s}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Mo(Bi(st(e),"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&pp(e,n.tool_id,p=>p)!==
e)return e;let i=st(e),l=hn(n.tool_id??`t${s}`,String(n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:Ro(p.args),report:hs(p.name,p.args),preview:n.preview??n.
context??null,state:"running",startedAt:s})),c=ys(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Mo(pp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=hn(
n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,args:p.args??Ro(n.args),report:p.report??hs(p.name,i[0]?.args),state:sl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.
duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:il(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=pp(e,n.tool_id,l);return{...c!==e?c:{...st(e),items:[...st(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:Ro(p.args),report:hs(p.name,p.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:s}}case"message.complete":{if(!e.busy&&ys(e)?.kind==="end"&&!e.reply)return e;let i=st(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),ws(i,n.status==="interrupted"?"interrupted":c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...st(e),waiting:!0,lastEventAt:s,items:[...st(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=rr(e,n);if(!Array.
isArray(n.pending))return i;let l=bl(n.pending),c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...st(p),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:p}case"error":{let i={...st(e),items:[...st(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?ws(i,"error",s):{...i,busy:!1,waiting:!1}}default:
return e}}o(og,"reduceChat");var ir=null;function sg(){ir??=new Map}o(sg,"startPromptChecks");function ig(){for(let e of ir.values())clearTimeout(e);ir=null}o(ig,"stopPromptChecks");function qA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(qA,"toolRunning");function $A(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),s=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=s.length?st(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return s.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...s],waiting:s.length>0||l.some(c=>c.requestId&&!c.answered)}:e}o($A,"mergeOpenRequests");async function HA(e,t){
if(ir!==t)return;t.delete(e);let n=Le.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await rt("session.resume",{session_id:e,omit_messages:!0});if(ir!==t)return;let s=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Fe(e,i=>{let l=$A(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?
ws(l,"complete"):l}),ir===t&&!Le.get()[e]?.busy&&Le.get()[e]?.heldPick&&or(e)}catch{if(ir!==t)return;Fe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}ir===t&&Le.get()[e]?.busy&&vs(e,qA(Le.get()[e])?
2500:4e3)}}o(HA,"checkOpenRequests");function vs(e,t=1200){let n=ir;n&&!n.has(e)&&n.set(e,setTimeout(()=>{HA(e,n)},t))}o(vs,"schedulePromptCheck");var Ri={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function xl(e,t){let n=Le.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Le.get()[e]?.openId===r,"active");Fe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await lp(),!s())return;let i=await rt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Xt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Le.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=sr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Fe(e,g=>({...rr(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,reply:null,queued:rg(d,p),lost:bl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!s())return;l&&c&&vs(e),Hh(e);let f=Zh(e,t,l,u);for(let g of f)g.then(b=>{s()&&Fe(e,x=>({...x,items:tg(x.items,b)}))});if(h){if(await eg(e,f),!s())return;Fe(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ye(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Fe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
o(xl,"openBuildChat");async function Mi(e){if(!Le.get()[e]?.opening){for(let[n,r]of Xt)r===e&&Xt.delete(n);Fe(e,pl),await xl(e)}}o(Mi,"reopenBuildChat");async function mp(e,t,n){await lp();let r=await Ch(
n);if(Kt())throw new Error(on);let s=Uh(t,r),i=await rt("session.create",{hidden:!0,source:"gui",...s},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(s.model&&(d?.model!==s.model||d?.provider!==
s.provider))throw new Error(`Hermes did not confirm ${s.model} (${s.provider}) for the new conversation. Your message was not sent.`);return Xt.set(c,l),Fe(l,p=>({...rr(p,d),runtime:c,title:e,items:[]})),
l}o(mp,"createBuildChat");async function Po(e,t,n=t,r=[],{mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Kt())return G.notify({kind:"warning",message:on}),!1;if(!Le.get()[e]?.
runtime&&(await xl(e),Kt()))return G.notify({kind:"warning",message:on}),!1;let d=Le.get()[e],p=d?.runtime&&!d.busy&&d.heldPick?await qh(e):{ok:!0},u=Le.get()[e];if(i&&(u?.assetChange!==i||!ll(u)))return!1;
let h=Date.now(),f=!!u?.runtime,g=!!u?.lost?.length,b=!!u?.busy||g,x=Fh(),y={kind:"user",text:n,at:h,submission:x,followup:!!u?.busy,...i?{assetChange:i}:{},...u?.info?.model?{model:u.info.model,effort:u.
info.effort??""}:{},...r.length?{attachments:r}:{}};Fe(e,w=>({...w,busy:f&&!g,activity:f&&!g?"thinking":w.activity,turnStartedAt:f&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:h:w.turnStartedAt,lastEventAt:h,
failedTurn:null,items:[...gl(w).items,y]})),c?.();function A(w){let S={kind:"error",text:w};l||(S.resend={text:t,shown:n,attachments:r}),Fe(e,v=>{let k=ws({...v,items:[...v.items,S]},"error");return{...k,
failedTurn:[{...y,followup:!1},S,k.items.at(-1)]}})}if(o(A,"failed"),!u?.runtime)return A("This conversation could not be opened, so the message was not sent."),!s;if(!p.ok)return A("The model change \
did not go through, so the message was not sent."),!s;vs(e);try{let w=r.length?`${r.map(Kh).join(`
`)}
${t}`:t,S=await rt("prompt.submit",{session_id:u.runtime,submission_id:x,text:w});b&&(S?.status==="queued"||S?.status==="streaming")&&Fe(e,v=>{let k=v.items.findIndex(R=>R.submission===x);if(k===-1)return v;
let E={...v.items[k],followup:!1},K=v.items.filter(R=>R.submission!==x);if(S.status==="queued")return{...v,items:K,queued:[...v.queued??[],E]};let C=K.findIndex((R,j)=>j>=k&&R.kind==="end"),B=C===-1?k:
C+1;return{...v,items:[...K.slice(0,B),E,...K.slice(B)]}})}catch(w){let{message:S}=ye(w);return A(S),/not.?found|4007|unknown session/i.test(S)&&Mi(e),!s}return!0}o(Po,"sendBuildChat");async function fp(e){
let t=Le.get()[e];t?.runtime&&await rt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(fp,"stopBuildChat");async function ag(e){let t=Le.get()[e];if(!(!t?.runtime||t.resuming)){if(Kt()){G.
notify({kind:"warning",message:on});return}Fe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await rt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of bl(s)){if(Kt()){Fe(e,c=>({...c,resuming:!1})),G.notify({kind:"warning",message:on});return}await rt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Fe(e,l=>({...l,lost:[],resuming:!1})),i||await Po(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Fe(e,r=>({...r,resuming:!1,lostFailure:ye(n).message}))}}}o(ag,"resumeBuildChat");async function hp(e,t,n){let r=Le.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await rt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ye(l).notLoaded)throw l;if((await rt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=rt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=rt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ri[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Fe(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){G.notify({kind:"error",
message:`Could not answer Hermes: ${ye(l).message}`})}}o(hp,"answerBuildPrompt");function In(e){let t=ut();t&&typeof G.openSession=="function"&&G.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>G.notify({kind:"error",message:`Could not open the chat: ${ye(n).message}`}))}o(In,"openInFullChat");var gp=o(e=>ll(e)&&!e.assetChange,"canSendAssetChange");async function lg(e,t,n,r){if(!gp(Le.get()[e]))return!1;let s={path:r[0].path,text:n};Fe(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Le.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Ja(s.path),Fe(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Le.
listen(d);try{return c=await Po(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(lg,"sendAssetChange");async function cg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ke(Xm,{game:e,...t},6e4)}catch(d){return i(),G.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ye(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return G.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),G.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return G.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return G.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ye(d).message}`}),!0}return G.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(cg,"restoreProjectBuild");function dg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(dg,"ago");function gn(e,t=1e3){let[n,
r]=N(()=>Date.now());return D(()=>{if(!e)return;let s=null,i=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){i();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{i(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(gn,"useNow");function ks(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(ks,"spanWords");function Pi(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Pi,"clock");function As(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(As,"timeOfDay");function Ss({since:e}){let t=gn(!!e);return e?Pi(t-e):""}o(Ss,"Elapsed");function pg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ss,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(pg,"BuildPill");var YA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function ug({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[f,g]=N(!1),b=L(null);D(()=>{
if(!l){h(null);return}let v=!0;p(null),fl(n.id,r).then(K=>v&&p(K)).catch(()=>v&&p(!1));let k=o(K=>{b.current&&!b.current.contains(K.target)&&c(!1)},"onDown"),E=o(K=>{K.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",k),window.addEventListener("keydown",E),()=>{v=!1,window.removeEventListener("mousedown",k),window.removeEventListener("keydown",E)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(v=>({build:v,snapshot:hl(v,d),key:v.key})),A=y.find(({build:v,snapshot:k})=>v.state==="built"||v.state==="unknown"&&k)?.build??null,w=new Set(y.map(v=>v.snapshot?.
id)),S=[];for(let v of Array.isArray(d)?d:[]){let k=String(v.id),E=v.builds?.length||v.reason==="build"&&!v.buildRefs?.length,K=v.reason==="before-restore"||Number.isFinite(v.backup?.at),C=Number.isFinite(
v.backup?.at)?v.backup.at:v.at,B=new Date(C);(K||E&&!w.has(k))&&Number.isFinite(C)&&Number.isFinite(B.getTime())&&S.push({key:`snapshot:${k}`,snapshot:{id:k},at:C,savedAt:YA.format(B),backup:K})}return y.
push(...S.sort((v,k)=>k.at-v.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(O,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:v,snapshot:k,key:E,savedAt:K,
backup:C})=>{let B=v===x,R=v===A,j=!v||v.state!=="failed"&&!(R&&B&&n.state!=="changed"),P=k?.id===u?.snapshot.id&&k?.buildRef===u?.snapshot.buildRef,M=v?.title??(C?"Before-restore backup":"Saved snaps\
hot"),_=v?`build #${v.n}`:`${M.toLowerCase()} from ${K}`,F=v?[v.endAt?As(v.endAt):null,v.unfinished?"unfinished":null,v.state==="failed"?"didn’t finish":v.state==="unknown"&&!k?"outcome unknown":R?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${K} · ${k.id}`:K;return m("div",{className:B?"cs-b-brow on":"cs-b-brow",children:[v?a("span",{className:`\
cs-b-bn${v.state==="failed"?" bad":B?"":" old"}`,children:`#${v.n}`}):a(O,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:M}),a("small",{children:F})]}),u?.key===
E?m("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":f?"Restoring…":`Restore ${_}`,disabled:f||t||!P||!j,onClick:o(async()=>{g(!0);try{await i(k,_,v?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":v?`Restore #${v.n}`:"Restore snapshot"}),a(U,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[v?a(U,{onClick:o(()=>{c(!1),s(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,j?a(St,{label:t?`Wait until ${Ae} finishes`:k?`Put the game back to ${_}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||f||!k,onClick:o(
()=>h({key:E,snapshot:k}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(ug,"BuildsMenu");var yl=new Map,Ti;function QA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ti??=new IntersectionObserver(n=>{for(let r of n)yl.get(r.target)?.(r.isIntersecting)}),yl.set(e,t),Ti.
observe(e),()=>{yl.delete(e),Ti.unobserve(e),yl.size||(Ti.disconnect(),Ti=null)}}o(QA,"observe");function Es(e=!0){let t=L(null),[n,r]=N(!1);return D(()=>e&&t.current?QA(t.current,r):void 0,[e]),[t,n]}
o(Es,"useOnScreen");var VA={get:o(()=>null,"get")};function mg(e,t){let n=ie(G.state.profile??VA),r=nt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ve({queryKey:[q,"gameImage",r,i,s],queryFn:o(async()=>{let c=await Et(
af,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(mg,"useGameImageQuery");function Dn(e,t){return mg(e,t).image}o(Dn,"useGameImage");function Fr(e){let[t,n]=Es(!!e?.imageVersion),{image:r,pending:s}=mg(
e,n);return[t,r,s]}o(Fr,"useVisibleGameImage");function Cs({game:e,...t}){let[n,r,s]=Fr(e);return a(Zt,{...t,image:r,imageRef:n,pending:s})}o(Cs,"Cartridge");function Zt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=L(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}o(Zt,"CartridgeButton");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Nt,"watchSize");function vt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(vt,"formatBytes");var bp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function _i(e){return`Build ${bp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(_i,"buildPrompt");var xp={gbstudio:"GB Studio",gbdk:"GBDK"},Ii={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function fg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?xp[e.kind]??e.kind??null:null,e.rom?.size?vt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${dg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(fg,"gameMeta");function hg(e){return`The last build of ${bp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(hg,"fixPrompt");function gg({game:e}){let[t,n]=Fr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}o(gg,"SwitcherThumb");function bg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ae} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ii[i.state]??Ii.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(bg,"switcherEntries");var yp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ae} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),JA=o(e=>(Ii[e.state]??Ii.unbuilt)[1],"libraryWhen");function xg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[f,g]=N("menu");D(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,x]=N(""),[y,A]=N(null),w=L(null),S=L(null),v=e.filter(Y=>Y.key!==n),k=v.filter(Y=>Y.state?.waiting).length,E=v.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,K=v.some(Y=>Y.state?.unread),C=b.trim().toLowerCase(),B=C?t.filter(Y=>Y.title.toLowerCase().includes(C)):t,R=o(()=>{h(!1),g("menu"),x(""),A(null)},"close");D(()=>{if(!u)return;let Y=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=o(H=>{w.current&&!w.current.contains(H.target)?R():y&&!H.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Q=o(H=>{if(H.key==="Escape")H.preventDefault(),y?A(null):f==="library"?(g("menu"),x("")):(R(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(H.key==="ArrowDown"||H.key==="\
ArrowUp"){let le=Y(),ne=le.indexOf(document.activeElement);H.preventDefault(),le[(ne+(H.key==="ArrowDown"?1:-1)+le.length)%le.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",Q),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",Q)}},[u,f,!!y]),D(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(f==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(ae=>ae.
getAttribute("aria-current")==="true")??Y[0])?.focus?.()}},[u,f,y?.key]);let j=o(Y=>{R(),s(Y)},"pick"),P=o((Y,ae,Q)=>{if(!Y.stored)return;let H=S.current?.getBoundingClientRect?.();A({key:Y.key,x:H?ae-
H.left:16,y:H?Q-H.top:16})},"openMenuAt"),M=y?e.find(Y=>Y.key===y.key):null,_=M?m("div",{"aria-label":`${M.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
m("button",{onClick:o(()=>{R(),i(M.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!M.
state?.busy,onClick:o(()=>{R(),M.pending?c(M.pending):l(M.game)},"onClick"),role:"menuitem",title:M.state?.busy?`Wait for ${Ae} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
M.pending?"Discard":"Stop editing"]})]}):null,z=e.filter(Y=>Y.game).map(Y=>Y.title),I=z.length?z.length===1?`${z[0]} is already open above.`:z.length===2?`${z[0]} and ${z[1]} are already open above.`:
`${z.length} games you’re editing are already open above.`:null,W=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>j("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,ae)=>m("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.
state?.waiting?" wait":""}`,onClick:o(()=>j(Y.key),"onClick"),onContextMenu:o(Q=>{Y.stored&&(Q.preventDefault(),P(Y,Q.clientX,Q.clientY))},"onContextMenu"),onKeyDown:o(Q=>{if(Y.stored&&(Q.key==="Conte\
xtMenu"||Q.shiftKey&&Q.key==="F10")){Q.preventDefault();let H=Q.currentTarget.getBoundingClientRect();P(Y,H.left+40,H.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(gg,{game:Y.game}),
m("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),yp(Y.state),ae<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},Y.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],$=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(Y=>x(Y.target.value),"onChange"),onKeyDown:o(Y=>{Y.key==="Enter"&&B[0]&&(Y.preventDefault(),j(B[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:B.map(Y=>m("button",{className:"cs-b-game",onClick:o(()=>j(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(gg,{game:Y}),m("span",{className:"nm",children:[a("b",{children:Y.
title}),a("small",{children:JA(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),B.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),I?a("p",{className:"cs-b-sw-foot",children:I},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?R():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),k?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:v.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${k} needs you`}):E?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):K?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:S,role:"menu",children:[...f==="library"?$:W,_]}):null]})}o(xg,"BuildSwitcher");var wp=126,yg=560;function XA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(XA,"shelfOrder");function ZA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(ZA,"labelNote");function eS(e,t,n){let r=Math.max(1,Math.floor((e+26)/wp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(eS,"shelfFit");function wg({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[i,l]=N({width:5*wp,height:yg});D(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*wp),height:u.clientHeight}),
"measure");return h(),Nt(h,u)},[]);let c=XA(e);if(!c.length||i.height<yg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,eS(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(Cs,{game:u.game,label:`${u.title}, ${u.sub}`,note:ZA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[yp(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(wg,"CartShelf");var Ks={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function sn({ctx:e,href:t,children:n,variant:r="link"}){return m(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(O,{name:"link-external",size:12})]})}o(sn,"ExternalLink");function vg({command:e}){return m("div",{style:{..._d.row,gap:4},children:[a("code",{className:"font-mono",style:_d.code,children:e}),
a(ns,{appearance:"icon",label:"Copy command",text:e})]})}o(vg,"CommandLine");async function en(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
G.notify({kind:"info",message:s?n:t})}}o(en,"revealOrCopy");var tS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
lar","upstage"]},rS=new Map(Object.entries(nS).flatMap(([e,t])=>t.map(n=>[n,e]))),kg=o(e=>tS[rS.get(String(e??"").toLowerCase())]??null,"providerBrand");var oS=[`${q}-session`,"page-art"];function To(e=null){let{data:t}=ve({queryKey:oS,queryFn:o(()=>e(pf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(To,"usePageArt");function Ag(e){let t=To()?.logos,n=kg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Ag,"useProvider\
Logo");var Sg="gameJobs",Di=he(null),vp=new Set,_o=he({}),Io=he(0),sS={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Ur=o(e=>sS[e?.
kind]??"Working…","jobLabel"),tt=o(e=>e?.state==="running","running");function Eg(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof G.onEvent=="function"?G.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&kp(e,n.payload)}),t("plugin.hermretro.updates",()=>Io.set(Io.get()+1)))}o(Eg,"watchJobs");function kp(e,t){let n=_o.get()[t.id];_o.set({..._o.get(),[t.id]:t}),!tt(t)&&n?.state!==
t.state&&(Io.set(Io.get()+1),iS(t),aS(e,t))}o(kp,"record");function iS(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Qn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Qn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(iS,"removed");function aS(e,t){zr(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&G.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&G.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&jr(e,t.id))}o(aS,"settle");function zr(e){return Di.get()===null&&
Di.set(e.storage.get(Sg,{})??{}),Di.get()}o(zr,"started");function Ap(e,t){e.storage.set(Sg,t),Di.set(t)}o(Ap,"keep");function jr(e,t){let{[t]:n,...r}=zr(e);Ap(e,r)}o(jr,"forget");function On(e){return zr(
e),ie(Di)}o(On,"useStarted");async function tn(e,t,n){let r=Yn();Ap(e,{...zr(e),[r]:{method:t,params:n}}),vp.add(r);let s;try{s=await Ke(t,{...n,requestId:r})}catch(i){return i instanceof Nn||ye(i).notLoaded?
(jr(e,r),{error:Ze(i,"install games")}):{requestId:r}}finally{lS(e,r)}return s?.ok===!0&&s.job?(kp(e,s.job),{job:s.job}):(jr(e,r),{error:s?.error||"The change could not start."})}o(tn,"startJob");function lS(e,t){
vp.delete(t);let n=zr(e)[t];n&&Ap(e,{...zr(e),[t]:{...n,sentAt:Date.now()}})}o(lS,"sent");function cS(e,t,n){return!vp.has(t)&&(zr(e)[t]?.sentAt??0)<n}o(cS,"couldSee");function Do(e,t,n){let r=je(),s=ie(
_o),i=ie(Io),l=On(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(tt)||(n??[]).some(u=>tt(u.job)),p=ve({queryKey:[q,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ke(
lf,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return D(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),h=p.data.askedAt??0,f=o(b=>!u.has(b)&&cS(e,b,h),"gone");for(let b of p.data.jobs)kp(e,b);for(let b of Object.keys(zr(e)))f(b)&&jr(e,b);let g=Object.values(_o.get()).filter(b=>tt(b)&&
f(b.id));g.length&&(_o.set(Object.fromEntries(Object.entries(_o.get()).filter(([b])=>!g.some(x=>x.id===b)))),Io.set(Io.get()+1))},[p.data]),D(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries(
{queryKey:[q,"gameBuildStatus"]}))},[i]),s}o(Do,"useJobs");function Wr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&tt(r))??n}o(Wr,"jobFor");function Oi({ctx:e,setup:t,install:n,refresh:r}){let s=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?m(Ve,{children:[a("cod\
e",{children:s}),a(ns,{label:"Copy sign-in command",text:s}),a(U,{onClick:r,children:"Check GitHub sign-in"})]}):m(Ve,{children:[a(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),m(sn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):m(Ve,{children:[t.installer?a(U,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(sn,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}o(Oi,"GithubSetup");function wl({ctx:e,game:t,busy:n}){let[r,s]=N(!1),i=L(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),m(Ve,{children:[m(U,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(O,{name:"link-external",size:13}),"Share"]}),a(ct,{open:r,onOpenChange:s,children:r?a(fS,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(wl,"S\
hareButton");function Cg(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(Cg,"size");function Sp({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>m("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(O,{name:l,size:14}):null,i]},s))})}o(Sp,"Choices");
function ar({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(ar,"Row");function dS({game:e,report:t,github:n}){let r=Dn(e,!0),s=To(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&Cg(i.reduce((d,p)=>d+p.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Zt,{disabled:!0,image:r,title:l}):a(O,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(O,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),
"No GitHub access"]})]})}o(dS,"GameSummary");function Ep(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Ep,"setupProblem");function pS({files:e,changed:t,warnings:n}){let[r,s]=N(null),i=L(
null),l=r==="files"&&t?new Set(t):null;D(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[
m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(ar,{name:d.path,children:m("code",{children:[l?.has(d.path)?"Changed · ":"",Cg(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(pS,"ReviewDetails");function uS({ctx:e,result:t,close:n}){let r=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.version]}),m("div",{className:"cs-share-actions",children:[r.url?a(sn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(U,{variant:"outline",onClick:()=>{en(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(U,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(U,{onClick:n,children:"Done"})]})]})}o(uS,"Result");var mS={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function fS({ctx:e,game:t,close:n,opener:r}){let s=Do(e,"share",[t]),i=On(e),[l,c]=N(()=>Object.keys(i||{}).find(te=>i[te].params.id===t.id&&[ui,Jn].includes(i[te].
method))),d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===Jn?"publish":"export")),h=p==="publish",[f,g]=N({mode:"source",format:"folder"}),[b,x]=N(null),[y,A]=N(!1),[w,S]=N(null),[v,k]=N(!1),
[E,K]=N(""),[C,B]=N(!1),[R,j]=N(0),P=L(0),M=o(()=>j(te=>te+1),"refresh"),_=!!(l&&(!d||tt(d))),F=["installCli","installGit"].includes(d?.kind),z=d?.result&&!F?d.result:b?.settled?b:null;D(()=>{d?.state===
"failed"?(K(d.error?.error||"Try again."),c(null),A(!1),x(null)):F&&d?.state==="succeeded"?(c(null),M()):l&&!d&&!i?.[l]&&(c(null),K("Connection lost. Check the destination before retrying."))},[l,d,i,
F]);async function I(te){let se=++P.current;B(!0),K("");try{if(h&&!te){let Be=await Ke(Jn,{action:"status"});if(se!==P.current)return;if(!Be?.ok)throw new Error(Be?.error||"Could not check GitHub setu\
p.");if(S(Be),!Be.git||!Be.gh){x(null);return}}let re=await Ke(ui,{...f,id:t.id,kind:p,action:"review"});if(se!==P.current)return;if(!re||re.error){K(re?.error||"Could not review the game."),x(Be=>Be&&
{...Be,review:null});return}h&&re.blocking?.some(Ep)?k(!0):h&&re.github?.signedIn&&k(!1),x(re),A(!!(te&&re.review))}catch(re){se===P.current&&K(Ze(re,"review the game"))}finally{se===P.current&&B(!1)}}
o(I,"review"),D(()=>(l||I(!1),()=>{P.current+=1}),[p,R]);function W(te,se){P.current+=1,B(!1),K(""),A(!1),x(re=>re&&{...re,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(re=>({...re,
[te]:se,...te==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(te)&&M()}o(W,"change");function $(){k(!1),x(te=>te&&{...te,blocking:te.blocking?.filter(se=>!Ep(
se))}),M()}o($,"signedIn");function Y(te){te!==p&&(x(null),S(null),k(!1),A(!1),u(te))}o(Y,"tab");async function ae(te){B(!0),K("");let se=te!=="confirm",re=await tn(e,se?Jn:ui,se?{action:te,id:t.id}:{
action:te,id:t.id,kind:p,review:b.review});B(!1),re.error?(K(re.error),A(!1),x(null)):c(re.job?.id||re.requestId)}o(ae,"begin");async function Q(){try{let te=await Ke(ui,{action:"cancel",id:t.id,requestId:l});
te?.ok||K(te?.error)}catch(te){K(Ze(te,"cancel sharing"))}}o(Q,"cancel");async function H(){let te=await e.os.pickOpenPath({directories:!0,title:"Export destination"});te&&W("destination",te)}o(H,"bro\
wse");function le(te,se,re,Be){let $e=(y&&se!=="bump"?re:f[se])??re??"";return a(ar,{name:te,children:se==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"ar\
ia-label":te,value:$e,onChange:De=>W(se,De.target.value)}),m("button",{type:"button",onClick:()=>{H()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:$e}):Be?a("select",{
"aria-label":te,value:$e,onChange:De=>W(se,De.target.value),children:Be.map(De=>a("option",{value:De,children:De},De))}):a("input",{"aria-label":te,value:$e,maxLength:se==="changes"?300:void 0,onChange:De=>W(
se,De.target.value)})})}o(le,"field");let ne=b?.manifest,J=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],ue=b?.blocking||[],ce=h&&w&&(!w.gh||!w.git||v),T=ce?ue.filter(te=>!Ep(te)):
ue,Z=b?.warnings?.find(te=>te.code==="PUBLIC_HISTORY"),ee=(b?.warnings||[]).filter(te=>te.code!=="PUBLIC_HISTORY"),ge=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publi\
sh",we=f.format==="zip"?"Export ZIP":"Export folder",Ie=b?.review&&(!h||y);function pe(te){r.current?.isConnected&&(te.preventDefault(),r.current.focus({preventScroll:!0}))}return o(pe,"restoreFocus"),
m(dt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:pe,children:[m(it,{children:[a(at,{children:"Share game"}),!z&&!_?m(Ve,{children:[a(Sp,{label:"\
Destination",value:p,change:Y,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save \
your game as a folder or ZIP file without uploading it."})]}):null]}),z?a(uS,{ctx:e,result:z,close:n}):_?m("div",{className:"cs-share-result",role:"status",children:[mS[d?.step]||"Connecting…",d&&!F&&
["starting","checking"].includes(d.step)?a(U,{variant:"outline",onClick:()=>{Q()},children:"Cancel"}):null,E]}):m(Ve,{children:[m("div",{className:"cs-share-body",children:[a(dS,{game:t,report:b,github:h}),
a(ar,{name:"Contents",children:y?a("strong",{children:f.mode==="source"?"Source":"Game only"}):a(Sp,{label:"Contents",value:f.mode,change:te=>W("mode",te),choices:[["source","Source"],["game","Game on\
ly"]]})}),ne?a(ar,{name:"ROM",children:a("code",{children:b.rom||"Not included"})}):null,h?ce?m(Ve,{children:[w.git&&w.gh&&J.length?a(ar,{name:"Account",children:m("select",{"aria-label":"Account",value:"",
onChange:te=>W("account",te.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),J.map(te=>a("option",{value:te,children:te},te))]})}):null,a(Oi,{ctx:e,setup:w,install:ae,
refresh:$})]}):b?.github?.signedIn?m(Ve,{children:[J.length>1&&!y?le("Account","account",b.github.login,J):m(ar,{name:"Account",children:["@",b.github.login]}),b.published||y?a(ar,{name:"Repository",children:a(
"code",{children:b.repo.name})}):le("Repository","repo",b.repo.name),le("License","license",b.licence,b.licenses),le("Copyright","copyright",b.copyright),b.published?le("Version bump","bump","patch",[
"patch","minor","major"]):null,le("Changelog","changes",b.changes||f.changes),b.published?m("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(
te=>a(ar,{name:"v"+te.version,children:m("code",{children:[te.commit.slice(0,8)," · ",te.source?"Source":"Game only"]})},te.commit))]}):null]}):null:m(Ve,{children:[a(ar,{name:"Format",children:a(Sp,
{label:"Format",value:f.format,change:te=>W("format",te),choices:[["folder","Folder"],["zip","ZIP"]]})}),le("Destination","destination",b?.destination),le("Name","name",b?.name)]}),E?a("div",{role:"al\
ert",children:E}):null,T.map((te,se)=>a("div",{role:"alert",children:te.message},se)),Z?a("div",{className:"cs-share-warn",children:Z.message}):null,b?.removed?.length?m("details",{open:!0,children:[m(
"summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.map(te=>a("div",{children:te},te))]}):null,ne||ee.length?a(pS,{files:ne,changed:h&&b.changed,warnings:ee}):null]},p),
m("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(!1):n,children:y?"Back":"Cancel"}),ce?a("button",{type:"button",disabled:C,onClick:M,children:"Check again"}):
m("button",{type:"button",className:"cs-share-primary",disabled:C||h&&b?.github?.signedIn&&!f.changes?.trim()&&!E,onClick:()=>Ie?void ae("confirm"):void I(!0),children:[a(O,{name:h?"cloud-upload":"des\
ktop-download",size:15}),C?"Checking…":Ie?h?ge:we:h?"Review upload":"Review export"]})]})]})]})}o(fS,"SharePanel");var Kg=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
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
align-items:center;gap:7px;font:700 11px/1.3 ${V};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secon\
dary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${We};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${V};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${V};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${We};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${V};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:sti\
cky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${V}}.cs-s\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Ng=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${V};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${We};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${V};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${V};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${V};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${V};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var Bg=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${V};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function lr(e,t={},n){try{return await Ke(nf,{action:e,...t},n)}catch(r){return{ok:!1,error:Ze(r,"install on your Chromatic")}}}o(lr,"askDevice");var Cp=he(0),Kp=he(0),Gi=new Map,hS=["scanning","dispatching","flashing"],gS={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},bS=o(
()=>Cp.set(Cp.get()+1),"followFlashes"),Rg=o(()=>Kp.set(Kp.get()+1),"forgetDeviceStatus");function Mg(e){e?.requestId&&Gi.set(e.requestId,bn(e)?"following":"told"),bS()}o(Mg,"followFlash");var bn=o(e=>!!e&&
e.phase!=="settled","writing");function vl(e){return bn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":gS[e?.outcome]??null}o(vl,"flashLabel");function Pg(e){e.outcome===
"succeeded"?G.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&G.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Pg,"tell");function xS(e){for(let t of e){let n=Gi.get(t.requestId);bn(t)?n!=="told"&&Gi.set(t.requestId,"following"):n==="following"&&(Gi.set(t.requestId,"told"),Pg(t))}}o(xS,
"observe");function Np(e){let t=je(),n=ie(Cp),r=ie(Kp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ve({queryKey:[q,"deviceInstall",r],queryFn:o(()=>lr("status"),"queryFn"),enabled:n>
0||s.some(bn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(bn)||hS.includes(u?.session?.state)||s.some(bn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return D(()=>{n>0&&i.refetch?.()},[n]),D(()=>{xS(l),l.some(p=>p.phase==="\
settled"&&Gi.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await lr("check",{game:p.id});u.ok!==!0?G.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?G.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&Pg(u.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}o(Np,"useDeviceOps");function Tg(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(Tg,"Art");function _g({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(sn,{ctx:e,href:Ks.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(_g,"Footer");function kl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(kl,"PageHead");function Ns({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(St,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ns,"AsyncButton");function Ig({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(U,{onClick:o(()=>{en(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Ig,"GamesFolder");function kt({children:e}){return a("p",{className:"cs-lede",children:e})}o(kt,"Lede");function Dg({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Dg,"Chip");
function qr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(qr,"Small");function Og({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Og,"Facts");var Oo=he(null),Gg=o(()=>ie(Oo),"useFlash"),yS={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Al(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?yS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Al,"installBlocked");var Bp=o(e=>Oo.get()===e,"current");function Bs(e,t){let n={...e,...t};return Oo.set(n),n}o(Bs,"show");async function Li(e,t){let n=Bs({surface:t,game:e},{step:"finding"}),r=await lr(
"devices",{game:e.id},12e4);if(!Bp(n)){r.session&&lr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Bs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Oo.set(null),G.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Bs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Rp(i,s[0].choice)}o(Li,"startFlash");async function Rp(e,t){let n=Bs(e,{step:"reading"}),r=await lr("confirm",{session:e.session,choice:t});if(Bp(n)){if(r.ok!==!0){
Sl(),G.notify({kind:"error",message:r.error||"The game could not be read."});return}Bs(n,{step:"confirm",facts:r})}}o(Rp,"chooseDevice");async function Lg(e){let t=Bs(e,{step:"sending"}),n=await lr("f\
lash",{session:e.session,confirm:e.facts.confirm});Bp(t)&&Oo.set(null),Mg(n.record),n.ok!==!0&&G.notify({kind:"error",message:n.error||"Install failed."})}o(Lg,"confirmFlash");function Sl(){let e=Oo.get();
!e||e.step==="sending"||(Oo.set(null),e.session&&lr("cancel",{session:e.session}))}o(Sl,"closeFlash");var wS=36e5;function Fg(e){let t=je();ve({queryKey:[q,"gameUpdates",e],queryFn:o(async()=>{let n=await Ke(of,{});return n&&t.invalidateQueries({queryKey:[q,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:wS,refetchOnWindowFocus:!1,retry:!1})}o(Fg,"useUpdateCheck");function zg(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(zg,"updateLabel");var Ug="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",jg={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function vS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Pt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Qt(e,t,hg(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>Qt(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>Qt(e,t,_i(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ae} shows it beside \
the chat when it is built.`,run:o(()=>Qt(e,t,_i(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(vS,"primaryAction");function kS(e,t,n,r){
let s=t.install,i=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!s&&t.source&&i)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let l=s.previous,c=l?.mode&&l.mode!==
s.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),p=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):
null;return[s.mode==="game+source"&&i?r("tools","Build ROM",()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||s.local?r("cloud-download",s.local?"Impor\
t another version":s.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&s.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):null,p?r("history","Version\
 history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",d?`Go back to ${d}`:"Go ba\
ck",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>p||s.local?n.preview(t):n.reinstall(t)):null]}o(kS,"changeRows");function AS({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,
onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,g]=N(!1),[b,x]=N(!1),y=L(null),A=t.displayTitle||t.title,w=vS(e,t,u),S=!["failed","unbuilt","romChanged"].includes(t.state),v=t.card??null,
k=n?.cover??t.cover,E=v?.complete&&(t.imageVersion?k:!0),K=!Pt(t),C=Al(t,{hardwareOn:l,busy:r});D(()=>{if(!f)return;let P=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],
"items"),M=o(F=>{y.current&&!y.current.contains(F.target)&&g(!1)},"onDown"),_=o(F=>{if(F.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(F.key==="ArrowDown"||F.key===
"ArrowUp"){let z=P(),I=z.indexOf(document.activeElement);F.preventDefault(),z[(I+(F.key==="ArrowDown"?1:z.length-1))%z.length]?.focus?.()}},"onKey");return P()[0]?.focus?.(),window.addEventListener("m\
ousedown",M),window.addEventListener("keydown",_),()=>{window.removeEventListener("mousedown",M),window.removeEventListener("keydown",_)}},[f]);let B=o(async P=>{g(!1),x(!0);try{await P()}finally{x(!1)}},
"run"),R=o((P,M,_,{disabled:F=!1,why:z}={})=>m("button",{disabled:F,onClick:o(()=>{B(_)},"onClick"),role:"menuitem",title:z,type:"button",children:[a(O,{name:P,size:13}),a("span",{children:M}),z&&F?a(
"em",{children:z}):null]},M),"item"),j=[...kS(e,t,s,R),t.state==="changed"&&t.webExport?R("play","Play last build",()=>u(t.id)):null,S?R("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!C,
why:C??void 0}):null,i?.outcome==="unknown"&&d?R("question","Check",()=>d(t)):null,K?R("comment-discussion","Open its chat",()=>Qt(e,t)):null,K&&!E&&h?R("sparkle",k?"Finish card":"Make cover art",()=>h(
t)):null,t.projectRoot?R("folder-opened","Show in folder",()=>en(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?R("trash","Delete",()=>p(t),{disabled:r,
why:r?"Busy":void 0}):null,a(Pr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:R}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:y,children:[a(St,{label:w.title,children:m(
"button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{B(w.run)},"onClick"),type:"button",children:[a(O,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expan\
ded":f,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(O,{name:"chevron-down",size:12})}),f&&
!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:j}):null]})}o(AS,"GameActions");function SS({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?
m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(SS,"LayoutTag");function ES({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(ES,"DuplicateTag");var CS={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function KS({game:e,job:t,deviceOp:n}){if(tt(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Ur(t)]});let r=vl(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return bn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",zg(e.install.update)):r?s(CS[n.outcome]??"bad",r):null}o(KS,"ChangeTag");function Wg({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,g]=Fr(t),b=t.displayTitle||t.title,x=t.card??null,y=tt(n)||bn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!y,[S,v]=jg[t.state]??
(t.state==="unchecked"?[]:jg.unbuilt),k=v?fg(t,{kind:!1}):[],E=k[k.length-1];return m("article",{className:"cs-gcard",children:[a(Zt,{disabled:!w,image:f,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:k.join(" · "),children:[v?m("span",{className:`cs-gst ${S}`,children:[a("i",
{}),v]}):null,a("span",{children:E}),a(KS,{deviceOp:s,game:t,job:n}),a(SS,{layout:t.layout}),a(ES,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[a(AS,{ctx:e,game:t,image:f,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(wl,{ctx:e,game:t,busy:y})]})]})}o(Wg,"GameCard");var $r=he(null),NS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function $g(e){let t={
game:e,plan:null};$r.set(t);let n;try{n=await Ke(di,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ze(r,"delete games")}}if($r.get()===t){if(n?.ok!==!0){$r.set(null),G.notify({kind:"error",message:n?.
error||"The game could not be read."});return}$r.set({game:e,plan:n})}}o($g,"askDelete");var qg=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function BS(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:NS[e.code]??"Not now"}o(BS,"why");function Hg({ctx:e}){let t=ie($r),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{$r.
set(null);let c=await tn(e,di,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&G.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=BS(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[qg(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):qg(l.part,
n.choices.length===1)},l.part)}):[];return a(ct,{open:!!t,onOpenChange:o(l=>{l||$r.set(null)},"onOpenChange"),children:t?m(dt,{className:"cs-delete",children:[a(it,{children:a(at,{children:`Delete ${r}\
?`})}),n?null:a(et,{quiet:!0,children:"Reading the game…"}),a(jt,{children:[...i,a(U,{onClick:o(()=>$r.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Hg,
"DeleteDialog");var Yg=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function RS(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(RS,"lastFlashedLine");function El({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(El,"Fact");function Cl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Cl,"Notes");function MS(e){if(e.step==="finding")return a(et,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Cl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Rp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Yg(t)},t.choice))}),a(Cl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(El,{label:"Version",value:t.version??"—"}),a(El,{label:"Device",value:Yg(t.device)}),
a(El,{label:"ROM size",value:vt(t.sizeBytes,{unit:"KB"})}),a(El,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:RS(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Cl,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(et,{children:"Re\
ading the game…"}),a(Cl,{diagnostics:e.diagnostics})]})}o(MS,"body");function PS(e){let t=a(U,{disabled:e.step==="sending",onClick:Sl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{Li(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{Lg(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(PS,"actions");function Mp({surface:e}){let t=Gg(),n=!!(t&&t.surface===e);return a(ct,{open:n,onOpenChange:o(
r=>{r||Sl()},"onOpenChange"),children:n?m(dt,{className:"cs-flash",children:[a(it,{children:a(at,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),MS(t),a(jt,{children:PS(t)})]}):null})}
o(Mp,"FlashDialog");function TS(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(TS,"blocker");var _S=60,Qg=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function IS(e,t){return[...e].length>_S?"Too long":t.some(n=>Qg(n)===Qg(e))?"Taken":null}o(IS,"titleBlocker");var DS=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Pp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Pp,"List");function OS({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Pp,{items:[...e.deleted,...n?[DS(n,"chat")]:[]],title:"Deleted"}),a(Pp,{items:e.replaced,title:"Replaced"}),a(Pp,{items:e.added,title:"Added"})]})}
o(OS,"Changes");function Vg({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);D(()=>h(new Set),[e]),D(()=>is("game\
s.removed",S=>{S?.left&&h(v=>new Set(v).add(S.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(S=>{i(null),n(S)},"choose"),b=o(async()=>{let S={plan:null};i(S);let v;try{v=await Ke(di,{action:"plan",
id:l.id})}catch(k){v={ok:!1,error:Ze(k,"overwrite games")}}if(v?.ok!==!0){f(),G.notify({kind:"error",message:v?.error||"The game could not be read."});return}i(k=>k===S?{plan:v}:k)},"overwrite"),x=o(()=>[
a(it,{children:a(at,{children:`You already have ${l.title}`})},"head"),a(jt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let S=p?TS(
p):null;return[a(it,{children:a(at,{children:`Overwrite ${l.title}?`})},"head"),p?a(OS,{changes:d,plan:p},"changes"):a(et,{quiet:!0,children:"Reading the game…"},"reading"),a(jt,{children:[a(U,{disabled:!p||
!!S,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let S=s.title.trim(),v=IS(S,c.taken.filter(K=>!u.
has(K.id)).map(K=>K.title)),k=!!S&&!v,E=o(()=>{k&&g({choice:"rename",holder:l.id,title:S})},"submit");return[a(it,{children:a(at,{children:"Rename"})},"head"),a(Ka,{"aria-label":"Title",autoFocus:!0,onChange:o(
K=>i({title:K.target.value}),"onChange"),onFocus:o(K=>K.target.select(),"onFocus"),onKeyDown:o(K=>{K.key==="Enter"&&!K.nativeEvent?.isComposing&&(K.preventDefault(),E())},"onKeyDown"),value:s.title},"\
title"),a(jt,{children:[a(U,{disabled:!k,onClick:E,size:"sm",title:v??void 0,variant:"default",children:v?m("span",{children:["Rename",a("em",{className:"cs-why",children:v})]}):"Rename"},"rename"),a(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ct,{open:!!(t&&d),onOpenChange:o(S=>{S||f()},"onOpenChange"),children:t&&d?a(dt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(Vg,"ConflictDialog");var cr="game+source",Jg=o(e=>e.version&&"v"+e.version,"version"),_p=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Xg=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Tp=o(e=>e.filter(Boolean).join(" · "),"join"),Kl=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Zg({game:e,library:t}){let n=To(),
r=Dn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Zt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(Zg,"Cart");function Go({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(Go,"Row");function eb({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[a(Zg,{game:e,library:t}),m("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Tp([e.author,Jg(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Tp([Xg(e),_p(e),e.licence])})]})]})}o(eb,"Hero");function GS({report:e}){let[t,n]=N(!1);if(!e?.ok)return null;let r=e.files??[];return m(Ve,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Kl(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>m("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:Kl(s.size)})]},s.path))}):
null]})}o(GS,"Files");function tb({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],h=["game",cr].filter(x=>c[x]?.ok),f=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[cr]?.ok&&!d))],g=[...new Set(f.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return m(Ve,{children:[m("div",{className:"\
dl-origin",children:[a(O,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:m("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(eb,{game:e}),h.length?a(Go,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Go,{name:"ROM",children:d?m("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Kl(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===cr&&e.project?a(Go,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(Go,{name:b?"GitHub account access":"Connection",children:m("div",{className:"dl-yes",children:[a(O,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===cr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(GS,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(tb,"PackageDetails");function nb({answer:e,mode:t,
result:n}){let r=t===cr;return m("div",{className:"dl-hero",children:[a(Zg,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Tp([Jg(e),r?_p(e):Xg(e),Kl(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(nb,"Ready");function rb({game:e,approval:t}){return m(Ve,
{children:[a(eb,{game:{...e,...t},library:e}),a(Go,{name:"Imported from",children:a("code",{children:t.origin})}),a(Go,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Go,{name:"\
Build tools",children:a("div",{className:"dl-label",children:_p(t)})}),m("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(rb,"BuildDetails");var LS=64*1024*1024,Ip=192*1024;function ob(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(ob,"selected");async function FS(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return ob(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(FS,"dropped");async function zS(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(zS,"encode");async function sb(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((f,{file:g})=>f+g.size,0);if(l>LS||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function h(){if(!n())throw new Error("\
Cancelled");let f=await Ke(Vn,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!f?.ok)throw new Error(f?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(h,"flus\
h");try{for(let{file:f,path:g}of s)for(let b=0;b<f.size||b===0;b+=Ip){if(!n())return null;let x=f.slice(b,b+Ip);(p+x.size>Ip||d.length>=64)&&await h(),d.push({path:g,offset:b,data:await zS(x)}),p+=x.size}
return d.length&&await h(),n()?await Ke(Vn,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Ke(Vn,{action:"discard",requestId:t}).catch(()=>{})}}o(sb,"transferF\
iles");function ib({select:e}){let t=L(null),n=L(null),r=o(s=>{s.target.files.length&&e(ob(s.target.files)),s.target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(FS(s.dataTransfer))},children:[a(O,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),m("div",{className:"dl-buttons",children:[m(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(O,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(O,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(ib,"Import");function jS(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(jS,"origin");var ab=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),lb=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Fi({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}o(Fi,"Primary");function cb({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=N(!!(t.game?.install?.local&&!t.build)),[p,u]=N(()=>jS(t.game)),[h,f]=N(null),[g,b]=N(null),[x,y]=N(null),[A,w]=N("game"),[S,v]=N(!1),[k,E]=N(null),[K,C]=N(
null),[B,R]=N(!1),[j,P]=N(!1),[M,_]=N(null),[F,z]=N(t.build?t.game:null),[I,W]=N(null),$=L(0),Y=On(e),ae=r[M],Q=ae?.state==="succeeded"&&ae.result?.id?ae.result:null,H=ab(x),le=s.find(fe=>fe.id===(H?.
id??x?.conflict?.holder.id)),ne=Object.values(r).find(fe=>fe.kind==="install"&&fe.game===x?.id&&tt(fe)),J=j||tt(ae)||!!(M&&!ae&&Y[M]),ue=J||!!ne||le&&tt(Wr(r,le)),ce=["SOURCE_MOVED","PREVIEW_EXPIRED"].
includes(ae?.error?.code),T=H&&H.commit===x.commit&&(x.local||H.ref===x.source.ref)&&H.mode===A,Z=T&&(H.repair??le?.install?.repair),ee=T&&!Z,ge=c?"Import":"Download",we=Z?"Restore ROM":ee?"Installed":
H?.mode===A?"Update":ge+(A===cr?" source":" game"),Ie=Q&&!F,pe=Q?.playable===!0,te=F?"Allow build?":Ie?(pe?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function se(){$.current++,v(!1),
E(null),y(null),f(null),b(null),C(null),_(null),l(null)}o(se,"reset");async function re({selection:fe,access:Ge=null,build:Re,chooseAccount:Sn=!1}={}){se();let nn=$.current,Bt=o(()=>nn===$.current,"ac\
tive");v(!0),f(Ge);try{if(Sn){let qe=await Ke(Vn,{action:"accounts"});if(!Bt())return;qe?.accounts?.length?b(qe.accounts):C({message:qe?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCES\
S"});return}let Ft=Re?{action:"buildPreview",id:Re.id}:{previewLink:p.trim(),...Ge?{account:Ge}:{}},Se=fe?await sb(fe,Yn(),Bt,E):await Ke(Vn,Ft,66e4);if(!Bt())return;if(Se?.ok)if(Re)W(Se.approval);else{
let qe=ab(Se),zt=t.source&&qe&&qe.id===t.game.id&&!Se.local?cr:qe?.mode??"game";w(Se.modes[zt]?.ok?zt:Se.modes.game?.ok?"game":cr),y(Se),l(Se.id)}else{let qe=Ft.previewLink&&Ft.previewLink.length<=2048&&
Se?.code==="BAD_PARAMS";C({message:qe?"Reload HermRetro to preview this game.":lb(Se),code:Se?.code})}}catch(Ft){Bt()&&C({message:fe?Ft.message:Ze(Ft,"read game links")})}finally{Bt()&&v(!1)}}o(re,"pr\
eview"),D(()=>(t.build?re({build:t.game}):p&&re(),()=>{$.current++}),[]),D(()=>{(ae?.state==="needsChoice"||ae?.state==="succeeded"&&(!Q||F))&&n()},[ae?.state]);async function Be(fe){if(J)return;if(!F&&
x.conflict&&!fe){R(!0);return}R(!1),P(!0),C(null);let Ge=F?{action:"build",id:F.id,approval:I}:{reviewedSource:x.source,commit:x.commit,mode:A,title:x.title,identity:x.id,...H?{holder:H.id,reviewedMode:!0}:
{},...fe?{conflict:fe}:{}},Re=await tn(e,pi,Ge);P(!1),Re.error?C({message:Re.error}):_(Re.job?.id??Re.requestId)}o(Be,"start");async function $e(){if(!J||F)return n();if(tt(ae))try{let fe=await Ke(pi,
{action:"cancel",requestId:ae.id,game:ae.game});fe?.ok?n():C({message:lb(fe)})}catch(fe){C({message:Ze(fe,"cancel download")})}}o($e,"cancel");function De(fe){se(),d(fe)}o(De,"tab");function He(fe){se(),
u(fe)}o(He,"change");function oe(){n(),pe?i(Q.id):Qt(e,{id:Q.id,source:!0})}o(oe,"finish");function be(){let fe=s.find(Ge=>Ge.id===Q.id)??{...x,id:Q.id};z(fe),re({build:fe})}o(be,"build");let Te=K?.message||
ae?.error?.error,Oe=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),ze=S&&k!==null&&k<100?"Importing "+k+"%":"Reading…";return a(ct,{open:!0,onOpenChange:fe=>{fe||n()},children:m(dt,{className:"cs-share cs-down\
load",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:fe=>{fe.preventDefault(),t.opener?.focus?.()},children:[m(it,{children:[a(at,{children:te}),!Ie&&!F?m("div",{className:"\
cs-share-options",children:[m("button",{disabled:J,"aria-pressed":!c,onClick:()=>De(!1),children:[a(O,{name:"github",size:16}),"GitHub"]}),m("button",{disabled:J,"aria-pressed":c,onClick:()=>De(!0),children:[
a(O,{name:"folder-opened",size:16}),"Import"]})]}):null]}),m("div",{className:"cs-share-body",children:[F?I?a(rb,{game:F,approval:I}):null:Ie?a(nb,{answer:x,mode:A,result:Q}):x?a(tb,{answer:x,mode:A,setMode:w,
edit:se,account:h,busy:J}):c?S?null:a(ib,{select:fe=>re({selection:fe})}):m("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[a(O,{name:"\
link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:fe=>He(fe.target.value),onKeyDown:fe=>{fe.key==="Enter"&&p.trim()&&!S&&re()}}),
p?a("button",{"aria-label":"Clear link",onClick:()=>He(""),children:a(O,{name:"close",size:15})}):null]}),m("div",{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),Oe?"SSH":h?"@"+h:
"No GitHub account access"]}),g?m("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(fe=>m("button",{className:"dl-browse",onClick:()=>re(
{access:fe}),children:["@",fe]},fe))})]}):null]}),S&&(c||F)?a("p",{role:"status",children:ze}):null,ne&&!J?a("p",{role:"status",children:Ur(ne)}):null,Te?a("p",{role:"alert",children:Te}):null]}),m("d\
iv",{className:"cs-share-actions",children:[a("button",{disabled:J&&!tt(ae),onClick:$e,children:Ie?"Done":F?J?"Close":"Not now":"Cancel"}),J&&!F?a("button",{onClick:n,children:"Hide"}):null,F?a(Fi,{icon:"\
tools",disabled:!I||J,onClick:()=>Be(),children:J?"Building…":"Allow build"}):Ie?m("div",{className:"dl-buttons",children:[pe?null:m("button",{onClick:be,children:[a(O,{name:"tools",size:15}),"Build\
 ROM"]}),a(Fi,{icon:pe?"play":"folder-opened",onClick:oe,children:pe?"Play":"Open project"})]}):ce?a(Fi,{icon:"refresh",onClick:()=>c?se():re(),children:c?"Choose again":"Preview again"}):x?a(Fi,{icon:"\
cloud-download",disabled:ue||ee||!x.modes[A]?.ok,onClick:()=>Be(),children:J?Ur(ae):we}):c?null:m("div",{className:"dl-buttons",children:[K?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>re({chooseAccount:!0}),
children:"Use GitHub account"}):null,a(Fi,{icon:"arrow-right",disabled:S||!p.trim(),onClick:()=>re(),children:S?ze:"Preview"})]})]}),x?.conflict?a(Vg,{conflict:x.conflict,mode:B?A:null,onChoose:Be,onClose:()=>R(
!1)}):null]})})}o(cb,"DownloadDialog");var US=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function WS(e,t,n){let r=t.expect?.baseline??{},s=e?Wr(n,e):null;return!e||tt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(WS,"changedSince");function qS(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(qS,"choiceTitle");function db({ctx:e,jobs:t,games:n}){let r=On(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?WS(i,s,t):!1;D(()=>{s&&l&&jr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(jr(e,s.id),d==="keep_mine"||!p)return;let u=await tn(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&G.notify({kind:"error",message:u.error})},"choose");return a(ct,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&jr(e,s.id)},"onOpenChange"),children:m(dt,{className:"cs-d\
l-choice",children:[a(it,{children:a(at,{children:qS(s?.expect)})}),a(jt,{children:US.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(db,"ChoiceDialog");async function Nl(e,t,n){let r=await tn(e,t,n);r.error&&G.notify({kind:"error",message:r.error})}o(Nl,"changeGame");var pb=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Nl(e,pi,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Nl(e,yd,{updateId:n.id}),"update"),goBack:o(n=>Nl(e,sf,{id:n.id}),"goBack"),reinstall:o(
n=>Nl(e,yd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function $S({job:e}){return m("article",{className:"cs-gcard",children:[a(Cs,{disabled:!0,game:null,label:e.title,title:e.title}),m(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Ur(e)]})})]})]})}o($S,"Installin\
g");function HS({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Wr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(tt).map(s=>`${n[s.
game]??s.title}: ${Ur(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(HS,"Announcer");function ub({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&tt(l)&&l.game!==s);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a($S,{job:l},l.id))]}):null,a(db,{ctx:e,games:n,jobs:r}),a(HS,{games:n,jobs:r})]})}o(ub,"Downloaded");function YS({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(YS,"DeviceStrip");function mb({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Np([e]),s=Al(e,{hardwareOn:t,busy:tt(e.job)||bn(r[e.id]??e.deviceOp)});return[a(Ns,{disabled:!!s,
icon:"desktop-download",run:o(()=>Li(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Mp,{surface:"bar"},"dialog")]}o(mb,"InstallButton");function QS({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(QS,"DeviceChip");function VS({games:e,ops:t}){let n=e.map(r=>[r,vl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(VS,"FlashAnnouncer");function JS({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(JS,"NewGameCard");function XS({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Ig,{ctx:e,path:t.data?.gamesDir},"folder"),[f,g]=N(null),[b,x]=N(null),y=pb(e,g),A=m(U,{onClick:o(K=>g({opener:K.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"\
cloud-download",size:14}),"Download"]},"download"),w=m(U,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),S=[f?a(cb,{ctx:e,initial:f,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Mp,{surface:"shelf"},"flash"),a(Hg,{ctx:e},"delete"),a(VS,{games:u??[],ops:r.ops},"announce")],v=o(K=>a(Wg,{ctx:e,game:K,job:Wr(n,
K),changes:y,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:$g,onInstall:o(C=>Li(C,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},K.id),"card"),k=a(ub,{ctx:e,reviewing:b,cards:(u??
[]).filter(K=>K.section==="downloaded").map(v),games:u??[],jobs:n},"downloaded"),E=s?a(kt,{children:s}):null;return s&&!u?.length?[a(kl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:E}),a("div",{children:w})]},"err")]:u?u.length?[a(kl,{title:"Your games",children:[a(QS,{hardwareOn:i,onSetUpDevice:d},"hw"),A,a("span",
{style:{display:"contents"},children:w},"new")]},"head"),E?a("div",{role:"alert",children:E},"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(K=>K.section!=="downloaded").map(v),a(JS,{onNewGame:c},"new")]})]},"mine"),k,h,...S]:[a(YS,{hardwareOn:i,onSetUpDevice:d},
"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(kt,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[A,a(U,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(Tg,{})]},"empty"),k,...S]:[a(kl,{title:"Your games"},"head"),a(et,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(XS,"GamesPage");function fb({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Do(e.ctx,e.viaProfile,e.games.
data?.games),s=Np(e.games.data?.games);return Fg(e.viaProfile),a(XS,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Qn("games.coverReq\
uested",{game:i,prompt:Ug}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(fb,"Games");var hb=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${V};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-a\
ctions{
align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 \
0
0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direct\
ion:column;
gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${V};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:fl\
ex;
flex-direction:column;font:12px ${V};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-downlo\
ad
.cs-share-game .cs-cart{width:132px;flex:none}.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-tit\
le
p{font-size:14px;color:var(--ui-text-primary);line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${V};color:var(--ui-text-secondary)}\

.cs-download .cs-share-title{flex:1;min-width:0}.cs-download .dl-origin,.cs-download .dl-plain,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons,.cs-download \
.dl-choice{
display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;margin:20px 0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${V}}
.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button,.cs-download .dl-plain{color:var(--ui-accent);background:none;border:0;padding:0;font:600 12px/1 ${V}}.cs-download .cs-share-review{
position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-review code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.c\
s-download
.cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 12px/1.5 ${V};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{
font:12px/1.3 ${V};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:16px}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var\
(--ui-accent)
75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-s\
ize:24px}
.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${V};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui\
-stroke-secondary)}
.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${V};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link\
-entry
h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-\
download
.dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-butto\
ns{
justify-content:center}.cs-download .dl-label{font:12px/1.5 ${V}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;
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
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var gb={id:"games",label:"Games",Page:fb,css:[Ng,hb,Bg,Kg],register:Eg,listens:{"games.removed":Rg},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[wl],"emulator.barActions":[mb]}};var ZS=o(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),xb=o(e=>new Date(e).toLocaleString(),"date"),Dp=o((e,t)=>e+" "+t+(e===1?"":"s"),"count"),eE={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function yb({files:e=[],commits:t}){let n=o(r=>e.reduce((s,i)=>s+
(i[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Dp(t,"commit")+" · ":"",Dp(e.length,"file"),e.some(r=>r.added||r.removed)?m(Ve,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}o(yb,"Files");function tE({ctx:e,game:t,pull:n}){let r=Dn(t,!0),s=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[a(O,{name:s?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:s?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(sn,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:xb(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[a(yb,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(Ve,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>m("p",{children:[m("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}o(tE,"PullCard");function nE({draft:e,act:t,waiting:n}){let r=e.summary,s=r.destination,i=r.approval;return m("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[s.number?"Commit to #"+s.number:"New pull request"," · ",s.subdir||"/"]}):null,s?.repo?m(Ve,{children:[m("code",{children:[
"@",s.login," · ",s.private?"Private":"Public"," · ",s.repo," → ",s.base,s.tip?" · "+s.tip.slice(0,10):""]}),s.fork?m("code",{children:[s.forkId?"Branch in ":"Create fork ",s.fork,s.branch?" · "+
s.branch:""]}):null]}):null,i?m("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,s?.path?a("code",{children:s.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(yb,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Dp(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[a(U,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(U,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(U,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&s.number?"Update #"+s.number:eE[r.kind]})]})]})}o(nE,"Review");function rE({ctx:e,act:t}){let n=ve(
{queryKey:[q,"contributionSetup"],queryFn:o(()=>Ke(Jn,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let s=await n.refetch();!s.isError&&s.data?.ok&&s.data.accounts?.length&&
await t("connected")}return o(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Oi,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(U,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}o(rE,"Connect");function oE({game:e,local:t}){let[n,r]=N([]),[s,i]=N(null),[l,c]=N(!1),d=s||t.data,p=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function u(h){
c(!0);try{if(h)i(await Ke(xo,{id:e.id,local:!0,account:h}));else{let f=await Ke(Vn,{action:"accounts"});f?.accounts?.length?r(f.accounts):i({error:f?.error||"No signed-in GitHub accounts found."})}}catch(f){
i({error:Ze(f,"compare game files")})}finally{c(!1)}}return o(u,"compare"),p?m(Ve,{children:[a("strong",{children:p}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(h=>m(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{u(h)},children:["@",h]},h)):a(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{u()},children:"Use GitHub account"})}):null]}):
d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(h=>a("code",{children:h},h))]}):null}o(oE,"Comparison");function bb({ctx:e,game:t,
data:n,refresh:r,unread:s,busy:i,modal:l=!1,local:c}){let d=Do(e,"contributions",[t]),p=On(e),[u,h]=N(()=>Object.keys(p||{}).find(C=>p[C].params.id===t.id&&[xo,Jn].includes(p[C].method))),[f,g]=N(""),
[b,x]=N(!1),y=d[u],A=b||!!(u&&(!y||tt(y)));D(()=>{!u||tt(y)||!y&&p?.[u]||(y||g("Connection interrupted. Check the latest status."),y?.state==="failed"&&g(y.error?.error||"Try again."),h(null),r())},[u,
y,p]);async function w(C){x(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let B=C==="installCli",R=await tn(e,B?Jn:xo,B?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
R.error?g(R.error):h(R.job?.id||R.requestId)}else{let B=await Ke(xo,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});B?.ok||g(B?.error||"Try again."),r()}}catch(B){g(Ze(B,"update cont\
ributions"))}finally{x(!1)}}o(w,"act");let S=n.pulls.filter(C=>C.state==="open"),v=n.pulls.filter(C=>C.state==="merged").sort((C,B)=>String(B.mergedAt).localeCompare(String(C.mergedAt))),k=n.pulls.filter(
C=>C.state==="closed"),E=o(C=>a(tE,{ctx:e,game:t,pull:C},C.number),"card"),K=m(Ve,{children:[A?a("span",{role:"status",children:"Working…"}):null,f?a("p",{role:"alert",className:"cs-error",children:f}):
null]});if(!l){let C=s.filter(M=>S.some(_=>_.number===M.number)&&(M.kind!=="offline"||n.error)),B=C.filter(M=>["opened","updated"].includes(M.kind)).at(-1),R=C.filter(M=>!["opened","updated","retired",
"adopted"].includes(M.kind)),j=s.filter(M=>["synced","patch","build","retired","adopted"].includes(M.kind)),P=B&&S.find(M=>M.number===B.number);return!A&&!f&&!n.draft&&!n.setup&&!n.pending&&!P&&!R.length&&
!j.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[K,P?E(P):null,R.slice(-4).map(M=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",M.number]})," ",M.text]},
M.id)),j.map(M=>M.kind==="patch"?a(U,{variant:"link",size:"sm",onClick:()=>{en(e,M.text,"Patch path copied.")},children:"Show patch in folder"},M.id):a("span",{children:M.text},M.id)),s.length&&(C.length||
j.length)?a(U,{size:"inline",variant:"link",disabled:A,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!A&&!n.draft?m("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!A?a(rE,{ctx:e,act:w}):null,n.draft?a(nE,{draft:n.draft,act:w,waiting:A||i}):null]})}return m("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,K,!S.length&&k.length?a(U,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,S.length?m(Ve,{children:[m("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+xb(n.checked*1e3):null,a(U,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(U,{size:"sm",variant:"ghost",
disabled:A,onClick:()=>{w("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",S.length,")"]}),S.map(E)]}):null,a(oE,{game:t,local:c},c.dataUpdatedAt),n.patch?a(U,{size:"sm",variant:"link",onClick:()=>{
en(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,v.length?m("details",{children:[m("summary",{children:["History (",v.length,")"]}),v.map(E)]},"merged"):null,k.length?m(
"details",{children:[m("summary",{children:["Closed (",k.length,")"]}),k.map(E)]},"closed"):null]})}o(bb,"Contributions");function wb(e,t,n,r){let s=je(),i=o(()=>{s.invalidateQueries({queryKey:[q,"con\
tributions",t.id]}),s.invalidateQueries({queryKey:[q,"contributionFiles",t.id]}),s.invalidateQueries({queryKey:[q,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=N(null),p=l&&c===t.id,u=ve({queryKey:[q,"contributions",t?.id,n],queryFn:o(()=>Ke(xo,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),h=ve({queryKey:[
q,"contributionFiles",t?.id,n],queryFn:o(()=>Ke(xo,{id:t.id,local:!0}),"queryFn"),enabled:p,refetchOnMount:"always",refetchOnWindowFocus:!1});D(()=>{l&&!r&&i()},[t?.id,n,r,l]);let f=u.data;if(!l||!f?.
ok)return{};let g=f.pulls.filter(w=>w.state==="open"),b=f.events.slice(f.events.findIndex(w=>w.id===f.ack)+1),x=b.some(w=>w.kind==="comment"&&g.some(S=>S.number===w.number)),y={game:t,ctx:e,data:f,unread:b,
busy:r||f.draft?.session&&f.draft.session!==n,refresh:i},A=t.id+":"+n;return{header:t.install?m(Ve,{children:[m(U,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":f.pulls.some(w=>w.state==="merged")?"History":"Contributions",x||g.some(ZS)||f.error?a("span",{className:"cs-pr-dot"}):null]}),a(ct,{open:p,
onOpenChange:w=>d(w?t.id:null),children:p?m(dt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(it,{children:a(at,{children:"Contributions"})}),a(bb,
{...y,modal:!0,local:h},A)]}):null})]}):null,inline:a(bb,{...y},A)}}o(wb,"useContributions");var vb="buildDrafts",Rs=new Map;function Op(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}o(Op,"key");function kb(e){let t=Qe(e,vb);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}o(kb,"history");function Ab(e,t,n){if(!e.workspace||!t.persistent)return;let r=kb(e).filter(i=>i.key!==t.key&&i.key!==n),{text:s}=t.
value.get();s&&s.length<=32768&&r.unshift({key:t.key,text:s}),Ce(e,vb,r.slice(0,20))}o(Ab,"save");function Sb(e,t,n,r){let s=Op(e,t,n),i=Rs.get(s);i&&(Rs.delete(s),i.key=Op(e,r),i.persistent=!0,Rs.set(
i.key,i),Ab(e,i,s))}o(Sb,"bindDraft");function sE(e,t,n){let r=Op(e,t,n);if(!Rs.has(r)){let s=!!(t||n?.gameIdentity),i=e.workspace&&s&&kb(e).find(l=>l.key===r);Rs.set(r,{key:r,persistent:s,value:he({text:i?.
text??"",attachments:[]})})}return Rs.get(r)}o(sE,"messageDraft");function iE(e,t,n){let r=o(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Ab(e,t)},"change"),s=o(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:s("text"),setAttachments:s("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=o(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}o(iE,"editMessage");
function Eb(e,t,n){let r=sE(e,t,n);return iE(e,r,ie(r.value))}o(Eb,"useMessageDraft");var yt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Ms=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Ps=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Bl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||yt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}o(Bl,"AttachmentCh\
ip");var Ts=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Cb=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Kb=new WeakMap;function Hr(e,t){let n=t?t.join(","):"plain",r=Kb.get(e);if(r||(r=new Map,Kb.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Cb.has(u)){let h=d[Cb.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Hr,"paintSheet");function Gp(e){return e<16?0:e/2-8}o(Gp,"spriteOriginX");function dr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Gp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,x=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(dr,"drawSpriteFrame");function Rl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Rl,"spriteAnimations");function _s(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(_s,"spriteFrameMs");function zi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=_r(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Yr,{animate:n==="lg",loaded:i})})}o(zi,"AssetThumb");function Fp(e,t){let[n,r]=N(0);return D(()=>{if(!e)return;let s=typeof window<"u"?window.matchMedia?.("(prefers-reduced-mo\
tion: reduce)"):null,i=null,l=o(()=>{i!==null&&(clearInterval(i),i=null)},"stop"),c=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||s?.matches){l();return}i===null&&(i=setInterval(
()=>r(d=>d+1),t))},"sync");return c(),typeof document<"u"&&document.addEventListener("visibilitychange",c),s?.addEventListener?.("change",c),()=>{l(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",c),s?.removeEventListener?.("change",c)}},[e,t]),n}o(Fp,"useSpriteTick");function aE({loaded:e,animate:t=!1}){let n=L(null),r=Lo(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?
s.moving:null,l=t&&i?i.frames:null,c=Fp(!!l,_s(s.animSpeed)),d=l?l[c%l.length]:s.standing?.tiles,p=l?!!i.flip:!!s.standing?.flip,u=s.canvasWidth??s.frameWidth??16,h=s.canvasHeight??s.frameHeight??16;return me(
()=>{let f=n.current,g=f?.getContext?.("2d");if(!g||!r)return;let b=4,x=u*b,y=h*b;f.width!==x&&(f.width=x),f.height!==y&&(f.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height);let A=Hr(
r,s.palette??null);d?.length?dr(g,A,d,{flip:p,height:h,left:0,scale:b,top:0,width:u}):g.drawImage(A,0,0,s.frameWidth??u,s.frameHeight??h,0,0,u*b,h*b)},[r,d,p,u,h,s.palette?.join(",")]),a("canvas",{"ar\
ia-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${u} / ${h}`}})}o(aE,"SpriteImage");function Yr({loaded:e,animate:t=!1}){return e.sprite?a(aE,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,
src:e.dataUrl})}o(Yr,"SheetFrame");function Is({asset:e}){let{state:t,asset:n}=It(e.path,e.version);return t==="ok"?a(Yr,{loaded:n}):null}o(Is,"AssetImage");function Nb({assets:e,onOpen:t,size:n="sm",
freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(zi,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}\
#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Nb,"AssetStrip");var Lp=new WeakMap;function Lo(e,t=null){let[n,r]=N(()=>(t&&Lp.get(t))??
null);return D(()=>{let s=(t&&Lp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Lp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Lo,"useImage");
function Bb({image:e,frame:t,scale:n}){let r=L(null);return me(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),
s.height!==c&&(s.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Bb,"FrameCanvas");var Ml={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Rb=/(^|\s)@([^\s@]{0,40})$/;function Mb({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(lE,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Ml[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ae} draws them.`}):null]})}o(Mb,"MentionPicker");function Ds(e,t){let[n,r]=N(null);return D(()=>{if(!e){r(!1);
return}let s=!0;return Ke(_m,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Ds,"useProjectAssets");function lE({asset:e}){let{state:t,
asset:n}=It(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Yr,{loaded:n}):null})}o(lE,"AssetTile");function Pl(e,t,n=""){let r=Gr.get(),s=r[e];Gr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}o(Pl,"attachToBuild");function Pb({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:s,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:p=null,game:u=null,ask:h=null,review:f=null,ctx:g,conversation:b}){let{text:x,setText:y,attachments:A,setAttachments:w,submit:S}=Eb(g,b,u),[v,k]=N(
null),[E,K]=N(0),C=ie(Gr)[c??""]??null,B=L(null),R=Ds(v&&u?u.id:null,v?"open":"closed"),j=(v?.query??"").toLowerCase(),P=Array.isArray(R)?R.filter(I=>!j||String(I.name).toLowerCase().includes(j)||String(
I.file??"").toLowerCase().includes(j)).slice(0,8):R===!1?[]:null;D(()=>{C&&!C.used&&(Gr.set({...Gr.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&w(I=>Xd(I,C.attach)),C.text&&y(I=>I.trim()?`${I.trimEnd()}\

${C.text}`:C.text),Ts(()=>B.current?.focus?.()))},[C?.seq,c]),me(()=>{let I=B.current;I&&(I.style.height="auto",I.style.height=`${Math.min(I.scrollHeight,200)}px`)},[x]),me(()=>{n&&k(null)},[n]);let M=o(
(I,W)=>{let $=u?Rb.exec(I.slice(0,W??I.length)):null;$?(k({start:(W??I.length)-$[2].length-1,query:$[2]}),K(0)):k(null)},"track"),_=o(I=>{if(!I||!v||t)return;let W=B.current,$=W?.selectionStart??x.length,
Y=`${x.slice(0,v.start)}${x.slice($)}`.replace(/^\s+$/,"");y(Y),w(ae=>Xd(ae,[{path:I.path,name:I.name}])),k(null),Ts(()=>{W?.focus?.(),W?.setSelectionRange?.(v.start,v.start)})},"choose"),F=o(()=>{let I=B.
current,W=I?.selectionStart??x.length,$=x.slice(0,W),Y=$&&!/\s$/.test($)?" @":"@",ae=`${$}${Y}${x.slice(W)}`;y(ae),k({start:W+Y.length-1,query:""}),K(0),Ts(()=>{I?.focus?.(),I?.setSelectionRange?.(W+Y.
length,W+Y.length)})},"openPicker"),z=o(async()=>{!x.trim()&&!A.length||t||r||(k(null),await S(i))},"send");return h?m("div",{className:"cs-b-comp asking",children:[d,h,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(St,{label:`Stop ${Ae}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[d,f,v&&u&&!t?a(Mb,{index:E,items:P,onHover:K,onPick:_,query:v.query}):null,A.length?a("div",{className:"cs-b-ch\
ips",children:A.map(I=>a(Bl,{item:I,disabled:t,onRemove:o(W=>w($=>$.filter(Y=>Dr(Y)!==Dr(W))),"onRemove")},Dr(I)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:o(()=>k(null),
"onBlur"),onChange:o(I=>{y(I.target.value),t||M(I.target.value,I.target.selectionStart)},"onChange"),onKeyDown:o(I=>{if(!t&&v&&u){let W=P?.length??0;if(I.key==="Escape"){I.preventDefault(),k(null);return}
if(W&&(I.key==="ArrowDown"||I.key==="ArrowUp")){I.preventDefault(),K($=>($+(I.key==="ArrowDown"?1:W-1))%W);return}if(W&&(I.key==="Enter"||I.key==="Tab")&&!I.shiftKey){I.preventDefault(),_(P[Math.min(E,
W-1)]);return}}I.key==="Enter"&&!I.shiftKey&&!I.nativeEvent?.isComposing&&(I.preventDefault(),z())},"onKeyDown"),placeholder:s,ref:B,rows:1,value:x}),m("div",{className:"cs-b-comp-row",children:[u?a(St,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Mention an asset",disabled:t,onClick:F,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,p,a("span",{className:"cs-grow"}),e?a(St,{label:`Stop ${Ae}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!x.trim()&&!A.length,onClick:z,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Pb,"BuildComposer");var Qr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Vr=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Jr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Qr,["ultra","Ultra","Maximum reasoning"]]:Qr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Jr,"effort\
Levels");var Os=o(e=>Qr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function ht(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(ht,"modelName");
var Gs=o(e=>{let{name:t,tags:n}=ht(e);return[t,...n].join(" ")},"modelTitle"),Tb=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Xr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Xr,
"providerMarks");function an({slug:e,letters:t,className:n,fallback:r}){let s=Ag(e),i=Nm().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(an,"ProviderMark");function Tl(e,t){let n=L(t);n.current=t,D(()=>{if(!e)return;let r=o(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}o(Tl,"useModelReturn");var zp=0,_b=he(0);function Ib(e,t){let n=de(()=>he(++zp),
[e,t]);return Tl(!0,()=>n.set(++zp)),me(()=>()=>n.set(++zp),[n]),n}o(Ib,"useDraftCatalogVisit");function Ls(e,t=!0,n=_b){let r=ie(cs),s=ie(G.state.gateway),i=ie(pt),l=ie(wo),c=ut(),d=er(),p=je(),u=ie(
n),h=[q,"models",d,e??"profile",r.id,i,l,u],f=t&&s==="open"&&!!c,g=o(()=>n.get()===u&&er()===d&&_e()===r&&pt.get()===i&&wo.get()===l,"current"),b=Wa(p,h,()=>d,()=>Ke("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),x=o(S=>So(S,g,b.queryFn),"queryFn"),y=ve({...b,select:e?b.select:S=>S.latest??S.answer,queryFn:x,enabled:f,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Tl(f&&
n===_b,()=>y.refetch?.({cancelRefetch:!1}));let A=p.getQueryState?.(h)?.dataUpdateCount,w=de(()=>{if(e)return y.data;if(y.isError||y.isPending||!y.data||!c)return null;let S=o((k,E)=>({...k,owner:r,revision:i,
studio:l,source:d,latest:o(()=>{if(!g())return!1;let K=p.getQueryState?.(h);return!p.getQueryState||K?.status==="success"&&K.fetchStatus==="idle"&&!K.isInvalidated&&K.dataUpdateCount===E},"latest")}),
"proof"),v=o(async()=>{if(!g()||(await p.cancelQueries({queryKey:h,exact:!0}),!g()))return null;await p.fetchQuery({queryKey:h,queryFn:x,staleTime:0,retry:!1});let k=p.getQueryState(h);return!g()||!k?.
data?null:S(k.data.latest??k.data.answer,k.dataUpdateCount)},"afterInstall");return{...S(y.data,A),afterInstall:v}},[e,y.data,y.isError,y.isPending,c,r,i,l,d,A,n,u]);return{...y,data:w}}o(Ls,"useModel\
Options");var Ob="buildModel",jp=he({saves:0,unsaved:null});function Wp(e){let t=Qe(e,Ob);return t&&typeof t=="object"?t:{}}o(Wp,"savedDraftModel");function qp(e,t){jp.set({saves:jp.get().saves+1,unsaved:Ce(e,Ob,
t)?null:t})}o(qp,"saveDraftModel");var cE=o((e,t)=>!e||!Vr(e)&&Jr(e).some(([n])=>n===t),"effortAllowed");function Db({effort:e,...t},n){return e&&cE(n,e)?{...t,effort:e}:t}o(Db,"withEffort");var Fs=o(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),_l=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Up=o((e,t,n)=>_l(e,t)?.capabilities?.[n]??null,"modelCaps"),Il=o((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function $p(e,t){let{unsaved:n}=ie(jp),r=Ls(null,t,e.modelVisit),s=n??Wp(e),i=s.provider||s.model?s:r.data,l=tp(r.data,i)?i:null,c=Fs(r.data),d=Up(c,l?.provider,
l?.model),p=Db({...l!==s?{}:s,model:l?.model,provider:l?.provider},d);return[p,o(h=>{(h.effort??"")!==(p.effort??"")&&!Il(h,r)||qp(e,Db(h,Up(c,h.provider,h.model)))},"update"),r]}o($p,"useDraftPick");
function Dl(e){let[t,n,r]=$p(e,!0),s=de(()=>Fs(r.data),[r.data]),i=_l(s,t.provider)?.slug??t.provider,l=Up(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:No(i,l),effortOpen:Il(
t,r),change:o(c=>n({...t,...c}),"change"),chooseModel:o((c,d)=>n({...t,...Si(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Dl,"useNewChatModel");var Fo="*starred",Zr=o((e,t)=>`${e}:${t}`,"starKey");function Gb(e,t,n,r){return de(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||ht(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Fo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Zr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Gb,"useModelRows");function Lb({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Fo,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(an,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}o(Lb,"ProviderRail");function dE({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=ht(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(an,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}o(dE,"ModelRow");function Fb({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:g,withProvider:b}){let x=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(dE,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:f,row:A,starred:u.has(Zr(A.provider,A.model)),withProvider:b},Zr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Fb,"ModelList");
var ji=o(e=>()=>{e(),G.navigate?.(Nr("accounts",void 0,er()))},"connectProvider");function Ol(e){let[t,n]=N(()=>{let s=Qe(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ce(e,"buildModelStars",[...i])},
"toggle")]}o(Ol,"useModelStars");function Gl(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===Fo||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Gb(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Gl,"useModelBrowse");function pE({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Fo)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(pE,"listHead");function uE({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Fo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(uE,"\
listEmpty");function Ll({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:f,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:w,openTab:S,query:v,setQuery:k}=e,E=t.find(K=>K.slug===y)??null;return[a(Lb,{marks:n,onConnect:d,onTab:S,providers:t,tab:w?null:y},"rail"),a(Fb,{empty:uE(e,u,h,f),full:x,groups:A,
head:pE(e,E,g,p),many:b,marks:n,onChoose:c,onStar:o(K=>s(Zr(K.provider,K.model)),"onStar"),picked:l,placeholder:"Search models",query:v,search:i,setQuery:k,stars:r,withProvider:!w&&y===Fo},"list")]}o(
Ll,"ModelBrowser");var Hp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Fl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Hp[e.key]&&r.length?r[(s+Hp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Fl,"moveFocus");function Ui(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Hp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Ui,"radioProps");var mE="Quicker replies. Uses more of your plan";function zb({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Vr(e),l=Jr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:ht(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...Ui(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(zb,"EffortColumn");function jb({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],mE]].map(([c,d,p,u],h)=>a("button",{...Ui(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ae} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}o(jb,"SpeedBar");var fE=560,hE=500,gE=440;function bE(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(bE,"panelArea");function Ub({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[x,y]=N(!1),[A,w]=Ol(e),S=L(null),v=L(null),k=i?.data,E=de(()=>Fs(k),[k]),K=b?null:k,
C={model:n?.model??t?.model??K?.model??null,provider:n?.provider??t?.provider??K?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},B=de(()=>Xr(E),[E]),R=_l(E,C.provider),j=R?.
slug??C.provider,P=!!(k&&C.provider&&!R&&Array.isArray(k.providers)),M=R?.capabilities?.[C.model]??null,_=Gl(E,A,R?.slug),F=!_.needle&&_.activeTab===j&&No(j,M),z=C.model?ht(C.model).name:"Default mode\
l",[I,W]=N(null),$=!!(I&&I.width<hE),Y=!!(I&&I.width<gE);me(()=>{if(!x||!S.current?.getBoundingClientRect){W(null);return}let H=o(()=>{if(!S.current)return null;let J=S.current.getBoundingClientRect().
left,{start:ue,end:ce,clip:T}=bE(S.current),Z=Math.min(fE,ce-ue-24),ee=Math.max(ue+12-J,Math.min(0,ce-12-J-Z));return W(ge=>ge&&ge.left===ee&&ge.width===Z?ge:{left:ee,width:Z}),T},"measure"),le=H(),ne=typeof ResizeObserver==
"function"&&le?new ResizeObserver(()=>H()):null;return ne?.observe(le),window.addEventListener("resize",H),()=>{ne?.disconnect(),window.removeEventListener("resize",H)}},[x]),D(()=>{if(!x)return;_.openTab(
null),Ts(()=>v.current?.focus?.());let H=o(ne=>{S.current&&!S.current.contains(ne.target)&&y(!1)},"away"),le=o(ne=>{ne.key==="Escape"&&(ne.preventDefault(),y(!1))},"key");return document.addEventListener(
"mousedown",H),window.addEventListener("keydown",le),()=>{document.removeEventListener("mousedown",H),window.removeEventListener("keydown",le)}},[x]),D(()=>{s&&y(!0)},[s?.message]);let ae=o(H=>{y(!1),
!h&&(b||H.model!==C.model||H.provider!==j)&&l(Si(C.fast,H),H)},"choose"),Q=o(()=>y(!1),"close");return m("div",{className:"cs-b-mp",ref:S,children:[m("button",{"aria-expanded":x,"aria-haspopup":"dialo\
g",className:`cs-b-mp-chip${x?" open":""}${P?" warn":""}`,disabled:h,onClick:o(()=>{!x&&(i?.data||i?.isError)&&!i.isFetching&&i.refetch?.({cancelRefetch:!1}),y(!x)},"onClick"),title:C.model?`${C.model}\
 · ${R?.name??C.provider??""}`:"Model and effort",type:"button",children:[P?a(O,{name:"warning",size:12}):a(an,{className:"cs-b-mp-mark",letters:B.get(R?.slug)??Tb(j),slug:j}),a("span",{className:"cs\
-b-mp-name",children:P?`${C.provider} is signed out`:z}),P?null:a("span",{className:"cs-b-mp-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Os(C.effort)}),!P&&C.fast?a("\
span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ae} finishes\
 this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),x?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${$?" narrow":""}${Y?" tiny":""}`,role:"d\
ialog",style:I?{left:I.left,width:I.width}:void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use i\
t"}),a(U,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(Ll,{browse:_,failed:i?.isError,known:!!k,marks:B,narrow:$,onChoose:ae,onConnect:ji(
Q),onStar:w,picked:o(H=>H.model===C.model&&H.provider===j,"picked"),providers:E,search:v,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(zb,{caps:M,
disabled:h||f,narrow:$,onEffort:c,shown:C})]}),a(jb,{disabled:h||!!s,fast:C.fast,held:r,narrow:$,onFast:o(H=>d(H,{model:C.model,provider:C.provider}),"onFast"),onManage:ji(Q),speed:F})]}):null]})}o(Ub,
"ModelPicker");function Wb({ctx:e,stored:t,chat:n,disabled:r}){let s=Ls(n?.runtime??null,!!n?.runtime);return a(Ub,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??
null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>$h(t),"onCancelConfirm"),onConfirm:o(()=>{or(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{ul(t,{effort:i})},"onEffort"),onFast:o(i=>{ul(t,
{fast:i})},"onFast"),onPick:o((i,l)=>{ul(t,{...i,fastOk:No(l.provider,l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Wb,"ChatModelPicker");function Yp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,
disabled:i=!1}){return a(Ub,{ctx:e,draft:!0,disabled:i,effortLocked:!Il(t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),
options:r,value:t})}o(Yp,"DraftModelPicker");var Qp={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var qb=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Vp=o((e,t,n="a file")=>r=>{let s=yt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
xE={music:"music",sound:"sound","music sound":"music and sound"},yE=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?xE[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),wE={...Qp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:yE,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${qb(e)} guide`,`Read the ${qb(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Vp("Writing","Wro\
te"),patch:Vp("Editing","Edited"),read_file:Vp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=yt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Wi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Qp))t===null&&Wi.add(e);var Jp=new Set(["rom_build","web_build","web_preview","present_game"]),Xp=/\.(png|gif|jpe?g|webp)$/i,
xt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Dt(e){let t=xt(e.name),n=wE[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Dt,"stepWords");function $b(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(xt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o($b,"stepDetail");function Hb(e,t){return typeof e!="string"||!Xp.test(e)?null:Ms(e)?e.replace(/^file:\/\//,""):Ps(t,e)}o(Hb,"image\
Path");function Yb(e,t){return e.state!=="done"||!xt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Hb(n,t)).filter(n=>n&&pr(n)==="Playtest frame")}o(Yb,"capturedFrames");function Qb(e,t){
let n=[],r=o(s=>{let i=Hb(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Qb,"stepImages");function pr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(pr,"assetKind");var vE=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Vb(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(vE)){let i=s[2].trim().replace(/^file:\/\//,""),l=Ms(i)?
i:Ps(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Vb,"replySegments");function qi(e,t){return e.flatMap(n=>Vb(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:pr(r.path),step:"In th\
e reply",at:n.at??null})))}o(qi,"replyAssets");function kE({asset:e,line:t,onOpen:n,featured:r}){let s=Na(),{state:i,code:l,asset:c}=_r(e.path,e.version);if(i==="none")return ai?a(ai,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Yr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(kE,"ReplyImage");var ln=Kr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Vb(e.text,t),i=qi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(kE,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(ai?a(ai,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var zl=Rt(!1),zs=Rt({aside:null,tail:null}),$i=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Gn=Object.fromEntries($i),zo=["style","title","cover"],jl="Approved: ",AE=new RegExp(`^${jl}(${$i.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Jb=o(e=>AE.test(e),"isApproval");function Xb(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(Xb,"planStep");var Zb=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function ur(e,t=!1){let n=[],r=null;for(let s of e)s.kind==="user"&&!s.followup||!r||r.ended&&s.kind!=="end"?(r={key:`t${n.length}`,user:s.kind==="user"?s:null,items:s.kind==="user"?[]:[s],ended:!1},n.
push(r)):r.items.push(s),s.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}o(ur,"deriveTurns");function Hi(e,t){let n=[],r=[],s=[],i=null,
l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.
kind==="tools")for(let K of E.tools){let C=xt(K.name),B=C==="build_report"&&K.state!=="failed"?K.info?.report??K.report:null;B&&(l=B,c=K.info?.reportedAt??K.finishedAt??K.startedAt??null),!Wi.has(C)&&
!(C==="clarify"&&d)&&n.push({type:"step",tool:K})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?s.push(E):E.kind==="end"&&(i=E);let p=n.
length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(E=>E.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,p),x=[
...n.slice(h,f),...n.slice(p)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),y=x.filter(E=>E.type==="step").map(E=>E.tool),A=[],w=[];for(let E of y){let K=Yb(E,t),C=new Map;for(let B of Qb(E,t)){
let R=A.findIndex(M=>M.path===B),j=EE.test(xt(E.name))&&(R===-1||A[R].looked);R!==-1&&A.splice(R,1);let P={path:B,version:E.id,kind:pr(B),step:Dt(E)[1],at:E.startedAt??null,looked:j};A.push(P),C.set(B,
P),!K.length&&!j&&P.kind==="Playtest frame"&&w.push(P)}for(let B of K)w.push(C.get(B))}let S=y.filter(E=>Jp.has(xt(E.name))),v=S[S.length-1]??null,k=[...y].reverse().find(E=>xt(E.name)==="present_game"&&
E.state==="done")??null;return{intro:g.map(E=>E.item),outro:b.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:w,built:S.some(
E=>E.state==="done"),buildFailed:v?.state==="failed"?v.info?.error??"The build failed.":null,buildState:eu(Zp(e)),report:l,reportAt:c,note:k?.info?.note??null,unfinished:sp(l?.unfinished,k?.info?.unfinished),
running:y.find(E=>E.state==="running")??null}}o(Hi,"turnParts");var SE=new Set(["rom_build","web_build"]);function Zp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)SE.has(
xt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}o(Zp,"lastCompile");function eu(e){return e?e.state==="done"?"built":e.state:null}o(eu,"compileState");function ex(e){return xt(
e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}o(ex,"isGameBuild");function Ul(e){let t=[];return e.forEach((n,r)=>{let s=Zp(n),i=eu(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.
items)if(f.kind==="end")d=f.at??d;else if(f.kind==="tools")for(let g of f.tools){xt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:xt(g.name)==="present_game"&&g.state==="d\
one"&&(c=g.info?.unfinished??null);for(let b of g.state==="failed"?[]:g.info?.images??[])pr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),
h=Jb(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!sp(l?.unfinished,c),buildRef:ex(s)?s.info?.buildRef??
null:null,resultCall:ex(s)?s.resultCall??null:null,thumb:p})}),t}o(Ul,"buildHistory");function tx(e){let t=eu(Zp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Jp.has(xt(r.name))))}o(tx,"turnBuilt");var EE=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Wl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of qi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Wl,"madeAssets");var CE={failed:"error",stopped:"debug-stop",unknown:"question"},KE=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),jo=Kr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Dt(t),d=t.state==="running",p=$b(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:CE[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:xt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Nb,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:ks(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),KE);var NE=[];function nx(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(jo,{assets:NE,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(ln,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Wi.has(xt(l.name))));return s(),n}o(nx,"workBlo\
cks");var BE=o(e=>e.name===Or&&(!e.args?.action||e.args.action==="spawn"),"spawns"),ox=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(BE):[]),"spawnSteps"),ql=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),rx=o((e,t)=>!!ql(e)&&ql(e).slice(0,400)===ql(t).slice(0,400),"sameGoal");function sx(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:ql(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(sx,"helperOf");function RE(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(E=>E.index===g)??null,x=i?.results.find(E=>E.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",w=o(E=>y?E.id===y:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?rx(E.goal,A):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&rx(E.goal,A)),"matc\
hes"),S=b?null:t.find(E=>!n.has(E.id)&&w(E))??null;S&&n.add(S.id);let v=i?ol(s,i,g):null,k={delegationId:p,callId:u,index:g,goal:A};h.push(sx(`${e.id}:${g}`,g,A,{found:S,task:v,result:x,id:y,origin:k,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(RE,"spawnHelpers");function ME(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(ME,"noticedHelper");function PE(e){let t=e.flatMap(ox).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(PE,"namedIds");function $l(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:PE(e),notices:rl(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=ox(d).reverse().map(u=>RE(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>sx(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:ME(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
$l,"helperGroups");var TE=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Hl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&TE(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Hl,"findHelper");function ix(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(ix,
"withoutHelperSteps");var _E=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function IE(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return _E.find(([l])=>l.test(i))?.[1]??null}o(IE,"helperProvider");var DE=o(()=>null,"NO\
NE"),Yi=Rt(DE);function Yl(e){let n=Ls(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return de(()=>{let i={model:r,provider:s};return l=>IE(l,i,Array.
isArray(n)?n:[])},[r,s,n])}o(Yl,"useHelperProviders");var ax=o(e=>Ye(Yi)(e),"useHelperProvider");function Uo({status:e,model:t=null}){let n=ax(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(an,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Uo,"HelperAvatar");var lx="buildHelperWidth",Ql=320,ux=420,cx=16,dx=o(e=>Number.isInteger(e)&&e>=Ql?e:null,"saved"),px=o((e,t)=>Math.round(Math.max(Ql,Math.min(e,t-ux))),"fitWidth");function mx(e){let[t,n]=N(()=>dx(Qe(e,
lx))),r=Me((s,i=!0)=>{let l=dx(s);n(l),i&&Ce(e,lx,l)},[]);return[t,r]}o(mx,"useHelperWidth");var fx=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function OE(e){let[t,n]=N({now:null,max:null});return me(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Ql,i.clientWidth-ux);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Nt(l,s,i)},[]),t}o(OE,"useBounds");function hx({width:e,onWidth:t}){let n=L(null),r=L(null),[s,i]=N(!1),l=OE(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Ql,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?cx:p.key==="ArrowRight"?-cx:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:f}=d(p.currentTarget),g=px(f+u,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=px(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(hx,"PanelEdge");var Vl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function gx({name:e,text:t},n){let r=Dt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(yt(t))?`${r} · ${t}`:r}o(gx,"toolLine");function bx(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?gx(t,!t.done):t?.text??""}o(bx,"helperLine");function xx(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>gx(n,t&&r===e.tail.length-1))}o(xx,"helperTail");function mr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(mr,"helperElapsed");function yx(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>mr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&mr(l,t)!=null?l.startedAt+mr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(yx,"groupElapsed");var eo=o(e=>e==null?"":ks(e),"elapsedWords");var GE=2500,LE=10;function FE(e,t,n,r){let[s,i]=N([]);return D(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<LE;f++){let g=await Yh(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){h=!ye(f).notLoaded}!l&&r&&h&&(c=setTimeout(u,
GE))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(FE,"useHelperTranscript");function wx({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=Ye(Vt),l=e?.items,c=e?.helpers,d=de(()=>ur(
l??[]),[l]),p=de(()=>Hl($l(d,c),n),[d,c,n]),u=p?.status==="working",h=gn(u),f=Yl(e),g=FE(t,e?.runtime??null,p?.id??null,u),b=de(()=>sr(g,u).filter(S=>S.kind!=="user"),[g,u]),x=L(null),y=L(!0);if(me(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),D(()=>{p||dl()},[p]),!p)return null;let A=Vl[p.status],w=eo(mr(p,h));return a(Yi.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(hx,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(Uo,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${ht(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:dl,type:"button",children:a(O,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
S=>{let v=S.currentTarget;y.current=v.scrollHeight-v.scrollTop-v.clientHeight<48},"onScroll"),ref:x,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...nx(b,i),!u&&p.summary&&!b.some(S=>S.kind==="assistant")?a(ln,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Uo,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{ml(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:dl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(wx,"HelperPanel");var tu=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],zE=["Right","Left","Up","Down"],jE=/^(.*?)\s*\b(right|left|up|down)$/i,Qi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function vx(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>tu.some(([p])=>p===d.kind)).map(d=>i(Qi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...tu.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(vx,"pieceSections");function Jl(e){let t=[];for(let n of e){let r=n.name.match(jE),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Jl,"spriteStates");var Xl=o(e=>zE.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),js=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function kx(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(kx,"livelyState");var Ax=o(e=>tu.find(([t])=>t===e)?.[1]??null,"sectionName");function Us({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=L(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return me(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
let f=d*s,g=p*s;u.width!==f&&(u.width=f),u.height!==g&&(u.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let b=Hr(e,i);l&&(h.globalAlpha=.28,dr(h,b,l,{flip:r,height:p,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),dr(h,b,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Us,"SpriteFrameCanvas");function fr(e=t=>t.parentElement){let t=L(null),[n,r]=N(typeof IntersectionObserver!="function");return D(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(fr,"useInList");function UE({piece:e}){let{asset:t}=It(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??yt(e.path)})}o(UE,"PieceName");function nu({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Is,{asset:e}):null})}o(nu,"PieceThumb");function WE({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=fr();return D(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(nu,{near:l||
t,piece:e}),l||t?a(UE,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??yt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(WE,"P\
ieceRow");function qE({sprite:e,state:t,position:n}){let r=js(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Us,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(qE,"StateRow");function Sx({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
WE,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(qE,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(Sx,"PieceList");var $E=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Ex({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:$E.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(Ex,"ArtRail");var to=Rt(()=>{});function ru({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(ru,"artMarks");function Zl({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=fr(),
l=Ye(to),c=Qi(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[m("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Is,{asset:c}):null,...ru({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Zl,"ArtTile");function ec(e,t){let n=Ye(Vt),[r,s]=N(null);return D(()=>{if(!e){s(null);return}let i=!0;return Ke(Pm,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(ec,"useAssetInfo");function Cx(e,t){let n=Ye(Vt),r=Vd(),[s,i]=N({}),l=e.join(`
`);return D(()=>{let c=!0;i({});let d=e.map(p=>Qd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Cx,"useImages");function Kx({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=js(e,Xl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return m("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Us,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(Kx,"StateTile");function Nx({asset:e,awake:t}){let n=Ye(to),r=Qi(e),[s,i]=N(t);t&&!s&&i(!0);let l=ec(s?e.path:null,e.modifiedAt),{asset:c}=It(t?r.path:null,r.version),d=Lo(c?.dataUrl,c),p=l?.sprite??null,u=de(()=>Jl(
Rl(p)),[p]),h=t&&u.some(g=>Object.values(g.byDirection).some(b=>b.frames.length>1)),f=Fp(h,_s(p?.animSpeed));return a("div",{className:"cs-b-pm-states",children:u.length?u.map((g,b)=>a(Kx,{colors:l?.palette?.
colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:g.name}),"onOpen"),sprite:p,state:g,tick:f},b)):a(Zl,{asset:e,awake:t})})}o(Nx,"SpriteSet");function Bx({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=fr();return a("div",{className:"cs-b-pm-set",ref:s,children:[m("b",{children:[a("span",{children:e.name},"name"),...ru({fresh:n,noted:r})]},"nam\
e"),i?a(Nx,{asset:e,awake:t},"states"):null]})}o(Bx,"SpriteRow");var ou=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],HE=["all","new","noted"],Rx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Mx=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function YE(e,t,n){let r=(e||[]).filter(s=>ou.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(ou.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(YE,"artFilters");function Px({game:e,notes:t,since:n}){let r=Ds(e?.
id,e?.sourceDigest),[s,i]=N("all"),[l,c]=fr(()=>null),d=L(null),p=YE(r,t,n),u=new Set(p.new.map(f=>f.path)),h=o(f=>({asset:f,awake:c,fresh:u.has(f.path),noted:!!t[f.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),D(()=>{d.current&&(d.current.scrollTop=0)},[s]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?m("div",{className:"cs-b-pm-art",children:[a(Ex,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:ou.flatMap(([f,g])=>{
let b=p[s].filter(x=>x.kind===f);return b.length?[HE.includes(s)?a("small",{children:g},`h:${f}`):null,...b.map(x=>a(f==="sprite"?Bx:Zl,h(x),x.path))]:[]})})]}):null]})}o(Px,"ArtCard");function su(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(su,"playableSha");function QE(e){return e?.web?.buildId??su(e)}o(QE,"playableIdentity");function Ws(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=QE(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Ws,"playableUpdate");function _x(e,t){return t?.isError?ye(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ze(t.error,"run the player"):e?.
id===wt&&t?.data?.error?String(t.data.error):null}o(_x,"playerFailure");function Ln({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||_x(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Ln,"PlayerNotice");function Tx({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(et,{children:`Starting the player for ${e.title}…`})})}o(Tx,"Starting");
var VE=8e3;function JE(e,t){let[n,r]=N(null);return D(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),VE);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(JE,"useFrameShown");function Fn({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=JE(c??null,s),g=null;if(e){let b=n?.data;_x(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(kt,{children:b.error}),Pt(e)?null:a(Ns,{icon:"comme\
nt-discussion",run:o(()=>Qt(p,e,_i(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(Tx,{game:e},"starting"),a(Am,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Tx,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(et,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(Fn,"PlayerStage");function no({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(kt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(U,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(no,"PlayerAway");function Ix({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Ix,"Screen");function zn(e,t=!1){return!!(e?.webExport&&su(e)||t&&e?.rom)}o(zn,"canPlayInBuild");function XE({game:e}){let[t,n]=Fr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Ix,{className:"cs-b-p\
c-img",game:e,image:n})})}o(XE,"PlayScreen");function Wo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(XE,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Wo,"PlayCard");var ZE={done:"Done",now:"Building",next:"Next"};function eC(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Dt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(eC,"doing");function tC({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Cs,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[zn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Pr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(tC,"Ready");function Dx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(tC,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:eC(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:ZE[p.state]})]},u))})]})}o(Dx,"BuildProgress");function nC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(nC,"sections");function Ox({plan:e}){let t=zo.map(n=>[n,e.approved.includes(n)?Zb(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...nC(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Gn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Ae}`})]})]})}o(Ox,"PlanSheet");function Gx({plan:e,work:t,onWork:n}){let r=$i.findIndex(([s])=>s===Xb(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:$i.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Gx,"PlanTrack");var rC=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Lx({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;D(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(rC(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Lx,"QuestionForm");function oC({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Gn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),Gn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(oC,"SkipDialog");function Fx({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Gn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(oC,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Fx,"Revie\
wBar");var sC={...wi,"D-pad":["←","↑","↓","→"]},zx=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function iC({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:zx(sC[t.
button]??[])}),a("td",{children:zx([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(iC,"Controls");var jx=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Ux({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),jx("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?jx("Controls",a(iC,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Ux,"BriefCard");var aC="ABCDEFGHIJKL";function lC({stage:e,option:t}){return e==="cover"?a(Zt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(lC,"Pictu\
re");function Wx({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Gn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(lC,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:aC[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Wx,"OptionsCard");function iu({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(iu,"LevelCard");function qx({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(Ux,{brief:c}):null:l==="art"?a(Px,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(iu,{tuning:c.tuning}):null:c.options?.length?a(Wx,{onPick:zo.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(qx,"StageCard");function $x({children:e}){let t=L(null);return D(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o($x,"PlanTa\
il");function cC(e,t,n){let r=zo.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Gn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${jl}${s}. Skip the rest of the reviews and build the\
 game.`:`${jl}${s}.`}o(cC,"approvalMessage");var dC=150;function pC(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=de(()=>({key:i,seq:0}),[i]),c=L(null);me(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=L(""),p=L({key:null,busy:!1}),u=o(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?Tn({action:"plan",...JSON.parse(i)}).then(f=>{if(c.current!==l||h!==l.seq)return;let g=f?.
ok?{key:i,...f.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,s(g))}).catch(()=>{}):(d.current="",s(null),Promise.resolve())},"load");return D(()=>{let h=p.current.key===i&&p.current.
busy&&t;if(p.current={key:i,busy:t},!h){u();return}let f=setTimeout(()=>{u()},dC);return()=>clearTimeout(f)},[i,t,n]),[r?.key===i&&r.all?r:null,u]}o(pC,"usePlan");function Hx({ctx:e,game:t,pending:n,chat:r,
send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=pC(p,u,p&&u?r?.items?.length??0:0),[g,b]=N(!1),[x,y]=N(
null),[A,w]=N({}),S=h?.shown??null;D(()=>{y(null),w({})},[S]),D(()=>{p&&!u&&c()},[u]);let v=h,k=v&&zo.includes(S)?v.cards[S]?.options??[]:[],E=!!(v&&S)&&!u,K=Object.keys(A).length,C=E&&S==="art",B=E&&
S==="level"?v.cards.level?.tuning??[]:null,R=de(()=>B?.length?a(iu,{tuning:B}):null,[B]),j=v&&E&&!v.building?Mx(r?.items):null,P=de(()=>{if(!v)return null;let F=null;return v.building?F=a(Dx,{busy:u,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:v}):E&&!(l&&B?.length)&&(F=a(qx,{game:t,notes:A,onPick:y,pick:x,plan:v,since:j})),F?a($x,{children:F},v.building?"build":S):null},[v,u,v?.building?r:null,e,t,d,
i,E,l,B,A,x,j,S]),M=de(()=>({aside:R,tail:P}),[R,P]);if(!v)return null;let _=o(async F=>{let z=await Tn({action:"approve",...p,pick:x,rest:F,review:v.review,stage:S}).catch(()=>null);z?.ok?s(cC(v,x,F)):
G.notify({kind:"error",message:z?.error??"Could not approve it."}),f()},"approve");return{ask:v.questions.length&&!u?a(Lx,{onSend:o(F=>{s(F)},"onSend"),questions:v.questions},v.questions.join(`
`)):null,notes:C?A:null,onNotes:C?w:null,placeholder:E?"Or say what to change…":null,review:E?a(Fx,{notes:K,onApprove:o(F=>{_(F)},"onApprove"),onNotes:o(()=>{s(Rx(A)),w({})},"onNotes"),plan:v,ready:!k.
length||x!=null}):null,sheet:a(Ox,{plan:v}),track:a(Gx,{onWork:o(()=>b(!g),"onWork"),plan:v,work:g}),quiet:!g,view:M}}o(Hx,"usePlanSession");var Yx=0,Vi=Rt(!0),ro=Rt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Qx=he(null),Jx=he(null),Xx=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function uC(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||G.state.gateway.get()!=="open"||!t.isActive()||Xx(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?G.requestProfile(i.route,pn,c,d):G.request(pn,c,d),"queryFn")}).catch(
()=>{})}o(uC,"recoverOpen");function Zx(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[q,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Xx(l)+ +(l.state.fetchStatus!=="idle")}]));Jx.set({target:t,isCurrent:n,attempts:i})}
o(Zx,"recoverPlayerOpens");function Vx(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Vx,"unavailable");function qs({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=Ye(Vi)&&d,h=je(),f=ie(Jx);ie(G.state.connectionId??Qx),ie(G.state.profile??Qx);let g=_e(),[b,x]=N(null),[y,A]=N(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Vx(s,null),
key:++Yx})),[w,S]=N(null),v=b?.key===y.key?b:null,k=Vx(s,v),E=l&&u?Ws(s,v):null,C=y.visit!==g&&(!v||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==k||E&&E!==y.build,B=C&&r&&!!v&&w!==y.key,R=C&&!B?{target:c,visit:g,id:t,reload:n,enabled:r,empty:k,build:E,key:++Yx}:y;R!==y&&A(R),D(()=>{B&&$a(()=>S(y.key))},[B,y.key,c,t,n,E]);let j=de(
()=>[q,"player",...e?[e]:[],R.id,R.reload,R.key],[e,R]),P=ve({queryKey:j,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:M,buildId:_,romSha256:F,builtAt:z}=P.
data??{};return D(()=>{if(!r||!u||!f)return;let I=h.getQueryCache().find({queryKey:j,exact:!0}),W=f.attempts.get(I);W&&(f.attempts.delete(I),uC(h,I,R.id,W,f))},[r,u,f,h,j,R.id]),D(()=>{r&&M&&x({key:R.
key,url:M,buildId:_,romSha256:F,builtAt:z})},[R.key,r,M,_,F,z]),{player:P,opened:`${R.target}:${R.id}:${R.reload}`}}o(qs,"usePlayerQuery");var mC={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function au(e){return String(e??"").replace(/^game-/,"")||"frame"}o(au,"targetKind");function tc(e,t){let n=au(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":mC[n]??"Part of the screen"}o(tc,"targetLabel");function ey(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(ey,"targetRect");async function oo(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Et(ef,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ze(n,"save screenshots")}}}o(oo,"saveCapture");function fC(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(fC,"annotationText");async function nc(e,t,n,r=()=>!0){if(!t||Pt(t)||!r())return;let{path:s,failure:i}=await oo(t,typeof n.image=="string"?n.image:"");r()&&(await Qt(e,t,fC(t,n,s),r),i&&G.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(nc,"annotateGame");async function rc(e,t,n,r=()=>!0){if(!t||Pt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await oo(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Qt(e,t,c,r),l&&G.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(rc,"askAboutGame");function ty(e){let[t,n]=N({}),r=e.frame.annotating;return D(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(mt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(mt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(mt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(mt.MARK_REMOVE,{id:s}),"remove")}}o(ty,"useA\
nnotate");function ny(e){let t=ey(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(ny,"markPosition");function hC(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${au(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(hC,"markDetail");async function ry({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){G.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await oo(t,d.image)),!!l())){if(!i()){c(u);return}gC({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(ry,"sendMarks");function gC({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${tc(u.
name,u.role)}`,image:u.image,detail:hC(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Pl(e,d,p),l&&G.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(gC,"attachMarks");var oy="[role^=menuitem]";function lu({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=L(null),p=L(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return D(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(oy)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Fl(h,h.currentTarget,oy),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(O,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(O,{name:"check",size:12}):null]},h.id))}):null]})}o(lu,"BarMe\
nu");var so=Object.freeze(["fit",2,3,4]),oc=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),bC=o(e=>({width:Co*e,height:un*e}),"screenAt"),xC=o(e=>{let t=Co*e/gh;return{width:t,height:t/hh}},"deviceAt");function yC(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(yC,"largestStep");function sy(e,t,n){let r=e==="device"?xC:bC,s=yC(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:so.filter(l=>l==="fit"||l<=s)}}o(sy,"playerSize");function jn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(jn,"BarButton");function iy({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:f,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
lu,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(jn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(jn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ae}`,onClick:u}),a(jn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(jn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(jn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(lu,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:so.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:oc(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ae}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{so.includes(y)?r({scale:y}):y==="ask"?p():f(y)},"onPick")}),a(jn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(jn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(iy,"ControlBar");function ay({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(jn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(jn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(ay,"AnnotateBar");function wC({mark:e,onColor:t}){let n=L(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(wC,"Colors");function vC({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:tc(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:ny(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(wC,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(vC,"MarkCard");function ly({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(vC,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ae}. Change its colours here to try them on the frozen frame.`})]})}o(
ly,"AnnotatePanel");var kC=12,cy=o(e=>String(e).trim().toLowerCase(),"keyOf"),AC={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},dy={failed:0,untested:1,review:1,todo:2};function SC(e){
let t=o((s,i)=>(s??[]).map(l=>({key:cy(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${cy(s.id)}`,text:Ki(s),state:AC[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>dy[s.state]-dy[i.state])}o(SC,"reportChecks");var cu=o(()=>({ticks:{},reported:{}}),"emptyBuild");function py(e,t,n={}){
let r=n[t]??cu(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of SC(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(py,"checklist");function uy(e,t,n,r){let s=e[t]??cu(),i={...s.ticks};return r?i[n]=!0:delete i[n],fy(
{...e,[t]:{...s,ticks:i}})}o(uy,"withTick");function my(e,t,n,r){let s=e[t]??cu(),i={...s.ticks};return delete i[n],fy({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(my,"withReport");function fy(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,kC).map(n=>[n,e[n]]))}o(fy,"trim");function hy(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(hy,"promptFor");function gy(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(gy,"messageFor");var by="playtest",EC=40,xy=o(e=>{let t=e.storage.get(by,null);return t&&typeof t=="object"?t:{}},"readAll"),hr=new Map,du=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function yy(e,t,n){for(let[
r,s]of[...hr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(hr.delete(r),hr.set(du(e,t,n,d,p),s))}}o(yy,"bindPlaytest");function CC(e){let t=hr.get(e)??he({entries:[],sending:!1});return hr.delete(
e),hr.set(e,t),hr.size>6&&hr.delete(hr.keys().next().value),t}o(CC,"sessionFor");function KC(e,t,n,r){let s=xy(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?uy(i,n,c.key,!0):my(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(by,Object.fromEntries([...l.slice(-(EC-1)),[t,i]]))}o(KC,"remember");function wy({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>CC(s)),{entries:p,sending:u}=ie(d),h=L(!1);D(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=p.map(([,w])=>w).filter(w=>w.text.trim()),g=xy(e)[t.id],
b=de(()=>py(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,S)=>{let v=d.get();if(v.sending)return;let k=new Map(v.entries);S?k.set(w,S):k.delete(w),
d.set({entries:[...k],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let w=c.current,S=o(()=>h.current&&w&&c.current===w&&l(),"current"),v=[];d.set({entries:p,sending:!0});
try{for(let[K,C]of f.entries()){if(!C.image)continue;if(!S())return!1;let{path:B,failure:R}=await oo(t,C.image);if(!B)return G.notify({kind:"warning",message:"Could not attach frame: "+R}),!1;let j="F\
rame "+(K+1);v.push({path:B,name:j,image:C.image,detail:j+" for item "+(K+1)+": "+B})}if(!S())return!1;let k=gy(t,n,f);return await i(k,k,v,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&KC(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:f,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(wy,"usePlaytest");var Ji=o((e,t)=>({x:Math.max(0,Math.min(Co-1,Math.floor(e))),y:Math.max(0,Math.min(un-1,Math.floor(t)))}),"position");function pu({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Co*100+"%",top:(e.y+.5)/un*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(pu,"Pin");function vy({capture:e,cancel:t}){let[n,r]=N(e.pin),s=L(null);return D(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Ji(80,72);r(Ji(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ji(80,72):Ji(Co*(c.clientX-d.left)/d.width,un*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(pu,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ji(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(vy,"PinEditor");var Un={key:null,text:"Report issue"},ky={text:"",image:"",pin:null},NC=o(e=>e.state!=="done"&&e.state!=="reported","available");function Ay({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(pu,{point:e.pin})]}):null}o(Ay,"Thumbnail");function BC({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(Ay,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Un),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}o(BC,"Review");function RC({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(NC(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(RC,"CheckList");function Sy(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:f,items:g,pending:b,update:x,send:y,sending:A}=wy(e),[w,S]=N("question"),[v,k]=N(null),[E,K]=N(!1),C=L(null),[B,R]=N(!1),j=L(null),P=L(null),M=b.filter(se=>!f.get(se.key)?.text.trim()),_=v??M[0]??
b[0]??Un,F=_===Un,z=f.get(_.key)??ky,I=F?{text:Un.text,replies:[]}:hy(_,s),W=w==="review"&&h.length>0,$=w==="list"||!W&&!v&&!b.length&&g.length>0,Y=b.findIndex(se=>se.key===_.key),ae=!E&&!F&&b.slice(Y+
1).find(se=>!f.get(se.key)?.text.trim()),Q=h.length,H=A||B,le=c&&F&&!$&&!W;me(()=>{le&&(C.current=f.get(null))},[le]);let ne=o((se,re=!1)=>{k(se),K(re),S("question"),d(!0)},"select"),J=o(()=>{S("revie\
w"),d(!0)},"showReview"),ue=o(se=>{k(_);let re={item:F?null:_,question:I.text,...z,...se},Be=re.choice==="Other"?"":re.choice;re.text=[Be,re.note?.trim()].filter(Boolean).join(" · "),x(_.key,re)},"ch\
ange"),ce=o(()=>{ae?ne(ae):Q?J():(k(null),d(!1))},"next"),T=o(async(se,re=_)=>{let Be=p.current,$e=f.get(re.key);R(!0);try{let De=se&&$e?.image||await t.snap();if(!Be||p.current!==Be)return;if(!De){G.
notify({kind:"warning",message:"The game frame could not be captured."});return}let He=o(oe=>x(re.key,{...ky,item:re===Un?null:re,question:re===Un?Un.text:I.text,...$e,image:De,pin:oe}),"apply");k(re),
se?l({image:De,pin:$e?.pin,apply:He}):He(null)}finally{R(!1)}},"capture"),Z=o(()=>{ne(Un),n&&!f.get(null)?.image&&T(!1,Un)},"reportIssue"),ee=o(()=>{x(null,C.current),k(null),E?J():d(!1)},"cancelIssue"),
ge=o(async()=>{await y()&&(k(null),S("question"),d(!1))},"submit");D(()=>{if(!c||!P.current)return;let se=P.current,re=se.closest(".cs-ip"),Be=se.closest(".cs-b-tx"),$e=re.offsetHeight;return Nt(De=>{
let He=re.offsetHeight-$e;if($e=re.offsetHeight,!De.some(oe=>oe.target===se)){if(He<=0)return;let oe=se.getBoundingClientRect(),be=Be.getBoundingClientRect();if(oe.top-He>=be.bottom||oe.bottom-He<=be.
top)return}se.scrollIntoView?.({block:"nearest"})},se,re)},[c]);let we=F||z.choice==="Other"||z.addNote||z.image||E;D(()=>{c&&we&&!H&&!W&&!$&&j.current?.focus()},[c,we,H,W,$,_.key]);let Ie=Q?m("button",
{type:"button",className:"cs-b-link",onClick:J,children:[a(O,{name:"note",size:14})," Review (",Q,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ne(null),children:[a(O,{name:"checklist",size:14}),"Playtest",M.length?a("span",{className:"cs-pt-badge",children:M.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Ie,m("button",{type:"button",className:"cs-ip-btn",disabled:H,onClick:Z,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let pe=o(()=>{M.length?ne(M[0]):g.length?S("list"):d(!1)},"back"),te=o(se=>{x(se.item?.key??null,null),Q===1&&ne(se.item??Un)},"remove");return m("fieldset",{ref:P,className:"cs-pt-panel",disabled:H,"\
aria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:W?"Review feedback":$?"All checks":F?"Report issue":"Playtest"}),W&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!$&&!W&&Y>=0?m("span",{className:"cs-pt-progress",children:[Y+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!W&&!$&&g.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>S("list"),children:["All checks (",g.length,")"]}):null,W?null:Ie,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),W?a(BC,{answers:h,edit:se=>ne(se,!0),remove:te,send:ge,enabled:u,back:pe}):$?a(RC,{items:g,choose:se=>ne(se)}):m(Ve,{children:[F?null:m(Ve,{children:[a("div",{className:"c\
s-pt-question",children:I.text}),a("div",{className:"cs-pt-row",children:[...I.replies,"Other"].map((se,re)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":z.choice===se,onClick:()=>ue(
{choice:se,outcome:se==="Other"?null:re===0?"works":"issue"}),children:se},se))})]}),we?m("div",{className:"cs-pt-entry",children:[a(Ay,{answer:z}),a("textarea",{ref:j,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:z.note??"",onChange:se=>ue({note:se.target.value,addNote:!0})}),z.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>ue({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
T(!0)},children:[a(O,{name:"location",size:14}),z.pin?"Edit pin":"Pinpoint"]}),z.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{T(!1)},
children:a(O,{name:"device-camera",size:14})}),!we&&z.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>ue({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),F?a("button",{type:"button",className:"cs-ip-btn",onClick:ee,children:"Cancel"}):z.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(_.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:ce,children:"Skip"}),z.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:ce,children:[ae?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}o(Sy,"PlaytestPanel");var MC=["Left","Up","Down","Right"],PC=["A","B","Start","Select"];function TC(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of MC){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===wi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...PC.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(TC,"rows");function Ey({controls:e,bindings:t=wi,frameRef:n,active:r,stacked:s}){
let[i,l]=N([]);return D(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===_t.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
_t.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),TC(e,t).map(({label:c,button:d,keys:p,pad:u})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(f=>a("kbd",{className:r&&i.includes(f)?"held":"",children:f},f))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Ey,"PcControls");var Ny="inlinePlayer",Cy={view:"screen",scale:"fit",finish:"",panel:!1},uu=he(null);function By(e){let t={...Cy,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:so.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Cy.finish,panel:t.panel===!0}}o(By,"clean");var Ky=o(e=>uu.get()??By(e.storage.get(Ny,null)),"current");function sc(e){
let t=ie(uu)??Ky(e),n=Me(r=>{let s=By({...Ky(e),...r});e.storage.set(Ny,s),uu.set(s)},[]);return[t,n]}o(sc,"usePlayerPrefs");async function _C({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await oo(e,n);s()&&(i?Pl(t,[{key:i,path:i,name:"this frame"}],r):(bs(t,r),G.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(_C,"attachFrame");async function Ry({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await _C({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Ry,"askAboutMoment");var IC=300,DC=220,My=176,mu=16,OC=40,GC=760,LC=.74;function FC(e,t,n){let[r,s]=N({width:0,height:un});return me(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:LC));if(t&&n==="screen"){let f=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-f-2*mu-OC,x=Math.min(h,3*un);h=Math.max(x,Math.min(b,4*un))}s({width:i.clientWidth,height:h})},"measure"),u=Nt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(FC,"useRoom");function zC(e){let[t,n]=N(!1);return D(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(zC,"useFullScreen");function $s({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=ie(Tt),h=u===p,f=Ye(Fa);D(()=>{(u===null||u==="page")&&Ct(p)},[u,p]),D(()=>()=>rn(p),[p]);let[g,b]=N(0),[x,y]=sc(e),A=f(),w=Ye(Vi)&&A,{key:S,canUseBackend:v}=Ye(ro),
{player:k,opened:E}=qs({scope:"build",id:t.id,reload:g,game:t,queryFn:za(t.id,f),enabled:h,canRequest:A,followBuild:!0,target:S}),K=L(null),C=L(null),B=Me(Ge=>{C.current=Ge,d(Ge)},[d]),R=L(null),j=`${E}\
:${k.data?.buildId??k.data?.romSha256}`,P=h&&k.data?.url?`${j}:${k.data.url}`:null,M=L([]);D(()=>{let Ge=M.current.filter(Re=>Re.frame===C.current);if(M.current=w?[]:Ge,w)for(let Re of Ge)Re.submit()},
[P,w]);let[_,F]=N(null),z=_&&_.frame===P&&h?_:null,I=Mn({ctx:e,frameKey:P,frameRef:C,scopeRef:K,visible:h&&!z}),W=ty(I),{aside:$}=Ye(zs),[Y,ae]=N(()=>!$&&x.panel),[Q,H]=N(!1),le=Y&&!z&&!W.active,ne=FC(
K,le,x.view),J=zC(R),ue=!!$&&!W.active&&!Y,ce=ne.width<(W.active?GC:My+320+2*mu),T=du(S,t.id,n,i?.n,k.data?.buildId??k.data?.romSha256),Z=L(x.panel);D(()=>{Z.current!==x.panel&&(Z.current=x.panel,ae(x.
panel))},[x.panel]),D(()=>F(null),[P,T]),D(()=>{if(!W.active)return;let Ge=o(Re=>{Re.key==="Escape"&&!Re.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.addEventListener("key\
down",Ge),()=>window.removeEventListener("keydown",Ge)},[W.active]);let ee=k.data?.skins??[],ge=L(null),we=o(Ge=>ee.some(Re=>Re.id===Ge),"has"),Ie=ge.current?.frame===P?ge.current.id:null,pe=we(x.finish)?
x.finish:Ie??k.data?.skin??"";we(pe)&&(ge.current={frame:P,id:pe});let te=de(()=>`view=${x.view}&color=${pe}`,[P]),se=!!k.data?.url&&I.frame.ready,re=o(()=>{I.send(mt.VIEW,{view:x.view}),I.send(mt.FINISH,
{id:pe})},"sync");D(()=>{se&&re()},[se,x.view,pe]);let Be=ce?0:ue?DC:W.active?IC:My,$e=J?{width:screen.width,height:screen.height}:{width:Math.max(160,ne.width-Be-2*mu),height:Math.max(un,ne.height)},
De=sy(x.view,x.scale,$e);D(()=>{ue&&K.current?.scrollIntoView?.({block:"end"})},[ue,De.height]);let He={onAsk:o(()=>{Ry({bridge:I,game:t,stored:n,canUseBackend:v})},"onAsk"),onAnnotate:W.start,onShot:o(
()=>I.press("screenshot"),"onShot")},oe=o(async()=>{let Ge=C.current;if(Ge){H(!0);try{await ry({bridge:I,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:v,sameFrame:o(()=>C.current===Ge,"\
sameFrame"),defer:o(Re=>M.current.push({frame:Ge,submit:Re}),"defer")})}finally{H(!1)}}},"done"),be=a(Ey,{controls:t.card?.controls,bindings:I.frame.buttons,frameRef:C,active:se&&!z&&!I.frame.paused,stacked:le&&
!ce},j),Te=W.active?a(ly,{annotate:W,layout:ce?"tabs":"side"}):ue?m("div",{className:"cs-ip-aside",children:[be,$]}):be,Oe=k.data?.url&&a(Sy,{bridge:I,build:i?.n,canUseBackend:v,ctx:e,enabled:w&&se,frameRef:C,
game:t,note:r,onSend:l,open:Y,ready:se,report:s,sessionKey:T,setOpen:ae,onPin:o(Ge=>F({...Ge,frame:P}),"onPin")},T),ze=W.active?a(ay,{busy:Q,count:W.marks.length,onCancel:W.cancel,onDone:o(()=>{oe()},
"onDone"),title:t.title}):a(iy,{...He,fits:De.fits,finish:pe,frame:I.frame,build:i?.n,onClose:c,onFull:o(()=>{R.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Ge=>Ge==="restart"?I.
press("restart"):I.press("record-video"),"onMore"),prefs:x,ready:se,setPrefs:y,skins:ee,title:t.title}),fe=h?m("div",{className:z?"cs-ip-stage marking":"cs-ip-stage",children:[a(Ln,{game:t,onRefresh:o(
()=>b(Ge=>Ge+1),"onRefresh"),player:k,refreshing:k.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:z?!0:void 0,ref:R,children:a("div",{className:"cs-ip-fit",style:{width:`${De.
width}px`,height:`${De.height}px`},children:a(Fn,{ctx:e,frameKey:j,frameRef:B,game:t,player:k,query:te,ready:se,visible:!0})})}),z?a(vy,{capture:z,cancel:o(()=>F(null),"cancel")}):null]}):a(no,{onBring:o(
()=>Ct(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ce?" narrow":""}${le?" testing":""}`,ref:K,children:[z?null:ze,m("div",{className:"\
cs-ip-body",children:[fe,ce?null:Te]}),ce?Te:null,a("div",{hidden:!!(z||W.active||!h),children:Oe})]})}o($s,"InlinePlayer");var jC=new Set(["project_create","project_create_blank","project_select"]);function Py(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(jC.has(xt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Py,"rootOf");var ic=/\s*\((recommended|suggested)\)\s*$/i;function UC({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(b=>s[b.qid]),h=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),f=L(null);D(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),w=r.find(v=>!s[v.qid])??r[r.length-1],S=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=S.length&&(x.preventDefault(),h(w.qid,S[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await hp(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,x)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let w=ic.test(y),S=y.replace(ic,"");return m("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:S}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(w=>({...w,[b.qid]:A})),h(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ae} is waiting for you`}),a(U,{onClick:o(()=>In(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(UC,"BuildQuestions");function Ty({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ri[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ae} needs your OK`:`${Ae} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{hp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ri[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>In(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(UC,{item:t,stored:e})]})}o(Ty,"BuildPromptCard");function _y({chat:e,onStop:t}){let n=gn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Ae} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Ae} is ${Dt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Ae} is writing`:e.activity==="compacting"?`${Ae} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ae} is getting the next step ready`:`${Ae} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Ae} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Pi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>In(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(_y,"BuildStatus");var WC=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Iy(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(Iy,"firstVisibleTurn");function Dy(e,t,n,r){if(!t)return null;
let s=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let p of e[d].querySelectorAll(WC)){let u=p.getBoundingClientRect();!s&&u.top>=n&&u.top<r&&(s=p,i=u.top),u.top<n&&u.
bottom>n&&(l=p,c=u.top)}return s?{node:s,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(Dy,"placeFromTurns");function Oy(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Dy(r,Iy(r,t),t,n)}o(Oy,"readingPlace");var Xi=new Map;function Gy(e,t,n){if(n)return Xi.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=Iy(i,r);return e&&l?Xi.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Xi.delete(e),Dy(i,l,r,s)}o(Gy,"trackScrollPlace");function fu(e,t,n){let r=t.findIndex(s=>s.key===Xi.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}o(fu,"placeLimit");function Ly(e,t){let n=Xi.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.
scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Ly,"returnToPlace");function Fy(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
o(Fy,"firstSend");function zy(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(zy,"settleEntries");var qC={added:"+",changed:"~",removed:"−"};function jy(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Ms(r)?r:Ps(t,r));return s?{path:s,version:n,kind:pr(s),step:e.text}:null}o(jy,"changeImage");
function Uy(e,t){let n=Wl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:jy(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Xp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:yt(u),unlisted:!0,image:jy({asset:u,text:yt(u)},t,c)}))],edited:l,primary:i}}o(Uy,"buildCardArt");function $C({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=_r(t?e:null,c),u=_r(e,d),h=Ye(Vt),[f,g]=N(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let S=await Ke(Tm,{path:e,root:h,version:p.asset.versionId},2e4);if(!S?.ok)throw new Error(S?.error??"It could not be put back.");Ja(e,S.path),g("undone")}catch(S){g(null),
G.notify({kind:"error",message:`Could not undo ${x}: ${ye(S).message}`})}},"undo"),A=o((S,v,k)=>a("button",{"aria-label":b?`Look closer at ${v.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:k?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(E=>i?.({path:e,version:k?d:c,kind:pr(e),step:v},E.currentTarget),"onClick"),type:"button",children:a(Yr,{loaded:S})}),"side"),w=b&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&f!=="undone"?a(U,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&f!==
"undone"?a(U,{disabled:f==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),w&&f==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${yt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o($C,"BeforeAfter");function Wy({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:qC[e.kind]??"~"}),e.image?a(zi,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Wy,"ChangeRow");function HC({change:e,onOpen:t}){let{state:n}=_r(e.image.path,
e.image.version);return n==="none"?null:a(Wy,{change:e,onOpen:t})}o(HC,"UnlistedRow");function YC({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?HC:
Wy,{change:n,onOpen:t},r))})}o(YC,"ChangeList");function qy({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}o(qy,"Mark");function hu({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(qy,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(hu,"Lines");function Hs({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Hs,"Section");function $y({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:g}){let[b,x]=N(!1),y=s?.state==="failed",{changes:A,edited:w}=e,{tested:S,failed:v,untested:k}=Ih(l),E=l?.notes??
[],K=l?.difficulty,C=i.unfinished,B=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?yt(t):"Done"),R=l?.summary,j=[...new Set([t,...w])].filter(Boolean),P=[[S.length,"check","ok","play-tested"],
[v.length,"close","bad","failed"],[k.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([z])=>z),M=R||A.length||P.length||K||C||n,_=j.map(z=>a($C,
{actions:d&&!u,alone:!s&&z===t,from:i.startedAt,onOpen:h,onSend:f,path:z,to:i.endedAt},z)),F=p&&!y;return m("div",{className:y?"cs-b-bc bad":F?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...F?_:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:F?B:void 0,children:B}),y?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?As(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...F?[]:_,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([z,I,W,$])=>m("li",{children:[a(qy,{icon:I,tone:W}),a("b",{children:z}),a("span",{children:$})]},$))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ae} to fix it`})}):null,M?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(O,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[R?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:R}):null,C?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((z,I)=>a("p",{children:z},I))]}):null,A.length?a(Hs,{heading:A.every(z=>z.kind==="added")?"Made":"Changed",wide:!0,children:a(YC,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,S.length?a(Hs,{heading:"Play-tested",wide:!0,children:a(hu,{icon:"check",lines:S,tone:"ok"})}):null,v.length?a(Hs,{heading:"Failed",wide:!0,children:a(hu,{icon:"close",
lines:v,tone:"bad"})}):null,k.length?a(Hs,{heading:"Not tested",children:a(hu,{icon:"circle-large",lines:k,one:!0})}):null,E.length?a(Hs,{heading:"You might notice",children:E.map((z,I)=>a("p",{children:z},
I))}):null,K?a(Hs,{heading:"Difficulty",children:a("p",{children:K})}):null]}):null]})}o($y,"BuildCard");function Hy({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>bs(e,n),"onClick"),type:"button",children:n},n))})}o(Hy,"NextSteps");function Yy({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=It(c.path,c.version),p=l===e.length-1;return D(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(zi,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(O,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Yy,"FrameReplay");function Qy({helper:e,now:t}){let n=mr(e,t),r=xx(e),s=[e.model?["Model",ht(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",eo(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Qy,"HelperCard");function ac({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=bx(e),time:c=null}){let[d,p]=N(!1),u=Vl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Uo,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??eo(mr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
O,{name:"chevron-right",size:12})})]}),d&&s?a(Qy,{helper:e,now:t}):null]})}o(ac,"HelperRow");function QC({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(QC,"Summary");function Vy({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=gn(i),c=e.map(d=>a(ac,{helper:d,now:l,onOpen:o(()=>cl(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Uo,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(QC,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:eo(yx(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Vy,"HelperGroup");function Jy({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(ac,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>cl(n,e.helper):null,time:As(t),title:s})})}o(Jy,"HelperNotice");function Xy({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await ml(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Xy,"HelperWaiting");var VC="800px 0px",Zy=new WeakMap;function JC(e,t){let n=e.closest(".cs-b-tx"),r=Zy.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:VC})},Zy.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(JC,"whenNear");function e0(){let e=L(null),[t,n]=N(
typeof IntersectionObserver!="function");return D(()=>t||!e.current?void 0:JC(e.current,()=>n(!0)),[t]),[e,t]}o(e0,"useNearView");var gu=new Map;function t0(e,t){let[n,r]=N(()=>e!=null&&gu.has(e)?gu.get(e):t);return[n,o(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&gu.set(e,c),c}),"set")]}o(t0,"useKeptState");var XC=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function n0(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
XC()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(n0,"useFoldBody");var lc="cs-b-fold";function ZC({text:e}){let t=L(null),[n,r]=N(!1),[s,i]=N(!1),l=L(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");me(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),me(()=>Nt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(lc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(ZC,"Thought");function cc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(ZC,{text:e.text.trim()}):
a(ln,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(cc,"Said");function eK({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(ic,"")},r))}):null]})}o(eK,"Answered");function qo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Pi(e-t):""}),n]})}o(qo,
"TraceRow");function tK({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Is,{asset:n})},`${n.path}\
#${n.version}`))})}o(tK,"AssetStack");function Zi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Na(),[u,h]=t0(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,g=n0(f&&e.entries.length>0),b=L(null),x=L(!1);me(()=>{let B=b.current?.parentElement.nextElementSibling;!f&&x.current&&(x.current=!1,b.current.focus()),B&&(B.inert=!f)},[f]);let y=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(O,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),S=n&&r?ks(r-n):null,v=t?e.running?Dt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,k=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(B=>B.type==="thought")?"Thought":"Activity",E=new Map;for(let B of e.assets){let R=E.get(B.version)??
[];R.push(B),E.set(B.version,R)}let K=Wl(e,i),C=g.drawn?e.entries.map((B,R)=>B.type==="step"?a(qo,{at:B.tool.startedAt,since:n,children:a(jo,{assets:E.get(B.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:B.tool})},B.tool.id??`step${R}`):a(qo,{at:B.item.at,since:n,children:B.type==="asked"?a(eK,{item:B.item}):a(cc,{item:B.item,onOpenAsset:l,root:i,thought:B.type==="thought"})},`${B.type}${R}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),v?a("b",{children:v}):null,k?a("span",{children:k}):null,
t?a("span",{className:"cs-b-dur",children:a(Ss,{since:n})}):S?a("span",{className:"cs-b-dur",children:S}):null,a(O,{name:f?"chevron-down":"chevron-right",size:12})]}),K.length&&!f?m("button",{"aria-la\
bel":`See the ${K.length===1?"picture":`${K.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(B=>l?.(K[0],B.currentTarget),"onClick"),type:"button",children:[a(tK,{assets:K}),a("\
span",{children:`${K.length} ${K.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}o(Zi,"Worked");function r0({user:e,notice:t=null,stored:n}){return e.notice?a(Jy,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Bl,{item:r},Dr(r)))}):null,a("span",{children:e.text})]})}o(r0,"UserMessage");function nK({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:w=null,pickedHelper:S=null}){let v=w?.helpers??[],k=ix(Hi(e,d),w?.stepIds??
[]),E=v.filter(pe=>pe.status==="working"&&(pe.waited||!t)),K=e.user,C=k.end,B=C?.at??null,R=t||e.items.length>0,j=K?.at??C?.startedAt??null,P=Ye(zl),M=t||!P&&k.entries.length>0,_=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,F=k.report,z=!t&&(l||F),I=t?null:Uy(k,d),W=l?.state==="failed"?null:I?.primary,$=k.frames,Y=$.at(-1)??null,ae=[...k.assets];for(let pe of[...$,...qi(k.replies,
d),...I?.changes.map(te=>te.image)??[]])pe&&!ae.some(te=>te.path===pe.path&&te.version===pe.version)&&ae.push(pe);let Q=L(null);Q.current=ae;let H=Me((pe,te)=>{let se=Q.current,re=se.findIndex(Be=>Be.
path===pe.path&&Be.version===pe.version);re===-1?x([...se,pe],se.length,te):x(se,re,te)},[x]),le=h&&!s,[ne,J]=e0(),ue=!t&&l?.state!=="failed"&&!W&&Y?a(Yy,{frames:$,onOpen:H}):null,ce=W?l?[]:[W]:ue?$.map(
pe=>pe.path):[],T=null,Z=null;i&&c&&(s?Z=z?a("span",{children:`Playable again when ${Ae} finishes`}):null:le?T=a($s,{onSend:y,build:l,ctx:p,game:c,note:k.note,onClose:g,onFrame:b,report:F,stored:u},`p\
layer:${c.id}`):zn(c)?T=a(Wo,{game:c,onPlay:f,state:"ready"}):T=a(Wo,{game:c,state:"unplayable"}));let ee=le||z||W?null:T,ge=z||W?a($y,{art:I,primary:W,replay:ue,play:le?null:T,at:B,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:H,onSend:y,parts:{...k,startedAt:j??null,endedAt:C?.at??null},playLabel:Z,report:F}):ue,we=k.outro.map((pe,te)=>a(ln,{item:pe,featuredPaths:ce,onOpenAsset:H,root:d},`\
o${te}`)),Ie=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ne,children:[K?a(r0,{notice:w?.notice,stored:u,user:K}):null,...e.items.filter(pe=>pe.kind==="user"&&pe.followup).
map((pe,te)=>a(r0,{user:pe},pe.submission??`followup${te}`)),R?m("div",{className:"cs-b-her",children:[K?.model&&r&&(K.model!==r.model||(K.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${ht(
K.model).name}${K.effort?` · ${Os(K.effort)}`:""}`}):null,...k.intro.map((pe,te)=>a(ln,{item:pe,featuredPaths:ce,onOpenAsset:H,root:d},`i${te}`)),M?a(Zi,{endedAt:C?.at??null,folded:P,foldKey:u&&`${u}\
:${e.key}`,live:t,onOpenAsset:H,parts:k,root:d,startedAt:j??n??(t?Date.now():null),status:_},"worked"):null,v.length?a(Vy,{helpers:v,picked:S,stored:u},"helpers"):null,E.length?a(Xy,{helpers:E,stored:u},
"waiting"):null,...we,ge,le?T:null,ee&&k.note?m("div",{className:"cs-b-bc",children:[ee,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:k.note})})]}):ee,...k.errors.
map((pe,te)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:pe.
text}),A&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(pe.text)&&a(U,{size:"sm",variant:"outline",onClick:o(()=>G.navigate(Nr(/api key/i.
test(pe.text)?"keys":"accounts",void 0,Yt())),"onClick"),children:"Reconnect provider"}),A&&!s&&pe.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y(pe.resend.text,pe.resend.shown,pe.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${te}`)),k.buildFailed&&!t&&!z?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[
a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:k.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ae} to fix it`})}):null]}):null,C?.status==="interrupted"&&A&&!s?m("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!s&&!t?a(Hy,{stored:u,suggestions:F?.suggestions}):null]}):null]});return a(Hd.Provider,{value:!J,children:Ie})}o(nK,"TurnView");var rK=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),o0=Kr(nK,(e,t)=>rK(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ys=40,s0=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function i0({ctx:e,chat:t,contributions:n,stored:r,game:s,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:p,empty:u,focusTurn:h=null,
onFocusHandled:f}){let g=Ye(zs),b=t?.items??[],x=!!t?.busy,y=de(()=>ur(b,x),[b,x]),A=L(new Map),w=de(()=>{let T=new Map;for(let Z of Ul(y)){let ee=JSON.stringify(Z),ge=A.current.get(Z.key),we=ge&&ge.sig===
ee?ge.build:Z;A.current.set(Z.key,{sig:ee,build:we}),T.set(Z.index,we)}return T},[y]),S=L(new Map),v=de(()=>{let T=new Map;for(let[Z,ee]of $l(y,t?.helpers)){let ge=JSON.stringify(ee),we=S.current.get(
Z);S.current.set(Z,we&&we.sig===ge?we:{sig:ge,bundle:ee}),T.set(Z,S.current.get(Z).bundle)}return T},[y,t?.helpers]),k=ie(xs),E=de(()=>k?.stored===r?Hl(v,k):null,[v,k,r]),K=Ye(Vt),C=L(null),B=L(!0),[R,
j]=N(!1),[P,M]=N(()=>fu(r,y,Ys)??Ys),_=L(!1);me(()=>{let T=fu(r,y,Ys);_.current=T!==null,B.current=T===null,M(T??Ys),j(T!==null)},[r]),me(()=>{Fy(b)||zy(C.current)},[r,P]);let F=L(null);me(()=>{let T=C.
current;T&&(_.current?(_.current=!1,Ly(r,T),I()):F.current!=null?(T.scrollTop=T.scrollHeight-F.current,F.current=null):B.current?T.scrollTop=T.scrollHeight:j(!0))},[b,t?.queued,P]);let z=L(null),I=o(()=>{
z.current=Oy(C.current)},"noteReading");D(()=>{let T=C.current,Z=T?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let ee=new ResizeObserver(()=>{let we=z.current;F.current==null&&(B.
current?T.scrollTop=T.scrollHeight:we?.node.isConnected&&(T.scrollTop+=we.node.getBoundingClientRect().top-T.getBoundingClientRect().top-we.offset,B.current=!!we.closing&&s0(T),j(Ie=>Ie&&!B.current)))}),
ge=o(we=>{B.current=!1,z.current={...we.detail,node:we.target,offset:we.target.getBoundingClientRect().top-T.getBoundingClientRect().top}},"hold");return ee.observe(Z),T.addEventListener(lc,ge),()=>{ee.
disconnect(),T.removeEventListener(lc,ge)}},[r]);let W=o(()=>{let T=C.current;T&&(B.current=s0(T),z.current=Gy(r,T,B.current),B.current&&R&&j(!1))},"onScroll"),$=o(()=>{let T=C.current;B.current=!0,j(
!1),T?.scrollTo?.({behavior:"smooth",top:T.scrollHeight})},"jump"),[Y,ae]=N(null);D(()=>{if(!h)return;let T=y.findIndex(ee=>ee.key===h.key);if(T===-1)return;if(T<y.length-P){M(y.length-T);return}let Z=C.
current?.querySelector?.(`[data-turn="${h.key}"]`);Z&&(f(null),B.current=!1,Z.scrollIntoView?.({block:"start"}),I(),ae({node:Z}))},[h,P,y,f]),D(()=>{if(!Y)return;let{node:T}=Y;T.setAttribute("data-fla\
sh","true");let Z=setTimeout(()=>T.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),T.removeAttribute("data-flash")}},[Y]);let Q=Ye(to),H=Me((T,Z,ee)=>Q({assets:T,index:Z,opener:ee}),[Q]),
le=de(()=>{for(let T=y.length-1;T>=0;T-=1)if(tx(y[T]))return T;return-1},[y]),ne=Math.max(0,y.length-P),J=y.length-1,ue=de(()=>{let T=[],Z=null;return y.forEach((ee,ge)=>{T[ge]=Z,ee.user?.model&&(Z={model:ee.
user.model,effort:ee.user.effort??""})}),T},[y]),ce=Yl(t);return a(Yi.Provider,{value:ce,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:W,ref:C,children:m("d\
iv",{className:"cs-b-col",children:[ne>0?a("div",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let T=C.current;F.current=T?T.scrollHeight-T.scrollTop:null,M(Z=>Z+Ys)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(ne,Ys)} earlier messages`})},"earlier"):null,y.length?null:u,...y.slice(ne).map((T,Z)=>{let ee=ne+Z;return a(o0,{build:w.get(ee)??null,chatBusy:x,ctx:e,game:ee===le?s:
null,isLast:ee===J,helpers:v.get(T.key)??null,pickedHelper:v.get(T.key)?.helpers.includes(E)?E:null,latestBuild:ee===le,live:x&&ee===J,turnStartedAt:x&&ee===J?t?.turnStartedAt??null:null,previousModel:ue[ee]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:H,onPlay:l,onSend:p,playerOpen:ee===le&&i,root:K,stored:r,turn:T},T.key)}),n,...up(t).map((T,Z)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Ae} reads this when it finishes`}),a("span",{children:T.text})]},`q${Z}`)),t?.lost?.length&&!x?a(oK,{chat:t,stored:r},
"lost"):null,le===-1&&(i||zn(s))&&y.length&&!x?a("div",{className:"cs-b-her",children:i?a($s,{onSend:p,ctx:e,game:s,note:null,onClose:c,onFrame:d,stored:r},`player:${s.id}`):a(Wo,{game:s,onPlay:l,state:"\
ready"})}):null,g.tail]})}),R?m("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(i0,"Transcript");function oK({chat:e,stored:t}){
let n=up(e).length,r=Xa();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Ae} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${Ae} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${Ae} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.
resuming||r),onClick:o(()=>{ag(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(oK,"LostTurnCard");function a0({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=Ye(ro),d=ie(t),p=Me(v=>t.set(v?l:null),[t,l]),{openFor:u,since:h,capture:f}=ie(e),g=ie(h),b=ie(ps),x=b[l],y=x?.fromHistory?x:null;
D(()=>{f()},[f,y]),D(()=>{if(!l||s?.busy||s?.opening)return;let v=e.get(),k=x&&x.seq>(v.seen[l]?.seq??0),E=v.startedChat&&[x?.sessionId,x?.conversationId].some(C=>C===v.startedChat||Xt.get(C)===v.startedChat),
K=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;v.since===h&&k&&(E||K)&&e.set({...v,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let A=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&w&&l&&u===l&&zn(r,d===l)),onBound:o(v=>yy(c,l,v),"onBound"),onFrame:p,onPlay:Me(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:ps.get()})),"onClosePlayer")}}o(a0,"useInlinePlayer");function l0(e,t,n){let[r]=N(()=>t!==null?t:Qe(e,Rr(e,"buildSelected"),"new")||"new"),s=t??r;return D(()=>{if(t===null){n(s);return}Ce(e,Rr(e,"buildSelected"),t)},[e,n,s,t]),s}o(l0,"useBuildSelection");function c0({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let f=ie(Le),g=ie(Lr),[b,x]=N({
bound:{},released:{}}),y=l0(n,u,c),A=de(()=>r.map(oe=>{let be=oe.session&&b.released[oe.id]!==oe.session.storedId?oe.session:null,Te=b.bound[oe.id],Oe=be?.storedId,ze=(!Oe||Oe===Te?.replaces?Te?.stored:
null)??Oe??null;return{...oe,session:be,title:oe.displayTitle||oe.title,buildSession:ze}}),[r,b.bound,b.released]),w=de(()=>[...Array.isArray(d)?d:[],...i.filter(oe=>!(d??[]).some(be=>be.storedId===oe.
storedId))].filter(oe=>!A.some(be=>be.buildSession===oe.storedId)),[d,i,A]),S=y.startsWith("pending:")?y.slice(8):null,v=S?A.find(oe=>oe.buildSession===S):null;D(()=>{v&&c(v.id)},[v?.id]),D(()=>{w.some(
oe=>f[oe.storedId]?.busy===!1)&&l()},[w.map(oe=>f[oe.storedId]?.busy).join(",")]);let k=v??A.find(oe=>oe.id===y)??null,E=w.find(oe=>oe.storedId===S)??null,K=y!=="new"&&!k&&!E,C=s&&K&&!S&&h.includes(y),
B=s&&K&&(S?!f[S]?.busy:!C),R=K&&(!s||!S),j=o(oe=>{e&&p.choose(oe===y?null:()=>c(oe))},"select");D(()=>{B&&j("new")},[B,y]),D(()=>(al.set(k?.id??null),()=>al.set(null)),[k?.id]);let P=!!(k?.session&&k.
session.thisProfile===!1),M=P?null:k?.buildSession??E?.storedId??null,_=M?f[M]:null,[F,z]=N({}),I=k&&M&&F[k.id]===M?M:null,W=!!(k&&!P&&(!M||I));D(()=>{z(oe=>{let be=Object.entries(oe).filter(([Te,Oe])=>A.
some(ze=>ze.id===Te&&ze.buildSession===Oe));return be.length===Object.keys(oe).length?oe:Object.fromEntries(be)})},[A]);let[$,Y,ae]=$p(n,y==="new"||W),Q=g.has(k?.id),H=!!(_?.opening||M&&!W&&!_?.runtime&&
!_?.failure&&!_?.missing&&!_?.deleted);D(()=>{M&&_?.runtime&&ng(M,_.runtime)},[M]),D(()=>{!M||_?.runtime||_?.opening||_?.failure||_?.deleted||(k?.session?.storedId===M&&k.session.exists===!1?Fe(M,oe=>oe.
missing?oe:{...oe,missing:!0}):xl(M,k?.id))},[M,_?.runtime]),D(()=>{M&&_&&!_.busy&&(_.lastCompleteAt??0)>(_.seenAt??0)&&Fe(M,oe=>({...oe,seenAt:Date.now()}))},[M,_?.lastCompleteAt,_?.busy]);let le=a0(
p,k,_,!R&&!P),ne=o(()=>Kt()?(G.notify({kind:"warning",message:on}),!0):!1,"refuseWhileUpdating"),J=o(async({idea:oe,name:be,plan:Te})=>{if(ne())return!1;let Oe=null;try{Oe=await mp(be.trim()||"New gam\
e",$,ae.data);let ze=await Tn({action:"start",stored:Oe,name:be.trim()||null,plan:Te}),fe=await Td(Oe,ze?.pending?.createdAt);if(!await Po(Oe,oe.trim(),oe.trim(),[],{mustLand:!0}))return Tn({action:"c\
ancel",stored:Oe}).catch(()=>{}),Kt()||G.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Ge={storedId:Oe,name:be.trim()||null,createdAt:Date.
now()/1e3};return t(Re=>[...Re,Ge]),p.accept(fe,()=>c(`pending:${Oe}`)),l(),!0}catch(ze){return G.notify({kind:"error",message:`Could not start the conversation: ${ye(ze).message}`}),Oe&&Tn({action:"c\
ancel",stored:Oe}).catch(()=>{}),!1}},"startGame"),ue=o(async oe=>{try{await Tn({action:"cancel",stored:oe.storedId})}catch(be){G.notify({kind:"error",message:`Could not discard it: ${ye(be).message}`});
return}t(be=>be.filter(Te=>Te.storedId!==oe.storedId)),j("new"),l()},"discard"),ce=W?null:M,T=ce?_:null,Z=T?.unsettled?null:T?.items??null,ee=b.bound[k?.id],ge=ee&&ee.stored===M?ee.replaces??k.id:M??k?.
id??"",we=L(null);(!T?.busy||we.current===null)&&(we.current=Z);let Ie=de(()=>Ul(ur(we.current??[])),[we.current]),pe=o(async(oe,be=[],Te=oe,Oe)=>{if(ne())return!1;let ze=p.state.get().capture();if(!W)
return ze&&await ze,M?Po(M,oe,Te,be,Oe):!1;let{id:fe,title:Ge}=k;if(Lr.get().has(fe))return!1;Lr.set(new Set([...Lr.get(),fe]));try{let Re=await mp(Ge,$,ae.data);return ne()?!1:(await Promise.all([Tn(
{action:"bind",game:fe,stored:Re,...I?{replace:I}:{}}),ze]),le.onBound(Re),Sb(n,M,k,Re),x(Sn=>({...Sn,bound:{...Sn.bound,[fe]:{stored:Re,replaces:M}}})),l(),await Po(Re,oe,Te,be,Oe))}catch(Re){return G.
notify({kind:"error",message:`Could not start the conversation: ${ye(Re).message}`}),!1}finally{Lr.set(new Set([...Lr.get()].filter(Re=>Re!==fe)))}},"send"),te=o(()=>{k&&M&&_?.missing&&!Lr.get().has(k.
id)&&z(oe=>({...oe,[k.id]:M}))},"startOver"),se=o(async oe=>{let be=oe?.buildSession;if(be){try{await Tn({action:"unbind",game:oe.id,stored:be})}catch(Te){G.notify({kind:"error",message:`Could not sto\
p editing ${oe.title}: ${ye(Te).message}`});return}rt("session.set_hidden",{session_id:be,hidden:!1}).catch(Te=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ye(Te).message)),
x(Te=>{let Oe={...Te.bound};return delete Oe[oe.id],{...Te,bound:Oe,released:{...Te.released,[oe.id]:be}}}),y===oe.id&&j("new"),l()}},"stopEditing"),re=L({key:"",value:{}}),Be=de(()=>{let oe={};for(let[
Te,Oe]of Object.entries(f))oe[Te]={busy:!!Oe?.busy,waiting:!!Oe?.items?.some(ze=>(ze.kind==="clarify"||ze.kind==="approval")&&!ze.answered),unread:Te!==M&&(Oe?.lastCompleteAt??0)>(Oe?.seenAt??0)};let be=JSON.
stringify(oe);return be!==re.current.key&&(re.current={key:be,value:oe}),re.current.value},[f,M]),$e=k?.title??E?.name??(R?"Build":"New game"),De=de(()=>bg(A,w,Be,y),[A,w,Be,y]),He=de(()=>A.filter(oe=>!oe.
buildSession&&oe.id!==y),[A,y]);return D(()=>{if(!e)return;let oe=o(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let Te=De[Number(be.key)-1];Te&&(be.preventDefault(),
j(Te.key))},"onKey");return window.addEventListener("keydown",oe),()=>window.removeEventListener("keydown",oe)},[De,e]),{builds:Ie,composerKey:ge,discard:ue,draftOptions:ae,draftPick:$,elsewhere:P,entries:De,
fresh:W,game:k,inlinePlayer:le,library:He,opening:H,pendingItem:E,refuseWhileUpdating:ne,select:j,selected:y,send:pe,setDraftPick:Y,shownChat:T,shownStored:ce,startGame:J,startingGame:Q,startOver:te,stopEditing:se,
stored:M,title:$e,unreadable:C,waitingForSelection:R}}o(c0,"useBuildConversation");function d0({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Cx(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return me(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Gp(f.canvasWidth),x=((Number(f.y)||0)+
1)*8-f.canvasHeight;dr(u,Hr(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:x*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(d0,"SceneCanvas");function p0({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(p0,"CoverInGame");function u0({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(u0,"HintBar");function bu({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(bu,"NoteBar");var xn={width:160,height:144};function m0({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=L(null),{asset:d}=It(e.path,e.version),p=Lo(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return me(()=>{let f=c.current,g=f?.getContext?.("2d");if(g&&(f.width=xn.width*l,f.height=xn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height),p&&g.drawImage(p,0,0,xn.width,xn.height,
0,0,xn.width*l,xn.height*l),n&&i)){let b=Math.floor((xn.width-u)/2),x=Math.floor((xn.height-h)/2);dr(g,Hr(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(m0,"OnBackground");function sK({background:e,on:t,onPick:n}){let[r,s]=fr();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(nu,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(sK,"BackgroundChoice");function f0({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(sK,{background:r,on:r===t,onPick:n},r.key))]})}o(f0,"BackgroundStrip");var iK=[["½×",.5],["1×",1],["2×",2]];function aK({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(aK,"Scrubber");function h0({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(aK,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:iK.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(h0,"PlaybackBar");var lK={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function g0(e,t){let n=L(e);n.current=e,D(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=lK[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(g0,"usePopupKeys");var b0=[1,2,3,4,6,8,12,16],ea=o(e=>b0.find(t=>t>e)??16,"zoomIn"),ta=o(e=>[...b0].reverse().find(t=>t<e)??1,"zoomOut");function x0(e){let[t,n]=N({width:0,height:0});return me(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Nt(s,r)},[]),t}o(x0,"useBoxSize");function y0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(y0,"fitScale");function w0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Bb,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(w0,"ImageStage");function cK({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(ta(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(ea(e)),"onClick"),type:"button",children:"+"})]})}o(cK,"ZoomControl");function v0({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=L(null);return D(
()=>{let u=l.current;if(!u||!d)return;let h=o(f=>{f.preventDefault(),i(f.deltaY<0?ea(s):ta(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(cK,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ae} is working on it`})]}):null]})}o(v0,"StageViewport");function k0(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(k0,"isCurr\
ent");var Wn="On a background";function dc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(dc,"Segment");function A0({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Ds(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[f,g]=N(()=>({last:h,paths:new Set}));h&&f.last!==h&&g({last:h,paths:new Set(f.paths).add(h.path)});let b=de(()=>vx(e,e[t],u,f.paths),[e,t,u,f.paths]),x=b.flatMap(
([,ke])=>ke),[y,A]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(ke=>ke.key===y.key)??x.find(ke=>ke.path===y.path)??null,S=y.path,{state:v,asset:k}=It(S,f.paths.
has(S)?null:y.version),E=Lo(k?.dataUrl,k),K=s?.lastCompleteAt??0,C=ec(S,K),B=C?.kind??(k?.sprite?"sprite":k?.kind)??"image",R=B==="sprite"?C?.sprite??null:null,j=de(()=>Jl(Rl(R)),[R]),P=C?.scenes??[],
M=x.filter(ke=>ke.kind==="background"),_=B==="sprite"?["Alone",...R&&M.length?[Wn]:[],...P.length?["In game"]:[]]:B==="cover"?["Image","In game"]:B==="background"?["Image",...P.length?["In game"]:[]]:
[],[F,z]=N(null),I=_.includes(F)?F:_[0]??"Image",[W,$]=N(null),[Y,ae]=N(null),[Q,H]=N(0),[le,ne]=N(!0),[J,ue]=N(1),[ce,T]=N("fit"),[Z,ee]=N(null),[ge,we]=N(0),Ie=L(null),pe=L(null),te=L(null),se=x0(te),
re=j[W]??j.find(ke=>ke.name===y.state)??j[kx(j)]??null,Be=Xl(re),$e=Be.includes(Y)?Y:Be[0]??"",De=js(re,$e),He=De?.frames??[],oe=He.length?Q%He.length:0,be=(I==="Alone"||I===Wn)&&He.length>1,Te=I==="A\
lone"&&He.length>1,Oe=C?.palette?.colors??null,ze=M.find(ke=>ke.key===Z)??M[0]??null,fe=P[ge]??P[0]??null,Ge=s?.assetChange?.path===S,Re=!!c,nn=k0(k,C)&&(Re||!!(d&&gp(s))),Bt=w?.name??k?.name??yt(S),Ft=R?.
name||Bt,Se=B==="sprite"?[Ft,j.length>1?re?.name:""].filter(Boolean).join(" "):Bt;D(()=>{z(null),T("fit"),H(0),$(null),we(0),ne(!0)},[S,y.version]),D(()=>H(0),[W,$e]),D(()=>{if(!be||!le)return;let ke=setInterval(
()=>H(dn=>(dn+1)%He.length),_s(R?.animSpeed)/J);return()=>clearInterval(ke)},[be,le,He.length,R?.animSpeed,J]),me(()=>{let ke=r??document.activeElement,dn=Ie.current;return dn?.focus({preventScroll:!0}),
()=>{let ii=document.activeElement;ke?.isConnected&&(dn?.contains(ii)||ii===document.body)&&ke.focus({preventScroll:!0})}},[r]);let qe=[E?.naturalWidth??0,E?.naturalHeight??0,48];I===Wn?qe=[xn.width,xn.
height,48]:I==="In game"&&fe?qe=[(Number(fe.width)||20)*8,(Number(fe.height)||18)*8,48]:De&&(qe=[R.canvasWidth,R.canvasHeight,140]);let bt=ce==="fit"?y0(se,...qe):ce,zt=I!=="In game"||B!=="cover",Er=o(
ke=>{z(ke),T("fit")},"showView"),fo=o(ke=>A({key:ke.key,path:ke.path,version:ke.version}),"pick"),si=o(ke=>fo(x[(x.indexOf(w)+ke+x.length)%x.length]),"stepPiece"),ho=o(ke=>{ne(!1),H((oe+ke+He.length)%
He.length)},"stepFrame"),Cr=x.length>1&&w;g0({background:_.includes(Wn)?()=>Er(I===Wn?"Alone":Wn):null,close:p,note:nn?()=>pe.current?.focus():null,piece:Cr?si:null,play:be?()=>ne(ke=>!ke):null,side:Te?
ho:Cr?si:null,zoom:zt?ke=>T(ke>0?ea(bt):ta(bt)):null},pe);let En;v==="loading"||!E&&v!=="none"?En=a("span",{className:"cs-b-th lg loading"}):E?I===Wn?En=a(m0,{animation:De,background:ze,colors:Oe,image:E,
scale:bt,sprite:R,tiles:He[oe]}):I==="In game"&&B==="cover"?En=a(p0,{game:i,image:E}):I==="In game"&&fe?En=a(d0,{highlight:R?.id??null,refresh:K,scale:bt,scene:fe}):De?En=a(Us,{colors:Oe,flip:De.flip,
image:E,scale:bt,sprite:R,tiles:He[oe]}):En=a(w0,{image:E,scale:bt}):En=a("p",{className:"cs-small",children:"This picture could not be loaded."});let go=null;I==="In game"&&B!=="cover"&&P.length>1?go=
a(dc,{labels:P.map(ke=>ke.name),onPick:we,value:P.indexOf(fe)}):I!=="In game"&&Be.length>1&&(go=a(dc,{labels:Be,onPick:o(ke=>ae(Be[ke]),"onPick"),value:Be.indexOf($e)}));let Ne=I!=="In game"&&j.length>
1?a(dc,{className:"cs-v-states",labels:j.map(ke=>ke.name||Ft),onPick:$,value:j.indexOf(re)}):null,ot=o(ke=>{let{[S]:dn,...ii}=l;return c(ke?{...ii,[S]:{name:Bt,text:ke}}:ii),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:p,children:m("div",{"aria-label":Se,"aria-modal":"true",className:"cs-v",onClick:o(ke=>ke.stopPropagation(),"onClick"),ref:Ie,role:"dialog",tabIndex:-1,children:[m("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:B==="sprite"?`Sprites / ${Ft}`:Ax(B)??Ml[B]??"Image"}),a("h2",{className:"cs-v-name",title:S,children:Se}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(O,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(Sx,{notes:l,onPick:fo,sections:b,
selected:w,sprite:R&&j.length?{colors:Oe,direction:$e,image:E,info:R,onState:$,stateIndex:j.indexOf(re),states:j}:null}),m("div",{className:"cs-v-main",children:[_.length>1||go||Ne?m("div",{className:"\
cs-v-views",children:[_.length>1?a(dc,{labels:_,onPick:o(ke=>Er(_[ke]),"onPick"),value:_.indexOf(I)}):null,Ne,a("span",{className:"cs-grow"}),go]}):null,a(v0,{dark:I===Wn,frameTag:Te?`Frame ${oe+1} / ${He.
length}`:null,onStep:Cr?si:null,scale:bt,setZoom:T,stageRef:te,working:Ge,zoomable:zt,children:En}),I===Wn?a(f0,{backgrounds:M,onPick:o(ke=>ee(ke.key),"onPick"),picked:ze}):null,Te?a(h0,{frame:oe,frames:He.
length,onFrame:o(ke=>{ne(!1),H(ke)},"onFrame"),onPlaying:ne,onSpeed:ue,onStep:ho,playing:le,speed:J}):null,Re?a(bu,{action:"Save note",disabled:!nn,initial:l[S]?.text??"",inputRef:pe,onSubmit:ot,placeholder:"\
Note on this piece"},S):a(bu,{action:"Send",disabled:!nn,inputRef:pe,onSubmit:o(ke=>!!ke&&d(ke,ke,[{path:S,name:k?.name??yt(S)}]),"onSubmit"),placeholder:"Ask for a change"},S),a(u0,{hints:[Cr?["↑ ↓",
"Pieces"]:null,Te?["← →","Frames"]:Cr?["← →","Pieces"]:null,be?["Space","Play"]:null,zt?["+ −","Zoom"]:null,_.includes(Wn)?["B","Background"]:null,nn?["N",Re?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}o(A0,"AssetPopup");function S0({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:h,playerVisit:f,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=ie(xs),[A,w]=mx(e),[S,v]=N(null),[k,E]=N(null),K=c0({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:i,playerVisit:f,
selection:r,unavailable:u}),{builds:C,composerKey:B,discard:R,draftOptions:j,draftPick:P,elsewhere:M,entries:_,fresh:F,game:z,inlinePlayer:{onClosePlayer:I,onFrame:W,onPlay:$,playerOpen:Y},library:ae,
opening:Q,pendingItem:H,refuseWhileUpdating:le,select:ne,selected:J,send:ue,setDraftPick:ce,shownChat:T,shownStored:Z,startGame:ee,startingGame:ge,startOver:we,stopEditing:Ie,stored:pe,title:te,unreadable:se,
waitingForSelection:re}=K,[Be,$e]=N(null);D(()=>$e(null),[Z,z?.id]);let De=o((qe,bt,zt,Er)=>ue(qe,zt??[],bt??qe,Er),"sendFromTurn"),He=a(xg,{entries:_,library:ae,onRequestSeen:o(()=>E(null),"onRequest\
Seen"),request:k,onDiscard:o(qe=>R(qe),"onDiscard"),onOpenChat:In,onSelect:ne,onStop:Ie,selected:J,title:te}),oe=Hx({chat:T,ctx:e,game:z,hardwareOn:g,onLibraryChanged:h,onPlay:$,pending:H,playing:Y,send:o(
qe=>ue(qe),"send")}),be=wb(e,!M&&b&&!x?z:null,Z,T?.busy),Te=J==="new"?a("header",{className:"cs-b-head",children:He}):m("header",{className:"cs-b-head",children:[He,be.header,oe?oe.track:a(pg,{builds:C,
chat:T,game:z}),oe?null:a("span",{className:"cs-grow"}),z&&!M?a(Pr,{name:"build.gameActions",props:{ctx:e,game:z,busy:!!(x||T?.busy)}}):null,z&&!M?a(ug,{builds:C,busy:!!(T?.busy||T?.opening||T?.missing||
T?.failure||ge||x),game:z,stored:Z,onRestore:o((qe,bt,zt)=>!le()&&cg(z.id,qe,bt,zt,(Er,fo)=>ue(Er,[],fo,{mustLand:!0}),h),"onRestore"),onShow:o(qe=>v({key:qe,stored:Z}),"onShow")},z.id):null,H&&!T?.busy?
a(U,{onClick:o(()=>{R(H)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Oe=T?.runtime&&T.busy?T.items?.find(qe=>(qe.kind==="clarify"||qe.kind==="approval")&&!qe.answered):null,ze=a(
"div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Q?"Opening the conversation…":`Tell ${Ae} what to make or change in ${te}.`}),Q?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),fe=p||(se?"Could not read the selected game.":null),Ge=fe?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:fe},"library-error"):null,Re;re?Re=fe?null:a("div",{className:"cs-b-empty",children:a(et,{quiet:!0,children:"Reading your games…"})}):M?Re=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${z.session.profileName?`“${z.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):T?.missing?Re=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),z?a(U,{disabled:ge,
onClick:we,size:"sm",children:"Start a new conversation"}):null]}):T?.failure?Re=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${T.failure}`}),
a(U,{onClick:o(()=>{Mi(Z)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!T?.items?.length||T.unsettled)&&!T?.busy?Re=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b\
-col",children:[ze,be.inline,(Y||zn(z))&&!Q?a("div",{className:"cs-b-her",children:Y?a($s,{ctx:e,game:z,onSend:De,note:null,onClose:I,onFrame:W,stored:Z},`player:${z.id}`):a(Wo,{game:z,onPlay:$,state:"\
ready"})}):null]})}):Re=a(i0,{chat:T,contributions:be.inline,ctx:e,empty:ze,game:z,onClosePlayer:I,onFrame:W,onPlay:$,onSend:De,focusTurn:S?.stored===Z?S:null,onFocusHandled:v,playerOpen:Y,stored:Z},Z??
"none");let Sn=!!(P.model&&!j.isFetching),nn=!b||x||ge||M||T?.missing||T?.failure||T?.deleted,Bt=!re&&a(Pb,{busy:!!T?.busy,game:z,disabled:!!(nn||T?.opening||!F&&!T?.runtime),awaitingModel:F&&!Sn,draftOnly:!!(!nn&&
Z&&Q&&z?.session?.exists!==!1),onSend:ue,onStop:o(()=>{fp(Z)},"onStop"),picker:M||T?.missing?null:F?a(Yp,{ctx:e,disabled:ge||x,onPick:ce,options:j,pick:P}):Z?a(Wb,{chat:T,ctx:e,disabled:!T?.runtime,stored:Z}):
null,placeholder:x?"hermretro is updating. You can send again in a moment.":ge?"Starting the conversation…":T?.busy?`Reply to ${Ae}…`:oe?.placeholder??`Tell ${Ae} what to change in ${te}…`,status:T?
a(_y,{chat:{...T,stored:Z},onStop:o(()=>{fp(Z)},"onStop")}):null,ask:Oe&&Z?a(Ty,{item:Oe,stored:Z},Oe.requestId??"prompt"):oe?.ask??null,review:oe?.review??null,stored:Z,ctx:e,conversation:pe},`compos\
er:${B}`),Ft=J==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(Br,{id:"platformer"},"level"),Te,Ge,a(Ha,{ctx:e,draftFocus:t,onStart:ee,modelReady:Sn,options:j,updating:x,picker:a(Yp,{ctx:e,
onPick:ce,options:j,pick:P,up:!1})},"new"),a(wg,{entries:_,onAll:o(qe=>E(bt=>({view:qe,seq:(bt?.seq??0)+1})),"onAll"),onSelect:ne,others:ae},"shelf")]}):m("div",{className:"cs-b-chat",children:[Te,Ge,
m("div",{className:"cs-b-body",children:[...oe?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(zs.Provider,{value:oe.view,children:a(zl.Provider,{value:oe.quiet,
children:Re})},"body"),Bt]},"main"),oe.sheet]},"plan")]:[Re,Bt],Be?a(A0,{...Be,chat:T,game:z,notes:oe?.notes,onClose:o(()=>$e(null),"onClose"),onNotes:oe?.onNotes,onSend:Z?(...qe)=>lg(Z,...qe):null},"\
popup"):null]})]}),Se=J!=="new"&&T&&y?.stored===Z?a(wx,{chat:T,onWidth:w,picked:y,stored:Z,width:A},`helper:${Z}:${y.key}`):null;return a(Vt.Provider,{value:Py(z,T?.items??[]),children:a(to.Provider,{
value:$e,children:m("div",{className:"cs-b","data-helper":Se?"true":void 0,style:Se?fx(A):void 0,children:[Ft,Se]})})})}o(S0,"BuildPage");async function dK(e){if(Kt())throw new Error(on);let{data:t}=await Ut(Ma,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(dK,"createStudioProf\
ile");var xu=null;function yu(e){return xu??=dK(e).finally(()=>{xu=null}),xu}o(yu,"createStudioProfileOnce");var uc=[q,"install"],na="installStartPending",E0="start_admitted",pK=6e4,uK=new Set(["idle","running","done","failed","cancelled","interrupted"]),wn="The install status could not be confirmed.",mK="Th\
e game tools are being installed.";function Qs(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&uK.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Qs,"confirmedInstall");function yn(e){return e.storage.get(na,null)}o(yn,"pendingStart");function K0(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(K0,"validAdmission");function io(e,t){return K0(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(io,"sameAdmission");function wu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(wu,"installBusy");async function C0(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ut(Xn,s,3e4);if(Qs(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ye(s);n={error:i,unsupported:l}}let r=e.getQueryData(uc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||wn}}o(C0,"fetchInstall");function pc(e,t){return e&&t?.ok===!0&&io(e.admission,t.expired_admission)}o(pc,"expired");function vu({ctx:e,
enabled:t,polling:n}){let r=je(),s=L(!1),[i,l]=N(null),c=yn(e),d=ve({queryKey:uc,queryFn:o(()=>C0(r,yn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let S=w?.state?w.state.data:w;return yn(e)||S?.ok===
!1||wu(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Qs(d.data),u=wu(d.data),h=c&&!pc(c,d.data),f=i===!0||!!h&&io(i,c.admission),g=d.isError?ye(d.error).message:d.data?.error,b=h&&(c.error||
wn)||!p&&(g||d.data&&wn)||null,x=!h&&!u&&p;return D(()=>{pc(c,d.data)&&io(c.admission,yn(e)?.admission)&&e.storage.set(na,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
yn(e)||Kt())return null;s.current=!0,l(!0);let w=null;try{let{data:S}=await Ut(Xn,{action:"prepare_start"},3e4);if(S?.ok!==!0||!K0(S.admission))return{ok:!1,error:S?.error||wn};if(yn(e)||Kt())return null;
if(e.storage.set(na,{admission:S.admission}),!io(S.admission,yn(e)?.admission))return{ok:!1,error:wn};w=S.admission}catch(S){return{ok:!1,error:ye(S).message||wn}}finally{s.current=!1,l(w)}try{let S;try{
S=(await Ut(Xn,{action:E0,admission:w},pK)).data}catch(E){S={error:ye(E).message}}let v=io(w,S?.admission)&&Qs(S,!0),k=S?.ok===!1&&(io(w,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAV\
AILABLE"||S.error===`Unknown action '${E0}'.`);if(!io(w,yn(e)?.admission))return null;if(v){if(await r.cancelQueries({queryKey:uc}),!io(w,yn(e)?.admission))return null;r.setQueryData(uc,S)}if(v||k)e.storage.
set(na,null);else{let E=S?.error||wn;e.storage.set(na,{admission:w,error:E}),S={...S,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),S}finally{l(S=>S===w?null:S)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let w=yn(e),S=await C0(r,w),v=yn(e);return s.current||wu(S)?mK:w&&!pc(w,S)||v&&!pc(v,S)?v?.error||w?.error||wn:Qs(S)?null:S.error},"confirmIdle"),updateBlock:b||(p?null:wn)}}o(
vu,"useInstall");function fK(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(fK,"nodeState");var N0=["firmware","devmode","devicecli","hardware"],hK=["profile","toolchain",...N0],gK={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Vs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ra(e){let[t,n]=N(()=>({...Qe(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ce(e,"setup",l),l}),"update")]}o(ra,"useSetupMemory");function bK(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?
"todo":"done"}o(bK,"toolchainState");function oa({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio?"done":"todo":"wa\
iting",toolchain:s?fK(s.node).ok?bK(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state==="bundled"?"done":i.state===
"unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return hK.map(c=>({id:c,title:gK[c],hardware:N0.includes(c),manual:c in Vs,state:l[c],complete:l[c]==="d\
one"}))}o(oa,"computeSteps");var sa={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware tools"};function ku({step:e}){return m("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${sa[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(U,{size:"sm",variant:"outline",onClick:o(()=>G.navigate(os),"onClick"),children:"Repair"})]})}o(ku,"RepairBanner");var B0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var R0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var $o={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},xK={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function M0(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(M0,"componentState");var P0={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Au(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,h)=>u+(h[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>$o[p.id]).join(" + "),detail:vt(l)+(c?" / "+vt(c):"")+(d?" · "+vt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=P0[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+$o[r.id]}}o(Au,"instal\
lActivity");function yK(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(yK,"statusLabel");function Su({flow:e,onBuild:t}){
let[n,r]=N(!1),[s,i]=N(!1),[l,c]=N(""),d=L(null),{data:p,progress:u,retry:h}=e,f=Object.keys($o).find(E=>M0(u,E)==="failed"),g=Au(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=yK(e,f,b,g);D(()=>{if(!n)return;let E=o(K=>{d.current?.contains(K.target)||r(!1)},"close");return document.addEventListener("pointerdown",
E),()=>document.removeEventListener("pointerdown",E)},[n]);let A=o(async E=>{i(!0),c("");try{await E(),e.reload()}catch(K){c(K.message)}finally{i(!1)}},"act"),w=o((E,K,C=!1)=>a("button",{type:"button",
disabled:s||C,onClick:o(()=>{A(K)},"onClick"),children:E},E),"action"),S=u?.state==="cancelled",v=f&&u.run.components[f].error,k=l||e.error||h&&(v||!S&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:o(E=>{E.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
m("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[a(O,{name:x||h?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries($o).map(([E,K])=>{let C=M0(u,E);return m("div",{children:[K,a("span",{"data-state":C,children:C==="running"&&P0[u.run?.
components?.[E]?.activity?.stage]||xK[C]})]},E)}),k&&a("p",{role:"alert",children:k}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):h?w(f&&!S?"Retry "+$o[f]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&w("Pause",e.cancel,!!u.cancel_requested_at),Ir(p)&&w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(Su,
"InstallStatus");var mc=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],ao="update",vn="updatePending",wK=3e5;function cn(e,t,n,r){return e.route?G.requestProfile(
e.route,t,n,r):G.request(t,n,r)}o(cn,"requestOn");async function Eu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=G.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof G.profileRoutes!="function"||typeof G.requestProfile!="function")return null;let s=(await G.profileRoutes().catch(()=>[])??[]).find(i=>Xe(i)===t);return s?{route:s,profile:t}:
null}o(Eu,"installTarget");async function fc(e=!1){let t=_e(),n=ut();if(n)return{route:n.route,profile:Ee,owner:t};if(typeof G.profileRoutes!="function"||typeof G.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await G.profileRoutes()??[]).find(i=>Xe(i)===Ee&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ee,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(fc,"studioReloadTarget");var vK=new Set(["starting","working","waiting","streaming"]);async function kn(e){
if(!e)return[];let t=await cn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>vK.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(kn,"busyChats");function Js(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Js,"busySentence");function T0(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}o(T0,"pluginRow");async function hc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(hc,"refreshDesktopHalf");async function kK(e){if(e.owner&&e.owner!==_e())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof G.profileRoutes!="function")return!1;
let i=Xe(t)??e.profile??s.profile;if(t=(await G.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Xe(c)===i),!t||s!==_e())return!1}let n=o(s=>G.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(kK,"reloadStudio");async function _0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ee&&e.profile!==Ee){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await cn(e,Ma,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await kK(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(_0,"loadIntoStudio");async function gc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await cn(e,"plugins.manage",{action:"update",name:q,...n},wK)}catch(w){let S=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:S}):{kind:"partial",error:`Hermes's answer was lost (${S}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await _0({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await hc()}}o(gc,"runUpdate");async function bc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await _0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await hc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(bc,"runReload");async function AK(e){let{status:t}=e.data,n=Xe(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ee)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Ko);let s={profile:n,route:r},i=await bc({install:null,studio:s,busy:o(()=>kn(s),"busy"),loadedNow:o(()=>{if(!ft(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await lt({...e,route:r},Xn,{action:"status"});return Qs(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:wn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Js(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Ko)}o(AK,"activate");function I0({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await AK(e),ft(e)&&t()}catch(c){ft(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>G.navigate(ss),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(I0,"LegacyGateway");function xc(e,{paused:t,beforeLoad:n}={}){let[r,s]=N(null),[i,l]=N(!1),[c,d]=N(""),p=je(),u=L(0),h=e?.data.session,f=e?.data.studio_route,g=e?.route?.connectionId??Yt(),b=o(()=>p.invalidateQueries({queryKey:[
q,"models",g]}),"invalidate"),x=o(()=>G.navigate(Nr("accounts",void 0,g)),"manage"),y=o(()=>{let S=++u.current;return d(""),()=>S===u.current},"begin"),A=o(async S=>{let v=y();l(!0);try{if(n&&!await n(
v)||!f&&!S)return;let k=await Eh(h,S);if(!v()||!ft(e))return;s(k),S&&b()}catch(k){v()&&(s(null),d(k.message))}finally{v()&&l(!1)}},"load");return Tl(!i&&!t&&f,()=>A(!1)),D(()=>(e&&A(!1),()=>{u.current++}),
[h,f]),{catalog:r,busy:i,error:c,manage:x,invalidate:b,refresh:o(()=>A(!0),"refresh"),beginSave:o(()=>(l(!1),y()),"beginSave")}}o(xc,"useProviderCatalog");function D0({options:e,catalog:t,save:n,refresh:r,manage:s,settings:i,busy:l,saving:c,saved:d}){let[p,u]=N(d?.provider?d:null),h=ep(t?.providers??[],p?.provider??t?.provider),f=e.includes(h)?h:null,g=p?
f:f??e[0],b=f?.models.includes(t?.model)?t.model:g?.models[0],x=p?g?.models.includes(p.model)?p.model:"":b,y=g?.capabilities?.[x],A=!x||Vr(y)?[]:Jr(y),w=p?.effort??"",S=x&&(!w||A.some(([E])=>E===w)),v=o(
()=>{if(!S)return;let E={provider:g.slug,model:x,...w?{effort:w}:{}};u(E),n(E)},"submit"),k=o(E=>{let K=e.find(C=>C.slug===E);u({provider:E,model:K.models[0]})},"chooseProvider");return m("fieldset",{
disabled:c,children:[e.length?m(Ve,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:g?.slug??"",onChange:E=>k(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&m("label",{className:"cs-fr-field",children:["Default model",m("select",{value:x,onChange:E=>u(
{provider:g.slug,model:E.target.value}),children:[!x&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:Gs(E)},E))]})]}),!!x&&(!!A.length||!S)&&
m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...A].map(([E,K])=>a("button",{"ari\
a-pressed":E===w,onClick:()=>u({provider:g.slug,model:x,effort:E}),children:K},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),m("div",{className:"cs-fr-actions",children:[
a("button",{onClick:s,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!S,onClick:v,children:"Use for new games"})]})]})}o(D0,"ProviderDefaults");function yc({ctx:e,binding:t,request:n,selectModel:r,onDone:s}){let[i,l]=N(!1),[c,d]=N(!1),[p,u]=N(""),h=!n,f=o(async k=>(u(""),n&&await ms(t)?(k()&&d(!0),!1):k()),"beforeLoad"),{catalog:g,busy:b,error:x,
manage:y,invalidate:A,refresh:w,beginSave:S}=xc(t,{paused:i||c,beforeLoad:f}),v=o(async k=>{if(!ft(t))return;let E=S();l(!0),u("");try{if(r?.(k),k&&(qp(e,k),h&&A()),n&&await n("finish_models",{session:t.
data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!E()||!ft(t))return;s()}catch(K){E()&&(K.code==="UNKNOWN_ACTION"?d(!0):u(K.message))}finally{E()&&l(!1)}},"save");return c?a("p",{role:"\
alert",children:Ko}):m("section",{className:"cs-fr-providers",onKeyDown:k=>{k.key!=="Escape"&&k.key!=="Tab"&&k.stopPropagation()},children:[a("h2",{children:"Model defaults"}),(p||x)&&a("p",{role:"ale\
rt",children:p||x}),b&&a("p",{role:"status",children:"Checking models…"}),a(D0,{saved:Wp(e),saving:i,options:Fs(g),catalog:g,busy:b,save:v,settings:h,refresh:w,manage:y})]})}o(yc,"ProviderPicker");var ia=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
.cs-fr-list{max-height:30vh}}`;var SK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],O0={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function EK({manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...SK.
map(([s,i])=>m("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),m("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${vt(e.bytes,
{approx:!0})} download · ${vt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(EK,"Welcome");function Cu({flow:e,
ctx:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=Au(p),h=p?.run?.staged?u?.percent??
null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,f=p?.active?.length?p.active:p?.current?[p.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ia}),a(et,{quiet:!0,children:O0.checking})]}):m("main",{className:"cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:
void 0,children:[a("style",{children:ia}),a(Br,{id:"platformer"}),m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${R0}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:B0,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(EK,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(I0,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(yc,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:O0[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||
e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),Ir(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&a("p",{role:"alert",children:s}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&p&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?p.state===
"cancelled"?"Paused":p.error||"Installation paused":u?u.label:f.length?`Installing ${f.map(b=>$o[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.
detail??(h===null?"":`${h}%`)}),a("progress",{max:100,value:h??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):p.state==="running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(Cu,
"FirstRunScreen");var CK=new Set(["failed","cancelled","interrupted"]),G0="Restart Hermes to finish.",Xs=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),KK={state:"checking"},gr=null;function Zs(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Zs,"canDraft");function wc(e,t){let n=!!(Zs(
e)&&e.studio_route&&e.build_ready&&!Xs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}o(wc,"buildAccess");function vc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}o(vc,"sameOperation");function NK(e,t,n){if(Xs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}o(NK,"nextDelay");function Ku(e){let t=ie(G.state.gateway),n=ie(pt),r=ie(cs),s=ie(Ia),i=L(null),[l,c]=N(null),d=L(null),[p,u]=N(null),[h,f]=N(0),g=Me(()=>f(P=>P+1),[]),b=Me(async(P,M={},_)=>{let F=i.
current;if(!F||F.owner!==r)throw new Error("Reconnect to the current studio.");let{session:z,operation:I,snapshot:W}=F.data;if(P==="maintain"&&(!F.data.studio_route||!F.data.completed||(await kn(F)).length))
throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return lt(F,Kn,{session:z,operation:I,snapshot:W,...M,action:P},_)},[r]),x=Me(async()=>{if(i.current?.owner!==r)throw new Error(
"Reconnect to the current studio.");return ms(i.current)},[r]),y=L(null),A=L(null),w=L(null),S=L({}),v=L(null),k=L(null);D(()=>{let P=o(()=>{v.current=k.current},"online"),M=o(()=>{v.current=null},"of\
fline");return window.addEventListener("online",P),window.addEventListener("offline",M),()=>{window.removeEventListener("online",P),window.removeEventListener("offline",M)}},[]),D(()=>{let P=!0,M,_,F=!1,
z=!1,I="",W=o(ne=>{if(P){if(ne.state==="ready"){let J=JSON.stringify([r,n,ne.arrived??!1,ne.data]);if(J===I)return;I=J}else I="";u({owner:r,revision:n,tools:s,...ne})}},"publish"),$=o(ne=>{P&&(clearTimeout(
M),z=ne===3e4||ne===vo,M=setTimeout(le,ne))},"later"),Y=o(()=>{if(P){if(document.visibilityState==="hidden"){z&&(clearTimeout(M),F=!0);return}F&&(F=!1,$(0))}},"onVisibility");typeof document<"u"&&document.
addEventListener("visibilitychange",Y);function ae(ne){gr={owner:r,revision:n,route:i.current.route,data:ne,workspace:d.current};let J=!!(ne.session&&y.current===ne.session);W({data:ne,state:"ready",returning:J?
null:Ef(i.current),arrived:J}),typeof document<"u"&&document.visibilityState==="hidden"?F=!0:$(ko(i.current)?vo:3e4)}o(ae,"ready");async function Q(ne,J){let ce=await b(J?"verify_build":"verify");if(P){
if(ce?.studio_route&&ft(ne)&&vc(ne.data,ce)&&ne.data.snapshot===ce.snapshot&&!Xs(ce)){if(!J&&ce.completed&&ce.state==="ready"){i.current={...ne,data:ce},ae(ce);return}if(J?.state==="running"&&ce.build_ready&&
ce.state==="installing"){i.current={...ne,data:ce},W({data:ce,state:ce.state,progress:J,...wc(ce)}),$(500);return}}$(0)}}o(Q,"verify");let H=!p&&!k.current?gr:null;async function le(){z=!1;let ne=H;H=
null;let J=!1,ue=!1;try{let ce=_?{..._,data:await lt(_,Kn)}:await ki(r,ne);if(!P)return;i.current=ce,d.current=rh(ce),oh({storage:e.storage,workspace:d.current});let T=ce.data;if(k.current={installation:T.
installation,session:T.session,operation:T.operation},vc(v.current,T)||(v.current=null),_){let re=_.data;if(ce.data.installation===re.installation&&ce.data.state===re.state&&ce.data.snapshot===re.snapshot&&
ce.data.studio_route===re.studio_route&&ce.data.session===re.session&&ce.data.operation===re.operation){W({state:"error",data:T,...wc(T),error:_.problem||"Studio verification could not be confirmed."}),
$(4e3);return}_=null}let Z=T.state;if((Z!=="ready"||!T.studio_route)&&(gr=null),Z==="ready"&&T.studio_route){ae(T);return}if(["welcome","conflict","legacy","repair_profile"].includes(Z)){W({data:T,state:Z,
shown:ce}),$(4e3);return}if(!T.completed&&T.session&&T.provider_decision!=="legacy"&&(y.current=T.session),Z==="recover"||Z==="installing"&&T.profile_state==="missing"){W({data:T,state:"profile"}),await b(
"profile"),$(0);return}if(Z==="verify"||Z==="connect"){if(ce.stale){W({data:T,state:"error",error:G0}),$(1800);return}W({data:T,state:"connect"}),T.studio_route?(J=!0,await Q(ce)):$(1800);return}if(![
"installing","repair"].includes(Z))throw new Error("Reconnect to the updated HermRetro plugin.");Z==="installing"&&T.profile_state==="owned"&&!T.completed&&!T.build_ready&&(T.provider_decision==="pend\
ing"||Zs(T))&&u(re=>re?.owner===r&&re.revision===n&&re.state===Z&&vc(re.data,T)&&re.data.snapshot===T.snapshot&&re.data.provider_decision===T.provider_decision&&re.data.image_decision===T.image_decision&&
!re.buildReady?re:{owner:r,revision:n,state:Z,data:T});let ee=(await lt(ce,Xn,{action:"status",progress_only:!0})).install;if(!P)return;if(!ee||typeof ee.state!="string")throw new Error("The installer\
 could not be reached.");let ge=ee.state==="running"||ee.elsewhere||ee.worker_left,we=ee.state==="interrupted"&&ee.resumable,Ie=ee.state==="failed"&&ee.code==="NETWORK"&&ee.retry_network&&vc(v.current,
T)&&window.navigator.onLine!==!1,pe=T.admitted&&ee.run_id===T.operation&&(we||Ie),te=Z==="repair"&&!["cancelled","interrupted"].includes(ee.state);if(!ge&&(te||pe)&&!ee.cancel_requested_at&&!T.repair_paused&&
A.current!==T.operation){v.current=null,A.current=T.operation;let re=await b("retry_install",{automatic:!0});A.current=re.operation??T.operation,$(0);return}if(!ge&&Z==="installing"&&(!T.admitted||ee.
run_id!==T.operation)&&(ee=(await b("install")).install,!P))return;let se=!ge&&(CK.has(ee.state)||Z==="repair");if(ce.stale&&ee.state==="done"&&!ge&&!se&&!Xs(T)){W({data:T,state:"error",error:G0}),$(1500);
return}if(W({data:T,state:"installing",progress:ee,retry:se,...wc(T)}),Zs(T)&&T.image_decision==="pending"){ue=!0,await b("skip_image"),$(0);return}if(Zs(T)&&T.studio_route&&T.build_ready===!1&&!Xs(T)&&
ee.state!=="done"&&ee.run_id===T.operation&&!ee.worker_left&&w.current!==T.operation&&["gbdk","cli"].every(re=>ee.run?.components?.[re]?.state==="done")){await Q(ce,ee),P&&(w.current=T.operation);return}
if(se){$(4e3);return}ee.state==="done"&&T.studio_route&&!Xs(T)&&!ge?(J=!0,await Q(ce)):$(NK(T,ee,S.current))}catch(ce){if(ce.code==="SETUP_CHANGED"||ce.code==="INSTALL_IN_PROGRESS")$(1500);else if(P){
gr=null,I="";let T=i.current,Z=T?.owner===r&&T.revision===n?T.data:null,ee=wc(Z,ce.code),ge=!J&&!ue&&Z?.state==="installing"&&Z.profile_state==="owned"&&Z.provider_decision==="pending";W({state:ge?"in\
stalling":"error",error:ce.message,data:Z,...ee}),J&&(!ce.answered||ee.buildReady)&&(_={...T,problem:ce.message}),(!J||_)&&$(4e3)}}}return o(le,"tick"),t==="open"?le():(i.current=null,u(null)),()=>{P=
!1,clearTimeout(M),typeof document<"u"&&document.removeEventListener("visibilitychange",Y)}},[t,r,n,s,h,b]);let E=p?.owner===r&&p.revision===n&&(!p.returning||p.tools===s),K=!p&&gr?.owner===r&&gr.revision===
n,C=E?p:K?{data:gr.data,state:"ready"}:KK,B=!E&&p?.state==="ready",R=E?i.current:null,j=K?ko({data:gr.data}):B&&!!p.returning;return{...C,workspace:K?gr.workspace:d.current,awaiting:j,reconciling:B,state:t===
"open"||C.state==="ready"?C.state:"offline",request:b,reload:g,restartNeeded:x,binding:R,selectModel:o(P=>c({owner:r,session:C.data.session,pick:P}),"selectModel"),setupModel:l?.owner===r&&l.session===
C.data?.session?l.pick:null,read:R?(P,M,_)=>lt(R,P,M,_):null,adopt:o(()=>lt(C.shown,Kn,{action:"adopt",session:C.data.session,snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:o(async()=>{
let P=i.current;if(!P||C.progress?.run_id!==P.data.operation)throw new Error("This install changed.");await lt(P,Xn,{action:"cancel",run_id:P.data.operation}),g()},"cancel")}}o(Ku,"useFirstRun");function Nu(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Bd(e,t,n)}finally{s(!1)}}},"send")}}o(Nu,"useSendPrompt");function BK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Nu(e,t,n);return m("div",{className:"cs-actions",children:[m(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(O,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(ns,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(BK,"PromptActions");function L0({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(BK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(L0,"PromptBlock");var Bu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function z0({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[Vs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(U,{onClick:o(()=>t({[Vs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(O,{name:"check",size:14}),"I've done this"]})}o(
z0,"Confirm");function j0({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(kt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(sn,{ctx:e,href:Ks.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(z0,{step:t,update:n})]})]})}o(j0,"FirmwareBody");function F0({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(F0,"Keys");function U0({step:e,update:t}){return m("div",{className:"cs-content",children:[a(kt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(F0,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(F0,{keys:["⌘","I"]})]}),a(qr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
O,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(z0,{step:e,update:t})})]})}
o(U0,"DevModeBody");function W0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(kt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(qr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(kt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Og,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(sn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(L0,{ctx:e,chat:r,label:"Install in chat",prompt:Bu})]}):a(qr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(W0,"DeviceSoftwareBody");var RK=["Detect the device","Stream","Flash a cartridge","Capture"];function q0({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(kt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:RK.map(n=>a(Dg,{tone:t?"good":"",children:n},n))}),a(qr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>G.navigate(os),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(O,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(q0,"HardwareBody");var Ru="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Mu({status:e,removeTools:t}){let n=je(),[r,s]=N("idle"),i=Xa(),l=o(async()=>{if(Kt()){
G.notify({kind:"error",message:on}),s("idle");return}s("working");try{let c=t?await t():(await Ut(mi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");G.notify({kind:"\
success",message:`Downloaded tools removed (${vt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ye(c);G.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),Da(),n.resetQueries({queryKey:Ao})}},"remove");return{state:r,updating:i,
ask:o(()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Mu,"useRemoveTools");function $0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Mu(
{status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:Ru}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o($0,"RemoveTools");function kc({binding:e}){let t=e?.route?.connectionId??Yt(),n=de(()=>({profile:Ee,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!ft(e)?null:a(Km,{toolset:"image_gen",profile:n},
t)}o(kc,"ImageSettings");function H0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return lt(e,Kn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(H0,"sender");function lo({checks:e=!0}={}){let[t,n]=N(
null),[r,s]=N(""),[i,l]=N(!1),c=ie(G.state.connectionId),d=ie(G.state.profile),p=L(null),u=L(0),h=Me(async()=>{let w=++u.current;try{let S=await ki(_e()),v,k;e&&S.data.completed&&S.data.studio_route&&
(v=await lt(S,Mt,{sync:!1}),k=await lt(S,ci)),w===u.current&&(p.current=S,n({first:S.data,data:v,report:k}),s(""))}catch(S){w===u.current&&s(S.message)}},[e]);D(()=>(p.current=null,n(null),h(),()=>{u.
current++}),[h,c,d]);let f=Me((...w)=>H0(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(S){s(S.message)}finally{l(!1)}},"act"),b=Me(()=>ms(p.current),[]),x=Me(()=>lt(p.current,
mi,{},12e4),[]),y=Me((w,S,v)=>lt(p.current,w,S,v),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:f,read:y,act:g,removeTools:x,hold:o(()=>{let w=p.current;return{request:H0(
w),removeTools:o(()=>lt(w,mi,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(lo,"useStudioSetup");var Y0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Ac=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Y0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${V};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${We};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${V}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${V};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${V};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${V};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var Q0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${V}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var MK={firmware:j0,devmode:U0,devicecli:W0,hardware:q0};function Pu({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=ra(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:g,request:b,act:x,
removeTools:y}=lo({ctx:e});D(()=>{n(!1),s(!1)},[h,f]);let A=u.current,w=A?.data.studio_route?ja(A.route,()=>u.current===A&&ft(A)):void 0,S={data:c?.data,refetch:g},v={data:c?.report},k=(c?.report?.components??
[]).filter(K=>K.detected),E=oa({backend:c?.data?"ok":"checking",status:S,doctor:v,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:Ac+Q0+ia}),a("h3",{className:"\
cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...k.map(K=>`${K.label??K.id} ${K.
detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),c?.first.state===
"repair"&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Ir(c?.first)&&a(U,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},24e4))},"onClick"),
children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(yc,{ctx:e,binding:A,onDone:o(()=>{n(!1),g()},"onDone")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClic\
k"),children:"Manage model providers"}),a(U,{disabled:p,onClick:o(()=>s(!r),"onClick"),children:"Manage image generation"}),r&&a(kc,{binding:A}),a($0,{status:S,removeTools:y}),m("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...E.filter(K=>K.hardware).map(K=>m("section",{children:[a("h4",{children:K.title}),a(MK[K.id],{ctx:e,step:K,status:S,update:l,chat:w})]},
K.id))]})]})]})}o(Pu,"SetupSettings");function V0({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await yu(t),G.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(kt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(et,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(et,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(V0,"StudioNeeded");function J0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(J0,"blockRetainedControls");function PK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Fd(e)||J0(e)}o(PK,"blockRetainedKeys");function X0({shell:e}){if(!e.preparing)return a(TK,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(Br,{id:"platformer"}),a(Ha,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(X0,"Build");function TK({shell:e}){let t=de(()=>e.gameList.filter(s=>!Pt(s)),[e.gameList]);if(!e.retainingBuild&&!ut()&&!e.ambientStudio)return a(
V0,{status:e.status},"studio-needed");let n=a(S0,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
J0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?PK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(TK,"ConnectedBuild");var aa=new Map,co=null,_K=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Tu(){co=null;let e=[...aa];aa.clear();
for(let[t,n]of e){Fe(t,s=>n.reduce(og,s));let r=Le.get()[t];r&&!r.busy&&r.heldPick&&or(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&vs(t)}}o(Tu,"flushChat\
Events");function IK(e,t){let n=aa.get(e);if(n?n.push(t):aa.set(e,[t]),!_K.has(t.type)){co&&co.cancel(),Tu();return}if(!co)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Tu);co={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Tu,50);co={cancel:o(()=>clearTimeout(s),"cancel")}}}o(IK,"queueChatEvent");var DK=Cn();
function Z0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof G.onEvent=="function"?G.onEvent:null;sg();let n=DK(e,()=>{ig(),co?.cancel(),co=null,aa.clear(),zh()});if(t)for(let r of Lh)n.add(t(r,
s=>{if(!n.active())return;let i=Xt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Mi(i);return}IK(i,s)}}))}o(Z0,"watchBuildChats");var ew=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var tw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var nw=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var rw=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var ow=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var sw=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var iw=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${V};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var aw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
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
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${V};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${V};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-ma\
rgin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${V}}.cs-pt-question{font-size:14.5px;font-weight:600;\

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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var lw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${V};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
l>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${V};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var cw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${V};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${V};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var dw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${V};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${V};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var pw=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var uw=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${V};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${V}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${V}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${V};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var mw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",fw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${V};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${We};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${V};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${V};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${mw} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${V};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${We};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${mw}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${V};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${V};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${V};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var GK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",hw=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${V};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-\
text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${V};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color\
:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${GK};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${V};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>\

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
olumn}}`;var gw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${V};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${V};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${V};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${We};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${V};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${V};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function bw({game:e,prompt:t}){if(Pt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;bs(n?e.session.storedId:"",t)}o(bw,"coverRequested");var xw={id:"build",label:"Build",
Page:X0,pad:"build",css:[$f,qf,iw,ow,uw,jf,fw,lw,dw,ew,nw,cw,rw,tw,Uf,Yf,pw,sw,gw,hw,aw,Wf],register:o(e=>{Z0(e),sh(e),If(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the acti\
ve local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":bw,"games.chatPromptRequested":bw,"emulator.presented":o(e=>Lf(e),"emulator.presented"),"games.removed":o(e=>jh(e?.deleted),
"games.removed")}};async function Sc(e,t){let n=await e(rf,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Sc,"readGameBuildStatus");function LK({game:e,open:t}){let n=ve({queryKey:[q,"captures",e?.id??null],queryFn:o(()=>Et(tf,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(qr,{children:Ze(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(qr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(LK,"Captures");function Ec({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===wt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(St,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Pr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Pt(t)?null:a(Ns,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(St,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(St,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(LK,{game:t,
open:p&&i},"caps")]}o(Ec,"EmulatorBar");function Cc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(U,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Cc,"OverPlayer");var yw=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Kc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Kc,"rngOf");var gt=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Ot=32;function ww(e){let t=Math.ceil(e.W/Ot)+1,n=Math.ceil((e.H+64)/Ot)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Ot)),d=Math.min(t-1,Math.floor((l.x+l.w)/Ot)),p=Math.max(0,Math.floor((l.y+64)/Ot)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Ot));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(ww,"indexColliders");function Ho(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Ot)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Ot)),d=Math.max(0,Math.floor((n.y-8+64)/Ot)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Ot));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(Ho,"near");function Gt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Ho(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Ho(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)gt(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)gt(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Gt,"physStep");function vw(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Ho(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Ho(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(vw,"solidAt");var Yo=2,kw=1e3/60,FK=150,zK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function jK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Yo),Math.ceil((i.right-n.left)/Yo)])}return r}o(jK,"flatSpans");function Aw({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",w="",
S="",v=null,k=null,E=null,K=0,C=null,B=null,R=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Yo}px`);let j=o(()=>{v!==null&&l(v),v=null,E=null},"pause"),P=o($=>{if(v=null,g()||
R()){j();return}K+=Math.min(100,$-(E??$)),E=$;let Y=0;for(;K>=kw&&Y<4;)y.step(),K-=kw,Y++;Y&&y.render(),v=i(P)},"frame"),M=o(()=>{if(k=null,g())return;let $={width:e.offsetWidth,height:e.offsetHeight};
if($.width<40||$.height<40){j();return}let Y=Math.ceil($.width/Yo),ae=Math.ceil($.height/Yo),Q=!!e.querySelector?.('[data-at-flat="arrival"]'),H=jK(e,t),le=JSON.stringify(H),ne=Ya(e,u),J=zK(ne.rgb);if(ne.
css!==S&&e.style.setProperty("--cs-at-bg",ne.css),S=ne.css,!y||y.W!==Y||y.H!==ae||A!==le){let ue=y;if(y=n(s),y.build(Y,ae,{flat:H}),A=le,t.style.width=`${Y*Yo}px`,t.style.height=`${ae*Yo}px`,y.attach(
t,J),R())for(let ce=0;ce<90;ce++)y.step();ue&&Object.assign(y,{score:ue.score,coinsGot:ue.coinsGot}),(Q||ue?.arriving)&&(y.arrive(),y.arriving=Q),y.render()}else w!==J&&(y.setPalette(J),y.render());!!y.
arriving!==Q&&(Q&&y.arrive(),y.arriving=Q,y.render()),w=J,!R()&&v===null&&(v=i(P))},"sync"),_=o(($,Y=!y)=>{g()||k!==null||C||(Y?C=p(()=>{C=null,M()}):k=c(M,$))},"schedule"),F=o(()=>{C?.(),C=null,k!==null&&
d(k),k=null},"cancelSync"),z=o(()=>{(g()||R())&&j(),!C&&(F(),_(0))},"motionChanged"),I=o(()=>{if(g())j(),e.style.removeProperty("--cs-at-bg"),S="",B?.(),B=null;else if(!B){let $=h("data-at-flat",()=>_(
FK)),Y=x(()=>_(0));B=o(()=>{$(),Y()},"unwatchPage")}F(),_(0,!0)},"visibilityChanged"),W=b(I);return f?.addEventListener("change",z),I(),()=>{j(),F(),B?.(),W(),e.style.removeProperty("--cs-at-bg"),e.style.
removeProperty("--cs-at-ground"),f?.removeEventListener("change",z)}}o(Aw,"runAttract");function Ew(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of UK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Ew,"buildSurfaces");function UK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Ho(e,e.sGrid,d))if(gt(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(UK,"standRuns");function WK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Ho(e,e.sGrid,c))if(gt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(WK,"trimSpan");function Vo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Vo,"surfaceAt");function br(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let g=Gt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:Vo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(br,"simulate");function Cw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Gt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Cw,"trail");function Iu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Gt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Vo(e,r.x+10/2,r.y+28)}return null}o(Iu,"landsFrom");var Sw=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Kw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Sw)r(br(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Sw)r(br(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(br(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(br(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Kw,"edgesFor");function Bc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Bc,"withoutMovers");function Nw(e){Bc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Kw(e,t))})}o(Nw,"buildEdges");function Bw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Jo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(k=>!d.has(k.id)&&!i.has(k.id)).sort((k,E)=>E.y-k.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((k,E)=>{if(k>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let K=E;K<E+3;K++)if(!t(K,k)||e.at(K,k)!==0||e.at(K,k-1)!==0||e.at(K,k-2)!==0||e.
at(K,k+1)!==0||K>0&&e.at(K-1,k)!==0&&K===E||e.at(K+1,k)!==0&&K===E+2)return!1;return!0},"tryAt");for(let k of[3,2]){for(let E of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(x(h+k,E)){b={r:h+k,c:E};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let k=A;k<A+3;k++)e.grid[y*e.cols+k]=5;let w={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let S=e.gw;for(let k=Math.
max(0,Math.floor((w.y+64)/Ot));k<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Ot));k++)for(let E=Math.max(0,Math.floor(w.x/Ot));E<=Math.min(S-1,Math.floor((w.x+w.w)/Ot));E++)e.oGrid[k*S+E].push(w);let v={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!WK(e,v)){i.add(u.id);continue}e.surfaces.push(v),Bc(e,()=>{for(let k of e.surfaces)(k===v||Math.abs(k.y-v.y)<160&&k.x1>v.x0-160&&k.x0<v.x1+160)&&e.edges.
set(k.id,Kw(e,k))}),l++}return l}o(Bw,"connect");function Jo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Jo,"shortest");function Rw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Rw,"firstEdge");function Mw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(gt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&gt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Bc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let w=Cw(e,A.tx,x.y,A.lx);if(!w)continue;let S=[],v=null;for(let B of w)(!v||Math.hypot(B.x-v.x,B.y-v.y)>=30)&&(S.push({x:Math.round(B.x)-6,y:Math.round(B.y)-8}),v=B);let k=S.slice(1,-1).filter(B=>!i(
{x:B.x,y:B.y,w:12,h:16}));if(k.length<3)continue;let E=Math.floor((k.length-Math.min(4,k.length))/2),K={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},C=d(k.slice(E,E+Math.min(4,k.length)),K);if(C){K.coins=
C,e.arcs.push(K);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(x=>x.length);b++){let x=f[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<h;A++){let w=b.l+A*y,S=w+y,v=S-w>=90&&t()<.6?3:2,k=30,E=t()<.25?52:0,K=(v-1)*k,C=w+K/2+t()*Math.max(
0,S-w-K);d(Array.from({length:v},(B,R)=>({x:Math.round(C+(R-(v-1)/2)*k)-6,y:b.y-22-E})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let S of e.surfaces)
b.x+6>=S.l-1&&b.x+6<=S.r+1&&S.y>=b.y+16&&(!y||S.y<y.y)&&(y=S);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(gt(A,x))return!0;let w={...A,vy:-6.6};for(let S=0;S<90;S++){if(Gt(e,w,
!1),gt(w,x))return!0;if(w.vy===0&&S>2)break}return!1})}o(Mw,"placeCoins");function Pw(e,t,n,{flat:r=[]}={}){let s=Kc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((P,M)=>P<0||P>=i||M<0||M>=l?0:d[M*i+P],"at"),u=o((P,M,_)=>{P>=0&&P<i&&
M>=0&&M<l&&(d[M*i+P]=_)},"set"),h=o(P=>c+P*24,"cellY"),f=o((P,M)=>M>=1,"free"),g=l-2;for(let P=0;P<i;P++)u(P,g,1),u(P,g+1,2);let b=new Uint8Array(i),x=o((P,M)=>{for(let _=Math.max(0,P);_<=Math.min(i-1,
M);_++)b[_]=1},"claim"),y=o((P,M)=>{for(let _=P;_<=M;_++)if(_<2||_>i-3||b[_])return!1;return!0},"open"),A=[],w=o((P,M,_)=>{for(let F=1;F<=_;F++)u(P,g-F,6),u(P+1,g-F,6);A.push({c:P,dir:M,h:_,x:P*24,y:h(
g-_),timer:60+Math.floor(s()*300)}),x(P-1,P+2)},"pipe");for(let[P,M]of r)x(Math.floor(P/24)-1,Math.ceil(M/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let P=Math.floor(i/26);for(let M=0;M<P*3&&A.length<2+P;M++){let _=4+Math.floor(s()*(i-8));y(_-1,_+2)&&w(_,s()<.5?-1:1,2)}}let S=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let M=0;M<P*6&&S.length<
P;M++){let F=3+Math.floor(s()*(i-6-2));if(y(F-2,F+2+1)){for(let z=F;z<F+2;z++)u(z,g,0),u(z,g+1,0);S.push({c0:F,c1:F+2-1}),x(F-2,F+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let M=0,_=0;M<P*6&&_<P;M++){
let F=2+Math.floor(s()*2),z=3+Math.floor(s()*(i-6-2*F));if(y(z-1,z+2*F)){for(let I=0;I<F;I++)for(let W=0;W<=I;W++)u(z+I,g-1-W,8),u(z+2*F-1-I,g-1-W,8);x(z-1,z+2*F),_++}}}if(l>=18){let P=Math.floor(i/30);
for(let M=0,_=0;M<P*8&&_<P;M++){let F=4+Math.floor(s()*Math.min(6,l/4)),z=4+Math.floor(s()*(i-9)),I=y(z-1,z+2);for(let W=1;W<=F+2&&I;W++)for(let $=z-1;$<=z+2;$++)(!f($,g-W)||p($,g-W)!==0)&&(I=!1);if(I){
for(let W=1;W<=F;W++)u(z,g-W,8),u(z+1,g-W,8);u(z-1,g-F,5),u(z+2,g-F,5),x(z-1,z+2),_++}}}let v=[],k=o((P,M,_=3)=>{for(let F=0;F<=_;F++)if(p(P,M+F)!==0&&F>0)return!1;return p(P,M)===0},"clear");{let P=[];
for(let M=g-3;M>=1;M-=3)P.push(M);P[P.length-1]>1&&P.push(1),P.forEach((M,_)=>{let F=_===P.length-1,z=(_%2?0:3)+Math.floor(s()*2),I="";for(;z<i;){let W=F?3+Math.floor(s()*3):3+Math.floor(s()*2),$=[];for(let J=z;J<
Math.min(i,z+W);J++)$.push(J);let Y=o(J=>p(J,M-1)===0&&(M<2||p(J,M-2)===0),"head"),ae=$.filter(J=>f(J,M)&&p(J,M)===0&&Y(J)&&k(J,M,2)),Q=$.filter(J=>f(J,M)&&p(J,M)===0&&Y(J)&&k(J,M,2)),H=s();(F||_===0)&&
(H=0);let le=H<.52?"ledge":H<.84?"brick":"qline";le===I&&le!=="ledge"&&(le="ledge"),le==="island"&&(M>g-4||Q.length<3||Q.some(J=>!f(J,M+1)||p(J,M+1)!==0))&&(le="ledge"),(le==="brick"||le==="qline")&&Q.
length<3&&(le="ledge");let ne=!1;if(le==="ledge")for(let J of ae)u(J,M,5),ne=!0;else if(le==="brick"){for(let ue of Q)u(ue,M,3);let J=Q[1+Math.floor(s()*(Q.length-2))];u(J,M,4),ne=!0}else if(le==="isl\
and"){for(let J of Q)u(J,M,1),u(J,M+1,2);ne=!0}else{for(let J=0;J<Q.length;J+=2)u(Q[J],M,4);ne=!0}ne&&(I=le),z+=W+(ne?2+Math.floor(s()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let P of[1,-1]){let M=Math.
max(4,Math.floor(i/4)),_=[];for(let I=3;I<g-3;I++)for(let W=0;W<M;W++){let $=P>0?i-1-W:W;(p($,I)===5||p($,I)===3)&&p($,I-1)===0&&p($-P,I-1)===0&&f($,I-1)&&_.push([$,I])}if(!_.length)continue;let[F,z]=_[Math.
floor(s()*_.length)];u(F,z-1,7),E.push({c:F,r:z-1,x:F*24,y:h(z-1),timer:100+Math.floor(s()*200),dir:-P})}let K=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(p(P,g)===1&&p(P,g-1)===0&&p(P+1,g-1)===0){K={x:P*
24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let P of S){let M=g-3,_=P.c0*24-40,F=(P.c1+1)*24-8+48;for(let z=Math.floor(_/24)-1;z<=Math.ceil(F/24);z++)for(let I of[M,M-1])p(z,I)===5&&u(z,I,0);for(let z=Math.
floor(_/24)-2;z<=Math.ceil(F/24)+1;z++)for(let I of[M-2,M-3])(p(z,I)===3||p(z,I)===4)&&u(z,I,5)}let C=[],B=[];for(let P=0;P<l;P++){let M=0;for(;M<i;){let _=p(M,P);if(_===1||_===2||_===3||_===6||_===7||
_===8){let F=M;for(;F+1<i&&[1,2,3,6,7,8].includes(p(F+1,P));)F++;C.push({x:M*24,y:h(P),w:(F-M+1)*24,h:24,kind:"tile"}),M=F+1}else if(_===4){let F={c:M,r:P,x:M*24,y:h(P),active:!0,bump:0,reset:0};v.push(
F),C.push({x:F.x,y:F.y,w:24,h:24,kind:"block",ref:F}),M++}else if(_===5){let F=M;for(;F+1<i&&p(F+1,P)===5;)F++;B.push({x:M*24,y:h(P),w:(F-M+1)*24,h:8,kind:"ledge"}),M=F+1}else M++}}let R=[];for(let P of S){
let M=h(g-3);if(M<48)continue;let _=P.c0*24-40,F=(P.c1+1)*24-8,z={x:_,y:M,w:48,h:8,x0:_,x1:F,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};R.push(z),B.push(z)}let j={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:p,solids:C,oneways:B,surfaces:[],edges:new Map,blocks:v,pipes:A,pits:S,movers:R,cannons:E,flag:K,rng:s,groundY:h(g)};ww(j),Ew(j),Nw(j),j.steps=Bw(j,f),Mw(j,s),j.decos=[];for(let P=0;P<i;P++){if(p(P,
g)!==1||p(P,g-1)!==0)continue;let M=s();M<.22?j.decos.push({type:"bush",x:P*24,y:j.groundY}):M<.36?j.decos.push({type:"flower",x:P*24+4,y:j.groundY,ph:Math.floor(s()*60)}):M<.42&&j.decos.push({type:"t\
ree",x:P*24,y:j.groundY})}return j}o(Pw,"buildLevel");var Tw={pickGoal(e){let t=this.L,n=this.girl,r=Jo(t,e.id),s=[],i=o((h,f,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=f&&x.y-f<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=Gt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&gt(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!gt(l,x))&&!!Vo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Iu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Iu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Vo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Vo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=br(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Jo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Vo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=br(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Jo(t,c.id),e.pathsFrom=c.id);let h=Rw(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let x=br(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=br(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Gt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&gt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)gt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var qK=[-1,1],$K=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],HK={bug:[20,15],spiny:[20,14],blob:[18,13]},_w={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Gt(t,s,!1);if(c.wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Gt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=HK[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Gt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;vw(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),gt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!gt(c,d)||Math.abs(c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};gt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let s=!1;for(let i of this.bullets)i.x+=i.vx,gt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of qK)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of $K)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Iw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Rc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Iw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Iw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var YK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Du=YK.map(e=>[...e].reverse().join("")),QK=22,Mc=12,Pc=15,Ou=o(([e,t])=>[QK-1-e,t],"ngM"),Gu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Ou),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Ou),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Ou)},Dw=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],VK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Lw(){return Array.from({length:40},()=>Array(30).fill("."))}o(Lw,"ngGrid");function xr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(xr,"ngPut");function ca(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&xr(e,n+l,r+i,s[l])})}o(ca,"ngStamp");function Lu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;xr(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Lu,"ngLine");function da(e,t,n,r,s,i){
Lu(e,t,n,r,s,i),Lu(e,t+1,n,r+1,s,i)}o(da,"ngThick");var Tc=o(e=>e*Math.PI/180,"ngRad");function Ow(e,t,n,r,s,i){let l=e+Math.sin(Tc(n))*s,c=t+Math.cos(Tc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Tc(
d))*i,ey:c+Math.cos(Tc(d))*i}}o(Ow,"ngLimb");function Fw(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Fw,"ngOutline");function _c(e,t,n=()=>!0){let r=Lw();t(r),Fw(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(_c,"n\
gLayer");var Xo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Gw(e){let t=Lw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(C=>{let[B,R]=e.legs[C];return{k:C,...Ow(n+(C==="f"?1:-2),i,B,-R,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,p=i-2,u=p-Dw.length,h=u+1,f=n-Mc+d,g=u-Du.length+1+(e.lag||0),b=o(C=>{let B=n+d+(C==="\
f"?Xo.dx:-Xo.dx),[R,j]=e.arms[C];return{sx:B,...Ow(B,h+1,R,j,Xo.upper,Xo.fore)}},"arm"),x=o((C,B)=>{let R=Xo.thick?da:Lu,j=Xo.ink||"W";R(C,B.sx,h+1,B.kx,B.ky,j),R(C,B.kx,B.ky,B.ex,B.ey,j),Xo.hand&&xr(
C,B.ex,B.ey+1,"W")},"drawArm"),y=o((C,B,R)=>{let j=Math.round(B.ex),P=Math.round(B.ey)+1;for(let M=-1;M<=(R?2:1);M++)xr(C,j+M,P,"K");xr(C,j,P-1,"K"),xr(C,j+1,P-1,"K")},"shoe"),A=Du.slice(Pc),w=A.map(C=>C.
slice(0,Mc-1)),S=A.map(C=>".".repeat(Mc-1)+C.slice(Mc-1));ca(t,w,f,g+Pc);let v=b("b");_c(t,C=>x(C,v));let k=l[0];_c(t,C=>{da(C,n-2,i,k.kx,k.ky,"W"),da(C,k.kx,k.ky,k.ex,k.ey,"W")}),y(t,k,!1),ca(t,VK[e.
skirt||"still"],n-6,p),ca(t,Dw,n-5+d,u);let E=l[1];if(_c(t,C=>{da(C,n+1,i+1,E.kx,E.ky,"W"),da(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,B,R)=>!(R==="K"&&B<i+1)),y(t,E,!0),ca(t,Du.slice(0,Pc),f,g),ca(t,S,f,g+Pc),
e.blink)for(let[C,B]of Gu.open)xr(t,f+C,g+B,"W");if(e.eyes==="x"){for(let[C,B]of Gu.hurtW)xr(t,f+C,g+B,"W");for(let[C,B]of Gu.hurtK)xr(t,f+C,g+B,"K")}let K=b("f");return _c(t,C=>x(C,K)),Fw(t),t.map(C=>C.
join(""))}o(Gw,"ngDraw");var JK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function zw(){let e={};for(let[t,n]of Object.entries(JK))e[t]=Array.isArray(n)?n.
map(Gw):Gw(n);return e}o(zw,"ngFrames");var jw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Uw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Ww=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Fu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],qw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],$w=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],zu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Hw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Yw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Qw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Vw=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Jw=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Xw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Zw=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function vr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(vr,"canvas");function wr(e,t){let n=vr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(wr,"sprite");function XK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(XK,"outlined");function yr(e,t){let n=wr(e,t);return[n,ev(n)]}o(yr,"pair");function ev(e){let t=vr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(ev,"flipped");var ZK=zw();function tv(e){let t=Rc[e],n=o((i,l)=>{let c=i[0].length+2,d=wr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
XK(d,t.girlLine),[d,ev(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(ZK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Yw.map(i=>yr(i,t.bug)),bugFlat:yr(Qw,t.bug),spiny:Vw.map(i=>yr(i,t.spiny)),blob:Jw.map(i=>yr(i,t.blob)),blobFlat:yr(Xw,t.blob),bat:Zw.map(i=>yr(i,t.bat)),bullet:yr(Uw,t.bullet),cannon:yr(
qw,t.cannon),coin:jw.map(i=>wr(i,t.coin)),coinHud:wr($w,t.coin),wing:yr(Ww,t.wing),heart:wr(zu,{K:t.hud[0],R:t.hud[2]}),heartOff:wr(zu,{K:t.hud[0],R:t.hud[4]}),spark:Hw.map(i=>wr(i,{W:t.spark})),q:wr(
Fu,{K:t.block[3]}),qHi:wr(Fu,{K:t.block[2]})}}o(tv,"makeSprites");var eN={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},tN={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},pa=new Map;function nv(e,t){return pa.has(e)||(pa.size>300&&pa.clear(),pa.set(e,t())),
pa.get(e)}o(nv,"remember");function Ic(e,t){return nv(`t|${e}|${t}`,()=>{let n=vr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(eN[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Ic,"pixelText");function rv(e,t){return nv(`s|${e}|${t}`,()=>{let n=vr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=tN[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(rv,"smal\
lText");function ov(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Ic("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Ic("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Ic("DEMO PLAY",n.hud[3]),u=Ic("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(ov,"drawHud");var nN=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),rN=[[3,3],[20,3],[3,20],[20,20]],oN=[[4,4],[19,4],[4,19],[19,19]],sN=[0,0,1,2,3],iN=[-6,-2,2,6],aN=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],sv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Rc[e],this.spr=tv(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=vr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-
u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=vr(n,r),i=s.getContext("2d");{let f=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(nN);for(let x=0;x<r;x++){let y=x/r*f,A=Math.min(
f-1,Math.floor(y)),w=y-A;for(let S=0;S<n;S++){let v=A;A<f-1&&w>.78&&(v=(S+x)%2===0?A+1:A),A<f-1&&w>.9&&(v=A+1-((S+x*3)%4===0?1:0));let k=(x*n+S)*4,E=b[v];g.data[k]=E[0],g.data[k+1]=E[1],g.data[k+2]=E[2],
g.data[k+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let w=-9;w<=9;w++)w*w+A*A<=81&&(w+4)**2+(A-2)**2>40&&i.fillRect(x+w,y+A,1,1)}}this.stars=[];let l=[];if(t.stars){let f=Math.round(n*r/1500);for(let g=0;g<
f;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((f,g,b,x,y,A)=>{i.fillStyle=A;for(let w=0;w<n;w++){let S=Math.round(g+f*(.5+.5*Math.sin(w*b+y))+f*.35*Math.sin(w*x+y*2));i.fillRect(w,c-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let f=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:f,i.fillRect(
g.x,g.y,1,1)}let p=this.tiles=vr(n,r),u=p.getContext("2d"),h=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(u,f.x,f.y);for(let f=0;f<
e.rows;f++)for(let g=0;g<e.cols;g++){let b=e.at(g,f),x=g*24,y=e.oy+f*24;b===1?this.drawGround(u,x,y,!h(e.at(g,f-1)),e.at(g-1,f)===0,e.at(g+1,f)===0):b===2?this.drawDirt(u,x,y,e.at(g-1,f)===0,e.at(g+1,
f)===0,f<e.gTop&&e.at(g,f+1)===0):b===3?this.drawBrick(u,x,y):b===5?this.drawLedge(u,x,y,e.at(g-1,f)!==5,e.at(g+1,f)!==5):b===8&&this.drawStone(u,x,y)}for(let f of e.pipes)this.drawPipe(u,f.x,f.y,f.h);
for(let f of e.cannons)this.drawCannon(u,f.x,f.y,f.dir);e.flag&&this.drawPole(u,e.flag);for(let f of e.decos)f.type==="bush"&&this.drawBush(u,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,p=d<48;e.fillStyle=p?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),p&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let p=0;p<24;p++){let u=Math.round(Math.sin(s*.12-p*.5)*1.5*(p/18));this.px(e,p<1?n.hud[0]:n.block[0],c+p,d+u,1,18-Math.floor(p/2)),this.px(e,n.hud[0],
c+p,d+u+18-Math.floor(p/2),1,1),this.px(e,n.hud[0],c+p,d+u-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[u,h]of rN)
this.px(e,n.block[3],c.x+u,d+h,1,1);let p=(s>>4)%6===0;e.drawImage(p?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[p,u]of oN)this.px(e,n.used[1],
c.x+p,d+u,2,2)}}for(let c of t.pits){let d=c.c0*24,p=(c.c1-c.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],d,u,p,this.H-u);for(let h=0;h<p;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,u,1,1);for(let h=0;h<
p;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,u+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=sN[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let p=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(p)-6),Math.round(l.y-10-22*Math.sin(p)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,p;this.arriving?p=d.cheer[s>>4&1]:l.stun>0?p=d.hurt:l.ground?l.cheerT>0?p=d.cheer[l.cheerT>>3&1]:l.landT>0?p=d.land:l.skidT>0&&l.vx!==0?p=d.skid:
l.vx!==0?p=d.run[Math.floor((l.dist||0)/3)%8]:p=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:p=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let u=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(p=d.jumpTop);let h=p[u>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(rv(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of iN)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||ov(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,
r,s,i)},drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of aN)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,s.ledge[2],t+i,n+4,2,2)}};var ua=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Kc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Pw(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Jo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let i=s.x+s.vx;(i<s.x0||i>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(Gt(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let i=this.parts[s];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(ua.prototype,Tw,_w,sv);var iv={id:"platformer",css:[yw],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Aw({host:e,canvasEl:r,
makeWorld:o(i=>new ua(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Dc=[iv];var av=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var lv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var cv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${V};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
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
b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${V};letter-spacing:.12em;margin-top:4px;white-space:normal}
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${We};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${V};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${We};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${V};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${We};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1 ${V};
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var dv=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:\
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

top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primary);cursor:pointer;font:700 18px/.9 ${We};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-a\
ccent)}
.cs-brand:hover span{text-decoration:underline;text-underline-offset:4px}.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-strok\
e-secondary);
display:inline-flex;min-width:0;overflow-x:auto;scrollbar-width:none}.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;disp\
lay:inline-flex;
font:700 10.5px/1 ${V};gap:7px;letter-spacing:.12em;padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg butto\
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
.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:inline-flex;font:400 11px/1 ${V};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:\
var(--ui-text-quaternary);
display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{background:var(--ui-green)}.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background\
:var(--ui-accent)}
.cs-tag{font:700 9.5px/1 ${V};letter-spacing:.1em;padding:4px 6px;text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui-\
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
solid transparent;color:var(--ui-text-tertiary);cursor:pointer;font:700 10.5px/1 ${V};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}\

.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var pv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${V};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${V};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${V}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${V};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${V};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${V};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Oc="",ju=new WeakMap,uv="hermretro-page-style";function lN(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Ac,dv,pv,cv,lv,...Dc.flatMap(n=>n.css??[]),...e.flatMap(
t),av].join("")}o(lN,"composeStyles");function mv(e){Oc=lN(e)}o(mv,"installPageStyles");function Gc(){return me(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=ju.get(e);if(!t){let n=e.
getElementById(uv);n||(n=e.createElement("style"),n.id=uv,e.head.appendChild(n)),t={count:0,node:n},ju.set(e,t)}return t.node.textContent!==Oc&&(t.node.textContent=Oc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),ju.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Oc}):null}o(Gc,"PageStyle");var fv=he(!0),kr=he(0),ma=he({}),Lc=he({}),ei=new Map,Fc=new Set,Uu=o(e=>`side:${e}`,"sideSurface"),hv=o(e=>`${q}.emulator.${e}`,"sideKey");var zc=o((e,t)=>Lc.set({...Lc.get(),[e]:t}),"wait");function jc(e,t){if(!t||typeof G.openWorkspace!="function")return!1;let n=hv(t.id),r=Uu(t.id),s=document.documentElement.dataset.shell==="portal";s?
zc(t.id,!0):Ct(r);try{let i=G.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(dN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{ei.delete(t.id),zc(t.id,!1),rn(r)},"onClose")});return ei.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return zc(t.id,!1),rn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(jc,"openSideEmulator");function cN(e){let[t,n]=N(typeof ResizeObserver!=
"function");return D(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(cN,"useOnScreen");function dN({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===wt,i=Uu(r),l=ie(Tt),c=ie(kr),[d]=N(()=>typeof G.
paneVisibility=="function"?G.paneVisibility(n):fv),p=L(null),u=cN(p),h=ie(d)!==!1&&u,f=!!ie(Lc)[r],g=l===i,b=g&&h&&!s;D(()=>{h&&(f||l===null)&&(zc(r,!1),Ct(i))},[l,h,f]),D(()=>()=>rn(i),[]);let x=ve({
queryKey:[q,"gameBuildStatus","side",r],queryFn:o(()=>Sc(Et,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=L({checking:b,tick:c}),A=x.data?.code==="NO_GAME";D(()=>is("game\
s.removed",H=>H?.id===r&&void x.refetch?.()),[r]),D(()=>{A&&!x.isError&&!x.isFetching&&ei.get(r)?.()},[A,x.isError,x.isFetching]),D(()=>{let H=y.current;y.current={checking:b,tick:c},b&&(!H.checking||
c!==H.tick)&&x.refetch?.({cancelRefetch:H.checking})},[b,c]);let w=s?bo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,v]=N(0),[k,E]=N(null),[K,C]=N(!1),B=ie(ma)[r]??null,R=L(B?.seq??
0),[j,P]=N(null);D(()=>{let H=B?.seq??0;H!==R.current&&(R.current=H,E(null),v(le=>le+1))},[B?.seq]);let M=B?.note&&j!==B.seq?B.note:null,{player:_,opened:F}=qs({scope:"side",id:r,reload:S,game:x.data?.
game,queryFn:o(async()=>(await Ut(pn,{id:r},3e4)).data,"queryFn"),enabled:g}),z=L(null),I=L(null),W=x.isError?null:Ws(x.data?.game,_.data),$=!!(g&&W&&k!==W),Y=g&&_.data?.url?`${F}:${_.data.url}`:null,
ae=Mn({ctx:e,frameKey:Y,frameRef:z,onAnnotate:o(H=>nc(e,w,H),"onAnnotate"),scopeRef:p,visible:g&&h}),Q=!!x.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:p,children:[a(Gc,{},"style"),...g?[a(Ec,{capturesOpen:K,ctx:e,focused:ae.focused,game:w,hardwareOn:Q,onAsk:o(()=>rc(e,w,ae.snap),"onAsk"),onFull:o(()=>{I.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:o(()=>C(H=>!H),"onToggleCaptures"),player:_},"bar"),M?m("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:M}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>P(B.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Ln,{game:w,onRefresh:o(()=>v(H=>H+1),"onRefresh"),player:_,refreshing:_.isFetching},"notice"),a(Fn,{ctx:e,frameKey:Y,frameRef:z,game:w,player:_,ready:ae.frame.ready,stageRef:I,visible:!0,
over:a(Cc,{game:w,onLater:o(()=>E(W),"onLater"),onReload:o(()=>v(H=>H+1),"onReload"),rebuilt:$},"over")},"player")]:[a(no,{onBring:o(()=>Ct(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(dN,
"SideEmulator");function gv({ctx:e,game:t,canMovePlayer:n}){let r=typeof G.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(U,{onClick:o(()=>{n()&&jc(e,t)&&document.documentElement.dataset.shell==="portal"&&ds("page",()=>G.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(gv,"SideEmulatorRow");function pN(e){let t=e?.name==="tool_call"?hn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ei||e.error)return null;let n=_n(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(pN,"presentedGame");function bv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Fc.has(p))return!1;Fc.add(p);let u=ma.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return ma.set(
{...u,[t]:f}),Qn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),kr.set(kr.get()+1),i||ap()===t?!1:jc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(bv,"presentGame");
var uN=Cn();function xv(e){let t=uN(e,()=>{Fc.clear();for(let l of[...ei.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof G.onEvent=="function"?G.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?hn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Bh.has(p))kr.set(kr.get()+1);else if(p===Ei){let u=pN(c);u&&bv(e,u,{fromBuild:u.buildConversation===!0||Ni(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;kr.set(kr.get()+1);let p,u=s;try{p=(await Ut(Ra,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of f)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ni(b.sessionId)||Ni(b.conversationId);bv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(xv,"watchBuilds");function yv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Ye(ro);return[a(Ec,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Ln,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(yv,"Emulator");function wv({shell:e}){let{player:t}=e;return a(Cc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(wv,"EmulatorOverPlayer");var vv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${V};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${V};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function mN({shell:e,canMovePlayer:t}){return a(gv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(mN,"BelowPlayer");function fN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(fN,"EmulatorBadge");var kv={id:"emulator",label:"Emulator",Page:yv,Badge:fN,pad:"flush",BelowPlayer:mN,OverPlayer:wv,css:[vv],register:xv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ha={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},uo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Zo(e){if(!uo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Zo,"d\
uration");var ga=o(e=>uo(e)?`$${e.toFixed(2)}`:"—","usd"),At=o(e=>uo(e)?e.toLocaleString("en-US"):"—","count");function Uc(e){return uo(e)?e<1e4?At(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Uc,"compact");function Lt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Lt,"batchTitle");var qu={gbdk:"GBDK",gbstudio:"GB Studio"},qn=o(e=>uo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Zo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ga},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:At},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:At},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:At}],fa=o((e,t)=>uo(e.of(t))?e.of(t):null,"reported"),Wu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Wc=o(e=>Wu(e)===0,"isRanked");
function $u(e,t){let n=t.filter(r=>Wc(r)&&fa(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o($u,"best");function Av(e,t,n){let r=Math.max(0,...n.map(i=>fa(e,i)??0)),s=fa(e,t);
return s===null||r===0?0:s/r}o(Av,"share");function Sv(e,t,n){let r=o(s=>fa(t,s),"value");return[...e].sort((s,i)=>Wu(s)-Wu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(Sv,"boardOrder");
var Ev=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:uo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Cv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>fa(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(Cv,"totals");var hN=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],Kv=o(e=>hN.map(({label:t,metric:n})=>({label:t,run:$u(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Nv(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(uo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Nv,"toolRows");function Hu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ha.stopped:
`${t} of ${e.runs.length} finished`}}o(Hu,"batchState");function qc({batch:e}){let{state:t,told:n}=Hu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(qc,"BatchState");function Yu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ve({enabled:s,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Gm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Yu,"useCover");function $c(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>ht(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o($c,"run\
Labels");function ti({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Yu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Zt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?ha[r.state]:"No game"})}o(ti,"RunCart");function ni({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(an,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(ni,"RunName");var Hc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ha[e.state]??e.state}),"RunState");function Yc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Yu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=ht(r.model);return a(
Zt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Yc,"StripCart");function Bv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=Es(),d=Lt(n),p=qn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Yc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(qc,{batch:n})]})}o(Bv,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function Qc({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Dm,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(ct,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(dt,{children:[a(it,{children:a(at,{children:`Delete ${i.title}?`})}),a(jt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Qc,"useDeleteBatches");var gN=8;function Rv({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),f=Qc({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;f.ask(u,x?Lt(x):`${u.length} batches`)},"askDelete"),b=d?[a(U,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>gN,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(Bv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),f.dialog]})}o(
Rv,"AllBatches");var bN=5,Mv=212,xN=40,yN=6,wN=o(e=>Math.max(0,Math.min(yN,Math.floor((e+xN)/Mv)-1)),"stacksThatFit");function vN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=Es(),l=Lt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,bN).map(c=>a(Yc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${qn(n)}, ${Hu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(qc,{batch:n})]})]})}o(vN,"BatchStack");function Pv({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=L(null),[l,c]=N(5*Mv);return D(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Nt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,wN(l)).map(d=>a(vN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Pv,"BatchShelf");var Qu="benchmark",kN=2e4,AN=3e3,Tv=o(e=>Ct(Qu,e),"takePlayer"),ba=o(({onClick:e})=>m(U,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function _v({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ie(Tt)===Qu,[d,p]=N(0),[u,h]=N(null),f=L(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};D(()=>()=>rn(Qu),[]);
let b=L(c);D(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=N({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};D(()=>{let C=c;return C&&t.call(Um,{store:n,batch:r.id,run:s.folder}).then(B=>({data:B?.
ok?B:{error:B?.error||"This game could not be played."}}),B=>({isError:!0,error:B})).then(B=>C&&y({attempt:d,...B})),()=>{C=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,v=Mn({ctx:e,frameKey:w,
frameRef:f,visible:c}).frame.ready,k=o(()=>p(C=>C+1),"again"),E=L({heard:!1,wait:null});D(()=>{let C=E.current={heard:!1,wait:null},B=o(R=>{f.current&&R.source===f.current.contentWindow&&R.data?.cs===
_t.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",B),()=>{window.removeEventListener("message",B),clearTimeout(C.wait)}},[w]);let K=o(()=>{let C=E.current,B=o(()=>{C.heard||
h(w),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?B():C.wait=setTimeout(B,AN)},"onLoad");return D(()=>{if(!w||v)return;let C=setTimeout(()=>h(w),kN);return()=>clearTimeout(C)},[w,v]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Ln,{game:g,onRefresh:k,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ba,{onClick:k})]})}):a(Fn,{ctx:e,frameKey:w,frameRef:f,game:g,onLoad:K,player:A,ready:v,visible:!0})]})}o(_v,"PlayView");var SN=[1,2,3,4,5];function Vc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask($m,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:SN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Vc,"Stars");var Iv=o(e=>e.stopPropagation(),"keep"),EN={key:"time",down:!1};function CN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Av(e,t,n)*100)}%`}})})]})}o(CN,"Measure");function KN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(KN,"Head");function NN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Iv,role:"cell",children:!i&&r.result?a(Vc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Iv,role:"cell",children:r.game?.playable?a(ba,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(NN,"After");function Dv({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=EN,onSort:p,onRun:u,onPlay:h,refresh:f,reread:g}){let b=Wt.
find(w=>w.key===d.key),x=c?r:Sv(r,b,d.down),y=new Map(Wt.map(w=>[w.key,c?null:$u(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(KN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,S)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Wc(w)?S+1:""}),a("span",{role:"cell",children:a(ti,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(ni,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Hc,{run:w})]}),...Wt.map(v=>a(CN,{metric:v,off:!c&&!Wc(w),run:w,runs:r,top:y.get(v.key)===w},v.key)),a(NN,{batch:n,label:s.get(w.folder),onPlay:h,refresh:f,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(Dv,"Board");var Ov="Other",Gv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],BN=o(e=>Gv.find(([,t])=>t.test(e))?.[0]??Ov,"kindOf"),RN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Lv(e){let t=Nv(e);return[...Gv.map(([n])=>n),Ov].map(n=>({name:n,tools:t.
filter(r=>BN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>RN(n.tools.map(i=>i.counts[s])))}))}o(Lv,"toolKinds");var MN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function PN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:MN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(PN,"kindRows");function Fv({runs:e,labels:t,open:n=[],onOpen:r}){let s=Lv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>PN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Fv,"ToolTable");function TN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=Kv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(ti,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(TN,"Verdicts");
function _N({batch:e,runs:t}){let n=Cv(t),r=e.effort?Qr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Zo(n.seconds)],["Cost",
ga(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(_N,"Asked");function zv({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:g,refresh:b,reread:x,again:y}){let A=qt(
{call:t.call,store:n,reread:x}),w=Qc({target:t,store:n,reread:x,onDeleted:h}),S=A.busy||w.busy,v=A.problem||w.problem,k=r.state==="running",E=gn(k),{runs:K}=r,C=K.filter(M=>!["waiting","running"].includes(
M.state)).length,B=k?K.map(M=>Ev(M,E)):K,R=o(async()=>{await A.ask(Ym,{batch:r.id}),b()},"stop"),j=o(async()=>{let M=await A.ask(Lm,{batch:r.id});M&&await en(e,M.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=o(async()=>{let M=await A.ask(Ba,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:K.
map(({provider:_,model:F})=>({provider:_,model:F})),effort:r.effort,turns:r.turns});M?y.started(M.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Lt(
r)}),a("span",{className:"cs-bm-note",children:qn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:k?`Running · ${Math.min(C+1,K.length)}\
 of ${K.length}`:r.state}),k?a(U,{disabled:S,onClick:R,size:"sm",variant:"outline",children:"Stop"}):null,k?null:a(U,{disabled:S,onClick:j,size:"sm",variant:"outline",children:"Export"}),k?null:a(U,{disabled:S,
onClick:o(()=>w.ask([r.id],Lt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),k?null:a(U,{disabled:S||y.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(_N,{batch:r,
runs:B})]}),v?a("p",{className:"cs-bm-note",role:"alert",children:v}):null,k?null:a(TN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Dv,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(M=>p(
{sort:M}),"onSort"),refresh:b,reread:x,running:k,runs:B,sort:c.sort,store:n,target:t}),k?null:a(Fv,{labels:s,onOpen:o(M=>p({open:M}),"onOpen"),open:c.open,runs:K}),w.dialog]})}o(zv,"BatchView");var IN="custom";function Jc(e){let t=ve({...Wa(je(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return de(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==IN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Jc,"useCatalog");var Uv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Wv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function DN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
Uv(l.map(c.of).filter(Wv))])),rating:Uv(i.map(c=>c.rating).filter(Wv))}})}o(DN,"modelRows");var ON=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function qv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ve({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Om,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=de(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=de(()=>DN(c??[]),[c]),p=de(()=>$c([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Lt(f)}),a("span",{className:"cs-bm-note",children:qn(f)}),a("span",{className:"cs-bm-note",children:qu[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Wt.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(ni,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:qu[f.kind]},"kind")]})}),a("td",{children:`${At(f.finished)} of ${At(
f.runs)}`}),...Wt.map(g=>a("td",{className:ON(d.filter(b=>b.kind===f.kind),g.key)===f?"best":"",children:f.values[g.key]===null?"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(et,{quiet:!0,children:"Reading the batches…"},"wait")]}o(qv,"CompareVie\
w");var $v=o((e,t)=>e.map((n,r)=>a(ln,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Hv({items:e,running:t}){let n=ur(e);return n.flatMap((r,s)=>{let i=Hi(r,null),l=t&&
s===n.length-1;return[...$v(i.intro,`i${r.key}`),i.entries.length||l?a(Zi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...$v(i.outro,`o${r.key}`)]})}o(Hv,"SimpleChat");var GN=6,LN=600,FN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Vu=o(e=>e<10?`${e.toFixed(1)} s`:Zo(e),"stepSeconds");function zN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(zN,"sentCode");function jN(e){let t=_n(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(jN,"returnedCode");function UN(e){let t=e.split(FN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(UN,"colored");function Yv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,GN).join(`
`).slice(0,LN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?UN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Yv,"Clamped");var Qv=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Vv=Kr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},f=zN(e,h.args),g=de(()=>typeof h.returned=="string"&&h.returned?jN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(Ss,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Vu(d)}`}):null,g?a("span",{children:`returned ${Uc(r??n.length)} characters`}):null]}),a(Qv,
{label:"Sent",children:f?a(Yv,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Qv,{label:"Returned",children:a(Yv,{bad:l==="failed",code:g,more:b})}):null]})});var WN=[];function qN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(qo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(jo,{assets:WN,named:!0,tool:e}),a(Vv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(qN,"stepView");function $N(e){return a(qo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Vu(e.took)}`}):null]})},`call${e.number}`)}o($N,"callView");function HN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>qN(s,n,r)):e.kind==="call"?$N(e):e.kind==="thought"||e.
kind==="assistant"?a(qo,{at:e.at,since:n,children:a(cc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(HN,"itemView");function Jv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>HN(s,i,n,r))})})}o(Jv,"TechnicalChat");var YN=2e3,QN=200,VN=32e3,JN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function XN(e){let{message:t,notLoaded:n}=ye(e);return n||e?.code===4007||JN.test(t.trim())}o(XN,"ref\
used");function ZN(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,D(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:QN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),f=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(XN(x)){l(!0);return}f+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(YN*2**f,VN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(ZN,"useChatRows");var Xv=[["s\
imple","Simple"],["technical","Technical"]],eB=Xv.map(([e])=>e);function Zv({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=ZN(e,t,n),d=de(()=>sr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=N("simple"),f=L(null),g=L(!0);return me(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Xv.map(([b,x],y)=>a("button",{...Ui(eB,u,y,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Hv,{items:d,running:n}):a(Jv,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Zv,"LiveChat");async function tB(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(bd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(tB,"readStored");function e1({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let i=de(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>tB(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=de(()=>c?sr(c.messages,!1,null,!0,!0):null,[c]),p=Me(async u=>{let h=await s.current(bd,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:hn(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(e1,"useStoredChat");function nB(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(nB,"clockAt");var rB=o(e=>Dt({name:e})[1],"words");function t1({target:e,store:t,batch:n,run:r}){let s=ve({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Jm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(t1,"useTimeline");function n1({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:nB(t.at)}),a("span",{children:rB(t.tool)}),t.calls>1?a("small",{children:`×${At(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${At(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${At(e.more)} more`}):null]}):null}o(n1,"Timeline");var oB=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],r1=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),At(n)]),"byUse"),es=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Ju({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Ju,"List");function sB({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(es,{label:"Time",value:Zo(t)}),a(es,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ga(e.cost?.usd)}),a(es,{label:"Model calls",value:At(e.calls)}),a(es,{label:"Tool calls",value:At(e.tool_calls)}),a(es,{bad:e.tool_errors>0,label:"Mistakes",value:At(e.tool_errors)}),a(es,
{label:"Builds",value:At(e.builds)}),e.kind?a(es,{label:"Made with",value:xp[e.kind]}):null]})}o(sB,"Facts");function o1({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=je(),f=qt({call:e.call,store:t,reread:u}),g=t1({target:e,store:t,batch:n.id,run:r}),b=e1({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,w=gn(y),S=o(
async()=>{await f.ask(Fm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[q,"games"]}),p())},"keep"),v=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,k=r1(A?.tools),
E=r1(g?.errors),K=a(n1,{data:g}),C=[r.game?.playable?a(ba,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:f.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>In(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Lt(n)} · ${qn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(ti,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(ni,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Hc,{run:r}),x?a(Vc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),A?a(sB,{numbers:A,seconds:v}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Zv,{
fallback:K,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):K,m("aside",{className:"cs-bm-side",children:[A?a(Ju,{label:"Tokens",rows:oB.map(([B,R])=>[B,Uc(A.tokens?.[R])])}):
null,k.length?a(Ju,{label:"Tools",rows:k}):null,E.length?a(Ju,{label:"Mistakes",rows:E}):null]})]})]})}o(o1,"RunView");var iB=600,aB=new Set(["STORE_CHANGED","FLAG_OFF"]),xa={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},s1=o(e=>Object.keys(xa).find(t=>xa[t].fields.includes(e)),"groupOf"),lB={prompt:null,text:"",models:[],
effort:"high"},Xu=new Map;function cB(e,t){let n=new Set,r=new Set,s={...lB,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(k=>k())},"show"),w=o(k=>{let E=JSON.stringify(s.models);for(let[K,{fields:C}]of Object.entries(xa))r.has(K)||(s={...s,...Object.fromEntries(C.filter(B=>B in k).
map(B=>[B,k[B]]))});g+=JSON.stringify(s.models)===E?0:1},"refresh");async function S(){if(u){h=!0;return}if(p||!c||!r.size)return;let k=[...r],E=Object.fromEntries(k.flatMap(B=>xa[B].fields.map(R=>[R,
s[R]]))),K=[];r.clear(),u=!0,h=!1;try{let B=await c(Vm,{store:e,...E});if(B?.ok){i=null,K=k.filter(j=>!xa[j].kept(B.setup,E));let R=g;w(Object.fromEntries(Object.entries(B.setup).filter(([j])=>!k.includes(
s1(j))))),b=g===R?b:Date.now()}else K=k,aB.has(B?.code)?(p=!0,d()):i=B?.error||"The benchmark could not be saved.";A()}catch{K=k}finally{u=!1,x=Date.now()}let C=r.size>0||h;K.forEach(B=>r.add(B)),C&&S()}
o(S,"send");let v=o(()=>{clearTimeout(y),y=setTimeout(()=>{S()},iB)},"later");return{get:o(()=>l,"get"),listen:o(k=>(n.add(k),()=>n.delete(k)),"listen"),change:o(k=>{f+="prompt"in k?1:0,Object.keys(k).
forEach(E=>r.add(s1(E))),s={...s,...k},A(),v()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(y),S()},"flush"),reach:o((k,E)=>{c=k,d=E},"reach"),answered:o((k,E)=>{p=!1,!u&&E>x&&(w(k),
A()),r.size&&v()},"answered")}}o(cB,"makeDraft");function i1(e,t){let n=JSON.stringify([e,t.store]);return Xu.has(n)||Xu.set(n,cB(t.store,t.setup)),Xu.get(n)}o(i1,"draftFor");function ya({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
O,{name:"check",size:13}):null},"tick"),r]})}o(ya,"MenuChoice");var Zu="[role^=menuitem]";function Xc(){let[e,t]=N(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return D(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(Zu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Xc,"usePop");var Zc=o(e=>e.target.matches(Zu)?Fl(e,e.currentTarget,Zu):null,"menuKeys");function a1({effort:e,onChange:t}){let n=Xc(),r=Qr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Zc,role:"menu",children:Qr.map(([i,l])=>a(ya,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(a1,"EffortMenu");function l1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Ol(e),d=L(null),{providers:p}=t,u=de(()=>Xr(p),[p]),h=de(()=>new Set(n.map(g=>Zr(g.provider,g.model))),[n]),f=Gl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ll,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?ji(()=>{}):null,onStar:c,picked:o(g=>h.has(Zr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(l1,"ModelPanel");var dB=80;function ed({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=Xc(),[g,b]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;D(()=>{f.open||(b(null),h())},[f.open]);let w=o(async K=>{let C=f.opening(),B=await K;C()?B&&f.close():h()},"answered"),S=o((K,C)=>{w(p(K,C))},"save"),v=o(K=>{f.close(),d(K)},"\
choose"),k=o((K,C,B)=>m("button",{disabled:C,onClick:B,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),K]},K),"action"),E=g===null?[n?k("Save changes",A||!r||!s,()=>S(
n.name,n.id)):null,k("Save as new",A||!r,()=>b("")),n?k("Delete",A,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:dB,onChange:o(
K=>b(K.target.value),"onChange"),onKeyDown:o(K=>{K.key==="Enter"&&g.trim()&&!A&&S(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(U,{disabled:A||!g.trim(),onClick:o(()=>S(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(O,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:Zc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(K=>a(ya,{disabled:A,on:K.id===n?.id,onClick:o(()=>v(K.id),"onClick"),children:K.name},K.id)),a(ya,{disabled:A,on:!n,onClick:o(()=>v(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(ed,"SavedMenu");var c1=24,pB=6,p1=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),d1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function uB({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=ht(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(p1,{}):a(an,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}o(uB,"ModelChip");function u1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=qt({call:l,store:n.store,reread:c}),[f,g]=N(!1),b=L(null),[x,y]=N(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(R=>x?R.id===x.id:d1(R.models,
u))??null:null;D(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let S=de(()=>Xr(i.providers),[i.providers]),v=o(R=>{let j=u.filter(P=>P.provider!==R.provider||P.model!==R.model);(j.length<u.length||u.length<
c1)&&(y({id:w?.id??null}),r.change({models:j.length<u.length?j:[...u,R]}))},"toggle"),k=o(async(R,j)=>{let P=await h.ask(jm,{id:j,name:R,models:u});return P&&(d({lineups:P.lineups}),y({id:P.lineup})),
!!P},"save"),E=o(async()=>{let R=await h.ask(zm,{id:w.id});return R&&(d({lineups:R.lineups}),y({id:null})),!!R},"remove"),K=o(R=>{let j=p.find(P=>P.id===R);y({id:j?.id??null}),j&&r.change({models:j.models})},
"choose"),C=o(R=>S.get(R.provider)??R.provider.slice(0,1).toUpperCase(),"mark"),B=o(R=>`${R.provider}:${R.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,pB).map(R=>a("i",{children:a(an,{className:"cs-bm-chip-mark",letters:C(R),slug:R.
provider})},B(R)))},"marks"):null,u.every(i.available)?null:a(p1,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(ct,{open:f,onOpenChange:g,children:f?m(dt,{className:"cs-bm-sheet",onCloseAutoFocus:o(R=>{R.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(it,{children:a(at,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(ed,{busy:h.busy,changed:w?!d1(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:K,onClosed:h.forget,onDelete:E,onSave:k,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(R=>a(uB,{mark:C(R),missing:!i.available(R),onRemove:o(()=>v(R),"onRemove"),pair:R,provider:i.providers.find(j=>j.slug===R.provider)},B(R)))}),a(
l1,{catalog:i,ctx:e,full:u.length>=c1,models:u,onToggle:v,settingsHere:t.here})]}):null},"sheet")]}o(u1,"ModelsBox");var mB=8e3;function m1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),x=await c.
ask(qm,{id:g,name:f,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(Wm,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(ed,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:mB,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(m1,"PromptBox");function f1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ba,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}o(f1,"RunBox");function h1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=i1(t.key,n),c=ie(l),d=Jc(t),p=qt({call:t.call,reread:r,store:n.store});return D(()=>l.reach(t.call,r)),D(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),D(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(m1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
u1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(a1,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(f1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(h1,"Setup");function g1(){let e=_e(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new Nn;if(_e()!==e)throw new Error(
"The connection changed.");return n?G.requestProfile(n,s,i):G.request(s,i)},"call")}}o(g1,"benchmarkTarget");var b1=2e3,td="plugin.hermretro.benchmark";function x1({target:e,store:t,open:n}){let r=ve({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Qm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?b1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ve({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Hm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?b1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");D(()=>typeof G.
onEvent=="function"?G.onEvent(td,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return D(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(x1,"useWatch");var fB=o(()=>Yn().replaceAll("-","").slice(0,16),"requestId");function hB({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[f,g]=N(!1),[b,x]=N({}),y=L(
null),[A]=N(()=>Date.now()),w=Jc(t),S=de(()=>Xr(w.providers),[w.providers]),{history:v,batch:k,refresh:E}=x1({target:t,store:n.store,open:l?.batch??null}),K=v.data?.ok?v.data.batches:null,C=K?.find(Q=>Q.
state==="running")??null,B=!!K&&v.dataUpdatedAt>=A;D(()=>{l===void 0&&B&&c(C?{batch:C.id}:null)},[l,B,C]);let R=l&&k.data?.ok&&k.data.batch.id===l.batch?k.data.batch:null,j=R&&l.run?R.runs.find(Q=>Q.folder===
l.run):null,P={catalog:w,marks:S,store:n.store,target:t},M=o(Q=>(y.current?.asked!==Q&&(y.current={asked:Q,request:fB()}),y.current.request),"requestFor"),_=o(Q=>{y.current=null,E(),c({batch:Q.id})},"\
started"),F=o(Q=>{c(null),h(Q)},"compare"),z=o(Q=>{c(H=>H&&Q.includes(H.batch)?null:H),p(H=>H&&Q.includes(H.batch)?null:H),h(H=>H?.some(le=>Q.includes(le))?null:H)},"close"),I=o(Q=>{E(),z(Q)},"left");
D(()=>typeof G.onEvent=="function"?G.onEvent(td,Q=>Q?.payload?.deleted&&z(Q.payload.batches??[Q.payload.batch])):void 0,[]),D(()=>{K&&!K.length&&g(!1)},[K]);let W=de(()=>$c(R?.runs??[],w),[R,w]),$=f?"\
All batches":"Benchmark",Y=d&&R?.id===d.batch?R.runs.find(Q=>Q.folder===d.run):null,ae=o(Q=>{Tv(()=>p(null)),p({batch:R.id,run:Q})},"onPlay");if(Y)return a(_v,{...P,back:j?W.get(j.folder):Lt(R),batch:R,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:Y},`play ${Y.folder}`);if(j)return a(o1,{...P,batch:R,label:W.get(j.folder),onBack:o(()=>c({batch:R.id}),"onBack"),onPlay:ae,refresh:E,reread:r,run:j},"run");
if(R)return a(zv,{...P,again:{off:!!C,requestFor:M,started:_},arranged:b.batch===R.id?b:{},back:$,batch:R,ctx:e.ctx,labels:W,onArrange:o(Q=>x(H=>({...H.batch===R.id?H:{},...Q,batch:R.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:I,onPlay:ae,onRun:o(Q=>c({batch:R.id,run:Q}),"onRun"),refresh:E,reread:r},"batch");if(u&&!l)return a(qv,{...P,ids:u,onBack:o(()=>h(null),"onBack")},"compare");
if(l){let Q=k.data?.error||k.error?.message;return Q?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${$}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Q},"note")]:[i,a(et,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&K?.length?a(Rv,{batches:K,onBack:o(()=>g(!1),"onBack"),onCompare:F,onDeleted:I,onOpen:o(
Q=>c({batch:Q}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Br,{id:"platformer"},"level"),i,a(h1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:B,
running:!!C,requestFor:M,started:_,refresh:E}},"setup"),K?.length?a(Pv,{batches:K,onAll:o(()=>g(!0),"onAll"),onOpen:o(Q=>c({batch:Q}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(hB,"Views");var em=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function y1({shell:e}){let t=je(),n=g1(),r=[q,"benchmark",n.key],s=ve({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Im),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(D(()=>typeof G.onEvent=="function"?G.onEvent(td,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return em(a(hB,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?em([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):em([i,a(et,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(y1,"Benchmark");var w1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${V};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${V};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${V}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${V};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${V};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${V}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var v1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${V};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${V};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${V}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${V};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${V};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var k1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${V};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${V};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${V};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${V};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${V};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var gB="96px",bB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",xB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",A1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${bB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${xB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${gB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${V};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var S1={id:"benchmark",label:"Benchmark",Page:y1,pad:"flush",css:[w1,A1,v1,k1],flag:"benchmark"};var tm=[xw,gb,kv,S1];var E1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),C1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var yB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),wB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),K1=/^[a-z][a-z0-9-]*$/,vB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,ri=o(e=>typeof e=="function","isFunction");function kB(e,t=E1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!K1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!ri(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...N1(l,d,
yB,n,t,u).map(f=>({...f,owner:l.id}))),!ri(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!K1.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),ri(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),i.push(...N1(f??{},g,wB,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!vB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!ri(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(ri))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(kB,"pageProblems");function N1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!ri(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(N1,"describe");function AB(e,{events:t,slots:n}){let r=kB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(AB,"wirePages");var nm=AB(tm,{events:li,slots:zd});mv(tm);var B1=nm.pages,rm=o(e=>B1.find(t=>t.id===e)??null,"pageById");function R1(e,t=B1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(R1,"visiblePages");var SB=Cn();function M1(e){let t=SB(e);for(let n of nm.
registers)n(e);for(let{name:n,fn:r}of nm.listeners)t.add(li.on(n,s=>{t.active()&&r(s,e)}))}o(M1,"startPages");var nd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ts=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],EB=["games","benchmark"],rd=Object.fromEntries(ts.map(e=>[e.id,EB.includes(e.id)?"keep":"delete"])),am=o(
e=>ts.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function va(e){return e?.route?.connectionId||G.activeConnectionId?.()||"local"}o(va,"connectionOf");function lm(){try{return G.
state.profile?.get?.()??null}catch{return null}}o(lm,"appProfile");var wa="resetDone",sm=["history","logs","games","benchmark","chats","settings","toolchain"],CB=6e5,im=o(e=>ts.find(t=>t.id===e)?.label??
e,"label");function P1(e,t={},n=ts){let r={...e},s={};for(let{id:c}of ts)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(P1,"settleChoices");function cm(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...sm.filter(t).map(n=>({id:n,label:im(n)})),...t("profile")?[{id:"profile",label:im("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(cm,"resetSteps");
async function KB(e,t){if(typeof G.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await G.deleteProfile(e.route??Ee),yf(
t,e.route)}o(KB,"deleteStudioProfile");async function om(e,t,n={}){let r=await cn(e,ff,{part:t,...n},CB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${im(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(om,"backendPart");function T1(e){let t=Qe(e,wa);return t&&typeof t=="object"?t:null}o(T1,"pendingReset");function dm(e){Ce(
e,wa,null)}o(dm,"forgetReset");function NB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===va(t)}o(NB,"sameInstall");async function _1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=_e(),h=cm(t),f=new Set,g=o(()=>am(d).filter(y=>!f.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of h.entries()){p(y);try{if(A.id!=="update"&&!f.has("profile")){let w=await kn(i);if(w.length)throw new Error(Js(w,"reset hermretro"))}if(A.
id==="stop")await om(s,"stop",{parts:h.map(w=>w.id).filter(w=>sm.includes(w))});else if(sm.includes(A.id))b.deleted+=await om(s,A.id);else if(A.id==="profile")await KB(i,u),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ee&&(b.ambient="default"),l&&await om(l,"links");else if(l){let w=Qe(e,vn);if(w&&!NB(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let S=o(v=>Ce(e,vn,{at:Date.now(),error:v,connectionId:va(l),profile:l.profile}),"mark");Ce(e,wa,b),b.update=await gc({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>kn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>S(null),"installed"),refused:o(()=>Ce(e,vn,null),"refused"),remember:o(v=>{Ce(e,vn,null),Ce(e,ao,{...v,
from:c}),Ce(e,wa,{...b,update:{kind:"updated",restart:v.restart}})},"remember")}),b.update.kind==="partial"&&S(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(f.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(f.add(A.id),b.kept=g())}return b.update&&Ce(e,wa,b),b}o(_1,"runReset");var pm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],D1="reset",od=o(e=>e.typed.trim().toLowerCase()===D1,"typedReset");function BB(e,t){let n=t[e]??{},r=n.bytes>0?vt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(BB,"detail");function RB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[BB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Em,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:pm,sizing:"equal",value:e.choices[n]})})]},n))})}o(RB,"Choose");function I1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:ts.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?vt(r[i].bytes):
"")})]},i))})]})}o(I1,"Column");function MB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(I1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(I1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:D1})]}),a(Ka,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(MB,"Confirm");function PB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(PB,"Steps");function TB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(TB,"versionLine");function _B({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",vt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",TB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(_B,"Done");function IB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(RB,{reset:e});case"confirm":return a(MB,{reset:e});case"running":return a(PB,{
reset:e});default:return a(_B,{reset:e})}}o(IB,"body");function DB(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!od(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(DB,"footer");var OB={running:"Resetting hermretro",done:"hermretro is reset"};function sd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ct,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(dt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(it,{children:a(
at,{children:n?"The reset stopped":OB[e.phase]??"Factory reset hermretro"})}),IB(e),a(jt,{className:"cs-rst-foot",children:DB(e)})]})})}o(sd,"ResetDialog");var GB="No studio profile",LB="Not made by hermretro";async function um(e,t){let r=(typeof G.profileRoutes=="function"?await G.profileRoutes()??[]:[]).find(s=>Xe(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(um,"profileOn");async function O1(e,t,n=[]){let s=(typeof G.profileRoutes=="function"?await G.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Xe),
i=[...new Set([Ee,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await um(l,e);if(c)try{let d=await cn(c,Mt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(O1,"\
statusOn");async function G1(e){let t;try{t=await cn(e,wd,{},12e4)}catch(n){throw ye(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(G1,"readPlan");async function FB(){let e=va({route:null}),t=lm(),n=await O1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ee?s:await um(Ee,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await G1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await O1(e,t,[Ee]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await G1(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await um(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await cn(g,wd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?LB:GB,y=!!h?.linked||h?.profile===
Ee;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof G.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(FB,"readContext");
function id(e){let t=je(),[n,r]=N(()=>{let A=T1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=N(rd),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=am(u?.parts),f=P1(s,u?.locked,h);D(()=>{
if(n.phase!=="loading")return;let A=!0;return FB().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";D(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&cn(A,Mt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(S=>({...S,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=cm(f.choices);r(S=>({...S,phase:"running",steps:A,step:0})),mn(!0);let w;try{w=await _1({ctx:e,choices:f.choices,...u,onStep:o(S=>r(v=>({...v,step:S})),"onStep")})}finally{mn(!1),f.choices.toolchain===
"delete"&&(Da(),t.resetQueries({queryKey:Ao}))}r(S=>({...S,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(dm(e),i(rd),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.
summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&va({route:null})!==A||w&&lm()!==w)throw new Error("Hermes is on another connection now.");await G.restartGateway()!==!1&&(dm(
e),await hc())}catch(A){G.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.
notes,typed:d,type:p,choose:o((A,w)=>{p(""),i(S=>({...S,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(rd).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loadin\
g"}),"open"),confirm:o(()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof G.restartGateway=="functi\
on",restarting:l,restart:o(()=>{y()},"restart")}}o(id,"useReset");function L1({ctx:e}){let t=id(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:nd}),a(Pu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(wm,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(sd,{reset:t})]})}o(L1,"SettingsPage");var F1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var z1={hermes:F1};var U1="background",ad=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],j1=he(null);function zB(e){let t=Qe(e,U1);return ad.some(n=>n.id===t)?t:ad[0].id}o(zB,"storedLook");function ld(e){
let t=ie(j1)??zB(e),n=Me(r=>{e.storage.set(U1,r),j1.set(r)},[]);return[t,n]}o(ld,"useLook");var cd=new Map(Dc.map(e=>[e.id,e]));function jB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.nodeType===1&&(f.matches?.(l)||f.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(jB,"browserEnv");function W1({background:e,shown:t}){let n=L(null);return me(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:jB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(W1,"BackgroundSlot");var UB=1230;function q1({id:e}){let t=L(null),[n,r]=N(0);return me(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/UB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(W1,{background:cd.get(e),shown:!0})})})}o(q1,"BackgroundPreview");function $1({ctx:e}){let[t]=ld(e),[n,r]=N(Dd),s=t==="blank"?null:n,[i,l]=N([]);me(
()=>{let d=o(()=>r(Dd()),"update");return d(),Vf(d)},[]),s&&!cd.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&cd.has(s)&&!i.includes(s)?[...i,
s]:i;return me(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(W1,{background:cd.get(d),shown:d===s},d))}o($1,"BackgroundLayer");function H1({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(H1,"SettingsButton");var Y1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Q1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Y1[n]??Y1.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Q1,"UpdateChip");function mm({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,p=L(null);return D(()=>{let u=p.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=p.current?.getBoundingClientRect();u&&u.left<h.left?p.current.scrollLeft-=h.left-u.left:u&&u.right>h.right&&(p.current.scrollLeft+=u.right-h.right)},[d]),m("header",{className:"cs-top",onClickCapture:o(
u=>{s?.menu&&!u.target.closest(".cs-opt, .cs-opt-gear")&&(u.stopPropagation(),s.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(St,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:h,Badge:f})=>m("button",{"aria-current":d===u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onCli\
ck"),type:"button",children:[h,f?a(f,{nav:t}):null]},u))}),m("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:m(
"span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(Q1,{update:c}):null,!i&&a(H1,{onToggle:s.toggle,open:!!s.menu})]}),s?.menu]})}
o(mm,"StudioNav");function V1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(et,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(et,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(kt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ye(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ye(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(kt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(U,{onClick:o(()=>G.navigate(ss),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(vg,{command:Rm})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(V1,"NotRunning");var WB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ka({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(ka,"row");function $t({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ka({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o($t,"choiceR\
ow");function Aa({on:e,set:t,...n}){return $t({...n,choices:WB,current:e,choose:t})}o(Aa,"toggleRow");function Ht({run:e,...t}){return{...ka(t),open:e??null}}o(Ht,"actionRow");function mo({screen:e,...t}){
return{...ka(t),screen:e}}o(mo,"screenRow");function Ar(e){return ka(e)}o(Ar,"infoRow");function J1({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?$t(
{...c,choices:s,current:i,choose:l}):{};return{...ka(c),title:n,picked:e,pick:t,verb:r,change:d}}o(J1,"itemRow");function An({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=je(),d=i?.[t],p=o(async u=>{let h=await Ke(uf,{key:t,value:u}).catch(f=>({ok:!1,error:Ze(f,"change this sett\
ing")}));if(!h?.ok){G.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:Rn})},"set");return r?
Aa({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?Ar({id:t,label:n,gap:s}):Aa({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(An,"useHermesSetting");function qB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(qB,"shown");function $B({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Vs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o($B,"action");function HB({studio:e}){let t=An({studio:e,setting:"hardware_enabled",label:sa.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>Ht({id:s.id,label:sa[s.id],...qB(s),run:$B({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(HB,"useSetupRows");var X1={
title:"Set up",useRows:HB};function YB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[An({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),mo({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:X1})]}}o(YB,"useChromaticRows");var Z1={id:"chromatic",label:"Chromatic",useRows:YB};function QB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Dl(e),l=r.flatMap(c=>c.models.map(d=>J1({id:`${c.slug}:${d}`,label:Gs(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(QB,"useModelRows");var ek={title:"Model",useRows:QB};var VB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function JB(e){let t=Vr(e)?[]:Jr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Os("")},...t]}o(JB,"efforts");function XB({ctx:e,studio:t}){
let[n,r]=nh(),s=Dl(e),i=An({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[$t({id:"start",label:"Start with",choices:VB,current:n,choose:r}),mo({id:"mod\
el",label:"Model",value:s.pick.model?Gs(s.pick.model):"",screen:ek}),s.effortOpen?$t({id:"effort",label:"Effort",choices:JB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):Ar({id:"effor\
t",label:"Effort"}),s.fastOffered&&Aa({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(XB,"useGameRows");var tk={id:"game",label:"Game",useRows:XB};function ZB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[An({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),An({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(ZB,"useLabsRows");var nk={id:"labs",label:"Labs",useRows:ZB};function e2({ctx:e}){let[t,n]=ld(e);return{rows:[$t({id:"background",label:"Background",choices:ad,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(q1,{id:t},t)})}}o(e2,"useLookRows");var rk={id:"look",label:"Look",useRows:e2};var t2=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],n2=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],r2=so.map(e=>({id:e,label:oc(e)}));async function o2(e){let t=await Et(hf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){G.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await en(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(o2,"openSkinsFolder");function s2({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(s2,"SkinArt");function i2({ctx:e,studio:t}){let[n,r]=sc(e),s=ve({queryKey:[q,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(pn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Dn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[$t({id:"view",label:"View",choices:t2,current:n.view,choose:o(d=>r({view:d}),"choose")}),$t({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),$t({id:"scale",label:"Scale",choices:r2,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),$t({id:"panel",label:"Playtest panel",choices:n2,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),Ht({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{o2(e)},"run")})],beside:a(s2,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(i2,"usePlayerRows");var ok={id:"player",label:"Player",useRows:i2};function fm(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}o(fm,"containTab");function dd({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=L(null);D(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=o(d=>{d.key==="Escape"&&t(),fm(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(dd,"Opt\
ionsDialog");function oi(e){D(()=>{e&&G.notify({kind:"error",message:e})},[e])}o(oi,"useNotifyError");function a2(){let e=lo({checks:!1});return oi(e.error),{rows:[],below:a(kc,{binding:e.binding.current})}}o(a2,"useImageRows");var sk={title:"Image generation",useRows:a2};function l2(){let e=lo({checks:!1}),t=e.binding.current,n=t?.data.completed&&t.data.studio_route&&ft(t),{catalog:r,busy:s,error:i,refresh:l,manage:c}=xc(n?t:null);oi(e.error||i);let p=(n?r?.providers??
[]:[]).filter(u=>u?.authenticated).map(u=>Ar({id:`provider:${u.slug}`,label:u.name||u.slug,value:"Connected",tone:"good"}));if(!p.length){let h=i||e.error||t&&!n?"Unavailable":s||!n?"…":"None";p.push(
Ar({id:"providers",label:"Connected providers",value:h}))}return{start:p.length,rows:[...p,Ht({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),Ht({id:"refresh",label:"Refresh models",value:s?
"…":"",run:n&&!s?l:null})]}}o(l2,"useProvidersRows");var ik={title:"Providers",useRows:l2};var c2=["loading","choose","confirm"];function d2({reset:e}){let t=o(()=>od(e)&&e.run(),"go");return a(dd,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!od(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(d2,"TypeReset");
function p2({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,D(()=>(n.phase==="closed"&&n.open(),()=>c2.includes(r.current.phase)&&r.current.close()),[]),D(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>$t({id:i,label:l,note:n.forced[i]??n.notes[i],choices:pm,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),Ht({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Ht({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(d2,{reset:n})}}o(p2,"useResetRows");var ak={title:"Reset",useRows:p2};function u2({removal:e}){return a(dd,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Ru})})}o(u2,"RemoveDialog");function m2({studio:e}){let t=lo({checks:!1}),n=L(null),r=Mu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=s?.state==="repair",c=o((d,p)=>()=>!t.busy&&void t.act(()=>t.request(d,{},p)),"run");return oi(t.error),{rows:[An({studio:e,setting:"auto_update",label:"Auto\
 update"}),Ar({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&mo({id:"providers",label:"Model providers",gap:!0,screen:ik}),i&&mo({id:"images",label:"Image generation",screen:sk}),
Ht({id:"tools",label:"Game tools",value:l?"Repair":s?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),Ir(s)&&Ht({id:"profile",label:"Studio profile",value:"\
Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Ht({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),mo({id:"reset",label:"Factory reset",
tone:"danger",gap:!0,screen:ak})],dialog:r.state==="confirm"&&a(u2,{removal:r})}}o(m2,"useStudioRows");var lk={id:"studio",label:"Studio",useRows:m2};var ck=[tk,ok,rk,Z1,lk,nk];var f2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function pk(e,t=!1,n=!1){return f2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(pk,"footHints");function h2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(h2,"Value");var dk=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function uk({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=L(
null);return me(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:dk(["Enter"," "]),onKeyUp:c===
t?void 0:dk([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(h2,{row:l})]},l.id)])})}o(uk,"OptionRows");var pd=-1;function g2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(g2,"nextTab");function b2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:w,start:S=0}=e.useRows({ctx:t,studio:n,back:u}),v=x.filter(Boolean).map((R,j)=>{let P=R.screen?()=>h(R.screen):R.open,M=R.change&&
(_=>{K(j),R.change(_)});return{...R,change:M,open:P&&(()=>{K(j),P(),f()})}}),k=p?s:s==null?S:Math.max(0,v.findIndex(R=>R.id===s)),E=v[k],K=o(R=>{i(p?R:v[R]?.id),c(!0)},"point"),C=o(R=>Math.max(p?pd:0,
Math.min(v.length-1,k+R)),"next"),B=o(R=>C(R)!==k&&K(C(R)),"move");return d.current=(R,j)=>{if(R==="Escape")u();else if(l)if(R==="ArrowUp")B(-1);else if(R==="ArrowDown")B(1);else if(R==="ArrowLeft"||R===
"ArrowRight"){let P=R==="ArrowLeft"?-1:1;k===pd?p(P):E?.change?.(P)}else if(R==="Enter"&&j)(E?.pick??E?.open)?.();else return!1;else return R==="ArrowUp"||R==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(uk,{at:l?k:null,onHover:o((R,j)=>{K(R),g(j)},"onHover"),onLeave:o(
R=>{c(!1),b(R)},"onLeave"),onPoint:K,rows:v}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:pk(v,!!p,!l).map(([R,j])=>m("span",{children:[a("kbd",{children:R}),
j]},j))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(R=>R.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(b2,"OptionsBody");function x2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(x2,"Title");function mk({ctx:e,studio:t,
onClose:n,tabs:r=ck}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=L(null),f=L(null),g=L(!1),b=L(!1),x=L(null),y=r.find(C=>C.id===s),A=d.at(-1);D(()=>{let C=h.current,
B=C.ownerDocument,R=B.activeElement,j=new B.defaultView.MutationObserver(()=>{let P=B.activeElement;(P===B.body||C.contains(P)&&P.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return j.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{j.disconnect(),R?.focus?.({preventScroll:!0})}},[]),D(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let w=o((C,B)=>{i(C),c(B),S(!1),h.current?.focus?.({preventScroll:!0})},"pick"),S=o(C=>u(B=>({...B,lit:C})),"setLit"),v=o(C=>u(B=>({...B,screens:C(B.screens)})),"setScreens"),k=o(C=>{let B=!g.
current;u(R=>{let j=C(R.screens);return j===R.screens?R:{screens:j,lit:B}})},"turn"),E=A?{at:A.at,onBack:o(()=>k(C=>C.at(-1)?.key===A.key?C.slice(0,-1):C),"onBack"),setAt:o(C=>v(B=>[...B.slice(0,-1),{
...B.at(-1),at:C}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(C=>w(g2(r,s,C),pd),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:o(C=>{C.target===C.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:o(C=>{x.current=b.current?C.target:null},"onFocus"),onKeyDown:o(C=>{C.stopPropagation(),
g.current=!1,b.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&f.current?.(C.key,C.target===C.currentTarget)&&(S(!0),C.preventDefault(),C.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:o(C=>{C.target.closest(".cs-opt-dlg-slot")||fm(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
a(x2,{screens:d}),a(b2,{...E,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&l===pd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===s,onClick:o(()=>w(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:f,lit:p,onHover:o(C=>{let B=h.current?.querySelector("button:focus");B&&!C.contains(
B)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(C=>{let B=C.ownerDocument.activeElement;B===x.current&&C.contains(B)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:o(C=>k(B=>[...B,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:S,studio:t},A?d.map(C=>C.title).join("/"):s)]})})}o(mk,"OptionsMenu");function y2(e,t){let n=Qe(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(y2,"storedTab");function w2({page:e,shell:t}){let[n,r]=N(()=>y2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ce(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(w2,"TabbedPage");function hm({page:e,shell:t}){return Array.isArray(e.tabs)?a(w2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(hm,"PageView");var v2=he(null),md="emulatorGame";function fk(e){let t=Qe(e,md);return typeof t=="string"&&t?t:null}o(fk,"pickedGame");function hk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=L(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return me(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(hk,"useMountedGame");function Sa(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Sa,"playerBackend");var ud=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function gk({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:s,buildPlayer:i}){
let l=je(),c=L(null),d=L(!1),p=L(null),u=_e(),h=nt().selection,f=Sa(u,h),g=n.data?.routeRevision??0,b=e==="ok",x=b&&t()&&Bn(u,f.route,g),y=b||e==="checking",A=c.current,w=A&&Bn(A.owner,A.route,A.revision),
S=w&&A.key===f.key,v=S||w&&A.owner===u&&A.connection===f.connection&&!!A.route!=!!f.route,k=w&&(y&&A.owner===u||(h?.route?S:u.connectionId===A.owner.connectionId&&(A.route||u.profile===A.owner.profile))),
E=x?{...f,owner:u,revision:g,frameKey:v?A.frameKey:JSON.stringify([f.key,g]),token:S?A.token:{}}:(y||e==="failed")&&k?A:null,K=x;me(()=>(c.current=E,d.current=K,()=>{d.current=!1}),[E,K]);let C=ie(Tt),
B=C==="page",R=L(null),j=ie(i?.mountedGame??v2),P=!K&&!!(E&&B&&R.current),M=!K&&!!(E&&s==="build"&&i&&(j||p.current===i));me(()=>{p.current=M?i:null},[M,i]);let _=o(()=>!!(E&&u===_e()&&c.current?.token===
E.token&&Bn(E.owner,E.route,E.revision)),"stillCurrent"),F=o(()=>Sa(u,nt().selection).key===E.key,"onServingBackend"),z=L(null);me(()=>{z.current=()=>d.current&&_()&&t()&&F()});let I=E?.token,W=Me(()=>!!(I&&
u===_e()&&I===c.current?.token&&z.current?.()),[u,I]),$=o(()=>{if(!_()||!ud(E,c.current))return!1;let Q=G.state.focusedSessionId.get()??null,H=l.getQueryData([...Rn,Q,u.profile,u.connectionId,...r.slice(
5)]);return H?.routeVisit!==u.stamp||ud(E,Sa(u,H.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:B,frameRef:R,buildFrame:j,retainingEmulator:P,retainingBuild:M,canUseBackend:W,actionsReady:K,
canMovePlayer:o(()=>$()&&ud(E,Sa(u,nt().selection)),"canMovePlayer"),readMetadata:o((Q,H)=>So(Q,$,()=>H((le,ne)=>{let J=Sa(u,nt().selection),ue=ud(E,J)?J.route:E.route;return ue?G.requestProfile(ue,le,
ne):G.request(le,ne)})),"readMetadata"),canHandoff:!!(E&&f.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}o(gk,"usePlayerContinuity");function bk({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:s,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[q,"games",t.profile,t.scope,t.key]:[q,"games",s,i],p=nt(),u=o((K,C)=>t?
So(K,()=>t.current(p),()=>C(t.request)):l(K,C),"read"),h=JSON.stringify(d),[f,g]=N(null);f&&e&&(f.scope!==h||f.id!==c)&&g(null);let b=o(K=>({enabled:(e||!!t)&&K,refetchInterval:K?C=>t&&C.state?.data&&
!C.state.error?vo:3e4:!1,refetchOnWindowFocus:K,staleTime:2e3,retry:!1}),"rules"),x=ve({...b(n),queryKey:[...d,"catalog"],queryFn:o(K=>u(K,C=>Cd(C,{catalog:!0})),"queryFn")}),y=ve({...b(r&&!n),queryKey:d,
queryFn:o(K=>u(K,Cd),"queryFn"),placeholderData:o(()=>x.data,"placeholderData")}),A=!x.data&&y.data?{...x,data:y.data}:x,w=Array.isArray(y.data?.games)?y.data.games:[],S=(y.data??x.data)?.demo,v={...bo,
...S&&typeof S=="object"?S:{},id:wt},k=f?.scope===h&&f.id===c?x.data?.games.find(K=>K.id===c):null;return{games:y,demo:v,gameList:w,shelf:n?A:y,catalogPick:k,seedPlay:o(K=>g({id:K,scope:h}),"seedPlay")}}
o(bk,"useGamesShelf");function xk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=je();D(()=>is("games.removed",l=>{let c={queryKey:[q,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(xk,"useRemovedGames");function yk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(yk,"shrinkFrame");function wk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=L(null),u=L(new Set),h=je();return me(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,x=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let S=await i(),v=x(w)?await yk(S):"";if(x(w)){if(!v){f.attempts+=1,A();return}u.current.add(r);try{await Et(cf,{id:r,png:v}),h.invalidateQueries({queryKey:[q,"games"]})}catch(k){console.
warn("[hermretro] title screen not saved:",ye(k).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),x(w)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(w)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
wk,"useTitleScreen");function vk({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:f,page:g,pageLive:b,playerTarget:x,
readMetadata:y,returning:A,retainingBuild:w,retainingEmulator:S,running:v}){let k=g==="emulator",[E,K]=N(()=>({id:fk(s),reload:0})),[C,B]=N(!1),[R,j]=N(null),[P,M]=N(!1),_=!!(E.id&&E.id!==wt),F=e&&_,z=ve(
{queryKey:[q,"gameBuildStatus",c,E.id,h],queryFn:o(ze=>y(ze,fe=>Sc(fe,E.id)),"queryFn"),enabled:F,refetchInterval:F&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),I=z.data?.game,{games:W,shelf:$,demo:Y,
gameList:ae,catalogPick:Q,seedPlay:H}=bk({enabled:e,returning:A,showingGames:g==="games",usingShelf:g==="games"||g==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:E.id});xk({emulator:S?
E.id:null,inline:w?t:null,refetchBuild:z.refetch,refetchShelf:W.refetch,isCurrentGateway:p});let le=$.isError?Ze($.error,"list your games"):null,ne=ae.find(ze=>ze.id===E.id),J=z.data?.code==="NO_GAME"&&
!z.isFetching&&!z.isError,ue=_&&(v||S)&&J,ce=ue||E.id===wt||!E.id?Y:I?{...Q??ne,...I}:Q??ne??null,T=hk({frameRef:b?i:null,target:x,profile:c,selection:E,game:ce}),Z=T?null:z.isError?Ze(z.error,"read t\
he game build"):le;D(()=>{ue&&(K(ze=>({id:null,reload:ze.reload})),Ce(s,md,null))},[ue,E.id]),D(()=>{k&&T&&B(!0)},[k,T?.id]),D(()=>{k&&v&&u===null&&Ct("page")},[k,v,u]),D(()=>()=>rn("page"),[]);let{player:ee,
opened:ge}=qs({id:T?.id??null,reload:E.reload,game:I,queryFn:za(T?.id,()=>!!ce&&n()),enabled:(v||S)&&C&&!!T&&b,canRequest:e&&!!ce,target:x}),we=L(null),Ie=Ws(z.isError?null:I,ee.data),pe=!!(b&&Ie&&R!==
Ie),te=v&&!l&&(C||k),se=(te||S)&&b&&T&&ee.data?.url&&!ee.isError&&!ee.data.error?`${ge}:${ee.data.url}`:null,re=!!(te||se)&&b&&k,Be=Mn({ctx:s,frameKey:se,frameRef:i,onAnnotate:o(ze=>nc(s,T,ze,r),"onAn\
notate"),visible:re&&!f}),$e=o(()=>rc(s,T,Be.snap,r),"ask"),De=z.isError?null:I,He=Dn(De,e&&k&&b),oe=e&&k&&b&&De?.id===T?.id&&He&&!He.thumb?De?.id:null,be=re&&Be.frame.ready&&!Be.frame.paused,Te=wk({ctx:s,
frameKey:se,frameRef:i,gameId:oe,playing:be,snap:Be.snap,canUseBackend:r});return{ask:$e,bridge:Be,capturesOpen:P,currentBuild:Ie,frameKey:se,game:T,gameError:Z,gameList:ae,games:W,libraryError:le,onEmulator:k,
onFrameLoad:Te,play:o(ze=>{ds("page",()=>{H(ze),K(fe=>({id:ze,reload:fe.reload+1})),Ce(s,md,ze)}),d("emulator")},"play"),player:ee,playerVisible:re,rebuilt:pe,selected:ce,setCapturesOpen:M,setDismissed:j,
setEmu:K,shelf:$,showPlayerStage:te,stageRef:we}}o(vk,"useStudioEmulator");var k2=["failed","running","done"];function kk({reset:e}){return k2.includes(e.phase)&&[a("style",{children:nd},"style"),a(sd,{reset:e},"dialog")]}o(kk,"ResetRun");function Ak({ctx:e,flow:t}){let n=ie(Tt),r=n==="setup",s=L(null);D(()=>{n===null&&Ct("setup")},[n]),D(()=>()=>rn("setup"),[]);let i=ve({queryKey:[q,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(pn,{id:wt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Mn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Ln,{game:bo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Fn,{ctx:e,game:bo,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(no,{onBring:o(()=>Ct("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(Ak,"SetupDemo");function Sk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=L(null),h=L(!1),f=L({fetching:!1,at:0,answerAt:0});D(()=>{let g=f.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),D(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),D(()=>{if(i==="running"&&(h.current=!0),!p||u.current===p)return;let g=Number(d)*1e3||
0,b=f.current,x=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),y=e.isFetching?b.at>=g:!!(e.data||e.isError)&&x>=g;u.current=p;let A=!h.current&&e.verified&&e.verified===t.data.install.run_id;
h.current=!1,!A&&(!g||!y)&&e.refetch?.()},[p,i,e.isFetching]),D(()=>{let g=s&&s.state!=="done"&&s.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(x=>x.fast===b.fast&&x.pollDoctor===b.pollDoctor?x:
b)},[s?.state,l])}o(Sk,"useInstallVerification");var Ek=o(e=>[Rn[1],Ao[1]].includes(e.queryKey[1]),"backendQuery");async function Ck(e,t,n){if(!n())return;let r=_e(),s=xf({rescan:!0}),i=o(()=>nt()===s,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:Ek,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Bn(r,c.route,
d)&&Ga(r,c),"routeCurrent");e.prefetchQuery(Ed(l.data)),Zx(e,c,p)}e.invalidateQueries({queryKey:[q],predicate:o(c=>!Ek(c)&&c.queryKey[1]!=="player","predicate")})}}o(Ck,"refreshStudio");var A2=[["new","New"],["fixed","Fixed"]];function S2({release:e,dated:t}){let n=A2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(S2,
"Release");function Ea({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(S2,{dated:t.length>1,release:n},n.version))}):null}o(
Ea,"ReleaseNotes");function $n({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(O,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(O,{name:"close",size:16})}):null]})}o($n,"UpdateHead");var Hn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),Sr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Ca({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(O,{name:"clock",size:13}),e]}):null}o(Ca,"WaitLine");function fd({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(fd,"UpdateButton");function Kk({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,D(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a($n,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Ea,{releases:e.notes},"n"),a(Ca,{text:e.blocked},"w"),a(Hn,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(Sr,{},"fill"),a(fd,{update:e},"go")]},"f")]})}):
null}o(Kk,"UpdateCard");function E2({step:e,waiting:t}){let n=t?.length?mc.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):mc;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(O,{name:"check",size:13}):s===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(E2,"Steps");function C2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(C2,"Findings");var hd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function K2(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a($n,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/mc.length*100}%`}})},"bar"),a(E2,{step:e.step,waiting:e.waiting},"s"),a(Hn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a($n,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[hd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(C2,{review:e.review},"f"):null]},"b"),a(Hn,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(Sr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a($n,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:hd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Hn,{children:[r,a(Sr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a($n,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:hd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Ca,{text:e.blocked},"w"),a(Hn,{children:[r,a(Sr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a($n,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:hd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Hn,{children:[a(Sr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a($n,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Ea,{releases:e.
installedNotes},"n"),a(Hn,{children:[m("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),"Ready to use"]},"ok"),a(Sr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a($n,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Ea,{releases:e.notes},"n"),e.notes.length?null:m(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(Ca,{text:e.blocked},"w"),a(Hn,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(Sr,{},"fill"),a(fd,{update:e},"go")]},"f")]}}o(K2,"content");var N2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Nk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return D(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(N2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),D(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:K2(e,s?i:null)})}):null}o(Nk,"UpdateDialog");function Bk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=L(null),[f,g]=N(0);return D(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,mn(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[q,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[q]:null}catch{h.current=null}finally{l.current=!1,mn(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(Bk,"useMaintenance");function Rk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Rk,"parts");function Mk(e,t){let[n,r]=[Rk(e),Rk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Mk,"isNewer");function gm(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Mk(r.version,t)&&(!n||!Mk(r.version,n)))}o(gm,"releasesBetween");var gd=30*6e4,B2=15*6e4,R2=5e3,M2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Pk="updateLater";function bm(e){let t=Qe(e,vn);return t&&typeof t=="\
object"?t:null}o(bm,"pendingUpdate");function P2(e){let t=Qe(e,ao);return t&&Ce(e,ao,null),t&&Date.now()-Number(t.at??0)<B2?t:null}o(P2,"takeMarker");function T2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(T2,"queuedSentence");var xm={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Tk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=je(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ve({queryKey:[q,"plugin-update",p],queryFn:o(async()=>{let T=await Eu(
d);return T?{target:T,row:T0(await cn(T,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:gd,staleTime:gd/2,refetchOnWindowFocus:!1,retry:!1}),f=ve(
{queryKey:[q,"releases"],queryFn:o(async()=>(await Ut(mf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:gd,staleTime:gd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let T=P2(e);if(T)return{
phase:T.restart?"restart":"done",step:0,announce:!!T.restart,restartFor:"hermes",from:T.from??null};let Z=bm(e);return Z?{phase:"partial",step:0,error:Z.error??null}:{phase:"idle",step:0}}),[x,y]=N(()=>g.
phase==="done"),[A,w]=N(()=>Qe(e,Pk)),S=!!t.data?.restart_needed,v=L(!1),k=L({tried:!1,after:-1}),E=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);D(()=>{g.announce&&G.notify({kind:"w\
arning",message:`hermretro was updated. ${xm.hermes} to finish loading it.`})},[]);let K=h.data?.row??null,C=h.data?.target??null,B=f.data?.ok?f.data.releases:[],R=gm(B,u),j=R[0]?.version??null,P=!!C&&
(K?.update_available===!0||R.length>0&&!!K&&!K.pinned_sha),M=K?.update_target??null,_=!!(A&&(j&&A.version===j||M&&A.target===M||!j&&!M&&A.version===null)),F=n&&S&&!!d&&!d.linked,z=P&&g.phase==="idle"&&
(!_||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||F,I=ve({queryKey:[q,"update-busy"],queryFn:o(async()=>kn(await fc(E)),"queryFn"),enabled:n&&z,refetchInterval:R2,retry:!1}),W=g.raced&&
(I.dataUpdatedAt??0)>g.racedAt,$=!W&&g.raced||(Array.isArray(I.data)?I.data:[]);D(()=>{W&&b(T=>({...T,raced:void 0,racedAt:void 0}))},[W]);let Y=o(T=>r?M2(T):s||($.length?Js($,T):null),"blockedFor"),ae=Y(
"update"),Q=Bk({maintain:l,running:n,ready:P,revision:M??j,blocked:ae,busy:v,phase:g.phase,enabled:!S&&t.data?.auto_update&&!d?.linked&&!K?.pinned_sha&&Array.isArray(I.data),sampledAt:I.dataUpdatedAt,
confirmInstallIdle:i,queryClient:c}),H=o(()=>{let T={version:j,target:M};w(T),Ce(e,Pk,T)},"later"),le=o(async(T={})=>{if(v.current||!C)return;if(y(!0),ae){s||b(we=>({...we,queued:T}));return}v.current=
!0,mn(!0),b({phase:"updating",step:0});let Z=!!bm(e),ee;try{let we=null;try{we=await fc(E)}catch(Ie){ee={kind:"failed",error:`Could not reach the hermretro profile (${String(Ie?.message??Ie)})`}}ee??=
await gc({install:C,studio:we,options:T,resume:Z,busy:o(()=>kn(we),"busy"),confirmInstallIdle:i,onStep:o(Ie=>b(pe=>({...pe,step:Ie})),"onStep"),onWaiting:o(Ie=>b(pe=>({...pe,waiting:Ie})),"onWaiting"),
installed:o(()=>Ce(e,vn,{at:Date.now(),error:null}),"installed"),refused:o(()=>Ce(e,vn,null),"refused"),remember:o(Ie=>{Ce(e,vn,null),Ce(e,ao,{...Ie,from:u})},"remember")})}finally{v.current=!1,mn(!1)}
c.invalidateQueries({queryKey:[q]}),ee.kind==="partial"||bm(e)&&["failed","blocked"].includes(ee.kind)?(Ce(e,vn,{at:Date.now(),error:ee.error??null}),b({phase:"partial",step:0,error:ee.error??null})):
ee.kind==="updated"?b({phase:ee.restart||!ee.pageRefreshed?"restart":"done",step:2,restartFor:ee.restart?"hermes":"app",from:u}):ee.kind==="current"?(b({phase:"idle",step:0}),y(!1),H(),G.notify({kind:"\
success",message:"hermretro is already up to date."})):ee.kind==="busy"?b(we=>({phase:Z?"partial":"idle",step:0,error:Z?we.error??null:null,queued:Z?!1:T,raced:ee.chats,racedAt:I.dataUpdatedAt??0})):ee.
kind==="review"?b({phase:"review",step:0,review:ee}):b({phase:"failed",step:0,error:ee.error})},"start"),ne=o(async()=>{if(v.current)return;v.current=!0,mn(!0),b({phase:"updating",step:1});let T;try{let Z=null;
try{let ge=_e();Z=await fc(E)??{...ge.discovery.selection,owner:ge}}catch(ge){T={kind:"failed",error:`Could not reach the hermretro profile (${String(ge?.message??ge)})`}}let ee=await Eu(d);!T&&!ee&&p&&
p!==Ee&&(T={kind:"failed",error:`Could not reach the ${p} profile, where hermretro is installed`}),T??=await bc({install:ee,studio:Z,busy:o(()=>kn(Z),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ce(e,
ao,{result:"updated",restart:!1,at:Date.now(),from:u}),"loadedNow")})}finally{v.current=!1,mn(!1)}(T.kind!=="reloaded"||!T.pageRefreshed)&&Ce(e,ao,null),T.kind==="busy"?(k.current={tried:!1,after:Date.
now()},b({phase:"idle",step:0})):T.kind==="failed"?b({phase:"partial",step:0,error:T.error,reloadOnly:!0}):b({phase:T.kind==="reloaded"&&T.pageRefreshed?"done":"restart",step:2,restartFor:T.kind==="re\
start"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[q]})},"reload"),J=F&&["idle","failed"].includes(g.phase)&&Array.isArray(I.data)&&(I.dataUpdatedAt??0)>k.current.after&&!Y("reload");D(()=>{
S||(k.current={tried:!1,after:-1})},[S]),D(()=>{J&&!k.current.tried&&!v.current&&(k.current={...k.current,tried:!0},ne())},[J,Q]),D(()=>{g.queued&&g.phase==="idle"&&!ae&&!v.current&&le(g.queued)},[g.queued,
g.phase,ae]);let ue=g.phase,ce=o(()=>b(T=>T.phase==="done"?{phase:"idle",step:0}:T),"finished");return{visible:ue!=="idle"||P,ready:P,card:P&&ue==="idle"&&!g.queued&&!x&&!_,checked:!!K,linked:!!d?.linked,
phase:ue,step:g.step,blocked:g.queued&&ae&&!s?T2($,r):ae,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:j,notes:R,installedNotes:g.from?
gm(B,g.from,u):B.filter(T=>T.version===u),restartAdvice:xm[g.restartFor]??xm.hermes,open:x,setOpen:o(T=>{y(T),T||ce()},"setOpen"),start:o(()=>{le()},"start"),finish:o(()=>{g.reloadOnly?ne():le()},"fin\
ish"),agree:o(()=>{le(g.review?.retry??{})},"agree"),cancel:o(()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:H,whatsNew:o(()=>{e.os?.openExternal?.(Ks.releases)},"whatsNew"),openPlugins:o(()=>G.
navigate(ss),"openPlugins")}}o(Tk,"usePluginUpdate");function ym(e,t,n,r=null){let s=e==="build";return{page:e,visit:t,workspace:n,buildSelection:s?r:null,buildPending:[],buildPlayer:s?zf():null}}o(ym,"pageVisit");function _k({ctx:e}){let[t,n]=N({fast:!0,
pollDoctor:!1}),r=Ku(e),s=r.workspace,i=Ib(s,r.awaiting),l=de(()=>({...e,workspace:s,modelVisit:i}),[e,s,i]),c=Mf({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Vi.Provider,{value:c.backend==="ok",children:a(Fa.Provider,{value:c.canOpenPlayer,children:a(_2,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
o(_k,"StudioPage");function _2({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:s}){let i=je(),[l,c]=ra(e),[d,p]=N(()=>{let Ne=Qe(e,"page","build");return ym(rm(Ne)?Ne:"build",0,t.workspace)}),u=d.page,
{backend:h,canOpenPlayer:f,doctor:g,gateway:b,isCurrentGateway:x,status:y,statusKey:A}=n,w=y.isFetching||g.isFetching,S=h==="ok",v=oa({backend:h,doctor:g,memory:l,status:y}),k=nt(),E=S?y.data.via_profile??
null:null,K=S?!E&&!!y.data.profile?.is_studio:null;me(()=>{K!==null&&wf(k,K)},[k,K]);let C=L(null);(C.current===null||y.data&&!y.isFetching)&&(C.current=C1(y.data));let B=R1(C.current),R=B.find(Ne=>Ne.
id===u)??B[0],j=R.id,P=de(()=>j===u&&d.workspace===t.workspace?d:ym(j,d.visit+1,t.workspace),[j,u,d,t.workspace]);me(()=>{S&&P!==d&&p(Ne=>Ne===d?P:Ne)},[S,P,d]);let{buildSelection:M,buildPending:_,buildPlayer:F,
visit:z}=P,I=Me(Ne=>{p(ot=>ot.page==="build"&&ot.visit===z?Ne(ot):ot)},[z]),W=Me(Ne=>{I(ot=>ot.buildSelection===Ne?ot:{...ot,buildSelection:Ne})},[I]),$=o(Ne=>{I(ot=>({...ot,buildPending:Ne(ot.buildPending)}))},
"changeBuildPending"),Y=!!y.data?.hardware_enabled,ae=S&&(!!(g.data||g.verified)||g.isError),[Q,H]=N(null),le=L(null),ne=!!Q&&Q.session===s.data?.session&&Q.installation===s.data.installation&&Q.owner===
s.binding?.owner&&Q.revision===s.binding.revision,J=Zs(s.data)&&(!s.buildReady||ne)||ne&&s.data.state==="ready"&&s.data.studio_route||s.arrived&&h==="checking";D(()=>{Q&&(!ne||!J)&&H(null)},[Q,ne,J]);
let ue=J||s.state!=="ready"&&!s.buildReady&&!s.reconciling,ce=ne?"emulator":"build",T=v.find(Ne=>Ne.id==="toolchain"),Z=S&&T?.state==="todo",ee=s.state==="ready"&&S,ge=vu({ctx:e,enabled:ee,polling:ee&&
Z}),we=Tk({ctx:e,installing:ge.starting||ge.busy,installError:ge.updateBlock,confirmInstallIdle:ge.confirmIdle,maintain:s.request,running:ee,status:y}),Ie=To(S?Et:null);Sk({doctor:g,install:ge,setPolling:r,
studioActive:ee,toolchainStep:T});let pe=o((Ne,ot=null)=>{if(!B.some(dn=>dn.id===Ne))return;let ke=o(()=>{p(dn=>Ne===dn.page&&ot===null?dn:ym(Ne,dn.visit+1,t.workspace,ot)),Ce(e,"page",Ne)},"visitPage");
F&&(Ne!==u||ot!==null)?F.leave(ke):ke()},"go"),te=L(pe);te.current=pe,D(()=>Pf((Ne,ot)=>te.current(Ne,ot)),[]);let se=L(null);me(()=>{if(!s.arrived)return;let Ne="buildHandoff:"+s.data.installation,ot=s.
data.session;se.current===Ne+ot||Qe(e,Ne)===ot||(se.current=Ne+ot,Ce(e,Rr(t,"buildSelected"),"new"),Ce(e,Ne,ot),te.current("build","new"))},[e,s.arrived,s.data?.installation,s.data?.session]);let re=o(
()=>Ck(i,y,x),"refresh"),Be=o(()=>{c({hardwareWanted:!0}),G.navigate(os)},"setUpDevice"),$e=gk({backend:h,canOpenPlayer:f,status:y,statusKey:A,page:j,buildPlayer:F}),{pageLive:De,frameRef:He,readMetadata:oe,
retainingBuild:be,actionsReady:Te,canUseBackend:Oe,canHandoff:ze,canMovePlayer:fe}=$e,[Ge,Re]=N(!1),Sn=String(ie(cs).id),nn=!ue&&Ge,Bt=id(e),Ft=Nu(e,Bu,ja(y.data?.doctorTarget?.route??null,f)),Se=vk({
...$e,returning:s.returning,canOpenPlayer:f,ctx:e,gated:ue,go:pe,isCurrentGateway:x,optionsOpen:Ge,page:j,running:S}),qe=be||!S&&Se.playerVisible,bt={ambientStudio:!!K,draftFocus:le,preparing:J?s.data:
null,setupModel:s.setupModel,ctx:J||j==="build"?t:e,page:j,go:pe,refresh:re,refreshing:w,backend:h,doctor:g,gateway:b,status:y,viaProfile:E,install:ge,pluginUpdate:we,hardwareOn:Y,setUpDevice:Be,buildSelection:M,
buildPending:_,buildPlayer:F,retainingBuild:be,changeBuildPending:$,selectBuild:W,games:Se.shelf,gameList:Se.gameList,libraryError:Se.libraryError,gamesChanged:o(()=>{i.invalidateQueries({queryKey:[q,
"games"]})},"gamesChanged"),play:Se.play,player:{game:Se.game,gameError:Se.gameError,query:Se.player,focused:Se.bridge.focused,rebuilt:Se.rebuilt,capturesOpen:Se.capturesOpen,ask:Se.ask,fullScreen:o(()=>{
Se.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>Se.setDismissed(Se.currentBuild),"later"),reload:o(()=>Se.setEmu(Ne=>({id:Se.game.id,reload:Ne.reload+1})),"reloa\
d"),refresh:o(()=>{re(),Se.setEmu(Ne=>({id:Ne.id,reload:Ne.reload+1}))},"refresh"),toggleCaptures:o(()=>Se.setCapturesOpen(Ne=>!Ne),"toggleCaptures")}},zt=!ue&&(S||qe),Er=de(()=>({key:$e.playerTarget,
actionsReady:Te,canUseBackend:Oe}),[$e.playerTarget,Te,Oe]),fo=S?null:a(V1,{backend:h,gateway:b,onRefresh:re,refreshing:w,status:y},"off"),si=zt?a(ro.Provider,{value:Er,children:a(hm,{page:R,shell:bt},
j==="build"?j+t.workspace:j)},"page"):J?ne?a(Ak,{flow:s,ctx:e},s.data.session):a(hm,{page:rm("build"),shell:bt},"draft"):ue?a(Cu,{flow:s,ctx:e},"first-run"):fo,ho=J?ne?"flush":"build":ue?"cs-fr-pad":zt?
R.pad??null:null,Cr=ee&&ae&&!ue?v.find(Ne=>!Ne.hardware&&!Ne.complete):null,En=zt&&R.OverPlayer?a(R.OverPlayer,{shell:bt},"over"):null,go=Se.showPlayerStage||Se.frameKey?De?a(Fn,{ctx:e,frameKey:Se.frameKey,
frameRef:He,game:Se.game,gameError:Se.gameError,onLoad:Se.onFrameLoad,player:Se.player,ready:Se.bridge.frame.ready,stageRef:Se.stageRef,visible:Se.playerVisible,over:En},"player"):Se.onEmulator?a(no,{
onBring:o(()=>Ct("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Sm,{className:`h-full cs-studio-scroll${nn?" cs-opt-lock":""}`,style:{height:"100%",containerType:"siz\
e"},children:m("div",{className:"cs-page","data-page":J?ce:j,inert:s.reconciling||s.awaiting||void 0,style:{visibility:s.reconciling?"hidden":void 0,"--cs-hermes":`url("${z1.hermes}")`,"--cs-cart":Ie?
`url("${Ie.cart}")`:void 0},children:[a(Gc,{},"style"),!ue&&a(Kk,{update:we},"update-card"),!ue&&a(Nk,{update:we},"update-dialog"),a(kk,{reset:Bt},"reset-run"),J?a(mm,{pages:B.filter(Ne=>["build","gam\
es","emulator"].includes(Ne.id)),nav:{page:ce},progress:a(Su,{flow:s,onBuild:ne?()=>H(null):null},s.data.operation),onGo:o(Ne=>H(Ne==="emulator"?{session:s.data.session,installation:s.data.installation,
owner:s.binding.owner,revision:s.binding.revision}:null),"onGo")},"early-nav"):ue?null:a(mm,{nav:{page:j,playing:!!(go&&Se.game&&Se.player.data?.url)},onGo:o(Ne=>{Re(!1),pe(Ne)},"onGo"),onRefresh:re,progress:s.
buildReady?a(Su,{flow:s},s.data.operation):null,options:{toggle:o(()=>{!Ge&&g.verified&&g.refetch(),Re(Ne=>!Ne)},"toggle"),menu:Ge?a(mk,{ctx:t,onClose:o(()=>Re(!1),"onClose"),studio:{games:Se.gameList,
read:oe,ready:Te,scope:$e.metadataScope,status:y.data,statusKey:A,steps:v,updateSetup:c,deviceSoftware:Ft,reset:Bt}},Sn):null},pages:B,update:we,viaProfile:E},"nav"),m("div",{className:ho?`cs-pad ${ho}`:
"cs-pad",inert:nn||void 0,children:[a($1,{ctx:e},"background"),Cr?a(ku,{step:Cr},"repair"):null,si,ue?null:go,!ue&&ho&&ze&&Se.selected&&R.BelowPlayer?a(R.BelowPlayer,{shell:bt,canMovePlayer:fe},"side"):
null,!ue&&qe?fo:null,ho?null:a(_g,{ctx:e},"foot")]},"pad")]})})}o(_2,"StudioContents");var Pae={id:q,name:"hermretro",register(e){Rf(e),M1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(L1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:km,data:{
path:rs},render:o(()=>a(_k,{ctx:e}),"render")},{id:"nav",area:Cm,order:60,data:{codicon:"game",label:"HermRetro",path:rs}},{id:"open",area:vm,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>G.navigate(rs),"run")}}])}};export{Pae as default};
