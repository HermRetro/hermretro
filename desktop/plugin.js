/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 29d8db66c43a4f33e2bb167bcdbd46fb77ef099aae0987b1017bb9a816810417
 * body: sha256 d17c4a1f694664fe9113885267145016fbf83285ddb98022014d58a3f63e3b98
 */
var Lk=Object.defineProperty;var o=(e,t)=>Lk(e,"name",{value:t,configurable:!0});import{atom as ye,Button as U,Codicon as G,CopyButton as Yo,Dialog as ht,DialogContent as gt,DialogFooter as zt,DialogHeader as lt,DialogTitle as ct,host as D,Input as Ka,ListRow as Mf,MessageTextContent as ri,
PALETTE_AREA as Pf,randomUuid as qn,ROUTES_AREA as _f,SandboxedFrame as Tf,ScrollArea as If,SegmentedControl as Df,SIDEBAR_NAV_AREA as Of,Tip as Ct,useQuery as Ne,useQueryClient as Ue,useTheme as Gf,useValue as de}from"@hermes/plugin-sdk";
import{createContext as Bt,createElement as $2,memo as vr,useCallback as Re,useContext as He,useEffect as I,useId as Na,useLayoutEffect as me,useMemo as pe,useRef as F,useState as K,useSyncExternalStore as Lf}from"react";
import{Fragment as Ve,jsx as a,jsxs as f}from"react/jsx-runtime";function Fk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(Fk,"createEv\
ents");var oi=Fk(),Qo=o((e,t)=>oi.on(e,t),"on"),$n=o((e,t)=>oi.emit(e,t),"emit");function Sn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(Sn,"createRegistration");var H="hermretro",Vo="/hermretro",kt="demo",po={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Pe="hermretro",Ff=`hermes plugins enable ${H}`,Jo=`/settings?tab=plugins&agent=${H}&profi\
le=${Pe}`,Ba="/settings?tab=providers",Xo=`/capabilities?tab=plugins&plugin=${H}`,Se="HermRetro";function Ra(e="accounts",t=Pe,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Ra,"providerSettings");var we=Object.freeze({asset:`plugin.${H}.asset`,asset_info:`plugin.${H}.asset_info`,asset_restore:`plugin.${H}.asset_restore`,assets:`plugin.${H}.assets`,benchmark:`plugin.${H}.benchmark`,benchmark_batch_delete:`\
plugin.${H}.benchmark_batch_delete`,benchmark_compare:`plugin.${H}.benchmark_compare`,benchmark_cover:`plugin.${H}.benchmark_cover`,benchmark_export:`plugin.${H}.benchmark_export`,benchmark_keep:`plug\
in.${H}.benchmark_keep`,benchmark_lineup_delete:`plugin.${H}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${H}.benchmark_lineup_save`,benchmark_play:`plugin.${H}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${H}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${H}.benchmark_prompt_save`,benchmark_rate:`plugin.${H}.benchmark_rate`,benchmark_run:`plugin.${H}.benchmark_run`,benchmark_run_start:`\
plugin.${H}.benchmark_run_start`,benchmark_run_stop:`plugin.${H}.benchmark_run_stop`,benchmark_runs:`plugin.${H}.benchmark_runs`,benchmark_setup_save:`plugin.${H}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${H}.benchmark_timeline`,benchmark_transcript:`plugin.${H}.benchmark_transcript`,build:`plugin.${H}.build`,build_restore:`plugin.${H}.build_restore`,builds:`plugin.${H}.builds`,capture_image:`p\
lugin.${H}.capture_image`,captures:`plugin.${H}.captures`,device_install:`plugin.${H}.device_install`,doctor:`plugin.${H}.doctor`,first_run:`plugin.${H}.first_run`,game_build_status:`plugin.${H}.game_\
build_status`,game_check_updates:`plugin.${H}.game_check_updates`,game_delete:`plugin.${H}.game_delete`,game_go_back:`plugin.${H}.game_go_back`,game_image:`plugin.${H}.game_image`,game_inspect:`plugin\
.${H}.game_inspect`,game_install:`plugin.${H}.game_install`,game_jobs:`plugin.${H}.game_jobs`,game_share:`plugin.${H}.game_share`,game_share_setup:`plugin.${H}.game_share_setup`,game_thumb:`plugin.${H}\
.game_thumb`,game_update:`plugin.${H}.game_update`,game_updates:`plugin.${H}.game_updates`,games:`plugin.${H}.games`,install:`plugin.${H}.install`,page_art:`plugin.${H}.page_art`,player:`plugin.${H}.p\
layer`,plugin_setting:`plugin.${H}.plugin_setting`,presentations:`plugin.${H}.presentations`,releases:`plugin.${H}.releases`,remove_tools:`plugin.${H}.remove_tools`,reset:`plugin.${H}.reset`,reset_plan:`\
plugin.${H}.reset_plan`,skins_folder:`plugin.${H}.skins_folder`,status:`plugin.${H}.status`,studio_claude_sign_in:`plugin.${H}.studio_claude_sign_in`,studio_profile:`plugin.${H}.studio_profile`}),zf=we.
asset,jf=we.asset_info,Uf=we.asset_restore,Wf=we.assets,qf=we.benchmark,$f=we.benchmark_batch_delete,Hf=we.benchmark_compare,Yf=we.benchmark_cover,Qf=we.benchmark_export,Vf=we.benchmark_keep,Jf=we.benchmark_lineup_delete,
Xf=we.benchmark_lineup_save,Zf=we.benchmark_play,em=we.benchmark_prompt_delete,tm=we.benchmark_prompt_save,nm=we.benchmark_rate,rm=we.benchmark_run,Ma=we.benchmark_run_start,om=we.benchmark_run_stop,sm=we.
benchmark_runs,im=we.benchmark_setup_save,am=we.benchmark_timeline,Ad=we.benchmark_transcript,lm=we.build,cm=we.build_restore,dm=we.builds,pm=we.capture_image,um=we.captures,fm=we.device_install,si=we.
doctor,Hn=we.first_run,mm=we.game_build_status,hm=we.game_check_updates,ii=we.game_delete,gm=we.game_go_back,bm=we.game_image,uo=we.game_inspect,ai=we.game_install,xm=we.game_jobs,li=we.game_share,fo=we.
game_share_setup,ym=we.game_thumb,Sd=we.game_update,Z2=we.game_updates,wm=we.games,Yn=we.install,vm=we.page_art,sn=we.player,km=we.plugin_setting,Pa=we.presentations,Am=we.releases,ci=we.remove_tools,
Sm=we.reset,Ed=we.reset_plan,Em=we.skins_folder,Rt=we.status,di=we.studio_claude_sign_in,_a=we.studio_profile;var zk=Sn(),mo,jk=0,Ta,jt=ye(0),Ia=ye(0),Zo=new Map,Qn=new Map;function Cm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Cm,"newDiscovery");function es(){try{
return D.state.profile?.get?.()??null}catch{return null}}o(es,"activeProfile");var Xt=o(()=>D.activeConnectionId?.()??D.state.connectionId?.get()??null,"ambientConnection");function _e(){let e=Xt(),t=es();
if(mo?.connectionId!==e||mo?.profile!==t){let n=mo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Zo.set(n.key,s):Zo.delete(n.key)}mo=
{connectionId:e,profile:t,key:r,id:++jk,stamp:Symbol(),discovery:Cm(Zo.get(r))},n&&Ta?.(n)}return mo}o(_e,"routingVisit");var Ga={get:_e,listen(e){let t=D.state.connectionId?.listen?.(e),n=D.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Km(e,t){Ta=t;let n=zk(e,()=>{let r=mo;mo=void 0,Ta=void 0,Zo.clear();for(let{pending:s}of Qn.values())for(let i of s)i();Qn.clear(),r&&t(r)});n.add(D.state.
connectionId?.listen?.(_e)),n.add(D.state.profile?.listen?.(_e))}o(Km,"watchRouting");var bt=o(()=>_e().discovery,"currentRouting");function Nm({owner:e=_e(),rescan:t=!1}={}){if(e!==_e())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Cm(null,t?0:r,n),Ta?.(e),e.discovery}o(Nm,"forgetRoute");var Cd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Da=o((e,t)=>Cd(t?.connectionId??
e.connectionId,et(t)??e.profile),"targetRouteKey"),Oa=o((e,t)=>(Qn.get(e)?.deletedAt??0)>t,"deletedAfter"),Cn=o((e,t,n=0)=>!Oa(Da(e,t),n),"routeStillPresent");async function Kd(e,t,n={},r,s=jt.get()){
let i=Da(e,t),l=o(()=>!Oa(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Qn.get(i)??{deletedAt:0,pending:new Set};Qn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?D.requestProfile(t,Rt,n,r):D.request(Rt,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Qn.get(i)===c&&Qn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Kd,"readRouteStatus");function Bm(e,t){let n=_e(),r=Cd(t?.connectionId??e.connectionId,et(t)??Pe),s=Qn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=jt.
get()+1,Qn.set(r,s);let i=o((c,d)=>c?.route&&Cd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Zo)i(d)&&Zo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();jt.set(s.deletedAt)}o(Bm,"forgetDeletedStudio");var En=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Rm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ia.set(Ia.get()+1))}o(Rm,"setAmbientStudio");function xt(){
let{selection:e,ambientStudio:t}=bt();return e?.profile===Pe?e:t||es()===Pe?{route:null,profile:null}:null}o(xt,"studioTarget");var Mm=3e4;function et(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(et,"routeProfile");async function Uk(e,t){if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return[];let n=await D.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(et(s)===Pe)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(Uk,"profileRoutes");async function*Pm(e,t,n){let r=jt.get(),s=new Set;
for(;t();){let i=jt.get(),l=await Uk(e,t),c=n?l.filter(d=>et(d)===Pe):l.filter(d=>(d?.profile??et(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Da(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Kd(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:et(
d),stillPresent:h,revision:r})}catch{}if(n&&!Oa(p,r))return}}if(!c.some(d=>Oa(Da(e,d),i)))return}}o(Pm,"probeRoutes");async function Nd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Nd(e),"resume")}}o(Nd,"nextCandidate");function _m(e,t){return Nd(Pm(e,t,!1))}o(_m,"findRoute");function Tm(e,t){return Nd(Pm(e,t,!0))}o(Tm,"readStudioRoute");var za=Bt(()=>!0);function ke(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ke,"describeRequestError");var Im=ye(
null);function Om(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:es(),connectionId:Xt()}}o(Om,"backendTarget");async function Bd(e,t,n,r,s=null,i=null){let l=Om(
s,i);return t===Rt?{...await Kd(e,s,n,r),profile:i,target:l}:{data:s?await D.requestProfile(s,t,n,r):await D.request(t,n,r),profile:i,target:l}}o(Bd,"requestBackend");function Ut(e,t={},n){let r=_e(),
s=r.discovery;return Gm(r,s,()=>bt()===s,e,t,n)}o(Ut,"callBackend");function Dm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Dm,"keepFallbackProbe");async function Wk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Mm)return;t.scannedAt=Date.now(),Dm(t,_m(e,()=>bt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Dm(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Wk,"discoverFallback");async function Gm(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Pe)try{return await Bd(e,r,s,i,l.route,l.profile)}catch(d){if(!ke(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Bd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Rt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ke(d).notLoaded||!n()||!t.selection?.route&&(await Wk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Bd(e,r,s,i,p.route,p.profile)}catch(u){throw ke(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Gm,"callDiscoveredBackend");async function qk(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Gm(e,t,n,Rt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Pe){
let p=t.adoption??={first:Tm(e,()=>bt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Pe&&(t.scan=null,t.selection={route:u.route,profile:Pe}),t.selection.route===u.route))return{data:{...u.data,via_profile:Pe,doctorTarget:Om(u.
route,Pe)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(qk,"fetchStatus");var Kn=[H,"status"],
ho=[H,"doctor"],$k=Sn(),La;function Rd(e,t){return!t?.doctorTarget||Cn(e,t.doctorTarget.route,t.routeRevision)}o(Rd,"statusTargetPresent");function Md(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Md,"statusMatchesSelectio\
n");function Lm(e){Km(e,n=>{La?.cancelQueries({queryKey:Kn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),$k(e,()=>{La=void 0}).add(jt.listen(()=>{La?.invalidateQueries(
{queryKey:Kn,predicate:o(({queryKey:n,state:r})=>!Rd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Lm,"startBackend");function Fa({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Fa,"cancelQuery");async function Hk(e,t,n){let r=_e();if(r.profile!==t||r.connectionId!==n)return Fa(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>bt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await qk(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Hk,"fetchStatusForQuery");async function pi(e,t,n){
if(!t())return Fa(e),null;try{let r=await n();return t()?r:null}finally{t()||Fa(e)}}o(pi,"fetchWhileCurrent");async function Yk(e,t){if(e?.route)return D.requestProfile(e.route,si,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return pi(t,()=>e.profile===es()&&e.connectionId===Xt(),()=>D.request(si,{},6e4))}o(Yk,"fetchDoctor");function Pd(e,t=es()){let n=e?.doctorTarget;return{queryKey:[
...ho,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Yk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Pd,"doctorQueryOptions");function Qk(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:Kn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(Qk,"lastStatu\
s");function Fm({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=Ue();I(()=>{La=s},[s]);let i=de(D.state.gateway);de(D.state.connectionId??Im),de(D.state.profile??Im),de(jt);let l=_e(),{connectionId:c,
profile:d}=l,p=de(D.state.focusedSessionId),u=i==="open",h=o(()=>l===_e(),"isCurrentGateway"),m=[...Kn,p??null,d,c],g=Ne({queryKey:m,queryFn:o(w=>Hk(w,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>Qk(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,k=o(()=>h()&&n&&u&&x&&!g.isError&&Rd(l,b)&&(!y||Md(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),v=!!(y&&Rd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),E=Ne({...Pd(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&v,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
A="checking";return u?g.isError?A=ke(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?A="error":x&&(A="ok"):A="offline",{backend:A,canOpenPlayer:k,connected:u,doctor:E,gateway:i,isCurrentGateway:h,
status:g,statusKey:m}}o(Fm,"useBackend");async function yt(e,t={},n){let r=bt().selection?.route;return r?D.requestProfile(r,e,t,n):D.request(e,t,n)}o(yt,"callStudio");function ja(e,t){let n=_e();return r=>n!==
_e()||!t()?(Fa(r),null):yt(sn,{id:e},3e4)}o(ja,"studioPlayerRequest");async function _d(e=yt,{catalog:t=!1}={}){let n=await e(wm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(_d,"readGamesShelf");async function De(e,t={},n,r){let s=xt();if(!s)throw new En;return s.route?r?D.requestProfile(s.route,
e,t,n,r):D.requestProfile(s.route,e,t,n):D.request(e,t,n)}o(De,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=ke(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function We(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(We,"stored");function Ae(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Ae,"remember");var ui=null;function zm(e){return ui=e,()=>{ui===e&&(ui=null)}}o(zm,"lendGo");async function Id(e,t){try{return await D.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Id,"insertText");
async function Vk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Id(t,n))return!0}return!1}o(Vk,"insertWhenMount\
ed");function Ua(e,t){return{target:{profile:e?Pe:null,chatRoute:e},canUseBackend:t}}o(Ua,"studioChat");var Td=o(()=>D.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Dd(e,t,{
fresh:n=!1,target:r=xt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);D.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Id(null,t)){Td();return}if(!s())return;
let c=D.state.focusedSessionId.get();if(c&&await Id(c,t)){Td();return}}if(!s())return;if(typeof D.newChat=="function")try{if(await(i?D.newChat(r.chatRoute??i):D.newChat()),await Vk(e,"new",t,s)){Td();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);D.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Dd,"sendPromptToChat");var Mt=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function $t(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?Dd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Mt(t)){if(n&&$n("games.chatPromptRequested",{game:t,prompt:n}),ui){ui("build",t.id);return}Ae(e,"page","build")&&Ae(e,"buildSelected",t.id),D.
navigate(Vo)}}}o($t,"openGameChat");var jm=5e3,Um="modelCatalogs",Jk=4,Od=new Map,Gd=null,fi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Wa=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Ld=o((e,t)=>Wa(e).find(n=>n?.slug===
t.slug),"rowOf");function Wm(e){Gd=e??null,Od.clear()}o(Wm,"keepCatalogs");function qm(){let e=We(Gd,Um);return Array.isArray(e)?e.filter(Array.isArray):[]}o(qm,"saved");var $m=o(e=>Od.get(e)??{providers:qm().
find(([t])=>t===e)?.[1]},"settledOn");function Hm(e,t){let n=fi(e),r=fi(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Hm,"keepListed");function Xk(e,t){let n=$m(e),r=Wa(t).map(s=>s.total_models>fi(s).length?Hm(Ld(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Od.set(e,{providers:r}),Ae(Gd,Um,[...qm().filter(([s])=>s!==e).slice(1-Jk),[e,r]])}o(Xk,"settle");var Zk=o((e,t)=>Wa(
t).length?{...t,providers:t.providers.map(n=>Hm(Ld(e,n),n))}:t,"keepModels"),eA=o((e,t)=>Wa(t).some(n=>fi(Ld(e,n)).some(r=>!fi(n).includes(r))),"leavesOut");function qa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:$m(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<jm;return h&&!m&&!eA(p.first,u)?(s?.promise===i&&Xk(l,u),{answer:u,source:l,since:null}):{answer:Zk(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?jm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(qa,"catalogRead");var Pt=ye(null),$a=new Set,mi=new Map;function Ha(e,t=()=>{}){let n=[...$a].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(Ha,"afterSaves");var Kt=o((e,t=()=>{})=>{if(Pt.get()!==e&&!mi.has(e)){let n=o(s=>()=>{mi.delete(e),s()},
"settled"),r=Ha(n(()=>Pt.set(e)),n(t));r&&mi.set(e,r)}},"claimLive"),Zt=o(e=>{mi.get(e)?.(),mi.delete(e),Pt.get()===e&&Pt.set(null)},"releaseLive"),ts=o((e,t)=>Pt.get()===e?Ha(t):t(),"leaveLive");var ns=ye({});function Ym({gameId:e,...t}){ns.set({...ns.get(),[e]:t})}o(Ym,"notePresented");function Qm(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(
Pa,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ke(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:ns.get(),since:n,
capture:s,startedChat:e}}o(Qm,"selectionState");async function Fd(e,t){let n=Qm(e,t);return await n.capture(),n}o(Fd,"playerSelection");function Vm(){let e=ye(Qm()),t=ye(null),n=null,r=o(i=>ts(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Fd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Vm,"createBuildPlayerVisit");var Jm=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Xm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Zm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var eh=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var zd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var th="96px",nh=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${th}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${th}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${ee};justify-content:center;width:100px}.cs-b-shelf-more:\
hover,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var rs=[],jd=new Set,rh=o(()=>{for(let e of jd)e()},"changed");function Ud(){return rs.length?rs[rs.length-1].id:null}o(Ud,"wantedBackground");function oh(e){return jd.add(e),()=>jd.delete(e)}o(oh,"on\
BackgroundChange");function kr({id:e}){return me(()=>{let t={id:e};return rs.push(t),rh(),()=>{rs.splice(rs.indexOf(t),1),rh()}},[e]),null}o(kr,"Background");var os=ye(null);function hi(e,t){if(e!==_e())return;let n=os.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&os.set({owner:e,ids:t,token:Symbol()}):n&&os.set(null)}o(hi,"rec\
ordProviders");function ss(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(ss,"confirmedProvider");function sh(e,t){if(!t||t.owner!==_e())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,ss(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(sh,"selectedCatalog");function Wd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Wd,"allowedDraft");function ih(e,t){let n=os.
get();if(!(!n&&!e?.token)&&(n?.owner!==_e()||n.token!==e?.token||!Wd(e,t)))throw new Error("Choose an available model from your selected providers.")}o(ih,"requireDraftRoute");var ah=o(()=>xt()?.route?.connectionId??Xt(),"answering");function Ar(e,t=!0,n={}){let r=de(os),s=de(D.state.gateway);de(jt),de(Ia);let i=xt(),l=ah(),c=qa(Ue(),[H,"models",l,e??"profile"],()=>l,()=>De(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ne({...c,queryFn:o(u=>pi(u,()=>ah()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=pe(()=>e?d.data:sh(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===_e()?{...d,data:p}:d}o(Ar,"useModelOptions");var tA="/settings?tab=providers";function nA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(nA,"noProviderReady");function lh(){
let e=Ar(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!nA(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"\
warning",size:14}),f("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Pe} profile yet.`}),` ${Se} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Pe}.`]}),f(U,{onClick:o(()=>D.navigate?.(tA),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(lh,"ProviderNotice");var ch="buildStartWith",go=ye(!1),qd=null,dh=null;function ph(e){dh=e}o(ph,"setStartPlanListener");function uh(e){qd=e??null;try{go.set(qd?.storage?.get(ch,null)==="plan")}catch{}}o(uh,"restoreStartPl\
an");function fh(){let e=o(t=>{go.set(t),Ae(qd,ch,t?"plan":"build"),dh?.(t)},"choose");return[de(go),e]}o(fh,"useStartPlan");var Vn=ye({idea:"",plan:!1,rev:0}),gi=ye(!1),mh="buildNewGame",$d=null,rA=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function oA(e){
Ae($d,mh,e.idea||e.plan!==go.get()?{idea:e.idea,plan:e.plan}:null)}o(oA,"save");function hh(e){$d=e??null,uh(e),ph(t=>{Vn.get().idea||bi({plan:t})});try{let t=$d?.storage?.get(mh,null);Vn.set({...rA(t&&
typeof t=="object"?t:{plan:go.get()}),rev:Vn.get().rev})}catch{}}o(hh,"restoreNewGameDraft");function bi(e){let t=Vn.get(),n={...t,...e,rev:t.rev+1};Vn.set(n),oA(n)}o(bi,"editNewGameDraft");function gh(e){
Vn.get().rev===e&&bi({idea:"",plan:go.get()})}o(gh,"clearNewGameDraft");var sA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ya({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=de(Vn),i=s.idea,l=s.plan?"plan":"build",c=o(g=>bi({idea:g}),
"setIdea"),d=o(g=>bi({plan:g==="plan"}),"setMode"),p=de(gi),u=F(null);me(()=>{let g=u.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[i]),me(()=>{let g=u.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let h=o(async()=>{if(!t||gi.get()||!i.trim()||r)return;let{rev:g}=Vn.get();gi.set(!0);try{await t({idea:i,name:"",plan:l==="plan"})===!0&&gh(
g)}finally{gi.set(!1)}},"start"),m=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"\
making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:p,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),h())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:u,rows:3,value:i}),f("div",{className:"\
cs-b-comp-row",children:[n,a("span",{className:"cs-grow"}),a("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||p||r||!i.trim(),onClick:o(()=>{h()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[a(G,{name:"arrow-up",size:14},"ico\
n"),a("span",{className:"cs-sr",children:p?"Starting…":"Start"},"label")]})]})]}),t&&a(lh,{},"providers"),a("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:sA.map(
g=>f("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:m,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:g.title}),a("span",{children:g.text}),a("em",{children:g.ends})]})]},g.id))})]})}o(Ya,"BuildNewGame");function Qa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Qa,"backgroundOf");var iA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,aA=/^#[0-9a-f]{6}$/i;var Sr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),xi=o(e=>typeof e=="string"&&e.length<=4e6&&iA.test(e)?e:"","cleanImage"),bh=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&aA.test(t)):null,"cleanColors");function xh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Sr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Sr(
n,600)]))}o(xh,"cleanMetadata");function lA(e,t){let n=bh(e?.colors),r=bh(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Sr(e?.id,200),name:Sr(e?.name,120),role:Sr(e?.role,40),
metadata:xh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:xi(e?.image)}}o(lA,"cleanMark");var Hd=o(e=>Array.isArray(e)?e.slice(0,20).map(lA).filter(t=>t.id):[],"cleanMarks");function yh(e){
return{target:{name:Sr(e?.target?.name,120),role:Sr(e?.target?.role,40),metadata:xh(e?.target?.metadata)},note:Sr(e?.note,2e3),image:xi(e?.image)}}o(yh,"cleanNote");var wh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},vh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},kh=o(e=>Object.hasOwn(vh,e)?vh[e]:e.length===1?e.toUpperCase():e,"cap"),cA=new Set(["shift","control","alt","meta","tab","escape"]);function Yd(e){
let t=new Map;for(let[r,s]of Object.entries(wh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!cA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(wh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(kh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Yd,"bindingsFor");var Ah=Yd(),yi=Ah.buttons;function Sh(e,t=Ah){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?kh(n):null}
o(Sh,"gameKey");var dt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),_t=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),RM=Object.freeze(["full","screen","device"]),MM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),bo=160,an=144,Eh=850/1440,Ch=.621177;var pA="input, textarea, select, [contenteditable]",uA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",fA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Kh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),mA=2500;function hA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Qa(e.parentElement,getComputedStyle).css,ink:t.color}}o(hA,"appColours");function gA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(gA,"themeCss");function Qd(e,t){let n=e.target;return!Sh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(pA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(uA):!e.key.startsWith("Arrow")||!n?.closest?.(fA)}o(Qd,"forwardsGameKey");function Nn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=K(!1),[
d,p]=K(Kh),[u,h]=K([]),m=F(new Map),g=F(0),b=F({}),x=F(),y=F(!s),k=F(!1),v=F(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let E=Re(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),A=Re((B,T={})=>E({cs:"cmd",...T,type:B}),[]),w=Re(()=>A(b.current.visible?dt.RELEASE:dt.HOLD),[]),C=F(""),R=Re(B=>{let T=t.current?gA(hA(t.current)):"";T&&!(B&&T===C.current)&&(C.current=T,A(dt.THEME,
{css:T}))},[]),M=Re(()=>{for(let{key:B,code:T}of v.current.values())A(dt.KEY,{key:B,code:T,down:!1});v.current.clear()},[]),N=Re(()=>{x.current=void 0,p(Kh),h([]),v.current.clear(),k.current=!1;for(let B of m.
current.values())B();m.current.clear()},[]);I(N,[i,N]),I(()=>{if(!s)return;let B=o(T=>{y.current=!!(s.current&&T.target&&s.current.contains(T.target)),y.current||M()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let S=Re((B,T,O=mA)=>new Promise(z=>{let j=++g.
current;m.current.set(j,(V=T)=>z(V)),A(B,{id:j}),e.setTimeout(()=>{m.current.has(j)&&(m.current.delete(j),z(T))},O)}),[]);I(()=>{let B=o((z,j)=>{let V=m.current.get(z);V&&(m.current.delete(z),V(j))},"\
answer"),T={[_t.LISTENING]:z=>{N(),k.current=z.saves===!0,w(),R(!1)},[_t.FOCUS]:z=>c(!!z.value),[_t.SNAP]:z=>B(z.id,xi(z.url)),[_t.STATE]:z=>{R(!1),x.current=Yd(z.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[_t.MARKS]:z=>h(Hd(z.marks)),[_t.TAKEN]:z=>B(z.id,{image:xi(z.image),marks:Hd(z.marks)}),
[_t.FLUSHED]:z=>B(z.id,z.kept===!0),[_t.NOTE]:z=>{b.current.onAnnotate?.(yh(z))},[_t.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},O=o(z=>{let j=t.current,
V=z.data;j&&z.source===j.contentWindow&&V&&typeof V=="object"&&T[V.cs]?.(V)},"onMessage");return window.addEventListener("message",O),()=>window.removeEventListener("message",O)},[]),I(()=>{if(!n)return;
let B=o(T=>{let O=T.type==="keydown",z=T.code||T.key,j=v.current.get(z);if(!O&&j){v.current.delete(z),A(dt.KEY,{...j,down:!1});return}!t.current||!y.current||!Qd(T,x.current)||(T.preventDefault(),T.repeat||
(O&&v.current.set(z,{key:T.key,code:T.code}),A(dt.KEY,{key:T.key,code:T.code,down:O})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",M),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",M),M()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
R(!0);let B=new MutationObserver(()=>R(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[n,i]),
I(w,[n,i]),I(()=>{let B=o(()=>k.current?{kept:S(dt.FLUSH,!1),resume:o(()=>A(dt.RESUME),"resume")}:null,"save");return $a.add(B),()=>$a.delete(B)},[]);let L=Re(B=>A(dt.PRESS,{action:B}),[]),P=Re(()=>S(
dt.SNAP,""),[]),_=Re(()=>S(dt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:L},marks:u,snap:P,send:A,press:L,takeMarks:_}}o(Nn,"usePlayerBridge");function bA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(bA,"createSlots");var Vd=bA();
function Er({name:e,props:t={},slots:n=Vd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Er,"Slot");var Nh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Xe({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Nh,pathLength:100}),a("path",{className:"run",d:Nh,pathLength:100})]}),a("span",{children:e})]})}
o(Xe,"Working");var Ht=Bt(null),np=Bt(!1),Jn=new Map,Bn=new Map,Ja=new Set,Cr=new Set,Zd=ye(0),Bh=200,Jd=32*1024*1024,xA=15e3,wi={state:"loading"},Rh={state:"none"},Va=0,Xd=0,ep=!1,Mh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),tp=o(e=>Jn.get(e)??Bn.get(e),"findAsset"),Ph=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>xA,"expired");function rp(e){let t=Bn.get(e);t&&(Va-=t.bytes,Bn.delete(e),Ja.delete(e))}o(rp,"dropCac\
hedAsset");function yA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Bn.size<Bh&&Va+r<=Jd;if(!(r>Jd||!e.listeners.size&&!s))for(e.bytes=r,Bn.set(e.
key,e),e.listeners.size||Ja.add(e.key),Va+=r;Bn.size>Bh||Va>Jd;)rp(Ja.values().next().value??Bn.keys().next().value)}o(yA,"keepCachedAsset");async function wA(e){let{path:t,version:n,root:r}=e,s=Rh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await De(zf,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Jn.get(e.key)===e&&!(!e.listeners.size&&(Jn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),yA(e);for(let i of e.listeners)i(s)}}o(wA,"loadAsset");
function vA(){for(ep=!1;Xd<4&&Cr.size;){let e=Cr.values().next().value;if(Cr.delete(e),!e.listeners.size){Jn.delete(e.key);continue}Xd+=1,wA(e).finally(()=>{Xd-=1,_h()})}}o(vA,"pumpAssets");function _h(){
!ep&&Cr.size&&(ep=!0,queueMicrotask(vA))}o(_h,"scheduleAssetPump");function op(e,t,n,r){let s=Mh(e,t,n),i=tp(s),l=Ph(i);if(i?l?(rp(s),i.result=wi,i.failedAt=0,Cr.add(i)):Bn.delete(s)&&(Bn.set(s,i),Ja.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:wi,failedAt:0},Cr.add(i)),Jn.set(s,i),i.listeners.add(r),_h(),l)for(let c of i.listeners)c(i.result);else i.result!==wi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Jn.get(s)!==i||(Cr.delete(i)||i.result!==wi)&&Jn.delete(s)})}}o(op,"subscribeAsset");function Xa(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Bn)n(s)&&rp(r);for(let[r,s]of Jn)n(s)&&(Jn.delete(r),Cr.delete(s));Zd.set(Zd.get()+1)}o(Xa,"forgetAsset");
function sp(){return de(Zd)}o(sp,"usePutBack");function Tt(e,t){let n=sp(),r=He(Ht),s=He(np),i=e?Mh(e,t,r):null,l=i&&!s?Ph(tp(i)):!1,c=Re(d=>e&&!s?op(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Lf(c,()=>i?tp(
i)?.result??wi:Rh)}o(Tt,"useAsset");function Kr(e,t){let n=He(Ht),r=Tt(e,t),{state:s,asset:i}=r,l=F(null);me(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Kr,"useAssetPreview");var ip=ye(!1);function It(){return!!ip.get()}o(It,"isUpdating");function Za(){return!!de(ip)}o(Za,"useUpdating");function ln(e){ip.set(!!e)}o(ln,"setUpdating");var cn="hermretro is updating. You can s\
tart again in a moment.";var Nr=o(e=>e.key??e.path,"attachmentKey");function ap(e,t){let n=new Set(e.map(Nr));return[...e,...t.filter(r=>!n.has(Nr(r)))]}o(ap,"mergeAttachments");var Th=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var lp=new Set(["openai-codex","openai-api"]),xo=o((e,t)=>lp.has(e)&&t?.fast===!0,"hasFastMode"),vi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!xo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var ki="chromatic_present_game",yo="chromatic_rom_build",Ih=new Set([yo,"chromatic_web_preview"]),el="chromatic_build_report",Br="delegate_task";var tl=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],dp="async_delegation_complete",kA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ze=o(e=>typeof e=="string"?e:"","text"),dn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Xn=o((e,t=220)=>{let n=Ze(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ai(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ai,"helperStatus");var Oh=o(e=>e.status!=="working","settled");function AA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(AA,"withTail");
function SA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(SA,"activityOf");function Gh(e={},t,n=Date.now()){let r=t.payload??{},s=Ze(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Oh(i))return e;let c=t.type==="subagent.complete",d=c?Ai(Ze(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ze(r.tool_name)?{name:r.tool_name,text:Xn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Xn(r.text)?{text:Xn(r.
text)}:null,h=dn(r.duration_seconds),m={id:s,parentId:Ze(r.parent_id)||i?.parentId||null,depth:dn(r.depth)??i?.depth??1,goal:Ze(r.goal)||i?.goal||"",model:Ze(r.model)||i?.model||null,delegationId:Ze(r.
delegation_id)||i?.delegationId||null,childSession:Ze(r.child_session_id)||i?.childSession||null,taskIndex:dn(r.task_index)??i?.taskIndex??0,taskCount:dn(r.task_count)??i?.taskCount??1,status:d,activity:SA(
i?.activity??null,t.type,p,u),tail:p?AA(i?.tail??[],p):i?.tail??[],summary:c&&Xn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Gh,"reduceHelpers");function Lh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ze(s?.subagent_id),l=r[i];
if(!i||l&&Oh(l))continue;let c=Ai(Ze(s.status)),d=dn(s.started_at),p=Ze(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ze(s.parent_id)||l?.parentId||null,depth:dn(s.depth)??l?.depth??1,goal:Ze(s.goal)||l?.goal||"",model:Ze(s.model)||l?.model||null,delegationId:Ze(s.delegation_id)||l?.delegationId||null,childSession:Ze(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Lh,"rosterHelpers");function Dh(e,t){return{
index:dn(e.task_index)??t,status:Ai(Ze(e.status)||(e.error?"failed":"completed"),!0),summary:Xn(e.summary||e.error,400)||null,duration:dn(e.duration_seconds),subagentId:Ze(e.subagent_id)||null,model:Ze(
e.model)||null}}o(Dh,"outcomeOf");var cp=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Fh(e){if(!e||typeof e!="object")return null;let t=cp(e.results),n=Ze(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Xn(d,400)):[],s=cp(e.refused).map(Dh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ze(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:cp(e.units).
map(d=>({delegationId:Ze(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>dn(p)!=null):[]})),results:t.map(Dh)}}o(Fh,"delegationOf");var EA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},CA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,KA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function NA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(NA,"metadataOf");function BA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(KA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ai(l[2],!0),summary:Xn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ai(t,!0),summary:Xn(
r,400)||null,duration:s?Number(s):null}]:[]}o(BA,"noticeTasks");function nl(e){return e?.display_kind?e.display_kind===dp:kA.test(Ze(e?.text??e?.content))}o(nl,"isHelperNotice");function rl(e,t=Ze(e?.
text)||Ze(e?.content)){let n=NA(e),r=Ze(e?.display_text)||Ze(n.display_text),s=CA.exec(r.trim()),i=BA(t),l=dn(n.task_count)??(i.length||1),d=(dn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?EA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ze(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Xn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(rl,"helperNotice");function ol(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(ol,"noticesOf");function sl(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(sl,"noticedTask");var RA=new Set(["added","changed","removed"]),MA=new Set(["passed","failed","not run","blocked","needs review"]),PA=100,_A=9,TA=160,Yt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),is=o((e,t,n)=>Array.isArray(e)?e.map(r=>Yt(r,n)).filter(Boolean).slice(0,t):[],"lines");function pp(e,t,n=null){let r=Yt(e,TA);return r?{reason:r,notVerified:is(t,8,300),notCurrent:Yt(n,300)}:null}
o(pp,"normalizeUnfinished");function up(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(up,"mergeUnfinished");function fp(e){if(!e||typeof e!="object")return null;let t=Yt(e.title,60),n=Yt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Yt(s?.id,_A),text:Yt(s?.text,100),result:MA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,PA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:RA.has(s?.kind)?s.kind:"changed",text:Yt(s?.text,140),asset:Yt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Yt(s?.
check,80),question:Yt(s?.question,140),works:Yt(s?.works,32),issues:is(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:is(e.tested,6,100),untested:is(e.untested,6,100),
checks:r,difficulty:Yt(e.difficulty,240),notes:is(e.notes,3,200),suggestions:is(e.suggestions,4,60),unfinished:pp(e.unfinished,e.notVerified)}}o(fp,"normalizeReport");var Si=o(e=>`${e.id} · ${e.text}`,
"checkLine");function zh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Si)],failed:t.filter(r=>r.result==="failed").map(
Si),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Si(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(zh,"reportLines");var as=o((e,t)=>String(e??"")===el?fp(t):null,"rep\
ortOf");function Rn(e){if(e&&typeof e=="object")return e._multimodal?Rn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Rn,"toolResultObject");function Uh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Uh,"toolBuildRef");function Wh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Wh,"jsonValue");function jh(e){let t=Wh(e);return t&&typeof t=="object"?t:null}o(jh,"callArgs");function pn(e,t,n){let r=jh(n);if(t==="to\
ol_call"){let s=Wh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:jh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(pn,"unwrapCalls");function il(e){let t=Rn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(il,"toolFailed");function IA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(IA,
"engineError");var DA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],OA=16;function wo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of DA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,OA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(wo,"stepArgs");function al(e,t,n=!0){let r=Rn(t),s=n&&e===yo?Uh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===el&&i.ok===!0?fp(i.report):null,
u=String(e??"")===ki&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===Br?Fh(i):null;return{error:(c(i.error)??IA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?pp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(al,"stepInfo");function Zn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Zn,"withInfo");var ll=ye(null),mp=o(()=>ll.get(),"buildShowing"),Rr=ye({});function cs(e,t){let n=Rr.get();Rr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(cs,"injectBuildDraft");var Ge=ye({}),cl=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Mr=ye(new Set),Qt=new Map,Ei=o(e=>Qt.has(e),"isBuildSession"),ls=new Map,qh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...tl],ds=ye(null),dl=o((e,{key:t,id:n,origin:r})=>ds.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),pl=o(()=>ds.set(null),
"closeHelperPanel"),$h=o(()=>typeof qn=="function"?qn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function hp(){let e=xt()?.route;if(!e||
typeof D.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Xt(),et(e)??"default"]),n=ls.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>D.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{ls.get(t)===r&&ls.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ke(s).message)});ls.set(t,r),await r}o(hp,"retainChatRoute");function ul(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(ul,"detachedChat");function Hh(){for(let n of ls.values())n.then(r=>r?.()).catch(
()=>{});ls.clear(),Qt.clear();let e=Ge.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=ul(s);Ge.set(n)}}o(Hh,"releaseBuildChats");async function nt(e,t={},n){
let r=xt();if(!r)throw new En;let{route:s}=r;return s?D.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):D.request(e,t,n)}o(nt,"chatRequest");function Yh(e=[]){let t=new Set(e);for(let[n,r]of Qt)t.
has(r)&&Qt.delete(n);for(let n of t)Ge.get()[n]&&Le(n,r=>({...ul(r),busy:!1,missing:!0,deleted:!0}))}o(Yh,"forgetDeletedChats");function Le(e,t){let n=Ge.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ge.set({...n,[e]:s})}o(Le,"patchChat");function Qh(e,t){return ih(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&lp.has(e?.provider)?{fast:e.fast}:
{}}}o(Qh,"newChatChoice");var Vh=new Map;async function fl(e,t){let n=Ge.get()[e];return n?.runtime?(Le(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:er(e)):{ok:!1}}o(fl,"pic\
kBuildModel");async function er(e,{confirmed:t=!1}={}){let n=Ge.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Le(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await nt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Le(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Le(e,c=>Zn(c,{model:r.model,provider:r.provider}))}r.effort&&(await nt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Le(e,l=>Zn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await nt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Le(e,l=>Zn(l,{fast:s}))),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ge.get()[e];return i?.
heldPick&&!i.busy&&er(e),{ok:!0}}catch(s){let{message:i}=ke(s);return Vh.set(e,Date.now()),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),D.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(er,"applyBuildPick");async function Jh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ge.get()[e];if((Vh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await er(e)}return{ok:!0}}o(Jh,"settleBuildPick");function Xh(e){Le(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Xh,"cancelBuildPick");var GA=200;function LA(e){let t=ol(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Br&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!sl(t,
s,i)))}))}o(LA,"helpersMayRun");async function Zh(e){let t=Ge.get()[e];if(!(!t?.runtime||!LA(t.items??[])))try{let n=await nt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Le(e,
r=>({...r,helpers:Lh(r.helpers,n.subagents)}))}catch{}}o(Zh,"refreshHelpers");async function ml(e,t){let n=Ge.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>nt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ke(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&D.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(ml,"stopHelpers");async function eg(e,t,n=null){let r=Ge.get()[e]?.runtime;return r?nt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:GA,...n?{cursor:n}:{}}):
null}o(eg,"readHelperTranscript");var FA=new Set(["signature","projection","data","type"]);function gp(e,t){if(Array.isArray(e))e.forEach(n=>gp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))FA.has(n)||gp(r,t)}}o(gp,"nestedReasoning");function zA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),gp(s,r);return n.join(`

`)}o(zA,"detailsText");function tg(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(tg,"displayRows");function ng(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??zA(n?.reasoning_details)}o(ng,"storedThough\
t");function bp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(bp,"settledThoughts");function rg(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(rg,"thoughtBeforeWords");function jA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(jA,"messageText");function UA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(UA,"matchingStep");function tr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=tg(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(k=>k.kind==="user"&&!k.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,k,v,E,A)=>{let w={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:wo(y.args),report:as(y.name,y.args),state:y.name===yo?"unknown":"done",startedAt:k},C=i[i.length-1];return r&&Object.assign(w,{sent:y.args,call:`${E}:${v}`,member:A}),C?.kind==="to\
ols"?C.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let k=jA(y),v=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,E=v===null?null:v*1e3;if(y.role==="user"){if(!k.trim())continue;if(nl({...y,text:k})){let w=rl(y,k);b(),i.push({kind:"user",text:w.title,at:E,notice:w});continue}let A=y.display_kind===
"steer";A||b(),i.push({kind:"user",text:k,at:E,followup:A})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:E,took:E&&m?(E-m)/1e3:null});let A=ng(y,l);A&&i.push({kind:"thought",
open:!1,held:!0,text:A,at:E}),k.trim()&&i.push({kind:"assistant",open:!1,text:k,at:E});for(let w of Array.isArray(y.tool_calls)?y.tool_calls:[]){let C=w?.id??null,R=w?.function?.name??w?.name,M=g?.get(
C)??0,N=pn(C,R,w?.function?.arguments??w?.args).map((S,L)=>x(S,E,C,M,L));g?.set(C,M+1),C&&c.set(C,{name:R,steps:N,finished:new Set})}}else if(y.role==="tool"){d=!0;let A=y.tool_call_id??null,w=y.name??
y.tool_name,C=c.get(A),R=pn(A,w,y.args),M=k||y.content,N=Rn(M),S=il({result:N}),L=R.length===1&&(!C||C.steps.length===1),P=C?.name==="tool_call"&&R.length===1&&["tool_call","tool"].includes(R[0].name),
_;P&&(L||S)?_=C.steps.filter(B=>!C.finished.has(B)):_=R.map((B,T)=>{let O=UA(C,B,T,R.length)??x(B,E,A,(g?.get(A)??0)-1);return O.args=O.args??wo(B.args),r&&(O.sent=O.sent??B.args),O});for(let B of _)B.
finishedAt=E,E&&B.startedAt&&(B.duration=Math.max(0,(E-B.startedAt)/1e3)),L&&typeof A=="string"&&v!==null&&(B.resultCall={id:A,timestamp:v}),M&&(r&&(B.returned=M),B.info=al(B.name,M,L)??B.info,S?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||N?.ok===!0||N?.structuredContent?.success===!0)&&(B.state="done")),C?.steps.includes(B)&&C.finished.add(B);C&&(P||C.finished.size===C.steps.length)&&c.
delete(A)}E&&(p=E),s&&(m=E)}if(t)for(let[y,{steps:k,finished:v}]of c)for(let E of k.filter(A=>!v.has(A)))Object.assign(E,{state:"running",callId:y,turn:null});else b();return i}o(tr,"historyItems");async function hl(e,t){let n=await De(dm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(hl,"requestBuildSnapshots");function gl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(gl,"snapshotFor");var WA=400;async function og(e){let t=(await nt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(og,"thoughtsShown");async function qA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===yo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await hl(t,e).catch(()=>!1);return new Set(
r.filter(i=>gl(i,s)))}o(qA,"confirmedBuilds");function sg(e,t,n,r){return[r.some(s=>s.held)?og(n).then(s=>({shown:s,confirmed:new Set})):null,qA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(sg,"historyAnswers");function ig(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ge.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,WA);Promise.all(t).then(r)})}o(ig,"answersSo\
on");function ag(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:bp(r,t)}o(
ag,"answered");async function lg(e,t){if(!Ge.get()[e]?.items.some(r=>r.held))return;let n=await og(t);n!==null&&Le(e,r=>({...r,items:bp(r.items,n)}))}o(lg,"settleThoughts");var ps=o(e=>e.items[e.items.length-1],"lastItem");function at(e){let t=ps(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(at,"sea\
lText");function cg(e,t,n,r){let s=ps(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...at(e).items,{kind:t,open:!0,text:n,at:r}]}}o(cg,"appendTe\
xt");function xp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(xp,"updateTool");function vo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(vo,"touched");function $A(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Br&&r.state==="running"))return!0}return!1}o($A,"waitsOnHelpers");function Ci(e,t){return e.activity===t?e:{...e,activity:t}}o(Ci,"withActi\
vity");function us(e,t,n=Date.now()){let r=at(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
us,"endTurn");function bl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(bl,"lostTurns");function dg(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>nl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(dg,"queuedTurns");var yp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function pg(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ps(e)?.kind===
"end"))return e;if(tl.includes(t.type)){let i=Gh(e.helpers,t,s);return i===e.helpers?e:$A(e)?vo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||ps(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===dp){let d=rl(n);e={...at(e),items:[...at(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...at(e),items:[...at(e).items,d],queued:c}}return{...at(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return at(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?vo(Ci({...cg(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?vo(Ci(i?cg(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?vo({...e,items:rg(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?vo(Ci(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Ci(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?at(e):{...at(e),items:[...at(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?vo(Ci(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&xp(e,n.tool_id,p=>p)!==e)return e;let i=at(e),l=pn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:wo(p.args),report:as(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=ps(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return vo(xp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=pn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??wo(n.args),report:p.report??as(p.name,i[0]?.args),state:il(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:al(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=xp(e,n.tool_id,l);return{...c!==
e?c:{...at(e),items:[...at(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:wo(p.args),report:as(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&ps(e)?.kind==="end")return e;let i=at(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),us(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...at(e),waiting:!0,lastEventAt:s,items:[...at(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Zn(e,n);if(!Array.isArray(n.pending))return i;let l=bl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...at(e),items:[...at(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?us(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(pg,"reduceChat");var nr=null;function ug(){nr??=new Map}o(ug,"startPromptChecks");function fg(){for(let e of nr.values())clearTimeout(e);nr=null}o(fg,"stopPromptChecks");function HA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(HA,"toolRunning");function YA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(YA,"mergeOpenRequests");async function QA(e,t){if(nr!==t)return;
t.delete(e);let n=Ge.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await nt("session.resume",{session_id:e,omit_messages:!0});if(nr!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Le(e,i=>{let l=YA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?us(l,"complete"):
l}),nr===t&&!Ge.get()[e]?.busy&&Ge.get()[e]?.heldPick&&er(e)}catch{if(nr!==t)return;Le(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}nr===t&&Ge.get()[e]?.busy&&fs(e,HA(Ge.get()[e])?2500:4e3)}}o(QA,"\
checkOpenRequests");function fs(e,t=1200){let n=nr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{QA(e,n)},t))}o(fs,"schedulePromptCheck");var Ki={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function xl(e,t){let n=Ge.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ge.get()[e]?.openId===r,"active");Le(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await hp(),!s())return;let i=await nt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Qt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ge.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=tr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Le(e,g=>({...Zn(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:dg(d,p),lost:bl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&fs(e),Zh(e);let m=sg(e,t,l,u);for(let g of m)g.then(b=>{s()&&Le(e,x=>({...x,items:ag(x.items,b)}))});if(h){if(await ig(e,m),!s())return;Le(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ke(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Le(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(xl,"openBuildChat");
async function Ni(e){if(!Ge.get()[e]?.opening){for(let[n,r]of Qt)r===e&&Qt.delete(n);Le(e,ul),await xl(e)}}o(Ni,"reopenBuildChat");async function wp(e,t,n){await hp();let r=Qh(t,n),s=await nt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Qt.set(l,i),Le(i,d=>({...Zn(d,c),runtime:l,title:e,items:[]})),i}o(wp,"createBuildChat");async function ko(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(It())return D.notify({kind:"warning",message:cn}),!1;if(!Ge.get()[e]?.runtime&&(await xl(e),It()))return D.notify({kind:"warning",message:cn}),
!1;let c=Ge.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Jh(e):{ok:!0},p=Ge.get()[e];if(i&&(p?.assetChange!==i||!cl(p)))return!1;let u=Date.now(),h=!!p?.runtime,m=!!p?.lost?.length,g=!!p?.busy||m,
b=$h(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Le(e,k=>({...k,
busy:h&&!m,activity:h&&!m?"thinking":k.activity,turnStartedAt:h&&!m?k.busy&&k.turnStartedAt?k.turnStartedAt:u:k.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...at(k).items,x]}));function y(k){let v={
kind:"error",text:k};l||(v.resend={text:t,shown:n,attachments:r}),Le(e,E=>{let A=us({...E,items:[...E.items,v]},"error");return{...A,failedTurn:[{...x,followup:!1},v,A.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;fs(e);try{let k=r.
length?`${r.map(Th).join(`
`)}
${t}`:t,v=await nt("prompt.submit",{session_id:p.runtime,submission_id:b,text:k});g&&(v?.status==="queued"||v?.status==="streaming")&&Le(e,E=>{let A=E.items.findIndex(N=>N.submission===b);if(A===-1)return E;
let w={...E.items[A],followup:!1},C=E.items.filter(N=>N.submission!==b);if(v.status==="queued")return{...E,items:C,queued:[...E.queued??[],w]};let R=C.findIndex((N,S)=>S>=A&&N.kind==="end"),M=R===-1?A:
R+1;return{...E,items:[...C.slice(0,M),w,...C.slice(M)]}})}catch(k){let{message:v}=ke(k);return y(v),/not.?found|4007|unknown session/i.test(v)&&Ni(e),!s}return!0}o(ko,"sendBuildChat");async function vp(e){
let t=Ge.get()[e];t?.runtime&&await nt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(vp,"stopBuildChat");async function mg(e){let t=Ge.get()[e];if(!(!t?.runtime||t.resuming)){if(It()){D.
notify({kind:"warning",message:cn});return}Le(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await nt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of bl(s)){if(It()){Le(e,c=>({...c,resuming:!1})),D.notify({kind:"warning",message:cn});return}await nt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Le(e,l=>({...l,lost:[],resuming:!1})),i||await ko(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Le(e,r=>({...r,resuming:!1,lostFailure:ke(n).message}))}}}o(mg,"resumeBuildChat");async function kp(e,t,n){let r=Ge.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await nt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ke(l).notLoaded)throw l;if((await nt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=nt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=nt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ki[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Le(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){D.notify({kind:"error",
message:`Could not answer Hermes: ${ke(l).message}`})}}o(kp,"answerBuildPrompt");function Mn(e){let t=xt();t&&typeof D.openSession=="function"&&D.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>D.notify({kind:"error",message:`Could not open the chat: ${ke(n).message}`}))}o(Mn,"openInFullChat");var Ap=o(e=>cl(e)&&!e.assetChange,"canSendAssetChange");async function hg(e,t,n,r){if(!Ap(Ge.get()[e]))return!1;let s={path:r[0].path,text:n};Le(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ge.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Xa(s.path),Le(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ge.
listen(d);try{return c=await ko(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(hg,"sendAssetChange");async function gg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(cm,{game:e,...t},6e4)}catch(d){return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ke(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return D.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return D.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return D.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ke(d).message}`}),!0}return D.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(gg,"restoreProjectBuild");function bg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(bg,"ago");function un(e,t=1e3){let[n,
r]=K(()=>Date.now());return I(()=>{if(!e)return;let s=null,i=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){i();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{i(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(un,"useNow");function ms(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(ms,"spanWords");function Bi(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Bi,"clock");function hs(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(hs,"timeOfDay");function gs({since:e}){let t=un(!!e);return e?Bi(t-e):""}o(gs,"Elapsed");function xg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(gs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(xg,"BuildPill");var VA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function yg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=K(!1),[d,p]=K(null),[u,h]=K(null),[m,g]=K(!1),b=F(null);I(()=>{
if(!l){h(null);return}let A=!0;p(null),hl(n.id,r).then(R=>A&&p(R)).catch(()=>A&&p(!1));let w=o(R=>{b.current&&!b.current.contains(R.target)&&c(!1)},"onDown"),C=o(R=>{R.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",w),window.addEventListener("keydown",C),()=>{A=!1,window.removeEventListener("mousedown",w),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(A=>({build:A,snapshot:gl(A,d),key:A.key})),k=y.find(({build:A,snapshot:w})=>A.state==="built"||A.state==="unknown"&&w)?.build??null,v=new Set(y.map(A=>A.snapshot?.
id)),E=[];for(let A of Array.isArray(d)?d:[]){let w=String(A.id),C=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,R=A.reason==="before-restore"||Number.isFinite(A.backup?.at),M=Number.isFinite(
A.backup?.at)?A.backup.at:A.at,N=new Date(M);(R||C&&!v.has(w))&&Number.isFinite(M)&&Number.isFinite(N.getTime())&&E.push({key:`snapshot:${w}`,snapshot:{id:w},at:M,savedAt:VA.format(N),backup:R})}return y.
push(...E.sort((A,w)=>w.at-A.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(G,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:A,snapshot:w,key:C,savedAt:R,
backup:M})=>{let N=A===x,S=A===k,L=!A||A.state!=="failed"&&!(S&&N&&n.state!=="changed"),P=w?.id===u?.snapshot.id&&w?.buildRef===u?.snapshot.buildRef,_=A?.title??(M?"Before-restore backup":"Saved snaps\
hot"),B=A?`build #${A.n}`:`${_.toLowerCase()} from ${R}`,T=A?[A.endAt?hs(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!w?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):M?`${R} · ${w.id}`:R;return f("div",{className:N?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`\
cs-b-bn${A.state==="failed"?" bad":N?"":" old"}`,children:`#${A.n}`}):a(G,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:_}),a("small",{children:T})]}),u?.key===
C?f("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":m?"Restoring…":`Restore ${B}`,disabled:m||t||!P||!L,onClick:o(async()=>{g(!0);try{await i(w,B,A?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(U,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[A?a(U,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,L?a(Ct,{label:t?`Wait until ${Se} finishes`:w?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||m||!w,onClick:o(
()=>h({key:C,snapshot:w}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(yg,"BuildsMenu");var yl=new Map,Ri;function JA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ri??=new IntersectionObserver(n=>{for(let r of n)yl.get(r.target)?.(r.isIntersecting)}),yl.set(e,t),Ri.
observe(e),()=>{yl.delete(e),Ri.unobserve(e),yl.size||(Ri.disconnect(),Ri=null)}}o(JA,"observe");function bs(e=!0){let t=F(null),[n,r]=K(!1);return I(()=>e&&t.current?JA(t.current,r):void 0,[e]),[t,n]}
o(bs,"useOnScreen");var XA={get:o(()=>null,"get")};function wg(e,t){let n=de(D.state.profile??XA),r=bt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ne({queryKey:[H,"gameImage",r,i,s],queryFn:o(async()=>{let c=await yt(
bm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(wg,"useGameImageQuery");function Pr(e,t){return wg(e,t).image}o(Pr,"useGameImage");function _r(e){let[t,n]=bs(!!e?.imageVersion),{image:r,pending:s}=wg(
e,n);return[t,r,s]}o(_r,"useVisibleGameImage");function xs({game:e,...t}){let[n,r,s]=_r(e);return a(Vt,{...t,image:r,imageRef:n,pending:s})}o(xs,"Cartridge");function Vt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=F(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(G,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",
size:22})})},"hov"):null]})}o(Vt,"CartridgeButton");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Nt,"watchSize");function At(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(At,"formatBytes");var Sp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Mi(e){return`Build ${Sp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Mi,"buildPrompt");var Ep={gbstudio:"GB Studio",gbdk:"GBDK"},Pi={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function vg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Ep[e.kind]??e.kind??null:null,e.rom?.size?At(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${bg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(vg,"gameMeta");function kg(e){return`The last build of ${Sp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(kg,"fixPrompt");function Ag({game:e}){let[t,n]=_r(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}o(Ag,"SwitcherThumb");function Sg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Pi[i.state]??Pi.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Sg,"switcherEntries");var Cp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),ZA=o(e=>(Pi[e.state]??Pi.unbuilt)[1],"libraryWhen");function Eg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=K(!1),[m,g]=K("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,x]=K(""),[y,k]=K(null),v=F(null),E=F(null),A=e.filter(q=>q.key!==n),w=A.filter(q=>q.state?.waiting).length,C=A.filter(q=>q.state?.busy&&!q.
state?.waiting).length,R=A.some(q=>q.state?.unread),M=b.trim().toLowerCase(),N=M?t.filter(q=>q.title.toLowerCase().includes(M)):t,S=o(()=>{h(!1),g("menu"),x(""),k(null)},"close");I(()=>{if(!u)return;let q=o(
()=>[...v.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),W=o($=>{v.current&&!v.current.contains($.target)?S():y&&!$.target.closest?.(".cs-b-ctx")&&
k(null)},"away"),Y=o($=>{if($.key==="Escape")$.preventDefault(),y?k(null):m==="library"?(g("menu"),x("")):(S(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if($.key==="ArrowDown"||$.key==="\
ArrowUp"){let ae=q(),ce=ae.indexOf(document.activeElement);$.preventDefault(),ae[(ce+($.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",W),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",W),window.removeEventListener("keydown",Y)}},[u,m,!!y]),I(()=>{if(u)if(y)v.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(m==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(W=>W.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[u,m,y?.key]);let L=o(q=>{S(),s(q)},"pick"),P=o((q,W,Y)=>{if(!q.stored)return;let $=E.current?.getBoundingClientRect?.();k({key:q.key,x:$?W-$.
left:16,y:$?Y-$.top:16})},"openMenuAt"),_=y?e.find(q=>q.key===y.key):null,B=_?f("div",{"aria-label":`${_.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:o(()=>{S(),i(_.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!_.
state?.busy,onClick:o(()=>{S(),_.pending?c(_.pending):l(_.game)},"onClick"),role:"menuitem",title:_.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(G,{name:"close",size:12}),
_.pending?"Discard":"Stop editing"]})]}):null,O=e.filter(q=>q.game).map(q=>q.title),z=O.length?O.length===1?`${O[0]} is already open above.`:O.length===2?`${O[0]} and ${O[1]} are already open above.`:
`${O.length} games you’re editing are already open above.`:null,j=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>L("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,W)=>f("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:o(()=>L(q.key),"onClick"),onContextMenu:o(Y=>{q.stored&&(Y.preventDefault(),P(q,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:o(Y=>{if(q.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let $=Y.currentTarget.getBoundingClientRect();P(q,$.left+40,$.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Ag,{game:q.game}),
f("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),Cp(q.state),W<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",W+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],V=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(q=>x(q.target.value),"onChange"),onKeyDown:o(q=>{q.key==="Enter"&&N[0]&&(q.preventDefault(),L(N[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:N.map(q=>f("button",{className:"cs-b-game",onClick:o(()=>L(q.id),"onClick"),role:"menuitem",type:"button",children:[a(Ag,{game:q}),f("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:ZA(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),N.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:M?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(G,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:A.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${w} needs you`}):C?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:E,role:"menu",children:[...m==="library"?V:j,B]}):null]})}o(Eg,"BuildSwitcher");var Kp=126,Cg=560;function eS(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(eS,"shelfOrder");function tS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(tS,"labelNote");function nS(e,t,n){let r=Math.max(1,Math.floor((e+26)/Kp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(nS,"shelfFit");function Kg({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=K({width:5*Kp,height:Cg});I(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Kp),height:u.clientHeight}),
"measure");return h(),Nt(h,u)},[]);let c=eS(e);if(!c.length||i.height<Cg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,nS(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(xs,{game:u.game,label:`${u.title}, ${u.sub}`,note:tS(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[Cp(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Kg,"CartShelf");var Ao=new Map;function Np(e,t){e===t||!Ao.has(e)||(Ao.set(t,Ao.get(e)),Ao.delete(e))}o(Np,"moveKeptState");function _i(e,t){let[n,r]=K(()=>e!=null&&Ao.has(e)?Ao.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&Ao.set(e,c),c}),"set")]}o(_i,"useKeptState");var wt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ys=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ws=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function wl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||wt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}o(wl,"AttachmentCh\
ip");var vs=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Ng=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Bg=new WeakMap;function Tr(e,t){let n=t?t.join(","):"plain",r=Bg.get(e);if(r||(r=new Map,Bg.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Ng.has(u)){let h=d[Ng.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Tr,"paintSheet");function Bp(e){return e<16?0:e/2-8}o(Bp,"spriteOriginX");function rr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Bp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,x=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(rr,"drawSpriteFrame");function vl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(vl,"spriteAnimations");function ks(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(ks,"spriteFrameMs");function Ti({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Kr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Ir,{animate:n==="lg",loaded:i})})}o(Ti,"AssetThumb");function Mp(e,t){let[n,r]=K(0);return I(()=>{if(!e)return;let s=typeof window<"u"?window.matchMedia?.("(prefers-reduced-mo\
tion: reduce)"):null,i=null,l=o(()=>{i!==null&&(clearInterval(i),i=null)},"stop"),c=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||s?.matches){l();return}i===null&&(i=setInterval(
()=>r(d=>d+1),t))},"sync");return c(),typeof document<"u"&&document.addEventListener("visibilitychange",c),s?.addEventListener?.("change",c),()=>{l(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",c),s?.removeEventListener?.("change",c)}},[e,t]),n}o(Mp,"useSpriteTick");function rS({loaded:e,animate:t=!1}){let n=F(null),r=So(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?
s.moving:null,l=t&&i?i.frames:null,c=Mp(!!l,ks(s.animSpeed)),d=l?l[c%l.length]:s.standing?.tiles,p=l?!!i.flip:!!s.standing?.flip,u=s.canvasWidth??s.frameWidth??16,h=s.canvasHeight??s.frameHeight??16;return me(
()=>{let m=n.current,g=m?.getContext?.("2d");if(!g||!r)return;let b=4,x=u*b,y=h*b;m.width!==x&&(m.width=x),m.height!==y&&(m.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height);let k=Tr(
r,s.palette??null);d?.length?rr(g,k,d,{flip:p,height:h,left:0,scale:b,top:0,width:u}):g.drawImage(k,0,0,s.frameWidth??u,s.frameHeight??h,0,0,u*b,h*b)},[r,d,p,u,h,s.palette?.join(",")]),a("canvas",{"ar\
ia-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${u} / ${h}`}})}o(rS,"SpriteImage");function Ir({loaded:e,animate:t=!1}){return e.sprite?a(rS,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,
src:e.dataUrl})}o(Ir,"SheetFrame");function As({asset:e}){let{state:t,asset:n}=Tt(e.path,e.version);return t==="ok"?a(Ir,{loaded:n}):null}o(As,"AssetImage");function Rg({assets:e,onOpen:t,size:n="sm",
freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(Ti,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}\
#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Rg,"AssetStrip");var Rp=new WeakMap;function So(e,t=null){let[n,r]=K(()=>(t&&Rp.get(t))??
null);return I(()=>{let s=(t&&Rp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Rp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}o(So,"useImage");
function Mg({image:e,frame:t,scale:n}){let r=F(null);return me(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),
s.height!==c&&(s.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Mg,"FrameCanvas");var kl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Pg=/(^|\s)@([^\s@]{0,40})$/;function _g({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(oS,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:kl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}o(_g,"MentionPicker");function Ss(e,t){let[n,r]=K(null);return I(()=>{if(!e){r(!1);
return}let s=!0;return De(Wf,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Ss,"useProjectAssets");function oS({asset:e}){let{state:t,
asset:n}=Tt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Ir,{loaded:n}):null})}o(oS,"AssetTile");function Tg(e,t){Np(`draft:${e}`,`draft:${t}`),Np(`attached:${e}`,`attached:${t}`)}o(Tg,"moveBuildDraft");function Al(e,t,n=""){let r=Rr.get(),s=r[e];Rr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(Al,"attachToBuild");function Ig({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=_i(
m&&`draft:${m}`,""),[x,y]=_i(m&&`attached:${m}`,[]),[k,v]=K(null),[E,A]=K(0),w=de(Rr)[i??""]??null,C=F(null),R=Ss(k&&d?d.id:null,k?"open":"closed"),M=(k?.query??"").toLowerCase(),N=Array.isArray(R)?R.
filter(B=>!M||String(B.name).toLowerCase().includes(M)||String(B.file??"").toLowerCase().includes(M)).slice(0,8):R===!1?[]:null;I(()=>{w&&!w.used&&(Rr.set({...Rr.get(),[i??""]:{...w,used:!0}}),w.attach?.
length&&y(B=>ap(B,w.attach)),w.text&&b(B=>B.trim()?`${B.trimEnd()}
${w.text}`:w.text),vs(()=>C.current?.focus?.()))},[w?.seq,i]),me(()=>{let B=C.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[g]);let S=o((B,T)=>{let O=d?Pg.exec(
B.slice(0,T??B.length)):null;O?(v({start:(T??B.length)-O[2].length-1,query:O[2]}),A(0)):v(null)},"track"),L=o(B=>{if(!B||!k||t)return;let T=C.current,O=T?.selectionStart??g.length,z=`${g.slice(0,k.start)}${g.
slice(O)}`.replace(/^\s+$/,"");b(z),y(j=>ap(j,[{path:B.path,name:B.name}])),v(null),vs(()=>{T?.focus?.(),T?.setSelectionRange?.(k.start,k.start)})},"choose"),P=o(()=>{let B=C.current,T=B?.selectionStart??
g.length,O=g.slice(0,T),z=O&&!/\s$/.test(O)?" @":"@",j=`${O}${z}${g.slice(T)}`;b(j),v({start:T+z.length-1,query:""}),A(0),vs(()=>{B?.focus?.(),B?.setSelectionRange?.(T+z.length,T+z.length)})},"openPic\
ker"),_=o(async()=>{let B=g.trim();!B&&!x.length||t||p&&!await r(B,x)||(b(""),y([]),v(null),p||r(B,x))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ct,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,k&&d&&!t?a(_g,{index:E,items:N,onHover:A,onPick:L,query:k.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(B=>a(wl,{item:B,disabled:t,onRemove:o(T=>y(O=>O.filter(z=>Nr(z)!==Nr(T))),"onRemove")},Nr(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>v(null),
"onBlur"),onChange:o(B=>{b(B.target.value),S(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(k&&d){let T=N?.length??0;if(B.key==="Escape"){B.preventDefault(),v(null);return}if(T&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),A(O=>(O+(B.key==="ArrowDown"?1:T-1))%T);return}if(T&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),L(N[Math.min(E,T-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),_())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(Ct,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(U,{"aria-label":"Mention an asset",disabled:t,onClick:P,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(Ct,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:_,type:"button",children:[
a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Ig,"BuildComposer");var Dr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Or=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Gr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Dr,["ultra","Ultra","Maximum reasoning"]]:Dr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Gr,"effort\
Levels");var Es=o(e=>Dr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function pt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(pt,"modelName");
var Cs=o(e=>{let{name:t,tags:n}=pt(e);return[t,...n].join(" ")},"modelTitle"),Dg=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Lr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Lr,
"providerMarks");var sS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},iS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},aS=new Map(Object.entries(iS).flatMap(([e,t])=>t.map(n=>[n,e]))),Og=o(e=>sS[aS.get(String(e??"").toLowerCase())]??null,"providerBrand");var lS=[`${H}-session`,"page-art"];function fn(e=null){let{data:t}=Ne({queryKey:lS,queryFn:o(()=>e(vm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(fn,"usePageArt");function Sl(e){let t=fn()?.logos,n=Og(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Sl,"useProvider\
Logo");function en({slug:e,letters:t,className:n,fallback:r}){let s=Sl(e),i=Gf().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(en,"ProviderMark");var Lg="buildModel",Pp=ye({saves:0,unsaved:null});function cS(e){let t=We(e,Lg);return t&&typeof t=="object"?t:{}}o(cS,"saved");function Tp(e,t){Pp.set({saves:Pp.get().saves+1,unsaved:Ae(e,Lg,t)?null:
t})}o(Tp,"saveDraftModel");var dS=o((e,t)=>!e||!Or(e)&&Gr(e).some(([n])=>n===t),"effortAllowed");function Gg({effort:e,...t},n){return e&&dS(n,e)?{...t,effort:e}:t}o(Gg,"withEffort");var El=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Cl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),_p=o((e,t,n)=>Cl(e,t)?.capabilities?.[n]??null,"modelCaps"),Kl=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function Ip(e,t){let{unsaved:n}=de(Pp),r=Ar(null,t),s=n??cS(e),i=[s,r.data].find(u=>Wd(r.data,u)),l=El(r.data),c=_p(l,i?.provider,i?.model),d=Gg({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Kl(u,r)||Tp(e,Gg(u,_p(l,u.provider,u.model)))},"update"),r]}o(Ip,"useDraftPick");function Nl(e){let[t,n,r]=Ip(
e,!0),s=pe(()=>El(r.data),[r.data]),i=Cl(s,t.provider)?.slug??t.provider,l=_p(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:xo(i,l),effortOpen:Kl(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...vi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Nl,"useNewChatModel");var Eo="*starred",Fr=o((e,t)=>`${e}:${t}`,"starKey");function Fg(e,t,n,r){return pe(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||pt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Eo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Fr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Fg,"useModelRows");function zg({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Eo,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(en,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}o(zg,"ProviderRail");function pS({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=pt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(en,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(G,{name:i?"star-full":"star-empty",size:12})})]})}o(pS,"ModelRow");function jg({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let x=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(k=>a(pS,{closed:p&&!c(k),many:d,
mark:t.get(k.provider),on:c(k),onChoose:h,onStar:m,row:k,starred:u.has(Fr(k.provider,k.model)),withProvider:b},Fr(k.provider,k.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(jg,"ModelList");
var Ii=o(e=>()=>{e(),D.navigate?.("/settings?tab=providers")},"connectProvider");function Bl(e){let[t,n]=K(()=>{let s=We(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Ae(e,"buildModelStars",[...i])},
"toggle")]}o(Bl,"useModelStars");function Rl(e,t,n=null){let[r,s]=K(null),[i,l]=K(""),c=r===Eo||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Fg(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Rl,"useModelBrowse");function uS({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Eo)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(uS,"listHead");function fS({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Eo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(fS,"\
listEmpty");function Ml({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:k,needle:v,openTab:E,query:A,setQuery:w}=e,C=t.find(R=>R.slug===y)??null;return[a(zg,{marks:n,onConnect:d,onTab:E,providers:t,tab:v?null:y},"rail"),a(jg,{empty:fS(e,u,h,m),full:x,groups:k,
head:uS(e,C,g,p),many:b,marks:n,onChoose:c,onStar:o(R=>s(Fr(R.provider,R.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:i,setQuery:w,stars:r,withProvider:!v&&y===Eo},"list")]}o(
Ml,"ModelBrowser");var Dp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Pl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Dp[e.key]&&r.length?r[(s+Dp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Pl,"moveFocus");function Di(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Dp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Di,"radioProps");var mS="Quicker replies. Uses more of your plan";function Ug({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Or(e),l=Gr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:pt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>f("button",{...Di(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Ug,"EffortColumn");function Wg({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],mS]].map(([c,d,p,u],h)=>a("button",{...Di(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}o(Wg,"SpeedBar");var hS=560,gS=500,bS=440;function xS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(xS,"panelArea");function qg({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[x,y]=K(!1),[k,v]=Bl(e),E=F(null),A=F(null),w=i?.data,C=pe(()=>El(w),[w]),R=b?null:w,
M={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},N=pe(()=>Lr(C),[C]),S=Cl(C,M.provider),L=S?.
slug??M.provider,P=!!(w&&M.provider&&!S&&Array.isArray(w.providers)),_=S?.capabilities?.[M.model]??null,B=Rl(C,k,S?.slug),T=!B.needle&&B.activeTab===L&&xo(L,_),O=M.model?pt(M.model).name:"Default mode\
l",[z,j]=K(null),V=!!(z&&z.width<gS),q=!!(z&&z.width<bS);me(()=>{if(!x||!E.current?.getBoundingClientRect){j(null);return}let $=o(()=>{if(!E.current)return null;let ne=E.current.getBoundingClientRect().
left,{start:fe,end:Z,clip:Q}=xS(E.current),ie=Math.min(hS,Z-fe-24),ue=Math.max(fe+12-ne,Math.min(0,Z-12-ne-ie));return j(xe=>xe&&xe.left===ue&&xe.width===ie?xe:{left:ue,width:ie}),Q},"measure"),ae=$(),
ce=typeof ResizeObserver=="function"&&ae?new ResizeObserver(()=>$()):null;return ce?.observe(ae),window.addEventListener("resize",$),()=>{ce?.disconnect(),window.removeEventListener("resize",$)}},[x]),
I(()=>{if(!x)return;B.openTab(null),vs(()=>A.current?.focus?.());let $=o(ce=>{E.current&&!E.current.contains(ce.target)&&y(!1)},"away"),ae=o(ce=>{ce.key==="Escape"&&(ce.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",$),window.addEventListener("keydown",ae),()=>{document.removeEventListener("mousedown",$),window.removeEventListener("keydown",ae)}},[x]),I(()=>{s&&y(!0)},
[s?.message]);let W=o($=>{y(!1),!h&&(b||$.model!==M.model||$.provider!==L)&&l(vi(M.fast,$),$)},"choose"),Y=o(()=>y(!1),"close");return f("div",{className:"cs-b-mp",ref:E,children:[f("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${P?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:M.model?`${M.model} · ${S?.name??M.provider??""}`:"Model and \
effort",type:"button",children:[P?a(G,{name:"warning",size:12}):a(en,{className:"cs-b-mp-mark",letters:N.get(S?.slug)??Dg(L),slug:L}),a("span",{className:"cs-b-mp-name",children:P?`${M.provider} is si\
gned out`:O}),P?null:a("span",{className:"cs-b-mp-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Es(M.effort)}),!P&&M.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(G,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,
a(G,{name:"chevron-down",size:11})]}),x?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${V?" narrow":""}${q?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:
void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use it"}),a(U,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(Ml,{browse:B,failed:i?.isError,known:!!w,marks:N,narrow:V,onChoose:W,onConnect:Ii(Y),onStar:v,picked:o($=>$.model===M.model&&
$.provider===L,"picked"),providers:C,search:A,stars:k,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Ug,{caps:_,disabled:h||m,narrow:V,onEffort:c,shown:M})]}),
a(Wg,{disabled:h||!!s,fast:M.fast,held:r,narrow:V,onFast:o($=>d($,{model:M.model,provider:M.provider}),"onFast"),onManage:Ii(Y),speed:T})]}):null]})}o(qg,"ModelPicker");function $g({ctx:e,stored:t,chat:n,
disabled:r}){let s=Ar(n?.runtime??null);return a(qg,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Xh(
t),"onCancelConfirm"),onConfirm:o(()=>{er(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{fl(t,{effort:i})},"onEffort"),onFast:o(i=>{fl(t,{fast:i})},"onFast"),onPick:o((i,l)=>{fl(t,{...i,fastOk:xo(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o($g,"ChatModelPicker");function Op({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(qg,{ctx:e,draft:!0,disabled:i,effortLocked:!Kl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Op,"DraftModelPicker");var Gp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Hg=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Lp=o((e,t,n="a file")=>r=>{let s=wt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
yS={music:"music",sound:"sound","music sound":"music and sound"},wS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?yS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),vS={...Gp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:wS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Hg(e)} guide`,`Read the ${Hg(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Lp("Writing","Wro\
te"),patch:Lp("Editing","Edited"),read_file:Lp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=wt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Oi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Gp))t===null&&Oi.add(e);var Fp=new Set(["rom_build","web_build","web_preview","present_game"]),zp=/\.(png|gif|jpe?g|webp)$/i,
mt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Dt(e){let t=mt(e.name),n=vS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Dt,"stepWords");function Yg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(mt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Yg,"stepDetail");function Qg(e,t){return typeof e!="string"||!zp.test(e)?null:ys(e)?e.replace(/^file:\/\//,""):ws(t,e)}o(Qg,"image\
Path");function Vg(e,t){return e.state!=="done"||!mt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Qg(n,t)).filter(n=>n&&or(n)==="Playtest frame")}o(Vg,"capturedFrames");function Jg(e,t){
let n=[],r=o(s=>{let i=Qg(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Jg,"stepImages");function or(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(or,"assetKind");var kS=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Xg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(kS)){let i=s[2].trim().replace(/^file:\/\//,""),l=ys(i)?
i:ws(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Xg,"replySegments");function Gi(e,t){return e.flatMap(n=>Xg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:or(r.path),step:"In th\
e reply",at:n.at??null})))}o(Gi,"replyAssets");function AS({asset:e,line:t,onOpen:n,featured:r}){let s=Na(),{state:i,code:l,asset:c}=Kr(e.path,e.version);if(i==="none")return ri?a(ri,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Ir,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(AS,"ReplyImage");var tn=vr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Xg(e.text,t),i=Gi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(AS,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(ri?a(ri,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var _l=Bt(!1),Ks=Bt({aside:null,tail:null}),Li=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Pn=Object.fromEntries(Li),Co=["style","title","cover"],Tl="Approved: ",SS=new RegExp(`^${Tl}(${Li.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Zg=o(e=>SS.test(e),"isApproval");function eb(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(eb,"planStep");var tb=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function sr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(sr,"deriveTurns");function Fi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let R of C.tools){let M=mt(R.name),N=M==="build_r\
eport"&&R.state!=="failed"?R.info?.report??R.report:null;N&&(l=N,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!Oi.has(M)&&!(M==="clarify"&&d)&&n.push({type:"step",tool:R})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(i=C);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
C=>C.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),x=[...n.slice(h,m),...n.slice(p)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),y=x.filter(C=>C.type==="step").map(C=>C.tool),k=[],v=[];for(let C of y){let R=Vg(C,t),M=new Map;for(let N of Jg(C,t)){let S=k.findIndex(_=>_.path===N),L=CS.test(mt(C.name))&&(S===-1||k[S].
looked);S!==-1&&k.splice(S,1);let P={path:N,version:C.id,kind:or(N),step:Dt(C)[1],at:C.startedAt??null,looked:L};k.push(P),M.set(N,P),!R.length&&!L&&P.kind==="Playtest frame"&&v.push(P)}for(let N of R)
v.push(M.get(N))}let E=y.filter(C=>Fp.has(mt(C.name))),A=E[E.length-1]??null,w=[...y].reverse().find(C=>mt(C.name)==="present_game"&&C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:k,frames:v,built:E.some(C=>C.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??
"The build failed.":null,buildState:Up(jp(e)),report:l,reportAt:c,note:w?.info?.note??null,unfinished:up(l?.unfinished,w?.info?.unfinished),running:y.find(C=>C.state==="running")??null}}o(Fi,"turnPart\
s");var ES=new Set(["rom_build","web_build"]);function jp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)ES.has(mt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(jp,"lastCompile");function Up(e){return e?e.state==="done"?"built":e.state:null}o(Up,"compileState");function nb(e){return mt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(nb,"isGameBuild");function Il(e){let t=[];return e.forEach((n,r)=>{let s=jp(n),i=Up(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){mt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:mt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])or(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=Zg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!up(l?.unfinished,c),buildRef:nb(s)?s.info?.buildRef??
null:null,resultCall:nb(s)?s.resultCall??null:null,thumb:p})}),t}o(Il,"buildHistory");function rb(e){let t=Up(jp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Fp.has(mt(r.name))))}o(rb,"turnBuilt");var CS=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Dl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Gi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Dl,"madeAssets");var KS={failed:"error",stopped:"debug-stop",unknown:"question"},NS=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Ko=vr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Dt(t),d=t.state==="running",p=Yg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(G,{name:KS[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:mt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Rg,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:ms(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),NS);var BS=[];function ob(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Ko,{assets:BS,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(tn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Oi.has(mt(l.name))));return s(),n}o(ob,"workBlo\
cks");var RS=o(e=>e.name===Br&&(!e.args?.action||e.args.action==="spawn"),"spawns"),ib=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(RS):[]),"spawnSteps"),Ol=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),sb=o((e,t)=>!!Ol(e)&&Ol(e).slice(0,400)===Ol(t).slice(0,400),"sameGoal");function ab(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ol(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(ab,"helperOf");function MS(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(C=>C.index===g)??null,x=i?.results.find(C=>C.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,k=c[g]??"",v=o(C=>y?C.id===y:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?sb(C.goal,k):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&sb(C.goal,k)),"matc\
hes"),E=b?null:t.find(C=>!n.has(C.id)&&v(C))??null;E&&n.add(E.id);let A=i?sl(s,i,g):null,w={delegationId:p,callId:u,index:g,goal:k};h.push(ab(`${e.id}:${g}`,g,k,{found:E,task:A,result:x,id:y,origin:w,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(MS,"spawnHelpers");function PS(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(PS,"noticedHelper");function _S(e){let t=e.flatMap(ib).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(_S,"namedIds");function Gl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:_S(e),notices:ol(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=ib(d).reverse().map(u=>MS(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>ab(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:PS(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
Gl,"helperGroups");var TS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Ll(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&TS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Ll,"findHelper");function lb(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(lb,
"withoutHelperSteps");var IS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function DS(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return IS.find(([l])=>l.test(i))?.[1]??null}o(DS,"helperProvider");var OS=o(()=>null,"NO\
NE"),zi=Bt(OS);function Fl(e){let n=Ar(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return pe(()=>{let i={model:r,provider:s};return l=>DS(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(Fl,"useHelperProviders");var cb=o(e=>He(zi)(e),"useHelperProvider");function No({status:e,model:t=null}){let n=cb(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(en,{className:"cs-b-hp-logo",slug:n,fallback:a(G,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(No,"HelperAvatar");var db="buildHelperWidth",zl=320,mb=420,pb=16,ub=o(e=>Number.isInteger(e)&&e>=zl?e:null,"saved"),fb=o((e,t)=>Math.round(Math.max(zl,Math.min(e,t-mb))),"fitWidth");function hb(e){let[t,n]=K(()=>ub(We(e,
db))),r=Re((s,i=!0)=>{let l=ub(s);n(l),i&&Ae(e,db,l)},[]);return[t,r]}o(hb,"useHelperWidth");var gb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function GS(e){let[t,n]=K({now:null,max:null});return me(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(zl,i.clientWidth-mb);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Nt(l,s,i)},[]),t}o(GS,"useBounds");function bb({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=K(!1),l=GS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":zl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?pb:p.key==="ArrowRight"?-pb:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:m}=d(p.currentTarget),g=fb(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=fb(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(bb,"PanelEdge");var jl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function xb({name:e,text:t},n){let r=Dt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(wt(t))?`${r} · ${t}`:r}o(xb,"toolLine");function yb(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?xb(t,!t.done):t?.text??""}o(yb,"helperLine");function wb(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>xb(n,t&&r===e.tail.length-1))}o(wb,"helperTail");function ir(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(ir,"helperElapsed");function vb(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>ir(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&ir(l,t)!=null?l.startedAt+ir(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(vb,"groupElapsed");var zr=o(e=>e==null?"":ms(e),"elapsedWords");var LS=2500,FS=10;function zS(e,t,n,r){let[s,i]=K([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<FS;m++){let g=await eg(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!ke(m).notLoaded}!l&&r&&h&&(c=setTimeout(u,
LS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(zS,"useHelperTranscript");function kb({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=He(Ht),l=e?.items,c=e?.helpers,d=pe(()=>sr(
l??[]),[l]),p=pe(()=>Ll(Gl(d,c),n),[d,c,n]),u=p?.status==="working",h=un(u),m=Fl(e),g=zS(t,e?.runtime??null,p?.id??null,u),b=pe(()=>tr(g,u).filter(E=>E.kind!=="user"),[g,u]),x=F(null),y=F(!0);if(me(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),I(()=>{p||pl()},[p]),!p)return null;let k=jl[p.status],v=zr(ir(p,h));return a(zi.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(bb,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(No,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${pt(p.model).name}`:"Helper"})]}),k?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:k}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:pl,type:"button",children:a(G,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
E=>{let A=E.currentTarget;y.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:x,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...ob(b,i),!u&&p.summary&&!b.some(E=>E.kind==="assistant")?a(tn,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(No,{model:p.model,status:p.status}),a("span",{children:[k,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{ml(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:pl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(kb,"HelperPanel");async function _n(e){let t=await De(lm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(_n,"buildRpc");var Wp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],jS=["Right","Left","Up","Down"],US=/^(.*?)\s*\b(right|left|up|down)$/i,ji=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Ab(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Wp.some(([p])=>p===d.kind)).map(d=>i(ji(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Wp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(Ab,"pieceSections");function Ul(e){let t=[];for(let n of e){let r=n.name.match(US),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Ul,"spriteStates");var Wl=o(e=>jS.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Ns=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Sb(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Sb,"livelyState");var Eb=o(e=>Wp.find(([t])=>t===e)?.[1]??null,"sectionName");function Bs({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return me(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
let m=d*s,g=p*s;u.width!==m&&(u.width=m),u.height!==g&&(u.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let b=Tr(e,i);l&&(h.globalAlpha=.28,rr(h,b,l,{flip:r,height:p,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),rr(h,b,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Bs,"SpriteFrameCanvas");function ar(e=t=>t.parentElement){let t=F(null),[n,r]=K(typeof IntersectionObserver!="function");return I(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(ar,"useInList");function WS({piece:e}){let{asset:t}=Tt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??wt(e.path)})}o(WS,"PieceName");function qp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(As,{asset:e}):null})}o(qp,"PieceThumb");function qS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=ar();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(G,{name:r?"chevron-down":"chevron-right",size:12}):null,a(qp,{near:l||
t,piece:e}),l||t?a(WS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??wt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(qS,"P\
ieceRow");function $S({sprite:e,state:t,position:n}){let r=Ns(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Bs,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o($S,"StateRow");function Cb({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
qS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a($S,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(Cb,"PieceList");var HS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Kb({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:HS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(Kb,"ArtRail");var jr=Bt(()=>{});function $p({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o($p,"artMarks");function ql({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=ar(),
l=He(jr),c=ji(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[f("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(As,{asset:c}):null,...$p({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(ql,"ArtTile");function $l(e,t){let n=He(Ht),[r,s]=K(null);return I(()=>{if(!e){s(null);return}let i=!0;return De(jf,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o($l,"useAssetInfo");function Nb(e,t){let n=He(Ht),r=sp(),[s,i]=K({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(p=>op(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Nb,"useImages");function Bb({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Ns(e,Wl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return f("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Bs,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(Bb,"StateTile");function Rb({asset:e,awake:t}){let n=He(jr),r=ji(e),[s,i]=K(t);t&&!s&&i(!0);let l=$l(s?e.path:null,e.modifiedAt),{asset:c}=Tt(t?r.path:null,r.version),d=So(c?.dataUrl,c),p=l?.sprite??null,u=pe(()=>Ul(
vl(p)),[p]),h=t&&u.some(g=>Object.values(g.byDirection).some(b=>b.frames.length>1)),m=Mp(h,ks(p?.animSpeed));return a("div",{className:"cs-b-pm-states",children:u.length?u.map((g,b)=>a(Bb,{colors:l?.palette?.
colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:g.name}),"onOpen"),sprite:p,state:g,tick:m},b)):a(ql,{asset:e,awake:t})})}o(Rb,"SpriteSet");function Mb({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=ar();return a("div",{className:"cs-b-pm-set",ref:s,children:[f("b",{children:[a("span",{children:e.name},"name"),...$p({fresh:n,noted:r})]},"nam\
e"),i?a(Rb,{asset:e,awake:t},"states"):null]})}o(Mb,"SpriteRow");var Hp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],YS=["all","new","noted"],Pb=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),_b=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function QS(e,t,n){let r=(e||[]).filter(s=>Hp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Hp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(QS,"artFilters");function Tb({game:e,notes:t,since:n}){let r=Ss(e?.
id,e?.sourceDigest),[s,i]=K("all"),[l,c]=ar(()=>null),d=F(null),p=QS(r,t,n),u=new Set(p.new.map(m=>m.path)),h=o(m=>({asset:m,awake:c,fresh:u.has(m.path),noted:!!t[m.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[s]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?f("div",{className:"cs-b-pm-art",children:[a(Kb,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Hp.flatMap(([m,g])=>{
let b=p[s].filter(x=>x.kind===m);return b.length?[YS.includes(s)?a("small",{children:g},`h:${m}`):null,...b.map(x=>a(m==="sprite"?Mb:ql,h(x),x.path))]:[]})})]}):null]})}o(Tb,"ArtCard");var Rs={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function mn({ctx:e,href:t,children:n,variant:r="link"}){return f(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(G,{name:"link-external",size:12})]})}o(mn,"ExternalLink");function Ib({command:e}){return f("div",{style:{...zd.row,gap:4},children:[a("code",{className:"font-mono",style:zd.code,children:e}),
a(Yo,{appearance:"icon",label:"Copy command",text:e})]})}o(Ib,"CommandLine");async function Tn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
D.notify({kind:"info",message:s?n:t})}}o(Tn,"revealOrCopy");function Db({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(mn,{ctx:e,href:Rs.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Db,"Footer");function Hl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(Hl,"PageHead");function Ms({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=K(!1);return a(Ct,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(G,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ms,"AsyncButton");function St({children:e}){return a("p",{className:"cs-lede",children:e})}o(St,"Lede");function Ob({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Ob,"Chip");
function Ur({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Ur,"Small");function Gb({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Gb,"Facts");function Yp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Yp,"playableSha");function VS(e){return e?.web?.buildId??Yp(e)}o(VS,"playableIdentity");function Ps(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=VS(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Ps,"playableUpdate");function Fb(e,t){return t?.isError?ke(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(Fb,"playerFailure");function In({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Fb(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(In,"PlayerNotice");function Lb({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Xe,{children:`Starting the player for ${e.title}…`})})}o(Lb,"Starting");
var JS=8e3;function XS(e,t){let[n,r]=K(null);return I(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),JS);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(XS,"useFrameShown");function Dn({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=XS(c??null,s),g=null;if(e){let b=n?.data;Fb(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(St,{children:b.error}),Mt(e)?null:a(Ms,{icon:"comme\
nt-discussion",run:o(()=>$t(p,e,Mi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(Lb,{game:e},"starting"),a(Tf,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Lb,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Xe,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Dn,"PlayerStage");function Wr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(St,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(U,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Wr,"PlayerAway");function zb({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(zb,"Screen");function On(e,t=!1){return!!(e?.webExport&&Yp(e)||t&&e?.rom)}o(On,"canPlayInBuild");function ZS({game:e}){let[t,n]=_r(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(zb,{className:"cs-b-p\
c-img",game:e,image:n})})}o(ZS,"PlayScreen");function Bo({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(ZS,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Bo,"PlayCard");var eE={done:"Done",now:"Building",next:"Next"};function tE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Dt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(tE,"doing");function nE({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(xs,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[On(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Er,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(nE,"Ready");function jb({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(nE,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:tE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(G,{name:"check",
size:12}):null,a("em",{children:eE[p.state]})]},u))})]})}o(jb,"BuildProgress");function rE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(rE,"sections");function Ub({plan:e}){let t=Co.map(n=>[n,e.approved.includes(n)?tb(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...rE(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Pn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Se}`})]})]})}o(Ub,"PlanSheet");function Wb({plan:e,work:t,onWork:n}){let r=Li.findIndex(([s])=>s===eb(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Li.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(G,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Wb,"PlanTrack");var oE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function qb({questions:e,onSend:t}){let[n,r]=K(0),[s,i]=K(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(oE(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(qb,"QuestionForm");function sE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Pn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Pn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(sE,"SkipDialog");function $b({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=K(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Pn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(sE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o($b,"Revie\
wBar");var iE={...yi,"D-pad":["←","↑","↓","→"]},Hb=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function aE({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Hb(iE[t.
button]??[])}),a("td",{children:Hb([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(aE,"Controls");var Yb=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Qb({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Yb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Yb("Controls",a(aE,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Qb,"BriefCard");var lE="ABCDEFGHIJKL";function cE({stage:e,option:t}){return e==="cover"?a(Vt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(cE,"Pictu\
re");function Vb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Pn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(cE,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:lE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Vb,"OptionsCard");function Qp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Qp,"LevelCard");function Jb({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(Qb,{brief:c}):null:l==="art"?a(Tb,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Qp,{tuning:c.tuning}):null:c.options?.length?a(Vb,{onPick:Co.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Jb,"StageCard");function Xb({children:e}){let t=F(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Xb,"PlanTa\
il");function dE(e,t,n){let r=Co.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Pn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Tl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Tl}${s}.`}o(dE,"approvalMessage");var pE=150;function uE(e,t,n){let[r,s]=K(null),i=e?JSON.stringify(e):null,l=pe(()=>({key:i,seq:0}),[i]),c=F(null);me(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=F(""),p=F({key:null,busy:!1}),u=o(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?_n({action:"plan",...JSON.parse(i)}).then(m=>{if(c.current!==l||h!==l.seq)return;let g=m?.
ok?{key:i,...m.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,s(g))}).catch(()=>{}):(d.current="",s(null),Promise.resolve())},"load");return I(()=>{let h=p.current.key===i&&p.current.
busy&&t;if(p.current={key:i,busy:t},!h){u();return}let m=setTimeout(()=>{u()},pE);return()=>clearTimeout(m)},[i,t,n]),[r?.key===i&&r.all?r:null,u,()=>c.current===l]}o(uE,"usePlan");function Zb({ctx:e,
game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m,g]=uE(p,u,p&&u?r?.items?.length??
0:0),[b,x]=K(!1),[y,k]=K(null),[v,E]=K({}),A=h?.shown??null;I(()=>{k(null),E({})},[A]),I(()=>{p&&!u&&c()},[u]);let w=h,C=w&&Co.includes(A)?w.cards[A]?.options??[]:[],R=!!(w&&A)&&!u,M=Object.keys(v).length,
N=R&&A==="art",S=R&&A==="level"?w.cards.level?.tuning??[]:null,L=pe(()=>S?.length?a(Qp,{tuning:S}):null,[S]),P=w&&R&&!w.building?_b(r?.items):null,_=pe(()=>{if(!w)return null;let O=null;return w.building?
O=a(jb,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:w}):R&&!(l&&S?.length)&&(O=a(Jb,{game:t,notes:v,onPick:k,pick:y,plan:w,since:P})),O?a(Xb,{children:O},w.building?"build":A):null},[w,u,w?.
building?r:null,e,t,d,i,R,l,S,v,y,P,A]),B=pe(()=>({aside:L,tail:_}),[L,_]);if(!w)return null;let T=o(async O=>{let z=await _n({action:"approve",...p,pick:y,rest:O,review:w.review,stage:A}).catch(()=>null);
g()&&(z?.ok?s(dE(w,y,O)):D.notify({kind:"error",message:z?.error??"Could not approve it."}),m())},"approve");return{ask:w.questions.length&&!u?a(qb,{onSend:o(O=>{s(O)},"onSend"),questions:w.questions},
w.questions.join(`
`)):null,notes:N?v:null,onNotes:N?E:null,placeholder:R?"Or say what to change…":null,review:R?a($b,{notes:M,onApprove:o(O=>{T(O)},"onApprove"),onNotes:o(()=>{s(Pb(v)),E({})},"onNotes"),plan:w,ready:!C.
length||y!=null}):null,sheet:a(Ub,{plan:w}),track:a(Wb,{onWork:o(()=>x(!b),"onWork"),plan:w,work:b}),quiet:!b,view:B}}o(Zb,"usePlanSession");var ex=0,Ui=Bt(!0),qr=Bt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),tx=ye(null),rx=ye(null),ox=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function fE(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||D.state.gateway.get()!=="open"||!t.isActive()||ox(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?D.requestProfile(i.route,sn,c,d):D.request(sn,c,d),"queryFn")}).catch(
()=>{})}o(fE,"recoverOpen");function sx(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[H,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:ox(l)+ +(l.state.fetchStatus!=="idle")}]));rx.set({target:t,isCurrent:n,attempts:i})}
o(sx,"recoverPlayerOpens");function nx(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(nx,"unavailable");function _s({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=He(Ui)&&d,h=Ue(),m=de(rx);de(D.state.connectionId??tx),de(D.state.profile??tx);let g=_e(),[b,x]=K(null),[y,k]=K(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:nx(s,null),
key:++ex})),[v,E]=K(null),A=b?.key===y.key?b:null,w=nx(s,A),C=l&&u?Ps(s,A):null,M=y.visit!==g&&(!A||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==w||C&&C!==y.build,N=M&&r&&!!A&&v!==y.key,S=M&&!N?{target:c,visit:g,id:t,reload:n,enabled:r,empty:w,build:C,key:++ex}:y;S!==y&&k(S),I(()=>{N&&Ha(()=>E(y.key))},[N,y.key,c,t,n,C]);let L=pe(
()=>[H,"player",...e?[e]:[],S.id,S.reload,S.key],[e,S]),P=Ne({queryKey:L,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:_,buildId:B,romSha256:T,builtAt:O}=P.
data??{};return I(()=>{if(!r||!u||!m)return;let z=h.getQueryCache().find({queryKey:L,exact:!0}),j=m.attempts.get(z);j&&(m.attempts.delete(z),fE(h,z,S.id,j,m))},[r,u,m,h,L,S.id]),I(()=>{r&&_&&x({key:S.
key,url:_,buildId:B,romSha256:T,builtAt:O})},[S.key,r,_,B,T,O]),{player:P,opened:`${S.target}:${S.id}:${S.reload}`}}o(_s,"usePlayerQuery");var mE={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Vp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Vp,"targetKind");function Yl(e,t){let n=Vp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":mE[n]??"Part of the screen"}o(Yl,"targetLabel");function ix(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(ix,"targetRect");async function $r(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await yt(pm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o($r,"saveCapture");function hE(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(hE,"annotationText");async function Ql(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let{path:s,failure:i}=await $r(t,typeof n.image=="string"?n.image:"");r()&&(await $t(e,t,hE(t,n,s),r),i&&D.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Ql,"annotateGame");async function Vl(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await $r(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await $t(e,t,c,r),l&&D.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Vl,"askAboutGame");function ax(e){let[t,n]=K({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Re((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(dt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(dt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(dt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(dt.MARK_REMOVE,{id:s}),"remove")}}o(ax,"useA\
nnotate");function lx(e){let t=ix(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(lx,"markPosition");function gE(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Vp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(gE,"markDetail");async function cx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){D.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await $r(t,d.image)),!!l())){if(!i()){c(u);return}bE({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(cx,"sendMarks");function bE({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${Yl(u.
name,u.role)}`,image:u.image,detail:gE(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Al(e,d,p),l&&D.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(bE,"attachMarks");var dx="[role^=menuitem]";function Jp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=K(!1),d=F(null),p=F(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return I(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(dx)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Pl(h,h.currentTarget,dx),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(G,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(G,{name:"check",size:12}):null]},h.id))}):null]})}o(Jp,"BarMe\
nu");var Hr=Object.freeze(["fit",2,3,4]),Jl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),xE=o(e=>({width:bo*e,height:an*e}),"screenAt"),yE=o(e=>{let t=bo*e/Ch;return{width:t,height:t/Eh}},"deviceAt");function wE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(wE,"largestStep");function px(e,t,n){let r=e==="device"?yE:xE,s=wE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Hr.filter(l=>l==="fit"||l<=s)}}o(px,"playerSize");function Gn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Gn,"BarButton");function ux({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:m,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
Jp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(Gn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Gn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:u}),a(Gn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Gn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Gn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(Jp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Hr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Jl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{Hr.includes(y)?r({scale:y}):y==="ask"?p():m(y)},"onPick")}),a(Gn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Gn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(ux,"ControlBar");function fx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Gn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Gn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(fx,"AnnotateBar");function vE({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(vE,"Colors");function kE({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Yl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:lx(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(vE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(kE,"MarkCard");function mx({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(kE,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}o(
mx,"AnnotatePanel");var AE=12,hx=o(e=>String(e).trim().toLowerCase(),"keyOf"),SE={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},gx={failed:0,untested:1,review:1,todo:2};function EE(e){
let t=o((s,i)=>(s??[]).map(l=>({key:hx(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${hx(s.id)}`,text:Si(s),state:SE[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>gx[s.state]-gx[i.state])}o(EE,"reportChecks");var Xp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function bx(e,t,n={}){
let r=n[t]??Xp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of EE(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(bx,"checklist");function xx(e,t,n,r){let s=e[t]??Xp(),i={...s.ticks};return r?i[n]=!0:delete i[n],wx(
{...e,[t]:{...s,ticks:i}})}o(xx,"withTick");function yx(e,t,n,r){let s=e[t]??Xp(),i={...s.ticks};return delete i[n],wx({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(yx,"withReport");function wx(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,AE).map(n=>[n,e[n]]))}o(wx,"trim");function vx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(vx,"promptFor");function kx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(kx,"messageFor");var Ax="playtest",CE=40,Sx=o(e=>{let t=e.storage.get(Ax,null);return t&&typeof t=="object"?t:{}},"readAll"),lr=new Map,Zp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Ex(e,t,n){for(let[
r,s]of[...lr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(lr.delete(r),lr.set(Zp(e,t,n,d,p),s))}}o(Ex,"bindPlaytest");function KE(e){let t=lr.get(e)??ye({entries:[],sending:!1});return lr.delete(
e),lr.set(e,t),lr.size>6&&lr.delete(lr.keys().next().value),t}o(KE,"sessionFor");function NE(e,t,n,r){let s=Sx(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?xx(i,n,c.key,!0):yx(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(Ax,Object.fromEntries([...l.slice(-(CE-1)),[t,i]]))}o(NE,"remember");function Cx({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=K(()=>KE(s)),{entries:p,sending:u}=de(d),h=F(!1);I(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=p.map(([,v])=>v).filter(v=>v.text.trim()),g=Sx(e)[t.id],
b=pe(()=>bx(r,n,n?g:{}),[r,n,g]),x=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),y=o((v,E)=>{let A=d.get();if(A.sending)return;let w=new Map(A.entries);E?w.set(v,E):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),k=o(async()=>{if(!l()||d.get().sending||!m.length)return!1;let v=c.current,E=o(()=>h.current&&v&&c.current===v&&l(),"current"),A=[];d.set({entries:p,sending:!0});
try{for(let[R,M]of m.entries()){if(!M.image)continue;if(!E())return!1;let{path:N,failure:S}=await $r(t,M.image);if(!N)return D.notify({kind:"warning",message:"Could not attach frame: "+S}),!1;let L="F\
rame "+(R+1);A.push({path:N,name:L,image:M.image,detail:L+" for item "+(R+1)+": "+N})}if(!E())return!1;let w=kx(t,n,m);return await i(w,w,A,{mustLand:!0,retryInPlayer:!0,onBound:Tg})?(d.set({entries:[],
sending:!1}),n&&NE(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:m,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:k}}o(Cx,"usePlaytest");var Wi=o((e,t)=>({x:Math.max(0,Math.min(bo-1,Math.floor(e))),y:Math.max(0,Math.min(an-1,Math.floor(t)))}),"position");function eu({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
bo*100+"%",top:(e.y+.5)/an*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(eu,"Pin");function Kx({capture:e,cancel:t}){let[n,r]=K(e.pin),s=F(null);return I(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Wi(80,72);r(Wi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Wi(80,72):Wi(bo*(c.clientX-d.left)/d.width,an*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(eu,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Wi(80,72)),children:[a(G,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Kx,"PinEditor");var Ln={key:null,text:"Report issue"},Nx={text:"",image:"",pin:null},BE=o(e=>e.state!=="done"&&e.state!=="reported","available");function Bx({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(eu,{point:e.pin})]}):null}o(Bx,"Thumbnail");function RE({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Bx,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Ln),children:a(G,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(G,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(G,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(G,{name:"send",size:14}),
"Send feedback"]})]})]})}o(RE,"Review");function ME({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(BE(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(G,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(ME,"CheckList");function Rx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:m,items:g,pending:b,update:x,send:y,sending:k}=Cx(e),[v,E]=K("question"),[A,w]=K(null),[C,R]=K(!1),M=F(null),[N,S]=K(!1),L=F(null),P=F(null),_=b.filter(re=>!m.get(re.key)?.text.trim()),B=A??_[0]??
b[0]??Ln,T=B===Ln,O=m.get(B.key)??Nx,z=T?{text:Ln.text,replies:[]}:vx(B,s),j=v==="review"&&h.length>0,V=v==="list"||!j&&!A&&!b.length&&g.length>0,q=b.findIndex(re=>re.key===B.key),W=!C&&!T&&b.slice(q+
1).find(re=>!m.get(re.key)?.text.trim()),Y=h.length,$=k||N,ae=c&&T&&!V&&!j;me(()=>{ae&&(M.current=m.get(null))},[ae]);let ce=o((re,le=!1)=>{w(re),R(le),E("question"),d(!0)},"select"),ne=o(()=>{E("revi\
ew"),d(!0)},"showReview"),fe=o(re=>{w(B);let le={item:T?null:B,question:z.text,...O,...re},ge=le.choice==="Other"?"":le.choice;le.text=[ge,le.note?.trim()].filter(Boolean).join(" · "),x(B.key,le)},"c\
hange"),Z=o(()=>{W?ce(W):Y?ne():(w(null),d(!1))},"next"),Q=o(async(re,le=B)=>{let ge=p.current,qe=m.get(le.key);S(!0);try{let Me=re&&qe?.image||await t.snap();if(!ge||p.current!==ge)return;if(!Me){D.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let ze=o(se=>x(le.key,{...Nx,item:le===Ln?null:le,question:le===Ln?Ln.text:z.text,...qe,image:Me,pin:se}),"apply");w(le),re?l({
image:Me,pin:qe?.pin,apply:ze}):ze(null)}finally{S(!1)}},"capture"),ie=o(()=>{ce(Ln),n&&!m.get(null)?.image&&Q(!1,Ln)},"reportIssue"),ue=o(()=>{x(null,M.current),w(null),C?ne():d(!1)},"cancelIssue"),xe=o(
async()=>{await y()&&(w(null),E("question"),d(!1))},"submit");I(()=>{if(!c||!P.current)return;let re=P.current,le=re.closest(".cs-ip"),ge=re.closest(".cs-b-tx"),qe=le.offsetHeight;return Nt(Me=>{let ze=le.
offsetHeight-qe;if(qe=le.offsetHeight,!Me.some(se=>se.target===re)){if(ze<=0)return;let se=re.getBoundingClientRect(),be=ge.getBoundingClientRect();if(se.top-ze>=be.bottom||se.bottom-ze<=be.top)return}
re.scrollIntoView?.({block:"nearest"})},re,le)},[c]);let Oe=T||O.choice==="Other"||O.addNote||O.image||C;I(()=>{c&&Oe&&!$&&!j&&!V&&L.current?.focus()},[c,Oe,$,j,V,B.key]);let J=Y?f("button",{type:"but\
ton",className:"cs-b-link",onClick:ne,children:[a(G,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-\
pm-btn","aria-label":"Playtest",onClick:()=>ce(null),children:[a(G,{name:"checklist",size:14}),"Playtest",_.length?a("span",{className:"cs-pt-badge",children:_.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),J,f("button",{type:"button",className:"cs-ip-btn",disabled:$,onClick:ie,children:[a(G,{name:"flag",size:14}),"Report issue"]})]});
let oe=o(()=>{_.length?ce(_[0]):g.length?E("list"):d(!1)},"back"),X=o(re=>{x(re.item?.key??null,null),Y===1&&ce(re.item??Ln)},"remove");return f("fieldset",{ref:P,className:"cs-pt-panel",disabled:$,"a\
ria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:j?"Review feedback":V?"All checks":T?"Report issue":"Playtest"}),j&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!V&&!j&&q>=0?f("span",{className:"cs-pt-progress",children:[q+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!j&&!V&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>E("list"),children:["All checks (",g.length,")"]}):null,j?null:J,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(G,{name:"\
chevron-down",size:14})})]}),j?a(RE,{answers:h,edit:re=>ce(re,!0),remove:X,send:xe,enabled:u,back:oe}):V?a(ME,{items:g,choose:re=>ce(re)}):f(Ve,{children:[T?null:f(Ve,{children:[a("div",{className:"cs\
-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((re,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":O.choice===re,onClick:()=>fe(
{choice:re,outcome:re==="Other"?null:le===0?"works":"issue"}),children:re},re))})]}),Oe?f("div",{className:"cs-pt-entry",children:[a(Bx,{answer:O}),a("textarea",{ref:L,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:O.note??"",onChange:re=>fe({note:re.target.value,addNote:!0})}),O.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>fe({image:"",pin:null}),children:a(G,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
Q(!0)},children:[a(G,{name:"location",size:14}),O.pin?"Edit pin":"Pinpoint"]}),O.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{Q(!1)},
children:a(G,{name:"device-camera",size:14})}),!Oe&&O.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>fe({addNote:!0}),children:[a(G,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),T?a("button",{type:"button",className:"cs-ip-btn",onClick:ue,children:"Cancel"}):O.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(B.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:Z,children:"Skip"}),O.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:Z,children:[W?"Save & next":"Review",a(G,{
name:"arrow-right",size:14})]}):null]})]})]})}o(Rx,"PlaytestPanel");var PE=["Left","Up","Down","Right"],_E=["A","B","Start","Select"];function TE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of PE){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===yi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),..._E.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(TE,"rows");function Mx({controls:e,bindings:t=yi,frameRef:n,active:r,stacked:s}){
let[i,l]=K([]);return I(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===_t.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
_t.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(G,{name:"record-keys",size:16}),"PC controls"]}),TE(e,t).map(({label:c,button:d,keys:p,pad:u})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(m=>a("kbd",{className:r&&i.includes(m)?"held":"",children:m},m))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Mx,"PcControls");var Tx="inlinePlayer",Px={view:"screen",scale:"fit",finish:"",panel:!1},tu=ye(null);function Ix(e){let t={...Px,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Hr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Px.finish,panel:t.panel===!0}}o(Ix,"clean");var _x=o(e=>tu.get()??Ix(e.storage.get(Tx,null)),"current");function Xl(e){
let t=de(tu)??_x(e),n=Re(r=>{let s=Ix({..._x(e),...r});e.storage.set(Tx,s),tu.set(s)},[]);return[t,n]}o(Xl,"usePlayerPrefs");async function IE({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await $r(e,n);s()&&(i?Al(t,[{key:i,path:i,name:"this frame"}],r):(cs(t,r),D.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(IE,"attachFrame");async function Dx({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await IE({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Dx,"askAboutMoment");var DE=300,OE=220,Ox=176,nu=16,GE=40,LE=760,FE=.74;function zE(e,t,n){let[r,s]=K({width:0,height:an});return me(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:FE));if(t&&n==="screen"){let m=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-m-2*nu-GE,x=Math.min(h,3*an);h=Math.max(x,Math.min(b,4*an))}s({width:i.clientWidth,height:h})},"measure"),u=Nt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(zE,"useRoom");function jE(e){let[t,n]=K(!1);return I(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(jE,"useFullScreen");function Ts({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=de(Pt),h=u===p,m=He(za);I(()=>{(u===null||u==="page")&&Kt(p)},[u,p]),I(()=>()=>Zt(p),[p]);let[g,b]=K(0),[x,y]=Xl(e),k=m(),v=He(Ui)&&k,{key:E,canUseBackend:A}=He(qr),
{player:w,opened:C}=_s({scope:"build",id:t.id,reload:g,game:t,queryFn:ja(t.id,m),enabled:h,canRequest:k,followBuild:!0,target:E}),R=F(null),M=F(null),N=Re(Be=>{M.current=Be,d(Be)},[d]),S=F(null),L=`${C}\
:${w.data?.buildId??w.data?.romSha256}`,P=h&&w.data?.url?`${L}:${w.data.url}`:null,_=F([]);I(()=>{let Be=_.current.filter(Fe=>Fe.frame===M.current);if(_.current=v?[]:Be,v)for(let Fe of Be)Fe.submit()},
[P,v]);let[B,T]=K(null),O=B&&B.frame===P&&h?B:null,z=Nn({ctx:e,frameKey:P,frameRef:M,scopeRef:R,visible:h&&!O}),j=ax(z),{aside:V}=He(Ks),[q,W]=K(()=>!V&&x.panel),[Y,$]=K(!1),ae=q&&!O&&!j.active,ce=zE(
R,ae,x.view),ne=jE(S),fe=!!V&&!j.active&&!q,Z=ce.width<(j.active?LE:Ox+320+2*nu),Q=Zp(E,t.id,n,i?.n,w.data?.buildId??w.data?.romSha256),ie=F(x.panel);I(()=>{ie.current!==x.panel&&(ie.current=x.panel,W(
x.panel))},[x.panel]),I(()=>T(null),[P,Q]),I(()=>{if(!j.active)return;let Be=o(Fe=>{Fe.key==="Escape"&&!Fe.target?.closest?.("textarea, input")&&j.cancel()},"escape");return window.addEventListener("k\
eydown",Be),()=>window.removeEventListener("keydown",Be)},[j.active]);let ue=w.data?.skins??[],xe=F(null),Oe=o(Be=>ue.some(Fe=>Fe.id===Be),"has"),J=xe.current?.frame===P?xe.current.id:null,oe=Oe(x.finish)?
x.finish:J??w.data?.skin??"";Oe(oe)&&(xe.current={frame:P,id:oe});let X=pe(()=>`view=${x.view}&color=${oe}`,[P]),re=!!w.data?.url&&z.frame.ready,le=o(()=>{z.send(dt.VIEW,{view:x.view}),z.send(dt.FINISH,
{id:oe})},"sync");I(()=>{re&&le()},[re,x.view,oe]);let ge=Z?0:fe?OE:j.active?DE:Ox,qe=ne?{width:screen.width,height:screen.height}:{width:Math.max(160,ce.width-ge-2*nu),height:Math.max(an,ce.height)},
Me=px(x.view,x.scale,qe);I(()=>{fe&&R.current?.scrollIntoView?.({block:"end"})},[fe,Me.height]);let ze={onAsk:o(()=>{Dx({bridge:z,game:t,stored:n,canUseBackend:A})},"onAsk"),onAnnotate:j.start,onShot:o(
()=>z.press("screenshot"),"onShot")},se=o(async()=>{let Be=M.current;if(Be){$(!0);try{await cx({bridge:z,build:i?.n??null,game:t,notes:j.notes,stored:n,canUseBackend:A,sameFrame:o(()=>M.current===Be,"\
sameFrame"),defer:o(Fe=>_.current.push({frame:Be,submit:Fe}),"defer")})}finally{$(!1)}}},"done"),be=a(Mx,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:M,active:re&&!O&&!z.frame.paused,stacked:ae&&
!Z},L),Ie=j.active?a(mx,{annotate:j,layout:Z?"tabs":"side"}):fe?f("div",{className:"cs-ip-aside",children:[be,V]}):be,Ee=w.data?.url&&a(Rx,{bridge:z,build:i?.n,canUseBackend:A,ctx:e,enabled:v&&re,frameRef:M,
game:t,note:r,onSend:l,open:q,ready:re,report:s,sessionKey:Q,setOpen:W,onPin:o(Be=>T({...Be,frame:P}),"onPin")},Q),$e=j.active?a(fx,{busy:Y,count:j.marks.length,onCancel:j.cancel,onDone:o(()=>{se()},"\
onDone"),title:t.title}):a(ux,{...ze,fits:Me.fits,finish:oe,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Be=>Be==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:re,setPrefs:y,skins:ue,title:t.title}),he=h?f("div",{className:O?"cs-ip-stage marking":"cs-ip-stage",children:[a(In,{game:t,onRefresh:o(
()=>b(Be=>Be+1),"onRefresh"),player:w,refreshing:w.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:O?!0:void 0,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${Me.
width}px`,height:`${Me.height}px`},children:a(Dn,{ctx:e,frameKey:L,frameRef:N,game:t,player:w,query:X,ready:re,visible:!0})})}),O?a(Kx,{capture:O,cancel:o(()=>T(null),"cancel")}):null]}):a(Wr,{onBring:o(
()=>Kt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Z?" narrow":""}${ae?" testing":""}`,ref:R,children:[O?null:$e,f("div",{className:"\
cs-ip-body",children:[he,Z?null:Ie]}),Z?Ie:null,a("div",{hidden:!!(O||j.active||!h),children:Ee})]})}o(Ts,"InlinePlayer");var UE=new Set(["project_create","project_create_blank","project_select"]);function Gx(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(UE.has(mt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Gx,"rootOf");var Zl=/\s*\((recommended|suggested)\)\s*$/i;function WE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=K({}),[l,c]=K({}),[d,p]=K(!1),u=r.every(b=>s[b.qid]),h=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),m=F(null);I(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let k=Number(x.key),v=r.find(A=>!s[A.qid])??r[r.length-1],E=Array.isArray(v?.choices)?v.choices:[];k>=1&&k<=E.length&&(x.preventDefault(),h(v.qid,E[k-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await kp(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,x)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,k)=>{let v=Zl.test(y),E=y.replace(Zl,"");return f("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:k+1}),a("span",{className:"cs-grow",children:E}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let k=y.target.value;c(v=>({...v,[b.qid]:k})),h(b.qid,k.trim()?k:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(U,{onClick:o(()=>Mn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(WE,"BuildQuestions");function Lx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ki[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{kp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ki[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>Mn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(WE,{item:t,stored:e})]})}o(Lx,"BuildPromptCard");function Fx({chat:e,onStop:t}){let n=un(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Se} is ${Dt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Bi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>Mn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Fx,"BuildStatus");var qE=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function zx(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(zx,"firstVisibleTurn");function jx(e,t,n,r){if(!t)return null;
let s=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let p of e[d].querySelectorAll(qE)){let u=p.getBoundingClientRect();!s&&u.top>=n&&u.top<r&&(s=p,i=u.top),u.top<n&&u.
bottom>n&&(l=p,c=u.top)}return s?{node:s,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(jx,"placeFromTurns");function Ux(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return jx(r,zx(r,t),t,n)}o(Ux,"readingPlace");var qi=new Map;function Wx(e,t,n){if(n)return qi.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=zx(i,r);return e&&l?qi.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):qi.delete(e),jx(i,l,r,s)}o(Wx,"trackScrollPlace");function ru(e,t,n){let r=t.findIndex(s=>s.key===qi.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}o(ru,"placeLimit");function qx(e,t){let n=qi.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.
scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(qx,"returnToPlace");function $x(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
o($x,"firstSend");function Hx(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Hx,"settleEntries");var $E={added:"+",changed:"~",removed:"−"};function Yx(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(ys(r)?r:ws(t,r));return s?{path:s,version:n,kind:or(s),step:e.text}:null}o(Yx,"changeImage");
function Qx(e,t){let n=Dl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Yx(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&zp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:wt(u),unlisted:!0,image:Yx({asset:u,text:wt(u)},t,c)}))],edited:l,primary:i}}o(Qx,"buildCardArt");function HE({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Kr(t?e:null,c),u=Kr(e,d),h=He(Ht),[m,g]=K(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let E=await De(Uf,{path:e,root:h,version:p.asset.versionId},2e4);if(!E?.ok)throw new Error(E?.error??"It could not be put back.");Xa(e,E.path),g("undone")}catch(E){g(null),
D.notify({kind:"error",message:`Could not undo ${x}: ${ke(E).message}`})}},"undo"),k=o((E,A,w)=>a("button",{"aria-label":b?`Look closer at ${A.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>i?.({path:e,version:w?d:c,kind:or(e),step:A},C.currentTarget),"onClick"),type:"button",children:a(Ir,{loaded:E})}),"side"),v=b&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?k(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,k(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),v&&m!=="undone"?a(U,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&m!==
"undone"?a(U,{disabled:m==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),v&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${wt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(HE,"BeforeAfter");function Vx({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:$E[e.kind]??"~"}),e.image?a(Ti,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Vx,"ChangeRow");function YE({change:e,onOpen:t}){let{state:n}=Kr(e.image.path,
e.image.version);return n==="none"?null:a(Vx,{change:e,onOpen:t})}o(YE,"UnlistedRow");function QE({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?YE:
Vx,{change:n,onOpen:t},r))})}o(QE,"ChangeList");function Jx({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}o(Jx,"Mark");function ou({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(Jx,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(ou,"Lines");function Is({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Is,"Section");function Xx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,x]=K(!1),y=s?.state==="failed",{changes:k,edited:v}=e,{tested:E,failed:A,untested:w}=zh(l),C=l?.notes??
[],R=l?.difficulty,M=i.unfinished,N=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?wt(t):"Done"),S=l?.summary,L=[...new Set([t,...v])].filter(Boolean),P=[[E.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([O])=>O),_=S||k.length||P.length||R||M||n,B=L.map(O=>a(HE,
{actions:d&&!u,alone:!s&&O===t,from:i.startedAt,onOpen:h,onSend:m,path:O,to:i.endedAt},O)),T=p&&!y;return f("div",{className:y?"cs-b-bc bad":T?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...T?B:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:T?N:void 0,children:N}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?hs(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,M?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...T?[]:B,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([O,z,j,V])=>f("li",{children:[a(Jx,{icon:z,tone:j}),a("b",{children:O}),a("span",{children:V})]},V))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,_?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(G,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,M?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[M.reason,M.notCurrent,...M.notVerified].
filter(Boolean).map((O,z)=>a("p",{children:O},z))]}):null,k.length?a(Is,{heading:k.every(O=>O.kind==="added")?"Made":"Changed",wide:!0,children:a(QE,{changes:k,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,E.length?a(Is,{heading:"Play-tested",wide:!0,children:a(ou,{icon:"check",lines:E,tone:"ok"})}):null,A.length?a(Is,{heading:"Failed",wide:!0,children:a(ou,{icon:"close",
lines:A,tone:"bad"})}):null,w.length?a(Is,{heading:"Not tested",children:a(ou,{icon:"circle-large",lines:w,one:!0})}):null,C.length?a(Is,{heading:"You might notice",children:C.map((O,z)=>a("p",{children:O},
z))}):null,R?a(Is,{heading:"Difficulty",children:a("p",{children:R})}):null]}):null]})}o(Xx,"BuildCard");function Zx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>cs(e,n),"onClick"),type:"button",children:n},n))})}o(Zx,"NextSteps");function ey({frames:e,onOpen:t}){let[n,r]=K(0),[s,i]=K(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Tt(c.path,c.version),p=l===e.length-1;return I(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Ti,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(G,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(ey,"FrameReplay");function ty({helper:e,now:t}){let n=ir(e,t),r=wb(e),s=[e.model?["Model",pt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",zr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(ty,"HelperCard");function ec({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=yb(e),time:c=null}){let[d,p]=K(!1),u=jl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(No,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??zr(ir(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
G,{name:"chevron-right",size:12})})]}),d&&s?a(ty,{helper:e,now:t}):null]})}o(ec,"HelperRow");function VE({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(VE,"Summary");function ny({helpers:e,stored:t,picked:n=null}){
let[r,s]=K(!1),i=e.some(d=>d.status==="working"),l=un(i),c=e.map(d=>a(ec,{helper:d,now:l,onOpen:o(()=>dl(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(No,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(VE,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:zr(vb(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(ny,"HelperGroup");function ry({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(ec,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>dl(n,e.helper):null,time:hs(t),title:s})})}o(ry,"HelperNotice");function oy({helpers:e,stored:t}){let[n,r]=K(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await ml(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(oy,"HelperWaiting");var JE="800px 0px",sy=new WeakMap;function XE(e,t){let n=e.closest(".cs-b-tx"),r=sy.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:JE})},sy.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(XE,"whenNear");function iy(){let e=F(null),[t,n]=K(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:XE(e.current,()=>n(!0)),[t]),[e,t]}o(iy,"useNearView");var ZE=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function ay(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
ZE()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(ay,"useFoldBody");var tc="cs-b-fold";function eC({text:e}){let t=F(null),[n,r]=K(!1),[s,i]=K(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");me(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),me(()=>Nt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(tc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(eC,"Thought");function nc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(G,{name:t?"thinking":"comment",size:12})}),t?a(eC,{text:e.text.trim()}):
a(tn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(nc,"Said");function tC({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Zl,"")},r))}):null]})}o(tC,"Answered");function Ro({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Bi(e-t):""}),n]})}o(Ro,
"TraceRow");function nC({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(As,{asset:n})},`${n.path}\
#${n.version}`))})}o(nC,"AssetStack");function $i({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Na(),[u,h]=_i(c&&`fold:${c}`,null),m=u?.live===
t?u.shown:t&&!d,g=ay(m&&e.entries.length>0),b=F(null),x=F(!1);me(()=>{let N=b.current?.parentElement.nextElementSibling;!m&&x.current&&(x.current=!1,b.current.focus()),N&&(N.inert=!m)},[m]);let y=e.steps.
length,k=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(G,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),E=n&&r?ms(r-n):null,A=t?e.running?Dt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,w=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(N=>N.type==="thought")?"Thought":"Activity",C=new Map;for(let N of e.assets){let S=C.get(N.version)??
[];S.push(N),C.set(N.version,S)}let R=Dl(e,i),M=g.drawn?e.entries.map((N,S)=>N.type==="step"?a(Ro,{at:N.tool.startedAt,since:n,children:a(Ko,{assets:C.get(N.tool.id)??[],freshFrom:k,named:!0,onOpenAsset:l,
tool:N.tool})},N.tool.id??`step${S}`):a(Ro,{at:N.item.at,since:n,children:N.type==="asked"?a(tC,{item:N.item}):a(nc,{item:N.item,onOpenAsset:l,root:i,thought:N.type==="thought"})},`${N.type}${S}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:v}),A?a("b",{children:A}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(gs,{since:n})}):E?a("span",{className:"cs-b-dur",children:E}):null,a(G,{name:m?"chevron-down":"chevron-right",size:12})]}),R.length&&!m?f("button",{"aria-la\
bel":`See the ${R.length===1?"picture":`${R.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(N=>l?.(R[0],N.currentTarget),"onClick"),type:"button",children:[a(nC,{assets:R}),a("\
span",{children:`${R.length} ${R.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:M})})}):null]})}o($i,"Worked");function ly({user:e,notice:t=null,stored:n}){return e.notice?a(ry,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(wl,{item:r},Nr(r)))}):null,a("span",{children:e.text})]})}o(ly,"UserMessage");function rC({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:k,helpers:v=null,pickedHelper:E=null}){let A=v?.helpers??[],w=lb(Fi(e,d),v?.stepIds??
[]),C=A.filter(oe=>oe.status==="working"&&(oe.waited||!t)),R=e.user,M=w.end,N=M?.at??null,S=t||e.items.length>0,L=R?.at??M?.startedAt??null,P=He(_l),_=t||!P&&w.entries.length>0,B=M?.status==="complete"&&
l?.state==="failed"?"error":M?.status??null,T=w.report,O=!t&&(l||T),z=t?null:Qx(w,d),j=l?.state==="failed"?null:z?.primary,V=w.frames,q=V.at(-1)??null,W=[...w.assets];for(let oe of[...V,...Gi(w.replies,
d),...z?.changes.map(X=>X.image)??[]])oe&&!W.some(X=>X.path===oe.path&&X.version===oe.version)&&W.push(oe);let Y=F(null);Y.current=W;let $=Re((oe,X)=>{let re=Y.current,le=re.findIndex(ge=>ge.path===oe.
path&&ge.version===oe.version);le===-1?x([...re,oe],re.length,X):x(re,le,X)},[x]),ae=h&&!s,[ce,ne]=iy(),fe=!t&&l?.state!=="failed"&&!j&&q?a(ey,{frames:V,onOpen:$}):null,Z=j?l?[]:[j]:fe?V.map(oe=>oe.path):
[],Q=null,ie=null;i&&c&&(s?ie=O?a("span",{children:`Playable again when ${Se} finishes`}):null:ae?Q=a(Ts,{onSend:y,build:l,ctx:p,game:c,note:w.note,onClose:g,onFrame:b,report:T,stored:u},`player:${c.id}`):
On(c)?Q=a(Bo,{game:c,onPlay:m,state:"ready"}):Q=a(Bo,{game:c,state:"unplayable"}));let ue=ae||O||j?null:Q,xe=O||j?a(Xx,{art:z,primary:j,replay:fe,play:ae?null:Q,at:N,build:l,chatBusy:s,isLast:k,line:!!l&&
!i,onOpenAsset:$,onSend:y,parts:{...w,startedAt:L??null,endedAt:M?.at??null},playLabel:ie,report:T}):fe,Oe=w.outro.map((oe,X)=>a(tn,{item:oe,featuredPaths:Z,onOpenAsset:$,root:d},`o${X}`)),J=f("sectio\
n",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ce,children:[R?a(ly,{notice:v?.notice,stored:u,user:R}):null,...e.items.filter(oe=>oe.kind==="user"&&oe.followup).map((oe,X)=>a(ly,
{user:oe},oe.submission??`followup${X}`)),S?f("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${pt(R.model).
name}${R.effort?` · ${Es(R.effort)}`:""}`}):null,...w.intro.map((oe,X)=>a(tn,{item:oe,featuredPaths:Z,onOpenAsset:$,root:d},`i${X}`)),_?a($i,{endedAt:M?.at??null,folded:P,foldKey:u&&`${u}:${e.key}`,live:t,
onOpenAsset:$,parts:w,root:d,startedAt:L??n??(t?Date.now():null),status:B},"worked"):null,A.length?a(ny,{helpers:A,picked:E,stored:u},"helpers"):null,C.length?a(oy,{helpers:C,stored:u},"waiting"):null,
...Oe,xe,ae?Q:null,ue&&w.note?f("div",{className:"cs-b-bc",children:[ue,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.note})})]}):ue,...w.errors.map((oe,X)=>f("\
div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:oe.text}),k&&
!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(oe.text)&&a(U,{size:"sm",variant:"outline",onClick:o(()=>D.navigate(Ra(/api key/i.test(oe.text)?
"keys":"accounts",void 0,Xt())),"onClick"),children:"Reconnect provider"}),k&&!s&&oe.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y(oe.resend.text,oe.resend.shown,oe.resend.attachments??
[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${X}`)),w.buildFailed&&!t&&!O?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(G,{name:"\
error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),k&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y("The build failed. Please \
fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,M?.status==="interrupted"&&k&&!s?f("div",{className:"cs-b-stopped",children:[a("span",{
children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):
null,k&&!s&&!t?a(Zx,{stored:u,suggestions:T?.suggestions}):null]}):null]});return a(np.Provider,{value:!ne,children:J})}o(rC,"TurnView");var oC=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"\
sameItems"),cy=vr(rC,(e,t)=>oC(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ds=40,dy=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function py({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=He(Ks),g=t?.items??[],b=pe(()=>sr(g),[g]),x=F(new Map),y=pe(()=>{let Z=new Map;for(let Q of Il(b)){let ie=JSON.stringify(Q),ue=x.current.get(Q.key),xe=ue&&ue.sig===ie?ue.build:Q;x.current.set(Q.
key,{sig:ie,build:xe}),Z.set(Q.index,xe)}return Z},[b]),k=F(new Map),v=pe(()=>{let Z=new Map;for(let[Q,ie]of Gl(b,t?.helpers)){let ue=JSON.stringify(ie),xe=k.current.get(Q);k.current.set(Q,xe&&xe.sig===
ue?xe:{sig:ue,bundle:ie}),Z.set(Q,k.current.get(Q).bundle)}return Z},[b,t?.helpers]),E=de(ds),A=pe(()=>E?.stored===n?Ll(v,E):null,[v,E,n]),w=He(Ht),C=F(null),R=F(!0),[M,N]=K(!1),[S,L]=K(()=>ru(n,b,Ds)??
Ds),P=F(!1),_=!!t?.busy;me(()=>{let Z=ru(n,b,Ds);P.current=Z!==null,R.current=Z===null,L(Z??Ds),N(Z!==null)},[n]),me(()=>{$x(g)||Hx(C.current)},[n,S]);let B=F(null);me(()=>{let Z=C.current;Z&&(P.current?
(P.current=!1,qx(n,Z),O()):B.current!=null?(Z.scrollTop=Z.scrollHeight-B.current,B.current=null):R.current?Z.scrollTop=Z.scrollHeight:N(!0))},[g,t?.queued,S]);let T=F(null),O=o(()=>{T.current=Ux(C.current)},
"noteReading");I(()=>{let Z=C.current,Q=Z?.firstElementChild;if(!Q||typeof ResizeObserver!="function")return;let ie=new ResizeObserver(()=>{let xe=T.current;B.current==null&&(R.current?Z.scrollTop=Z.scrollHeight:
xe?.node.isConnected&&(Z.scrollTop+=xe.node.getBoundingClientRect().top-Z.getBoundingClientRect().top-xe.offset,R.current=!!xe.closing&&dy(Z),N(Oe=>Oe&&!R.current)))}),ue=o(xe=>{R.current=!1,T.current=
{...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-Z.getBoundingClientRect().top}},"hold");return ie.observe(Q),Z.addEventListener(tc,ue),()=>{ie.disconnect(),Z.removeEventListener(
tc,ue)}},[n]);let z=o(()=>{let Z=C.current;Z&&(R.current=dy(Z),T.current=Wx(n,Z,R.current),R.current&&M&&N(!1))},"onScroll"),j=o(()=>{let Z=C.current;R.current=!0,N(!1),Z?.scrollTo?.({behavior:"smooth",
top:Z.scrollHeight})},"jump"),[V,q]=K(null);I(()=>{if(!u)return;let Z=b.findIndex(ie=>ie.key===u.key);if(Z===-1)return;if(Z<b.length-S){L(b.length-Z);return}let Q=C.current?.querySelector?.(`[data-tur\
n="${u.key}"]`);Q&&(h(null),R.current=!1,Q.scrollIntoView?.({block:"start"}),O(),q({node:Q}))},[u,S,b,h]),I(()=>{if(!V)return;let{node:Z}=V;Z.setAttribute("data-flash","true");let Q=setTimeout(()=>Z.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(Q),Z.removeAttribute("data-flash")}},[V]);let W=He(jr),Y=Re((Z,Q,ie)=>W({assets:Z,index:Q,opener:ie}),[W]),$=pe(()=>{for(let Z=b.length-1;Z>=0;Z-=1)if(rb(b[Z]))
return Z;return-1},[b]),ae=Math.max(0,b.length-S),ce=b.length-1,ne=pe(()=>{let Z=[],Q=null;return b.forEach((ie,ue)=>{Z[ue]=Q,ie.user?.model&&(Q={model:ie.user.model,effort:ie.user.effort??""})}),Z},[
b]),fe=Fl(t);return a(zi.Provider,{value:fe,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:z,ref:C,children:f("div",{className:"cs-b-col",children:[ae>0?a("d\
iv",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let Z=C.current;B.current=Z?Z.scrollHeight-Z.scrollTop:null,L(Q=>Q+Ds)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ae,Ds)}\
 earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ae).map((Z,Q)=>{let ie=ae+Q;return a(cy,{build:y.get(ie)??null,chatBusy:_,ctx:e,game:ie===$?r:null,isLast:ie===ce,helpers:v.get(Z.key)??
null,pickedHelper:v.get(Z.key)?.helpers.includes(A)?A:null,latestBuild:ie===$,live:_&&ie===ce,turnStartedAt:_&&ie===ce?t?.turnStartedAt??null:null,previousModel:ne[ie]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:Y,onPlay:i,onSend:d,playerOpen:ie===$&&s,root:w,stored:n,turn:Z},Z.key)}),...yp(t).map((Z,Q)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:Z.text})]},`q${Q}`)),t?.lost?.length&&!_?a(sC,{chat:t,stored:n},"lost"):null,$===-1&&(s||On(
r))&&b.length&&!_?a("div",{className:"cs-b-her",children:s?a(Ts,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(Bo,{game:r,onPlay:i,state:"ready"})}):null,m.tail]})}),
M?f("button",{className:"cs-b-jump",onClick:j,type:"button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(py,"Transcript");function sC({chat:e,stored:t}){let n=yp(e).length,r=Za();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),a("b",{children:`${Se} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(
()=>{mg(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(sC,"LostTurnCard");function uy({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=He(qr),d=de(t),p=Re(A=>t.set(A?l:null),[t,l]),{openFor:u,since:h,capture:m}=de(e),g=de(h),b=de(ns),x=b[l],y=x?.fromHistory?x:null;
I(()=>{m()},[m,y]),I(()=>{if(!l||s?.busy||s?.opening)return;let A=e.get(),w=x&&x.seq>(A.seen[l]?.seq??0),C=A.startedChat&&[x?.sessionId,x?.conversationId].some(M=>M===A.startedChat||Qt.get(M)===A.startedChat),
R=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;A.since===h&&w&&(C||R)&&e.set({...A,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let k=g!==void 0,v=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(k&&v&&l&&u===l&&On(r,d===l)),onBound:o(A=>Ex(c,l,A),"onBound"),onFrame:p,onPlay:Re(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:ns.get()})),"onClosePlayer")}}o(uy,"useInlinePlayer");function fy(e,t,n){let[r]=K(()=>t!==null?t:We(e,"buildSelected","new")||"new"),s=t??r;return I(()=>{if(t===null){n(s);return}Ae(e,"buildSelected",t)},[e,n,s,t]),s}o(fy,"useBuildSelection");function my({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let m=de(Ge),g=de(Mr),[b,x]=K({
bound:{},released:{}}),y=fy(n,u,c),k=pe(()=>r.map(se=>{let be=se.session&&b.released[se.id]!==se.session.storedId?se.session:null,Ie=b.bound[se.id],Ee=be?.storedId,$e=(!Ee||Ee===Ie?.replaces?Ie?.stored:
null)??Ee??null;return{...se,session:be,title:se.displayTitle||se.title,buildSession:$e}}),[r,b.bound,b.released]),v=pe(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(be=>be.storedId===se.
storedId))].filter(se=>!k.some(be=>be.buildSession===se.storedId)),[d,i,k]),E=y.startsWith("pending:")?y.slice(8):null,A=E?k.find(se=>se.buildSession===E):null;I(()=>{A&&c(A.id)},[A?.id]),I(()=>{v.some(
se=>m[se.storedId]?.busy===!1)&&l()},[v.map(se=>m[se.storedId]?.busy).join(",")]);let w=A??k.find(se=>se.id===y)??null,C=v.find(se=>se.storedId===E)??null,R=y!=="new"&&!w&&!C,M=s&&R&&!E&&h.includes(y),
N=s&&R&&(E?!m[E]?.busy:!M),S=R&&(!s||!E),L=o(se=>{e&&p.choose(se===y?null:()=>c(se))},"select");I(()=>{N&&L("new")},[N,y]),I(()=>(ll.set(w?.id??null),()=>ll.set(null)),[w?.id]);let P=!!(w?.session&&w.
session.thisProfile===!1),_=P?null:w?.buildSession??C?.storedId??null,B=_?m[_]:null,[T,O]=K({}),z=w&&_&&T[w.id]===_?_:null,j=!!(w&&!P&&(!_||z));I(()=>{O(se=>{let be=Object.entries(se).filter(([Ie,Ee])=>k.
some($e=>$e.id===Ie&&$e.buildSession===Ee));return be.length===Object.keys(se).length?se:Object.fromEntries(be)})},[k]);let[V,q,W]=Ip(n,y==="new"||j),Y=g.has(w?.id),$=!!(B?.opening||_&&!j&&!B?.runtime&&
!B?.failure&&!B?.missing&&!B?.deleted);I(()=>{_&&B?.runtime&&lg(_,B.runtime)},[_]),I(()=>{!_||B?.runtime||B?.opening||B?.failure||B?.deleted||(w?.session?.storedId===_&&w.session.exists===!1?Le(_,se=>se.
missing?se:{...se,missing:!0}):xl(_,w?.id))},[_,B?.runtime]),I(()=>{_&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Le(_,se=>({...se,seenAt:Date.now()}))},[_,B?.lastCompleteAt,B?.busy]);let ae=uy(
p,w,B,!S&&!P),ce=o(()=>It()?(D.notify({kind:"warning",message:cn}),!0):!1,"refuseWhileUpdating"),ne=o(async({idea:se,name:be,plan:Ie})=>{if(ce())return!1;let Ee=null;try{Ee=await wp(be.trim()||"New ga\
me",V,W.data);let $e=await _n({action:"start",stored:Ee,name:be.trim()||null,plan:Ie}),he=await Fd(Ee,$e?.pending?.createdAt);if(!await ko(Ee,se.trim(),se.trim(),[],{mustLand:!0}))return _n({action:"c\
ancel",stored:Ee}).catch(()=>{}),It()||D.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Be={storedId:Ee,name:be.trim()||null,createdAt:Date.
now()/1e3};return t(Fe=>[...Fe,Be]),p.accept(he,()=>c(`pending:${Ee}`)),l(),!0}catch($e){return D.notify({kind:"error",message:`Could not start the conversation: ${ke($e).message}`}),Ee&&_n({action:"c\
ancel",stored:Ee}).catch(()=>{}),!1}},"startGame"),fe=o(async se=>{try{await _n({action:"cancel",stored:se.storedId})}catch(be){D.notify({kind:"error",message:`Could not discard it: ${ke(be).message}`});
return}t(be=>be.filter(Ie=>Ie.storedId!==se.storedId)),L("new"),l()},"discard"),Z=j?null:_,Q=Z?B:null,ie=Q?.unsettled?null:Q?.items??null,ue=b.bound[w?.id],xe=ue&&ue.stored===_?ue.replaces??w.id:_??w?.
id??"",Oe=F(null);(!Q?.busy||Oe.current===null)&&(Oe.current=ie);let J=pe(()=>Il(sr(Oe.current??[])),[Oe.current]),oe=o(async(se,be=[],Ie=se,Ee)=>{if(ce())return!1;let $e=p.state.get().capture();if(!j)
return $e&&await $e,_?ko(_,se,Ie,be,Ee):!1;let{id:he,title:Be}=w;if(Mr.get().has(he))return!1;Mr.set(new Set([...Mr.get(),he]));try{let Fe=await wp(Be,V,W.data);return ce()?!1:(await Promise.all([_n({
action:"bind",game:he,stored:Fe,...z?{replace:z}:{}}),$e]),ae.onBound(Fe),Ee?.onBound?.(_??he,Fe),x(An=>({...An,bound:{...An.bound,[he]:{stored:Fe,replaces:_}}})),l(),await ko(Fe,se,Ie,be,Ee))}catch(Fe){
return D.notify({kind:"error",message:`Could not start the conversation: ${ke(Fe).message}`}),!1}finally{Mr.set(new Set([...Mr.get()].filter(Fe=>Fe!==he)))}},"send"),X=o(()=>{w&&_&&B?.missing&&!Mr.get().
has(w.id)&&O(se=>({...se,[w.id]:_}))},"startOver"),re=o(async se=>{let be=se?.buildSession;if(be){try{await _n({action:"unbind",game:se.id,stored:be})}catch(Ie){D.notify({kind:"error",message:`Could n\
ot stop editing ${se.title}: ${ke(Ie).message}`});return}nt("session.set_hidden",{session_id:be,hidden:!1}).catch(Ie=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ke(
Ie).message)),x(Ie=>{let Ee={...Ie.bound};return delete Ee[se.id],{...Ie,bound:Ee,released:{...Ie.released,[se.id]:be}}}),y===se.id&&L("new"),l()}},"stopEditing"),le=F({key:"",value:{}}),ge=pe(()=>{let se={};
for(let[Ie,Ee]of Object.entries(m))se[Ie]={busy:!!Ee?.busy,waiting:!!Ee?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:Ie!==_&&(Ee?.lastCompleteAt??0)>(Ee?.seenAt??
0)};let be=JSON.stringify(se);return be!==le.current.key&&(le.current={key:be,value:se}),le.current.value},[m,_]),qe=w?.title??C?.name??(S?"Build":"New game"),Me=pe(()=>Sg(k,v,ge,y),[k,v,ge,y]),ze=pe(
()=>k.filter(se=>!se.buildSession&&se.id!==y),[k,y]);return I(()=>{if(!e)return;let se=o(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let Ie=Me[Number(be.key)-
1];Ie&&(be.preventDefault(),L(Ie.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Me,e]),{builds:J,composerKey:xe,discard:fe,draftOptions:W,draftPick:V,
elsewhere:P,entries:Me,fresh:j,game:w,inlinePlayer:ae,library:ze,opening:$,pendingItem:C,refuseWhileUpdating:ce,select:L,selected:y,send:oe,setDraftPick:q,shownChat:Q,shownStored:Z,startGame:ne,startingGame:Y,
startOver:X,stopEditing:re,stored:_,title:qe,unreadable:M,waitingForSelection:S}}o(my,"useBuildConversation");function hy({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Nb(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return me(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Bp(m.canvasWidth),x=((Number(m.y)||0)+
1)*8-m.canvasHeight;rr(u,Tr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:x*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(hy,"SceneCanvas");function gy({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(gy,"CoverInGame");function by({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}o(by,"HintBar");function su({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=K(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(su,"NoteBar");var hn={width:160,height:144};function xy({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=F(null),{asset:d}=Tt(e.path,e.version),p=So(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return me(()=>{let m=c.current,g=m?.getContext?.("2d");if(g&&(m.width=hn.width*l,m.height=hn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height),p&&g.drawImage(p,0,0,hn.width,hn.height,
0,0,hn.width*l,hn.height*l),n&&i)){let b=Math.floor((hn.width-u)/2),x=Math.floor((hn.height-h)/2);rr(g,Tr(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(xy,"OnBackground");function iC({background:e,on:t,onPick:n}){let[r,s]=ar();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(qp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(iC,"BackgroundChoice");function yy({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(iC,{background:r,on:r===t,onPick:n},r.key))]})}o(yy,"BackgroundStrip");var aC=[["½×",.5],["1×",1],["2×",2]];function lC({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(lC,"Scrubber");function wy({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(G,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(G,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(G,{name:"debug-step-over",size:14})}),a(lC,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:aC.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(wy,"PlaybackBar");var cC={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function vy(e,t){let n=F(e);n.current=e,I(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=cC[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(vy,"usePopupKeys");var ky=[1,2,3,4,6,8,12,16],Hi=o(e=>ky.find(t=>t>e)??16,"zoomIn"),Yi=o(e=>[...ky].reverse().find(t=>t<e)??1,"zoomOut");function Ay(e){let[t,n]=K({width:0,height:0});return me(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Nt(s,r)},[]),t}o(Ay,"useBoxSize");function Sy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Sy,"fitScale");function Ey({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Mg,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(Ey,"ImageStage");function dC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Yi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(Hi(e)),"onClick"),type:"button",children:"+"})]})}o(dC,"ZoomControl");function Cy({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=F(null);return I(
()=>{let u=l.current;if(!u||!d)return;let h=o(m=>{m.preventDefault(),i(m.deltaY<0?Hi(s):Yi(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(G,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(G,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(dC,{scale:s,setZoom:i}):null,c?f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}o(Cy,"StageViewport");function Ky(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(Ky,"isCurr\
ent");var Fn="On a background";function rc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(rc,"Segment");function Ny({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Ss(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[m,g]=K(()=>({last:h,paths:new Set}));h&&m.last!==h&&g({last:h,paths:new Set(m.paths).add(h.path)});let b=pe(()=>Ab(e,e[t],u,m.paths),[e,t,u,m.paths]),x=b.flatMap(
([,ve])=>ve),[y,k]=K(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=x.find(ve=>ve.key===y.key)??x.find(ve=>ve.path===y.path)??null,E=y.path,{state:A,asset:w}=Tt(E,m.paths.
has(E)?null:y.version),C=So(w?.dataUrl,w),R=s?.lastCompleteAt??0,M=$l(E,R),N=M?.kind??(w?.sprite?"sprite":w?.kind)??"image",S=N==="sprite"?M?.sprite??null:null,L=pe(()=>Ul(vl(S)),[S]),P=M?.scenes??[],
_=x.filter(ve=>ve.kind==="background"),B=N==="sprite"?["Alone",...S&&_.length?[Fn]:[],...P.length?["In game"]:[]]:N==="cover"?["Image","In game"]:N==="background"?["Image",...P.length?["In game"]:[]]:
[],[T,O]=K(null),z=B.includes(T)?T:B[0]??"Image",[j,V]=K(null),[q,W]=K(null),[Y,$]=K(0),[ae,ce]=K(!0),[ne,fe]=K(1),[Z,Q]=K("fit"),[ie,ue]=K(null),[xe,Oe]=K(0),J=F(null),oe=F(null),X=F(null),re=Ay(X),le=L[j]??
L.find(ve=>ve.name===y.state)??L[Sb(L)]??null,ge=Wl(le),qe=ge.includes(q)?q:ge[0]??"",Me=Ns(le,qe),ze=Me?.frames??[],se=ze.length?Y%ze.length:0,be=(z==="Alone"||z===Fn)&&ze.length>1,Ie=z==="Alone"&&ze.
length>1,Ee=M?.palette?.colors??null,$e=_.find(ve=>ve.key===ie)??_[0]??null,he=P[xe]??P[0]??null,Be=s?.assetChange?.path===E,Fe=!!c,Jt=Ky(w,M)&&(Fe||!!(d&&Ap(s))),Qe=v?.name??w?.name??wt(E),Ke=S?.name||
Qe,it=N==="sprite"?[Ke,L.length>1?le?.name:""].filter(Boolean).join(" "):Qe;I(()=>{O(null),Q("fit"),$(0),V(null),Oe(0),ce(!0)},[E,y.version]),I(()=>$(0),[j,qe]),I(()=>{if(!be||!ae)return;let ve=setInterval(
()=>$(ti=>(ti+1)%ze.length),ks(S?.animSpeed)/ne);return()=>clearInterval(ve)},[be,ae,ze.length,S?.animSpeed,ne]),me(()=>{let ve=r??document.activeElement,ti=J.current;return ti?.focus({preventScroll:!0}),
()=>{let ni=document.activeElement;ve?.isConnected&&(ti?.contains(ni)||ni===document.body)&&ve.focus({preventScroll:!0})}},[r]);let rt=[C?.naturalWidth??0,C?.naturalHeight??0,48];z===Fn?rt=[hn.width,hn.
height,48]:z==="In game"&&he?rt=[(Number(he.width)||20)*8,(Number(he.height)||18)*8,48]:Me&&(rt=[S.canvasWidth,S.canvasHeight,140]);let Ft=Z==="fit"?Sy(re,...rt):Z,wr=z!=="In game"||N!=="cover",Zs=o(ve=>{
O(ve),Q("fit")},"showView"),Ea=o(ve=>k({key:ve.key,path:ve.path,version:ve.version}),"pick"),lo=o(ve=>Ea(x[(x.indexOf(v)+ve+x.length)%x.length]),"stepPiece"),ei=o(ve=>{ce(!1),$((se+ve+ze.length)%ze.length)},
"stepFrame"),co=x.length>1&&v;vy({background:B.includes(Fn)?()=>Zs(z===Fn?"Alone":Fn):null,close:p,note:Jt?()=>oe.current?.focus():null,piece:co?lo:null,play:be?()=>ce(ve=>!ve):null,side:Ie?ei:co?lo:null,
zoom:wr?ve=>Q(ve>0?Hi(Ft):Yi(Ft)):null},oe);let on;A==="loading"||!C&&A!=="none"?on=a("span",{className:"cs-b-th lg loading"}):C?z===Fn?on=a(xy,{animation:Me,background:$e,colors:Ee,image:C,scale:Ft,sprite:S,
tiles:ze[se]}):z==="In game"&&N==="cover"?on=a(gy,{game:i,image:C}):z==="In game"&&he?on=a(hy,{highlight:S?.id??null,refresh:R,scale:Ft,scene:he}):Me?on=a(Bs,{colors:Ee,flip:Me.flip,image:C,scale:Ft,sprite:S,
tiles:ze[se]}):on=a(Ey,{image:C,scale:Ft}):on=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Ce=null;z==="In game"&&N!=="cover"&&P.length>1?Ce=a(rc,{labels:P.map(ve=>ve.
name),onPick:Oe,value:P.indexOf(he)}):z!=="In game"&&ge.length>1&&(Ce=a(rc,{labels:ge,onPick:o(ve=>W(ge[ve]),"onPick"),value:ge.indexOf(qe)}));let tt=z!=="In game"&&L.length>1?a(rc,{className:"cs-v-st\
ates",labels:L.map(ve=>ve.name||Ke),onPick:V,value:L.indexOf(le)}):null,Ca=o(ve=>{let{[E]:ti,...ni}=l;return c(ve?{...ni,[E]:{name:Qe,text:ve}}:ni),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:p,children:f("div",{"aria-label":it,"aria-modal":"true",className:"cs-v",onClick:o(ve=>ve.stopPropagation(),"onClick"),ref:J,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[
a("span",{className:"cs-v-crumb",children:N==="sprite"?`Sprites / ${Ke}`:Eb(N)??kl[N]??"Image"}),a("h2",{className:"cs-v-name",title:E,children:it}),a("span",{className:"cs-grow"}),a("button",{"aria-l\
abel":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(G,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Cb,{notes:l,onPick:Ea,sections:b,selected:v,sprite:S&&L.length?
{colors:Ee,direction:qe,image:C,info:S,onState:V,stateIndex:L.indexOf(le),states:L}:null}),f("div",{className:"cs-v-main",children:[B.length>1||Ce||tt?f("div",{className:"cs-v-views",children:[B.length>
1?a(rc,{labels:B,onPick:o(ve=>Zs(B[ve]),"onPick"),value:B.indexOf(z)}):null,tt,a("span",{className:"cs-grow"}),Ce]}):null,a(Cy,{dark:z===Fn,frameTag:Ie?`Frame ${se+1} / ${ze.length}`:null,onStep:co?lo:
null,scale:Ft,setZoom:Q,stageRef:X,working:Be,zoomable:wr,children:on}),z===Fn?a(yy,{backgrounds:_,onPick:o(ve=>ue(ve.key),"onPick"),picked:$e}):null,Ie?a(wy,{frame:se,frames:ze.length,onFrame:o(ve=>{
ce(!1),$(ve)},"onFrame"),onPlaying:ce,onSpeed:fe,onStep:ei,playing:ae,speed:ne}):null,Fe?a(su,{action:"Save note",disabled:!Jt,initial:l[E]?.text??"",inputRef:oe,onSubmit:Ca,placeholder:"Note on this \
piece"},E):a(su,{action:"Send",disabled:!Jt,inputRef:oe,onSubmit:o(ve=>!!ve&&d(ve,ve,[{path:E,name:w?.name??wt(E)}]),"onSubmit"),placeholder:"Ask for a change"},E),a(by,{hints:[co?["↑ ↓","Pieces"]:
null,Ie?["← →","Frames"]:co?["← →","Pieces"]:null,be?["Space","Play"]:null,wr?["+ −","Zoom"]:null,B.includes(Fn)?["B","Background"]:null,Jt?["N",Fe?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}o(Ny,"AssetPopup");function By({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:h,playerVisit:m,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=de(ds),[k,v]=hb(e),[E,A]=K(null),[w,C]=K(null),R=my({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:i,playerVisit:m,
selection:r,unavailable:u}),{builds:M,composerKey:N,discard:S,draftOptions:L,draftPick:P,elsewhere:_,entries:B,fresh:T,game:O,inlinePlayer:{onClosePlayer:z,onFrame:j,onPlay:V,playerOpen:q},library:W,opening:Y,
pendingItem:$,refuseWhileUpdating:ae,select:ce,selected:ne,send:fe,setDraftPick:Z,shownChat:Q,shownStored:ie,startGame:ue,startingGame:xe,startOver:Oe,stopEditing:J,stored:oe,title:X,unreadable:re,waitingForSelection:le}=R,
[ge,qe]=K(null);I(()=>qe(null),[ie,O?.id]);let Me=o((Qe,Ke,it,rt)=>fe(Qe,it??[],Ke??Qe,rt),"sendFromTurn"),ze=a(Eg,{entries:B,library:W,onRequestSeen:o(()=>C(null),"onRequestSeen"),request:w,onDiscard:o(
Qe=>S(Qe),"onDiscard"),onOpenChat:Mn,onSelect:ce,onStop:J,selected:ne,title:X}),se=Zb({chat:Q,ctx:e,game:O,hardwareOn:g,onLibraryChanged:h,onPlay:V,pending:$,playing:q,send:o(Qe=>fe(Qe),"send")}),be=ne===
"new"?a("header",{className:"cs-b-head",children:ze}):f("header",{className:"cs-b-head",children:[ze,se?se.track:a(xg,{builds:M,chat:Q,game:O}),se?null:a("span",{className:"cs-grow"}),O&&!_?a(Er,{name:"\
build.gameActions",props:{ctx:e,game:O,busy:!!(x||Q?.busy)}}):null,O&&!_?a(yg,{builds:M,busy:!!(Q?.busy||Q?.opening||Q?.missing||Q?.failure||xe||x),game:O,stored:ie,onRestore:o((Qe,Ke,it)=>!ae()&&gg(O.
id,Qe,Ke,it,(rt,Ft)=>fe(rt,[],Ft,{mustLand:!0}),h),"onRestore"),onShow:o(Qe=>A({key:Qe,stored:ie}),"onShow")},O.id):null,$&&!Q?.busy?a(U,{onClick:o(()=>{S($)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),Ie=Q?.runtime&&Q.busy?Q.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered):null,Ee=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Se} what to make or change in ${X}.`}),Y?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):
null]})}),$e=p||(re?"Could not read the selected game.":null),he=$e?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:$e},"library-error"):null,Be;le?Be=$e?null:a("div",{className:"\
cs-b-empty",children:a(Xe,{quiet:!0,children:"Reading your games…"})}):_?Be=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${O.session.
profileName?`“${O.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Q?.missing?Be=f("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),O?a(U,{disabled:xe,onClick:Oe,size:"sm",children:"Start a new conversation"}):null]}):Q?.failure?Be=
f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Q.failure}`}),a(U,{onClick:o(()=>{Ni(ie)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!Q?.items?.length||Q.unsettled)&&!Q?.busy?Be=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Ee,(q||On(O))&&!Y?a("div",{className:"cs-b-her",children:q?a(
Ts,{ctx:e,game:O,onSend:Me,note:null,onClose:z,onFrame:j,stored:ie},`player:${O.id}`):a(Bo,{game:O,onPlay:V,state:"ready"})}):null]})}):Be=a(py,{chat:Q,ctx:e,empty:Ee,game:O,onClosePlayer:z,onFrame:j,
onPlay:V,onSend:Me,focusTurn:E?.stored===ie?E:null,onFocusHandled:A,playerOpen:q,stored:ie},ie??"none");let Fe=!le&&a(Ig,{busy:!!Q?.busy,game:O,fresh:T,disabled:!!(!b||x||xe||_||Q?.opening||Q?.missing||
Q?.failure||!T&&!Q?.runtime),onSend:fe,onStop:o(()=>{vp(ie)},"onStop"),picker:_||Q?.missing?null:T?a(Op,{ctx:e,disabled:xe||x,onPick:Z,options:L,pick:P}):ie?a($g,{chat:Q,ctx:e,disabled:!Q?.runtime,stored:ie}):
null,placeholder:x?"hermretro is updating. You can send again in a moment.":xe?"Starting the conversation…":Q?.busy?`Reply to ${Se}…`:se?.placeholder??`Tell ${Se} what to change in ${X}…`,status:Q?
a(Fx,{chat:{...Q,stored:ie},onStop:o(()=>{vp(ie)},"onStop")}):null,ask:Ie&&ie?a(Lx,{item:Ie,stored:ie},Ie.requestId??"prompt"):se?.ask??null,review:se?.review??null,stored:ie,draftKey:oe??O?.id??null},
`composer:${N}`),An=ne==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(kr,{id:"platformer"},"level"),be,he,a(Ya,{draftFocus:t,onStart:ue,updating:x,picker:a(Op,{ctx:e,onPick:Z,options:L,
pick:P,up:!1})},"new"),a(Kg,{entries:B,onAll:o(Qe=>C(Ke=>({view:Qe,seq:(Ke?.seq??0)+1})),"onAll"),onSelect:ce,others:W},"shelf")]}):f("div",{className:"cs-b-chat",children:[be,he,f("div",{className:"c\
s-b-body",children:[...se?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Ks.Provider,{value:se.view,children:a(_l.Provider,{value:se.quiet,children:Be})},"bo\
dy"),Fe]},"main"),se.sheet]},"plan")]:[Be,Fe],ge?a(Ny,{...ge,chat:Q,game:O,notes:se?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:se?.onNotes,onSend:ie?(...Qe)=>hg(ie,...Qe):null},"popup"):null]})]}),
Jt=ne!=="new"&&Q&&y?.stored===ie?a(kb,{chat:Q,onWidth:v,picked:y,stored:ie,width:k},`helper:${ie}:${y.key}`):null;return a(Ht.Provider,{value:Gx(O,Q?.items??[]),children:a(jr.Provider,{value:qe,children:f(
"div",{className:"cs-b","data-helper":Jt?"true":void 0,style:Jt?gb(k):void 0,children:[An,Jt]})})})}o(By,"BuildPage");async function pC(e){if(It())throw new Error(cn);let{data:t}=await Ut(_a,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(pC,"createStudioProf\
ile");var iu=null;function au(e){return iu??=pC(e).finally(()=>{iu=null}),iu}o(au,"createStudioProfileOnce");var sc=[H,"install"],Qi="installStartPending",Ry="start_admitted",uC=6e4,fC=new Set(["idle","running","done","failed","cancelled","interrupted"]),bn="The install status could not be confirmed.",mC="Th\
e game tools are being installed.";function Os(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&fC.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Os,"confirmedInstall");function gn(e){return e.storage.get(Qi,null)}o(gn,"pendingStart");function Py(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Py,"validAdmission");function Yr(e,t){return Py(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Yr,"sameAdmission");function lu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(lu,"installBusy");async function My(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ut(Yn,s,3e4);if(Os(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ke(s);n={error:i,unsupported:l}}let r=e.getQueryData(sc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||bn}}o(My,"fetchInstall");function oc(e,t){return e&&t?.ok===!0&&Yr(e.admission,t.expired_admission)}o(oc,"expired");function cu({ctx:e,
enabled:t,polling:n}){let r=Ue(),s=F(!1),[i,l]=K(null),c=gn(e),d=Ne({queryKey:sc,queryFn:o(()=>My(r,gn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let E=v?.state?v.state.data:v;return gn(e)||E?.ok===
!1||lu(E)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Os(d.data),u=lu(d.data),h=c&&!oc(c,d.data),m=i===!0||!!h&&Yr(i,c.admission),g=d.isError?ke(d.error).message:d.data?.error,b=h&&(c.error||
bn)||!p&&(g||d.data&&bn)||null,x=!h&&!u&&p;return I(()=>{oc(c,d.data)&&Yr(c.admission,gn(e)?.admission)&&e.storage.set(Qi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
gn(e)||It())return null;s.current=!0,l(!0);let v=null;try{let{data:E}=await Ut(Yn,{action:"prepare_start"},3e4);if(E?.ok!==!0||!Py(E.admission))return{ok:!1,error:E?.error||bn};if(gn(e)||It())return null;
if(e.storage.set(Qi,{admission:E.admission}),!Yr(E.admission,gn(e)?.admission))return{ok:!1,error:bn};v=E.admission}catch(E){return{ok:!1,error:ke(E).message||bn}}finally{s.current=!1,l(v)}try{let E;try{
E=(await Ut(Yn,{action:Ry,admission:v},uC)).data}catch(C){E={error:ke(C).message}}let A=Yr(v,E?.admission)&&Os(E,!0),w=E?.ok===!1&&(Yr(v,E.admission)&&typeof E.code=="string"&&!!E.code&&E.code!=="UNAV\
AILABLE"||E.error===`Unknown action '${Ry}'.`);if(!Yr(v,gn(e)?.admission))return null;if(A){if(await r.cancelQueries({queryKey:sc}),!Yr(v,gn(e)?.admission))return null;r.setQueryData(sc,E)}if(A||w)e.storage.
set(Qi,null);else{let C=E?.error||bn;e.storage.set(Qi,{admission:v,error:C}),E={...E,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),E}finally{l(E=>E===v?null:E)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let v=gn(e),E=await My(r,v),A=gn(e);return s.current||lu(E)?mC:v&&!oc(v,E)||A&&!oc(A,E)?A?.error||v?.error||bn:Os(E)?null:E.error},"confirmIdle"),updateBlock:b||(p?null:bn)}}o(
cu,"useInstall");function hC(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(hC,"nodeState");var _y=["firmware","devmode","devicecli","hardware"],gC=["profile","toolchain",..._y],bC={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Gs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Vi(e){let[t,n]=K(()=>({...We(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Ae(e,"setup",l),l}),"update")]}o(Vi,"useSetupMemory");function xC(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(xC,
"toolchainState");function Ji({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?hC(s.node).ok?xC(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return gC.map(c=>({id:c,title:bC[c],hardware:_y.includes(c),manual:c in Gs,state:l[c],
complete:l[c]==="done"}))}o(Ji,"computeSteps");var Ls={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var yC=66e4;function wC(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(wC,"needsClaude");function vC(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(vC,"signInError");function du({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=K([]),l=F(null);me(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await yt(di,{},yC);if(u?.claude_login?.signed_in!==!0)throw new Error(vC(u));let h=l.current;if(h?.scope!==p)return;D.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&D.notify({kind:"error",message:Je(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(du,"useClaudeSignIn");
function kC(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ls[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ls[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>D.navigate(Jo),"onClick"),children:"Repair"}}}o(kC,"ban\
nerParts");function pu({step:e,profile:t,signIn:n}){let{text:r,button:s}=kC(e,wC(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("span",{children:r}),
a(U,{...s,size:"sm",variant:"outline"})]})}o(pu,"RepairBanner");var Ty=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Iy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Fs="Restart Hermes to load the updated plugin.";function AC(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(AC,"requireAnswer");function Mo({owner:e,route:t,revision:n}){return e===_e()&&Cn(e,t,n)}o(Mo,"bindingCurrent");function Qr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Qr,"repairable");async function Dy(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Mo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await D.requestProfile(s,t,n,r):await D.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(Dy,"readAt");async function ut(e,t,n,r){
return AC(await Dy(e,t,n,r))}o(ut,"requestAt");async function ic(e){return!!(await ut(e,Rt,{sync:!1})).restart_needed}o(ic,"restartNeeded");async function Xi(e){let t=jt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await ut(n,Hn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ke(c).notLoaded)throw c}let i=((typeof D.profileRoutes=="function"?await D.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(et(d)===Pe)-+(et(c)===Pe)),l=!1;for(let c of i){if(r&&et(c)!==Pe)continue;let d={owner:e,revision:t,route:c},
p;try{p=await ut(d,Hn)}catch(u){if(ke(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&et(c)===Pe};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>et(d)===Pe),null,...i.filter(d=>et(d)!==Pe)]){let d={owner:e,revision:t,route:c};try{let p=await ut(d,Rt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=et(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!ke(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Xi,"readFirstRun");async function uu(e,t=!1){let n=await Xi(
_e());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Dy(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(uu,"studioModels");var Po={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},SC={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Oy(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(Oy,"componentState");var Gy={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function fu(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,h)=>u+(h[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>Po[p.id]).join(" + "),detail:At(l)+(c?" / "+At(c):"")+(d?" · "+At(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=Gy[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+Po[r.id]}}o(fu,"instal\
lActivity");function EC(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(EC,"statusLabel");function mu({flow:e,onBuild:t}){
let[n,r]=K(!1),[s,i]=K(!1),[l,c]=K(""),d=F(null),{data:p,progress:u,retry:h}=e,m=Object.keys(Po).find(C=>Oy(u,C)==="failed"),g=fu(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=EC(e,m,b,g);I(()=>{if(!n)return;let C=o(R=>{d.current?.contains(R.target)||r(!1)},"close");return document.addEventListener("pointerdown",
C),()=>document.removeEventListener("pointerdown",C)},[n]);let k=o(async C=>{i(!0),c("");try{await C(),e.reload()}catch(R){c(R.message)}finally{i(!1)}},"act"),v=o((C,R,M=!1)=>a("button",{type:"button",
disabled:s||M,onClick:o(()=>{k(R)},"onClick"),children:C},C),"action"),E=u?.state==="cancelled",A=m&&u.run.components[m].error,w=l||e.error||h&&(A||!E&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:o(C=>{C.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
f("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[a(G,{name:x||h?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(G,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Po).map(([C,R])=>{let M=Oy(u,C);return f("div",{children:[R,a("span",{"data-state":M,children:M==="running"&&Gy[u.run?.
components?.[C]?.activity?.stage]||SC[M]})]},C)}),w&&a("p",{role:"alert",children:w}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):h?v(m&&!E?"Retry "+Po[m]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&v("Pause",e.cancel,!!u.cancel_requested_at),Qr(p)&&v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(mu,
"InstallStatus");var ac=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Vr="update",xn="updatePending",CC=3e5;function nn(e,t,n,r){return e.route?D.requestProfile(
e.route,t,n,r):D.request(t,n,r)}o(nn,"requestOn");async function hu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=D.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return null;let s=(await D.profileRoutes().catch(()=>[])??[]).find(i=>et(i)===t);return s?{route:s,profile:t}:
null}o(hu,"installTarget");async function lc(e=!1){let t=_e(),n=xt();if(n)return{route:n.route,profile:Pe,owner:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await D.profileRoutes()??[]).find(i=>et(i)===Pe&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Pe,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(lc,"studioReloadTarget");var KC=new Set(["starting","working","waiting","streaming"]);async function yn(e){
if(!e)return[];let t=await nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>KC.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(yn,"busyChats");function zs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(zs,"busySentence");function Ly(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===H||n?.key===H)??null}o(Ly,"pluginRow");async function cc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(cc,"refreshDesktopHalf");async function NC(e){if(e.owner&&e.owner!==_e())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof D.profileRoutes!="function")return!1;
let i=et(t)??e.profile??s.profile;if(t=(await D.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&et(c)===i),!t||s!==_e())return!1}let n=o(s=>D.requestProfile(t,"plugins.manage",{action:"\
toggle",name:H,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(NC,"reloadStudio");async function Fy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Pe&&e.profile!==Pe){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await nn(e,_a,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await NC(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Fy,"loadIntoStudio");async function dc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(v){return{kind:"failed",error:`Could not check whether a game is being built (${String(v?.message??v)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(v=>(r||p(),v),"refuse"),y;try{y=await nn(e,"plugins.manage",{action:"update",name:H,...n},CC)}catch(v){let E=String(v?.message??v??"The update did not finish.");
return typeof v?.code=="number"?x({kind:"failed",error:E}):{kind:"partial",error:`Hermes's answer was lost (${E}), so the update may not have finished`}}if(y?.scan_blocked){let v=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:v,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let k=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let v=await Fy({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!v.ok)return{kind:"partial",error:v.error};k=!v.reloaded||k}return l(
2),u({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await cc()}}o(dc,"runUpdate");async function pc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Fy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await cc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(pc,"runReload");async function BC(e){let{status:t}=e.data,n=et(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Pe)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Fs);let s={profile:n,route:r},i=await pc({install:null,studio:s,busy:o(()=>yn(s),"busy"),loadedNow:o(()=>{if(!Mo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await ut({...e,route:r},Yn,{action:"status"});return Os(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:bn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(zs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Fs)}o(BC,"activate");function zy({binding:e,reload:t}){let[n,r]=K(!1),[s,i]=K(""),l=o(async()=>{r(!0);try{await BC(e),Mo(e)&&t()}catch(c){Mo(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>D.navigate(Xo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(zy,"LegacyGateway");var uc=o(e=>"pendingProviderDefault:"+e,"key");function jy(e,t,n,r,s){let i=We(e,uc(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:We(e,"buildModel")};if(!Ae(e,uc(t),c))throw new Error("Could not save model preferences.");return l}o(jy,"stagePre\
ference");function Jr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=We(e,uc(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(We(e,"buildModel"))===JSON.stringify(r.before)&&Tp(e,r.
pick),Ae(e,uc(t),null))}o(Jr,"reconcilePreference");function cr({id:e,label:t}){let n=Sl(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(cr,"ProviderLogo");function Uy({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=K(null),d=e.map(v=>({...v,studio:ss(t,v.provider)})).filter(v=>v.studio?.authenticated&&v.studio.models?.length),p=l?
d.find(v=>v.provider===l.provider):d[0],u=p?.studio,h=l?u?.models.includes(l.model)?l.model:"":u?.models[0],m=u?.capabilities?.[h],g=!h||Or(m)?[]:Gr(m),b=l?.effort??"",x=h&&(!b||g.some(([v])=>v===b)),
y=o(()=>{if(!x)return;let v={provider:p.provider,model:h,...b?{effort:b}:{}};c(v),n(v)},"submit"),k=o(v=>{let E=d.find(A=>A.provider===v);c({provider:v,model:E.studio.models[0]})},"chooseProvider");return f(
Ve,{children:[a("h2",{children:"Model defaults"}),d.length?f(Ve,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:p?.provider??"",onChange:v=>k(v.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(v=>f("option",{value:v.provider,children:[v.label," · ",v.profile]},v.provider))]})]}),u&&f("label",{className:"cs-fr-field",
children:["Default model",f("select",{value:h,onChange:v=>c({provider:p.provider,model:v.target.value}),children:[!h&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(v=>a("op\
tion",{value:v,children:Cs(v)},v))]})]}),!!h&&(!!g.length||!x)&&f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([v,E])=>a("button",{"aria-pressed":v===b,onClick:()=>c({provider:p.provider,model:h,effort:v}),children:E},v))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(Uy,"ProviderDefaults");var js={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},gu=o(e=>`${js[e.kind]}\
 · ${e.profile}`,"sourceLabel"),Us=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Wy=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function fc({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=K(null),[d,p]=K({}),[u,h]=K({}),[m,g]=K(null),[b,
x]=K(null),[y,k]=K(""),[v,E]=K(""),[A,w]=K(!1),[C,R]=K(0),[M,N]=K(null),[S,L]=K(!1),[P,_]=K(!1),B=F(null);I(()=>{if(!s)return;let W=!0;return c(null),g(null),p({}),h({}),k(""),N(null),E(""),L(!1),_(!1),
n().then(Y=>{if(Y)throw new Error(Fs);return W&&t("manage_providers")}).then(Y=>{if(Y){if(!Y.visit)throw new Error(Fs);if(!W){i&&Wy(t,Y.visit);return}return Jr(e,Y),B.current=Y.visit,L(!0),t("discover\
_providers",{visit:Y.visit,connections:!0}).then($=>{W&&(Array.isArray($.connections)&&g({...$,session:Y.session}),x($.model_revision),c($.providers))})}}).catch(Y=>{W&&E(Y.message)}),()=>{W=!1,i&&B.current&&
Wy(t,B.current),B.current=null}},[t,C,s]);let T=o(W=>W.sources.find(Y=>Y.id===u[W.provider])??W.sources.find(Y=>Y.kind!=="unavailable")??W.sources[0],"sourceFor"),O=(l??[]).filter(W=>d[W.provider]).map(
T).filter(W=>W.kind!=="unavailable"),z=O.flatMap(W=>W.models.map(Y=>({source:W.id,model:Y}))),j=z.find(W=>JSON.stringify(W)===y),V=o(async W=>{let Y=B.current;if(Y){w(!0),E("");try{W==="skip_providers"?
await t(W,{visit:Y}):await t(W,{visit:Y,source:M?.source,sources:O.map($=>$.id),default_model:j?{...j,revision:b}:null},W==="provider_sign_in"?315e3:void 0),B.current===Y&&(B.current=null,L(!1)),r()}catch($){
E($.message),N($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&_(!0)}finally{w(!1)}}},"perform"),q=o(()=>{N(null),P||E("")},"revise");return{rows:l,picked:d,model:y,setModel:k,error:v,
busy:A,login:M,opened:S,sourceFor:T,selected:O,opts:z,choice:j,perform:V,inventory:m,visit:B,request:t,onDone:r,toggle:o(W=>{q(),p({...d,[W]:!d[W]})},"toggle"),pickSource:o((W,Y)=>{q(),h({...u,[W]:Y})},
"pickSource"),reload:o(()=>{q(),R(W=>W+1)},"reload")}}o(fc,"useProviderPicker");var bu="claude-subscription-directsdk-experimental",yu=o(e=>js[e.method]??js[e.kind]??"Hermes","label"),wu=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),qy=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),RC=o(e=>qy(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function mc(e){let t=e.method==="shared_oauth"?"default":H;D.navigate(
Ra(RC(e),t,Xt()))}o(mc,"openProvider");function $y(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o($y,"sourceFor");function MC({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=K(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return f(Ve,{children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),f("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=$y(d,{...n,...t}),u=t[d.provider]===p.id;return f("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(cr,{id:d.provider,label:d.label}),f("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:wu(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:h=>r(d,h.
target.value,!0),children:d.sources.map(h=>f("option",{value:h.id,children:[wu(h)," · ",yu(h)]},h.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:yu(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&f("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(MC,"Selecti\
on");function xu({row:e,action:t,skip:n,status:r,retry:s}){return f("div",{className:"cs-fr-row cs-fr-act",children:[a(cr,{id:e.provider,label:e.label}),f("div",{children:[a("strong",{children:e.label}),
a("small",{children:[yu(e),wu(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),f("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(xu,"Account");function hc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Ue(),u="providerSelection:"+s.session,[h,m]=K(s),[g,b]=K(()=>We(e,u,{})??{}),[x,y]=K({}),[k,v]=K(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[E,A]=K([]),[
w,C]=K(null),[R,M]=K([]),[N,S]=K(!1),[L,P]=K(!1),[_,B]=K(""),T=F(!1),[O,z]=K(0),j=l.current,V=o(()=>l.current===j&&!!j,"current"),q=o((J,oe={},X)=>{if(!V())throw new Error("Provider setup changed.");return i(
J,{visit:j,connections:!0,...oe},X)},"call"),W=o(async J=>{if(!(T.current||!V())){T.current=!0,P(!0),B("");try{await J()}catch(oe){V()&&B(oe.message)}finally{T.current=!1,P(!1)}}},"run"),Y=h.providers,
$=Y.map(J=>({...J,...$y(J,{...x,...g})})).filter(J=>J.id===g[J.provider]&&J.kind!=="unavailable"),ae=o((J,oe,X=!1)=>{X&&y({...x,[J.provider]:oe});let re={...g};oe&&(!X||g[J.provider])?re[J.provider]=oe:
delete re[J.provider],b(re),Ae(e,u,re)},"change"),ce=o(async()=>{let J=await q("discover_providers");return V()&&m(J),J},"scan"),ne=o(async(J=!1)=>{let oe=await uu(s.session,J);return V()&&(M(oe),z(X=>X+
1)),oe},"catalog");I(()=>{k==="accounts"&&W(()=>ne())},[]),I(()=>{if(!O||L||k!=="defaults"&&k!=="accounts")return;let J=!0,oe=setTimeout(async()=>{if(!(!V()||T.current))try{let X=await uu(s.session);J&&
V()&&!T.current&&M(X)}catch{}},5e3);return()=>{J=!1,clearTimeout(oe)}},[O,L,k,j]);let fe=o(async J=>{try{let oe=_e(),X=J?jy(e,s.session,j,J,N):null,re=await q("finish_providers",{preference_id:X,default_model:J&&
!N?{provider:J.provider,model:J.model,revision:h.model_revision}:null});V()&&X&&Jr(e,{session:s.session,provider_finish:{visit:j,id:X}}),V()&&re.provider_ids&&hi(oe,re.provider_ids)}catch(oe){throw J&&
oe.code==="IMPORT_CONFLICT"&&S(!0),oe}V()&&(Ae(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[H,"models"]}),c())},"done"),Z=o(async(J,oe=!1)=>{if(["native","existing"].includes(J.kind)&&(oe&&J.
plugin===bu&&await n(di,{},66e4),!ss(await ne(J.kind==="native"),J.provider)?.authenticated))throw new Error("Sign in to "+J.label+" in HermRetro.");let X=oe&&J.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await q(X,{sources:[J.id],source:J.id,stage:!0,profile:J.profile,studio_provider:J.provider},oe?315e3:void 0),V()&&(b(re=>{let le={...re};return delete le[J.provider],Ae(e,u,le),le}),m(
re=>({...re,connections:[...re.connections.filter(le=>le.provider!==J.provider),J]})),A(re=>re.filter(le=>le.id!==J.id)))},"connect"),Q=o(async()=>{await ce(),S(!1),v("defaults"),await ne(!0)},"defaul\
ts"),ie=o(async()=>{if(!$.length)return fe();v("connect"),A($);let J=[];for(let oe of $)if(!["plugin","native","sign_in"].includes(oe.kind))try{await Z(oe)}catch(X){J.push(oe.label+" · "+X.message)}J.
length?B(J.join(" ")):$.some(oe=>["plugin","native","sign_in"].includes(oe.kind))?await ce():await Q()},"start"),ue=o(async J=>{await q("enable_provider_plugin",{sources:[J.id]},24e4);let oe=await ce();
if(C(null),!V())return;let X={...g},re=!1,le=E.map(ge=>{if(ge.kind!=="plugin")return ge;let qe=oe.providers.find(ze=>ze.provider===ge.provider)?.sources??[];if(ge!==J&&qe.some(ze=>ze.id===ge.id))return ge;
let Me=qe.filter(ze=>ge.plugin_source&&ze.plugin_source===ge.plugin_source);return Me.length!==1||["plugin","unavailable"].includes(Me[0].kind)?(delete X[ge.provider],re=!0,ge):(X[ge.provider]=Me[0].id,
{...ge,...Me[0]})});if(b(X),Ae(e,u,X),re)throw v("select"),new Error("Review the changed provider connections.");A(le)},"enable"),xe=o(J=>{if(J.kind==="existing")return{label:"Check again",run:o(()=>W(
()=>Z(J)),"run")};if(J.kind==="plugin")return{label:"Enable plugin",run:o(()=>C(J),"run")};if(J.kind==="native"&&J.plugin!==bu)return{label:"Open Hermes",run:o(()=>mc(J),"run")};let oe=["native","sign\
_in"].includes(J.kind);return{label:oe?"Sign in":"Import",run:o(()=>W(()=>Z(J,oe)),"run")}},"actionFor"),Oe=o(()=>{Ae(e,u,{}),d("skip_providers")},"skip");return f("section",{className:"cs-fr-provider\
s","aria-label":"Model providers",onKeyDown:J=>{J.key!=="Escape"&&J.stopPropagation()},children:[a("fieldset",{disabled:L||t.busy||!V(),children:w?f(Ve,{children:[a("h2",{children:"Enable provider plu\
gin?"}),f("div",{className:"cs-fr-one",children:[a(cr,{id:w.provider,label:w.label}),f("div",{children:[a("strong",{children:w.plugin}),f("small",{children:[w.profile," → HermRetro"]})]})]}),f("div",
{className:"cs-fr-actions",children:[a("button",{onClick:()=>C(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>W(()=>ue(w)),children:"Enable in HermRetro"})]})]}):k==="sele\
ct"?f(Ve,{children:[a(MC,{rows:Y,sources:x,warnings:h.skipped_profiles??[],selected:g,change:ae}),f("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!Y.length&&
!$.length,onClick:()=>W(ie),children:Us(Y,$)}),a("button",{onClick:()=>W(ce),children:"Refresh"}),a("button",{onClick:()=>mc({}),children:"Hermes Accounts"}),h.connections.length?a("button",{onClick:()=>v(
"accounts"),children:"Back"}):a("button",{onClick:Oe,children:r?"Close":"Skip for now"})]})]}):k==="connect"?f(Ve,{children:[a("h2",{children:"Connect providers"}),f("div",{className:"cs-fr-list",children:[
h.connections.filter(J=>!E.some(oe=>oe.provider===J.provider)).map(J=>a(xu,{row:J,status:"Imported"},J.provider)),E.map(J=>a(xu,{row:J,action:xe(J),retry:J.kind==="native"?()=>W(()=>Z(J)):null,skip:()=>{
ae(J,null),A(E.filter(oe=>oe!==J))}},J.id))]}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>v("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!E.length,
onClick:()=>W(Q),children:"Choose defaults"}),a("button",{onClick:()=>W(()=>fe()),children:"Finish later"}),_&&a("button",{onClick:()=>mc(E[0]??{}),children:"Hermes Accounts"})]})]}):k==="accounts"?f(
Ve,{children:[a("h2",{children:"Model providers"}),a("div",{className:"cs-fr-list",children:h.connections.map(J=>{let X=ss(R,J.provider)?.authenticated?"Connected":"Check connection",re=o(()=>J.plugin===
bu?W(async()=>{await n(di,{},66e4),await ne(!0)}):mc(J),"reconnect");return a(xu,{row:J,status:X,action:{label:qy(J)?"Manage key":J.method==="local"?"Manage endpoint":"Sign in again",run:re}},J.provider)})}),
f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>v("select"),children:"Import providers"}),a("button",{onClick:()=>W(()=>ne(!0)),children:"Refresh"}),a("button",{className:"cs-fr-p\
rimary",onClick:()=>W(Q),children:"Choose defaults"}),a("button",{onClick:()=>W(()=>fe()),children:r?"Done":"Continue"})]})]}):a(Uy,{localOnly:N,connections:h.connections,models:R,save:J=>W(()=>fe(J)),
refresh:()=>W(()=>ne(!0)),back:()=>v(h.connections.length?"accounts":"select")})}),L&&a("small",{role:"status",children:"Checking providers…"}),(_||t.error)&&a("p",{role:"alert",children:_||t.error}),
_&&a("button",{disabled:L,onClick:t.reload,children:"Rescan providers"})]})}o(hc,"ProviderConnections");function gc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){fn(n);let[l,c]=K(""),d=fc({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(hc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:h,setModel:m,error:g,busy:b,login:x,sourceFor:y,selected:k,opts:v,choice:E,perform:A,toggle:w,pickSource:C,reload:R,opened:M}=d,N=(p??[]).filter(S=>S.label.
toLowerCase().includes(l.trim().toLowerCase()));return f("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(S=>c(S.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:N.map(S=>{let L=y(S),P=!!u[S.provider];return f("div",{className:"cs-fr-row","data-picked":P||void 0,children:[a(cr,{id:S.provider,label:S.
label}),f("div",{children:[a("strong",{children:S.label}),S.sources.length>1?a("select",{"aria-label":`Source for ${S.label}`,disabled:b,value:L.id,onChange:o(_=>C(S.provider,_.target.value),"onChange"),
children:S.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):a("small",{children:L.profile})]}),a("small",{title:L.reason||void 0,children:js[L.kind]}),a("button",{type:"button",disabled:b||
L.kind==="unavailable","aria-label":`${P?"Remove":"Add"} ${S.label}`,"aria-pressed":P,onClick:o(()=>w(S.provider),"onClick"),children:L.kind==="unavailable"?"–":P?"✓":"+"})]},S.provider)})}),p&&!N.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!g&&a("p",{role:"status",children:"Finding providers…"}),!!v.length&&f("label",{className:"cs-fr-model",
children:["Default model",f("select",{value:E?h:"",disabled:b,onChange:o(S=>m(S.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...v.map(S=>a("option",{value:JSON.
stringify(S),children:S.model},JSON.stringify(S)))]})]}),g&&a("p",{role:"alert",children:g}),f("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:b||!M,onClick:o(
()=>{A("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:b||!M||p.length>0&&!k.length,onClick:o(()=>{A("import_providers")},"onClick"),
children:Us(p,k)}),g&&a("button",{type:"button",disabled:b,onClick:R,children:"Refresh"}),a("button",{type:"button",disabled:b||!M,onClick:o(()=>{A("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(gc,"ProviderPicker");var _o=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
.cs-fr-providers) :is(button,select,input):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-fr-providers{min-width:0}.cs-maintenance .cs-fr-providers{margin-block:14px}.cs-fr-li\
st-head{
justify-content:space-between;border-bottom:2px solid currentColor;padding-bottom:6px}.cs-fr-list{max-height:clamp(135px,37vh,360px);overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable\
}
.cs-fr-row{display:grid;grid-template-columns:20px minmax(0,1fr) auto 29px;align-items:center;gap:9px;padding:6px 1px;border-bottom:1px solid var(--ui-stroke-secondary)}.cs-fr-row strong,.cs-fr-row sm\
all{
display:block}.cs-fr-row>b{text-align:center}.cs-fr-logo img{width:18px;height:18px;object-fit:contain}.cs-fr-logo img+img{display:none}[data-hermes-mode=dark] .cs-fr-logo img:first-child{display:none\
}
[data-hermes-mode=dark] .cs-fr-logo img+img{display:block}.cs-fr-row button{padding:3px;color:var(--ui-accent)}.cs-fr-row[data-picked] button{background:var(--ui-accent);color:var(--ui-bg-editor)}:is(\
.cs-fr,
.cs-fr-providers) select{max-width:100%;font-size:12px}:is(.cs-fr,.cs-fr-providers) input{margin-top:8px;width:100%;padding:5px}.cs-fr-model{margin-block:8px;justify-content:space-between;font-size:12\
px}
.cs-fr-actions{margin-top:8px}.cs-fr-one{display:grid;grid-template-columns:30px minmax(0,1fr) minmax(0,auto);gap:14px;align-items:center;padding:16px;margin-top:12px;border:1px solid var(--ui-stroke-\
secondary);
border-radius:3px;background:color-mix(in srgb,var(--ui-bg-secondary) 72%,transparent)}.cs-fr-one .cs-fr-logo img{width:28px;height:28px}.cs-fr-one>b{font-size:18px;text-align:center}.cs-fr-one strong\
{
display:block;font-size:15px}.cs-fr-one small{font-size:11px;color:var(--ui-accent)}.cs-fr-one select{max-width:min(100%,280px);justify-self:end}.cs-fr-providers .cs-fr-toggle{display:flex;justify-con\
tent:space-between;
align-items:center;width:100%;padding:11px 1px;border:0;border-bottom:1px solid var(--ui-stroke-secondary);border-radius:0;background:none;font:inherit;font-size:12px;font-weight:400;color:var(--ui-te\
xt-secondary);
cursor:pointer}.cs-fr-group{font:700 11px/1 system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:var(--ui-text-secondary);padding:14px 1px 5px;border-bottom:1px solid var(--ui-stro\
ke-secondary)}
.cs-fr-row.cs-fr-act{grid-template-columns:20px minmax(0,1fr) auto;min-height:39px}.cs-fr-act>span:last-child{display:flex;gap:6px}.cs-fr-row.cs-fr-act button{padding:3px 10px;font-size:12px;color:var\
(--ui-text-primary)}
.cs-fr-providers fieldset{padding:0;border:0;margin:0;min-width:0}.cs-fr-providers .cs-fr-select{grid-template-columns:26px 20px minmax(0,1fr) minmax(0,.75fr) minmax(0,.8fr);padding:9px;margin-block:6\
px;
border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-secondary)}.cs-fr-select[data-picked]{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 1\
4%,var(--ui-bg-editor))}
.cs-fr-select small,.cs-fr-act small{overflow-wrap:anywhere}.cs-fr-select button{height:26px;padding:0}.cs-fr-providers .cs-fr-field{display:grid;gap:6px;margin-block:15px;font-weight:600}.cs-fr-provi\
ders
.cs-fr-field select{width:100%;font-size:14px;padding:10px}.cs-fr-efforts{display:flex;gap:4px;flex-wrap:wrap}.cs-fr-providers .cs-fr-efforts button{padding:8px;flex:auto;font-size:12px}.cs-fr-efforts\

button[aria-pressed=true]{color:var(--ui-accent);border-color:var(--ui-accent)}.cs-fr-providers .cs-fr-actions{margin-top:14px}.cs-fr-providers .cs-fr-actions .cs-fr-primary{flex:1;min-height:38px}.cs\
-fr-providers
.cs-fr-act>span:last-child{flex-wrap:wrap;justify-content:end}.cs-opt-body:has(.cs-fr-providers) .cs-opt-list:empty{display:none}@container (max-width:740px){.cs-fr-providers .cs-fr-select{grid-templa\
te-columns:26px
20px minmax(0,1fr) minmax(0,1fr)}.cs-fr-select>:last-child{grid-column:3/-1}}.cs-fr-key{display:flex;gap:8px;align-items:center;padding:7px 1px 9px 30px;border-bottom:1px solid var(--ui-stroke-seconda\
ry)}
.cs-fr-providers .cs-fr-key input{margin:0;flex:1;min-width:0;width:auto;font:12px monospace;padding:6px 8px}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary);padding-top:12px}.cs-fr-pro\
gress
div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px monospace}.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr[data-scene=checking]{align-items:\
center;
justify-content:center}@container (max-width:520px){.cs-fr-columns{grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list\
{
max-height:30vh}}`;var PC=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Hy={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function _C({
manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...PC.map(([s,i])=>f("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),f("div",{className:"cs-\
fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${At(e.bytes,{approx:!0})} download · ${At(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-pri\
mary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(_C,"Welcome");function vu({flow:e,ctx:t}){let[n,r]=K(!1),[s,i]=K(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){
i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=fu(p),h=p?.run?.staged?u?.percent??null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,m=p?.active?.length?p.active:p?.
current?[p.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scene":c,children:[a("style",{children:_o}),a(Xe,{quiet:!0,children:Hy.checking})]}):f("main",{className:"\
cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:void 0,children:[a("style",{children:_o}),a(kr,{id:"platformer"}),f("div",{className:"cs-fr-manua\
l",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Iy}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",
{src:Ty,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(_C,{manifest:d.manifest,blocker:d.blocker,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(zy,{binding:e.binding,reload:e.
reload}):g&&d.provider_decision==="pending"?a(gc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"\
status",children:Hy[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Pr\
eparing your game tools…"}),Qr(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("butto\
n",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&
a("p",{role:"alert",children:s}),g&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?p.state==="cancelled"?"Paused":p.error||"Installation p\
aused":u?u.label:m.length?`Installing ${m.map(b=>Po[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.detail??(h===null?"":`${h}%`)}),a("progres\
s",{max:100,value:h??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):p.state===
"running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(vu,"FirstRunScreen");var TC=new Set(["failed","cancelled","interrupted"]),Yy="Restart Hermes to finish.",Zi=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),IC={state:"checking"},Ws=null;function ea(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(ea,"canDraft");function ku(e,t,n){let r=!!(ea(
t)&&t.studio_route&&t.build_ready&&!Zi(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&hi(e,t.provider_ids),{buildReady:r,arrived:r}}o(ku,"buildAccess");function Qy(e,t){return!!(e?.
operation&&e.operation===t.operation&&e.installation===t.installation&&e.session===t.session)}o(Qy,"sameOperation");function Au(e){let t=de(D.state.gateway),n=de(jt),r=de(Ga),s=F(null),[i,l]=K(null),[
c,d]=K(0),p=Re(()=>d(w=>w+1),[]),u=Re(async(w,C={},R)=>{let M=s.current;if(!M||M.owner!==r)throw new Error("Reconnect to the current studio.");let{session:N,operation:S,snapshot:L}=M.data;if(w==="main\
tain"&&(!M.data.studio_route||!M.data.completed||(await yn(M)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return ut(M,Hn,{session:N,operation:S,snapshot:L,...C,
action:w},R)},[r]),h=Re(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return ic(s.current)},[r]),m=F(null),g=F(null),b=F(null),x=F(null);I(()=>{let w=o(()=>{x.current=
s.current?.data},"online"),C=o(()=>{x.current=null},"offline");return window.addEventListener("online",w),window.addEventListener("offline",C),()=>{window.removeEventListener("online",w),window.removeEventListener(
"offline",C)}},[]),I(()=>{let w=!0,C,R,M=!1,N=!1,S="",L=o(T=>{if(w){if(T.state==="ready"){let O=JSON.stringify([r,n,T.arrived??!1,T.data]);if(O===S)return;S=O}else S="";l({owner:r,revision:n,...T})}},
"publish"),P=o(T=>{w&&(clearTimeout(C),N=T===3e4,C=setTimeout(B,T))},"later"),_=o(()=>{if(w){if(document.visibilityState==="hidden"){N&&(clearTimeout(C),M=!0);return}M&&(M=!1,P(0))}},"onVisibility");typeof document<
"u"&&document.addEventListener("visibilitychange",_);async function B(){N=!1;let T=!1,O=!1;try{let z=R?{...R,data:await ut(R,Hn)}:await Xi(r);if(!w)return;s.current=z;let j=z.data;if(Qy(x.current,j)||
(x.current=null),Jr(e,j),R){let fe=R.data;if(z.data.installation===fe.installation&&z.data.state===fe.state&&z.data.snapshot===fe.snapshot&&z.data.studio_route===fe.studio_route&&z.data.session===fe.session&&
z.data.operation===fe.operation){L({state:"error",data:j,...ku(r,j),error:R.problem||"Studio verification could not be confirmed."}),P(4e3);return}R=null}let V=j.state;if((V!=="ready"||!j.studio_route)&&
(Ws=null),V==="ready"&&j.studio_route){hi(r,j.provider_ids),Ws={owner:r,revision:n,data:j},L({data:j,state:V,arrived:!!(j.session&&m.current===j.session)}),typeof document<"u"&&document.visibilityState===
"hidden"?M=!0:P(3e4);return}if(["welcome","conflict","legacy","repair_profile"].includes(V)){L({data:j,state:V,shown:z}),P(4e3);return}if(!j.completed&&j.session&&j.provider_decision!=="legacy"&&(m.current=
j.session),V==="recover"||V==="installing"&&j.profile_state==="missing"){L({data:j,state:"profile"}),await u("profile"),P(0);return}if(V==="verify"||V==="connect"){if(z.stale){L({data:j,state:"error",
error:Yy}),P(1800);return}L({data:j,state:"connect"}),j.studio_route&&(T=!0,await u("verify")),P(j.studio_route?0:1800);return}if(!["installing","repair"].includes(V))throw new Error("Reconnect to the\
 updated HermRetro plugin.");let q=(await ut(z,Yn,{action:"status"})).install;if(!w)return;if(!q||typeof q.state!="string")throw new Error("The installer could not be reached.");let W=q.state==="runni\
ng"||q.elsewhere||q.worker_left,Y=q.state==="interrupted"&&q.resumable,$=q.state==="failed"&&q.code==="NETWORK"&&q.retry_network&&Qy(x.current,j)&&window.navigator.onLine!==!1,ae=j.admitted&&q.run_id===
j.operation&&(Y||$),ce=V==="repair"&&!["cancelled","interrupted"].includes(q.state);if(!W&&(ce||ae)&&!q.cancel_requested_at&&!j.repair_paused&&g.current!==j.operation){x.current=null,g.current=j.operation;
let fe=await u("retry_install",{automatic:!0});g.current=fe.operation??j.operation,P(0);return}if(!W&&V==="installing"&&(!j.admitted||q.run_id!==j.operation)&&(q=(await u("install")).install,!w))return;
let ne=!W&&(TC.has(q.state)||V==="repair");if(z.stale&&q.state==="done"&&!W&&!ne&&!Zi(j)){L({data:j,state:"error",error:Yy}),P(1500);return}if(L({data:j,state:"installing",progress:q,retry:ne,...ku(r,
j)}),ea(j)&&j.image_decision==="pending"){O=!0,await u("skip_image"),P(0);return}if(ea(j)&&j.studio_route&&j.build_ready===!1&&!Zi(j)&&q.state!=="done"&&q.run_id===j.operation&&!q.worker_left&&b.current!==
j.operation&&["gbdk","cli"].every(fe=>q.run?.components?.[fe]?.state==="done")){await u("verify_build"),b.current=j.operation,P(0);return}if(ne){P(4e3);return}q.state==="done"&&j.studio_route&&!Zi(j)&&
!W?(T=!0,await u("verify"),P(0)):P(j.build_ready===!1&&!Zi(j)?500:1500)}catch(z){if(z.code==="SETUP_CHANGED"||z.code==="INSTALL_IN_PROGRESS")P(1500);else if(w){Ws=null,S="";let j=s.current,V=j?.owner===
r&&j.revision===n?j.data:null,q=ku(r,V,z.code);l(W=>W?.owner===r&&W.revision===n&&!T&&!O&&W.state==="installing"&&W.data.session===V?.session&&W.data.operation===V?.operation&&W.data.installation===V?.
installation&&W.data.snapshot===V?.snapshot&&W.buildReady===q.buildReady?W:{owner:r,revision:n,state:"error",error:z.message,data:V,...q}),T&&(!z.answered||q.buildReady)&&(R={...j,problem:z.message}),
(!T||R)&&P(4e3)}}}return o(B,"tick"),t==="open"&&B(),()=>{w=!1,clearTimeout(C),typeof document<"u"&&document.removeEventListener("visibilitychange",_)}},[t,r,n,c,u]);let y=i?.owner===r&&i.revision===n,
k=!i&&Ws?.owner===r&&Ws.revision===n,v=y?i:k?{data:Ws.data,state:"ready"}:IC,E=!y&&i?.state==="ready",A=y?s.current:null;return{...v,reconciling:E,state:t==="open"||v.state==="ready"?v.state:"offline",
request:u,reload:p,restartNeeded:h,binding:A,read:A?(w,C,R)=>ut(A,w,C,R):null,adopt:o(()=>ut(v.shown,Hn,{action:"adopt",session:v.data.session,snapshot:v.data.snapshot,adoptable:v.data.adoptable}),"ad\
opt"),cancel:o(async()=>{let w=s.current;if(!w||v.progress?.run_id!==w.data.operation)throw new Error("This install changed.");await ut(w,Yn,{action:"cancel",run_id:w.data.operation}),p()},"cancel")}}
o(Au,"useFirstRun");function Su(e,t,n){let[r,s]=K(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Dd(e,t,n)}finally{s(!1)}}},"send")}}o(Su,"useSendPrompt");function DC({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Su(e,t,n);return f("div",{className:"cs-actions",children:[f(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(G,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Yo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(DC,"PromptActions");function Vy({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(DC,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Vy,"PromptBlock");var Eu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Xy({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[Gs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(U,{onClick:o(()=>t({[Gs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(G,{name:"check",size:14}),"I've done this"]})}o(
Xy,"Confirm");function Zy({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(St,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(mn,{ctx:e,href:Rs.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Xy,{step:t,update:n})]})]})}o(Zy,"FirmwareBody");function Jy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Jy,"Keys");function e0({step:e,update:t}){return f("div",{className:"cs-content",children:[a(St,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Jy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Jy,{keys:["⌘","I"]})]}),a(Ur,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
G,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Xy,{step:e,update:t})})]})}
o(e0,"DevModeBody");function t0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(St,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Ur,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(St,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Gb,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(mn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Vy,{ctx:e,chat:r,label:"Install in chat",prompt:Eu})]}):a(Ur,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(t0,"DeviceSoftwareBody");var OC=["Detect the device","Stream","Flash a cartridge","Capture"];function n0({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(St,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:OC.map(n=>a(Ob,{tone:t?"good":"",children:n},n))}),a(Ur,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(U,{onClick:o(()=>D.navigate(Jo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(G,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(n0,"HardwareBody");var Cu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Ku({status:e,removeTools:t}){let n=Ue(),[r,s]=K("idle"),i=Za(),l=o(async()=>{if(It()){
D.notify({kind:"error",message:cn}),s("idle");return}s("working");try{let c=t?await t():(await Ut(ci,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");D.notify({kind:"\
success",message:`Downloaded tools removed (${At(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ke(c);D.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:ho})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Ku,"useRemoveTools");function r0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Ku({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Cu}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(r0,"RemoveTools");function bc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(bc,"ImageKeyForm");var rn=o(e=>e.status==="ready","readyImage"),xc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),o0=o(e=>e.default??e.models[0]?.id??"","defaultModel");function yc({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=K(null),[i,l]=K(null),[c,d]=K(null),[p,u]=K(""),[h,m]=K(null),[g,b]=K({}),[x,y]=K(""),[k,v]=K(!1),[E,A]=K(0),w=F(null);I(()=>{if(!t)return;let S=!0;return s(null),l(null),m(null),
b({}),y(""),e("image_options").then(L=>{S&&(w.current=L.selected,s(L.providers),l((L.providers.find(P=>P.id===L.selected.provider&&rn(P))??(n?L.providers.find(rn):null))?.id??null))},L=>{S&&y(L.message)}),
()=>{S=!1}},[e,E,t]),I(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(L=>{if(!S)return;let P=w.current.provider===i&&L.models.some(_=>_.id===w.current.model);d(L.models),
u(P?w.current.model:o0(L))},L=>{S&&y(L.message)}),()=>{S=!1}},[e,i]);let C=o(async S=>{v(!0),y("");try{return await S()}catch(L){y(L.message)}finally{v(!1)}},"run"),R=o(async(S,L,P=e)=>{await P("image\
_select",{provider:S,model:L}),w.current={provider:S,model:L}},"select"),M=o((S,L=e)=>C(async()=>{let P;for(let B of S.keys)g[B]?.trim()&&(P=await L("image_key",{provider:S.id,name:B,value:g[B]}));if(!P)
return!1;s(P.providers),b({});let _=P.providers.some(B=>B.id===S.id&&rn(B));return _&&m(null),_}),"saveKeys"),N=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:x,busy:k,run:C,saveKeys:M,chosen:N,others:(r??[]).filter(S=>S!==N),reload:o(()=>A(S=>S+1),"reload"),choose:o(S=>C(async()=>{await R(i,S),u(S)}),"choose"),use:o((S,L=e)=>C(
async()=>(await R(S,o0(await L("image_models",{provider:S})),L),l(S),!0)),"use")}}o(yc,"useImagePicker");function s0({request:e,read:t,onDone:n,onCancel:r}){fn(t);let[s,i]=K(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:x,error:y,busy:k,run:v,saveKeys:E,
chosen:A,others:w,reload:C}=yc({request:e}),R=o(S=>rn(S)?a("button",{type:"button",disabled:k,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):f("span",{children:[!!S.keys.length&&m!==S.id&&a("button",
{type:"button",disabled:k,onClick:o(()=>{x({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>D.navigate(Ba),"onClick"),children:"Sign in"})]}),
"actions"),M=o(S=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(cr,{id:S.id,label:S.label}),a("strong",{children:S.label}),R(S)]},S.id),m===S.id&&a(bc,{row:S,keys:b,setKeys:x,busy:k,onSave:o(async()=>{
await E(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),N=o((S,L)=>L.length?[a("div",{className:"cs-fr-group",children:S},S),...L.flatMap(M)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(rn).length} ready`})]}),!l&&!y&&a(Xe,{quiet:!0,
children:"Finding image providers…"}),A&&f("div",{className:"cs-fr-one",children:[a(cr,{id:A.id,label:A.label}),f("div",{children:[a("strong",{children:A.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:k||!p,value:u,onChange:o(S=>h(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:xc(S)},S.id))})]}),A&&!!w.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${w.length} ${s?"⌄":"›"}`})]}),l&&(s||!A)&&a(
"div",{children:[...N("Ready",w.filter(rn)),...N("Needs setup",w.filter(S=>!rn(S)))]}),y&&a("p",{role:"alert",children:y}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:k||!A||!u,onClick:o(()=>{v(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:"Save"}),y&&a("button",{type:"button",disabled:k,onClick:C,children:"\
Refresh"}),a("button",{type:"button",disabled:k,onClick:r,children:"Cancel"})]})]})}o(s0,"ImagePicker");function i0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return ut(e,Hn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(i0,"sender");function Xr({ctx:e,checks:t=!0}={}){let[
n,r]=K(null),[s,i]=K(""),[l,c]=K(!1),d=de(D.state.connectionId),p=de(D.state.profile),u=F(null),h=F(0),m=Re(async()=>{let E=++h.current;try{let A=await Xi(_e()),w,C;t&&A.data.completed&&A.data.studio_route&&
(w=await ut(A,Rt,{sync:!1}),C=await ut(A,si)),E===h.current&&(Jr(e,A.data),u.current=A,r({first:A.data,data:w,report:C}),i(""))}catch(A){E===h.current&&i(A.message)}},[t]);I(()=>(u.current=null,r(null),
m(),()=>{h.current++}),[m,d,p]);let g=Re((...E)=>i0(u.current)(...E),[]),b=o(async E=>{c(!0);try{await E(),await m()}catch(A){i(A.message)}finally{c(!1)}},"act"),x=Re(()=>ic(u.current),[]),y=Re(()=>ut(
u.current,ci,{},12e4),[]),k=Re((E,A,w)=>ut(u.current,E,A,w),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:m,request:g,read:k,act:b,removeTools:y,hold:o(()=>{let E=u.current;
return{request:i0(E),removeTools:o(()=>ut(E,ci,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(Xr,"useStudioSetup");var a0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var wc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${a0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${ee};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${Ye};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${ee}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0\
}
.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${ee};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--\
ui-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${ee};letter-spacing:.12em;text-transform:uppercase}.cs-fa\
cts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${ee};letter-spacing:.1em;padding:\
10px;
text-align:center;text-transform:uppercase}`;var l0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${ee}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var GC={firmware:Zy,devmode:e0,devicecli:t0,hardware:n0};function Nu({ctx:e}){let[t,n]=K(!1),[r,s]=K(!1),[i,l]=Vi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:x,
act:y,removeTools:k,restartNeeded:v}=Xr({ctx:e});I(()=>{n(!1),s(!1)},[h,m]);let E=u.current,A=E?.data.studio_route?Ua(E.route,()=>u.current===E&&Mo(E)):void 0,w={data:c?.data,refetch:g},C={data:c?.report},
R=(c?.report?.components??[]).filter(N=>N.detected),M=Ji({backend:c?.data?"ok":"checking",status:w,doctor:C,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:wc+l0+
_o}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...R.map(
N=>`${N.label??N.id} ${N.detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(U,{disabled:p,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Qr(c?.first)&&a(U,{disabled:p,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(gc,{ctx:e,request:b,read:x,restartNeeded:v,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(s0,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(U,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(r0,{status:w,removeTools:k}),f("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...M.filter(N=>N.hardware).map(N=>f("section",{children:[a("h4",{children:N.title}),a(GC[N.id],{ctx:e,step:N,status:w,update:l,chat:A})]},
N.id))]})]})]})}o(Nu,"SetupSettings");function c0({status:e}){let t=e.data?.profile,[n,r]=K(!1),[s,i]=K(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await au(t),D.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(St,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Xe,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Xe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(c0,"StudioNeeded");function d0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(d0,"blockRetainedControls");function LC(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Qd(e)||d0(e)}o(LC,"blockRetainedKeys");function p0({shell:e}){if(!e.preparing)return a(FC,{shell:e});let t=We(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return a("div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(kr,{id:"platformer"}),a(Ya,{draftFocus:e.draftFocus,picker:n&&a("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(p0,"Build");function FC({shell:e}){let t=pe(()=>e.gameList.filter(s=>!Mt(s)),[e.gameList]);if(!e.retainingBuild&&
!xt()&&!e.ambientStudio)return a(c0,{status:e.status},"studio-needed");let n=a(By,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
d0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?LC:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(FC,"ConnectedBuild");var ta=new Map,Zr=null,zC=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Bu(){Zr=null;let e=[...ta];ta.clear();
for(let[t,n]of e){Le(t,s=>n.reduce(pg,s));let r=Ge.get()[t];r&&!r.busy&&r.heldPick&&er(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&fs(t)}}o(Bu,"flushChat\
Events");function jC(e,t){let n=ta.get(e);if(n?n.push(t):ta.set(e,[t]),!zC.has(t.type)){Zr&&Zr.cancel(),Bu();return}if(!Zr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Bu);Zr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Bu,50);Zr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(jC,"queueChatEvent");var UC=Sn();
function u0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;ug();let n=UC(e,()=>{fg(),Zr?.cancel(),Zr=null,ta.clear(),Hh()});if(t)for(let r of qh)n.add(t(r,
s=>{if(!n.active())return;let i=Qt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ni(i);return}jC(i,s)}}))}o(u0,"watchBuildChats");var f0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var m0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var h0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var g0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var b0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var x0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var y0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${ee};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase\
}
.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var w0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${Ye};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var v0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${ee};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pan\
el>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${ee};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shad\
ow:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var k0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var A0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var S0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var E0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${ee};font-variant-numeric:tabular-nums;padd\
ing-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${ee}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-\
text-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${ee}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${ee};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var C0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",K0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${ee};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ye};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${C0} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ye};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${C0}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var qC="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",N0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${ee};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui\
-text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${ee};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;colo\
r:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${qC};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${ee};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic\
>
i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5px;width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-pm-set,.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only\
-child{
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Ye};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var B0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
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
h3{font:400 20px/1.1 ${Ye};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${ee};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-job\
s
li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function R0({game:e,prompt:t}){if(Mt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;cs(n?e.session.storedId:"",t)}o(R0,"coverRequested");var M0={id:"build",label:"Build",
Page:p0,pad:"build",css:[eh,y0,b0,E0,Jm,K0,v0,A0,f0,h0,k0,g0,m0,Xm,nh,S0,x0,B0,N0,w0,Zm],register:o(e=>{u0(e),hh(e),Wm(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":R0,"games.chatPromptRequested":R0,"emulator.presented":o(e=>Ym(e),"emulator.presented"),"games.removed":o(e=>Yh(e?.deleted),"g\
ames.removed")}};var P0="gameJobs",na=ye(null),Ru=new Set,To=ye({}),Io=ye(0),$C={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},no=o(e=>$C[e?.
kind]??"Working…","jobLabel"),ot=o(e=>e?.state==="running","running");function _0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&Mu(e,n.payload)}),t("plugin.hermretro.updates",()=>Io.set(Io.get()+1)))}o(_0,"watchJobs");function Mu(e,t){let n=To.get()[t.id];To.set({...To.get(),[t.id]:t}),!ot(t)&&n?.state!==
t.state&&(Io.set(Io.get()+1),HC(t),YC(e,t))}o(Mu,"record");function HC(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";$n("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&$n("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(HC,"removed");function YC(e,t){eo(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&D.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&D.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&to(e,t.id))}o(YC,"settle");function eo(e){return na.get()===null&&
na.set(e.storage.get(P0,{})??{}),na.get()}o(eo,"started");function Pu(e,t){e.storage.set(P0,t),na.set(t)}o(Pu,"keep");function to(e,t){let{[t]:n,...r}=eo(e);Pu(e,r)}o(to,"forget");function Do(e){return eo(
e),de(na)}o(Do,"useStarted");async function zn(e,t,n){let r=qn();Pu(e,{...eo(e),[r]:{method:t,params:n}}),Ru.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof En||ke(i).notLoaded?
(to(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{QC(e,r)}return s?.ok===!0&&s.job?(Mu(e,s.job),{job:s.job}):(to(e,r),{error:s?.error||"The change could not start."})}o(zn,"startJob");function QC(e,t){
Ru.delete(t);let n=eo(e)[t];n&&Pu(e,{...eo(e),[t]:{...n,sentAt:Date.now()}})}o(QC,"sent");function VC(e,t,n){return!Ru.has(t)&&(eo(e)[t]?.sentAt??0)<n}o(VC,"couldSee");function vc(e,t,n){let r=Ue(),s=de(
To),i=de(Io),l=Do(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(ot)||(n??[]).some(u=>ot(u.job)),p=Ne({queryKey:[H,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(
xm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&VC(e,b,h),"gone");for(let b of p.data.jobs)Mu(e,b);for(let b of Object.keys(eo(e)))m(b)&&to(e,b);let g=Object.values(To.get()).filter(b=>ot(b)&&
m(b.id));g.length&&(To.set(Object.fromEntries(Object.entries(To.get()).filter(([b])=>!g.some(x=>x.id===b)))),Io.set(Io.get()+1))},[p.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[H,"games"]}),r.invalidateQueries(
{queryKey:[H,"gameBuildStatus"]}))},[i]),s}o(vc,"useJobs");function ro(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&ot(r))??n}o(ro,"jobFor");function T0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=K(null),[l,c]=K("");async function d(p){c("");try{let u=await De(fo,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Je(u,"sign in"))}}return o(d,"signIn"),I(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),f("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?f(Ve,{children:[s.userCode?f(Ve,{children:[a("code",{children:s.userCode}),a(Yo,{label:"Copy code",text:s.userCode}),a(mn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(U,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(U,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):f(Ve,{children:[a(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),f(mn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):f(Ve,{children:[t.installer?a(U,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(mn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(T0,"GithubSetup");function kc({ctx:e,game:t,busy:n}){let[r,s]=K(!1),i=F(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),f(Ve,{children:[f(U,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(G,{name:"link-external",size:13}),"Share"]}),a(ht,{open:r,onOpenChange:s,children:r?a(tK,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(kc,"S\
hareButton");function I0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(I0,"size");function _u({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>f("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(G,{name:l,size:14}):null,i]},s))})}o(_u,"Choices");
function dr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(dr,"Row");function JC({game:e,report:t,github:n}){let r=Pr(e,!0),s=fn(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&I0(i.reduce((d,p)=>d+p.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Vt,{disabled:!0,image:r,title:l}):a(G,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(G,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(G,{name:"shield",size:14}),
"No GitHub access"]})]})}o(JC,"GameSummary");function Tu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Tu,"setupProblem");function XC({files:e,changed:t,warnings:n}){let[r,s]=K(null),i=F(
null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[
f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(G,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(G,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(dr,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",I0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(XC,"ReviewDetails");function ZC({ctx:e,result:t,close:n}){let r=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.version]}),f("div",{className:"cs-share-actions",children:[r.url?a(mn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(U,{variant:"outline",onClick:()=>{Tn(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(U,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(U,{onClick:n,children:"Done"})]})]})}o(ZC,"Result");var eK={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function tK({ctx:e,game:t,close:n,opener:r}){let s=vc(e,"share",[t]),i=Do(e),[l,c]=K(()=>Object.keys(i||{}).find(X=>i[X].params.id===t.id&&[li,fo].includes(i[X].method))),
d=s[l],[p,u]=K(()=>i?.[l]?.params.kind||(i?.[l]?.method===fo?"publish":"export")),h=p==="publish",[m,g]=K({mode:"source",format:"folder"}),[b,x]=K(null),[y,k]=K(!1),[v,E]=K(null),[A,w]=K(!1),[C,R]=K(""),
[M,N]=K(!1),[S,L]=K(0),P=F(0),_=o(()=>L(X=>X+1),"refresh"),B=!!(l&&(!d||ot(d))),T=["installCli","installGit"].includes(d?.kind),O=d?.result&&!T?d.result:b?.settled?b:null;I(()=>{d?.state==="failed"?(R(
d.error?.error||"Try again."),c(null),k(!1),x(null)):T&&d?.state==="succeeded"?(c(null),_()):l&&!d&&!i?.[l]&&(c(null),R("Connection lost. Check the destination before retrying."))},[l,d,i,T]);async function z(X){
let re=++P.current;N(!0),R("");try{if(h&&!X){let ge=await De(fo,{action:"status"});if(re!==P.current)return;if(!ge?.ok)throw new Error(ge?.error||"Could not check GitHub setup.");if(E(ge),!ge.git||!ge.
gh){x(null);return}}let le=await De(li,{...m,id:t.id,kind:p,action:"review"});if(re!==P.current)return;if(!le||le.error){R(le?.error||"Could not review the game."),x(ge=>ge&&{...ge,review:null});return}
h&&le.blocking?.some(Tu)?w(!0):h&&le.github?.signedIn&&w(!1),x(le),k(!!(X&&le.review))}catch(le){re===P.current&&R(Je(le,"review the game"))}finally{re===P.current&&N(!1)}}o(z,"review"),I(()=>(l||z(!1),
()=>{P.current+=1}),[p,S]);function j(X,re){P.current+=1,N(!1),R(""),k(!1),x(le=>le&&{...le,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(le=>({...le,[X]:re,...X==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(X)&&_()}o(j,"change");function V(){w(!1),x(X=>X&&{...X,blocking:X.blocking?.filter(re=>!Tu(re))}),_()}o(V,"signedIn");function q(X){
X!==p&&(x(null),E(null),w(!1),k(!1),u(X))}o(q,"tab");async function W(X){N(!0),R("");let re=X!=="confirm",le=await zn(e,re?fo:li,re?{action:X,id:t.id}:{action:X,id:t.id,kind:p,review:b.review});N(!1),
le.error?(R(le.error),k(!1),x(null)):c(le.job?.id||le.requestId)}o(W,"begin");async function Y(){try{let X=await De(li,{action:"cancel",id:t.id,requestId:l});X?.ok||R(X?.error)}catch(X){R(Je(X,"cancel\
 sharing"))}}o(Y,"cancel");async function $(){let X=await e.os.pickOpenPath({directories:!0,title:"Export destination"});X&&j("destination",X)}o($,"browse");function ae(X,re,le,ge){let qe=(y&&re!=="bu\
mp"?le:m[re])??le??"";return a(dr,{name:X,children:re==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":X,value:qe,onChange:Me=>j(re,Me.target.value)}),
f("button",{type:"button",onClick:()=>{$()},children:[a(G,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):ge?a("select",{"aria-label":X,value:qe,onChange:Me=>j(re,Me.target.value),
children:ge.map(Me=>a("option",{value:Me,children:Me},Me))}):a("input",{"aria-label":X,value:qe,maxLength:re==="changes"?300:void 0,onChange:Me=>j(re,Me.target.value)})})}o(ae,"field");let ce=b?.manifest,
ne=[...new Set([b?.github?.login,...v?.accounts||[]].filter(Boolean))],fe=b?.blocking||[],Z=h&&v&&(!v.gh||!v.git||A),Q=Z?fe.filter(X=>!Tu(X)):fe,ie=b?.warnings?.find(X=>X.code==="PUBLIC_HISTORY"),ue=(b?.
warnings||[]).filter(X=>X.code!=="PUBLIC_HISTORY"),xe=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",Oe=m.format==="zip"?"Export ZIP":"Export folder",J=b?.review&&
(!h||y);function oe(X){r.current?.isConnected&&(X.preventDefault(),r.current.focus({preventScroll:!0}))}return o(oe,"restoreFocus"),f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:oe,children:[f(lt,{children:[a(ct,{children:"Share game"}),!O&&!B?f(Ve,{children:[a(_u,{label:"Destination",value:p,change:q,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
O?a(ZC,{ctx:e,result:O,close:n}):B?f("div",{className:"cs-share-result",role:"status",children:[eK[d?.step]||"Connecting…",d&&!T&&["starting","checking"].includes(d.step)?a(U,{variant:"outline",onClick:()=>{
Y()},children:"Cancel"}):null,C]}):f(Ve,{children:[f("div",{className:"cs-share-body",children:[a(JC,{game:t,report:b,github:h}),a(dr,{name:"Contents",children:y?a("strong",{children:m.mode==="source"?
"Source":"Game only"}):a(_u,{label:"Contents",value:m.mode,change:X=>j("mode",X),choices:[["source","Source"],["game","Game only"]]})}),ce?a(dr,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,h?Z?f(Ve,{children:[v.git&&v.gh&&ne.length?a(dr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:X=>j("account",X.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),ne.map(X=>a("option",{value:X,children:X},X))]})}):null,a(T0,{ctx:e,setup:v,install:W,refresh:V})]}):b?.github?.signedIn?f(Ve,{children:[ne.length>1&&!y?ae("Acc\
ount","account",b.github.login,ne):f(dr,{name:"Account",children:["@",b.github.login]}),b.published||y?a(dr,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.
name),ae("License","license",b.licence,b.licenses),ae("Copyright","copyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||
m.changes),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(X=>a(dr,{name:"v"+X.version,children:f("code",{children:[X.commit.slice(
0,8)," · ",X.source?"Source":"Game only"]})},X.commit))]}):null]}):null:f(Ve,{children:[a(dr,{name:"Format",children:a(_u,{label:"Format",value:m.format,change:X=>j("format",X),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.destination),ae("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,Q.map((X,re)=>a("div",{role:"alert",children:X.message},
re)),ie?a("div",{className:"cs-share-warn",children:ie.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(X=>a("div",{children:X},X))]}):null,ce||ue.length?a(XC,{files:ce,changed:h&&b.changed,warnings:ue}):null]},p),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>k(
!1):n,children:y?"Back":"Cancel"}),Z?a("button",{type:"button",disabled:M,onClick:_,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:M||h&&b?.github?.signedIn&&
!m.changes?.trim()&&!C,onClick:()=>J?void W("confirm"):void z(!0),children:[a(G,{name:h?"cloud-upload":"desktop-download",size:15}),M?"Checking…":J?h?xe:Oe:h?"Review upload":"Review export"]})]})]})]})}
o(tK,"SharePanel");var D0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${Ye};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${ee};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Ye};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${ee};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${ee};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ye};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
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
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${Ye};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var O0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ye};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var G0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function pr(e,t={},n){try{return await De(fm,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(pr,"askDevice");var Iu=ye(0),Du=ye(0),ra=new Map,nK=["scanning","dispatching","flashing"],rK={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},oK=o(
()=>Iu.set(Iu.get()+1),"followFlashes"),L0=o(()=>Du.set(Du.get()+1),"forgetDeviceStatus");function F0(e){e?.requestId&&ra.set(e.requestId,wn(e)?"following":"told"),oK()}o(F0,"followFlash");var wn=o(e=>!!e&&
e.phase!=="settled","writing");function Ac(e){return wn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":rK[e?.outcome]??null}o(Ac,"flashLabel");function z0(e){e.outcome===
"succeeded"?D.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&D.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(z0,"tell");function sK(e){for(let t of e){let n=ra.get(t.requestId);wn(t)?n!=="told"&&ra.set(t.requestId,"following"):n==="following"&&(ra.set(t.requestId,"told"),z0(t))}}o(sK,
"observe");function Ou(e){let t=Ue(),n=de(Iu),r=de(Du),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ne({queryKey:[H,"deviceInstall",r],queryFn:o(()=>pr("status"),"queryFn"),enabled:n>
0||s.some(wn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(wn)||nK.includes(u?.session?.state)||s.some(wn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{sK(l),l.some(p=>p.phase==="\
settled"&&ra.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[H,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await pr("check",{game:p.id});u.ok!==!0?D.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?D.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&z0(u.record),t.invalidateQueries({queryKey:[
H,"games"]}),i.refetch?.()},"check")}}o(Ou,"useDeviceOps");function j0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(j0,"Art");function U0({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(U,{onClick:o(()=>{Tn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(U0,"GamesFolder");var Oo=ye(null),W0=o(()=>de(Oo),"useFlash"),iK={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Sc(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?iK[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Sc,"installBlocked");var Gu=o(e=>Oo.get()===e,"current");function qs(e,t){let n={...e,...t};return Oo.set(n),n}o(qs,"show");async function oa(e,t){let n=qs({surface:t,game:e},{step:"finding"}),r=await pr(
"devices",{game:e.id},12e4);if(!Gu(n)){r.session&&pr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?qs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Oo.set(null),D.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=qs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Lu(i,s[0].choice)}o(oa,"startFlash");async function Lu(e,t){let n=qs(e,{step:"reading"}),r=await pr("confirm",{session:e.session,choice:t});if(Gu(n)){if(r.ok!==!0){
Ec(),D.notify({kind:"error",message:r.error||"The game could not be read."});return}qs(n,{step:"confirm",facts:r})}}o(Lu,"chooseDevice");async function q0(e){let t=qs(e,{step:"sending"}),n=await pr("f\
lash",{session:e.session,confirm:e.facts.confirm});Gu(t)&&Oo.set(null),F0(n.record),n.ok!==!0&&D.notify({kind:"error",message:n.error||"Install failed."})}o(q0,"confirmFlash");function Ec(){let e=Oo.get();
!e||e.step==="sending"||(Oo.set(null),e.session&&pr("cancel",{session:e.session}))}o(Ec,"closeFlash");var aK=36e5;function $0(e){let t=Ue();Ne({queryKey:[H,"gameUpdates",e],queryFn:o(async()=>{let n=await De(hm,{});return n&&t.invalidateQueries({queryKey:[H,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:aK,refetchOnWindowFocus:!1,retry:!1})}o($0,"useUpdateCheck");function H0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(H0,"updateLabel");var Q0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Y0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function lK(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Mt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>$t(e,t,kg(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>$t(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>$t(e,t,Mi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se} shows it beside \
the chat when it is built.`,run:o(()=>$t(e,t,Mi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(lK,"primaryAction");function cK(e,t,n,r){
let s=t.install;if(n&&t.imported&&!s&&t.source)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let i=s.previous,l=i?.mode&&i.mode!==s.mode?i.mode==="game"?"Game only":"Source":i?.playable===
!1?"Source only":null,c=[i?.version,l].filter(Boolean).join(" · "),d=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):null;return[s.mode==="game+source"?r("tools","Build ROM",
()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,d||s.local?r("cloud-download",s.local?"Import another version":s.mode==="game"?"Download source":"Review\
 download",()=>n.preview(t,!!(d&&s.mode==="game"))):null,d?r("github","View on GitHub",()=>e.os.openExternal(d)):null,d?r("history","Version history",()=>e.os.openExternal(d+"/commits/"+encodeURIComponent(
s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,i?r("history",c?`Go back to ${c}`:"Go back",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>d||
s.local?n.preview(t):n.reinstall(t)):null]}o(cK,"changeRows");function dK({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,
g]=K(!1),[b,x]=K(!1),y=F(null),k=t.displayTitle||t.title,v=lK(e,t,u),E=!["failed","unbuilt","romChanged"].includes(t.state),A=t.card??null,w=n?.cover??t.cover,C=A?.complete&&(t.imageVersion?w:!0),R=!Mt(
t),M=Sc(t,{hardwareOn:l,busy:r});I(()=>{if(!m)return;let P=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),_=o(T=>{y.current&&!y.current.contains(T.target)&&g(
!1)},"onDown"),B=o(T=>{if(T.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(T.key==="ArrowDown"||T.key==="ArrowUp"){let O=P(),z=O.indexOf(document.activeElement);T.
preventDefault(),O[(z+(T.key==="ArrowDown"?1:O.length-1))%O.length]?.focus?.()}},"onKey");return P()[0]?.focus?.(),window.addEventListener("mousedown",_),window.addEventListener("keydown",B),()=>{window.
removeEventListener("mousedown",_),window.removeEventListener("keydown",B)}},[m]);let N=o(async P=>{g(!1),x(!0);try{await P()}finally{x(!1)}},"run"),S=o((P,_,B,{disabled:T=!1,why:O}={})=>f("button",{disabled:T,
onClick:o(()=>{N(B)},"onClick"),role:"menuitem",title:O,type:"button",children:[a(G,{name:P,size:13}),a("span",{children:_}),O&&T?a("em",{children:O}):null]},_),"item"),L=[...cK(e,t,s,S),t.state==="ch\
anged"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,E?S("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!M,why:M??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",
()=>d(t)):null,R?S("comment-discussion","Open its chat",()=>$t(e,t)):null,R&&!C&&h?S("sparkle",w?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Tn(e,
t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("trash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Er,{name:"games.cardMenu",props:{ctx:e,
game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,children:[a(Ct,{label:v.title,children:f("button",{className:`main ${v.tone??"solid"}`,disabled:r||b||v.
disabled===!0,onClick:o(()=>{N(v.run)},"onClick"),type:"button",children:[a(G,{name:v.icon,size:13}),v.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${k}`,className:`\
caret ${v.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(G,{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${k} actions`,className:"cs-gmenu",role:"me\
nu",children:L}):null]})}o(dK,"GameActions");function pK({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.
map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(pK,"LayoutTag");function uK({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(uK,"DuplicateTag");var fK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function mK({game:e,job:t,deviceOp:n}){if(ot(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),no(t)]});let r=Ac(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return wn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",H0(e.install.update)):r?s(fK[n.outcome]??"bad",r):null}o(mK,"ChangeTag");function V0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=_r(t),b=t.displayTitle||t.title,x=t.card??null,y=ot(n)||wn(s),k=!["unbuilt","failed","romChanged"].includes(t.state),v=k&&!y,[E,A]=Y0[t.state]??
(t.state==="unchecked"?[]:Y0.unbuilt),w=A?vg(t,{kind:!1}):[],C=w[w.length-1];return f("article",{className:"cs-gcard",children:[a(Vt,{disabled:!v,image:m,imageRef:h,pending:g,label:v?`Play ${b}`:b,note:k?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:v,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:w.join(" · "),children:[A?f("span",{className:`cs-gst ${E}`,children:[a("i",
{}),A]}):null,a("span",{children:C}),a(mK,{deviceOp:s,game:t,job:n}),a(pK,{layout:t.layout}),a(uK,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(dK,{ctx:e,game:t,image:m,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(kc,{ctx:e,game:t,busy:y})]})]})}o(V0,"GameCard");var oo=ye(null),hK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function X0(e){let t={
game:e,plan:null};oo.set(t);let n;try{n=await De(ii,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(oo.get()===t){if(n?.ok!==!0){oo.set(null),D.notify({kind:"error",message:n?.
error||"The game could not be read."});return}oo.set({game:e,plan:n})}}o(X0,"askDelete");var J0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function gK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:hK[e.code]??"Not now"}o(gK,"why");function Z0({ctx:e}){let t=de(oo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{oo.
set(null);let c=await zn(e,ii,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&D.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=gK(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[J0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):J0(l.part,
n.choices.length===1)},l.part)}):[];return a(ht,{open:!!t,onOpenChange:o(l=>{l||oo.set(null)},"onOpenChange"),children:t?f(gt,{className:"cs-delete",children:[a(lt,{children:a(ct,{children:`Delete ${r}\
?`})}),n?null:a(Xe,{quiet:!0,children:"Reading the game…"}),a(zt,{children:[...i,a(U,{onClick:o(()=>oo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Z0,
"DeleteDialog");var ew=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function bK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(bK,"lastFlashedLine");function Cc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Cc,"Fact");function Kc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Kc,"Notes");function xK(e){if(e.step==="finding")return a(Xe,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Kc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Lu(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:ew(t)},t.choice))}),a(Kc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Cc,{label:"Version",value:t.version??"—"}),a(Cc,{label:"Device",value:ew(t.device)}),
a(Cc,{label:"ROM size",value:At(t.sizeBytes,{unit:"KB"})}),a(Cc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:bK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Kc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Xe,{children:"Re\
ading the game…"}),a(Kc,{diagnostics:e.diagnostics})]})}o(xK,"body");function yK(e){let t=a(U,{disabled:e.step==="sending",onClick:Ec,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{oa(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{q0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(yK,"actions");function Fu({surface:e}){let t=W0(),n=!!(t&&t.surface===e);return a(ht,{open:n,onOpenChange:o(
r=>{r||Ec()},"onOpenChange"),children:n?f(gt,{className:"cs-flash",children:[a(lt,{children:a(ct,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),xK(t),a(zt,{children:yK(t)})]}):null})}
o(Fu,"FlashDialog");function wK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(wK,"blocker");var vK=60,tw=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function kK(e,t){return[...e].length>vK?"Too long":t.some(n=>tw(n)===tw(e))?"Taken":null}o(kK,"titleBlocker");var AK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function zu({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(zu,"List");function SK({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(zu,{items:[...e.deleted,...n?[AK(n,"chat")]:[]],title:"Deleted"}),a(zu,{items:e.replaced,title:"Replaced"}),a(zu,{items:e.added,title:"Added"})]})}
o(SK,"Changes");function nw({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=K(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=K(()=>new Set);I(()=>h(new Set),[e]),I(()=>Qo("game\
s.removed",E=>{E?.left&&h(A=>new Set(A).add(E.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(E=>{i(null),n(E)},"choose"),b=o(async()=>{let E={plan:null};i(E);let A;try{A=await De(ii,{action:"plan",
id:l.id})}catch(w){A={ok:!1,error:Je(w,"overwrite games")}}if(A?.ok!==!0){m(),D.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(w=>w===E?{plan:A}:w)},"overwrite"),x=o(()=>[
a(lt,{children:a(ct,{children:`You already have ${l.title}`})},"head"),a(zt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let E=p?wK(
p):null;return[a(lt,{children:a(ct,{children:`Overwrite ${l.title}?`})},"head"),p?a(SK,{changes:d,plan:p},"changes"):a(Xe,{quiet:!0,children:"Reading the game…"},"reading"),a(zt,{children:[a(U,{disabled:!p||
!!E,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:E??void 0,variant:"destructive",children:E?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:E})]}):"Overwrite"},"overwrite"),a(U,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),k=o(()=>{let E=s.title.trim(),A=kK(E,c.taken.filter(R=>!u.
has(R.id)).map(R=>R.title)),w=!!E&&!A,C=o(()=>{w&&g({choice:"rename",holder:l.id,title:E})},"submit");return[a(lt,{children:a(ct,{children:"Rename"})},"head"),a(Ka,{"aria-label":"Title",autoFocus:!0,onChange:o(
R=>i({title:R.target.value}),"onChange"),onFocus:o(R=>R.target.select(),"onFocus"),onKeyDown:o(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),a(zt,{children:[a(U,{disabled:!w,onClick:C,size:"sm",title:A??void 0,variant:"default",children:A?f("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
U,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ht,{open:!!(t&&d),onOpenChange:o(E=>{E||m()},"onOpenChange"),children:t&&d?a(gt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?k():y(),"shown")()}):null})}o(nw,"ConflictDialog");var ur="game+source",rw=o(e=>e.version&&"v"+e.version,"version"),Uu=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),ow=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),ju=o(e=>e.filter(Boolean).join(" · "),"join"),Nc=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function sw({game:e,library:t}){let n=fn(),
r=Pr(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Vt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(sw,"Cart");function Go({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(Go,"Row");function iw({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(sw,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:ju([e.author,rw(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:ju([ow(e),Uu(e),e.licence])})]})]})}o(iw,"Hero");function EK({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ve,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(G,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Nc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>f("div",{className:"dl-fs",children:[a(G,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:Nc(s.size)})]},s.path))}):
null]})}o(EK,"Files");function aw({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],h=["game",ur].filter(x=>c[x]?.ok),m=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[ur]?.ok&&!d))],g=[...new Set(m.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return f(Ve,{children:[f("div",{className:"\
dl-origin",children:[a(G,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(iw,{game:e}),h.length?a(Go,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Go,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(G,{name:"check",size:15}),d.path," · ",Nc(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===ur&&e.project?a(Go,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(Go,{name:b?"GitHub account access":"Connection",children:f("div",{className:"dl-yes",children:[a(G,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===ur?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(EK,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(aw,"PackageDetails");function lw({answer:e,mode:t,
result:n}){let r=t===ur;return f("div",{className:"dl-hero",children:[a(sw,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:ju([rw(e),r?Uu(e):ow(e),Nc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(G,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(lw,"Ready");function cw({game:e,approval:t}){return f(Ve,
{children:[a(iw,{game:{...e,...t},library:e}),a(Go,{name:"Imported from",children:a("code",{children:t.origin})}),a(Go,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Go,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Uu(t)})}),f("div",{className:"dl-warn",children:[a(G,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(cw,"BuildDetails");var CK=64*1024*1024,Wu=192*1024;function dw(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(dw,"selected");async function KK(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return dw(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(KK,"dropped");async function NK(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(NK,"encode");async function pw(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((m,{file:g})=>m+g.size,0);if(l>CK||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function h(){if(!n())throw new Error("\
Cancelled");let m=await De(uo,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!m?.ok)throw new Error(m?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(h,"flus\
h");try{for(let{file:m,path:g}of s)for(let b=0;b<m.size||b===0;b+=Wu){if(!n())return null;let x=m.slice(b,b+Wu);(p+x.size>Wu||d.length>=64)&&await h(),d.push({path:g,offset:b,data:await NK(x)}),p+=x.size}
return d.length&&await h(),n()?await De(uo,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&De(uo,{action:"discard",requestId:t}).catch(()=>{})}}o(pw,"transferF\
iles");function uw({select:e}){let t=F(null),n=F(null),r=o(s=>{s.target.files.length&&e(dw(s.target.files)),s.target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(KK(s.dataTransfer))},children:[a(G,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),f("div",{className:"dl-buttons",children:[f(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(G,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(G,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(uw,"Import");function BK(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(BK,"origin");var fw=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),mw=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function sa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(G,{name:e,size:16}),t]})}o(sa,"Primary");function hw({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=K(!!(t.game?.install?.local&&!t.build)),[p,u]=K(()=>BK(t.game)),[h,m]=K(null),[g,b]=K(null),[x,y]=K(null),[k,v]=K("game"),[E,A]=K(!1),[w,C]=K(null),[R,M]=K(
null),[N,S]=K(!1),[L,P]=K(!1),[_,B]=K(null),[T,O]=K(t.build?t.game:null),[z,j]=K(null),V=F(0),q=Do(e),W=r[_],Y=W?.state==="succeeded"&&W.result?.id?W.result:null,$=fw(x),ae=s.find(he=>he.id===($?.id??
x?.conflict?.holder.id)),ce=Object.values(r).find(he=>he.kind==="install"&&he.game===x?.id&&ot(he)),ne=L||ot(W)||!!(_&&!W&&q[_]),fe=ne||!!ce||ae&&ot(ro(r,ae)),Z=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
W?.error?.code),Q=$&&$.commit===x.commit&&(x.local||$.ref===x.source.ref)&&$.mode===k,ie=Q&&($.repair??ae?.install?.repair),ue=Q&&!ie,xe=c?"Import":"Download",Oe=ie?"Restore ROM":ue?"Installed":$?.mode===
k?"Update":xe+(k===ur?" source":" game"),J=Y&&!T,oe=Y?.playable===!0,X=T?"Allow build?":J?(oe?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function re(){V.current++,A(!1),C(null),y(null),
m(null),b(null),M(null),B(null),l(null)}o(re,"reset");async function le({selection:he,access:Be=null,build:Fe,chooseAccount:An=!1}={}){re();let Jt=V.current,Qe=o(()=>Jt===V.current,"active");A(!0),m(Be);
try{if(An){let rt=await De(uo,{action:"accounts"});if(!Qe())return;rt?.accounts?.length?b(rt.accounts):M({message:rt?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Ke=Fe?
{action:"buildPreview",id:Fe.id}:{previewLink:p.trim(),...Be?{account:Be}:{}},it=he?await pw(he,qn(),Qe,C):await De(uo,Ke,66e4);if(!Qe())return;if(it?.ok)if(Fe)j(it.approval);else{let rt=fw(it),wr=t.source&&
rt&&rt.id===t.game.id&&!it.local?ur:rt?.mode??"game";v(it.modes[wr]?.ok?wr:it.modes.game?.ok?"game":ur),y(it),l(it.id)}else{let rt=Ke.previewLink&&Ke.previewLink.length<=2048&&it?.code==="BAD_PARAMS";
M({message:rt?"Reload HermRetro to preview this game.":mw(it),code:it?.code})}}catch(Ke){Qe()&&M({message:he?Ke.message:Je(Ke,"read game links")})}finally{Qe()&&A(!1)}}o(le,"preview"),I(()=>(t.build?le(
{build:t.game}):p&&le(),()=>{V.current++}),[]),I(()=>{(W?.state==="needsChoice"||W?.state==="succeeded"&&(!Y||T))&&n()},[W?.state]);async function ge(he){if(ne)return;if(!T&&x.conflict&&!he){S(!0);return}
S(!1),P(!0),M(null);let Be=T?{action:"build",id:T.id,approval:z}:{reviewedSource:x.source,commit:x.commit,mode:k,title:x.title,identity:x.id,...$?{holder:$.id,reviewedMode:!0}:{},...he?{conflict:he}:{}},
Fe=await zn(e,ai,Be);P(!1),Fe.error?M({message:Fe.error}):B(Fe.job?.id??Fe.requestId)}o(ge,"start");async function qe(){if(!ne||T)return n();if(ot(W))try{let he=await De(ai,{action:"cancel",requestId:W.
id,game:W.game});he?.ok?n():M({message:mw(he)})}catch(he){M({message:Je(he,"cancel download")})}}o(qe,"cancel");function Me(he){re(),d(he)}o(Me,"tab");function ze(he){re(),u(he)}o(ze,"change");function se(){
n(),oe?i(Y.id):$t(e,{id:Y.id,source:!0})}o(se,"finish");function be(){let he=s.find(Be=>Be.id===Y.id)??{...x,id:Y.id};O(he),le({build:he})}o(be,"build");let Ie=R?.message||W?.error?.error,Ee=/^(ssh:\/\/|[^/]+@)/.
test(p.trim()),$e=E&&w!==null&&w<100?"Importing "+w+"%":"Reading…";return a(ht,{open:!0,onOpenChange:he=>{he||n()},children:f(gt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:he=>{he.preventDefault(),t.opener?.focus?.()},children:[f(lt,{children:[a(ct,{children:X}),!J&&!T?f("div",{className:"cs-share-options",children:[f("button",{disabled:ne,
"aria-pressed":!c,onClick:()=>Me(!1),children:[a(G,{name:"github",size:16}),"GitHub"]}),f("button",{disabled:ne,"aria-pressed":c,onClick:()=>Me(!0),children:[a(G,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),f("div",{className:"cs-share-body",children:[T?z?a(cw,{game:T,approval:z}):null:J?a(lw,{answer:x,mode:k,result:Y}):x?a(aw,{answer:x,mode:k,setMode:v,edit:re,account:h,busy:ne}):c?E?null:
a(uw,{select:he=>le({selection:he})}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(G,{name:"link",size:15}),a("input",{"aria-l\
abel":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:he=>ze(he.target.value),onKeyDown:he=>{he.key==="Enter"&&p.trim()&&!E&&le()}}),p?a("button",{"aria-label":"\
Clear link",onClick:()=>ze(""),children:a(G,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(G,{name:"shield",size:15}),Ee?"SSH":h?"@"+h:"No GitHub account access"]}),
g?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(he=>f("button",{className:"dl-browse",onClick:()=>le({access:he}),children:[
"@",he]},he))})]}):null]}),E&&(c||T)?a("p",{role:"status",children:$e}):null,ce&&!ne?a("p",{role:"status",children:no(ce)}):null,Ie?a("p",{role:"alert",children:Ie}):null]}),f("div",{className:"cs-sha\
re-actions",children:[a("button",{disabled:ne&&!ot(W),onClick:qe,children:J?"Done":T?ne?"Close":"Not now":"Cancel"}),ne&&!T?a("button",{onClick:n,children:"Hide"}):null,T?a(sa,{icon:"tools",disabled:!z||
ne,onClick:()=>ge(),children:ne?"Building…":"Allow build"}):J?f("div",{className:"dl-buttons",children:[oe?null:f("button",{onClick:be,children:[a(G,{name:"tools",size:15}),"Build ROM"]}),a(sa,{icon:oe?
"play":"folder-opened",onClick:se,children:oe?"Play":"Open project"})]}):Z?a(sa,{icon:"refresh",onClick:()=>c?re():le(),children:c?"Choose again":"Preview again"}):x?a(sa,{icon:"cloud-download",disabled:fe||
ue||!x.modes[k]?.ok,onClick:()=>ge(),children:ne?no(W):Oe}):c?null:f("div",{className:"dl-buttons",children:[R?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>le({chooseAccount:!0}),children:"Use GitH\
ub account"}):null,a(sa,{icon:"arrow-right",disabled:E||!p.trim(),onClick:()=>le(),children:E?$e:"Preview"})]})]}),x?.conflict?a(nw,{conflict:x.conflict,mode:N?k:null,onChoose:ge,onClose:()=>S(!1)}):null]})})}
o(hw,"DownloadDialog");var RK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function MK(e,t,n){let r=t.expect?.baseline??{},s=e?ro(n,e):null;return!e||ot(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(MK,"changedSince");function PK(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(PK,"choiceTitle");function gw({ctx:e,jobs:t,games:n}){let r=Do(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?MK(i,s,t):!1;I(()=>{s&&l&&to(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(to(e,s.id),d==="keep_mine"||!p)return;let u=await zn(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&D.notify({kind:"error",message:u.error})},"choose");return a(ht,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&to(e,s.id)},"onOpenChange"),children:f(gt,{className:"cs-d\
l-choice",children:[a(lt,{children:a(ct,{children:PK(s?.expect)})}),a(zt,{children:RK.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(gw,"ChoiceDialog");async function Bc(e,t,n){let r=await zn(e,t,n);r.error&&D.notify({kind:"error",message:r.error})}o(Bc,"changeGame");var bw=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Bc(e,ai,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Bc(e,Sd,{updateId:n.id}),"update"),goBack:o(n=>Bc(e,gm,{id:n.id}),"goBack"),reinstall:o(
n=>Bc(e,Sd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function _K({job:e}){return f("article",{className:"cs-gcard",children:[a(xs,{disabled:!0,game:null,label:e.title,title:e.title}),f(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),no(e)]})})]})]})}o(_K,"Installin\
g");function TK({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>ro(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(ot).map(s=>`${n[s.
game]??s.title}: ${no(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(TK,"Announcer");function xw({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&ot(l)&&l.game!==s);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(_K,{job:l},l.id))]}):null,a(gw,{ctx:e,games:n,jobs:r}),a(TK,{games:n,jobs:r})]})}o(xw,"Downloaded");function IK({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(IK,"DeviceStrip");function yw({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Ou([e]),s=Sc(e,{hardwareOn:t,busy:ot(e.job)||wn(r[e.id]??e.deviceOp)});return[a(Ms,{disabled:!!s,
icon:"desktop-download",run:o(()=>oa(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Fu,{surface:"bar"},"dialog")]}o(yw,"InstallButton");function DK({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(DK,"DeviceChip");function OK({games:e,ops:t}){let n=e.map(r=>[r,Ac(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(OK,"FlashAnnouncer");function GK({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(GK,"NewGameCard");function LK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(U0,{ctx:e,path:t.data?.gamesDir},"folder"),[m,g]=K(null),[b,x]=K(null),y=bw(e,g),k=f(U,{onClick:o(R=>g({opener:R.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"\
cloud-download",size:14}),"Download"]},"download"),v=f(U,{onClick:c,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),E=[m?a(hw,{ctx:e,initial:m,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Fu,{surface:"shelf"},"flash"),a(Z0,{ctx:e},"delete"),a(OK,{games:u??[],ops:r.ops},"announce")],A=o(R=>a(V0,{ctx:e,game:R,job:ro(n,
R),changes:y,deviceOp:r.ops[R.id]??R.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:X0,onInstall:o(M=>oa(M,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},R.id),"card"),w=a(xw,{ctx:e,reviewing:b,cards:(u??
[]).filter(R=>R.section==="downloaded").map(A),games:u??[],jobs:n},"downloaded"),C=s?a(St,{children:s}):null;return s&&!u?.length?[a(Hl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:C}),a("div",{children:v})]},"err")]:u?u.length?[a(Hl,{title:"Your games",children:[a(DK,{hardwareOn:i,onSetUpDevice:d},"hw"),k,a("span",
{style:{display:"contents"},children:v},"new")]},"head"),C?a("div",{role:"alert",children:C},"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(R=>R.section!=="downloaded").map(A),a(GK,{onNewGame:c},"new")]})]},"mine"),w,h,...E]:[a(IK,{hardwareOn:i,onSetUpDevice:d},
"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(St,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[k,a(U,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(j0,{})]},"empty"),w,...E]:[a(Hl,{title:"Your games"},"head"),a(Xe,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(LK,"GamesPage");function ww({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=vc(e.ctx,e.viaProfile,e.games.
data?.games),s=Ou(e.games.data?.games);return $0(e.viaProfile),a(LK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{$n("games.coverReq\
uested",{game:i,prompt:Q0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(ww,"Games");var vw=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1e\
m;margin:0;
text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-a\
ctions{
align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 \
0
0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direct\
ion:column;
gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${ee};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:f\
lex;
flex-direction:column;font:12px ${ee};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-downl\
oad
.cs-share-game .cs-cart{width:132px;flex:none}.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-tit\
le
p{font-size:14px;color:var(--ui-text-primary);line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${ee};color:var(--ui-text-secondary)\
}
.cs-download .cs-share-title{flex:1;min-width:0}.cs-download .dl-origin,.cs-download .dl-plain,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons,.cs-download \
.dl-choice{
display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;margin:20px 0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${ee}}
.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button,.cs-download .dl-plain{color:var(--ui-accent);background:none;border:0;padding:0;font:600 12px/1 ${ee}}.cs-download .cs-share-review{\

position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-review code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.c\
s-download
.cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 12px/1.5 ${ee};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{
font:12px/1.3 ${ee};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:16px}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,va\
r(--ui-accent)
75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-s\
ize:24px}
.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${ee};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--u\
i-stroke-secondary)}
.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${ee};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-lin\
k-entry
h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-\
download
.dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-butto\
ns{
justify-content:center}.cs-download .dl-label{font:12px/1.5 ${ee}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;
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
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var kw={id:"games",label:"Games",Page:ww,css:[O0,vw,G0,D0],register:_0,listens:{"games.removed":L0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[kc],"emulator.barActions":[yw]}};async function Rc(e,t){let n=await e(mm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Rc,"readGameBuildStatus");function FK({game:e,open:t}){let n=Ne({queryKey:[H,"captures",e?.id??null],queryFn:o(()=>yt(um,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Ur,{children:Je(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Ur,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(FK,"Captures");function Mc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ct,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Er,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Mt(t)?null:a(Ms,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ct,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ct,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(G,{name:"screen-full",size:14})})})})]},"bar"),a(FK,{game:t,
open:p&&i},"caps")]}o(Mc,"EmulatorBar");function Pc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(U,{onClick:n,size:"sm",
variant:"default",children:[a(G,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Pc,"OverPlayer");var Aw=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function _c(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(_c,"rngOf");var ft=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Ot=32;function Sw(e){let t=Math.ceil(e.W/Ot)+1,n=Math.ceil((e.H+64)/Ot)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Ot)),d=Math.min(t-1,Math.floor((l.x+l.w)/Ot)),p=Math.max(0,Math.floor((l.y+64)/Ot)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Ot));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Sw,"indexColliders");function Lo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Ot)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Ot)),d=Math.max(0,Math.floor((n.y-8+64)/Ot)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Ot));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(Lo,"near");function Gt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Lo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Lo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)ft(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)ft(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Gt,"physStep");function Ew(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Lo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Lo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Ew,"solidAt");var Fo=2,Cw=1e3/60,zK=150,jK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function UK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Fo),Math.ceil((i.right-n.left)/Fo)])}return r}o(UK,"flatSpans");function Kw({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,k="",v="",
E="",A=null,w=null,C=null,R=0,M=null,N=null,S=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Fo}px`);let L=o(()=>{A!==null&&l(A),A=null,C=null},"pause"),P=o(V=>{if(A=null,g()||
S()){L();return}R+=Math.min(100,V-(C??V)),C=V;let q=0;for(;R>=Cw&&q<4;)y.step(),R-=Cw,q++;q&&y.render(),A=i(P)},"frame"),_=o(()=>{if(w=null,g())return;let V={width:e.offsetWidth,height:e.offsetHeight};
if(V.width<40||V.height<40){L();return}let q=Math.ceil(V.width/Fo),W=Math.ceil(V.height/Fo),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),$=UK(e,t),ae=JSON.stringify($),ce=Qa(e,u),ne=jK(ce.rgb);if(ce.
css!==E&&e.style.setProperty("--cs-at-bg",ce.css),E=ce.css,!y||y.W!==q||y.H!==W||k!==ae){let fe=y;if(y=n(s),y.build(q,W,{flat:$}),k=ae,t.style.width=`${q*Fo}px`,t.style.height=`${W*Fo}px`,y.attach(t,ne),
S())for(let Z=0;Z<90;Z++)y.step();fe&&Object.assign(y,{score:fe.score,coinsGot:fe.coinsGot}),(Y||fe?.arriving)&&(y.arrive(),y.arriving=Y),y.render()}else v!==ne&&(y.setPalette(ne),y.render());!!y.arriving!==
Y&&(Y&&y.arrive(),y.arriving=Y,y.render()),v=ne,!S()&&A===null&&(A=i(P))},"sync"),B=o((V,q=!y)=>{g()||w!==null||M||(q?M=p(()=>{M=null,_()}):w=c(_,V))},"schedule"),T=o(()=>{M?.(),M=null,w!==null&&d(w),
w=null},"cancelSync"),O=o(()=>{(g()||S())&&L(),!M&&(T(),B(0))},"motionChanged"),z=o(()=>{if(g())L(),e.style.removeProperty("--cs-at-bg"),E="",N?.(),N=null;else if(!N){let V=h("data-at-flat",()=>B(zK)),
q=x(()=>B(0));N=o(()=>{V(),q()},"unwatchPage")}T(),B(0,!0)},"visibilityChanged"),j=b(z);return m?.addEventListener("change",O),z(),()=>{L(),T(),N?.(),j(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),m?.removeEventListener("change",O)}}o(Kw,"runAttract");function Bw(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of WK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Bw,"buildSurfaces");function WK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Lo(e,e.sGrid,d))if(ft(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(WK,"standRuns");function qK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Lo(e,e.sGrid,c))if(ft(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(qK,"trimSpan");function jo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(jo,"surfaceAt");function fr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Gt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:jo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(fr,"simulate");function Rw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Gt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Rw,"trail");function $u(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Gt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:jo(e,r.x+10/2,r.y+28)}return null}o($u,"landsFrom");var Nw=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Mw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Nw)r(fr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Nw)r(fr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(fr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(fr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Mw,"edgesFor");function Ic(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Ic,"withoutMovers");function Pw(e){Ic(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Mw(e,t))})}o(Pw,"buildEdges");function _w(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Uo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,C)=>C.y-w.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((w,C)=>{if(w>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let R=C;R<C+3;R++)if(!t(R,w)||e.at(R,w)!==0||e.at(R,w-1)!==0||e.at(R,w-2)!==0||e.
at(R,w+1)!==0||R>0&&e.at(R-1,w)!==0&&R===C||e.at(R+1,w)!==0&&R===C+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let C of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(x(h+w,C)){b={r:h+w,c:C};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:k}=b;for(let w=k;w<k+3;w++)e.grid[y*e.cols+w]=5;let v={x:k*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let E=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Ot));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Ot));w++)for(let C=Math.max(0,Math.floor(v.x/Ot));C<=Math.min(E-1,Math.floor((v.x+v.w)/Ot));C++)e.oGrid[w*E+C].push(v);let A={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!qK(e,A)){i.add(u.id);continue}e.surfaces.push(A),Ic(e,()=>{for(let w of e.surfaces)(w===A||Math.abs(w.y-A.y)<160&&w.x1>A.x0-160&&w.x0<A.x1+160)&&e.edges.
set(w.id,Mw(e,w))}),l++}return l}o(_w,"connect");function Uo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Uo,"shortest");function Tw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Tw,"firstEdge");function Iw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ft({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ft({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let k of b){
let v={x:k.x,y:k.y,w:12,h:16};if(i(v)||c(v))return null;y.push(k)}for(let k of y)x&&(k.arc=x),e.coinSpots.push(k);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Ic(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(k=>k.mode==="jump"&&Math.abs(k.lx-k.tx)>=40&&e.surfaces[k.to].y<=x.y+4).sort(()=>t()-.5);for(let k of y){
let v=Rw(e,k.tx,x.y,k.lx);if(!v)continue;let E=[],A=null;for(let N of v)(!A||Math.hypot(N.x-A.x,N.y-A.y)>=30)&&(E.push({x:Math.round(N.x)-6,y:Math.round(N.y)-8}),A=N);let w=E.slice(1,-1).filter(N=>!i(
{x:N.x,y:N.y,w:12,h:16}));if(w.length<3)continue;let C=Math.floor((w.length-Math.min(4,w.length))/2),R={from:b,to:k.to,tx:k.tx,lx:k.lx,coins:[]},M=d(w.slice(C,C+Math.min(4,w.length)),R);if(M){R.coins=
M,e.arcs.push(R);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(x=>x.length);b++){let x=m[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(k=>k.from===b.id||k.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let k=0;k<x&&e.coinSpots.length<h;k++){let v=b.l+k*y,E=v+y,A=E-v>=90&&t()<.6?3:2,w=30,C=t()<.25?52:0,R=(A-1)*w,M=v+R/2+t()*Math.max(
0,E-v-R);d(Array.from({length:A},(N,S)=>({x:Math.round(M+(S-(A-1)/2)*w)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let E of e.surfaces)
b.x+6>=E.l-1&&b.x+6<=E.r+1&&E.y>=b.y+16&&(!y||E.y<y.y)&&(y=E);if(!y)return!1;let k={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ft(k,x))return!0;let v={...k,vy:-6.6};for(let E=0;E<90;E++){if(Gt(e,v,
!1),ft(v,x))return!0;if(v.vy===0&&E>2)break}return!1})}o(Iw,"placeCoins");function Dw(e,t,n,{flat:r=[]}={}){let s=_c(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((P,_)=>P<0||P>=i||_<0||_>=l?0:d[_*i+P],"at"),u=o((P,_,B)=>{P>=0&&P<i&&
_>=0&&_<l&&(d[_*i+P]=B)},"set"),h=o(P=>c+P*24,"cellY"),m=o((P,_)=>_>=1,"free"),g=l-2;for(let P=0;P<i;P++)u(P,g,1),u(P,g+1,2);let b=new Uint8Array(i),x=o((P,_)=>{for(let B=Math.max(0,P);B<=Math.min(i-1,
_);B++)b[B]=1},"claim"),y=o((P,_)=>{for(let B=P;B<=_;B++)if(B<2||B>i-3||b[B])return!1;return!0},"open"),k=[],v=o((P,_,B)=>{for(let T=1;T<=B;T++)u(P,g-T,6),u(P+1,g-T,6);k.push({c:P,dir:_,h:B,x:P*24,y:h(
g-B),timer:60+Math.floor(s()*300)}),x(P-1,P+2)},"pipe");for(let[P,_]of r)x(Math.floor(P/24)-1,Math.ceil(_/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(v(i-3,-1,2),x(i-5,i-1));
let P=Math.floor(i/26);for(let _=0;_<P*3&&k.length<2+P;_++){let B=4+Math.floor(s()*(i-8));y(B-1,B+2)&&v(B,s()<.5?-1:1,2)}}let E=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let _=0;_<P*6&&E.length<
P;_++){let T=3+Math.floor(s()*(i-6-2));if(y(T-2,T+2+1)){for(let O=T;O<T+2;O++)u(O,g,0),u(O,g+1,0);E.push({c0:T,c1:T+2-1}),x(T-2,T+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let _=0,B=0;_<P*6&&B<P;_++){
let T=2+Math.floor(s()*2),O=3+Math.floor(s()*(i-6-2*T));if(y(O-1,O+2*T)){for(let z=0;z<T;z++)for(let j=0;j<=z;j++)u(O+z,g-1-j,8),u(O+2*T-1-z,g-1-j,8);x(O-1,O+2*T),B++}}}if(l>=18){let P=Math.floor(i/30);
for(let _=0,B=0;_<P*8&&B<P;_++){let T=4+Math.floor(s()*Math.min(6,l/4)),O=4+Math.floor(s()*(i-9)),z=y(O-1,O+2);for(let j=1;j<=T+2&&z;j++)for(let V=O-1;V<=O+2;V++)(!m(V,g-j)||p(V,g-j)!==0)&&(z=!1);if(z){
for(let j=1;j<=T;j++)u(O,g-j,8),u(O+1,g-j,8);u(O-1,g-T,5),u(O+2,g-T,5),x(O-1,O+2),B++}}}let A=[],w=o((P,_,B=3)=>{for(let T=0;T<=B;T++)if(p(P,_+T)!==0&&T>0)return!1;return p(P,_)===0},"clear");{let P=[];
for(let _=g-3;_>=1;_-=3)P.push(_);P[P.length-1]>1&&P.push(1),P.forEach((_,B)=>{let T=B===P.length-1,O=(B%2?0:3)+Math.floor(s()*2),z="";for(;O<i;){let j=T?3+Math.floor(s()*3):3+Math.floor(s()*2),V=[];for(let ne=O;ne<
Math.min(i,O+j);ne++)V.push(ne);let q=o(ne=>p(ne,_-1)===0&&(_<2||p(ne,_-2)===0),"head"),W=V.filter(ne=>m(ne,_)&&p(ne,_)===0&&q(ne)&&w(ne,_,2)),Y=V.filter(ne=>m(ne,_)&&p(ne,_)===0&&q(ne)&&w(ne,_,2)),$=s();
(T||B===0)&&($=0);let ae=$<.52?"ledge":$<.84?"brick":"qline";ae===z&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(_>g-4||Y.length<3||Y.some(ne=>!m(ne,_+1)||p(ne,_+1)!==0))&&(ae="ledge"),(ae==="brick"||ae===
"qline")&&Y.length<3&&(ae="ledge");let ce=!1;if(ae==="ledge")for(let ne of W)u(ne,_,5),ce=!0;else if(ae==="brick"){for(let fe of Y)u(fe,_,3);let ne=Y[1+Math.floor(s()*(Y.length-2))];u(ne,_,4),ce=!0}else if(ae===
"island"){for(let ne of Y)u(ne,_,1),u(ne,_+1,2);ce=!0}else{for(let ne=0;ne<Y.length;ne+=2)u(Y[ne],_,4);ce=!0}ce&&(z=ae),O+=j+(ce?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let P of[1,-1]){
let _=Math.max(4,Math.floor(i/4)),B=[];for(let z=3;z<g-3;z++)for(let j=0;j<_;j++){let V=P>0?i-1-j:j;(p(V,z)===5||p(V,z)===3)&&p(V,z-1)===0&&p(V-P,z-1)===0&&m(V,z-1)&&B.push([V,z])}if(!B.length)continue;
let[T,O]=B[Math.floor(s()*B.length)];u(T,O-1,7),C.push({c:T,r:O-1,x:T*24,y:h(O-1),timer:100+Math.floor(s()*200),dir:-P})}let R=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(p(P,g)===1&&p(P,g-1)===0&&p(P+
1,g-1)===0){R={x:P*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let P of E){let _=g-3,B=P.c0*24-40,T=(P.c1+1)*24-8+48;for(let O=Math.floor(B/24)-1;O<=Math.ceil(T/24);O++)for(let z of[_,_-1])p(O,z)===
5&&u(O,z,0);for(let O=Math.floor(B/24)-2;O<=Math.ceil(T/24)+1;O++)for(let z of[_-2,_-3])(p(O,z)===3||p(O,z)===4)&&u(O,z,5)}let M=[],N=[];for(let P=0;P<l;P++){let _=0;for(;_<i;){let B=p(_,P);if(B===1||
B===2||B===3||B===6||B===7||B===8){let T=_;for(;T+1<i&&[1,2,3,6,7,8].includes(p(T+1,P));)T++;M.push({x:_*24,y:h(P),w:(T-_+1)*24,h:24,kind:"tile"}),_=T+1}else if(B===4){let T={c:_,r:P,x:_*24,y:h(P),active:!0,
bump:0,reset:0};A.push(T),M.push({x:T.x,y:T.y,w:24,h:24,kind:"block",ref:T}),_++}else if(B===5){let T=_;for(;T+1<i&&p(T+1,P)===5;)T++;N.push({x:_*24,y:h(P),w:(T-_+1)*24,h:8,kind:"ledge"}),_=T+1}else _++}}
let S=[];for(let P of E){let _=h(g-3);if(_<48)continue;let B=P.c0*24-40,T=(P.c1+1)*24-8,O={x:B,y:_,w:48,h:8,x0:B,x1:T,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(O),N.push(O)}let L={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:M,oneways:N,surfaces:[],edges:new Map,blocks:A,pipes:k,pits:E,movers:S,cannons:C,flag:R,rng:s,groundY:h(g)};Sw(L),Bw(L),Pw(L),L.steps=_w(L,m),Iw(L,s),L.decos=[];for(let P=0;P<
i;P++){if(p(P,g)!==1||p(P,g-1)!==0)continue;let _=s();_<.22?L.decos.push({type:"bush",x:P*24,y:L.groundY}):_<.36?L.decos.push({type:"flower",x:P*24+4,y:L.groundY,ph:Math.floor(s()*60)}):_<.42&&L.decos.
push({type:"tree",x:P*24,y:L.groundY})}return L}o(Dw,"buildLevel");var Ow={pickGoal(e){let t=this.L,n=this.girl,r=Uo(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=m&&x.y-m<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Gt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ft(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ft(l,x))&&!!jo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if($u(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if($u(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:jo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?jo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=fr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Uo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:jo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=fr(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Uo(t,c.id),e.pathsFrom=c.id);let h=Tw(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let x=fr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=fr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Gt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ft(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ft(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var $K=[-1,1],HK=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],YK={bug:[20,15],spiny:[20,14],blob:[18,13]},Gw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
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
"bug":l<.75?"spiny":"blob",d=YK[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Gt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Ew(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ft(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!ft(c,d)||Math.abs(c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};ft(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let s=!1;for(let i of this.bullets)i.x+=i.vx,ft(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of $K)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of HK)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Lw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Dc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Lw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Lw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var QK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Hu=QK.map(e=>[...e].reverse().join("")),VK=22,Oc=12,Gc=15,Yu=o(([e,t])=>[VK-1-e,t],"ngM"),Qu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Yu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Yu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Yu)},Fw=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],JK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Uw(){return Array.from({length:40},()=>Array(30).fill("."))}o(Uw,"ngGrid");function mr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(mr,"ngPut");function aa(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&mr(e,n+l,r+i,s[l])})}o(aa,"ngStamp");function Vu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;mr(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Vu,"ngLine");function la(e,t,n,r,s,i){
Vu(e,t,n,r,s,i),Vu(e,t+1,n,r+1,s,i)}o(la,"ngThick");var Lc=o(e=>e*Math.PI/180,"ngRad");function zw(e,t,n,r,s,i){let l=e+Math.sin(Lc(n))*s,c=t+Math.cos(Lc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Lc(
d))*i,ey:c+Math.cos(Lc(d))*i}}o(zw,"ngLimb");function Ww(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Ww,"ngOutline");function Fc(e,t,n=()=>!0){let r=Uw();t(r),Ww(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Fc,"n\
gLayer");var Wo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function jw(e){let t=Uw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(M=>{let[N,S]=e.legs[M];return{k:M,...zw(n+(M==="f"?1:-2),i,N,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(M=>M.ey)):-e.lift;i+=c;for(let M of l)M.ky+=c,M.ey+=c;let d=e.lean||0,p=i-2,u=p-Fw.length,h=u+1,m=n-Oc+d,g=u-Hu.length+1+(e.lag||0),b=o(M=>{let N=n+d+(M==="\
f"?Wo.dx:-Wo.dx),[S,L]=e.arms[M];return{sx:N,...zw(N,h+1,S,L,Wo.upper,Wo.fore)}},"arm"),x=o((M,N)=>{let S=Wo.thick?la:Vu,L=Wo.ink||"W";S(M,N.sx,h+1,N.kx,N.ky,L),S(M,N.kx,N.ky,N.ex,N.ey,L),Wo.hand&&mr(
M,N.ex,N.ey+1,"W")},"drawArm"),y=o((M,N,S)=>{let L=Math.round(N.ex),P=Math.round(N.ey)+1;for(let _=-1;_<=(S?2:1);_++)mr(M,L+_,P,"K");mr(M,L,P-1,"K"),mr(M,L+1,P-1,"K")},"shoe"),k=Hu.slice(Gc),v=k.map(M=>M.
slice(0,Oc-1)),E=k.map(M=>".".repeat(Oc-1)+M.slice(Oc-1));aa(t,v,m,g+Gc);let A=b("b");Fc(t,M=>x(M,A));let w=l[0];Fc(t,M=>{la(M,n-2,i,w.kx,w.ky,"W"),la(M,w.kx,w.ky,w.ex,w.ey,"W")}),y(t,w,!1),aa(t,JK[e.
skirt||"still"],n-6,p),aa(t,Fw,n-5+d,u);let C=l[1];if(Fc(t,M=>{la(M,n+1,i+1,C.kx,C.ky,"W"),la(M,C.kx,C.ky,C.ex,C.ey,"W")},(M,N,S)=>!(S==="K"&&N<i+1)),y(t,C,!0),aa(t,Hu.slice(0,Gc),m,g),aa(t,E,m,g+Gc),
e.blink)for(let[M,N]of Qu.open)mr(t,m+M,g+N,"W");if(e.eyes==="x"){for(let[M,N]of Qu.hurtW)mr(t,m+M,g+N,"W");for(let[M,N]of Qu.hurtK)mr(t,m+M,g+N,"K")}let R=b("f");return Fc(t,M=>x(M,R)),Ww(t),t.map(M=>M.
join(""))}o(jw,"ngDraw");var XK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function qw(){let e={};for(let[t,n]of Object.entries(XK))e[t]=Array.isArray(n)?n.
map(jw):jw(n);return e}o(qw,"ngFrames");var $w=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Hw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Yw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Ju=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Qw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Vw=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Xu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Jw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Xw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Zw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],ev=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],tv=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],nv=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],rv=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function br(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(br,"canvas");function gr(e,t){let n=br(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(gr,"sprite");function ZK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(ZK,"outlined");function hr(e,t){let n=gr(e,t);return[n,ov(n)]}o(hr,"pair");function ov(e){let t=br(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(ov,"flipped");var eN=qw();function sv(e){let t=Dc[e],n=o((i,l)=>{let c=i[0].length+2,d=gr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
ZK(d,t.girlLine),[d,ov(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(eN).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Xw.map(i=>hr(i,t.bug)),bugFlat:hr(Zw,t.bug),spiny:ev.map(i=>hr(i,t.spiny)),blob:tv.map(i=>hr(i,t.blob)),blobFlat:hr(nv,t.blob),bat:rv.map(i=>hr(i,t.bat)),bullet:hr(Hw,t.bullet),cannon:hr(
Qw,t.cannon),coin:$w.map(i=>gr(i,t.coin)),coinHud:gr(Vw,t.coin),wing:hr(Yw,t.wing),heart:gr(Xu,{K:t.hud[0],R:t.hud[2]}),heartOff:gr(Xu,{K:t.hud[0],R:t.hud[4]}),spark:Jw.map(i=>gr(i,{W:t.spark})),q:gr(
Ju,{K:t.block[3]}),qHi:gr(Ju,{K:t.block[2]})}}o(sv,"makeSprites");var tN={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},nN={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ca=new Map;function iv(e,t){return ca.has(e)||(ca.size>300&&ca.clear(),ca.set(e,t())),
ca.get(e)}o(iv,"remember");function zc(e,t){return iv(`t|${e}|${t}`,()=>{let n=br(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(tN[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(zc,"pixelText");function av(e,t){return iv(`s|${e}|${t}`,()=>{let n=br(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=nN[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(av,"smal\
lText");function lv(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=zc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=zc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=zc("DEMO PLAY",n.hud[3]),u=zc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(lv,"drawHud");var rN=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),oN=[[3,3],[20,3],[3,20],[20,20]],sN=[[4,4],[19,4],[4,19],[19,19]],iN=[0,0,1,2,3],aN=[-6,-2,2,6],lN=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],cv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Dc[e],this.spr=sv(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=br(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-
u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=br(n,r),i=s.getContext("2d");{let m=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(rN);for(let x=0;x<r;x++){let y=x/r*m,k=Math.min(
m-1,Math.floor(y)),v=y-k;for(let E=0;E<n;E++){let A=k;k<m-1&&v>.78&&(A=(E+x)%2===0?k+1:k),k<m-1&&v>.9&&(A=k+1-((E+x*3)%4===0?1:0));let w=(x*n+E)*4,C=b[A];g.data[w]=C[0],g.data[w+1]=C[1],g.data[w+2]=C[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let k=-9;k<=9;k++)for(let v=-9;v<=9;v++)v*v+k*k<=81&&(v+4)**2+(k-2)**2>40&&i.fillRect(x+v,y+k,1,1)}}this.stars=[];let l=[];if(t.stars){let m=Math.round(n*r/1500);for(let g=0;g<
m;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((m,g,b,x,y,k)=>{i.fillStyle=k;for(let v=0;v<n;v++){let E=Math.round(g+m*(.5+.5*Math.sin(v*b+y))+m*.35*Math.sin(v*x+y*2));i.fillRect(v,c-E,1,E)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let m=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:m,i.fillRect(
g.x,g.y,1,1)}let p=this.tiles=br(n,r),u=p.getContext("2d"),h=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(u,m.x,m.y);for(let m=0;m<
e.rows;m++)for(let g=0;g<e.cols;g++){let b=e.at(g,m),x=g*24,y=e.oy+m*24;b===1?this.drawGround(u,x,y,!h(e.at(g,m-1)),e.at(g-1,m)===0,e.at(g+1,m)===0):b===2?this.drawDirt(u,x,y,e.at(g-1,m)===0,e.at(g+1,
m)===0,m<e.gTop&&e.at(g,m+1)===0):b===3?this.drawBrick(u,x,y):b===5?this.drawLedge(u,x,y,e.at(g-1,m)!==5,e.at(g+1,m)!==5):b===8&&this.drawStone(u,x,y)}for(let m of e.pipes)this.drawPipe(u,m.x,m.y,m.h);
for(let m of e.cannons)this.drawCannon(u,m.x,m.y,m.dir);e.flag&&this.drawPole(u,e.flag);for(let m of e.decos)m.type==="bush"&&this.drawBush(u,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,p=d<48;e.fillStyle=p?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),p&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let p=0;p<24;p++){let u=Math.round(Math.sin(s*.12-p*.5)*1.5*(p/18));this.px(e,p<1?n.hud[0]:n.block[0],c+p,d+u,1,18-Math.floor(p/2)),this.px(e,n.hud[0],
c+p,d+u+18-Math.floor(p/2),1,1),this.px(e,n.hud[0],c+p,d+u-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[u,h]of oN)
this.px(e,n.block[3],c.x+u,d+h,1,1);let p=(s>>4)%6===0;e.drawImage(p?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[p,u]of sN)this.px(e,n.used[1],
c.x+p,d+u,2,2)}}for(let c of t.pits){let d=c.c0*24,p=(c.c1-c.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],d,u,p,this.H-u);for(let h=0;h<p;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,u,1,1);for(let h=0;h<
p;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,u+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=iN[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let p=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(p)-6),Math.round(l.y-10-22*Math.sin(p)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,p;this.arriving?p=d.cheer[s>>4&1]:l.stun>0?p=d.hurt:l.ground?l.cheerT>0?p=d.cheer[l.cheerT>>3&1]:l.landT>0?p=d.land:l.skidT>0&&l.vx!==0?p=d.skid:
l.vx!==0?p=d.run[Math.floor((l.dist||0)/3)%8]:p=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:p=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let u=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(p=d.jumpTop);let h=p[u>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(av(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of aN)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||lv(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,
r,s,i)},drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of lN)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,s.ledge[2],t+i,n+4,2,2)}};var da=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=_c(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Dw(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Uo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let i=s.x+s.vx;(i<s.x0||i>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(Gt(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let i=this.parts[s];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(da.prototype,Ow,Gw,cv);var dv={id:"platformer",css:[Aw],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Kw({host:e,canvasEl:r,
makeWorld:o(i=>new da(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var jc=[dv];var pv=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var uv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var fv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${ee};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vi\
sible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ye};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${Ye};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${Ye};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${ee};letter-spacing:\
.12em;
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ye};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${ee};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-tex\
t-primary);
font:700 22px/1 ${Ye};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${ee};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border\
:0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${Ye};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${ee};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(-\
-ui-stroke-secondary);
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var mv=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
cursor:pointer;font:700 18px/.9 ${Ye};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${ee};gap:7px;letter-spacing:.12em;\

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
display:inline-flex;font:400 11px/1 ${ee};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgr\
ound:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${ee};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${ee};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:\
var(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var hv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Uc="",Zu=new WeakMap,gv="hermretro-page-style";function cN(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[wc,mv,hv,fv,uv,...jc.flatMap(n=>n.css??[]),...e.flatMap(
t),pv].join("")}o(cN,"composeStyles");function bv(e){Uc=cN(e)}o(bv,"installPageStyles");function Wc(){return me(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Zu.get(e);if(!t){let n=e.
getElementById(gv);n||(n=e.createElement("style"),n.id=gv,e.head.appendChild(n)),t={count:0,node:n},Zu.set(e,t)}return t.node.textContent!==Uc&&(t.node.textContent=Uc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Zu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Uc}):null}o(Wc,"PageStyle");var xv=ye(!0),xr=ye(0),pa=ye({}),qc=ye({}),$s=new Map,$c=new Set,ef=o(e=>`side:${e}`,"sideSurface"),yv=o(e=>`${H}.emulator.${e}`,"sideKey");var Hc=o((e,t)=>qc.set({...qc.get(),[e]:t}),"wait");function Yc(e,t){if(!t||typeof D.openWorkspace!="function")return!1;let n=yv(t.id),r=ef(t.id),s=document.documentElement.dataset.shell==="portal";s?
Hc(t.id,!0):Kt(r);try{let i=D.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(G,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(pN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{$s.delete(t.id),Hc(t.id,!1),Zt(r)},"onClose")});return $s.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Hc(t.id,!1),Zt(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Yc,"openSideEmulator");function dN(e){let[t,n]=K(typeof ResizeObserver!=
"function");return I(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(dN,"useOnScreen");function pN({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=ef(r),l=de(Pt),c=de(xr),[d]=K(()=>typeof D.
paneVisibility=="function"?D.paneVisibility(n):xv),p=F(null),u=dN(p),h=de(d)!==!1&&u,m=!!de(qc)[r],g=l===i,b=g&&h&&!s;I(()=>{h&&(m||l===null)&&(Hc(r,!1),Kt(i))},[l,h,m]),I(()=>()=>Zt(i),[]);let x=Ne({
queryKey:[H,"gameBuildStatus","side",r],queryFn:o(()=>Rc(yt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=F({checking:b,tick:c}),k=x.data?.code==="NO_GAME";I(()=>Qo("game\
s.removed",$=>$?.id===r&&void x.refetch?.()),[r]),I(()=>{k&&!x.isError&&!x.isFetching&&$s.get(r)?.()},[k,x.isError,x.isFetching]),I(()=>{let $=y.current;y.current={checking:b,tick:c},b&&(!$.checking||
c!==$.tick)&&x.refetch?.({cancelRefetch:$.checking})},[b,c]);let v=s?po:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[E,A]=K(0),[w,C]=K(null),[R,M]=K(!1),N=de(pa)[r]??null,S=F(N?.seq??
0),[L,P]=K(null);I(()=>{let $=N?.seq??0;$!==S.current&&(S.current=$,C(null),A(ae=>ae+1))},[N?.seq]);let _=N?.note&&L!==N.seq?N.note:null,{player:B,opened:T}=_s({scope:"side",id:r,reload:E,game:x.data?.
game,queryFn:o(async()=>(await Ut(sn,{id:r},3e4)).data,"queryFn"),enabled:g}),O=F(null),z=F(null),j=x.isError?null:Ps(x.data?.game,B.data),V=!!(g&&j&&w!==j),q=g&&B.data?.url?`${T}:${B.data.url}`:null,
W=Nn({ctx:e,frameKey:q,frameRef:O,onAnnotate:o($=>Ql(e,v,$),"onAnnotate"),scopeRef:p,visible:g&&h}),Y=!!x.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Wc,{},"style"),...g?[a(Mc,{capturesOpen:R,ctx:e,focused:W.focused,game:v,hardwareOn:Y,onAsk:o(()=>Vl(e,v,W.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>M($=>!$),"onToggleCaptures"),player:B},"bar"),_?f("div",{className:"cs-side-note",role:"note",children:[a(G,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:_}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>P(N.seq),"onClick"),title:"Dismiss",type:"button",children:a(G,{name:"close",size:12})})]},"note"):
null,a(In,{game:v,onRefresh:o(()=>A($=>$+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(Dn,{ctx:e,frameKey:q,frameRef:O,game:v,player:B,ready:W.frame.ready,stageRef:z,visible:!0,over:a(
Pc,{game:v,onLater:o(()=>C(j),"onLater"),onReload:o(()=>A($=>$+1),"onReload"),rebuilt:V},"over")},"player")]:[a(Wr,{onBring:o(()=>Kt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(pN,"SideE\
mulator");function wv({ctx:e,game:t,canMovePlayer:n}){let r=typeof D.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(U,{onClick:o(()=>{n()&&Yc(e,t)&&document.documentElement.dataset.shell==="portal"&&ts("page",()=>D.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(wv,"SideEmulatorRow");function uN(e){let t=e?.name==="tool_call"?pn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ki||e.error)return null;let n=Rn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(uN,"presentedGame");function vv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
$c.has(p))return!1;$c.add(p);let u=pa.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return pa.set(
{...u,[t]:m}),$n("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),xr.set(xr.get()+1),i||mp()===t?!1:Yc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(vv,"presentGame");
var fN=Sn();function kv(e){let t=fN(e,()=>{$c.clear();for(let l of[...$s.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?pn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Ih.has(p))xr.set(xr.get()+1);else if(p===ki){let u=uN(c);u&&vv(e,u,{fromBuild:u.buildConversation===!0||Ei(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;xr.set(xr.get()+1);let p,u=s;try{p=(await Ut(Pa,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of m)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ei(b.sessionId)||Ei(b.conversationId);vv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(kv,"watchBuilds");function Av({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=He(qr);return[a(Mc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(In,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(Av,"Emulator");function Sv({shell:e}){let{player:t}=e;return a(Pc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(Sv,"EmulatorOverPlayer");var Ev=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function mN({shell:e,canMovePlayer:t}){return a(wv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(mN,"BelowPlayer");function hN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(hN,"EmulatorBadge");var Cv={id:"emulator",label:"Emulator",Page:Av,Badge:hN,pad:"flush",BelowPlayer:mN,OverPlayer:Sv,css:[Ev],register:kv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var fa={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},io=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function qo(e){if(!io(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(qo,"d\
uration");var ma=o(e=>io(e)?`$${e.toFixed(2)}`:"—","usd"),Et=o(e=>io(e)?e.toLocaleString("en-US"):"—","count");function Qc(e){return io(e)?e<1e4?Et(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Qc,"compact");function Lt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Lt,"batchTitle");var nf={gbdk:"GBDK",gbstudio:"GB Studio"},jn=o(e=>io(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:qo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ma},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:Et},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:Et},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:Et}],ua=o((e,t)=>io(e.of(t))?e.of(t):null,"reported"),tf=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Vc=o(e=>tf(e)===0,"isRanked");
function rf(e,t){let n=t.filter(r=>Vc(r)&&ua(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(rf,"best");function Kv(e,t,n){let r=Math.max(0,...n.map(i=>ua(e,i)??0)),s=ua(e,t);
return s===null||r===0?0:s/r}o(Kv,"share");function Nv(e,t,n){let r=o(s=>ua(t,s),"value");return[...e].sort((s,i)=>tf(s)-tf(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(Nv,"boardOrder");
var Bv=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:io(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Rv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>ua(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(Rv,"totals");var gN=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],Mv=o(e=>gN.map(({label:t,metric:n})=>({label:t,run:rf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Pv(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(io(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Pv,"toolRows");function of(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?fa.stopped:
`${t} of ${e.runs.length} finished`}}o(of,"batchState");function Jc({batch:e}){let{state:t,told:n}=of(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Jc,"BatchState");function sf({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ne({enabled:s,queryKey:[H,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Yf,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(sf,"useCover");function Xc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>pt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Xc,"run\
Labels");function Hs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=sf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Vt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?fa[r.state]:"No game"})}o(Hs,"RunCart");function Ys({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(en,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ys,"RunName");var Zc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:fa[e.state]??e.state}),"RunState");function ed({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=sf({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=pt(r.model);return a(
Vt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(ed,"StripCart");function _v({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=bs(),d=Lt(n),p=jn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(ed,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Jc,{batch:n})]})}o(_v,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=K(!1),[i,l]=K(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function td({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[i,l]=K(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask($f,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(ht,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(gt,{children:[a(lt,{children:a(ct,{children:`Delete ${i.title}?`})}),a(zt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(td,"useDeleteBatches");var bN=8;function Tv({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=K(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),m=td({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(k=>!x.includes(k))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;m.ask(u,x?Lt(x):`${u.length} batches`)},"askDelete"),b=d?[a(U,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>bN,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(_v,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),m.dialog]})}o(
Tv,"AllBatches");var xN=5,Iv=212,yN=40,wN=6,vN=o(e=>Math.max(0,Math.min(wN,Math.floor((e+yN)/Iv)-1)),"stacksThatFit");function kN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=bs(),l=Lt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,xN).map(c=>a(ed,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${jn(n)}, ${of(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Jc,{batch:n})]})]})}o(kN,"BatchStack");function Dv({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=K(5*Iv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Nt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,vN(l)).map(d=>a(kN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Dv,"BatchShelf");var af="benchmark",AN=2e4,SN=3e3,Ov=o(e=>Kt(af,e),"takePlayer"),ha=o(({onClick:e})=>f(U,{onClick:e,size:"sm",variant:"default",children:[a(G,{name:"play",size:14}),"Play"]}),"PlayButton");function Gv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=de(Pt)===af,[d,p]=K(0),[u,h]=K(null),m=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};I(()=>()=>Zt(af),[]);
let b=F(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=K({attempt:-1}),k=x.attempt===d?x:{isFetching:!0};I(()=>{let M=c;return M&&t.call(Zf,{store:n,batch:r.id,run:s.folder}).then(N=>({data:N?.
ok?N:{error:N?.error||"This game could not be played."}}),N=>({isError:!0,error:N})).then(N=>M&&y({attempt:d,...N})),()=>{M=!1}},[d,c]);let v=c&&k.data?.url?`${d}:${k.data.url}`:null,A=Nn({ctx:e,frameKey:v,
frameRef:m,visible:c}).frame.ready,w=o(()=>p(M=>M+1),"again"),C=F({heard:!1,wait:null});I(()=>{let M=C.current={heard:!1,wait:null},N=o(S=>{m.current&&S.source===m.current.contentWindow&&S.data?.cs===
_t.LISTENING&&(M.heard=!0)},"listen");return window.addEventListener("message",N),()=>{window.removeEventListener("message",N),clearTimeout(M.wait)}},[v]);let R=o(()=>{let M=C.current,N=o(()=>{M.heard||
h(v),M.heard=!1},"judge");clearTimeout(M.wait),M.heard?N():M.wait=setTimeout(N,SN)},"onLoad");return I(()=>{if(!v||A)return;let M=setTimeout(()=>h(v),AN);return()=>clearTimeout(M)},[v,A]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(In,{game:g,onRefresh:w,
player:k,refreshing:k.isFetching}),v&&u===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ha,{onClick:w})]})}):a(Dn,{ctx:e,frameKey:v,frameRef:m,game:g,onLoad:R,player:k,ready:A,visible:!0})]})}o(Gv,"PlayView");var EN=[1,2,3,4,5];function nd({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(nm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:EN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(nd,"Stars");var Lv=o(e=>e.stopPropagation(),"keep"),CN={key:"time",down:!1};function KN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Kv(e,t,n)*100)}%`}})})]})}o(KN,"Measure");function NN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(G,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(NN,"Head");function BN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Lv,role:"cell",children:!i&&r.result?a(nd,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Lv,role:"cell",children:r.game?.playable?a(ha,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(BN,"After");function Fv({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=CN,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=Wt.
find(v=>v.key===d.key),x=c?r:Nv(r,b,d.down),y=new Map(Wt.map(v=>[v.key,c?null:rf(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(NN,{onSort:o(v=>p({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((v,E)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:o(()=>u(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Vc(v)?E+1:""}),a("span",{role:"cell",children:a(Hs,{batch:n.id,label:s.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ys,{catalog:i,label:s.
get(v.folder),marks:l,run:v}),a(Zc,{run:v})]}),...Wt.map(A=>a(KN,{metric:A,off:!c&&!Vc(v),run:v,runs:r,top:y.get(A.key)===v},A.key)),a(BN,{batch:n,label:s.get(v.folder),onPlay:h,refresh:m,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}o(Fv,"Board");var zv="Other",jv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],RN=o(e=>jv.find(([,t])=>t.test(e))?.[0]??zv,"kindOf"),MN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Uv(e){let t=Pv(e);return[...jv.map(([n])=>n),zv].map(n=>({name:n,tools:t.
filter(r=>RN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>MN(n.tools.map(i=>i.counts[s])))}))}o(Uv,"toolKinds");var PN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function _N({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(G,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:PN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(_N,"kindRows");function Wv({runs:e,labels:t,open:n=[],onOpen:r}){let s=Uv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>_N({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Wv,"ToolTable");function TN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=Mv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Hs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(TN,"Verdicts");
function IN({batch:e,runs:t}){let n=Rv(t),r=e.effort?Dr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",qo(n.seconds)],["Cost",
ma(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(IN,"Asked");function qv({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:x,again:y}){let k=qt(
{call:t.call,store:n,reread:x}),v=td({target:t,store:n,reread:x,onDeleted:h}),E=k.busy||v.busy,A=k.problem||v.problem,w=r.state==="running",C=un(w),{runs:R}=r,M=R.filter(_=>!["waiting","running"].includes(
_.state)).length,N=w?R.map(_=>Bv(_,C)):R,S=o(async()=>{await k.ask(om,{batch:r.id}),b()},"stop"),L=o(async()=>{let _=await k.ask(Qf,{batch:r.id});_&&await Tn(e,_.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=o(async()=>{let _=await k.ask(Ma,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:B,model:T})=>({provider:B,model:T})),effort:r.effort,turns:r.turns});_?y.started(_.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Lt(
r)}),a("span",{className:"cs-bm-note",children:jn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(M+1,R.length)}\
 of ${R.length}`:r.state}),w?a(U,{disabled:E,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(U,{disabled:E,onClick:L,size:"sm",variant:"outline",children:"Export"}),w?null:a(U,{disabled:E,
onClick:o(()=>v.ask([r.id],Lt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(U,{disabled:E||y.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(IN,{batch:r,
runs:N})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,w?null:a(TN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Fv,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(_=>p(
{sort:_}),"onSort"),refresh:b,reread:x,running:w,runs:N,sort:c.sort,store:n,target:t}),w?null:a(Wv,{labels:s,onOpen:o(_=>p({open:_}),"onOpen"),open:c.open,runs:R}),v.dialog]})}o(qv,"BatchView");var DN="custom";function rd(e){let t=Ne({...qa(Ue(),[H,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==DN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(rd,"useCatalog");var Hv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Yv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function ON(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
Hv(l.map(c.of).filter(Yv))])),rating:Hv(i.map(c=>c.rating).filter(Yv))}})}o(ON,"modelRows");var GN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Qv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ne({queryKey:[H,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Hf,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=pe(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=pe(()=>ON(c??[]),[c]),p=pe(()=>Xc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Lt(m)}),a("span",{className:"cs-bm-note",children:jn(m)}),a("span",{className:"cs-bm-note",children:nf[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Wt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ys,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:nf[m.kind]},"kind")]})}),a("td",{children:`${Et(m.finished)} of ${Et(
m.runs)}`}),...Wt.map(g=>a("td",{className:GN(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Xe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Qv,"CompareVie\
w");var Vv=o((e,t)=>e.map((n,r)=>a(tn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Jv({items:e,running:t}){let n=sr(e);return n.flatMap((r,s)=>{let i=Fi(r,null),l=t&&
s===n.length-1;return[...Vv(i.intro,`i${r.key}`),i.entries.length||l?a($i,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Vv(i.outro,`o${r.key}`)]})}o(Jv,"SimpleChat");var LN=6,FN=600,zN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,lf=o(e=>e<10?`${e.toFixed(1)} s`:qo(e),"stepSeconds");function jN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(jN,"sentCode");function UN(e){let t=Rn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(UN,"returnedCode");function WN(e){let t=e.split(zN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(WN,"colored");function Xv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=K(!1),c=e.split(`
`,LN).join(`
`).slice(0,FN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?WN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Xv,"Clamped");var Zv=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),e1=vr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=K(null),h=p??{args:t,returned:n},m=jN(e,h.args),g=pe(()=>typeof h.returned=="string"&&h.returned?UN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(gs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${lf(d)}`}):null,g?a("span",{children:`returned ${Qc(r??n.length)} characters`}):null]}),a(Zv,
{label:"Sent",children:m?a(Xv,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Zv,{label:"Returned",children:a(Xv,{bad:l==="failed",code:g,more:b})}):null]})});var qN=[];function $N(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Ro,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(Ko,{assets:qN,named:!0,tool:e}),a(e1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o($N,"stepView");function HN(e){return a(Ro,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${lf(e.took)}`}):null]})},`call${e.number}`)}o(HN,"callView");function YN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>$N(s,n,r)):e.kind==="call"?HN(e):e.kind==="thought"||e.
kind==="assistant"?a(Ro,{at:e.at,since:n,children:a(nc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(YN,"itemView");function t1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>YN(s,i,n,r))})})}o(t1,"TechnicalChat");var QN=2e3,VN=200,JN=32e3,XN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function ZN(e){let{message:t,notLoaded:n}=ke(e);return n||e?.code===4007||XN.test(t.trim())}o(ZN,"ref\
used");function eB(e,t,n){let[r,s]=K([]),[i,l]=K(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:VN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),m=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(ZN(x)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(QN*2**m,JN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(eB,"useChatRows");var n1=[["s\
imple","Simple"],["technical","Technical"]],tB=n1.map(([e])=>e);function r1({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=eB(e,t,n),d=pe(()=>tr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=K("simple"),m=F(null),g=F(!0);return me(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:n1.map(([b,x],y)=>a("button",{...Di(tB,u,y,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Jv,{items:d,running:n}):a(t1,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(r1,"LiveChat");async function nB(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Ad,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(nB,"readStored");function o1({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=pe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ne({enabled:!!(r.result&&r.watch),queryKey:[H,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>nB(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=pe(()=>c?tr(c.messages,!1,null,!0,!0):null,[c]),p=Re(async u=>{let h=await s.current(Ad,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:pn(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(o1,"useStoredChat");function rB(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(rB,"clockAt");var oB=o(e=>Dt({name:e})[1],"words");function s1({target:e,store:t,batch:n,run:r}){let s=Ne({enabled:!!r.result,queryKey:[H,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(am,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(s1,"useTimeline");function i1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:rB(t.at)}),a("span",{children:oB(t.tool)}),t.calls>1?a("small",{children:`×${Et(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Et(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Et(e.more)} more`}):null]}):null}o(i1,"Timeline");var sB=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],a1=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Et(n)]),"byUse"),$o=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function cf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(cf,"List");function iB({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a($o,{label:"Time",value:qo(t)}),a($o,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ma(e.cost?.usd)}),a($o,{label:"Model calls",value:Et(e.calls)}),a($o,{label:"Tool calls",value:Et(e.tool_calls)}),a($o,{bad:e.tool_errors>0,label:"Mistakes",value:Et(e.tool_errors)}),a($o,
{label:"Builds",value:Et(e.builds)}),e.kind?a($o,{label:"Made with",value:Ep[e.kind]}):null]})}o(iB,"Facts");function l1({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Ue(),m=qt({call:e.call,store:t,reread:u}),g=s1({target:e,store:t,batch:n.id,run:r}),b=o1({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",k=x??r.live,v=un(y),E=o(
async()=>{await m.ask(Vf,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[H,"games"]}),p())},"keep"),A=x?x.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=a1(k?.tools),
C=a1(g?.errors),R=a(i1,{data:g}),M=[r.game?.playable?a(ha,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:m.busy||r.kept,onClick:E,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>Mn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Lt(n)} · ${jn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Hs,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Ys,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Zc,{run:r}),x?a(nd,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),M.length?a("div",{className:"cs-bm-bar",children:M}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),k?a(iB,{numbers:k,seconds:A}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(r1,{
fallback:R,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):R,f("aside",{className:"cs-bm-side",children:[k?a(cf,{label:"Tokens",rows:sB.map(([N,S])=>[N,Qc(k.tokens?.[S])])}):
null,w.length?a(cf,{label:"Tools",rows:w}):null,C.length?a(cf,{label:"Mistakes",rows:C}):null]})]})]})}o(l1,"RunView");var aB=600,lB=new Set(["STORE_CHANGED","FLAG_OFF"]),ga={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},c1=o(e=>Object.keys(ga).find(t=>ga[t].fields.includes(e)),"groupOf"),cB={prompt:null,text:"",models:[],
effort:"high"},df=new Map;function dB(e,t){let n=new Set,r=new Set,s={...cB,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,x=0,y=null,k=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(w=>w())},"show"),v=o(w=>{let C=JSON.stringify(s.models);for(let[R,{fields:M}]of Object.entries(ga))r.has(R)||(s={...s,...Object.fromEntries(M.filter(N=>N in w).
map(N=>[N,w[N]]))});g+=JSON.stringify(s.models)===C?0:1},"refresh");async function E(){if(u){h=!0;return}if(p||!c||!r.size)return;let w=[...r],C=Object.fromEntries(w.flatMap(N=>ga[N].fields.map(S=>[S,
s[S]]))),R=[];r.clear(),u=!0,h=!1;try{let N=await c(im,{store:e,...C});if(N?.ok){i=null,R=w.filter(L=>!ga[L].kept(N.setup,C));let S=g;v(Object.fromEntries(Object.entries(N.setup).filter(([L])=>!w.includes(
c1(L))))),b=g===S?b:Date.now()}else R=w,lB.has(N?.code)?(p=!0,d()):i=N?.error||"The benchmark could not be saved.";k()}catch{R=w}finally{u=!1,x=Date.now()}let M=r.size>0||h;R.forEach(N=>r.add(N)),M&&E()}
o(E,"send");let A=o(()=>{clearTimeout(y),y=setTimeout(()=>{E()},aB)},"later");return{get:o(()=>l,"get"),listen:o(w=>(n.add(w),()=>n.delete(w)),"listen"),change:o(w=>{m+="prompt"in w?1:0,Object.keys(w).
forEach(C=>r.add(c1(C))),s={...s,...w},k(),A()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(y),E()},"flush"),reach:o((w,C)=>{c=w,d=C},"reach"),answered:o((w,C)=>{p=!1,!u&&C>x&&(v(w),
k()),r.size&&A()},"answered")}}o(dB,"makeDraft");function d1(e,t){let n=JSON.stringify([e,t.store]);return df.has(n)||df.set(n,dB(t.store,t.setup)),df.get(n)}o(d1,"draftFor");function ba({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
G,{name:"check",size:13}):null},"tick"),r]})}o(ba,"MenuChoice");var pf="[role^=menuitem]";function od(){let[e,t]=K(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return I(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(pf))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(od,"usePop");var sd=o(e=>e.target.matches(pf)?Pl(e,e.currentTarget,pf):null,"menuKeys");function p1({effort:e,onChange:t}){let n=od(),r=Dr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(G,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:sd,role:"menu",children:Dr.map(([i,l])=>a(ba,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(p1,"EffortMenu");function u1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Bl(e),d=F(null),{providers:p}=t,u=pe(()=>Lr(p),[p]),h=pe(()=>new Set(n.map(g=>Fr(g.provider,g.model))),[n]),m=Rl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ml,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Ii(()=>{}):null,onStar:c,picked:o(g=>h.has(Fr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(u1,"ModelPanel");var pB=80;function id({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=od(),[g,b]=K(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,k=i||c;I(()=>{m.open||(b(null),h())},[m.open]);let v=o(async R=>{let M=m.opening(),N=await R;M()?N&&m.close():h()},"answered"),E=o((R,M)=>{v(p(R,M))},"save"),A=o(R=>{m.close(),d(R)},"\
choose"),w=o((R,M,N)=>f("button",{disabled:M,onClick:N,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),C=g===null?[n?w("Save changes",k||!r||!s,()=>E(
n.name,n.id)):null,w("Save as new",k||!r,()=>b("")),n?w("Delete",k,()=>{v(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:pB,onChange:o(
R=>b(R.target.value),"onChange"),onKeyDown:o(R=>{R.key==="Enter"&&g.trim()&&!k&&E(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(U,{disabled:k||!g.trim(),onClick:o(()=>E(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(G,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:sd,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(R=>a(ba,{disabled:k,on:R.id===n?.id,onClick:o(()=>A(R.id),"onClick"),children:R.name},R.id)),a(ba,{disabled:k,on:!n,onClick:o(()=>A(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(id,"SavedMenu");var f1=24,uB=6,h1=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(G,{name:"warning",size:12})}),"NotAvailable"),m1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function fB({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=pt(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(h1,{}):a(en,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}o(fB,"ModelChip");function g1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=qt({call:l,store:n.store,reread:c}),[m,g]=K(!1),b=F(null),[x,y]=K(null),k=n.lineups!==null&&n.asked>=s.alone,v=k?p.find(S=>x?S.id===x.id:m1(S.models,
u))??null:null;I(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let E=pe(()=>Lr(i.providers),[i.providers]),A=o(S=>{let L=u.filter(P=>P.provider!==S.provider||P.model!==S.model);(L.length<u.length||u.length<
f1)&&(y({id:v?.id??null}),r.change({models:L.length<u.length?L:[...u,S]}))},"toggle"),w=o(async(S,L)=>{let P=await h.ask(Xf,{id:L,name:S,models:u});return P&&(d({lineups:P.lineups}),y({id:P.lineup})),
!!P},"save"),C=o(async()=>{let S=await h.ask(Jf,{id:v.id});return S&&(d({lineups:S.lineups}),y({id:null})),!!S},"remove"),R=o(S=>{let L=p.find(P=>P.id===S);y({id:L?.id??null}),L&&r.change({models:L.models})},
"choose"),M=o(S=>E.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),N=o(S=>`${S.provider}:${S.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,uB).map(S=>a("i",{children:a(en,{className:"cs-bm-chip-mark",letters:M(S),slug:S.
provider})},N(S)))},"marks"):null,u.every(i.available)?null:a(h1,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(G,{name:"chevron-down",
size:12},"more")]},"pill"),a(ht,{open:m,onOpenChange:g,children:m?f(gt,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(lt,{children:a(ct,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(id,{busy:h.busy,changed:v?!m1(v.models,u):!0,chosen:v,items:p,off:!k,onChoose:R,onClosed:h.forget,onDelete:C,onSave:w,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(fB,{mark:M(S),missing:!i.available(S),onRemove:o(()=>A(S),"onRemove"),pair:S,provider:i.providers.find(L=>L.slug===S.provider)},N(S)))}),a(
u1,{catalog:i,ctx:e,full:u.length>=f1,models:u,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}o(g1,"ModelsBox");var mB=8e3;function b1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),x=await c.
ask(tm,{id:g,name:m,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(em,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(id,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:mB,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(b1,"PromptBox");function x1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ma,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(G,{name:"play",size:13}),"Run"]})}o(x1,"RunBox");function y1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=d1(t.key,n),c=de(l),d=rd(t),p=qt({call:t.call,reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(b1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
g1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(p1,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(x1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(y1,"Setup");function w1(){let e=_e(),t=xt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new En;if(_e()!==e)throw new Error(
"The connection changed.");return n?D.requestProfile(n,s,i):D.request(s,i)},"call")}}o(w1,"benchmarkTarget");var v1=2e3,ad="plugin.hermretro.benchmark";function k1({target:e,store:t,open:n}){let r=Ne({queryKey:[H,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(sm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?v1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ne({enabled:!!n,queryKey:[H,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(rm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?v1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");I(()=>typeof D.
onEvent=="function"?D.onEvent(ad,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(k1,"useWatch");var hB=o(()=>qn().replaceAll("-","").slice(0,16),"requestId");function gB({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=K(void 0),[d,p]=K(null),[u,h]=K(null),[m,g]=K(!1),[b,x]=K({}),y=F(
null),[k]=K(()=>Date.now()),v=rd(t),E=pe(()=>Lr(v.providers),[v.providers]),{history:A,batch:w,refresh:C}=k1({target:t,store:n.store,open:l?.batch??null}),R=A.data?.ok?A.data.batches:null,M=R?.find(Y=>Y.
state==="running")??null,N=!!R&&A.dataUpdatedAt>=k;I(()=>{l===void 0&&N&&c(M?{batch:M.id}:null)},[l,N,M]);let S=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,L=S&&l.run?S.runs.find(Y=>Y.folder===
l.run):null,P={catalog:v,marks:E,store:n.store,target:t},_=o(Y=>(y.current?.asked!==Y&&(y.current={asked:Y,request:hB()}),y.current.request),"requestFor"),B=o(Y=>{y.current=null,C(),c({batch:Y.id})},"\
started"),T=o(Y=>{c(null),h(Y)},"compare"),O=o(Y=>{c($=>$&&Y.includes($.batch)?null:$),p($=>$&&Y.includes($.batch)?null:$),h($=>$?.some(ae=>Y.includes(ae))?null:$)},"close"),z=o(Y=>{C(),O(Y)},"left");
I(()=>typeof D.onEvent=="function"?D.onEvent(ad,Y=>Y?.payload?.deleted&&O(Y.payload.batches??[Y.payload.batch])):void 0,[]),I(()=>{R&&!R.length&&g(!1)},[R]);let j=pe(()=>Xc(S?.runs??[],v),[S,v]),V=m?"\
All batches":"Benchmark",q=d&&S?.id===d.batch?S.runs.find(Y=>Y.folder===d.run):null,W=o(Y=>{Ov(()=>p(null)),p({batch:S.id,run:Y})},"onPlay");if(q)return a(Gv,{...P,back:L?j.get(L.folder):Lt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:q},`play ${q.folder}`);if(L)return a(l1,{...P,batch:S,label:j.get(L.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:W,refresh:C,reread:r,run:L},"run");
if(S)return a(qv,{...P,again:{off:!!M,requestFor:_,started:B},arranged:b.batch===S.id?b:{},back:V,batch:S,ctx:e.ctx,labels:j,onArrange:o(Y=>x($=>({...$.batch===S.id?$:{},...Y,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:W,onRun:o(Y=>c({batch:S.id,run:Y}),"onRun"),refresh:C,reread:r},"batch");if(u&&!l)return a(Qv,{...P,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){
let Y=w.data?.error||w.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${V}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(Xe,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&R?.length?a(Tv,{batches:R,onBack:o(()=>g(!1),"onBack"),onCompare:T,onDeleted:z,onOpen:o(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(kr,{id:"platformer"},"level"),i,a(y1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:N,
running:!!M,requestFor:_,started:B,refresh:C}},"setup"),R?.length?a(Dv,{batches:R,onAll:o(()=>g(!0),"onAll"),onOpen:o(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(gB,"Views");var uf=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function A1({shell:e}){let t=Ue(),n=w1(),r=[H,"benchmark",n.key],s=Ne({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(qf),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(I(()=>typeof D.onEvent=="function"?D.onEvent(ad,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return uf(a(gB,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?uf([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):uf([i,a(Xe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(A1,"Benchmark");var S1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var E1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${Ye};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var C1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var bB="96px",xB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",yB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",K1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${xB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${yB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${bB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var N1={id:"benchmark",label:"Benchmark",Page:A1,pad:"flush",css:[S1,K1,E1,C1],flag:"benchmark"};var ff=[M0,kw,Cv,N1];var B1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),R1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var wB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),vB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),M1=/^[a-z][a-z0-9-]*$/,kB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Qs=o(e=>typeof e=="function","isFunction");function AB(e,t=B1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!M1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Qs(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...P1(l,d,
wB,n,t,u).map(m=>({...m,owner:l.id}))),!Qs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!M1.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Qs(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...P1(m??{},g,vB,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!kB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Qs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Qs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(AB,"pageProblems");function P1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Qs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(P1,"describe");function SB(e,{events:t,slots:n}){let r=AB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(SB,"wirePages");var mf=SB(ff,{events:oi,slots:Vd});bv(ff);var _1=mf.pages,hf=o(e=>_1.find(t=>t.id===e)??null,"pageById");function T1(e,t=_1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(T1,"visiblePages");var EB=Sn();function I1(e){let t=EB(e);for(let n of mf.
registers)n(e);for(let{name:n,fn:r}of mf.listeners)t.add(oi.on(n,s=>{t.active()&&r(s,e)}))}o(I1,"startPages");var ld=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Ho=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],CB=["games","benchmark"],cd=Object.fromEntries(Ho.map(e=>[e.id,CB.includes(e.id)?"keep":"delete"])),yf=o(
e=>Ho.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ya(e){return e?.route?.connectionId||D.activeConnectionId?.()||"local"}o(ya,"connectionOf");function wf(){try{return D.
state.profile?.get?.()??null}catch{return null}}o(wf,"appProfile");var xa="resetDone",bf=["history","logs","games","benchmark","chats","settings","toolchain"],KB=6e5,xf=o(e=>Ho.find(t=>t.id===e)?.label??
e,"label");function D1(e,t={},n=Ho){let r={...e},s={};for(let{id:c}of Ho)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(D1,"settleChoices");function vf(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...bf.filter(t).map(n=>({id:n,label:xf(n)})),...t("profile")?[{id:"profile",label:xf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(vf,"resetSteps");
async function NB(e,t){if(typeof D.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await D.deleteProfile(e.route??Pe),Bm(
t,e.route)}o(NB,"deleteStudioProfile");async function gf(e,t,n={}){let r=await nn(e,Sm,{part:t,...n},KB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${xf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(gf,"backendPart");function O1(e){let t=We(e,xa);return t&&typeof t=="object"?t:null}o(O1,"pendingReset");function kf(e){Ae(
e,xa,null)}o(kf,"forgetReset");function BB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ya(t)}o(BB,"sameInstall");async function G1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=_e(),h=vf(t),m=new Set,g=o(()=>yf(d).filter(y=>!m.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,k]of h.entries()){p(y);try{if(k.id!=="update"&&!m.has("profile")){let v=await yn(i);if(v.length)throw new Error(zs(v,"reset hermretro"))}if(k.
id==="stop")await gf(s,"stop",{parts:h.map(v=>v.id).filter(v=>bf.includes(v))});else if(bf.includes(k.id))b.deleted+=await gf(s,k.id);else if(k.id==="profile")await NB(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Pe&&(b.ambient="default"),l&&await gf(l,"links");else if(l){let v=We(e,xn);if(v&&!BB(v,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let E=o(A=>Ae(e,xn,{at:Date.now(),error:A,connectionId:ya(l),profile:l.profile}),"mark");Ae(e,xa,b),b.update=await dc({install:l,resume:!!v,studio:x?null:i,busy:o(
()=>yn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>E(null),"installed"),refused:o(()=>Ae(e,xn,null),"refused"),remember:o(A=>{Ae(e,xn,null),Ae(e,Vr,{...A,
from:c}),Ae(e,xa,{...b,update:{kind:"updated",restart:A.restart}})},"remember")}),b.update.kind==="partial"&&E(b.update.error??null)}}catch(v){b.failed={step:k.label,error:String(v?.message??v)},b.deleted+=
v?.removed??0,v?.partly&&(m.add(k.id),b.kept=g());break}k.id!=="stop"&&k.id!=="update"&&(m.add(k.id),b.kept=g())}return b.update&&Ae(e,xa,b),b}o(G1,"runReset");var Af=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],F1="reset",dd=o(e=>e.typed.trim().toLowerCase()===F1,"typedReset");function RB(e,t){let n=t[e]??{},r=n.bytes>0?At(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(RB,"detail");function MB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[RB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Df,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Af,sizing:"equal",value:e.choices[n]})})]},n))})}o(MB,"Choose");function L1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Ho.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?At(r[i].bytes):
"")})]},i))})]})}o(L1,"Column");function PB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(L1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(L1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:F1})]}),a(Ka,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(PB,"Confirm");function _B({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(_B,"Steps");function TB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(TB,"versionLine");function IB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",At(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",TB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(IB,"Done");function DB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(MB,{reset:e});case"confirm":return a(PB,{reset:e});case"running":return a(_B,{
reset:e});default:return a(IB,{reset:e})}}o(DB,"body");function OB(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!dd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(OB,"footer");var GB={running:"Resetting hermretro",done:"hermretro is reset"};function pd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ht,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(gt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(lt,{children:a(
ct,{children:n?"The reset stopped":GB[e.phase]??"Factory reset hermretro"})}),DB(e),a(zt,{className:"cs-rst-foot",children:OB(e)})]})})}o(pd,"ResetDialog");var LB="No studio profile",FB="Not made by hermretro";async function Sf(e,t){let r=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).find(s=>et(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Sf,"profileOn");async function z1(e,t,n=[]){let s=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(et),
i=[...new Set([Pe,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Sf(l,e);if(c)try{let d=await nn(c,Rt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(z1,"\
statusOn");async function j1(e){let t;try{t=await nn(e,Ed,{},12e4)}catch(n){throw ke(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(j1,"readPlan");async function zB(){let e=ya({route:null}),t=wf(),n=await z1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Pe?s:await Sf(Pe,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await j1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let k=await z1(e,t,[Pe]);if(!k)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=k,d=s,p=await j1(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Sf(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await nn(g,Ed,{},12e4).then(k=>!!k?.ok,()=>!1):!1,x=c?null:u?FB:LB,y=!!h?.linked||h?.profile===
Pe;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof D.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(zB,"readContext");
function ud(e){let t=Ue(),[n,r]=K(()=>{let k=O1(e);return k?{phase:"done",summary:k}:{phase:"closed"}}),[s,i]=K(cd),[l,c]=K(!1),[d,p]=K(""),u=n.context??null,h=yf(u?.parts),m=D1(s,u?.locked,h);I(()=>{
if(n.phase!=="loading")return;let k=!0;return zB().then(v=>k&&r({phase:"choose",context:v}),v=>k&&r({phase:"failed",error:String(v?.message??v)})),()=>{k=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let k=n.summary?.install;k&&nn(k,Rt,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(E=>({...E,version:v.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let k=vf(m.choices);r(E=>({...E,phase:"running",steps:k,step:0})),ln(!0);let v;try{v=await G1({ctx:e,choices:m.choices,...u,onStep:o(E=>r(A=>({...A,step:E})),"onStep")})}finally{ln(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:ho})}r(E=>({...E,phase:"done",summary:v}))},"run"),x=o(()=>{n.phase!=="running"&&(kf(e),i(cd),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let k=n.summary?.
here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(k&&ya({route:null})!==k||v&&wf()!==v)throw new Error("Hermes is on another connection now.");await D.restartGateway()!==!1&&(kf(e),await cc())}catch(k){
D.notify({kind:"error",message:`The gateway did not restart: ${String(k?.message??k)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((k,v)=>{p(""),i(E=>({...E,[k]:v}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(cd).map(k=>[k,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(k=>({...k,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(k=>({...k,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof D.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(ud,"useReset");function U1({ctx:e}){let t=ud(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:ld}),a(Nu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Mf,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(pd,{reset:t})]})}o(U1,"SettingsPage");var W1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var q1={hermes:W1};var H1="background",fd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],$1=ye(null);function jB(e){let t=We(e,H1);return fd.some(n=>n.id===t)?t:fd[0].id}o(jB,"storedLook");function md(e){
let t=de($1)??jB(e),n=Re(r=>{e.storage.set(H1,r),$1.set(r)},[]);return[t,n]}o(md,"useLook");var hd=new Map(jc.map(e=>[e.id,e]));function UB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.nodeType===1&&(m.matches?.(l)||m.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(UB,"browserEnv");function Y1({background:e,shown:t}){let n=F(null);return me(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:UB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(Y1,"BackgroundSlot");var WB=1230;function Q1({id:e}){let t=F(null),[n,r]=K(0);return me(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/WB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Y1,{background:hd.get(e),shown:!0})})})}o(Q1,"BackgroundPreview");function V1({ctx:e}){let[t]=md(e),[n,r]=K(Ud),s=t==="blank"?null:n,[i,l]=K([]);me(
()=>{let d=o(()=>r(Ud()),"update");return d(),oh(d)},[]),s&&!hd.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&hd.has(s)&&!i.includes(s)?[...i,
s]:i;return me(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Y1,{background:hd.get(d),shown:d===s},d))}o(V1,"BackgroundLayer");function J1({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(G,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(J1,"SettingsButton");var X1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Z1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=X1[n]??X1.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(G,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(Z1,"UpdateChip");function Ef({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let d=s.open?null:t.page,p=F(null);return I(()=>{let u=p.current?.querySelector("[aria-current\
]")?.getBoundingClientRect(),h=p.current?.getBoundingClientRect();u&&u.left<h.left?p.current.scrollLeft-=h.left-u.left:u&&u.right>h.right&&(p.current.scrollLeft+=u.right-h.right)},[d]),f("header",{className:"\
cs-top",children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("spa\
n",{children:"retro"})]}),l?a(Ct,{label:`Showing the "${l}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"\
cs-top-profile",children:[a(G,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:h,Badge:m})=>f("button",{"aria-current":d===
u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onClick"),type:"button",children:[h,m?a(m,{nav:t}):null]},u))}),f("div",{className:"cs-top-end",children:[i,!i&&a("b\
utton",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f("span",{children:[a(G,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio con\
nection"})]})}),!i&&c?a(Z1,{update:c}):null,!i&&a(J1,{onToggle:s.toggle,open:s.open})]})]})}o(Ef,"StudioNav");function ek({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Xe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Xe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(St,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ke(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ke(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(St,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(U,{onClick:o(()=>D.navigate(Xo),"onClic\
k"),size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Ib,{command:Ff})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(ek,"NotRunning");var qB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function wa({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(wa,"row");function vt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...wa({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(vt,"choiceR\
ow");function va({on:e,set:t,...n}){return vt({...n,choices:qB,current:e,choose:t})}o(va,"toggleRow");function st({run:e,...t}){return{...wa(t),open:e??null}}o(st,"actionRow");function ao({screen:e,...t}){
return{...wa(t),screen:e}}o(ao,"screenRow");function vn(e){return wa(e)}o(vn,"infoRow");function Vs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?vt(
{...c,choices:s,current:i,choose:l}):{};return{...wa(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Vs,"itemRow");function kn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Ue(),d=i?.[t],p=o(async u=>{let h=await De(km,{key:t,value:u}).catch(m=>({ok:!1,error:Je(m,"change this sett\
ing")}));if(!h?.ok){D.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:Kn})},"set");return r?
va({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?vn({id:t,label:n,gap:s}):va({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(kn,"useHermesSetting");function $B(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o($B,"shown");function HB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Gs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(HB,"action");function YB({studio:e}){let t=kn({studio:e,setting:"hardware_enabled",label:Ls.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>st({id:s.id,label:Ls[s.id],...$B(s),run:HB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(YB,"useSetupRows");var tk={
title:"Set up",useRows:YB};function QB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[kn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),ao({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:tk})]}}o(QB,"useChromaticRows");var nk={id:"chromatic",label:"Chromatic",useRows:QB};function VB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Nl(e),l=r.flatMap(c=>c.models.map(d=>Vs({id:`${c.slug}:${d}`,label:Cs(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(VB,"useModelRows");var rk={title:"Model",useRows:VB};var JB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function XB(e){let t=Or(e)?[]:Gr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Es("")},...t]}o(XB,"efforts");function ZB({ctx:e,studio:t}){
let[n,r]=fh(),s=Nl(e),i=kn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[vt({id:"start",label:"Start with",choices:JB,current:n,choose:r}),ao({id:"mod\
el",label:"Model",value:s.pick.model?Cs(s.pick.model):"",screen:rk}),s.effortOpen?vt({id:"effort",label:"Effort",choices:XB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):vn({id:"effor\
t",label:"Effort"}),s.fastOffered&&va({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(ZB,"useGameRows");var ok={id:"game",label:"Game",useRows:ZB};function e2({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[kn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),kn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(e2,"useLabsRows");var sk={id:"labs",label:"Labs",useRows:e2};function t2({ctx:e}){let[t,n]=md(e);return{rows:[vt({id:"background",label:"Background",choices:fd,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(Q1,{id:t},t)})}}o(t2,"useLookRows");var ik={id:"look",label:"Look",useRows:t2};var n2=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],r2=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],o2=Hr.map(e=>({id:e,label:Jl(e)}));async function s2(e){let t=await yt(Em).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){D.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Tn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(s2,"openSkinsFolder");function i2({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(i2,"SkinArt");function a2({ctx:e,studio:t}){let[n,r]=Xl(e),s=Ne({queryKey:[H,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(sn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Pr(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[vt({id:"view",label:"View",choices:n2,current:n.view,choose:o(d=>r({view:d}),"choose")}),vt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),vt({id:"scale",label:"Scale",choices:o2,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),vt({id:"panel",label:"Playtest panel",choices:r2,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),st({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{s2(e)},"run")})],beside:a(i2,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(a2,"usePlayerRows");var ak={id:"player",label:"Player",useRows:a2};function Js({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=F(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Js,"OptionsDialog");function lk({request:e,ready:t}){let[n,r]=K("");return I(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(lk,"useImageProvider");function Xs(e){I(()=>{e&&D.notify({kind:"error",message:e})},[e])}o(Xs,"useNotifyError");var gd=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function l2(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>D.navigate(Ba),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(rn(t))return st({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=gd.find(d=>d.id===n.routes[t.id])??gd[0];return Vs(
{...l,value:c.label,verb:c.label,choose:c===gd[0]?s:i,choices:gd,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?st({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?st({...l,value:"Sign in",run:i}):st(l)}o(l2,"otherRow");function c2({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:xc(l)}));return[vn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),vt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(c2,"chosenRows");function d2({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Js,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(bc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(d2,"KeyDialog");function p2(){let e=Xr({checks:!1}),[t,n]=K({}),r=F(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=yc(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(u=>u.id===l.adding),d={routes:t,route:o((u,h)=>n(m=>({...m,[u]:h})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(Xs(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?st({id:"refresh",label:"Refresh",run:l.busy?null:i?l.reload:e.refresh}):vn({id:"finding",label:"Finding image providers…"})]};let p=l.others.sort((u,h)=>Number(rn(h))-Number(
rn(u)));return{rows:[...c2(l),...p.map((u,h)=>l2(l,u,{...d,gap:h===0&&!!l.chosen}))],dialog:c&&r.current&&a(d2,{image:l,held:r.current,row:c})}}o(p2,"useImagesRows");var ck={title:"Images",useRows:p2};function u2(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Vs({id:t.provider,label:t.label,value:r?`Added · ${gu(n)}`:gu(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(u2,"providerRow");function f2(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return vt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(f2,"\
modelRow");function m2(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&st({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),st({id:"import",label:Us(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&st({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(m2,"act\
ionRows");function h2({ctx:e,back:t}){let n=Xr({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=fc({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return Xs(n.error||i.error),i.inventory?{rows:[],below:f("div",{children:[a("style",{children:_o}),a(hc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>u2(i,l)),
i.opts.length>0&&f2(i),...m2(i)]}:{rows:[n.error||i.error?st({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):vn({id:"finding",label:"Finding providers…"})]}}o(h2,"useProvidersRo\
ws");var dk={title:"Providers",useRows:h2};var g2=["loading","choose","confirm"];function b2({reset:e}){let t=o(()=>dd(e)&&e.run(),"go");return a(Js,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!dd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(b2,"TypeReset");
function x2({studio:e,back:t}){let{reset:n}=e,r=F(n),s=F(!1);return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>g2.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>vt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Af,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),st({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),st({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(b2,{reset:n})}}o(x2,"useResetRows");var pk={title:"Reset",useRows:x2};function y2({removal:e}){return a(Js,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Cu})})}o(y2,"RemoveDialog");function w2({studio:e}){let t=Xr({checks:!1}),n=F(null),r=Ku({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=lk({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Xs(
t.error),{rows:[kn({studio:e,setting:"auto_update",label:"Auto update"}),vn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&ao({id:"providers",label:"Model providers",gap:!0,screen:dk}),
l&&ao({id:"images",label:"Image generation",value:c,screen:ck}),st({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Qr(s)&&st({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&st({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),ao({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:pk})],dialog:r.state==="confirm"&&a(y2,{removal:r})}}o(w2,"useStudioRows");var uk={id:"studio",label:"Studio",
useRows:w2};var fk=[ok,ak,ik,nk,uk,sk];var v2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function hk(e,t=!1,n=!1){return v2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(hk,"footHints");function k2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(k2,"Value");var mk=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function gk({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=F(
null);return me(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:mk(["Enter"," "]),onKeyUp:c===
t?void 0:mk([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(k2,{row:l})]},l.id)])})}o(gk,"OptionRows");var bd=-1;function A2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(A2,"nextTab");function S2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:x,beside:y,below:k,dialog:v,start:E=0}=e.useRows({ctx:t,studio:n,back:u}),A=x.filter(Boolean).map((S,L)=>{let P=S.screen?()=>h(S.screen):S.open,_=S.change&&
(B=>{R(L),S.change(B)});return{...S,change:_,open:P&&(()=>{R(L),P(),m()})}}),w=p?s:s==null?E:Math.max(0,A.findIndex(S=>S.id===s)),C=A[w],R=o(S=>{i(p?S:A[S]?.id),c(!0)},"point"),M=o(S=>Math.max(p?bd:0,
Math.min(A.length-1,w+S)),"next"),N=o(S=>M(S)!==w&&R(M(S)),"move");return d.current=(S,L)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")N(-1);else if(S==="ArrowDown")N(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let P=S==="ArrowLeft"?-1:1;w===bd?p(P):C?.change?.(P)}else if(S==="Enter"&&L)(C?.pick??C?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(gk,{at:l?w:null,onHover:o((S,L)=>{R(S),g(L)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:R,rows:A}),y&&a("div",{className:"cs-opt-aside",children:y}),k]}),a("div",{className:"cs-opt-foot",children:hk(A,!!p,!l).map(([S,L])=>f("span",{children:[a("kbd",{children:S}),
L]},L))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:v},"dialog")]}o(S2,"OptionsBody");function E2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(E2,"Title");function bk({ctx:e,studio:t,
onClose:n,tabs:r=fk}){let[s,i]=K(r[0].id),[l,c]=K(0),[{screens:d,lit:p},u]=K({screens:[],lit:!1}),h=F(null),m=F(null),g=F(!1),b=F(!1),x=F(null),y=r.find(N=>N.id===s),k=d.at(-1);I(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let v=o((N,S)=>{i(N),c(S),E(!1)},"pick"),E=o(N=>u(S=>({...S,lit:N})),"setLit"),A=o(N=>u(S=>({...S,screens:N(S.screens)})),"setScreens"),w=o(N=>{let S=!g.current;u(L=>{let P=N(
L.screens);return P===L.screens?L:{screens:P,lit:S}})},"turn"),C=o(N=>{v(N,bd),h.current?.focus?.({preventScroll:!0})},"switchTab"),R=k?{at:k.at,onBack:o(()=>w(N=>N.at(-1)?.key===k.key?N.slice(0,-1):N),
"onBack"),setAt:o(N=>A(S=>[...S.slice(0,-1),{...S.at(-1),at:N}]),"setAt"),view:k}:{at:l,onBack:n,onTab:o(N=>C(A2(r,s,N)),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(N=>{g.current=N.detail>0},"onClickCapture"),onFocus:o(N=>{x.current=b.current?N.target:null},"onFocus"),onKeyDown:o(N=>{g.current=!1,b.current=
!1,!(N.metaKey||N.ctrlKey||N.altKey||N.shiftKey)&&m.current?.(N.key,N.target===N.currentTarget)&&(E(!0),N.preventDefault(),N.stopPropagation(),N.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(E2,{screens:d}),a(S2,{...R,bar:k?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===bd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(N=>a("button",{"aria-selected":N.id===s,onClick:o(()=>v(N.id,0),"onClick"),role:"tab",type:"button",children:N.label},N.id))}),ctx:e,
keys:m,lit:p,onHover:o(N=>{let S=h.current?.querySelector("button:focus");S&&!N.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(N=>{let S=N.ownerDocument.activeElement;S===x.current&&
N.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(N=>w(S=>[...S,{...N,at:null,key:Symbol(N.title)}]),"onOpen"),setLit:E,
studio:t},k?d.map(N=>N.title).join("/"):s)]})})}o(bk,"OptionsMenu");function C2(e,t){let n=We(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(C2,"storedTab");function K2({page:e,shell:t}){let[n,r]=K(()=>C2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Ae(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(K2,"TabbedPage");function Cf({page:e,shell:t}){return Array.isArray(e.tabs)?a(K2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Cf,"PageView");var N2=ye(null),yd="emulatorGame";function xk(e){let t=We(e,yd);return typeof t=="string"&&t?t:null}o(xk,"pickedGame");function yk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=F(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return me(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(yk,"useMountedGame");function ka(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(ka,"playerBackend");var xd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function wk({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Ue(),l=F(null),c=F(!1),d=F(null),p=_e(),u=bt().selection,h=ka(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&Cn(p,h.route,m),x=g||e==="checking",y=l.current,k=y&&Cn(y.owner,y.route,y.revision),
v=k&&y.key===h.key,E=v||k&&y.owner===p&&y.connection===h.connection&&!!y.route!=!!h.route,A=k&&(x&&y.owner===p||(u?.route?v:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
w=b?{...h,owner:p,revision:m,frameKey:E?y.frameKey:JSON.stringify([h.key,m]),token:v?y.token:{}}:(x||e==="failed")&&A?y:null,C=b;me(()=>(l.current=w,c.current=C,()=>{c.current=!1}),[w,C]);let R=de(Pt),
M=R==="page",N=F(null),S=de(s?.mountedGame??N2),L=!C&&!!(w&&M&&N.current),P=!C&&!!(w&&r==="build"&&s&&(S||d.current===s));me(()=>{d.current=P?s:null},[P,s]);let _=o(()=>!!(w&&p===_e()&&l.current?.token===
w.token&&Cn(w.owner,w.route,w.revision)),"stillCurrent"),B=o(()=>ka(p,bt().selection).key===w.key,"onServingBackend"),T=F(null);me(()=>{T.current=()=>c.current&&_()&&t()&&B()});let O=w?.token,z=Re(()=>!!(O&&
p===_e()&&O===l.current?.token&&T.current?.()),[p,O]),j=o(()=>{if(!_()||!xd(w,l.current))return!1;let W=D.state.focusedSessionId.get()??null,Y=i.getQueryData([...Kn,W,p.profile,p.connectionId]);return Y?.
routeVisit!==p.stamp||xd(w,ka(p,Y.doctorTarget))},"metadataCurrent");return{liveOwner:R,pageLive:M,frameRef:N,buildFrame:S,retainingEmulator:L,retainingBuild:P,canUseBackend:z,actionsReady:C,canMovePlayer:o(
()=>j()&&xd(w,ka(p,bt().selection)),"canMovePlayer"),readMetadata:o((W,Y)=>pi(W,j,()=>Y(($,ae)=>{let ce=ka(p,bt().selection),ne=xd(w,ce)?ce.route:w.route;return ne?D.requestProfile(ne,$,ae):D.request(
$,ae)})),"readMetadata"),canHandoff:!!(w&&h.key===w.key),playerTarget:w?.frameKey??"null",gamesProfile:w?.viaProfile??null,metadataScope:w?.key??null}}o(wk,"usePlayerContinuity");function vk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[H,"games",r,s],d=JSON.stringify(c),[p,u]=K(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(A=>({enabled:e&&A,refetchInterval:A?3e4:!1,refetchOnWindowFocus:A,staleTime:2e3,retry:!1}),"rules"),m=Ne({...h(t),queryKey:[...c,"catalog"],queryFn:o(A=>i(A,w=>_d(w,{catalog:!0})),"query\
Fn")}),g=Ne({...h(n&&!t),queryKey:c,queryFn:o(A=>i(A,_d),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??m.data)?.demo,k={...po,...y&&typeof y=="object"?y:{},id:kt},v=p?.scope===d&&p.id===l?m.data?.games.find(A=>A.id===l):null;return{games:g,demo:k,gameList:x,shelf:t?b:g,catalogPick:v,seedPlay:o(
A=>u({id:A,scope:d}),"seedPlay")}}o(vk,"useGamesShelf");function kk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Ue();I(()=>Qo("games.removed",l=>{let c={queryKey:[H,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[H,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(kk,"useRemovedGames");function Ak(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Ak,"shrinkFrame");function Sk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=K(null),p=F(null),u=F(new Set),h=Ue();return me(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,x=o(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async v=>{
if(!x(v))return;let E=await i(),A=x(v)?await Ak(E):"";if(x(v)){if(!A){m.attempts+=1,k();return}u.current.add(r);try{await yt(ym,{id:r,png:A}),h.invalidateQueries({queryKey:[H,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",ke(w).message)}}},"capture"),k=o(()=>{let v=++g;b?.(),x(v)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(v)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",k),k(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",k)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
Sk,"useTitleScreen");function Ek({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:m,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:k,retainingEmulator:v,running:E}){let A=g==="emulator",[w,C]=K(()=>({id:xk(s),reload:0})),[R,M]=K(!1),[N,S]=K(null),[L,P]=K(!1),_=!!(w.id&&w.id!==kt),B=e&&_,T=Ne({queryKey:[
H,"gameBuildStatus",c,w.id,h],queryFn:o(Ee=>y(Ee,$e=>Rc($e,w.id)),"queryFn"),enabled:B,refetchInterval:B&&A&&b?5e3:!1,refetchOnWindowFocus:A&&b,retry:!1}),O=T.data?.game,{games:z,shelf:j,demo:V,gameList:q,
catalogPick:W,seedPlay:Y}=vk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:w.id});kk({emulator:v?w.id:null,inline:k?
t:null,refetchBuild:T.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let $=j.isError?Je(j.error,"list your games"):null,ae=q.find(Ee=>Ee.id===w.id),ce=T.data?.code==="NO_GAME"&&!T.isFetching&&!T.
isError,ne=_&&(E||v)&&ce,fe=ne||w.id===kt||!w.id?V:O?{...W??ae,...O}:W??ae??null,Z=yk({frameRef:b?i:null,target:x,profile:c,selection:w,game:fe}),Q=Z?null:T.isError?Je(T.error,"read the game build"):$;
I(()=>{ne&&(C(Ee=>({id:null,reload:Ee.reload})),Ae(s,yd,null))},[ne,w.id]),I(()=>{A&&Z&&M(!0)},[A,Z?.id]),I(()=>{A&&E&&u===null&&Kt("page")},[A,E,u]),I(()=>()=>Zt("page"),[]);let{player:ie,opened:ue}=_s(
{id:Z?.id??null,reload:w.reload,game:O,queryFn:ja(Z?.id,()=>!!fe&&n()),enabled:(E||v)&&R&&!!Z&&b,canRequest:e&&!!fe,target:x}),xe=F(null),Oe=Ps(T.isError?null:O,ie.data),J=!!(b&&Oe&&N!==Oe),oe=E&&!l&&
(R||A),X=(oe||v)&&b&&Z&&ie.data?.url&&!ie.isError&&!ie.data.error?`${ue}:${ie.data.url}`:null,re=!!(oe||X)&&b&&A,le=Nn({ctx:s,frameKey:X,frameRef:i,onAnnotate:o(Ee=>Ql(s,Z,Ee,r),"onAnnotate"),visible:re&&
!m}),ge=o(()=>Vl(s,Z,le.snap,r),"ask"),qe=T.isError?null:O,Me=Pr(qe,e&&A&&b),ze=e&&A&&b&&qe?.id===Z?.id&&Me&&!Me.thumb?qe?.id:null,se=re&&le.frame.ready&&!le.frame.paused,be=Sk({ctx:s,frameKey:X,frameRef:i,
gameId:ze,playing:se,snap:le.snap,canUseBackend:r});return{ask:ge,bridge:le,capturesOpen:L,currentBuild:Oe,frameKey:X,game:Z,gameError:Q,gameList:q,games:z,libraryError:$,onEmulator:A,onFrameLoad:be,play:o(
Ee=>{ts("page",()=>{Y(Ee),C($e=>({id:Ee,reload:$e.reload+1})),Ae(s,yd,Ee)}),d("emulator")},"play"),player:ie,playerVisible:re,rebuilt:J,selected:fe,setCapturesOpen:P,setDismissed:S,setEmu:C,shelf:j,showPlayerStage:oe,
stageRef:xe}}o(Ek,"useStudioEmulator");var B2=["failed","running","done"];function Ck({reset:e}){return B2.includes(e.phase)&&[a("style",{children:ld},"style"),a(pd,{reset:e},"dialog")]}o(Ck,"ResetRun");function Kk({ctx:e,flow:t}){let n=de(Pt),r=n==="setup",s=F(null);I(()=>{n===null&&Kt("setup")},[n]),I(()=>()=>Zt("setup"),[]);let i=Ne({queryKey:[H,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(sn,{id:kt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Nn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(In,{game:po,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Dn,{ctx:e,game:po,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(Wr,{onBring:o(()=>Kt("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(Kk,"SetupDemo");function Nk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=F(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=F(null),h=F({fetching:!1,at:0,answerAt:0});I(()=>{let m=h.current;e.isFetching&&!m.fetching?m.at=Date.now():!e.isFetching&&m.fetching&&(m.answerAt=
m.at),m.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let m=c.current;c.current=l,r&&m&&!l&&e.refetch?.()},[l,r]),I(()=>{if(!p||u.current===p)return;let m=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=m:!!(e.data||e.isError)&&b>=m;u.current=p,(!m||!x)&&e.refetch?.()},[p,e.isFetching]),I(()=>{let m=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!m,pollDoctor:!!m&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(Nk,"useInstallVerification");var Bk=o(e=>[Kn[1],ho[1]].includes(e.queryKey[1]),"backendQuery");async function Rk(e,t,n){if(!n())return;let r=_e(),s=Nm({rescan:!0}),i=o(()=>bt()===s,"current");if(await e.invalidateQueries({queryKey:[
H],predicate:Bk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Cn(r,c.route,
d)&&Md(r,c),"routeCurrent");e.prefetchQuery(Pd(l.data)),sx(e,c,p)}e.invalidateQueries({queryKey:[H],predicate:o(c=>!Bk(c)&&c.queryKey[1]!=="player","predicate")})}}o(Rk,"refreshStudio");var R2=[["new","New"],["fixed","Fixed"]];function M2({release:e,dated:t}){let n=R2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(M2,
"Release");function Aa({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(M2,{dated:t.length>1,release:n},n.version))}):null}o(
Aa,"ReleaseNotes");function Un({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(G,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(G,{name:"close",size:16})}):null]})}o(Un,"UpdateHead");var Wn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),yr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Sa({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(G,{name:"clock",size:13}),e]}):null}o(Sa,"WaitLine");function wd({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(wd,"UpdateButton");function Mk({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,I(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Un,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Aa,{releases:e.notes},"n"),a(Sa,{text:e.blocked},"w"),a(Wn,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(yr,{},"fill"),a(wd,{update:e},"go")]},"f")]})}):
null}o(Mk,"UpdateCard");function P2({step:e,waiting:t}){let n=t?.length?ac.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):ac;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(G,{name:"check",size:13}):s===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(P2,"Steps");function _2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(_2,"Findings");var vd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function T2(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Un,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/ac.length*100}%`}})},"bar"),a(P2,{step:e.step,waiting:e.waiting},"s"),a(Wn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Un,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[vd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(_2,{review:e.review},"f"):null]},"b"),a(Wn,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(yr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Un,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:vd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Wn,{children:[r,a(yr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Un,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:vd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Sa,{text:e.blocked},"w"),a(Wn,{children:[r,a(yr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Un,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:vd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Wn,{children:[a(yr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Un,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Aa,{releases:e.
installedNotes},"n"),a(Wn,{children:[f("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),"Ready to use"]},"ok"),a(yr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Un,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Aa,{releases:e.notes},"n"),e.notes.length?null:f(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(Sa,{text:e.blocked},"w"),a(Wn,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(yr,{},"fill"),a(wd,{update:e},"go")]},"f")]}}o(T2,"content");var I2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Pk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(I2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:T2(e,s?i:null)})}):null}o(Pk,"UpdateDialog");function _k({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=F(null),[m,g]=K(0);return I(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,ln(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[H,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[H]:null}catch{h.current=null}finally{l.current=!1,ln(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(_k,"useMaintenance");function Tk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Tk,"parts");function Ik(e,t){let[n,r]=[Tk(e),Tk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Ik,"isNewer");function Kf(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Ik(r.version,t)&&(!n||!Ik(r.version,n)))}o(Kf,"releasesBetween");var kd=30*6e4,D2=15*6e4,O2=5e3,G2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Dk="updateLater";function Nf(e){let t=We(e,xn);return t&&typeof t=="\
object"?t:null}o(Nf,"pendingUpdate");function L2(e){let t=We(e,Vr);return t&&Ae(e,Vr,null),t&&Date.now()-Number(t.at??0)<D2?t:null}o(L2,"takeMarker");function F2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(F2,"queuedSentence");var Bf={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Ok({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Ue(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=Ne({queryKey:[H,"plugin-update",p],queryFn:o(async()=>{let Q=await hu(
d);return Q?{target:Q,row:Ly(await nn(Q,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:kd,staleTime:kd/2,refetchOnWindowFocus:!1,retry:!1}),m=Ne(
{queryKey:[H,"releases"],queryFn:o(async()=>(await Ut(Am,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:kd,staleTime:kd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=K(()=>{let Q=L2(e);if(Q)return{
phase:Q.restart?"restart":"done",step:0,announce:!!Q.restart,restartFor:"hermes",from:Q.from??null};let ie=Nf(e);return ie?{phase:"partial",step:0,error:ie.error??null}:{phase:"idle",step:0}}),[x,y]=K(
()=>g.phase==="done"),[k,v]=K(()=>We(e,Dk)),E=!!t.data?.restart_needed,A=F(!1),w=F({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&D.notify({kind:"\
warning",message:`hermretro was updated. ${Bf.hermes} to finish loading it.`})},[]);let R=h.data?.row??null,M=h.data?.target??null,N=m.data?.ok?m.data.releases:[],S=Kf(N,u),L=S[0]?.version??null,P=!!M&&
(R?.update_available===!0||S.length>0&&!!R&&!R.pinned_sha),_=R?.update_target??null,B=!!(k&&(L&&k.version===L||_&&k.target===_||!L&&!_&&k.version===null)),T=n&&E&&!!d&&!d.linked,O=P&&g.phase==="idle"&&
(!B||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||T,z=Ne({queryKey:[H,"update-busy"],queryFn:o(async()=>yn(await lc(C)),"queryFn"),enabled:n&&O,refetchInterval:O2,retry:!1}),j=g.raced&&
(z.dataUpdatedAt??0)>g.racedAt,V=!j&&g.raced||(Array.isArray(z.data)?z.data:[]);I(()=>{j&&b(Q=>({...Q,raced:void 0,racedAt:void 0}))},[j]);let q=o(Q=>r?G2(Q):s||(V.length?zs(V,Q):null),"blockedFor"),W=q(
"update"),Y=_k({maintain:l,running:n,ready:P,revision:_??L,blocked:W,busy:A,phase:g.phase,enabled:!E&&t.data?.auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(z.data),sampledAt:z.dataUpdatedAt,confirmInstallIdle:i,
queryClient:c}),$=o(()=>{let Q={version:L,target:_};v(Q),Ae(e,Dk,Q)},"later"),ae=o(async(Q={})=>{if(A.current||!M)return;if(y(!0),W){s||b(Oe=>({...Oe,queued:Q}));return}A.current=!0,ln(!0),b({phase:"u\
pdating",step:0});let ie=!!Nf(e),ue;try{let Oe=null;try{Oe=await lc(C)}catch(J){ue={kind:"failed",error:`Could not reach the hermretro profile (${String(J?.message??J)})`}}ue??=await dc({install:M,studio:Oe,
options:Q,resume:ie,busy:o(()=>yn(Oe),"busy"),confirmInstallIdle:i,onStep:o(J=>b(oe=>({...oe,step:J})),"onStep"),onWaiting:o(J=>b(oe=>({...oe,waiting:J})),"onWaiting"),installed:o(()=>Ae(e,xn,{at:Date.
now(),error:null}),"installed"),refused:o(()=>Ae(e,xn,null),"refused"),remember:o(J=>{Ae(e,xn,null),Ae(e,Vr,{...J,from:u})},"remember")})}finally{A.current=!1,ln(!1)}c.invalidateQueries({queryKey:[H]}),
ue.kind==="partial"||Nf(e)&&["failed","blocked"].includes(ue.kind)?(Ae(e,xn,{at:Date.now(),error:ue.error??null}),b({phase:"partial",step:0,error:ue.error??null})):ue.kind==="updated"?b({phase:ue.restart||
!ue.pageRefreshed?"restart":"done",step:2,restartFor:ue.restart?"hermes":"app",from:u}):ue.kind==="current"?(b({phase:"idle",step:0}),y(!1),$(),D.notify({kind:"success",message:"hermretro is already u\
p to date."})):ue.kind==="busy"?b(Oe=>({phase:ie?"partial":"idle",step:0,error:ie?Oe.error??null:null,queued:ie?!1:Q,raced:ue.chats,racedAt:z.dataUpdatedAt??0})):ue.kind==="review"?b({phase:"review",step:0,
review:ue}):b({phase:"failed",step:0,error:ue.error})},"start"),ce=o(async()=>{if(A.current)return;A.current=!0,ln(!0),b({phase:"updating",step:1});let Q;try{let ie=null;try{let xe=_e();ie=await lc(C)??
{...xe.discovery.selection,owner:xe}}catch(xe){Q={kind:"failed",error:`Could not reach the hermretro profile (${String(xe?.message??xe)})`}}let ue=await hu(d);!Q&&!ue&&p&&p!==Pe&&(Q={kind:"failed",error:`\
Could not reach the ${p} profile, where hermretro is installed`}),Q??=await pc({install:ue,studio:ie,busy:o(()=>yn(ie),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Ae(e,Vr,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{A.current=!1,ln(!1)}(Q.kind!=="reloaded"||!Q.pageRefreshed)&&Ae(e,Vr,null),Q.kind==="busy"?(w.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
Q.kind==="failed"?b({phase:"partial",step:0,error:Q.error,reloadOnly:!0}):b({phase:Q.kind==="reloaded"&&Q.pageRefreshed?"done":"restart",step:2,restartFor:Q.kind==="restart"?"hermes":"app",from:u}),c.
invalidateQueries({queryKey:[H]})},"reload"),ne=T&&["idle","failed"].includes(g.phase)&&Array.isArray(z.data)&&(z.dataUpdatedAt??0)>w.current.after&&!q("reload");I(()=>{E||(w.current={tried:!1,after:-1})},
[E]),I(()=>{ne&&!w.current.tried&&!A.current&&(w.current={...w.current,tried:!0},ce())},[ne,Y]),I(()=>{g.queued&&g.phase==="idle"&&!W&&!A.current&&ae(g.queued)},[g.queued,g.phase,W]);let fe=g.phase,Z=o(
()=>b(Q=>Q.phase==="done"?{phase:"idle",step:0}:Q),"finished");return{visible:fe!=="idle"||P,ready:P,card:P&&fe==="idle"&&!g.queued&&!x&&!B,checked:!!R,linked:!!d?.linked,phase:fe,step:g.step,blocked:g.
queued&&W&&!s?F2(V,r):W,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:L,notes:S,installedNotes:g.from?Kf(N,g.from,u):N.filter(Q=>Q.version===
u),restartAdvice:Bf[g.restartFor]??Bf.hermes,open:x,setOpen:o(Q=>{y(Q),Q||Z()},"setOpen"),start:o(()=>{ae()},"start"),finish:o(()=>{g.reloadOnly?ce():ae()},"finish"),agree:o(()=>{ae(g.review?.retry??{})},
"agree"),cancel:o(()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:$,whatsNew:o(()=>{e.os?.openExternal?.(Rs.releases)},"whatsNew"),openPlugins:o(()=>D.navigate(Xo),"openPlugins")}}o(Ok,"usePlugin\
Update");function Rf(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Vm():null}}o(Rf,"pageVisit");function Gk({ctx:e}){let[t,n]=K({fast:!0,pollDoctor:!1}),
r=Au(e),s=Fm({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a(Ui.Provider,{value:s.backend==="ok",children:a(za.Provider,{value:s.canOpenPlayer,children:a(z2,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(Gk,"StudioPage");function z2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Ue(),[i,l]=Vi(e),[c,d]=K(()=>{let Ce=We(e,"page","build");return Rf(hf(Ce)?Ce:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:h,doctor:m,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,k=x.isFetching||m.isFetching,v=u==="ok",E=Ji({backend:u,doctor:m,memory:i,status:x}),A=bt(),
w=v?x.data.via_profile??null:null,C=v?!w&&!!x.data.profile?.is_studio:null;me(()=>{C!==null&&Rm(A,C)},[A,C]);let R=F(null);(R.current===null||x.data&&!x.isFetching)&&(R.current=R1(x.data));let M=T1(R.
current),N=M.find(Ce=>Ce.id===p)??M[0],S=N.id,L=pe(()=>S===p?c:Rf(S,c.visit+1),[S,p,c]);me(()=>{v&&L!==c&&d(Ce=>Ce===c?L:Ce)},[v,L,c]);let{buildSelection:P,buildPending:_,buildPlayer:B,visit:T}=L,O=Re(
Ce=>{d(tt=>tt.page==="build"&&tt.visit===T?Ce(tt):tt)},[T]),z=Re(Ce=>{O(tt=>tt.buildSelection===Ce?tt:{...tt,buildSelection:Ce})},[O]),j=o(Ce=>{O(tt=>({...tt,buildPending:Ce(tt.buildPending)}))},"chan\
geBuildPending"),V=!!x.data?.hardware_enabled,q=v&&(!!m.data||m.isError),[W,Y]=K(null),$=F(null),ae=!!W&&W.session===r.data?.session&&W.installation===r.data.installation&&W.owner===r.binding?.owner&&
W.revision===r.binding.revision,ce=ea(r.data)&&(!r.buildReady||ae)||ae&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";I(()=>{W&&(!ae||!ce)&&Y(null)},[W,ae,ce]);let ne=ce||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,fe=ae?"emulator":"build",Z=E.find(Ce=>Ce.id==="toolchain"),Q=v&&Z?.state==="todo",ie=r.state==="ready"&&v,ue=cu({ctx:e,enabled:ie,polling:ie&&Q}),xe=Ok({ctx:e,installing:ue.
starting||ue.busy,installError:ue.updateBlock,confirmInstallIdle:ue.confirmIdle,maintain:r.request,running:ie,status:x}),Oe=fn(v?yt:null);Nk({doctor:m,install:ue,setPolling:n,studioActive:ie,toolchainStep:Z});
let J=o((Ce,tt=null)=>{if(!M.some(ve=>ve.id===Ce))return;let Ca=o(()=>{d(ve=>Ce===ve.page&&tt===null?ve:Rf(Ce,ve.visit+1,tt)),Ae(e,"page",Ce)},"visitPage");B&&(Ce!==p||tt!==null)?B.leave(Ca):Ca()},"go"),
oe=F(J);oe.current=J,I(()=>zm((Ce,tt)=>oe.current(Ce,tt)),[]);let X=F(null);me(()=>{if(!r.arrived)return;let Ce="buildHandoff:"+r.data.installation,tt=r.data.session;X.current===Ce+tt||We(e,Ce)===tt||
(X.current=Ce+tt,Ae(e,"buildSelected","new"),Ae(e,Ce,tt),oe.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let re=o(()=>Rk(s,x,b),"refresh"),le=o(()=>{l({hardwareWanted:!0}),
D.navigate(Jo)},"setUpDevice"),ge=wk({backend:u,canOpenPlayer:h,status:x,page:S,buildPlayer:B}),{pageLive:qe,frameRef:Me,readMetadata:ze,retainingBuild:se,actionsReady:be,canUseBackend:Ie,canHandoff:Ee,
canMovePlayer:$e}=ge,[he,Be]=K(!1),Fe=String(de(Ga).id),An=ud(e),Jt=du({canUseBackend:Ie,ready:be,scope:ge.metadataScope,onSignedIn:re}),Qe=Su(e,Eu,Ua(x.data?.doctorTarget?.route??null,h)),Ke=Ek({...ge,
canOpenPlayer:h,ctx:e,gated:ne,go:J,isCurrentGateway:b,optionsOpen:he,page:S,running:v}),it=se||!v&&Ke.playerVisible,rt={ambientStudio:!!C,draftFocus:$,preparing:ce?r.data:null,ctx:e,page:S,go:J,refresh:re,
refreshing:k,backend:u,doctor:m,gateway:g,status:x,viaProfile:w,install:ue,pluginUpdate:xe,hardwareOn:V,setUpDevice:le,buildSelection:P,buildPending:_,buildPlayer:B,retainingBuild:se,changeBuildPending:j,
selectBuild:z,games:Ke.shelf,gameList:Ke.gameList,libraryError:Ke.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[H,"games"]})},"gamesChanged"),play:Ke.play,player:{game:Ke.game,gameError:Ke.
gameError,query:Ke.player,focused:Ke.bridge.focused,rebuilt:Ke.rebuilt,capturesOpen:Ke.capturesOpen,ask:Ke.ask,fullScreen:o(()=>{Ke.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Ke.setDismissed(Ke.currentBuild),"later"),reload:o(()=>Ke.setEmu(Ce=>({id:Ke.game.id,reload:Ce.reload+1})),"reload"),refresh:o(()=>{re(),Ke.setEmu(Ce=>({id:Ce.id,reload:Ce.reload+1}))},
"refresh"),toggleCaptures:o(()=>Ke.setCapturesOpen(Ce=>!Ce),"toggleCaptures")}},Ft=!ne&&(v||it),wr=pe(()=>({key:ge.playerTarget,actionsReady:be,canUseBackend:Ie}),[ge.playerTarget,be,Ie]),Zs=v?null:a(
ek,{backend:u,gateway:g,onRefresh:re,refreshing:k,status:x},"off"),Ea=Ft?a(qr.Provider,{value:wr,children:a(Cf,{page:N,shell:rt},S)},"page"):ce?ae?a(Kk,{flow:r,ctx:e},r.data.session):a(Cf,{page:hf("bu\
ild"),shell:rt},"draft"):ne?a(vu,{flow:r,ctx:e},"first-run"):Zs,lo=ce?ae?"flush":"build":ne?"cs-fr-pad":Ft?N.pad??null:null,ei=ie&&q&&!ne?E.find(Ce=>!Ce.hardware&&!Ce.complete):null,co=Ft&&N.OverPlayer?
a(N.OverPlayer,{shell:rt},"over"):null,on=Ke.showPlayerStage||Ke.frameKey?qe?a(Dn,{ctx:e,frameKey:Ke.frameKey,frameRef:Me,game:Ke.game,gameError:Ke.gameError,onLoad:Ke.onFrameLoad,player:Ke.player,ready:Ke.
bridge.frame.ready,stageRef:Ke.stageRef,visible:Ke.playerVisible,over:co},"player"):Ke.onEmulator?a(Wr,{onBring:o(()=>Kt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(
If,{className:"h-full",style:{height:"100%"},children:f("div",{className:"cs-page","data-page":ce?fe:S,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${q1.
hermes}")`,"--cs-cart":Oe?`url("${Oe.cart}")`:void 0},children:[a(Wc,{},"style"),!ne&&a(Mk,{update:xe},"update-card"),!ne&&a(Pk,{update:xe},"update-dialog"),a(Ck,{reset:An},"reset-run"),ce?a(Ef,{pages:M.
filter(Ce=>["build","games","emulator"].includes(Ce.id)),nav:{page:fe},options:{open:!1},progress:a(mu,{flow:r,onBuild:ae?()=>Y(null):null},r.data.operation),onGo:o(Ce=>Y(Ce==="emulator"?{session:r.data.
session,installation:r.data.installation,owner:r.binding.owner,revision:r.binding.revision}:null),"onGo")},"early-nav"):ne?null:a(Ef,{nav:{page:S,playing:!!(on&&Ke.game&&Ke.player.data?.url)},onGo:o(Ce=>{
Be(!1),J(Ce)},"onGo"),onRefresh:re,progress:r.buildReady?a(mu,{flow:r},r.data.operation):null,options:{open:he,toggle:o(()=>Be(Ce=>!Ce),"toggle")},pages:M,update:xe,viaProfile:w},"nav"),f("div",{className:[
"cs-pad",lo,!ne&&he?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(V1,{ctx:e},"background"),!ne&&he?a(bk,{ctx:e,onClose:o(()=>Be(!1),"onClose"),studio:{games:Ke.gameList,read:ze,ready:be,scope:ge.
metadataScope,status:x.data,statusKey:y,steps:E,updateSetup:l,deviceSoftware:Qe,reset:An}},Fe):null,ei?a(pu,{step:ei,profile:x.data?.profile,signIn:Jt},"repair"):null,Ea,ne?null:on,!ne&&lo&&Ee&&Ke.selected&&
N.BelowPlayer?a(N.BelowPlayer,{shell:rt,canMovePlayer:$e},"side"):null,!ne&&it?Zs:null,lo?null:a(Db,{ctx:e},"foot")]},"pad")]})})}o(z2,"StudioContents");var zae={id:H,name:"hermretro",register(e){Lm(e),I1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(U1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:_f,data:{
path:Vo},render:o(()=>a(Gk,{ctx:e}),"render")},{id:"nav",area:Of,order:60,data:{codicon:"game",label:"HermRetro",path:Vo}},{id:"open",area:Pf,data:{id:`${H}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>D.navigate(Vo),"run")}}])}};export{zae as default};
