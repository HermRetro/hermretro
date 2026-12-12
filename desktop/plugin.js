/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 64682c6ba6bdffaf2139ccfc4865d6e9c4706cf02d00c70901696aea0cd1f4ff
 * body: sha256 6e9bd3765240eac4c5231e577c7b77a8ce76016efc48c1196b395772fc144d0c
 */
var Dk=Object.defineProperty;var o=(e,t)=>Dk(e,"name",{value:t,configurable:!0});import{atom as be,Button as j,Codicon as L,CopyButton as Qo,Dialog as ht,DialogContent as gt,DialogFooter as Ft,DialogHeader as at,DialogTitle as lt,host as G,Input as Ca,ListRow as Rf,MessageTextContent as ri,
PALETTE_AREA as Mf,randomUuid as $n,ROUTES_AREA as Pf,SandboxedFrame as _f,ScrollArea as Tf,SegmentedControl as If,SIDEBAR_NAV_AREA as Df,Tip as Ct,useQuery as Ne,useQueryClient as Ue,useTheme as Of,useValue as ce}from"@hermes/plugin-sdk";
import{createContext as zt,createElement as T2,memo as kr,useCallback as De,useContext as He,useEffect as T,useId as Ka,useLayoutEffect as fe,useMemo as pe,useRef as F,useState as B,useSyncExternalStore as Gf}from"react";
import{Fragment as Ve,jsx as a,jsxs as f}from"react/jsx-runtime";function Ok(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(Ok,"createEv\
ents");var oi=Ok(),Vo=o((e,t)=>oi.on(e,t),"on"),Hn=o((e,t)=>oi.emit(e,t),"emit");function En(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(En,"createRegistration");var $="hermretro",Jo="/hermretro",kt="demo",uo={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Me="hermretro",Lf=`hermes plugins enable ${$}`,Xo=`/settings?tab=plugins&agent=${$}&profi\
le=${Me}`,Na="/settings?tab=providers",Zo=`/capabilities?tab=plugins&plugin=${$}`,Se="HermRetro";function Ba(e="accounts",t=Me,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Ba,"providerSettings");var xe=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
plugin.${$}.benchmark_batch_delete`,benchmark_compare:`plugin.${$}.benchmark_compare`,benchmark_cover:`plugin.${$}.benchmark_cover`,benchmark_export:`plugin.${$}.benchmark_export`,benchmark_keep:`plug\
in.${$}.benchmark_keep`,benchmark_lineup_delete:`plugin.${$}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${$}.benchmark_lineup_save`,benchmark_play:`plugin.${$}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${$}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${$}.benchmark_prompt_save`,benchmark_rate:`plugin.${$}.benchmark_rate`,benchmark_run:`plugin.${$}.benchmark_run`,benchmark_run_start:`\
plugin.${$}.benchmark_run_start`,benchmark_run_stop:`plugin.${$}.benchmark_run_stop`,benchmark_runs:`plugin.${$}.benchmark_runs`,benchmark_setup_save:`plugin.${$}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${$}.benchmark_timeline`,benchmark_transcript:`plugin.${$}.benchmark_transcript`,build:`plugin.${$}.build`,build_restore:`plugin.${$}.build_restore`,builds:`plugin.${$}.builds`,capture_image:`p\
lugin.${$}.capture_image`,captures:`plugin.${$}.captures`,device_install:`plugin.${$}.device_install`,doctor:`plugin.${$}.doctor`,first_run:`plugin.${$}.first_run`,game_build_status:`plugin.${$}.game_\
build_status`,game_check_updates:`plugin.${$}.game_check_updates`,game_delete:`plugin.${$}.game_delete`,game_go_back:`plugin.${$}.game_go_back`,game_image:`plugin.${$}.game_image`,game_inspect:`plugin\
.${$}.game_inspect`,game_install:`plugin.${$}.game_install`,game_jobs:`plugin.${$}.game_jobs`,game_share:`plugin.${$}.game_share`,game_share_setup:`plugin.${$}.game_share_setup`,game_thumb:`plugin.${$}\
.game_thumb`,game_update:`plugin.${$}.game_update`,game_updates:`plugin.${$}.game_updates`,games:`plugin.${$}.games`,install:`plugin.${$}.install`,page_art:`plugin.${$}.page_art`,player:`plugin.${$}.p\
layer`,plugin_setting:`plugin.${$}.plugin_setting`,presentations:`plugin.${$}.presentations`,releases:`plugin.${$}.releases`,remove_tools:`plugin.${$}.remove_tools`,reset:`plugin.${$}.reset`,reset_plan:`\
plugin.${$}.reset_plan`,skins_folder:`plugin.${$}.skins_folder`,status:`plugin.${$}.status`,studio_claude_sign_in:`plugin.${$}.studio_claude_sign_in`,studio_profile:`plugin.${$}.studio_profile`}),Ff=xe.
asset,zf=xe.asset_info,jf=xe.asset_restore,Uf=xe.assets,Wf=xe.benchmark,qf=xe.benchmark_batch_delete,$f=xe.benchmark_compare,Hf=xe.benchmark_cover,Yf=xe.benchmark_export,Qf=xe.benchmark_keep,Vf=xe.benchmark_lineup_delete,
Jf=xe.benchmark_lineup_save,Xf=xe.benchmark_play,Zf=xe.benchmark_prompt_delete,em=xe.benchmark_prompt_save,tm=xe.benchmark_rate,nm=xe.benchmark_run,Ra=xe.benchmark_run_start,rm=xe.benchmark_run_stop,om=xe.
benchmark_runs,sm=xe.benchmark_setup_save,im=xe.benchmark_timeline,kd=xe.benchmark_transcript,am=xe.build,lm=xe.build_restore,cm=xe.builds,dm=xe.capture_image,pm=xe.captures,um=xe.device_install,si=xe.
doctor,Yn=xe.first_run,fm=xe.game_build_status,mm=xe.game_check_updates,ii=xe.game_delete,hm=xe.game_go_back,gm=xe.game_image,fo=xe.game_inspect,ai=xe.game_install,bm=xe.game_jobs,li=xe.game_share,mo=xe.
game_share_setup,xm=xe.game_thumb,Ad=xe.game_update,z2=xe.game_updates,ym=xe.games,Qn=xe.install,wm=xe.page_art,sn=xe.player,vm=xe.plugin_setting,Ma=xe.presentations,km=xe.releases,ci=xe.remove_tools,
Am=xe.reset,Sd=xe.reset_plan,Sm=xe.skins_folder,Rt=xe.status,di=xe.studio_claude_sign_in,Pa=xe.studio_profile;var Gk=En(),ho,Lk=0,_a,jt=be(0),Ta=be(0),es=new Map,Vn=new Map;function Em(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Em,"newDiscovery");function ts(){try{
return G.state.profile?.get?.()??null}catch{return null}}o(ts,"activeProfile");var Xt=o(()=>G.activeConnectionId?.()??G.state.connectionId?.get()??null,"ambientConnection");function _e(){let e=Xt(),t=ts();
if(ho?.connectionId!==e||ho?.profile!==t){let n=ho,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?es.set(n.key,s):es.delete(n.key)}ho=
{connectionId:e,profile:t,key:r,id:++Lk,stamp:Symbol(),discovery:Em(es.get(r))},n&&_a?.(n)}return ho}o(_e,"routingVisit");var Oa={get:_e,listen(e){let t=G.state.connectionId?.listen?.(e),n=G.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Cm(e,t){_a=t;let n=Gk(e,()=>{let r=ho;ho=void 0,_a=void 0,es.clear();for(let{pending:s}of Vn.values())for(let i of s)i();Vn.clear(),r&&t(r)});n.add(G.state.
connectionId?.listen?.(_e)),n.add(G.state.profile?.listen?.(_e))}o(Cm,"watchRouting");var bt=o(()=>_e().discovery,"currentRouting");function Km({owner:e=_e(),rescan:t=!1}={}){if(e!==_e())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Em(null,t?0:r,n),_a?.(e),e.discovery}o(Km,"forgetRoute");var Ed=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Ia=o((e,t)=>Ed(t?.connectionId??
e.connectionId,et(t)??e.profile),"targetRouteKey"),Da=o((e,t)=>(Vn.get(e)?.deletedAt??0)>t,"deletedAfter"),Kn=o((e,t,n=0)=>!Da(Ia(e,t),n),"routeStillPresent");async function Cd(e,t,n={},r,s=jt.get()){
let i=Ia(e,t),l=o(()=>!Da(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Vn.get(i)??{deletedAt:0,pending:new Set};Vn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let m=t?G.requestProfile(t,Rt,n,r):G.request(Rt,n,r);u=await Promise.race([m,d])}catch(m){if(l())throw m}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Vn.get(i)===c&&Vn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Cd,"readRouteStatus");function Nm(e,t){let n=_e(),r=Ed(t?.connectionId??e.connectionId,et(t)??Me),s=Vn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=jt.
get()+1,Vn.set(r,s);let i=o((c,d)=>c?.route&&Ed(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of es)i(d)&&es.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();jt.set(s.deletedAt)}o(Nm,"forgetDeletedStudio");var Cn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Bm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ta.set(Ta.get()+1))}o(Bm,"setAmbientStudio");function xt(){
let{selection:e,ambientStudio:t}=bt();return e?.profile===Me?e:t||ts()===Me?{route:null,profile:null}:null}o(xt,"studioTarget");var Rm=3e4;function et(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(et,"routeProfile");async function Fk(e,t){if(typeof G.profileRoutes!="function"||typeof G.requestProfile!="function")return[];let n=await G.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(et(s)===Me)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(Fk,"profileRoutes");async function*Mm(e,t,n){let r=jt.get(),s=new Set;
for(;t();){let i=jt.get(),l=await Fk(e,t),c=n?l.filter(d=>et(d)===Me):l.filter(d=>(d?.profile??et(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Ia(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:m}=await Cd(e,d,{},void 0,r),h=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;m()&&h&&(yield{data:u,route:d,profile:et(
d),stillPresent:m,revision:r})}catch{}if(n&&!Da(p,r))return}}if(!c.some(d=>Da(Ia(e,d),i)))return}}o(Mm,"probeRoutes");async function Kd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Kd(e),"resume")}}o(Kd,"nextCandidate");function Pm(e,t){return Kd(Mm(e,t,!1))}o(Pm,"findRoute");function _m(e,t){return Kd(Mm(e,t,!0))}o(_m,"readStudioRoute");var Fa=zt(()=>!0);function we(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(we,"describeRequestError");var Tm=be(
null);function Dm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ts(),connectionId:Xt()}}o(Dm,"backendTarget");async function Nd(e,t,n,r,s=null,i=null){let l=Dm(
s,i);return t===Rt?{...await Cd(e,s,n,r),profile:i,target:l}:{data:s?await G.requestProfile(s,t,n,r):await G.request(t,n,r),profile:i,target:l}}o(Nd,"requestBackend");function Ut(e,t={},n){let r=_e(),
s=r.discovery;return Om(r,s,()=>bt()===s,e,t,n)}o(Ut,"callBackend");function Im(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Im,"keepFallbackProbe");async function zk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Rm)return;t.scannedAt=Date.now(),Im(t,Pm(e,()=>bt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Im(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(zk,"discoverFallback");async function Om(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Me)try{return await Nd(e,r,s,i,l.route,l.profile)}catch(d){if(!we(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Nd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Rt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!we(d).notLoaded||!n()||!t.selection?.route&&(await zk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Nd(e,r,s,i,p.route,p.profile)}catch(u){throw we(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Om,"callDiscoveredBackend");async function jk(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Om(e,t,n,Rt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Me){
let p=t.adoption??={first:_m(e,()=>bt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Me&&(t.scan=null,t.selection={route:u.route,profile:Me}),t.selection.route===u.route))return{data:{...u.data,via_profile:Me,doctorTarget:Dm(u.
route,Me)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(jk,"fetchStatus");var Nn=[$,"status"],
go=[$,"doctor"],Uk=En(),Ga;function Bd(e,t){return!t?.doctorTarget||Kn(e,t.doctorTarget.route,t.routeRevision)}o(Bd,"statusTargetPresent");function Rd(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Rd,"statusMatchesSelectio\
n");function Gm(e){Cm(e,n=>{Ga?.cancelQueries({queryKey:Nn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Uk(e,()=>{Ga=void 0}).add(jt.listen(()=>{Ga?.invalidateQueries(
{queryKey:Nn,predicate:o(({queryKey:n,state:r})=>!Bd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Gm,"startBackend");function La({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(La,"cancelQuery");async function Wk(e,t,n){let r=_e();if(r.profile!==t||r.connectionId!==n)return La(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>bt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await jk(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Wk,"fetchStatusForQuery");async function pi(e,t,n){
if(!t())return La(e),null;try{let r=await n();return t()?r:null}finally{t()||La(e)}}o(pi,"fetchWhileCurrent");async function qk(e,t){if(e?.route)return G.requestProfile(e.route,si,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return pi(t,()=>e.profile===ts()&&e.connectionId===Xt(),()=>G.request(si,{},6e4))}o(qk,"fetchDoctor");function Md(e,t=ts()){let n=e?.doctorTarget;return{queryKey:[
...go,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>qk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Md,"doctorQueryOptions");function $k(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:Nn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o($k,"lastStatu\
s");function Lm({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=Ue();T(()=>{Ga=s},[s]);let i=ce(G.state.gateway);ce(G.state.connectionId??Tm),ce(G.state.profile??Tm),ce(jt);let l=_e(),{connectionId:c,
profile:d}=l,p=ce(G.state.focusedSessionId),u=i==="open",m=o(()=>l===_e(),"isCurrentGateway"),h=[...Nn,p??null,d,c],g=Ne({queryKey:h,queryFn:o(v=>Wk(v,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>$k(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,A=o(()=>m()&&n&&u&&x&&!g.isError&&Bd(l,b)&&(!y||Rd(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),w=!!(y&&Bd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),S=Ne({...Md(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&w,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
k="checking";return u?g.isError?k=we(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?k="error":x&&(k="ok"):k="offline",{backend:k,canOpenPlayer:A,connected:u,doctor:S,gateway:i,isCurrentGateway:m,
status:g,statusKey:h}}o(Lm,"useBackend");async function yt(e,t={},n){let r=bt().selection?.route;return r?G.requestProfile(r,e,t,n):G.request(e,t,n)}o(yt,"callStudio");function za(e,t){let n=_e();return r=>n!==
_e()||!t()?(La(r),null):yt(sn,{id:e},3e4)}o(za,"studioPlayerRequest");async function Pd(e=yt,{catalog:t=!1}={}){let n=await e(ym,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Pd,"readGamesShelf");async function Te(e,t={},n,r){let s=xt();if(!s)throw new Cn;return s.route?r?G.requestProfile(s.route,
e,t,n,r):G.requestProfile(s.route,e,t,n):G.request(e,t,n)}o(Te,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=we(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function We(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(We,"stored");function ve(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ve,"remember");var ui=null;function Fm(e){return ui=e,()=>{ui===e&&(ui=null)}}o(Fm,"lendGo");async function Td(e,t){try{return await G.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Td,"insertText");
async function Hk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Td(t,n))return!0}return!1}o(Hk,"insertWhenMount\
ed");function ja(e,t){return{target:{profile:e?Me:null,chatRoute:e},canUseBackend:t}}o(ja,"studioChat");var _d=o(()=>G.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Id(e,t,{
fresh:n=!1,target:r=xt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);G.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Td(null,t)){_d();return}if(!s())return;
let c=G.state.focusedSessionId.get();if(c&&await Td(c,t)){_d();return}}if(!s())return;if(typeof G.newChat=="function")try{if(await(i?G.newChat(r.chatRoute??i):G.newChat()),await Hk(e,"new",t,s)){_d();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);G.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Id,"sendPromptToChat");var Mt=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function Ht(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?Id(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Mt(t)){if(n&&Hn("games.chatPromptRequested",{game:t,prompt:n}),ui){ui("build",t.id);return}ve(e,"page","build")&&ve(e,"buildSelected",t.id),G.
navigate(Jo)}}}o(Ht,"openGameChat");var zm=5e3,jm="modelCatalogs",Yk=4,Dd=new Map,Od=null,fi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ua=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Gd=o((e,t)=>Ua(e).find(n=>n?.slug===
t.slug),"rowOf");function Um(e){Od=e??null,Dd.clear()}o(Um,"keepCatalogs");function Wm(){let e=We(Od,jm);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Wm,"saved");var qm=o(e=>Dd.get(e)??{providers:Wm().
find(([t])=>t===e)?.[1]},"settledOn");function $m(e,t){let n=fi(e),r=fi(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o($m,"keepListed");function Qk(e,t){let n=qm(e),r=Ua(t).map(s=>s.total_models>fi(s).length?$m(Gd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Dd.set(e,{providers:r}),ve(Od,jm,[...Wm().filter(([s])=>s!==e).slice(1-Yk),[e,r]])}o(Qk,"settle");var Vk=o((e,t)=>Ua(
t).length?{...t,providers:t.providers.map(n=>$m(Gd(e,n),n))}:t,"keepModels"),Jk=o((e,t)=>Ua(t).some(n=>fi(Gd(e,n)).some(r=>!fi(n).includes(r))),"leavesOut");function Wa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:qm(l),since:null},u=await r(),m=p.since!==null,h=m&&c-p.
since<zm;return m&&!h&&!Jk(p.first,u)?(s?.promise===i&&Qk(l,u),{answer:u,source:l,since:null}):{answer:Vk(p.answer,u),source:l,since:h?p.since:Date.now(),first:h?p.first:m?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?zm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Wa,"catalogRead");var Pt=be(null),qa=new Set,mi=new Map;function $a(e,t=()=>{}){let n=[...qa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o($a,"afterSaves");var Kt=o((e,t=()=>{})=>{if(Pt.get()!==e&&!mi.has(e)){let n=o(s=>()=>{mi.delete(e),s()},
"settled"),r=$a(n(()=>Pt.set(e)),n(t));r&&mi.set(e,r)}},"claimLive"),Zt=o(e=>{mi.get(e)?.(),mi.delete(e),Pt.get()===e&&Pt.set(null)},"releaseLive"),ns=o((e,t)=>Pt.get()===e?$a(t):t(),"leaveLive");var rs=be({});function Hm({gameId:e,...t}){rs.set({...rs.get(),[e]:t})}o(Hm,"notePresented");function Ym(e=null,t=void 0){let n=be(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Te(
Ma,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(we(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:rs.get(),since:n,
capture:s,startedChat:e}}o(Ym,"selectionState");async function Ld(e,t){let n=Ym(e,t);return await n.capture(),n}o(Ld,"playerSelection");function Qm(){let e=be(Ym()),t=be(null),n=null,r=o(i=>ns(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Ld():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Qm,"createBuildPlayerVisit");var Vm=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Jm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Xm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Zm=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var Fd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var eh="96px",th=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${eh}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${eh}) +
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
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var os=[],zd=new Set,nh=o(()=>{for(let e of zd)e()},"changed");function jd(){return os.length?os[os.length-1].id:null}o(jd,"wantedBackground");function rh(e){return zd.add(e),()=>zd.delete(e)}o(rh,"on\
BackgroundChange");function Ar({id:e}){return fe(()=>{let t={id:e};return os.push(t),nh(),()=>{os.splice(os.indexOf(t),1),nh()}},[e]),null}o(Ar,"Background");var ss=be(null);function hi(e,t){if(e!==_e())return;let n=ss.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&ss.set({owner:e,ids:t,token:Symbol()}):n&&ss.set(null)}o(hi,"rec\
ordProviders");function is(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(is,"confirmedProvider");function oh(e,t){if(!t||t.owner!==_e())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,is(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(oh,"selectedCatalog");function Ud(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Ud,"allowedDraft");function sh(e,t){let n=ss.
get();if(!(!n&&!e?.token)&&(n?.owner!==_e()||n.token!==e?.token||!Ud(e,t)))throw new Error("Choose an available model from your selected providers.")}o(sh,"requireDraftRoute");var ih=o(()=>xt()?.route?.connectionId??Xt(),"answering");function Sr(e,t=!0,n={}){let r=ce(ss),s=ce(G.state.gateway);ce(jt),ce(Ta);let i=xt(),l=ih(),c=Wa(Ue(),[$,"models",l,e??"profile"],()=>l,()=>Te(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ne({...c,queryFn:o(u=>pi(u,()=>ih()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=pe(()=>e?d.data:oh(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===_e()?{...d,data:p}:d}o(Sr,"useModelOptions");var Xk="/settings?tab=providers";function Zk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Zk,"noProviderReady");function ah(){
let e=Sr(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!Zk(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(L,{name:"\
warning",size:14}),f("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Me} profile yet.`}),` ${Se} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Me}.`]}),f(j,{onClick:o(()=>G.navigate?.(Xk),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(ah,"ProviderNotice");var lh="buildStartWith",bo=be(!1),Wd=null,ch=null;function dh(e){ch=e}o(dh,"setStartPlanListener");function ph(e){Wd=e??null;try{bo.set(Wd?.storage?.get(lh,null)==="plan")}catch{}}o(ph,"restoreStartPl\
an");function uh(){let e=o(t=>{bo.set(t),ve(Wd,lh,t?"plan":"build"),ch?.(t)},"choose");return[ce(bo),e]}o(uh,"useStartPlan");var Jn=be({idea:"",plan:!1,rev:0}),gi=be(!1),fh="buildNewGame",qd=null,eA=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function tA(e){
ve(qd,fh,e.idea||e.plan!==bo.get()?{idea:e.idea,plan:e.plan}:null)}o(tA,"save");function mh(e){qd=e??null,ph(e),dh(t=>{Jn.get().idea||bi({plan:t})});try{let t=qd?.storage?.get(fh,null);Jn.set({...eA(t&&
typeof t=="object"?t:{plan:bo.get()}),rev:Jn.get().rev})}catch{}}o(mh,"restoreNewGameDraft");function bi(e){let t=Jn.get(),n={...t,...e,rev:t.rev+1};Jn.set(n),tA(n)}o(bi,"editNewGameDraft");function hh(e){
Jn.get().rev===e&&bi({idea:"",plan:bo.get()})}o(hh,"clearNewGameDraft");var nA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ha({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=ce(Jn),i=s.idea,l=s.plan?"plan":"build",c=o(g=>bi({idea:g}),
"setIdea"),d=o(g=>bi({plan:g==="plan"}),"setMode"),p=ce(gi),u=F(null);fe(()=>{let g=u.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[i]),fe(()=>{let g=u.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let m=o(async()=>{if(!t||gi.get()||!i.trim()||r)return;let{rev:g}=Jn.get();gi.set(!0);try{await t({idea:i,name:"",plan:l==="plan"})===!0&&hh(
g)}finally{gi.set(!1)}},"start"),h=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"\
making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:p,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),m())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:u,rows:3,value:i}),f("div",{className:"\
cs-b-comp-row",children:[n,a("span",{className:"cs-grow"}),a("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||p||r||!i.trim(),onClick:o(()=>{m()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[a(L,{name:"arrow-up",size:14},"ico\
n"),a("span",{className:"cs-sr",children:p?"Starting…":"Start"},"label")]})]})]}),t&&a(ah,{},"providers"),a("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:nA.map(
g=>f("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:g.title}),a("span",{children:g.text}),a("em",{children:g.ends})]})]},g.id))})]})}o(Ha,"BuildNewGame");function Ya(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ya,"backgroundOf");var rA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,oA=/^#[0-9a-f]{6}$/i;var Er=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),xi=o(e=>typeof e=="string"&&e.length<=4e6&&rA.test(e)?e:"","cleanImage"),gh=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&oA.test(t)):null,"cleanColors");function bh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Er(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Er(
n,600)]))}o(bh,"cleanMetadata");function sA(e,t){let n=gh(e?.colors),r=gh(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Er(e?.id,200),name:Er(e?.name,120),role:Er(e?.role,40),
metadata:bh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:xi(e?.image)}}o(sA,"cleanMark");var $d=o(e=>Array.isArray(e)?e.slice(0,20).map(sA).filter(t=>t.id):[],"cleanMarks");function xh(e){
return{target:{name:Er(e?.target?.name,120),role:Er(e?.target?.role,40),metadata:bh(e?.target?.metadata)},note:Er(e?.note,2e3),image:xi(e?.image)}}o(xh,"cleanNote");var yh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},wh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},vh=o(e=>Object.hasOwn(wh,e)?wh[e]:e.length===1?e.toUpperCase():e,"cap"),iA=new Set(["shift","control","alt","meta","tab","escape"]);function Hd(e){
let t=new Map;for(let[r,s]of Object.entries(yh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!iA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(yh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(vh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Hd,"bindingsFor");var kh=Hd(),yi=kh.buttons;function Ah(e,t=kh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?vh(n):null}
o(Ah,"gameKey");var ct=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),_t=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),xM=Object.freeze(["full","screen","device"]),yM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),xo=160,an=144,Sh=850/1440,Eh=.621177;var lA="input, textarea, select, [contenteditable]",cA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",dA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Ch=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),pA=2500;function uA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ya(e.parentElement,getComputedStyle).css,ink:t.color}}o(uA,"appColours");function fA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(fA,"themeCss");function Yd(e,t){let n=e.target;return!Ah(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(lA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(cA):!e.key.startsWith("Arrow")||!n?.closest?.(dA)}o(Yd,"forwardsGameKey");function Bn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=B(!1),[
d,p]=B(Ch),[u,m]=B([]),h=F(new Map),g=F(0),b=F({}),x=F(),y=F(!s),A=F(!1),w=F(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let S=De(K=>{try{t.current?.contentWindow?.postMessage(K,"*")}catch{}},
[]),k=De((K,D={})=>S({cs:"cmd",...D,type:K}),[]),v=De(()=>k(b.current.visible?ct.RELEASE:ct.HOLD),[]),E=F(""),M=De(K=>{let D=t.current?fA(uA(t.current)):"";D&&!(K&&D===E.current)&&(E.current=D,k(ct.THEME,
{css:D}))},[]),N=De(()=>{for(let{key:K,code:D}of w.current.values())k(ct.KEY,{key:K,code:D,down:!1});w.current.clear()},[]),R=De(()=>{x.current=void 0,p(Ch),m([]),w.current.clear(),A.current=!1;for(let K of h.
current.values())K();h.current.clear()},[]);T(R,[i,R]),T(()=>{if(!s)return;let K=o(D=>{y.current=!!(s.current&&D.target&&s.current.contains(D.target)),y.current||N()},"arm");return window.addEventListener(
"pointerdown",K,!0),window.addEventListener("focusin",K,!0),()=>{window.removeEventListener("pointerdown",K,!0),window.removeEventListener("focusin",K,!0)}},[]);let C=De((K,D,I=pA)=>new Promise(z=>{let H=++g.
current;h.current.set(H,(X=D)=>z(X)),k(K,{id:H}),e.setTimeout(()=>{h.current.has(H)&&(h.current.delete(H),z(D))},I)}),[]);T(()=>{let K=o((z,H)=>{let X=h.current.get(z);X&&(h.current.delete(z),X(H))},"\
answer"),D={[_t.LISTENING]:z=>{R(),A.current=z.saves===!0,v(),M(!1)},[_t.FOCUS]:z=>c(!!z.value),[_t.SNAP]:z=>K(z.id,xi(z.url)),[_t.STATE]:z=>{M(!1),x.current=Hd(z.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[_t.MARKS]:z=>m($d(z.marks)),[_t.TAKEN]:z=>K(z.id,{image:xi(z.image),marks:$d(z.marks)}),
[_t.FLUSHED]:z=>K(z.id,z.kept===!0),[_t.NOTE]:z=>{b.current.onAnnotate?.(xh(z))},[_t.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},I=o(z=>{let H=t.current,
X=z.data;H&&z.source===H.contentWindow&&X&&typeof X=="object"&&D[X.cs]?.(X)},"onMessage");return window.addEventListener("message",I),()=>window.removeEventListener("message",I)},[]),T(()=>{if(!n)return;
let K=o(D=>{let I=D.type==="keydown",z=D.code||D.key,H=w.current.get(z);if(!I&&H){w.current.delete(z),k(ct.KEY,{...H,down:!1});return}!t.current||!y.current||!Yd(D,x.current)||(D.preventDefault(),D.repeat||
(I&&w.current.set(z,{key:D.key,code:D.code}),k(ct.KEY,{key:D.key,code:D.code,down:I})))},"forward");return window.addEventListener("keydown",K),window.addEventListener("keyup",K),window.addEventListener(
"blur",N),()=>{window.removeEventListener("keydown",K),window.removeEventListener("keyup",K),window.removeEventListener("blur",N),N()}},[n]),T(()=>{if(typeof MutationObserver!="function")return;let K=new MutationObserver(
()=>M(!0));return K.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>K.disconnect()},[]),T(v,[n,i]),T(()=>{let K=o(()=>A.current?
{kept:C(ct.FLUSH,!1),resume:o(()=>k(ct.RESUME),"resume")}:null,"save");return qa.add(K),()=>qa.delete(K)},[]);let O=De(K=>k(ct.PRESS,{action:K}),[]),_=De(()=>C(ct.SNAP,""),[]),P=De(()=>C(ct.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:O},marks:u,snap:_,send:k,press:O,takeMarks:P}}o(Bn,"usePlayerBridge");function mA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(mA,"createSlots");var Qd=mA();
function Cr({name:e,props:t={},slots:n=Qd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Cr,"Slot");var Kh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Xe({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Kh,pathLength:100}),a("path",{className:"run",d:Kh,pathLength:100})]}),a("span",{children:e})]})}
o(Xe,"Working");var Yt=zt(null),tp=zt(!1),Xn=new Map,Rn=new Map,Va=new Set,Kr=new Set,Xd=be(0),Nh=200,Vd=32*1024*1024,hA=15e3,wi={state:"loading"},Bh={state:"none"},Qa=0,Jd=0,Zd=!1,Rh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),ep=o(e=>Xn.get(e)??Rn.get(e),"findAsset"),Mh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>hA,"expired");function np(e){let t=Rn.get(e);t&&(Qa-=t.bytes,Rn.delete(e),Va.delete(e))}o(np,"dropCac\
hedAsset");function gA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Rn.size<Nh&&Qa+r<=Vd;if(!(r>Vd||!e.listeners.size&&!s))for(e.bytes=r,Rn.set(e.
key,e),e.listeners.size||Va.add(e.key),Qa+=r;Rn.size>Nh||Qa>Vd;)np(Va.values().next().value??Rn.keys().next().value)}o(gA,"keepCachedAsset");async function bA(e){let{path:t,version:n,root:r}=e,s=Bh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Te(Ff,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Xn.get(e.key)===e&&!(!e.listeners.size&&(Xn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),gA(e);for(let i of e.listeners)i(s)}}o(bA,"loadAsset");
function xA(){for(Zd=!1;Jd<4&&Kr.size;){let e=Kr.values().next().value;if(Kr.delete(e),!e.listeners.size){Xn.delete(e.key);continue}Jd+=1,bA(e).finally(()=>{Jd-=1,Ph()})}}o(xA,"pumpAssets");function Ph(){
!Zd&&Kr.size&&(Zd=!0,queueMicrotask(xA))}o(Ph,"scheduleAssetPump");function rp(e,t,n,r){let s=Rh(e,t,n),i=ep(s),l=Mh(i);if(i?l?(np(s),i.result=wi,i.failedAt=0,Kr.add(i)):Rn.delete(s)&&(Rn.set(s,i),Va.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:wi,failedAt:0},Kr.add(i)),Xn.set(s,i),i.listeners.add(r),Ph(),l)for(let c of i.listeners)c(i.result);else i.result!==wi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Xn.get(s)!==i||(Kr.delete(i)||i.result!==wi)&&Xn.delete(s)})}}o(rp,"subscribeAsset");function Ja(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Rn)n(s)&&np(r);for(let[r,s]of Xn)n(s)&&(Xn.delete(r),Kr.delete(s));Xd.set(Xd.get()+1)}o(Ja,"forgetAsset");
function op(){return ce(Xd)}o(op,"usePutBack");function Tt(e,t){let n=op(),r=He(Yt),s=He(tp),i=e?Rh(e,t,r):null,l=i&&!s?Mh(ep(i)):!1,c=De(d=>e&&!s?rp(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Gf(c,()=>i?ep(
i)?.result??wi:Bh)}o(Tt,"useAsset");function Nr(e,t){let n=He(Yt),r=Tt(e,t),{state:s,asset:i}=r,l=F(null);fe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Nr,"useAssetPreview");var sp=be(!1);function It(){return!!sp.get()}o(It,"isUpdating");function Xa(){return!!ce(sp)}o(Xa,"useUpdating");function ln(e){sp.set(!!e)}o(ln,"setUpdating");var cn="hermretro is updating. You can s\
tart again in a moment.";var Br=o(e=>e.key??e.path,"attachmentKey");function ip(e,t){let n=new Set(e.map(Br));return[...e,...t.filter(r=>!n.has(Br(r)))]}o(ip,"mergeAttachments");var _h=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ap=new Set(["openai-codex","openai-api"]),yo=o((e,t)=>ap.has(e)&&t?.fast===!0,"hasFastMode"),vi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!yo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var ki="chromatic_present_game",wo="chromatic_rom_build",Th=new Set([wo,"chromatic_web_preview"]),Za="chromatic_build_report",Rr="delegate_task";var el=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],cp="async_delegation_complete",yA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ze=o(e=>typeof e=="string"?e:"","text"),dn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Zn=o((e,t=220)=>{let n=Ze(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ai(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ai,"helperStatus");var Dh=o(e=>e.status!=="working","settled");function wA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(wA,"withTail");
function vA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(vA,"activityOf");function Oh(e={},t,n=Date.now()){let r=t.payload??{},s=Ze(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Dh(i))return e;let c=t.type==="subagent.complete",d=c?Ai(Ze(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ze(r.tool_name)?{name:r.tool_name,text:Zn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Zn(r.text)?{text:Zn(r.
text)}:null,m=dn(r.duration_seconds),h={id:s,parentId:Ze(r.parent_id)||i?.parentId||null,depth:dn(r.depth)??i?.depth??1,goal:Ze(r.goal)||i?.goal||"",model:Ze(r.model)||i?.model||null,delegationId:Ze(r.
delegation_id)||i?.delegationId||null,childSession:Ze(r.child_session_id)||i?.childSession||null,taskIndex:dn(r.task_index)??i?.taskIndex??0,taskCount:dn(r.task_count)??i?.taskCount??1,status:d,activity:vA(
i?.activity??null,t.type,p,u),tail:p?wA(i?.tail??[],p):i?.tail??[],summary:c&&Zn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[s]:h},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Oh,"reduceHelpers");function Gh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ze(s?.subagent_id),l=r[i];
if(!i||l&&Dh(l))continue;let c=Ai(Ze(s.status)),d=dn(s.started_at),p=Ze(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ze(s.parent_id)||l?.parentId||null,depth:dn(s.depth)??l?.depth??1,goal:Ze(s.goal)||l?.goal||"",model:Ze(s.model)||l?.model||null,delegationId:Ze(s.delegation_id)||l?.delegationId||null,childSession:Ze(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Gh,"rosterHelpers");function Ih(e,t){return{
index:dn(e.task_index)??t,status:Ai(Ze(e.status)||(e.error?"failed":"completed"),!0),summary:Zn(e.summary||e.error,400)||null,duration:dn(e.duration_seconds),subagentId:Ze(e.subagent_id)||null,model:Ze(
e.model)||null}}o(Ih,"outcomeOf");var lp=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Lh(e){if(!e||typeof e!="object")return null;let t=lp(e.results),n=Ze(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Zn(d,400)):[],s=lp(e.refused).map(Ih),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ze(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:lp(e.units).
map(d=>({delegationId:Ze(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>dn(p)!=null):[]})),results:t.map(Ih)}}o(Lh,"delegationOf");var kA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},AA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,SA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function EA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(EA,"metadataOf");function CA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(SA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ai(l[2],!0),summary:Zn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ai(t,!0),summary:Zn(
r,400)||null,duration:s?Number(s):null}]:[]}o(CA,"noticeTasks");function tl(e){return e?.display_kind?e.display_kind===cp:yA.test(Ze(e?.text??e?.content))}o(tl,"isHelperNotice");function nl(e,t=Ze(e?.
text)||Ze(e?.content)){let n=EA(e),r=Ze(e?.display_text)||Ze(n.display_text),s=AA.exec(r.trim()),i=CA(t),l=dn(n.task_count)??(i.length||1),d=(dn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?kA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ze(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Zn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(nl,"helperNotice");function rl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(rl,"noticesOf");function ol(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(ol,"noticedTask");var KA=new Set(["added","changed","removed"]),NA=new Set(["passed","failed","not run","blocked","needs review"]),BA=100,RA=9,MA=160,Qt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),as=o((e,t,n)=>Array.isArray(e)?e.map(r=>Qt(r,n)).filter(Boolean).slice(0,t):[],"lines");function dp(e,t,n=null){let r=Qt(e,MA);return r?{reason:r,notVerified:as(t,8,300),notCurrent:Qt(n,300)}:null}
o(dp,"normalizeUnfinished");function pp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(pp,"mergeUnfinished");function up(e){if(!e||typeof e!="object")return null;let t=Qt(e.title,60),n=Qt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Qt(s?.id,RA),text:Qt(s?.text,100),result:NA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,BA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:KA.has(s?.kind)?s.kind:"changed",text:Qt(s?.text,140),asset:Qt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Qt(s?.
check,80),question:Qt(s?.question,140),works:Qt(s?.works,32),issues:as(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:as(e.tested,6,100),untested:as(e.untested,6,100),
checks:r,difficulty:Qt(e.difficulty,240),notes:as(e.notes,3,200),suggestions:as(e.suggestions,4,60),unfinished:dp(e.unfinished,e.notVerified)}}o(up,"normalizeReport");var Si=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Fh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Si)],failed:t.filter(r=>r.result==="failed").map(
Si),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Si(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Fh,"reportLines");var ls=o((e,t)=>String(e??"")===Za?up(t):null,"rep\
ortOf");function Mn(e){if(e&&typeof e=="object")return e._multimodal?Mn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Mn,"toolResultObject");function jh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(jh,"toolBuildRef");function Uh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Uh,"jsonValue");function zh(e){let t=Uh(e);return t&&typeof t=="object"?t:null}o(zh,"callArgs");function pn(e,t,n){let r=zh(n);if(t==="to\
ol_call"){let s=Uh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:zh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(pn,"unwrapCalls");function sl(e){let t=Mn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(sl,"toolFailed");function PA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(PA,
"engineError");var _A=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],TA=16;function vo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of _A){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,TA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(vo,"stepArgs");function il(e,t,n=!0){let r=Mn(t),s=n&&e===wo?jh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Za&&i.ok===!0?up(i.report):null,
u=String(e??"")===ki&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===Rr?Lh(i):null;return{error:(c(i.error)??PA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?dp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}o(il,"stepInfo");function er(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(er,"withInfo");var al=be(null),fp=o(()=>al.get(),"buildShowing"),Mr=be({});function ds(e,t){let n=Mr.get();Mr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(ds,"injectBuildDraft");var Ge=be({}),ll=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Pr=be(new Set),Vt=new Map,Ei=o(e=>Vt.has(e),"isBuildSession"),cs=new Map,Wh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...el],ps=be(null),cl=o((e,{key:t,id:n,origin:r})=>ps.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),dl=o(()=>ps.set(null),
"closeHelperPanel"),qh=o(()=>typeof $n=="function"?$n():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function mp(){let e=xt()?.route;if(!e||
typeof G.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Xt(),et(e)??"default"]),n=cs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>G.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{cs.get(t)===r&&cs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",we(s).message)});cs.set(t,r),await r}o(mp,"retainChatRoute");function pl(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(pl,"detachedChat");function $h(){for(let n of cs.values())n.then(r=>r?.()).catch(
()=>{});cs.clear(),Vt.clear();let e=Ge.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=pl(s);Ge.set(n)}}o($h,"releaseBuildChats");async function nt(e,t={},n){
let r=xt();if(!r)throw new Cn;let{route:s}=r;return s?G.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):G.request(e,t,n)}o(nt,"chatRequest");function Hh(e=[]){let t=new Set(e);for(let[n,r]of Vt)t.
has(r)&&Vt.delete(n);for(let n of t)Ge.get()[n]&&Le(n,r=>({...pl(r),busy:!1,missing:!0,deleted:!0}))}o(Hh,"forgetDeletedChats");function Le(e,t){let n=Ge.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ge.set({...n,[e]:s})}o(Le,"patchChat");function Yh(e,t){return sh(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&ap.has(e?.provider)?{fast:e.fast}:
{}}}o(Yh,"newChatChoice");var Qh=new Map;async function ul(e,t){let n=Ge.get()[e];return n?.runtime?(Le(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:tr(e)):{ok:!1}}o(ul,"pic\
kBuildModel");async function tr(e,{confirmed:t=!1}={}){let n=Ge.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Le(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await nt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Le(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Le(e,c=>er(c,{model:r.model,provider:r.provider}))}r.effort&&(await nt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Le(e,l=>er(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await nt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Le(e,l=>er(l,{fast:s}))),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,m=c&&c!==r?c:null;return m?{...u,heldPick:m}:u});let i=Ge.get()[e];return i?.
heldPick&&!i.busy&&tr(e),{ok:!0}}catch(s){let{message:i}=we(s);return Qh.set(e,Date.now()),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),G.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(tr,"applyBuildPick");async function Vh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ge.get()[e];if((Qh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await tr(e)}return{ok:!0}}o(Vh,"settleBuildPick");function Jh(e){Le(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Jh,"cancelBuildPick");var IA=200;function DA(e){let t=rl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Rr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!ol(t,
s,i)))}))}o(DA,"helpersMayRun");async function Xh(e){let t=Ge.get()[e];if(!(!t?.runtime||!DA(t.items??[])))try{let n=await nt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Le(e,
r=>({...r,helpers:Gh(r.helpers,n.subagents)}))}catch{}}o(Xh,"refreshHelpers");async function fl(e,t){let n=Ge.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>nt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>we(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&G.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(fl,"stopHelpers");async function Zh(e,t,n=null){let r=Ge.get()[e]?.runtime;return r?nt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:IA,...n?{cursor:n}:{}}):
null}o(Zh,"readHelperTranscript");var OA=new Set(["signature","projection","data","type"]);function hp(e,t){if(Array.isArray(e))e.forEach(n=>hp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))OA.has(n)||hp(r,t)}}o(hp,"nestedReasoning");function GA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),hp(s,r);return n.join(`

`)}o(GA,"detailsText");function eg(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(eg,"displayRows");function tg(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??GA(n?.reasoning_details)}o(tg,"storedThough\
t");function gp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(gp,"settledThoughts");function ng(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(ng,"thoughtBeforeWords");function LA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(LA,"messageText");function FA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(FA,"matchingStep");function nr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=eg(n),c=new Map,d=!1,p=null,u=0,m=0,h=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,w,S,k)=>{let v={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:vo(y.args),report:ls(y.name,y.args),state:y.name===wo?"unknown":"done",startedAt:A},E=i[i.length-1];return r&&Object.assign(v,{sent:y.args,call:`${S}:${w}`,member:k}),E?.kind==="to\
ols"?E.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=LA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,S=w===null?null:w*1e3;if(y.role==="user"){if(!A.trim())continue;if(tl({...y,text:A})){let v=nl(y,A);b(),i.push({kind:"user",text:v.title,at:S,notice:v});continue}let k=y.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:S,followup:k})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++m,at:S,took:S&&h?(S-h)/1e3:null});let k=tg(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:S}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:S});for(let v of Array.isArray(y.tool_calls)?y.tool_calls:[]){let E=v?.id??null,M=v?.function?.name??v?.name,N=g?.get(
E)??0,R=pn(E,M,v?.function?.arguments??v?.args).map((C,O)=>x(C,S,E,N,O));g?.set(E,N+1),E&&c.set(E,{name:M,steps:R,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,v=y.name??
y.tool_name,E=c.get(k),M=pn(k,v,y.args),N=A||y.content,R=Mn(N),C=sl({result:R}),O=M.length===1&&(!E||E.steps.length===1),_=E?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
P;_&&(O||C)?P=E.steps.filter(K=>!E.finished.has(K)):P=M.map((K,D)=>{let I=FA(E,K,D,M.length)??x(K,S,k,(g?.get(k)??0)-1);return I.args=I.args??vo(K.args),r&&(I.sent=I.sent??K.args),I});for(let K of P)K.
finishedAt=S,S&&K.startedAt&&(K.duration=Math.max(0,(S-K.startedAt)/1e3)),O&&typeof k=="string"&&w!==null&&(K.resultCall={id:k,timestamp:w}),N&&(r&&(K.returned=N),K.info=il(K.name,N,O)??K.info,C?K.state=
"failed":K.state==="unknown"&&(K.info?.buildRef||R?.ok===!0||R?.structuredContent?.success===!0)&&(K.state="done")),E?.steps.includes(K)&&E.finished.add(K);E&&(_||E.finished.size===E.steps.length)&&c.
delete(k)}S&&(p=S),s&&(h=S)}if(t)for(let[y,{steps:A,finished:w}]of c)for(let S of A.filter(k=>!w.has(k)))Object.assign(S,{state:"running",callId:y,turn:null});else b();return i}o(nr,"historyItems");async function ml(e,t){let n=await Te(cm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ml,"requestBuildSnapshots");function hl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(hl,"snapshotFor");var zA=400;async function rg(e){let t=(await nt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(rg,"thoughtsShown");async function jA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===wo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ml(t,e).catch(()=>!1);return new Set(
r.filter(i=>hl(i,s)))}o(jA,"confirmedBuilds");function og(e,t,n,r){return[r.some(s=>s.held)?rg(n).then(s=>({shown:s,confirmed:new Set})):null,jA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(og,"historyAnswers");function sg(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ge.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,zA);Promise.all(t).then(r)})}o(sg,"answersSo\
on");function ig(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:gp(r,t)}o(
ig,"answered");async function ag(e,t){if(!Ge.get()[e]?.items.some(r=>r.held))return;let n=await rg(t);n!==null&&Le(e,r=>({...r,items:gp(r.items,n)}))}o(ag,"settleThoughts");var us=o(e=>e.items[e.items.length-1],"lastItem");function it(e){let t=us(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(it,"sea\
lText");function lg(e,t,n,r){let s=us(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...it(e).items,{kind:t,open:!0,text:n,at:r}]}}o(lg,"appendTe\
xt");function bp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(bp,"updateTool");function ko(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(ko,"touched");function UA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Rr&&r.state==="running"))return!0}return!1}o(UA,"waitsOnHelpers");function Ci(e,t){return e.activity===t?e:{...e,activity:t}}o(Ci,"withActi\
vity");function fs(e,t,n=Date.now()){let r=it(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
fs,"endTurn");function gl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(gl,"lostTurns");function cg(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>tl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(cg,"queuedTurns");var xp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function dg(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&us(e)?.kind===
"end"))return e;if(el.includes(t.type)){let i=Oh(e.helpers,t,s);return i===e.helpers?e:UA(e)?ko({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||us(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===cp){let d=nl(n);e={...it(e),items:[...it(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...it(e),items:[...it(e).items,d],queued:c}}return{...it(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return it(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?ko(Ci({...lg(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?ko(Ci(i?lg(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?ko({...e,items:ng(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?ko(Ci(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Ci(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?it(e):{...it(e),items:[...it(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?ko(Ci(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&bp(e,n.tool_id,p=>p)!==e)return e;let i=it(e),l=pn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:vo(p.args),report:ls(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=us(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return ko(bp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=pn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??vo(n.args),report:p.report??ls(p.name,i[0]?.args),state:sl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:il(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=bp(e,n.tool_id,l);return{...c!==
e?c:{...it(e),items:[...it(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:vo(p.args),report:ls(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&us(e)?.kind==="end")return e;let i=it(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),fs(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...it(e),waiting:!0,lastEventAt:s,items:[...it(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=er(e,n);if(!Array.isArray(n.pending))return i;let l=gl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,m)=>u.id!==c[m].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...it(e),items:[...it(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?fs(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(dg,"reduceChat");var rr=null;function pg(){rr??=new Map}o(pg,"startPromptChecks");function ug(){for(let e of rr.values())clearTimeout(e);rr=null}o(ug,"stopPromptChecks");function WA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(WA,"toolRunning");function qA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(qA,"mergeOpenRequests");async function $A(e,t){if(rr!==t)return;
t.delete(e);let n=Ge.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await nt("session.resume",{session_id:e,omit_messages:!0});if(rr!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Le(e,i=>{let l=qA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?fs(l,"complete"):
l}),rr===t&&!Ge.get()[e]?.busy&&Ge.get()[e]?.heldPick&&tr(e)}catch{if(rr!==t)return;Le(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}rr===t&&Ge.get()[e]?.busy&&ms(e,WA(Ge.get()[e])?2500:4e3)}}o($A,"\
checkOpenRequests");function ms(e,t=1200){let n=rr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{$A(e,n)},t))}o(ms,"schedulePromptCheck");var Ki={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function bl(e,t){let n=Ge.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ge.get()[e]?.openId===r,"active");Le(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await mp(),!s())return;let i=await nt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Vt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ge.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=nr(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Le(e,g=>({...er(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:cg(d,p),lost:gl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&ms(e),Xh(e);let h=og(e,t,l,u);for(let g of h)g.then(b=>{s()&&Le(e,x=>({...x,items:ig(x.items,b)}))});if(m){if(await sg(e,h),!s())return;Le(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=we(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Le(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(bl,"openBuildChat");
async function Ni(e){if(!Ge.get()[e]?.opening){for(let[n,r]of Vt)r===e&&Vt.delete(n);Le(e,pl),await bl(e)}}o(Ni,"reopenBuildChat");async function yp(e,t,n){await mp();let r=Yh(t,n),s=await nt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Vt.set(l,i),Le(i,d=>({...er(d,c),runtime:l,title:e,items:[]})),i}o(yp,"createBuildChat");async function Ao(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(It())return G.notify({kind:"warning",message:cn}),!1;if(!Ge.get()[e]?.runtime&&(await bl(e),It()))return G.notify({kind:"warning",message:cn}),
!1;let c=Ge.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Vh(e):{ok:!0},p=Ge.get()[e];if(i&&(p?.assetChange!==i||!ll(p)))return!1;let u=Date.now(),m=!!p?.runtime,h=!!p?.lost?.length,g=!!p?.busy||h,
b=qh(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Le(e,A=>({...A,
busy:m&&!h,activity:m&&!h?"thinking":A.activity,turnStartedAt:m&&!h?A.busy&&A.turnStartedAt?A.turnStartedAt:u:A.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...it(A).items,x]}));function y(A){let w={
kind:"error",text:A};l||(w.resend={text:t,shown:n,attachments:r}),Le(e,S=>{let k=fs({...S,items:[...S.items,w]},"error");return{...k,failedTurn:[{...x,followup:!1},w,k.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;ms(e);try{let A=r.
length?`${r.map(_h).join(`
`)}
${t}`:t,w=await nt("prompt.submit",{session_id:p.runtime,submission_id:b,text:A});g&&(w?.status==="queued"||w?.status==="streaming")&&Le(e,S=>{let k=S.items.findIndex(R=>R.submission===b);if(k===-1)return S;
let v={...S.items[k],followup:!1},E=S.items.filter(R=>R.submission!==b);if(w.status==="queued")return{...S,items:E,queued:[...S.queued??[],v]};let M=E.findIndex((R,C)=>C>=k&&R.kind==="end"),N=M===-1?k:
M+1;return{...S,items:[...E.slice(0,N),v,...E.slice(N)]}})}catch(A){let{message:w}=we(A);return y(w),/not.?found|4007|unknown session/i.test(w)&&Ni(e),!s}return!0}o(Ao,"sendBuildChat");async function wp(e){
let t=Ge.get()[e];t?.runtime&&await nt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(wp,"stopBuildChat");async function fg(e){let t=Ge.get()[e];if(!(!t?.runtime||t.resuming)){if(It()){G.
notify({kind:"warning",message:cn});return}Le(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await nt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of gl(s)){if(It()){Le(e,c=>({...c,resuming:!1})),G.notify({kind:"warning",message:cn});return}await nt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Le(e,l=>({...l,lost:[],resuming:!1})),i||await Ao(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Le(e,r=>({...r,resuming:!1,lostFailure:we(n).message}))}}}o(fg,"resumeBuildChat");async function vp(e,t,n){let r=Ge.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await nt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!we(l).notLoaded)throw l;if((await nt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=nt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=nt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ki[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Le(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){G.notify({kind:"error",
message:`Could not answer Hermes: ${we(l).message}`})}}o(vp,"answerBuildPrompt");function Pn(e){let t=xt();t&&typeof G.openSession=="function"&&G.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>G.notify({kind:"error",message:`Could not open the chat: ${we(n).message}`}))}o(Pn,"openInFullChat");var kp=o(e=>ll(e)&&!e.assetChange,"canSendAssetChange");async function mg(e,t,n,r){if(!kp(Ge.get()[e]))return!1;let s={path:r[0].path,text:n};Le(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ge.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Ja(s.path),Le(e,m=>({...m,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ge.
listen(d);try{return c=await Ao(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(mg,"sendAssetChange");async function hg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Te(lm,{game:e,...t},6e4)}catch(d){return i(),G.notify({kind:"error",message:`Could not confirm restore of ${n}: ${we(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return G.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),G.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return G.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return G.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${we(d).message}`}),!0}return G.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(hg,"restoreProjectBuild");function gg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(gg,"ago");function un(e,t=1e3){let[n,
r]=B(()=>Date.now());return T(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(un,"useNow");function hs(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(hs,"spanWords");function Bi(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Bi,"clock");function gs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(gs,"timeOfDa\
y");function bs({since:e}){let t=un(!!e);return e?Bi(t-e):""}o(bs,"Elapsed");function bg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(bs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(bg,"BuildPill");var HA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function xg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=B(!1),[d,p]=B(null),[u,m]=B(null),[h,g]=B(!1),b=F(null);T(()=>{
if(!l){m(null);return}let k=!0;p(null),ml(n.id,r).then(M=>k&&p(M)).catch(()=>k&&p(!1));let v=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),E=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",E),()=>{k=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",E)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(k=>({build:k,snapshot:hl(k,d),key:k.key})),A=y.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(y.map(k=>k.snapshot?.
id)),S=[];for(let k of Array.isArray(d)?d:[]){let v=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,M=k.reason==="before-restore"||Number.isFinite(k.backup?.at),N=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,R=new Date(N);(M||E&&!w.has(v))&&Number.isFinite(N)&&Number.isFinite(R.getTime())&&S.push({key:`snapshot:${v}`,snapshot:{id:v},at:N,savedAt:HA.format(R),backup:M})}return y.
push(...S.sort((k,v)=>v.at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(L,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(L,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:v,key:E,savedAt:M,
backup:N})=>{let R=k===x,C=k===A,O=!k||k.state!=="failed"&&!(C&&R&&n.state!=="changed"),_=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,P=k?.title??(N?"Before-restore backup":"Saved snaps\
hot"),K=k?`build #${k.n}`:`${P.toLowerCase()} from ${M}`,D=k?[k.endAt?gs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":C?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):N?`${M} · ${v.id}`:M;return f("div",{className:R?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":R?"":" old"}`,children:`#${k.n}`}):a(L,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:D})]}),u?.key===
E?f("span",{className:"cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${K}`,disabled:h||t||!_||!O,onClick:o(async()=>{g(!0);try{await i(v,K,k?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:h?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:o(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[k?a(j,{onClick:o(()=>{c(!1),s(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,O?a(Ct,{label:t?`Wait until ${Se} finishes`:v?`Put the game back to ${K}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:o(
()=>m({key:E,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(xg,"BuildsMenu");var xl=new Map,Ri;function YA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ri??=new IntersectionObserver(n=>{for(let r of n)xl.get(r.target)?.(r.isIntersecting)}),xl.set(e,t),Ri.
observe(e),()=>{xl.delete(e),Ri.unobserve(e),xl.size||(Ri.disconnect(),Ri=null)}}o(YA,"observe");function xs(e=!0){let t=F(null),[n,r]=B(!1);return T(()=>e&&t.current?YA(t.current,r):void 0,[e]),[t,n]}
o(xs,"useOnScreen");var QA={get:o(()=>null,"get")};function yg(e,t){let n=ce(G.state.profile??QA),r=bt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ne({queryKey:[$,"gameImage",r,i,s],queryFn:o(async()=>{let c=await yt(
gm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(yg,"useGameImageQuery");function _r(e,t){return yg(e,t).image}o(_r,"useGameImage");function Tr(e){let[t,n]=xs(!!e?.imageVersion),{image:r,pending:s}=yg(
e,n);return[t,r,s]}o(Tr,"useVisibleGameImage");function ys({game:e,...t}){let[n,r,s]=Tr(e);return a(Jt,{...t,image:r,imageRef:n,pending:s})}o(ys,"Cartridge");function Jt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,m=e?.cover,h=F(!1);return h.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!m?f("span",{className:"nocover",children:[a(L,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(L,{name:"play",
size:22})})},"hov"):null]})}o(Jt,"CartridgeButton");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Nt,"watchSize");function At(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(At,"formatBytes");var Ap=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Mi(e){return`Build ${Ap(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Mi,"buildPrompt");var Sp={gbstudio:"GB Studio",gbdk:"GBDK"},Pi={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function wg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Sp[e.kind]??e.kind??null:null,e.rom?.size?At(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${gg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(wg,"gameMeta");function vg(e){return`The last build of ${Ap(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(vg,"fixPrompt");function kg({game:e}){let[t,n]=Tr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(L,{name:e?"game":"sparkle",size:12})})}o(kg,"SwitcherThumb");function Ag(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Pi[i.state]??Pi.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Ag,"switcherEntries");var Ep=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),VA=o(e=>(Pi[e.state]??Pi.unbuilt)[1],"libraryWhen");function Sg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,m]=B(!1),[h,g]=B("menu");T(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),p())},[d?.seq]);let[b,x]=B(""),[y,A]=B(null),w=F(null),S=F(null),k=e.filter(Y=>Y.key!==n),v=k.filter(Y=>Y.state?.waiting).length,E=k.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,M=k.some(Y=>Y.state?.unread),N=b.trim().toLowerCase(),R=N?t.filter(Y=>Y.title.toLowerCase().includes(N)):t,C=o(()=>{m(!1),g("menu"),x(""),A(null)},"close");T(()=>{if(!u)return;let Y=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),Q=o(U=>{w.current&&!w.current.contains(U.target)?C():y&&!U.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),q=o(U=>{if(U.key==="Escape")U.preventDefault(),y?A(null):h==="library"?(g("menu"),x("")):(C(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(U.key==="ArrowDown"||U.key==="\
ArrowUp"){let ae=Y(),de=ae.indexOf(document.activeElement);U.preventDefault(),ae[(de+(U.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",Q),
window.addEventListener("keydown",q),()=>{document.removeEventListener("mousedown",Q),window.removeEventListener("keydown",q)}},[u,h,!!y]),T(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(Q=>Q.
getAttribute("aria-current")==="true")??Y[0])?.focus?.()}},[u,h,y?.key]);let O=o(Y=>{C(),s(Y)},"pick"),_=o((Y,Q,q)=>{if(!Y.stored)return;let U=S.current?.getBoundingClientRect?.();A({key:Y.key,x:U?Q-U.
left:16,y:U?q-U.top:16})},"openMenuAt"),P=y?e.find(Y=>Y.key===y.key):null,K=P?f("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:o(()=>{C(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(L,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{C(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(L,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,I=e.filter(Y=>Y.game).map(Y=>Y.title),z=I.length?I.length===1?`${I[0]} is already open above.`:I.length===2?`${I[0]} and ${I[1]} are already open above.`:
`${I.length} games you’re editing are already open above.`:null,H=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>O("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(L,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(L,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(L,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,Q)=>f("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.
state?.waiting?" wait":""}`,onClick:o(()=>O(Y.key),"onClick"),onContextMenu:o(q=>{Y.stored&&(q.preventDefault(),_(Y,q.clientX,q.clientY))},"onContextMenu"),onKeyDown:o(q=>{if(Y.stored&&(q.key==="Conte\
xtMenu"||q.shiftKey&&q.key==="F10")){q.preventDefault();let U=q.currentTarget.getBoundingClientRect();_(Y,U.left+40,U.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(kg,{game:Y.game}),
f("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),Ep(Y.state),Q<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",Q+1]}):null]},Y.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],X=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(L,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(Y=>x(Y.target.value),"onChange"),onKeyDown:o(Y=>{Y.key==="Enter"&&R[0]&&(Y.preventDefault(),O(R[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:R.map(Y=>f("button",{className:"cs-b-game",onClick:o(()=>O(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(kg,{game:Y}),f("span",{className:"nm",children:[a("b",{children:Y.
title}),a("small",{children:VA(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),R.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:N?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?C():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(L,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>m(!0),"onClick"),title:k.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${v} needs you`}):E?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:S,role:"menu",children:[...h==="library"?X:H,K]}):null]})}o(Sg,"BuildSwitcher");var Cp=126,Eg=560;function JA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(JA,"shelfOrder");function XA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(XA,"labelNote");function ZA(e,t,n){let r=Math.max(1,Math.floor((e+26)/Cp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(ZA,"shelfFit");function Cg({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=B({width:5*Cp,height:Eg});T(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let m=o(()=>l({width:Math.min(u.clientWidth-48,8*Cp),height:u.clientHeight}),
"measure");return m(),Nt(m,u)},[]);let c=JA(e);if(!c.length||i.height<Eg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,ZA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ys,{game:u.game,label:`${u.title}, ${u.sub}`,note:XA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[Ep(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Cg,"CartShelf");var So=new Map;function Kp(e,t){e===t||!So.has(e)||(So.set(t,So.get(e)),So.delete(e))}o(Kp,"moveKeptState");function _i(e,t){let[n,r]=B(()=>e!=null&&So.has(e)?So.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&So.set(e,c),c}),"set")]}o(_i,"useKeptState");var wt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ws=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),vs=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function yl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||wt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(L,{name:"close",size:10})}):null]})}o(yl,"AttachmentCh\
ip");var ks=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Kg=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Ng=new WeakMap;function Ir(e,t){let n=t?t.join(","):"plain",r=Ng.get(e);if(r||(r=new Map,Ng.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Kg.has(u)){let m=d[Kg.get(u)];c[p]=m>>16&
255,c[p+1]=m>>8&255,c[p+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Ir,"paintSheet");function Np(e){return e<16?0:e/2-8}o(Np,"spriteOriginX");function or(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Np(r);for(let u of n??[]){let m=p+(Number(u.x)||0),h=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-m-8:m,x=s-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(or,"drawSpriteFrame");function wl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(wl,"spriteAnimations");function As(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(As,"spriteFrameMs");function Ti({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Nr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Dr,{animate:n==="lg",loaded:i})})}o(Ti,"AssetThumb");function eS({loaded:e,animate:t=!1}){let n=F(null),r=Eo(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=B(0),p=As(s.animSpeed);T(()=>{if(!l)return;let b=setInterval(()=>d(x=>(x+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,m=l?
!!i.flip:!!s.standing?.flip,h=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return fe(()=>{let b=n.current,x=b?.getContext?.("2d");if(!x||!r)return;let y=4;b.width=h*y,b.height=g*
y,x.imageSmoothingEnabled=!1,x.clearRect(0,0,b.width,b.height);let A=Ir(r,s.palette??null);u?.length?or(x,A,u,{flip:m,height:g,left:0,scale:y,top:0,width:h}):x.drawImage(A,0,0,s.frameWidth??h,s.frameHeight??
g,0,0,h*y,g*y)},[r,u,m,h,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${h} / ${g}`}})}o(eS,"SpriteImage");function Dr({loaded:e,animate:t=!1}){return e.
sprite?a(eS,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Dr,"SheetFrame");function Ss({asset:e}){let{state:t,asset:n}=Tt(e.path,e.version);return t==="ok"?a(Dr,{loaded:n}):null}
o(Ss,"AssetImage");function Bg({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(Ti,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Bg,"AssetStrip");var Bp=new WeakMap;
function Eo(e,t=null){let[n,r]=B(()=>(t&&Bp.get(t))??null);return T(()=>{let s=(t&&Bp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Bp.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Eo,"useImage");function Rg({image:e,frame:t,scale:n}){let r=F(null);return fe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Rg,"FrameCanvas");var vl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Mg=/(^|\s)@([^\s@]{0,40})$/;function Pg({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(tS,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:vl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}o(Pg,"MentionPicker");function Es(e,t){let[n,r]=B(null);return T(()=>{if(!e){r(!1);
return}let s=!0;return Te(Uf,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Es,"useProjectAssets");function tS({asset:e}){let{state:t,
asset:n}=Tt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Dr,{loaded:n}):null})}o(tS,"AssetTile");function _g(e,t){Kp(`draft:${e}`,`draft:${t}`),Kp(`attached:${e}`,`attached:${t}`)}o(_g,"moveBuildDraft");function kl(e,t,n=""){let r=Mr.get(),s=r[e];Mr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(kl,"attachToBuild");function Tg({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:m=null,draftKey:h=null}){let[g,b]=_i(
h&&`draft:${h}`,""),[x,y]=_i(h&&`attached:${h}`,[]),[A,w]=B(null),[S,k]=B(0),v=ce(Mr)[i??""]??null,E=F(null),M=Es(A&&d?d.id:null,A?"open":"closed"),N=(A?.query??"").toLowerCase(),R=Array.isArray(M)?M.
filter(K=>!N||String(K.name).toLowerCase().includes(N)||String(K.file??"").toLowerCase().includes(N)).slice(0,8):M===!1?[]:null;T(()=>{v&&!v.used&&(Mr.set({...Mr.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&y(K=>ip(K,v.attach)),v.text&&b(K=>K.trim()?`${K.trimEnd()}
${v.text}`:v.text),ks(()=>E.current?.focus?.()))},[v?.seq,i]),fe(()=>{let K=E.current;K&&(K.style.height="auto",K.style.height=`${Math.min(K.scrollHeight,200)}px`)},[g]);let C=o((K,D)=>{let I=d?Mg.exec(
K.slice(0,D??K.length)):null;I?(w({start:(D??K.length)-I[2].length-1,query:I[2]}),k(0)):w(null)},"track"),O=o(K=>{if(!K||!A||t)return;let D=E.current,I=D?.selectionStart??g.length,z=`${g.slice(0,A.start)}${g.
slice(I)}`.replace(/^\s+$/,"");b(z),y(H=>ip(H,[{path:K.path,name:K.name}])),w(null),ks(()=>{D?.focus?.(),D?.setSelectionRange?.(A.start,A.start)})},"choose"),_=o(()=>{let K=E.current,D=K?.selectionStart??
g.length,I=g.slice(0,D),z=I&&!/\s$/.test(I)?" @":"@",H=`${I}${z}${g.slice(D)}`;b(H),w({start:D+z.length-1,query:""}),k(0),ks(()=>{K?.focus?.(),K?.setSelectionRange?.(D+z.length,D+z.length)})},"openPic\
ker"),P=o(async()=>{let K=g.trim();!K&&!x.length||t||p&&!await r(K,x)||(b(""),y([]),w(null),p||r(K,x))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ct,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,m,A&&d&&!t?a(Pg,{index:S,items:R,onHover:k,onPick:O,query:A.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(K=>a(yl,{item:K,disabled:t,onRemove:o(D=>y(I=>I.filter(z=>Br(z)!==Br(D))),"onRemove")},Br(K)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(K=>{b(K.target.value),C(K.target.value,K.target.selectionStart)},"onChange"),onKeyDown:o(K=>{if(A&&d){let D=R?.length??0;if(K.key==="Escape"){K.preventDefault(),w(null);return}if(D&&
(K.key==="ArrowDown"||K.key==="ArrowUp")){K.preventDefault(),k(I=>(I+(K.key==="ArrowDown"?1:D-1))%D);return}if(D&&(K.key==="Enter"||K.key==="Tab")&&!K.shiftKey){K.preventDefault(),O(R[Math.min(S,D-1)]);
return}}K.key==="Enter"&&!K.shiftKey&&!K.nativeEvent?.isComposing&&(K.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:E,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(Ct,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:_,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(Ct,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:P,type:"button",children:[
a(L,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Tg,"BuildComposer");var Or=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Gr=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Lr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Or,["ultra","Ultra","Maximum reasoning"]]:Or).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Lr,"effort\
Levels");var Cs=o(e=>Or.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function dt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(dt,"modelName");
var Ks=o(e=>{let{name:t,tags:n}=dt(e);return[t,...n].join(" ")},"modelTitle"),Ig=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Fr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Fr,
"providerMarks");var nS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},rS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},oS=new Map(Object.entries(rS).flatMap(([e,t])=>t.map(n=>[n,e]))),Dg=o(e=>nS[oS.get(String(e??"").toLowerCase())]??null,"providerBrand");var sS=[`${$}-session`,"page-art"];function fn(e=null){let{data:t}=Ne({queryKey:sS,queryFn:o(()=>e(wm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(fn,"usePageArt");function Al(e){let t=fn()?.logos,n=Dg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Al,"useProvider\
Logo");function en({slug:e,letters:t,className:n,fallback:r}){let s=Al(e),i=Of().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(en,"ProviderMark");var Gg="buildModel",Rp=be({saves:0,unsaved:null});function iS(e){let t=We(e,Gg);return t&&typeof t=="object"?t:{}}o(iS,"saved");function Pp(e,t){Rp.set({saves:Rp.get().saves+1,unsaved:ve(e,Gg,t)?null:
t})}o(Pp,"saveDraftModel");var aS=o((e,t)=>!e||!Gr(e)&&Lr(e).some(([n])=>n===t),"effortAllowed");function Og({effort:e,...t},n){return e&&aS(n,e)?{...t,effort:e}:t}o(Og,"withEffort");var Sl=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),El=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Mp=o((e,t,n)=>El(e,t)?.capabilities?.[n]??null,"modelCaps"),Cl=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function _p(e,t){let{unsaved:n}=ce(Rp),r=Sr(null,t),s=n??iS(e),i=[s,r.data].find(u=>Ud(r.data,u)),l=Sl(r.data),c=Mp(l,i?.provider,i?.model),d=Og({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Cl(u,r)||Pp(e,Og(u,Mp(l,u.provider,u.model)))},"update"),r]}o(_p,"useDraftPick");function Kl(e){let[t,n,r]=_p(
e,!0),s=pe(()=>Sl(r.data),[r.data]),i=El(s,t.provider)?.slug??t.provider,l=Mp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:yo(i,l),effortOpen:Cl(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...vi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Kl,"useNewChatModel");var Co="*starred",zr=o((e,t)=>`${e}:${t}`,"starKey");function Lg(e,t,n,r){return pe(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||dt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Co)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(zr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Lg,"useModelRows");function Fg({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Co,"Starred",a(L,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(en,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
L,{name:"add",size:14})}):null]})}o(Fg,"ProviderRail");function lS({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=dt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(L,{name:"check",size:11}):null}):null,a(en,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(L,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(L,{name:i?"star-full":"star-empty",size:12})})]})}o(lS,"ModelRow");function zg({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:m,onStar:h,empty:g,withProvider:b}){let x=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(L,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),m(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(lS,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:m,onStar:h,row:A,starred:u.has(zr(A.provider,A.model)),withProvider:b},zr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(zg,"ModelList");
var Ii=o(e=>()=>{e(),G.navigate?.("/settings?tab=providers")},"connectProvider");function Nl(e){let[t,n]=B(()=>{let s=We(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),ve(e,"buildModelStars",[...i])},
"toggle")]}o(Nl,"useModelStars");function Bl(e,t,n=null){let[r,s]=B(null),[i,l]=B(""),c=r===Co||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Lg(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(m=>{s(m),l("")},"openTab"),query:i,setQuery:l}}o(Bl,"useModelBrowse");function cS({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Co)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(cS,"listHead");function dS({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Co?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(dS,"\
listEmpty");function Rl({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:m,known:h,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:w,openTab:S,query:k,setQuery:v}=e,E=t.find(M=>M.slug===y)??null;return[a(Fg,{marks:n,onConnect:d,onTab:S,providers:t,tab:w?null:y},"rail"),a(zg,{empty:dS(e,u,m,h),full:x,groups:A,
head:cS(e,E,g,p),many:b,marks:n,onChoose:c,onStar:o(M=>s(zr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&y===Co},"list")]}o(
Rl,"ModelBrowser");var Tp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Ml(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Tp[e.key]&&r.length?r[(s+Tp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Ml,"moveFocus");function Di(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Tp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Di,"radioProps");var pS="Quicker replies. Uses more of your plan";function jg({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Gr(e),l=Lr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:dt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],m)=>f("button",{...Di(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&s(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(L,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(jg,"EffortColumn");function Ug({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(L,{name:"zap",size:11},"zap"),"Fast"],pS]].map(([c,d,p,u],m)=>a("button",{...Di(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(L,{name:"chevron-right",size:11},"go")]})]})}o(Ug,"SpeedBar");var uS=560,fS=500,mS=440;function hS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(hS,"panelArea");function Wg({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[x,y]=B(!1),[A,w]=Nl(e),S=F(null),k=F(null),v=i?.data,E=pe(()=>Sl(v),[v]),M=b?null:v,
N={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},R=pe(()=>Fr(E),[E]),C=El(E,N.provider),O=C?.
slug??N.provider,_=!!(v&&N.provider&&!C&&Array.isArray(v.providers)),P=C?.capabilities?.[N.model]??null,K=Bl(E,A,C?.slug),D=!K.needle&&K.activeTab===O&&yo(O,P),I=N.model?dt(N.model).name:"Default mode\
l",[z,H]=B(null),X=!!(z&&z.width<fS),Y=!!(z&&z.width<mS);fe(()=>{if(!x||!S.current?.getBoundingClientRect){H(null);return}let U=o(()=>{if(!S.current)return null;let re=S.current.getBoundingClientRect().
left,{start:Ae,end:W,clip:Z}=hS(S.current),oe=Math.min(uS,W-Ae-24),ke=Math.max(Ae+12-re,Math.min(0,W-12-re-oe));return H(he=>he&&he.left===ke&&he.width===oe?he:{left:ke,width:oe}),Z},"measure"),ae=U(),
de=typeof ResizeObserver=="function"&&ae?new ResizeObserver(()=>U()):null;return de?.observe(ae),window.addEventListener("resize",U),()=>{de?.disconnect(),window.removeEventListener("resize",U)}},[x]),
T(()=>{if(!x)return;K.openTab(null),ks(()=>k.current?.focus?.());let U=o(de=>{S.current&&!S.current.contains(de.target)&&y(!1)},"away"),ae=o(de=>{de.key==="Escape"&&(de.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",U),window.addEventListener("keydown",ae),()=>{document.removeEventListener("mousedown",U),window.removeEventListener("keydown",ae)}},[x]),T(()=>{s&&y(!0)},
[s?.message]);let Q=o(U=>{y(!1),!m&&(b||U.model!==N.model||U.provider!==O)&&l(vi(N.fast,U),U)},"choose"),q=o(()=>y(!1),"close");return f("div",{className:"cs-b-mp",ref:S,children:[f("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${_?" warn":""}`,disabled:m,onClick:o(()=>y(!x),"onClick"),title:N.model?`${N.model} · ${C?.name??N.provider??""}`:"Model and \
effort",type:"button",children:[_?a(L,{name:"warning",size:12}):a(en,{className:"cs-b-mp-mark",letters:R.get(C?.slug)??Ig(O),slug:O}),a("span",{className:"cs-b-mp-name",children:_?`${N.provider} is si\
gned out`:I}),_?null:a("span",{className:"cs-b-mp-dot",children:"·"}),_?null:a("span",{className:"cs-b-mp-effortname",children:Cs(N.effort)}),!_&&N.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(L,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,
a(L,{name:"chevron-down",size:11})]}),x?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${X?" narrow":""}${Y?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:
void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(j,{onClick:p,size:"sm",children:"Use it"}),a(j,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(Rl,{browse:K,failed:i?.isError,known:!!v,marks:R,narrow:X,onChoose:Q,onConnect:Ii(q),onStar:w,picked:o(U=>U.model===N.model&&
U.provider===O,"picked"),providers:E,search:k,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(jg,{caps:P,disabled:m||h,narrow:X,onEffort:c,shown:N})]}),
a(Ug,{disabled:m||!!s,fast:N.fast,held:r,narrow:X,onFast:o(U=>d(U,{model:N.model,provider:N.provider}),"onFast"),onManage:Ii(q),speed:D})]}):null]})}o(Wg,"ModelPicker");function qg({ctx:e,stored:t,chat:n,
disabled:r}){let s=Sr(n?.runtime??null);return a(Wg,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Jh(
t),"onCancelConfirm"),onConfirm:o(()=>{tr(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{ul(t,{effort:i})},"onEffort"),onFast:o(i=>{ul(t,{fast:i})},"onFast"),onPick:o((i,l)=>{ul(t,{...i,fastOk:yo(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(qg,"ChatModelPicker");function Ip({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Wg,{ctx:e,draft:!0,disabled:i,effortLocked:!Cl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Ip,"DraftModelPicker");var Dp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var $g=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Op=o((e,t,n="a file")=>r=>{let s=wt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
gS={music:"music",sound:"sound","music sound":"music and sound"},bS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?gS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),xS={...Dp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:bS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${$g(e)} guide`,`Read the ${$g(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Op("Writing","Wro\
te"),patch:Op("Editing","Edited"),read_file:Op("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=wt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Oi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Dp))t===null&&Oi.add(e);var Gp=new Set(["rom_build","web_build","web_preview","present_game"]),Lp=/\.(png|gif|jpe?g|webp)$/i,
ft=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Dt(e){let t=ft(e.name),n=xS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Dt,"stepWords");function Hg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(ft(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Hg,"stepDetail");function Yg(e,t){return typeof e!="string"||!Lp.test(e)?null:ws(e)?e.replace(/^file:\/\//,""):vs(t,e)}o(Yg,"image\
Path");function Qg(e,t){return e.state!=="done"||!ft(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Yg(n,t)).filter(n=>n&&sr(n)==="Playtest frame")}o(Qg,"capturedFrames");function Vg(e,t){
let n=[],r=o(s=>{let i=Yg(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Vg,"stepImages");function sr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(sr,"assetKind");var yS=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Jg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(yS)){let i=s[2].trim().replace(/^file:\/\//,""),l=ws(i)?
i:vs(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Jg,"replySegments");function Gi(e,t){return e.flatMap(n=>Jg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:sr(r.path),step:"In th\
e reply",at:n.at??null})))}o(Gi,"replyAssets");function wS({asset:e,line:t,onOpen:n,featured:r}){let s=Ka(),{state:i,code:l,asset:c}=Nr(e.path,e.version);if(i==="none")return ri?a(ri,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Dr,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(wS,"ReplyImage");var tn=kr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Jg(e.text,t),i=Gi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(h=>h.path===c.path),u=a(wS,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(ri?a(ri,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var jr=zt({aside:null,quiet:!1,tail:null}),Li=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],_n=Object.fromEntries(Li),Ko=["style","title","cover"],Pl="Approved: ",vS=new RegExp(`^${Pl}(${Li.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Xg=o(e=>vS.test(e),"isApproval");function Zg(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Zg,"planStep");var eb=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function ir(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(ir,"deriveTurns");function Fi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.
kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.kind==="tools")for(let M of E.tools){let N=ft(M.name),R=N==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;R&&(l=R,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!Oi.has(N)&&!(N==="clarify"&&d)&&n.push({type:"step",tool:M})}else E.kind==="cla\
rify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?s.push(E):E.kind==="end"&&(i=E);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
E=>E.type!=="text"),m=u===-1||u>=p?p:u,h=Math.max(m,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,p),x=[...n.slice(m,h),...n.slice(p)].map(E=>E.type==="text"?{type:"note",
item:E.item}:E),y=x.filter(E=>E.type==="step").map(E=>E.tool),A=[],w=[];for(let E of y){let M=Qg(E,t),N=new Map;for(let R of Vg(E,t)){let C=A.findIndex(P=>P.path===R),O=AS.test(ft(E.name))&&(C===-1||A[C].
looked);C!==-1&&A.splice(C,1);let _={path:R,version:E.id,kind:sr(R),step:Dt(E)[1],at:E.startedAt??null,looked:O};A.push(_),N.set(R,_),!M.length&&!O&&_.kind==="Playtest frame"&&w.push(_)}for(let R of M)
w.push(N.get(R))}let S=y.filter(E=>Gp.has(ft(E.name))),k=S[S.length-1]??null,v=[...y].reverse().find(E=>ft(E.name)==="present_game"&&E.state==="done")??null;return{intro:g.map(E=>E.item),outro:b.map(E=>E.
item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:w,built:S.some(E=>E.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:zp(Fp(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:pp(l?.unfinished,v?.info?.unfinished),running:y.find(E=>E.state==="running")??null}}o(Fi,"turnPart\
s");var kS=new Set(["rom_build","web_build"]);function Fp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)kS.has(ft(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Fp,"lastCompile");function zp(e){return e?e.state==="done"?"built":e.state:null}o(zp,"compileState");function tb(e){return ft(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(tb,"isGameBuild");function _l(e){let t=[];return e.forEach((n,r)=>{let s=Fp(n),i=zp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind===
"tools")for(let g of h.tools){ft(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ft(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])sr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),m=Xg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!pp(l?.unfinished,c),buildRef:tb(s)?s.info?.buildRef??
null:null,resultCall:tb(s)?s.resultCall??null:null,thumb:p})}),t}o(_l,"buildHistory");function nb(e){let t=zp(Fp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Gp.has(ft(r.name))))}o(nb,"turnBuilt");var AS=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Tl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Gi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Tl,"madeAssets");var SS={failed:"error",stopped:"debug-stop",unknown:"question"},ES=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),No=kr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Dt(t),d=t.state==="running",p=Hg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(L,{name:SS[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ft(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Bg,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:hs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),ES);var CS=[];function rb(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(No,{assets:CS,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(tn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Oi.has(ft(l.name))));return s(),n}o(rb,"workBlo\
cks");var KS=o(e=>e.name===Rr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),sb=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(KS):[]),"spawnSteps"),Il=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),ob=o((e,t)=>!!Il(e)&&Il(e).slice(0,400)===Il(t).slice(0,400),"sameGoal");function ib(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Il(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(ib,"helperOf");function NS(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(E=>E.index===g)??null,x=i?.results.find(E=>E.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",w=o(E=>y?E.id===y:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?ob(E.goal,A):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&ob(E.goal,A)),"matc\
hes"),S=b?null:t.find(E=>!n.has(E.id)&&w(E))??null;S&&n.add(S.id);let k=i?ol(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:A};m.push(ib(`${e.id}:${g}`,g,A,{found:S,task:k,result:x,id:y,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}o(NS,"spawnHelpers");function BS(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(BS,"noticedHelper");function RS(e){let t=e.flatMap(sb).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(RS,"namedIds");function Dl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:RS(e),notices:rl(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=sb(d).reverse().map(u=>NS(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>ib(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:BS(i,d.user.notice)}:null;(u.length||m)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(h=>h.stepId),notice:m})}return c}o(
Dl,"helperGroups");var MS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Ol(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&MS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Ol,"findHelper");function ab(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(ab,
"withoutHelperSteps");var PS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function _S(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return PS.find(([l])=>l.test(i))?.[1]??null}o(_S,"helperProvider");var TS=o(()=>null,"NO\
NE"),zi=zt(TS);function Gl(e){let n=Sr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return pe(()=>{let i={model:r,provider:s};return l=>_S(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(Gl,"useHelperProviders");var lb=o(e=>He(zi)(e),"useHelperProvider");function Bo({status:e,model:t=null}){let n=lb(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(en,{className:"cs-b-hp-logo",slug:n,fallback:a(L,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Bo,"HelperAvatar");var cb="buildHelperWidth",Ll=320,fb=420,db=16,pb=o(e=>Number.isInteger(e)&&e>=Ll?e:null,"saved"),ub=o((e,t)=>Math.round(Math.max(Ll,Math.min(e,t-fb))),"fitWidth");function mb(e){let[t,n]=B(()=>pb(We(e,
cb))),r=De((s,i=!0)=>{let l=pb(s);n(l),i&&ve(e,cb,l)},[]);return[t,r]}o(mb,"useHelperWidth");var hb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function IS(e){let[t,n]=B({now:null,max:null});return fe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Ll,i.clientWidth-fb);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Nt(l,s,i)},[]),t}o(IS,"useBounds");function gb({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=B(!1),l=IS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Ll,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?db:p.key==="ArrowRight"?-db:0;if(u&&!r.current){p.preventDefault();let{
room:m,width:h}=d(p.currentTarget),g=ub(h+u,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=ub(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(gb,"PanelEdge");var Fl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function bb({name:e,text:t},n){let r=Dt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(wt(t))?`${r} · ${t}`:r}o(bb,"toolLine");function xb(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?bb(t,!t.done):t?.text??""}o(xb,"helperLine");function yb(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>bb(n,t&&r===e.tail.length-1))}o(yb,"helperTail");function ar(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(ar,"helperElapsed");function wb(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>ar(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&ar(l,t)!=null?l.startedAt+ar(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(wb,"groupElapsed");var Ur=o(e=>e==null?"":hs(e),"elapsedWords");var DS=2500,OS=10;function GS(e,t,n,r){let[s,i]=B([]);return T(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let m=!0;try{for(let h=0;h<OS;h++){let g=await Zh(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(h){m=!we(h).notLoaded}!l&&r&&m&&(c=setTimeout(u,
DS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(GS,"useHelperTranscript");function vb({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=He(Yt),l=e?.items,c=e?.helpers,d=pe(()=>ir(
l??[]),[l]),p=pe(()=>Ol(Dl(d,c),n),[d,c,n]),u=p?.status==="working",m=un(u),h=Gl(e),g=GS(t,e?.runtime??null,p?.id??null,u),b=pe(()=>nr(g,u).filter(S=>S.kind!=="user"),[g,u]),x=F(null),y=F(!0);if(fe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),T(()=>{p||dl()},[p]),!p)return null;let A=Fl[p.status],w=Ur(ar(p,m));return a(zi.Provider,{value:h,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(gb,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Bo,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${dt(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:dl,type:"button",children:a(L,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
S=>{let k=S.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...rb(b,i),!u&&p.summary&&!b.some(S=>S.kind==="assistant")?a(tn,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Bo,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(j,{onClick:o(()=>{fl(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:dl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(vb,"HelperPanel");async function Tn(e){let t=await Te(am,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Tn,"buildRpc");var jp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],LS=["Right","Left","Up","Down"],FS=/^(.*?)\s*\b(right|left|up|down)$/i,ji=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function kb(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>jp.some(([p])=>p===d.kind)).map(d=>i(ji(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...jp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(kb,"pieceSections");function zl(e){let t=[];for(let n of e){let r=n.name.match(FS),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(zl,"spriteStates");var jl=o(e=>LS.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Ns=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Ab(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Ab,"livelyState");var Sb=o(e=>jp.find(([t])=>t===e)?.[1]??null,"sectionName");function Bs({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return fe(()=>{let u=c.current,m=u?.getContext?.("2d");if(!m||!e)return;
u.width=d*s,u.height=p*s,m.imageSmoothingEnabled=!1,m.clearRect(0,0,u.width,u.height);let h=Ir(e,i);l&&(m.globalAlpha=.28,or(m,h,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),m.globalAlpha=1),or(m,
h,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Bs,"SpriteFrameCanvas");function lr(e=t=>t.parentElement){let t=F(null),[n,r]=B(typeof IntersectionObserver!="function");return T(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(lr,"useInList");function zS({piece:e}){let{asset:t}=Tt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??wt(e.path)})}o(zS,"PieceName");function Up({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Ss,{asset:e}):null})}o(Up,"PieceThumb");function jS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=lr();return T(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(L,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Up,{near:l||
t,piece:e}),l||t?a(zS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??wt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(jS,"P\
ieceRow");function US({sprite:e,state:t,position:n}){let r=Ns(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Bs,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(US,"StateRow");function Eb({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
jS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,m)=>a(US,{position:m,sprite:r,state:u},`${c.key}:${m}`)):[]]})])})}o(Eb,"PieceList");var WS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Cb({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:WS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(Cb,"ArtRail");var Wr=zt(()=>{});function Wp({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Wp,"artMarks");function Ul({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=lr(),
l=He(Wr),c=ji(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[f("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Ss,{asset:c}):null,...Wp({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Ul,"ArtTile");function Wl(e,t){let n=He(Yt),[r,s]=B(null);return T(()=>{if(!e){s(null);return}let i=!0;return Te(zf,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Wl,"useAssetInfo");function Kb(e,t){let n=He(Yt),r=op(),[s,i]=B({}),l=e.join(`
`);return T(()=>{let c=!0;i({});let d=e.map(p=>rp(p,t,n,({asset:u})=>{if(!u)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[p]:m})),m.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Kb,"useImages");function Nb({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Ns(e,jl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return f("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Bs,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(Nb,"StateTile");function Bb({asset:e,awake:t}){let n=He(Wr),r=ji(e),[s,i]=B(t);t&&!s&&i(!0);let l=Wl(s?e.path:null,e.modifiedAt),{asset:c}=Tt(t?r.path:null,r.version),d=Eo(c?.dataUrl,c),p=l?.sprite??null,u=pe(()=>zl(
wl(p)),[p]),m=t&&u.some(b=>Object.values(b.byDirection).some(x=>x.frames.length>1)),[h,g]=B(0);return T(()=>{if(!m)return;let b=setInterval(()=>g(x=>x+1),As(p?.animSpeed));return()=>clearInterval(b)},
[m,p?.animSpeed]),a("div",{className:"cs-b-pm-states",children:u.length?u.map((b,x)=>a(Nb,{colors:l?.palette?.colors??null,image:d,onOpen:o(y=>n({assets:[r],index:0,opener:y,state:b.name}),"onOpen"),sprite:p,
state:b,tick:h},x)):a(Ul,{asset:e,awake:t})})}o(Bb,"SpriteSet");function Rb({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=lr();return a("div",{className:"cs-b-pm-set",ref:s,children:[f("b",{children:[a("span",{children:e.name},"name"),...Wp({fresh:n,noted:r})]},"nam\
e"),i?a(Bb,{asset:e,awake:t},"states"):null]})}o(Rb,"SpriteRow");var qp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],qS=["all","new","noted"],Mb=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Pb=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function $S(e,t,n){let r=(e||[]).filter(s=>qp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(qp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o($S,"artFilters");function _b({game:e,notes:t,since:n}){let r=Es(e?.
id,e?.sourceDigest),[s,i]=B("all"),[l,c]=lr(()=>null),d=F(null),p=$S(r,t,n),u=new Set(p.new.map(h=>h.path)),m=o(h=>({asset:h,awake:c,fresh:u.has(h.path),noted:!!t[h.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),T(()=>{d.current&&(d.current.scrollTop=0)},[s]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?f("div",{className:"cs-b-pm-art",children:[a(Cb,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:qp.flatMap(([h,g])=>{
let b=p[s].filter(x=>x.kind===h);return b.length?[qS.includes(s)?a("small",{children:g},`h:${h}`):null,...b.map(x=>a(h==="sprite"?Rb:Ul,m(x),x.path))]:[]})})]}):null]})}o(_b,"ArtCard");var Rs={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function mn({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(L,{name:"link-external",size:12})]})}o(mn,"ExternalLink");function Tb({command:e}){return f("div",{style:{...Fd.row,gap:4},children:[a("code",{className:"font-mono",style:Fd.code,children:e}),
a(Qo,{appearance:"icon",label:"Copy command",text:e})]})}o(Tb,"CommandLine");async function In(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
G.notify({kind:"info",message:s?n:t})}}o(In,"revealOrCopy");function Ib({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(mn,{ctx:e,href:Rs.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Ib,"Footer");function ql({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(ql,"PageHead");function Ms({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=B(!1);return a(Ct,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(L,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ms,"AsyncButton");function St({children:e}){return a("p",{className:"cs-lede",children:e})}o(St,"Lede");function Db({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Db,"Chip");
function qr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(qr,"Small");function Ob({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Ob,"Facts");function $p(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o($p,"playableSha");function HS(e){return e?.web?.buildId??$p(e)}o(HS,"playableIdentity");function Ps(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=HS(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Ps,"playableUpdate");function Lb(e,t){return t?.isError?we(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(Lb,"playerFailure");function Dn({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Lb(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(L,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Dn,"PlayerNotice");function Gb({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Xe,{children:`Starting the player for ${e.title}…`})})}o(Gb,"Starting");
var YS=8e3;function QS(e,t){let[n,r]=B(null);return T(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),YS);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(QS,"useFrameShown");function On({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:m=null}){let h=QS(c??null,s),g=null;if(e){let b=n?.data;Lb(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(St,{children:b.error}),Mt(e)?null:a(Ms,{icon:"comme\
nt-discussion",run:o(()=>Ht(p,e,Mi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(Gb,{game:e},"starting"),a(_f,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Gb,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Xe,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}o(On,"PlayerStage");function $r({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(St,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(L,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o($r,"PlayerAway");function Fb({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Fb,"Screen");function Gn(e,t=!1){return!!(e?.webExport&&$p(e)||t&&e?.rom)}o(Gn,"canPlayInBuild");function VS({game:e}){let[t,n]=Tr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Fb,{className:"cs-b-p\
c-img",game:e,image:n})})}o(VS,"PlayScreen");function Ro({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(VS,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(L,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Ro,"PlayCard");var JS={done:"Done",now:"Building",next:"Next"};function XS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Dt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(XS,"doing");function ZS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ys,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Gn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Cr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(ZS,"Ready");function zb({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(ZS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:XS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(L,{name:"check",
size:12}):null,a("em",{children:JS[p.state]})]},u))})]})}o(zb,"BuildProgress");function eE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(eE,"sections");function jb({plan:e}){let t=Ko.map(n=>[n,e.approved.includes(n)?eb(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...eE(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:_n[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Se}`})]})]})}o(jb,"PlanSheet");function Ub({plan:e,work:t,onWork:n}){let r=Li.findIndex(([s])=>s===Zg(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Li.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(L,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Ub,"PlanTrack");var tE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Wb({questions:e,onSend:t}){let[n,r]=B(0),[s,i]=B(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;T(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((m,h)=>h===n?p:m);i(
u),c?t(tE(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,m)=>m===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Wb,"QuestionForm");function nE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${_n[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),_n[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(nE,"SkipDialog");function qb({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=B(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:_n[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(nE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(qb,"Revie\
wBar");var rE={...yi,"D-pad":["←","↑","↓","→"]},$b=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function oE({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:$b(rE[t.
button]??[])}),a("td",{children:$b([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(oE,"Controls");var Hb=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Yb({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Hb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Hb("Controls",a(oE,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Yb,"BriefCard");var sE="ABCDEFGHIJKL";function iE({stage:e,option:t}){return e==="cover"?a(Jt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(iE,"Pictu\
re");function Qb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:_n[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(iE,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:sE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Qb,"OptionsCard");function Hp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Hp,"LevelCard");function Vb({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(Yb,{brief:c}):null:l==="art"?a(_b,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Hp,{tuning:c.tuning}):null:c.options?.length?a(Qb,{onPick:Ko.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Vb,"StageCard");function Jb({children:e}){let t=F(null);return T(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Jb,"PlanTa\
il");function aE(e,t,n){let r=Ko.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${_n[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Pl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Pl}${s}.`}o(aE,"approvalMessage");function lE(e,t,n){let[r,s]=B(null),i=e?JSON.stringify(e):null,l=o(()=>i?Tn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return T(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(lE,"usePlan");function Xb({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[m,h]=lE(p,u,p&&u?r?.items?.length??0:0),[g,b]=B(!1),[x,y]=B(null),[A,w]=B({}),S=m?.shown??null;if(T(()=>{y(null),w({})},
[S]),T(()=>{p&&!u&&c()},[u]),!m)return null;let k=m,v=Ko.includes(S)?k.cards[S]?.options??[]:[],E=!!S&&!u,M=Object.keys(A).length,N=E&&S==="art",R=E&&S==="level"?k.cards.level?.tuning??[]:[],C=o(async _=>{
let P=await Tn({action:"approve",...p,pick:x,rest:_,review:k.review,stage:S}).catch(()=>null);P?.ok?s(aE(k,x,_)):G.notify({kind:"error",message:P?.error??"Could not approve it."}),h()},"approve"),O=null;
return k.building?O=a(zb,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&R.length)&&(O=a(Vb,{game:t,notes:A,onPick:y,pick:x,plan:k,since:Pb(r?.items)})),{ask:k.questions.length&&!u?
a(Wb,{onSend:o(_=>{s(_)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:N?A:null,onNotes:N?w:null,placeholder:E?"Or say what to change…":null,review:E?a(qb,{notes:M,onApprove:o(_=>{C(_)},"onApprove"),onNotes:o(()=>{s(Mb(A)),w({})},"onNotes"),plan:k,ready:!v.
length||x!=null}):null,sheet:a(jb,{plan:k}),track:a(Ub,{onWork:o(()=>b(!g),"onWork"),plan:k,work:g}),view:{aside:R.length?a(Hp,{tuning:R}):null,quiet:!g,tail:O?a(Jb,{children:O},k.building?"build":S):
null}}}o(Xb,"usePlanSession");var Zb=0,Ui=zt(!0),Hr=zt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),ex=be(null),nx=be(null),rx=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function cE(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||G.state.gateway.get()!=="open"||!t.isActive()||rx(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?G.requestProfile(i.route,sn,c,d):G.request(sn,c,d),"queryFn")}).catch(
()=>{})}o(cE,"recoverOpen");function ox(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[$,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:rx(l)+ +(l.state.fetchStatus!=="idle")}]));nx.set({target:t,isCurrent:n,attempts:i})}
o(ox,"recoverPlayerOpens");function tx(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(tx,"unavailable");function _s({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=He(Ui)&&d,m=Ue(),h=ce(nx);ce(G.state.connectionId??ex),ce(G.state.profile??ex);let g=_e(),[b,x]=B(null),[y,A]=B(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:tx(s,null),
key:++Zb})),[w,S]=B(null),k=b?.key===y.key?b:null,v=tx(s,k),E=l&&u?Ps(s,k):null,N=y.visit!==g&&(!k||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==v||E&&E!==y.build,R=N&&r&&!!k&&w!==y.key,C=N&&!R?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:E,key:++Zb}:y;C!==y&&A(C),T(()=>{R&&$a(()=>S(y.key))},[R,y.key,c,t,n,E]);let O=pe(
()=>[$,"player",...e?[e]:[],C.id,C.reload,C.key],[e,C]),_=Ne({queryKey:O,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:K,romSha256:D,builtAt:I}=_.
data??{};return T(()=>{if(!r||!u||!h)return;let z=m.getQueryCache().find({queryKey:O,exact:!0}),H=h.attempts.get(z);H&&(h.attempts.delete(z),cE(m,z,C.id,H,h))},[r,u,h,m,O,C.id]),T(()=>{r&&P&&x({key:C.
key,url:P,buildId:K,romSha256:D,builtAt:I})},[C.key,r,P,K,D,I]),{player:_,opened:`${C.target}:${C.id}:${C.reload}`}}o(_s,"usePlayerQuery");var dE={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Yp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Yp,"targetKind");function $l(e,t){let n=Yp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":dE[n]??"Part of the screen"}o($l,"targetLabel");function sx(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(sx,"targetRect");async function Yr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await yt(dm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o(Yr,"saveCapture");function pE(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(pE,"annotationText");async function Hl(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let{path:s,failure:i}=await Yr(t,typeof n.image=="string"?n.image:"");r()&&(await Ht(e,t,pE(t,n,s),r),i&&G.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Hl,"annotateGame");async function Yl(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Yr(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Ht(e,t,c,r),l&&G.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Yl,"askAboutGame");function ix(e){let[t,n]=B({}),r=e.frame.annotating;return T(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:De((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ct.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ct.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ct.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ct.MARK_REMOVE,{id:s}),"remove")}}o(ix,"useA\
nnotate");function ax(e){let t=sx(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(ax,"markPosition");function uE(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Yp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(uE,"markDetail");async function lx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){G.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Yr(t,d.image)),!!l())){if(!i()){c(u);return}fE({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(lx,"sendMarks");function fE({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${$l(u.
name,u.role)}`,image:u.image,detail:uE(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);kl(e,d,p),l&&G.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(fE,"attachMarks");var cx="[role^=menuitem]";function Qp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=B(!1),d=F(null),p=F(null),u=o((m=!0)=>{c(!1),m&&p.current?.focus()},"close");return T(()=>{if(!l)
return;let m=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),h=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(cx)?.focus(),window.addEventListener("po\
interdown",m,!0),window.addEventListener("keydown",h,!0),()=>{window.removeEventListener("pointerdown",m,!0),window.removeEventListener("keydown",h,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(L,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(m=>m.key==="Tab"?u(!1):Ml(m,m.currentTarget,cx),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria\
-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:o(()=>{u(),s(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(L,{name:m.icon,size:13}):null,a("span",{children:m.label}),m.checked?a(L,{name:"check",size:12}):null]},m.id))}):null]})}o(Qp,"BarMe\
nu");var Qr=Object.freeze(["fit",2,3,4]),Ql=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),mE=o(e=>({width:xo*e,height:an*e}),"screenAt"),hE=o(e=>{let t=xo*e/Eh;return{width:t,height:t/Sh}},"deviceAt");function gE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(gE,"largestStep");function dx(e,t,n){let r=e==="device"?hE:mE,s=gE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Qr.filter(l=>l==="fit"||l<=s)}}o(dx,"playerSize");function Ln({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(L,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Ln,"BarButton");function px({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:m,onMore:h,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
Qp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(Ln,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Ln,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:u}),a(Ln,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Ln,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Ln,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Qp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Qr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Ql(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{Qr.includes(y)?r({scale:y}):y==="ask"?p():h(y)},"onPick")}),a(Ln,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Ln,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(px,"ControlBar");function ux({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(L,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Ln,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Ln,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(ux,"AnnotateBar");function bE({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(bE,"Colors");function xE({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:$l(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:ax(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(L,{name:"close",size:12})})]}),e.colors?.length?
a(bE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(xE,"MarkCard");function fx({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(xE,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}o(
fx,"AnnotatePanel");var yE=12,mx=o(e=>String(e).trim().toLowerCase(),"keyOf"),wE={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},hx={failed:0,untested:1,review:1,todo:2};function vE(e){
let t=o((s,i)=>(s??[]).map(l=>({key:mx(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${mx(s.id)}`,text:Si(s),state:wE[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>hx[s.state]-hx[i.state])}o(vE,"reportChecks");var Vp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function gx(e,t,n={}){
let r=n[t]??Vp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of vE(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(gx,"checklist");function bx(e,t,n,r){let s=e[t]??Vp(),i={...s.ticks};return r?i[n]=!0:delete i[n],yx(
{...e,[t]:{...s,ticks:i}})}o(bx,"withTick");function xx(e,t,n,r){let s=e[t]??Vp(),i={...s.ticks};return delete i[n],yx({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(xx,"withReport");function yx(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,yE).map(n=>[n,e[n]]))}o(yx,"trim");function wx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(wx,"promptFor");function vx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(vx,"messageFor");var kx="playtest",kE=40,Ax=o(e=>{let t=e.storage.get(kx,null);return t&&typeof t=="object"?t:{}},"readAll"),cr=new Map,Jp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Sx(e,t,n){for(let[
r,s]of[...cr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(cr.delete(r),cr.set(Jp(e,t,n,d,p),s))}}o(Sx,"bindPlaytest");function AE(e){let t=cr.get(e)??be({entries:[],sending:!1});return cr.delete(
e),cr.set(e,t),cr.size>6&&cr.delete(cr.keys().next().value),t}o(AE,"sessionFor");function SE(e,t,n,r){let s=Ax(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?bx(i,n,c.key,!0):xx(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(kx,Object.fromEntries([...l.slice(-(kE-1)),[t,i]]))}o(SE,"remember");function Ex({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=B(()=>AE(s)),{entries:p,sending:u}=ce(d),m=F(!1);T(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=p.map(([,w])=>w).filter(w=>w.text.trim()),g=Ax(e)[t.id],
b=pe(()=>gx(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,S)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);S?v.set(w,S):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,S=o(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:p,sending:!0});
try{for(let[M,N]of h.entries()){if(!N.image)continue;if(!S())return!1;let{path:R,failure:C}=await Yr(t,N.image);if(!R)return G.notify({kind:"warning",message:"Could not attach frame: "+C}),!1;let O="F\
rame "+(M+1);k.push({path:R,name:O,image:N.image,detail:O+" for item "+(M+1)+": "+R})}if(!S())return!1;let v=vx(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0,onBound:_g})?(d.set({entries:[],
sending:!1}),n&&SE(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:h,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(Ex,"usePlaytest");var Wi=o((e,t)=>({x:Math.max(0,Math.min(xo-1,Math.floor(e))),y:Math.max(0,Math.min(an-1,Math.floor(t)))}),"position");function Xp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
xo*100+"%",top:(e.y+.5)/an*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(Xp,"Pin");function Cx({capture:e,cancel:t}){let[n,r]=B(e.pin),s=F(null);return T(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Wi(80,72);r(Wi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Wi(80,72):Wi(xo*(c.clientX-d.left)/d.width,an*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Xp,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Wi(80,72)),children:[a(L,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Cx,"PinEditor");var Fn={key:null,text:"Report issue"},Kx={text:"",image:"",pin:null},EE=o(e=>e.state!=="done"&&e.state!=="reported","available");function Nx({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Xp,{point:e.pin})]}):null}o(Nx,"Thumbnail");function CE({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Nx,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Fn),children:a(L,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(L,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(L,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(L,{name:"send",size:14}),
"Send feedback"]})]})]})}o(CE,"Review");function KE({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(EE(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(L,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(KE,"CheckList");function Bx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:m,
drafts:h,items:g,pending:b,update:x,send:y,sending:A}=Ex(e),[w,S]=B("question"),[k,v]=B(null),[E,M]=B(!1),N=F(null),[R,C]=B(!1),O=F(null),_=F(null),P=b.filter(ne=>!h.get(ne.key)?.text.trim()),K=k??P[0]??
b[0]??Fn,D=K===Fn,I=h.get(K.key)??Kx,z=D?{text:Fn.text,replies:[]}:wx(K,s),H=w==="review"&&m.length>0,X=w==="list"||!H&&!k&&!b.length&&g.length>0,Y=b.findIndex(ne=>ne.key===K.key),Q=!E&&!D&&b.slice(Y+
1).find(ne=>!h.get(ne.key)?.text.trim()),q=m.length,U=A||R,ae=c&&D&&!X&&!H;fe(()=>{ae&&(N.current=h.get(null))},[ae]);let de=o((ne,le=!1)=>{v(ne),M(le),S("question"),d(!0)},"select"),re=o(()=>{S("revi\
ew"),d(!0)},"showReview"),Ae=o(ne=>{v(K);let le={item:D?null:K,question:z.text,...I,...ne},me=le.choice==="Other"?"":le.choice;le.text=[me,le.note?.trim()].filter(Boolean).join(" · "),x(K.key,le)},"c\
hange"),W=o(()=>{Q?de(Q):q?re():(v(null),d(!1))},"next"),Z=o(async(ne,le=K)=>{let me=p.current,qe=h.get(le.key);C(!0);try{let Re=ne&&qe?.image||await t.snap();if(!me||p.current!==me)return;if(!Re){G.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let ze=o(ie=>x(le.key,{...Kx,item:le===Fn?null:le,question:le===Fn?Fn.text:z.text,...qe,image:Re,pin:ie}),"apply");v(le),ne?l({
image:Re,pin:qe?.pin,apply:ze}):ze(null)}finally{C(!1)}},"capture"),oe=o(()=>{de(Fn),n&&!h.get(null)?.image&&Z(!1,Fn)},"reportIssue"),ke=o(()=>{x(null,N.current),v(null),E?re():d(!1)},"cancelIssue"),he=o(
async()=>{await y()&&(v(null),S("question"),d(!1))},"submit");T(()=>{if(!c||!_.current)return;let ne=_.current,le=ne.closest(".cs-ip"),me=ne.closest(".cs-b-tx"),qe=le.offsetHeight;return Nt(Re=>{let ze=le.
offsetHeight-qe;if(qe=le.offsetHeight,!Re.some(ie=>ie.target===ne)){if(ze<=0)return;let ie=ne.getBoundingClientRect(),ge=me.getBoundingClientRect();if(ie.top-ze>=ge.bottom||ie.bottom-ze<=ge.top)return}
ne.scrollIntoView?.({block:"nearest"})},ne,le)},[c]);let Oe=D||I.choice==="Other"||I.addNote||I.image||E;T(()=>{c&&Oe&&!U&&!H&&!X&&O.current?.focus()},[c,Oe,U,H,X,K.key]);let J=q?f("button",{type:"but\
ton",className:"cs-b-link",onClick:re,children:[a(L,{name:"note",size:14})," Review (",q,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-\
pm-btn","aria-label":"Playtest",onClick:()=>de(null),children:[a(L,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),J,f("button",{type:"button",className:"cs-ip-btn",disabled:U,onClick:oe,children:[a(L,{name:"flag",size:14}),"Report issue"]})]});
let se=o(()=>{P.length?de(P[0]):g.length?S("list"):d(!1)},"back"),V=o(ne=>{x(ne.item?.key??null,null),q===1&&de(ne.item??Fn)},"remove");return f("fieldset",{ref:_,className:"cs-pt-panel",disabled:U,"a\
ria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:H?"Review feedback":X?"All checks":D?"Report issue":"Playtest"}),H&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!X&&!H&&Y>=0?f("span",{className:"cs-pt-progress",children:[Y+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!H&&!X&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>S("list"),children:["All checks (",g.length,")"]}):null,H?null:J,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(L,{name:"\
chevron-down",size:14})})]}),H?a(CE,{answers:m,edit:ne=>de(ne,!0),remove:V,send:he,enabled:u,back:se}):X?a(KE,{items:g,choose:ne=>de(ne)}):f(Ve,{children:[D?null:f(Ve,{children:[a("div",{className:"cs\
-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((ne,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":I.choice===ne,onClick:()=>Ae(
{choice:ne,outcome:ne==="Other"?null:le===0?"works":"issue"}),children:ne},ne))})]}),Oe?f("div",{className:"cs-pt-entry",children:[a(Nx,{answer:I}),a("textarea",{ref:O,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:I.note??"",onChange:ne=>Ae({note:ne.target.value,addNote:!0})}),I.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>Ae({image:"",pin:null}),children:a(L,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
Z(!0)},children:[a(L,{name:"location",size:14}),I.pin?"Edit pin":"Pinpoint"]}),I.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{Z(!1)},
children:a(L,{name:"device-camera",size:14})}),!Oe&&I.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>Ae({addNote:!0}),children:[a(L,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),D?a("button",{type:"button",className:"cs-ip-btn",onClick:ke,children:"Cancel"}):I.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(K.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:W,children:"Skip"}),I.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:W,children:[Q?"Save & next":"Review",a(L,{
name:"arrow-right",size:14})]}):null]})]})]})}o(Bx,"PlaytestPanel");var NE=["Left","Up","Down","Right"],BE=["A","B","Start","Select"];function RE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of NE){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===yi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...BE.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(RE,"rows");function Rx({controls:e,bindings:t=yi,frameRef:n,active:r,stacked:s}){
let[i,l]=B([]);return T(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===_t.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
_t.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(L,{name:"record-keys",size:16}),"PC controls"]}),RE(e,t).map(({label:c,button:d,keys:p,pad:u})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(m=>a("div",{className:u?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Rx,"PcControls");var _x="inlinePlayer",Mx={view:"screen",scale:"fit",finish:"",panel:!1},Zp=be(null);function Tx(e){let t={...Mx,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Qr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Mx.finish,panel:t.panel===!0}}o(Tx,"clean");var Px=o(e=>Zp.get()??Tx(e.storage.get(_x,null)),"current");function Vl(e){
let t=ce(Zp)??Px(e),n=De(r=>{let s=Tx({...Px(e),...r});e.storage.set(_x,s),Zp.set(s)},[]);return[t,n]}o(Vl,"usePlayerPrefs");async function ME({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Yr(e,n);s()&&(i?kl(t,[{key:i,path:i,name:"this frame"}],r):(ds(t,r),G.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(ME,"attachFrame");async function Ix({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await ME({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Ix,"askAboutMoment");var PE=300,_E=220,Dx=176,eu=16,TE=40,IE=760,DE=.74;function OE(e,t,n){let[r,s]=B({width:0,height:an});return fe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let m=Math.round(window.innerHeight*(t?.38:DE));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*eu-TE,x=Math.min(m,3*an);m=Math.max(x,Math.min(b,4*an))}s({width:i.clientWidth,height:m})},"measure"),u=Nt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(OE,"useRoom");function GE(e){let[t,n]=B(!1);return T(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(GE,"useFullScreen");function Ts({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=ce(Pt),m=u===p,h=He(Fa);T(()=>{(u===null||u==="page")&&Kt(p)},[u,p]),T(()=>()=>Zt(p),[p]);let[g,b]=B(0),[x,y]=Vl(e),A=h(),w=He(Ui)&&A,{key:S,canUseBackend:k}=He(Hr),
{player:v,opened:E}=_s({scope:"build",id:t.id,reload:g,game:t,queryFn:za(t.id,h),enabled:m,canRequest:A,followBuild:!0,target:S}),M=F(null),N=F(null),R=De(Be=>{N.current=Be,d(Be)},[d]),C=F(null),O=`${E}\
:${v.data?.buildId??v.data?.romSha256}`,_=m&&v.data?.url?`${O}:${v.data.url}`:null,P=F([]);T(()=>{let Be=P.current.filter(Fe=>Fe.frame===N.current);if(P.current=w?[]:Be,w)for(let Fe of Be)Fe.submit()},
[_,w]);let[K,D]=B(null),I=K&&K.frame===_&&m?K:null,z=Bn({ctx:e,frameKey:_,frameRef:N,scopeRef:M,visible:m&&!I}),H=ix(z),{aside:X}=He(jr),[Y,Q]=B(()=>!X&&x.panel),[q,U]=B(!1),ae=Y&&!I&&!H.active,de=OE(
M,ae,x.view),re=GE(C),Ae=!!X&&!H.active&&!Y,W=de.width<(H.active?IE:Dx+320+2*eu),Z=Jp(S,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),oe=F(x.panel);T(()=>{oe.current!==x.panel&&(oe.current=x.panel,Q(
x.panel))},[x.panel]),T(()=>D(null),[_,Z]),T(()=>{if(!H.active)return;let Be=o(Fe=>{Fe.key==="Escape"&&!Fe.target?.closest?.("textarea, input")&&H.cancel()},"escape");return window.addEventListener("k\
eydown",Be),()=>window.removeEventListener("keydown",Be)},[H.active]);let ke=v.data?.skins??[],he=F(null),Oe=o(Be=>ke.some(Fe=>Fe.id===Be),"has"),J=he.current?.frame===_?he.current.id:null,se=Oe(x.finish)?
x.finish:J??v.data?.skin??"";Oe(se)&&(he.current={frame:_,id:se});let V=pe(()=>`view=${x.view}&color=${se}`,[_]),ne=!!v.data?.url&&z.frame.ready,le=o(()=>{z.send(ct.VIEW,{view:x.view}),z.send(ct.FINISH,
{id:se})},"sync");T(()=>{ne&&le()},[ne,x.view,se]);let me=W?0:Ae?_E:H.active?PE:Dx,qe=re?{width:screen.width,height:screen.height}:{width:Math.max(160,de.width-me-2*eu),height:Math.max(an,de.height)},
Re=dx(x.view,x.scale,qe);T(()=>{Ae&&M.current?.scrollIntoView?.({block:"end"})},[Ae,Re.height]);let ze={onAsk:o(()=>{Ix({bridge:z,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:H.start,onShot:o(
()=>z.press("screenshot"),"onShot")},ie=o(async()=>{let Be=N.current;if(Be){U(!0);try{await lx({bridge:z,build:i?.n??null,game:t,notes:H.notes,stored:n,canUseBackend:k,sameFrame:o(()=>N.current===Be,"\
sameFrame"),defer:o(Fe=>P.current.push({frame:Be,submit:Fe}),"defer")})}finally{U(!1)}}},"done"),ge=a(Rx,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:N,active:ne&&!I&&!z.frame.paused,stacked:ae&&
!W},O),Ie=H.active?a(fx,{annotate:H,layout:W?"tabs":"side"}):Ae?f("div",{className:"cs-ip-aside",children:[ge,X]}):ge,Ce=v.data?.url&&a(Bx,{bridge:z,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&ne,frameRef:N,
game:t,note:r,onSend:l,open:Y,ready:ne,report:s,sessionKey:Z,setOpen:Q,onPin:o(Be=>D({...Be,frame:_}),"onPin")},Z),$e=H.active?a(ux,{busy:q,count:H.marks.length,onCancel:H.cancel,onDone:o(()=>{ie()},"\
onDone"),title:t.title}):a(px,{...ze,fits:Re.fits,finish:se,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{C.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Be=>Be==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:ne,setPrefs:y,skins:ke,title:t.title}),ue=m?f("div",{className:I?"cs-ip-stage marking":"cs-ip-stage",children:[a(Dn,{game:t,onRefresh:o(
()=>b(Be=>Be+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:I?!0:void 0,ref:C,children:a("div",{className:"cs-ip-fit",style:{width:`${Re.
width}px`,height:`${Re.height}px`},children:a(On,{ctx:e,frameKey:O,frameRef:R,game:t,player:v,query:V,ready:ne,visible:!0})})}),I?a(Cx,{capture:I,cancel:o(()=>D(null),"cancel")}):null]}):a($r,{onBring:o(
()=>Kt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${W?" narrow":""}${ae?" testing":""}`,ref:M,children:[I?null:$e,f("div",{className:"\
cs-ip-body",children:[ue,W?null:Ie]}),W?Ie:null,a("div",{hidden:!!(I||H.active||!m),children:Ce})]})}o(Ts,"InlinePlayer");var LE=new Set(["project_create","project_create_blank","project_select"]);function Ox(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(LE.has(ft(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Ox,"rootOf");var Jl=/\s*\((recommended|suggested)\)\s*$/i;function FE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=B({}),[l,c]=B({}),[d,p]=B(!1),u=r.every(b=>s[b.qid]),m=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),h=F(null);T(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),w=r.find(k=>!s[k.qid])??r[r.length-1],S=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=S.length&&(x.preventDefault(),m(w.qid,S[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await vp(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,x)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let w=Jl.test(y),S=y.replace(Jl,"");return f("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>m(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:S}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(w=>({...w,[b.qid]:A})),m(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(j,{onClick:o(()=>Pn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(FE,"BuildQuestions");function Gx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ki[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(L,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(j,
{onClick:o(()=>{vp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ki[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:o(()=>Pn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(FE,{item:t,stored:e})]})}o(Gx,"BuildPromptCard");function Lx({chat:e,onStop:t}){let n=un(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=s?[...s.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Se} is ${Dt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Bi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:o(()=>Pn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Lx,"BuildStatus");var zE=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Fx(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(zE)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Fx,"readingPlace");var Xl=new Map;function zx(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Xl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Xl.delete(e)}o(zx,"keepPlace");function tu(e,t,n){let r=t.findIndex(s=>s.key===Xl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(tu,"placeLimit");function jx(e,t){let n=Xl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(jx,"returnToPlace");function Ux(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Ux,"firstSend");function Wx(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Wx,"settleEntries");var jE={added:"+",changed:"~",removed:"−"};function qx(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(ws(r)?r:vs(t,r));return s?{path:s,version:n,kind:sr(s),step:e.text}:null}o(qx,"changeImage");
function $x(e,t){let n=Tl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:qx(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Lp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(m=>m.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:wt(u),unlisted:!0,image:qx({asset:u,text:wt(u)},t,c)}))],edited:l,primary:i}}o($x,"buildCardArt");function UE({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Nr(t?e:null,c),u=Nr(e,d),m=He(Yt),[h,g]=B(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let S=await Te(jf,{path:e,root:m,version:p.asset.versionId},2e4);if(!S?.ok)throw new Error(S?.error??"It could not be put back.");Ja(e,S.path),g("undone")}catch(S){g(null),
G.notify({kind:"error",message:`Could not undo ${x}: ${we(S).message}`})}},"undo"),A=o((S,k,v)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(E=>i?.({path:e,version:v?d:c,kind:sr(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(Dr,{loaded:S})}),"side"),w=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(j,{onClick:o(()=>l?.(`I put back the earlier version of ${wt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(UE,"BeforeAfter");function Hx({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:jE[e.kind]??"~"}),e.image?a(Ti,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Hx,"ChangeRow");function WE({change:e,onOpen:t}){let{state:n}=Nr(e.image.path,
e.image.version);return n==="none"?null:a(Hx,{change:e,onOpen:t})}o(WE,"UnlistedRow");function qE({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?WE:
Hx,{change:n,onOpen:t},r))})}o(qE,"ChangeList");function Yx({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(L,{name:e,size:13})})}o(Yx,"Mark");function nu({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(Yx,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(nu,"Lines");function Is({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Is,"Section");function Qx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:m,onSend:h,playLabel:g}){let[b,x]=B(!1),y=s?.state==="failed",{changes:A,edited:w}=e,{tested:S,failed:k,untested:v}=Fh(l),E=l?.notes??
[],M=l?.difficulty,N=i.unfinished,R=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?wt(t):"Done"),C=l?.summary,O=[...new Set([t,...w])].filter(Boolean),_=[[S.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([I])=>I),P=C||A.length||_.length||M||N||n,K=O.map(I=>a(UE,
{actions:d&&!u,alone:!s&&I===t,from:i.startedAt,onOpen:m,onSend:h,path:I,to:i.endedAt},I)),D=p&&!y;return f("div",{className:y?"cs-b-bc bad":D?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...D?K:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:D?R:void 0,children:R}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?gs(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,N?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...D?[]:K,_.length?a("ul",{className:"cs-b-bc-counts",
children:_.map(([I,z,H,X])=>f("li",{children:[a(Yx,{icon:z,tone:H}),a("b",{children:I}),a("span",{children:X})]},X))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,P?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(L,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[C?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:C}):null,N?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[N.reason,N.notCurrent,...N.notVerified].
filter(Boolean).map((I,z)=>a("p",{children:I},z))]}):null,A.length?a(Is,{heading:A.every(I=>I.kind==="added")?"Made":"Changed",wide:!0,children:a(qE,{changes:A,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,S.length?a(Is,{heading:"Play-tested",wide:!0,children:a(nu,{icon:"check",lines:S,tone:"ok"})}):null,k.length?a(Is,{heading:"Failed",wide:!0,children:a(nu,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(Is,{heading:"Not tested",children:a(nu,{icon:"circle-large",lines:v,one:!0})}):null,E.length?a(Is,{heading:"You might notice",children:E.map((I,z)=>a("p",{children:I},
z))}):null,M?a(Is,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(Qx,"BuildCard");function Vx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>ds(e,n),"onClick"),type:"button",children:n},n))})}o(Vx,"NextSteps");function Jx({frames:e,onOpen:t}){let[n,r]=B(0),[s,i]=B(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Tt(c.path,c.version),p=l===e.length-1;return T(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Ti,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(L,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Jx,"FrameReplay");function Xx({helper:e,now:t}){let n=ar(e,t),r=yb(e),s=[e.model?["Model",dt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Ur(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Xx,"HelperCard");function Zl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=xb(e),time:c=null}){let[d,p]=B(!1),u=Fl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Bo,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Ur(ar(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
L,{name:"chevron-right",size:12})})]}),d&&s?a(Xx,{helper:e,now:t}):null]})}o(Zl,"HelperRow");function $E({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o($E,"Summary");function Zx({helpers:e,stored:t,picked:n=null}){
let[r,s]=B(!1),i=e.some(d=>d.status==="working"),l=un(i),c=e.map(d=>a(Zl,{helper:d,now:l,onOpen:o(()=>cl(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Bo,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a($E,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Ur(wb(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(L,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Zx,"HelperGroup");function ey({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Zl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>cl(n,e.helper):null,time:gs(t),title:s})})}o(ey,"HelperNotice");function ty({helpers:e,stored:t}){let[n,r]=B(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await fl(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(j,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(ty,"HelperWaiting");var HE="800px 0px",ny=new WeakMap;function YE(e,t){let n=e.closest(".cs-b-tx"),r=ny.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:HE})},ny.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(YE,"whenNear");function ry(){let e=F(null),[t,n]=B(
typeof IntersectionObserver!="function");return T(()=>t||!e.current?void 0:YE(e.current,()=>n(!0)),[t]),[e,t]}o(ry,"useNearView");var QE=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function oy(e){let[t,n]=B({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
QE()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(oy,"useFoldBody");var ec="cs-b-fold";function VE({text:e}){let t=F(null),[n,r]=B(!1),[s,i]=B(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>Nt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(ec,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(VE,"Thought");function tc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(L,{name:t?"thinking":"comment",size:12})}),t?a(VE,{text:e.text.trim()}):
a(tn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(tc,"Said");function JE({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(L,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Jl,"")},r))}):null]})}o(JE,"Answered");function Mo({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Bi(e-t):""}),n]})}o(Mo,
"TraceRow");function XE({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Ss,{asset:n})},`${n.path}\
#${n.version}`))})}o(XE,"AssetStack");function qi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Ka(),[u,m]=_i(c&&`fold:${c}`,null),h=u?.live===
t?u.shown:t&&!d,g=oy(h&&e.entries.length>0),b=F(null),x=F(!1);fe(()=>{let R=b.current?.parentElement.nextElementSibling;!h&&x.current&&(x.current=!1,b.current.focus()),R&&(R.inert=!h)},[h]);let y=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(L,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),S=n&&r?hs(r-n):null,k=t?e.running?Dt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(R=>R.type==="thought")?"Thought":"Activity",E=new Map;for(let R of e.assets){let C=E.get(R.version)??
[];C.push(R),E.set(R.version,C)}let M=Tl(e,i),N=g.drawn?e.entries.map((R,C)=>R.type==="step"?a(Mo,{at:R.tool.startedAt,since:n,children:a(No,{assets:E.get(R.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:R.tool})},R.tool.id??`step${C}`):a(Mo,{at:R.item.at,since:n,children:R.type==="asked"?a(JE,{item:R.item}):a(tc,{item:R.item,onOpenAsset:l,root:i,thought:R.type==="thought"})},`${R.type}${C}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(bs,{since:n})}):S?a("span",{className:"cs-b-dur",children:S}):null,a(L,{name:h?"chevron-down":"chevron-right",size:12})]}),M.length&&!h?f("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(R=>l?.(M[0],R.currentTarget),"onClick"),type:"button",children:[a(XE,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:N})})}):null]})}o(qi,"Worked");function sy({user:e,notice:t=null,stored:n}){return e.notice?a(ey,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(yl,{item:r},Br(r)))}):null,a("span",{children:e.text})]})}o(sy,"UserMessage");function ZE({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:w=null,pickedHelper:S=null}){let k=w?.helpers??[],v=ab(Fi(e,d),w?.stepIds??
[]),E=k.filter(se=>se.status==="working"&&(se.waited||!t)),M=e.user,N=v.end,R=N?.at??null,C=t||e.items.length>0,O=M?.at??N?.startedAt??null,_=He(jr).quiet,P=t||!_&&v.entries.length>0,K=N?.status==="co\
mplete"&&l?.state==="failed"?"error":N?.status??null,D=v.report,I=!t&&(l||D),z=t?null:$x(v,d),H=l?.state==="failed"?null:z?.primary,X=v.frames,Y=X.at(-1)??null,Q=[...v.assets];for(let se of[...X,...Gi(
v.replies,d),...z?.changes.map(V=>V.image)??[]])se&&!Q.some(V=>V.path===se.path&&V.version===se.version)&&Q.push(se);let q=F(null);q.current=Q;let U=De((se,V)=>{let ne=q.current,le=ne.findIndex(me=>me.
path===se.path&&me.version===se.version);le===-1?x([...ne,se],ne.length,V):x(ne,le,V)},[x]),ae=m&&!s,[de,re]=ry(),Ae=!t&&l?.state!=="failed"&&!H&&Y?a(Jx,{frames:X,onOpen:U}):null,W=H?l?[]:[H]:Ae?X.map(
se=>se.path):[],Z=null,oe=null;i&&c&&(s?oe=I?a("span",{children:`Playable again when ${Se} finishes`}):null:ae?Z=a(Ts,{onSend:y,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:D,stored:u},
`player:${c.id}`):Gn(c)?Z=a(Ro,{game:c,onPlay:h,state:"ready"}):Z=a(Ro,{game:c,state:"unplayable"}));let ke=ae||I||H?null:Z,he=I||H?a(Qx,{art:z,primary:H,replay:Ae,play:ae?null:Z,at:R,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:U,onSend:y,parts:{...v,startedAt:O??null,endedAt:N?.at??null},playLabel:oe,report:D}):Ae,Oe=v.outro.map((se,V)=>a(tn,{item:se,featuredPaths:W,onOpenAsset:U,root:d},`o${V}`)),
J=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:de,children:[M?a(sy,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(se=>se.kind==="user"&&se.followup).map((se,V)=>a(
sy,{user:se},se.submission??`followup${V}`)),C?f("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${dt(M.
model).name}${M.effort?` · ${Cs(M.effort)}`:""}`}):null,...v.intro.map((se,V)=>a(tn,{item:se,featuredPaths:W,onOpenAsset:U,root:d},`i${V}`)),P?a(qi,{endedAt:N?.at??null,folded:_,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:U,parts:v,root:d,startedAt:O??n??(t?Date.now():null),status:K},"worked"):null,k.length?a(Zx,{helpers:k,picked:S,stored:u},"helpers"):null,E.length?a(ty,{helpers:E,stored:u},"w\
aiting"):null,...Oe,he,ae?Z:null,ke&&v.note?f("div",{className:"cs-b-bc",children:[ke,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):ke,...v.errors.map(
(se,V)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(L,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:se.
text}),A&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(se.text)&&a(j,{size:"sm",variant:"outline",onClick:o(()=>G.navigate(Ba(/api key/i.
test(se.text)?"keys":"accounts",void 0,Xt())),"onClick"),children:"Reconnect provider"}),A&&!s&&se.resend?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>y(se.resend.text,se.resend.shown,se.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${V}`)),v.buildFailed&&!t&&!I?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(L,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,N?.status==="interrupted"&&A&&!s?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!s&&!t?a(Vx,{stored:u,suggestions:D?.suggestions}):null]}):null]});return a(tp.Provider,{value:!re,children:J})}o(ZE,"TurnView");var eC=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),iy=kr(ZE,(e,t)=>eC(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ds=40,ay=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function ly({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:m}){
let h=He(jr),g=t?.items??[],b=pe(()=>ir(g),[g]),x=F(new Map),y=pe(()=>{let W=new Map;for(let Z of _l(b)){let oe=JSON.stringify(Z),ke=x.current.get(Z.key),he=ke&&ke.sig===oe?ke.build:Z;x.current.set(Z.
key,{sig:oe,build:he}),W.set(Z.index,he)}return W},[b]),A=F(new Map),w=pe(()=>{let W=new Map;for(let[Z,oe]of Dl(b,t?.helpers)){let ke=JSON.stringify(oe),he=A.current.get(Z);A.current.set(Z,he&&he.sig===
ke?he:{sig:ke,bundle:oe}),W.set(Z,A.current.get(Z).bundle)}return W},[b,t?.helpers]),S=ce(ps),k=pe(()=>S?.stored===n?Ol(w,S):null,[w,S,n]),v=He(Yt),E=F(null),M=F(!0),[N,R]=B(!1),[C,O]=B(()=>tu(n,b,Ds)??
Ds),_=F(!1),P=!!t?.busy;fe(()=>{let W=tu(n,b,Ds);_.current=W!==null,M.current=W===null,O(W??Ds),R(W!==null)},[n]),fe(()=>{Ux(g)||Wx(E.current)},[n,C]);let K=F(null);fe(()=>{let W=E.current;W&&(_.current?
(_.current=!1,jx(n,W),I()):K.current!=null?(W.scrollTop=W.scrollHeight-K.current,K.current=null):M.current?W.scrollTop=W.scrollHeight:R(!0))},[g,t?.queued,C]);let D=F(null),I=o(()=>{D.current=Fx(E.current)},
"noteReading");T(()=>{let W=E.current,Z=W?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let oe=new ResizeObserver(()=>{let he=D.current;K.current==null&&(M.current?W.scrollTop=W.scrollHeight:
he?.node.isConnected&&(W.scrollTop+=he.node.getBoundingClientRect().top-W.getBoundingClientRect().top-he.offset,M.current=!!he.closing&&ay(W),R(Oe=>Oe&&!M.current)))}),ke=o(he=>{M.current=!1,D.current=
{...he.detail,node:he.target,offset:he.target.getBoundingClientRect().top-W.getBoundingClientRect().top}},"hold");return oe.observe(Z),W.addEventListener(ec,ke),()=>{oe.disconnect(),W.removeEventListener(
ec,ke)}},[n]);let z=o(()=>{let W=E.current;W&&(M.current=ay(W),I(),zx(n,W,M.current),M.current&&N&&R(!1))},"onScroll"),H=o(()=>{let W=E.current;M.current=!0,R(!1),W?.scrollTo?.({behavior:"smooth",top:W.
scrollHeight})},"jump"),[X,Y]=B(null);T(()=>{if(!u)return;let W=b.findIndex(oe=>oe.key===u.key);if(W===-1)return;if(W<b.length-C){O(b.length-W);return}let Z=E.current?.querySelector?.(`[data-turn="${u.
key}"]`);Z&&(m(null),M.current=!1,Z.scrollIntoView?.({block:"start"}),I(),Y({node:Z}))},[u,C,b,m]),T(()=>{if(!X)return;let{node:W}=X;W.setAttribute("data-flash","true");let Z=setTimeout(()=>W.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(Z),W.removeAttribute("data-flash")}},[X]);let Q=He(Wr),q=De((W,Z,oe)=>Q({assets:W,index:Z,opener:oe}),[Q]),U=pe(()=>{for(let W=b.length-1;W>=0;W-=1)if(nb(b[W]))
return W;return-1},[b]),ae=Math.max(0,b.length-C),de=b.length-1,re=pe(()=>{let W=[],Z=null;return b.forEach((oe,ke)=>{W[ke]=Z,oe.user?.model&&(Z={model:oe.user.model,effort:oe.user.effort??""})}),W},[
b]),Ae=Gl(t);return a(zi.Provider,{value:Ae,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:z,ref:E,children:f("div",{className:"cs-b-col",children:[ae>0?a("d\
iv",{className:"cs-b-earlier",children:a(j,{onClick:o(()=>{let W=E.current;K.current=W?W.scrollHeight-W.scrollTop:null,O(Z=>Z+Ds)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ae,Ds)}\
 earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ae).map((W,Z)=>{let oe=ae+Z;return a(iy,{build:y.get(oe)??null,chatBusy:P,ctx:e,game:oe===U?r:null,isLast:oe===de,helpers:w.get(W.key)??
null,pickedHelper:w.get(W.key)?.helpers.includes(k)?k:null,latestBuild:oe===U,live:P&&oe===de,turnStartedAt:P&&oe===de?t?.turnStartedAt??null:null,previousModel:re[oe]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:q,onPlay:i,onSend:d,playerOpen:oe===U&&s,root:v,stored:n,turn:W},W.key)}),...xp(t).map((W,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:W.text})]},`q${Z}`)),t?.lost?.length&&!P?a(tC,{chat:t,stored:n},"lost"):null,U===-1&&(s||Gn(
r))&&b.length&&!P?a("div",{className:"cs-b-her",children:s?a(Ts,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(Ro,{game:r,onPlay:i,state:"ready"})}):null,h.tail]})}),
N?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(L,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(ly,"Transcript");function tC({chat:e,stored:t}){let n=xp(e).length,r=Xa();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(L,{name:"debug-pause",size:14}),a("b",{children:`${Se} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:o(
()=>{fg(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(tC,"LostTurnCard");function cy({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=He(Hr),d=ce(t),p=De(k=>t.set(k?l:null),[t,l]),{openFor:u,since:m,capture:h}=ce(e),g=ce(m),b=ce(rs),x=b[l],y=x?.fromHistory?x:null;
T(()=>{h()},[h,y]),T(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),v=x&&x.seq>(k.seen[l]?.seq??0),E=k.startedChat&&[x?.sessionId,x?.conversationId].some(N=>N===k.startedChat||Vt.get(N)===k.startedChat),
M=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;k.since===m&&v&&(E||M)&&e.set({...k,openFor:l,seen:b})},[e,l,b,x,y,m,g,s?.busy,s?.opening]);let A=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&w&&l&&u===l&&Gn(r,d===l)),onBound:o(k=>Sx(c,l,k),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:rs.get()})),"onClosePlayer")}}o(cy,"useInlinePlayer");function dy(e,t,n){let[r]=B(()=>t!==null?t:We(e,"buildSelected","new")||"new"),s=t??r;return T(()=>{if(t===null){n(s);return}ve(e,"buildSelected",t)},[e,n,s,t]),s}o(dy,"useBuildSelection");function py({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:m}){let h=ce(Ge),g=ce(Pr),[b,x]=B({
bound:{},released:{}}),y=dy(n,u,c),A=pe(()=>r.map(ie=>{let ge=ie.session&&b.released[ie.id]!==ie.session.storedId?ie.session:null,Ie=b.bound[ie.id],Ce=ge?.storedId,$e=(!Ce||Ce===Ie?.replaces?Ie?.stored:
null)??Ce??null;return{...ie,session:ge,title:ie.displayTitle||ie.title,buildSession:$e}}),[r,b.bound,b.released]),w=pe(()=>[...Array.isArray(d)?d:[],...i.filter(ie=>!(d??[]).some(ge=>ge.storedId===ie.
storedId))].filter(ie=>!A.some(ge=>ge.buildSession===ie.storedId)),[d,i,A]),S=y.startsWith("pending:")?y.slice(8):null,k=S?A.find(ie=>ie.buildSession===S):null;T(()=>{k&&c(k.id)},[k?.id]),T(()=>{w.some(
ie=>h[ie.storedId]?.busy===!1)&&l()},[w.map(ie=>h[ie.storedId]?.busy).join(",")]);let v=k??A.find(ie=>ie.id===y)??null,E=w.find(ie=>ie.storedId===S)??null,M=y!=="new"&&!v&&!E,N=s&&M&&!S&&m.includes(y),
R=s&&M&&(S?!h[S]?.busy:!N),C=M&&(!s||!S),O=o(ie=>{e&&p.choose(ie===y?null:()=>c(ie))},"select");T(()=>{R&&O("new")},[R,y]),T(()=>(al.set(v?.id??null),()=>al.set(null)),[v?.id]);let _=!!(v?.session&&v.
session.thisProfile===!1),P=_?null:v?.buildSession??E?.storedId??null,K=P?h[P]:null,[D,I]=B({}),z=v&&P&&D[v.id]===P?P:null,H=!!(v&&!_&&(!P||z));T(()=>{I(ie=>{let ge=Object.entries(ie).filter(([Ie,Ce])=>A.
some($e=>$e.id===Ie&&$e.buildSession===Ce));return ge.length===Object.keys(ie).length?ie:Object.fromEntries(ge)})},[A]);let[X,Y,Q]=_p(n,y==="new"||H),q=g.has(v?.id),U=!!(K?.opening||P&&!H&&!K?.runtime&&
!K?.failure&&!K?.missing&&!K?.deleted);T(()=>{P&&K?.runtime&&ag(P,K.runtime)},[P]),T(()=>{!P||K?.runtime||K?.opening||K?.failure||K?.deleted||(v?.session?.storedId===P&&v.session.exists===!1?Le(P,ie=>ie.
missing?ie:{...ie,missing:!0}):bl(P,v?.id))},[P,K?.runtime]),T(()=>{P&&K&&!K.busy&&(K.lastCompleteAt??0)>(K.seenAt??0)&&Le(P,ie=>({...ie,seenAt:Date.now()}))},[P,K?.lastCompleteAt,K?.busy]);let ae=cy(
p,v,K,!C&&!_),de=o(()=>It()?(G.notify({kind:"warning",message:cn}),!0):!1,"refuseWhileUpdating"),re=o(async({idea:ie,name:ge,plan:Ie})=>{if(de())return!1;let Ce=null;try{Ce=await yp(ge.trim()||"New ga\
me",X,Q.data);let $e=await Tn({action:"start",stored:Ce,name:ge.trim()||null,plan:Ie}),ue=await Ld(Ce,$e?.pending?.createdAt);if(!await Ao(Ce,ie.trim(),ie.trim(),[],{mustLand:!0}))return Tn({action:"c\
ancel",stored:Ce}).catch(()=>{}),It()||G.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Be={storedId:Ce,name:ge.trim()||null,createdAt:Date.
now()/1e3};return t(Fe=>[...Fe,Be]),p.accept(ue,()=>c(`pending:${Ce}`)),l(),!0}catch($e){return G.notify({kind:"error",message:`Could not start the conversation: ${we($e).message}`}),Ce&&Tn({action:"c\
ancel",stored:Ce}).catch(()=>{}),!1}},"startGame"),Ae=o(async ie=>{try{await Tn({action:"cancel",stored:ie.storedId})}catch(ge){G.notify({kind:"error",message:`Could not discard it: ${we(ge).message}`});
return}t(ge=>ge.filter(Ie=>Ie.storedId!==ie.storedId)),O("new"),l()},"discard"),W=H?null:P,Z=W?K:null,oe=Z?.unsettled?null:Z?.items??null,ke=b.bound[v?.id],he=ke&&ke.stored===P?ke.replaces??v.id:P??v?.
id??"",Oe=F(null);(!Z?.busy||Oe.current===null)&&(Oe.current=oe);let J=pe(()=>_l(ir(Oe.current??[])),[Oe.current]),se=o(async(ie,ge=[],Ie=ie,Ce)=>{if(de())return!1;let $e=p.state.get().capture();if(!H)
return $e&&await $e,P?Ao(P,ie,Ie,ge,Ce):!1;let{id:ue,title:Be}=v;if(Pr.get().has(ue))return!1;Pr.set(new Set([...Pr.get(),ue]));try{let Fe=await yp(Be,X,Q.data);return de()?!1:(await Promise.all([Tn({
action:"bind",game:ue,stored:Fe,...z?{replace:z}:{}}),$e]),ae.onBound(Fe),Ce?.onBound?.(P??ue,Fe),x(An=>({...An,bound:{...An.bound,[ue]:{stored:Fe,replaces:P}}})),l(),await Ao(Fe,ie,Ie,ge,Ce))}catch(Fe){
return G.notify({kind:"error",message:`Could not start the conversation: ${we(Fe).message}`}),!1}finally{Pr.set(new Set([...Pr.get()].filter(Fe=>Fe!==ue)))}},"send"),V=o(()=>{v&&P&&K?.missing&&!Pr.get().
has(v.id)&&I(ie=>({...ie,[v.id]:P}))},"startOver"),ne=o(async ie=>{let ge=ie?.buildSession;if(ge){try{await Tn({action:"unbind",game:ie.id,stored:ge})}catch(Ie){G.notify({kind:"error",message:`Could n\
ot stop editing ${ie.title}: ${we(Ie).message}`});return}nt("session.set_hidden",{session_id:ge,hidden:!1}).catch(Ie=>console.warn("[hermretro] could not show the old conversation in the sidebar:",we(
Ie).message)),x(Ie=>{let Ce={...Ie.bound};return delete Ce[ie.id],{...Ie,bound:Ce,released:{...Ie.released,[ie.id]:ge}}}),y===ie.id&&O("new"),l()}},"stopEditing"),le=F({key:"",value:{}}),me=pe(()=>{let ie={};
for(let[Ie,Ce]of Object.entries(h))ie[Ie]={busy:!!Ce?.busy,waiting:!!Ce?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:Ie!==P&&(Ce?.lastCompleteAt??0)>(Ce?.seenAt??
0)};let ge=JSON.stringify(ie);return ge!==le.current.key&&(le.current={key:ge,value:ie}),le.current.value},[h,P]),qe=v?.title??E?.name??(C?"Build":"New game"),Re=pe(()=>Ag(A,w,me,y),[A,w,me,y]),ze=pe(
()=>A.filter(ie=>!ie.buildSession&&ie.id!==y),[A,y]);return T(()=>{if(!e)return;let ie=o(ge=>{if(!(ge.ctrlKey||ge.metaKey)||ge.altKey||ge.shiftKey||!/^[1-9]$/.test(ge.key))return;let Ie=Re[Number(ge.key)-
1];Ie&&(ge.preventDefault(),O(Ie.key))},"onKey");return window.addEventListener("keydown",ie),()=>window.removeEventListener("keydown",ie)},[Re,e]),{builds:J,composerKey:he,discard:Ae,draftOptions:Q,draftPick:X,
elsewhere:_,entries:Re,fresh:H,game:v,inlinePlayer:ae,library:ze,opening:U,pendingItem:E,refuseWhileUpdating:de,select:O,selected:y,send:se,setDraftPick:Y,shownChat:Z,shownStored:W,startGame:re,startingGame:q,
startOver:V,stopEditing:ne,stored:P,title:qe,unreadable:N,waitingForSelection:C}}o(py,"useBuildConversation");function uy({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Kb(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let m=e.background?
i[e.background]:null;m&&u.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-Np(h.canvasWidth),x=((Number(h.y)||0)+
1)*8-h.canvasHeight;or(u,Ir(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:x*t,width:h.canvasWidth}),n&&h.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(uy,"SceneCanvas");function fy({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(fy,"CoverInGame");function my({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}o(my,"HintBar");function ru({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=B(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(ru,"NoteBar");var hn={width:160,height:144};function hy({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=F(null),{asset:d}=Tt(e.path,e.version),p=Eo(d?.dataUrl,d),{canvasWidth:u,canvasHeight:m}=t;
return fe(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=hn.width*l,h.height=hn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),p&&g.drawImage(p,0,0,hn.width,hn.height,
0,0,hn.width*l,hn.height*l),n&&i)){let b=Math.floor((hn.width-u)/2),x=Math.floor((hn.height-m)/2);or(g,Ir(n,r),i,{flip:s?.flip,height:m,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(hy,"OnBackground");function nC({background:e,on:t,onPick:n}){let[r,s]=lr();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Up,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(nC,"BackgroundChoice");function gy({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(nC,{background:r,on:r===t,onPick:n},r.key))]})}o(gy,"BackgroundStrip");var rC=[["½×",.5],["1×",1],["2×",2]];function oC({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(oC,"Scrubber");function by({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(L,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(L,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(L,{name:"debug-step-over",size:14})}),a(oC,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:rC.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(by,"PlaybackBar");var sC={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function xy(e,t){let n=F(e);n.current=e,T(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=sC[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(xy,"usePopupKeys");var yy=[1,2,3,4,6,8,12,16],$i=o(e=>yy.find(t=>t>e)??16,"zoomIn"),Hi=o(e=>[...yy].reverse().find(t=>t<e)??1,"zoomOut");function wy(e){let[t,n]=B({width:0,height:0});return fe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Nt(s,r)},[]),t}o(wy,"useBoxSize");function vy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(vy,"fitScale");function ky({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Rg,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(ky,"ImageStage");function iC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Hi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t($i(e)),"onClick"),type:"button",children:"+"})]})}o(iC,"ZoomControl");function Ay({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=F(null);return T(
()=>{let u=l.current;if(!u||!d)return;let m=o(h=>{h.preventDefault(),i(h.deltaY<0?$i(s):Hi(s))},"onWheel");return u.addEventListener("wheel",m,{passive:!1}),()=>u.removeEventListener("wheel",m)},[d,s]),
f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let m=l.current;u.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:m.scrollLeft,top:m.scrollTop},m.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let m=l.current;p.current&&m&&(m.scrollLeft=p.current.left-
(u.clientX-p.current.x),m.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(L,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(L,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(iC,{scale:s,setZoom:i}):null,c?f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}o(Ay,"StageViewport");function Sy(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(Sy,"isCurr\
ent");var zn="On a background";function nc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(nc,"Segment");function Ey({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Es(
i?.id,i?.sourceDigest),m=s?.lastAssetChange,[h,g]=B(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=pe(()=>kb(e,e[t],u,h.paths),[e,t,u,h.paths]),x=b.flatMap(
([,ye])=>ye),[y,A]=B(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(ye=>ye.key===y.key)??x.find(ye=>ye.path===y.path)??null,S=y.path,{state:k,asset:v}=Tt(S,h.paths.
has(S)?null:y.version),E=Eo(v?.dataUrl,v),M=s?.lastCompleteAt??0,N=Wl(S,M),R=N?.kind??(v?.sprite?"sprite":v?.kind)??"image",C=R==="sprite"?N?.sprite??null:null,O=pe(()=>zl(wl(C)),[C]),_=N?.scenes??[],
P=x.filter(ye=>ye.kind==="background"),K=R==="sprite"?["Alone",...C&&P.length?[zn]:[],..._.length?["In game"]:[]]:R==="cover"?["Image","In game"]:R==="background"?["Image",..._.length?["In game"]:[]]:
[],[D,I]=B(null),z=K.includes(D)?D:K[0]??"Image",[H,X]=B(null),[Y,Q]=B(null),[q,U]=B(0),[ae,de]=B(!0),[re,Ae]=B(1),[W,Z]=B("fit"),[oe,ke]=B(null),[he,Oe]=B(0),J=F(null),se=F(null),V=F(null),ne=wy(V),le=O[H]??
O.find(ye=>ye.name===y.state)??O[Ab(O)]??null,me=jl(le),qe=me.includes(Y)?Y:me[0]??"",Re=Ns(le,qe),ze=Re?.frames??[],ie=ze.length?q%ze.length:0,ge=(z==="Alone"||z===zn)&&ze.length>1,Ie=z==="Alone"&&ze.
length>1,Ce=N?.palette?.colors??null,$e=P.find(ye=>ye.key===oe)??P[0]??null,ue=_[he]??_[0]??null,Be=s?.assetChange?.path===S,Fe=!!c,$t=Sy(v,N)&&(Fe||!!(d&&kp(s))),Qe=w?.name??v?.name??wt(S),mt=C?.name||
Qe,Ee=R==="sprite"?[mt,O.length>1?le?.name:""].filter(Boolean).join(" "):Qe;T(()=>{I(null),Z("fit"),U(0),X(null),Oe(0),de(!0)},[S,y.version]),T(()=>U(0),[H,qe]),T(()=>{if(!ge||!ae)return;let ye=setInterval(
()=>U(ti=>(ti+1)%ze.length),As(C?.animSpeed)/re);return()=>clearInterval(ye)},[ge,ae,ze.length,C?.animSpeed,re]),fe(()=>{let ye=r??document.activeElement,ti=J.current;return ti?.focus({preventScroll:!0}),
()=>{let ni=document.activeElement;ye?.isConnected&&(ti?.contains(ni)||ni===document.body)&&ye.focus({preventScroll:!0})}},[r]);let st=[E?.naturalWidth??0,E?.naturalHeight??0,48];z===zn?st=[hn.width,hn.
height,48]:z==="In game"&&ue?st=[(Number(ue.width)||20)*8,(Number(ue.height)||18)*8,48]:Re&&(st=[C.canvasWidth,C.canvasHeight,140]);let Bt=W==="fit"?vy(ne,...st):W,Sn=z!=="In game"||R!=="cover",Zs=o(ye=>{
I(ye),Z("fit")},"showView"),Sa=o(ye=>A({key:ye.key,path:ye.path,version:ye.version}),"pick"),vr=o(ye=>Sa(x[(x.indexOf(w)+ye+x.length)%x.length]),"stepPiece"),ei=o(ye=>{de(!1),U((ie+ye+ze.length)%ze.length)},
"stepFrame"),po=x.length>1&&w;xy({background:K.includes(zn)?()=>Zs(z===zn?"Alone":zn):null,close:p,note:$t?()=>se.current?.focus():null,piece:po?vr:null,play:ge?()=>de(ye=>!ye):null,side:Ie?ei:po?vr:null,
zoom:Sn?ye=>Z(ye>0?$i(Bt):Hi(Bt)):null},se);let on;k==="loading"||!E&&k!=="none"?on=a("span",{className:"cs-b-th lg loading"}):E?z===zn?on=a(hy,{animation:Re,background:$e,colors:Ce,image:E,scale:Bt,sprite:C,
tiles:ze[ie]}):z==="In game"&&R==="cover"?on=a(fy,{game:i,image:E}):z==="In game"&&ue?on=a(uy,{highlight:C?.id??null,refresh:M,scale:Bt,scene:ue}):Re?on=a(Bs,{colors:Ce,flip:Re.flip,image:E,scale:Bt,sprite:C,
tiles:ze[ie]}):on=a(ky,{image:E,scale:Bt}):on=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Ke=null;z==="In game"&&R!=="cover"&&_.length>1?Ke=a(nc,{labels:_.map(ye=>ye.
name),onPick:Oe,value:_.indexOf(ue)}):z!=="In game"&&me.length>1&&(Ke=a(nc,{labels:me,onPick:o(ye=>Q(me[ye]),"onPick"),value:me.indexOf(qe)}));let tt=z!=="In game"&&O.length>1?a(nc,{className:"cs-v-st\
ates",labels:O.map(ye=>ye.name||mt),onPick:X,value:O.indexOf(le)}):null,Ea=o(ye=>{let{[S]:ti,...ni}=l;return c(ye?{...ni,[S]:{name:Qe,text:ye}}:ni),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:p,children:f("div",{"aria-label":Ee,"aria-modal":"true",className:"cs-v",onClick:o(ye=>ye.stopPropagation(),"onClick"),ref:J,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[
a("span",{className:"cs-v-crumb",children:R==="sprite"?`Sprites / ${mt}`:Sb(R)??vl[R]??"Image"}),a("h2",{className:"cs-v-name",title:S,children:Ee}),a("span",{className:"cs-grow"}),a("button",{"aria-l\
abel":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(L,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Eb,{notes:l,onPick:Sa,sections:b,selected:w,sprite:C&&O.length?
{colors:Ce,direction:qe,image:E,info:C,onState:X,stateIndex:O.indexOf(le),states:O}:null}),f("div",{className:"cs-v-main",children:[K.length>1||Ke||tt?f("div",{className:"cs-v-views",children:[K.length>
1?a(nc,{labels:K,onPick:o(ye=>Zs(K[ye]),"onPick"),value:K.indexOf(z)}):null,tt,a("span",{className:"cs-grow"}),Ke]}):null,a(Ay,{dark:z===zn,frameTag:Ie?`Frame ${ie+1} / ${ze.length}`:null,onStep:po?vr:
null,scale:Bt,setZoom:Z,stageRef:V,working:Be,zoomable:Sn,children:on}),z===zn?a(gy,{backgrounds:P,onPick:o(ye=>ke(ye.key),"onPick"),picked:$e}):null,Ie?a(by,{frame:ie,frames:ze.length,onFrame:o(ye=>{
de(!1),U(ye)},"onFrame"),onPlaying:de,onSpeed:Ae,onStep:ei,playing:ae,speed:re}):null,Fe?a(ru,{action:"Save note",disabled:!$t,initial:l[S]?.text??"",inputRef:se,onSubmit:Ea,placeholder:"Note on this \
piece"},S):a(ru,{action:"Send",disabled:!$t,inputRef:se,onSubmit:o(ye=>!!ye&&d(ye,ye,[{path:S,name:v?.name??wt(S)}]),"onSubmit"),placeholder:"Ask for a change"},S),a(my,{hints:[po?["↑ ↓","Pieces"]:
null,Ie?["← →","Frames"]:po?["← →","Pieces"]:null,ge?["Space","Play"]:null,Sn?["+ −","Zoom"]:null,K.includes(zn)?["B","Background"]:null,$t?["N",Fe?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}o(Ey,"AssetPopup");function Cy({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=ce(ps),[A,w]=mb(e),[S,k]=B(null),[v,E]=B(null),M=py({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:s,pendingGames:i,playerVisit:h,
selection:r,unavailable:u}),{builds:N,composerKey:R,discard:C,draftOptions:O,draftPick:_,elsewhere:P,entries:K,fresh:D,game:I,inlinePlayer:{onClosePlayer:z,onFrame:H,onPlay:X,playerOpen:Y},library:Q,opening:q,
pendingItem:U,refuseWhileUpdating:ae,select:de,selected:re,send:Ae,setDraftPick:W,shownChat:Z,shownStored:oe,startGame:ke,startingGame:he,startOver:Oe,stopEditing:J,stored:se,title:V,unreadable:ne,waitingForSelection:le}=M,
[me,qe]=B(null);T(()=>qe(null),[oe,I?.id]);let Re=o((Qe,mt,Ee,st)=>Ae(Qe,Ee??[],mt??Qe,st),"sendFromTurn"),ze=a(Sg,{entries:K,library:Q,onRequestSeen:o(()=>E(null),"onRequestSeen"),request:v,onDiscard:o(
Qe=>C(Qe),"onDiscard"),onOpenChat:Pn,onSelect:de,onStop:J,selected:re,title:V}),ie=Xb({chat:Z,ctx:e,game:I,hardwareOn:g,onLibraryChanged:m,onPlay:X,pending:U,playing:Y,send:o(Qe=>Ae(Qe),"send")}),ge=re===
"new"?a("header",{className:"cs-b-head",children:ze}):f("header",{className:"cs-b-head",children:[ze,ie?ie.track:a(bg,{builds:N,chat:Z,game:I}),ie?null:a("span",{className:"cs-grow"}),I&&!P?a(Cr,{name:"\
build.gameActions",props:{ctx:e,game:I,busy:!!(x||Z?.busy)}}):null,I&&!P?a(xg,{builds:N,busy:!!(Z?.busy||Z?.opening||Z?.missing||Z?.failure||he||x),game:I,stored:oe,onRestore:o((Qe,mt,Ee)=>!ae()&&hg(I.
id,Qe,mt,Ee,(st,Bt)=>Ae(st,[],Bt,{mustLand:!0}),m),"onRestore"),onShow:o(Qe=>k({key:Qe,stored:oe}),"onShow")},I.id):null,U&&!Z?.busy?a(j,{onClick:o(()=>{C(U)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),Ie=Z?.runtime&&Z.busy?Z.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered):null,Ce=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:q?"Opening the conversation…":`Tell ${Se} what to make or change in ${V}.`}),q?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):
null]})}),$e=p||(ne?"Could not read the selected game.":null),ue=$e?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:$e},"library-error"):null,Be;le?Be=$e?null:a("div",{className:"\
cs-b-empty",children:a(Xe,{quiet:!0,children:"Reading your games…"})}):P?Be=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${I.session.
profileName?`“${I.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Z?.missing?Be=f("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),I?a(j,{disabled:he,onClick:Oe,size:"sm",children:"Start a new conversation"}):null]}):Z?.failure?Be=
f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Z.failure}`}),a(j,{onClick:o(()=>{Ni(oe)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!Z?.items?.length||Z.unsettled)&&!Z?.busy?Be=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Ce,(Y||Gn(I))&&!q?a("div",{className:"cs-b-her",children:Y?a(
Ts,{ctx:e,game:I,onSend:Re,note:null,onClose:z,onFrame:H,stored:oe},`player:${I.id}`):a(Ro,{game:I,onPlay:X,state:"ready"})}):null]})}):Be=a(ly,{chat:Z,ctx:e,empty:Ce,game:I,onClosePlayer:z,onFrame:H,
onPlay:X,onSend:Re,focusTurn:S?.stored===oe?S:null,onFocusHandled:k,playerOpen:Y,stored:oe},oe??"none");let Fe=!le&&a(Tg,{busy:!!Z?.busy,game:I,fresh:D,disabled:!!(!b||x||he||P||Z?.opening||Z?.missing||
Z?.failure||!D&&!Z?.runtime),onSend:Ae,onStop:o(()=>{wp(oe)},"onStop"),picker:P||Z?.missing?null:D?a(Ip,{ctx:e,disabled:he||x,onPick:W,options:O,pick:_}):oe?a(qg,{chat:Z,ctx:e,disabled:!Z?.runtime,stored:oe}):
null,placeholder:x?"hermretro is updating. You can send again in a moment.":he?"Starting the conversation…":Z?.busy?`Reply to ${Se}…`:ie?.placeholder??`Tell ${Se} what to change in ${V}…`,status:Z?
a(Lx,{chat:{...Z,stored:oe},onStop:o(()=>{wp(oe)},"onStop")}):null,ask:Ie&&oe?a(Gx,{item:Ie,stored:oe},Ie.requestId??"prompt"):ie?.ask??null,review:ie?.review??null,stored:oe,draftKey:se??I?.id??null},
`composer:${R}`),An=re==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Ar,{id:"platformer"},"level"),ge,ue,a(Ha,{draftFocus:t,onStart:ke,updating:x,picker:a(Ip,{ctx:e,onPick:W,options:O,
pick:_,up:!1})},"new"),a(Cg,{entries:K,onAll:o(Qe=>E(mt=>({view:Qe,seq:(mt?.seq??0)+1})),"onAll"),onSelect:de,others:Q},"shelf")]}):f("div",{className:"cs-b-chat",children:[ge,ue,f("div",{className:"c\
s-b-body",children:[...ie?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(jr.Provider,{value:ie.view,children:Be},"body"),Fe]},"main"),ie.sheet]},"plan")]:[Be,
Fe],me?a(Ey,{...me,chat:Z,game:I,notes:ie?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:ie?.onNotes,onSend:oe?(...Qe)=>mg(oe,...Qe):null},"popup"):null]})]}),$t=re!=="new"&&Z&&y?.stored===oe?a(vb,{
chat:Z,onWidth:w,picked:y,stored:oe,width:A},`helper:${oe}:${y.key}`):null;return a(Yt.Provider,{value:Ox(I,Z?.items??[]),children:a(Wr.Provider,{value:qe,children:f("div",{className:"cs-b","data-help\
er":$t?"true":void 0,style:$t?hb(A):void 0,children:[An,$t]})})})}o(Cy,"BuildPage");async function aC(e){if(It())throw new Error(cn);let{data:t}=await Ut(Pa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(aC,"createStudioProf\
ile");var ou=null;function su(e){return ou??=aC(e).finally(()=>{ou=null}),ou}o(su,"createStudioProfileOnce");var oc=[$,"install"],Yi="installStartPending",Ky="start_admitted",lC=6e4,cC=new Set(["idle","running","done","failed","cancelled","interrupted"]),bn="The install status could not be confirmed.",dC="Th\
e game tools are being installed.";function Os(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&cC.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Os,"confirmedInstall");function gn(e){return e.storage.get(Yi,null)}o(gn,"pendingStart");function By(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(By,"validAdmission");function Vr(e,t){return By(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Vr,"sameAdmission");function iu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(iu,"installBusy");async function Ny(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ut(Qn,s,3e4);if(Os(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=we(s);n={error:i,unsupported:l}}let r=e.getQueryData(oc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||bn}}o(Ny,"fetchInstall");function rc(e,t){return e&&t?.ok===!0&&Vr(e.admission,t.expired_admission)}o(rc,"expired");function au({ctx:e,
enabled:t,polling:n}){let r=Ue(),s=F(!1),[i,l]=B(null),c=gn(e),d=Ne({queryKey:oc,queryFn:o(()=>Ny(r,gn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let S=w?.state?w.state.data:w;return gn(e)||S?.ok===
!1||iu(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Os(d.data),u=iu(d.data),m=c&&!rc(c,d.data),h=i===!0||!!m&&Vr(i,c.admission),g=d.isError?we(d.error).message:d.data?.error,b=m&&(c.error||
bn)||!p&&(g||d.data&&bn)||null,x=!m&&!u&&p;return T(()=>{rc(c,d.data)&&Vr(c.admission,gn(e)?.admission)&&e.storage.set(Yi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
gn(e)||It())return null;s.current=!0,l(!0);let w=null;try{let{data:S}=await Ut(Qn,{action:"prepare_start"},3e4);if(S?.ok!==!0||!By(S.admission))return{ok:!1,error:S?.error||bn};if(gn(e)||It())return null;
if(e.storage.set(Yi,{admission:S.admission}),!Vr(S.admission,gn(e)?.admission))return{ok:!1,error:bn};w=S.admission}catch(S){return{ok:!1,error:we(S).message||bn}}finally{s.current=!1,l(w)}try{let S;try{
S=(await Ut(Qn,{action:Ky,admission:w},lC)).data}catch(E){S={error:we(E).message}}let k=Vr(w,S?.admission)&&Os(S,!0),v=S?.ok===!1&&(Vr(w,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAV\
AILABLE"||S.error===`Unknown action '${Ky}'.`);if(!Vr(w,gn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:oc}),!Vr(w,gn(e)?.admission))return null;r.setQueryData(oc,S)}if(k||v)e.storage.
set(Yi,null);else{let E=S?.error||bn;e.storage.set(Yi,{admission:w,error:E}),S={...S,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),S}finally{l(S=>S===w?null:S)}},"start"),starting:h,unavailable:b,
confirmIdle:o(async()=>{let w=gn(e),S=await Ny(r,w),k=gn(e);return s.current||iu(S)?dC:w&&!rc(w,S)||k&&!rc(k,S)?k?.error||w?.error||bn:Os(S)?null:S.error},"confirmIdle"),updateBlock:b||(p?null:bn)}}o(
au,"useInstall");function pC(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(pC,"nodeState");var Ry=["firmware","devmode","devicecli","hardware"],uC=["profile","toolchain",...Ry],fC={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Gs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Qi(e){let[t,n]=B(()=>({...We(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return ve(e,"setup",l),l}),"update")]}o(Qi,"useSetupMemory");function mC(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(mC,
"toolchainState");function Vi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?pC(s.node).ok?mC(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return uC.map(c=>({id:c,title:fC[c],hardware:Ry.includes(c),manual:c in Gs,state:l[c],
complete:l[c]==="done"}))}o(Vi,"computeSteps");var Ls={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var hC=66e4;function gC(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(gC,"needsClaude");function bC(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(bC,"signInError");function lu({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=B([]),l=F(null);fe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await yt(di,{},hC);if(u?.claude_login?.signed_in!==!0)throw new Error(bC(u));let m=l.current;if(m?.scope!==p)return;G.notify({kind:"success",message:"Si\
gned in to Claude"}),await m.onSignedIn()}catch(u){l.current?.scope===p&&G.notify({kind:"error",message:Je(u,"sign in to Claude")})}finally{i(u=>u.filter(m=>m!==p))}},"signIn")}}o(lu,"useClaudeSignIn");
function xC(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ls[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ls[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>G.navigate(Xo),"onClick"),children:"Repair"}}}o(xC,"ban\
nerParts");function cu({step:e,profile:t,signIn:n}){let{text:r,button:s}=xC(e,gC(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(L,{name:"warning",size:14}),a("span",{children:r}),
a(j,{...s,size:"sm",variant:"outline"})]})}o(cu,"RepairBanner");var My=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Py=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Fs="Restart Hermes to load the updated plugin.";function yC(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(yC,"requireAnswer");function Po({owner:e,route:t,revision:n}){return e===_e()&&Kn(e,t,n)}o(Po,"bindingCurrent");function Jr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Jr,"repairable");async function _y(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Po(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await G.requestProfile(s,t,n,r):await G.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(_y,"readAt");async function pt(e,t,n,r){
return yC(await _y(e,t,n,r))}o(pt,"requestAt");async function sc(e){return!!(await pt(e,Rt,{sync:!1})).restart_needed}o(sc,"restartNeeded");async function Ji(e){let t=jt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await pt(n,Yn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!we(c).notLoaded)throw c}let i=((typeof G.profileRoutes=="function"?await G.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(et(d)===Me)-+(et(c)===Me)),l=!1;for(let c of i){if(r&&et(c)!==Me)continue;let d={owner:e,revision:t,route:c},
p;try{p=await pt(d,Yn)}catch(u){if(we(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&et(c)===Me};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>et(d)===Me),null,...i.filter(d=>et(d)!==Me)]){let d={owner:e,revision:t,route:c};try{let p=await pt(d,Rt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=et(c)??p.profile?.name??e.profile,m=i.find(h=>h.connectionId===(e.connectionId??"local")&&h.targetProfile===u&&h.profile===(c?.profile??e.profile));return{...d,activationRoute:m,
data:{state:"legacy",status:p}}}}catch(p){if(!we(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Ji,"readFirstRun");async function du(e,t=!1){let n=await Ji(
_e());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await _y(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(du,"studioModels");var _o={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},wC={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Ty(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(Ty,"componentState");var Iy={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function pu(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,m)=>u+(m[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>_o[p.id]).join(" + "),detail:At(l)+(c?" / "+At(c):"")+(d?" · "+At(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=Iy[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+_o[r.id]}}o(pu,"instal\
lActivity");function vC(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(vC,"statusLabel");function uu({flow:e,onBuild:t}){
let[n,r]=B(!1),[s,i]=B(!1),[l,c]=B(""),d=F(null),{data:p,progress:u,retry:m}=e,h=Object.keys(_o).find(E=>Ty(u,E)==="failed"),g=pu(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=vC(e,h,b,g);T(()=>{if(!n)return;let E=o(M=>{d.current?.contains(M.target)||r(!1)},"close");return document.addEventListener("pointerdown",
E),()=>document.removeEventListener("pointerdown",E)},[n]);let A=o(async E=>{i(!0),c("");try{await E(),e.reload()}catch(M){c(M.message)}finally{i(!1)}},"act"),w=o((E,M,N=!1)=>a("button",{type:"button",
disabled:s||N,onClick:o(()=>{A(M)},"onClick"),children:E},E),"action"),S=u?.state==="cancelled",k=h&&u.run.components[h].error,v=l||e.error||m&&(k||!S&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:o(E=>{E.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
f("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||m),onClick:o(()=>r(!n),"onClick"),children:[a(L,{name:x||m?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(L,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(_o).map(([E,M])=>{let N=Ty(u,E);return f("div",{children:[M,a("span",{"data-state":N,children:N==="running"&&Iy[u.run?.
components?.[E]?.activity?.stage]||wC[N]})]},E)}),v&&a("p",{role:"alert",children:v}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):m?w(h&&!S?"Retry "+_o[h]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&w("Pause",e.cancel,!!u.cancel_requested_at),Jr(p)&&w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(uu,
"InstallStatus");var ic=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Xr="update",xn="updatePending",kC=3e5;function nn(e,t,n,r){return e.route?G.requestProfile(
e.route,t,n,r):G.request(t,n,r)}o(nn,"requestOn");async function fu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=G.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof G.profileRoutes!="function"||typeof G.requestProfile!="function")return null;let s=(await G.profileRoutes().catch(()=>[])??[]).find(i=>et(i)===t);return s?{route:s,profile:t}:
null}o(fu,"installTarget");async function ac(e=!1){let t=_e(),n=xt();if(n)return{route:n.route,profile:Me,owner:t};if(typeof G.profileRoutes!="function"||typeof G.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await G.profileRoutes()??[]).find(i=>et(i)===Me&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Me,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(ac,"studioReloadTarget");var AC=new Set(["starting","working","waiting","streaming"]);async function yn(e){
if(!e)return[];let t=await nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>AC.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(yn,"busyChats");function zs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(zs,"busySentence");function Dy(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===$||n?.key===$)??null}o(Dy,"pluginRow");async function lc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(lc,"refreshDesktopHalf");async function SC(e){if(e.owner&&e.owner!==_e())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof G.profileRoutes!="function")return!1;
let i=et(t)??e.profile??s.profile;if(t=(await G.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&et(c)===i),!t||s!==_e())return!1}let n=o(s=>G.requestProfile(t,"plugins.manage",{action:"\
toggle",name:$,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(SC,"reloadStudio");async function Oy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Me&&e.profile!==Me){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await nn(e,Pa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await SC(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Oy,"loadIntoStudio");async function cc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:m=2e3,checkTries:h=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await nn(e,"plugins.manage",{action:"update",name:$,...n},kC)}catch(w){let S=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:S}):{kind:"partial",error:`Hermes's answer was lost (${S}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Oy({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:m,checkTries:h});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await lc()}}o(cc,"runUpdate");async function dc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Oy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await lc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(dc,"runReload");async function EC(e){let{status:t}=e.data,n=et(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Me)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Fs);let s={profile:n,route:r},i=await dc({install:null,studio:s,busy:o(()=>yn(s),"busy"),loadedNow:o(()=>{if(!Po(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await pt({...e,route:r},Qn,{action:"status"});return Os(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:bn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(zs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Fs)}o(EC,"activate");function Gy({binding:e,reload:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async()=>{r(!0);try{await EC(e),Po(e)&&t()}catch(c){Po(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>G.navigate(Zo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(Gy,"LegacyGateway");var pc=o(e=>"pendingProviderDefault:"+e,"key");function Ly(e,t,n,r,s){let i=We(e,pc(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:We(e,"buildModel")};if(!ve(e,pc(t),c))throw new Error("Could not save model preferences.");return l}o(Ly,"stagePre\
ference");function Zr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=We(e,pc(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(We(e,"buildModel"))===JSON.stringify(r.before)&&Pp(e,r.
pick),ve(e,pc(t),null))}o(Zr,"reconcilePreference");function dr({id:e,label:t}){let n=Al(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(dr,"ProviderLogo");function Fy({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=B(null),d=e.map(w=>({...w,studio:is(t,w.provider)})).filter(w=>w.studio?.authenticated&&w.studio.models?.length),p=l?
d.find(w=>w.provider===l.provider):d[0],u=p?.studio,m=l?u?.models.includes(l.model)?l.model:"":u?.models[0],h=u?.capabilities?.[m],g=!m||Gr(h)?[]:Lr(h),b=l?.effort??"",x=m&&(!b||g.some(([w])=>w===b)),
y=o(()=>{if(!x)return;let w={provider:p.provider,model:m,...b?{effort:b}:{}};c(w),n(w)},"submit"),A=o(w=>{let S=d.find(k=>k.provider===w);c({provider:w,model:S.studio.models[0]})},"chooseProvider");return f(
Ve,{children:[a("h2",{children:"Model defaults"}),d.length?f(Ve,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:p?.provider??"",onChange:w=>A(w.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(w=>f("option",{value:w.provider,children:[w.label," · ",w.profile]},w.provider))]})]}),u&&f("label",{className:"cs-fr-field",
children:["Default model",f("select",{value:m,onChange:w=>c({provider:p.provider,model:w.target.value}),children:[!m&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(w=>a("op\
tion",{value:w,children:Ks(w)},w))]})]}),!!m&&(!!g.length||!x)&&f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([w,S])=>a("button",{"aria-pressed":w===b,onClick:()=>c({provider:p.provider,model:m,effort:w}),children:S},w))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(Fy,"ProviderDefaults");var js={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},mu=o(e=>`${js[e.kind]}\
 · ${e.profile}`,"sourceLabel"),Us=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),zy=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function uc({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=B(null),[d,p]=B({}),[u,m]=B({}),[h,g]=B(null),[b,
x]=B(null),[y,A]=B(""),[w,S]=B(""),[k,v]=B(!1),[E,M]=B(0),[N,R]=B(null),[C,O]=B(!1),[_,P]=B(!1),K=F(null);T(()=>{if(!s)return;let Q=!0;return c(null),g(null),p({}),m({}),A(""),R(null),S(""),O(!1),P(!1),
n().then(q=>{if(q)throw new Error(Fs);return Q&&t("manage_providers")}).then(q=>{if(q){if(!q.visit)throw new Error(Fs);if(!Q){i&&zy(t,q.visit);return}return Zr(e,q),K.current=q.visit,O(!0),t("discover\
_providers",{visit:q.visit,connections:!0}).then(U=>{Q&&(Array.isArray(U.connections)&&g({...U,session:q.session}),x(U.model_revision),c(U.providers))})}}).catch(q=>{Q&&S(q.message)}),()=>{Q=!1,i&&K.current&&
zy(t,K.current),K.current=null}},[t,E,s]);let D=o(Q=>Q.sources.find(q=>q.id===u[Q.provider])??Q.sources.find(q=>q.kind!=="unavailable")??Q.sources[0],"sourceFor"),I=(l??[]).filter(Q=>d[Q.provider]).map(
D).filter(Q=>Q.kind!=="unavailable"),z=I.flatMap(Q=>Q.models.map(q=>({source:Q.id,model:q}))),H=z.find(Q=>JSON.stringify(Q)===y),X=o(async Q=>{let q=K.current;if(q){v(!0),S("");try{Q==="skip_providers"?
await t(Q,{visit:q}):await t(Q,{visit:q,source:N?.source,sources:I.map(U=>U.id),default_model:H?{...H,revision:b}:null},Q==="provider_sign_in"?315e3:void 0),K.current===q&&(K.current=null,O(!1)),r()}catch(U){
S(U.message),R(U.code==="SIGN_IN_REQUIRED"?U:null),U.code==="PROVIDERS_REOPENED"&&P(!0)}finally{v(!1)}}},"perform"),Y=o(()=>{R(null),_||S("")},"revise");return{rows:l,picked:d,model:y,setModel:A,error:w,
busy:k,login:N,opened:C,sourceFor:D,selected:I,opts:z,choice:H,perform:X,inventory:h,visit:K,request:t,onDone:r,toggle:o(Q=>{Y(),p({...d,[Q]:!d[Q]})},"toggle"),pickSource:o((Q,q)=>{Y(),m({...u,[Q]:q})},
"pickSource"),reload:o(()=>{Y(),M(Q=>Q+1)},"reload")}}o(uc,"useProviderPicker");var hu="claude-subscription-directsdk-experimental",bu=o(e=>js[e.method]??js[e.kind]??"Hermes","label"),xu=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),jy=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),CC=o(e=>jy(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function fc(e){let t=e.method==="shared_oauth"?"default":$;G.navigate(
Ba(CC(e),t,Xt()))}o(fc,"openProvider");function Uy(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o(Uy,"sourceFor");function KC({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=B(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return f(Ve,{children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),f("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=Uy(d,{...n,...t}),u=t[d.provider]===p.id;return f("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(dr,{id:d.provider,label:d.label}),f("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:xu(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:m=>r(d,m.
target.value,!0),children:d.sources.map(m=>f("option",{value:m.id,children:[xu(m)," · ",bu(m)]},m.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:bu(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&f("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(KC,"Selecti\
on");function gu({row:e,action:t,skip:n,status:r,retry:s}){return f("div",{className:"cs-fr-row cs-fr-act",children:[a(dr,{id:e.provider,label:e.label}),f("div",{children:[a("strong",{children:e.label}),
a("small",{children:[bu(e),xu(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),f("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(gu,"Account");function mc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Ue(),u="providerSelection:"+s.session,[m,h]=B(s),[g,b]=B(()=>We(e,u,{})??{}),[x,y]=B({}),[A,w]=B(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[S,k]=B([]),[
v,E]=B(null),[M,N]=B([]),[R,C]=B(!1),[O,_]=B(!1),[P,K]=B(""),D=F(!1),[I,z]=B(0),H=l.current,X=o(()=>l.current===H&&!!H,"current"),Y=o((J,se={},V)=>{if(!X())throw new Error("Provider setup changed.");return i(
J,{visit:H,connections:!0,...se},V)},"call"),Q=o(async J=>{if(!(D.current||!X())){D.current=!0,_(!0),K("");try{await J()}catch(se){X()&&K(se.message)}finally{D.current=!1,_(!1)}}},"run"),q=m.providers,
U=q.map(J=>({...J,...Uy(J,{...x,...g})})).filter(J=>J.id===g[J.provider]&&J.kind!=="unavailable"),ae=o((J,se,V=!1)=>{V&&y({...x,[J.provider]:se});let ne={...g};se&&(!V||g[J.provider])?ne[J.provider]=se:
delete ne[J.provider],b(ne),ve(e,u,ne)},"change"),de=o(async()=>{let J=await Y("discover_providers");return X()&&h(J),J},"scan"),re=o(async(J=!1)=>{let se=await du(s.session,J);return X()&&(N(se),z(V=>V+
1)),se},"catalog");T(()=>{A==="accounts"&&Q(()=>re())},[]),T(()=>{if(!I||O||A!=="defaults"&&A!=="accounts")return;let J=!0,se=setTimeout(async()=>{if(!(!X()||D.current))try{let V=await du(s.session);J&&
X()&&!D.current&&N(V)}catch{}},5e3);return()=>{J=!1,clearTimeout(se)}},[I,O,A,H]);let Ae=o(async J=>{try{let se=_e(),V=J?Ly(e,s.session,H,J,R):null,ne=await Y("finish_providers",{preference_id:V,default_model:J&&
!R?{provider:J.provider,model:J.model,revision:m.model_revision}:null});X()&&V&&Zr(e,{session:s.session,provider_finish:{visit:H,id:V}}),X()&&ne.provider_ids&&hi(se,ne.provider_ids)}catch(se){throw J&&
se.code==="IMPORT_CONFLICT"&&C(!0),se}X()&&(ve(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[$,"models"]}),c())},"done"),W=o(async(J,se=!1)=>{if(["native","existing"].includes(J.kind)&&(se&&J.
plugin===hu&&await n(di,{},66e4),!is(await re(J.kind==="native"),J.provider)?.authenticated))throw new Error("Sign in to "+J.label+" in HermRetro.");let V=se&&J.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await Y(V,{sources:[J.id],source:J.id,stage:!0,profile:J.profile,studio_provider:J.provider},se?315e3:void 0),X()&&(b(ne=>{let le={...ne};return delete le[J.provider],ve(e,u,le),le}),h(
ne=>({...ne,connections:[...ne.connections.filter(le=>le.provider!==J.provider),J]})),k(ne=>ne.filter(le=>le.id!==J.id)))},"connect"),Z=o(async()=>{await de(),C(!1),w("defaults"),await re(!0)},"defaul\
ts"),oe=o(async()=>{if(!U.length)return Ae();w("connect"),k(U);let J=[];for(let se of U)if(!["plugin","native","sign_in"].includes(se.kind))try{await W(se)}catch(V){J.push(se.label+" · "+V.message)}J.
length?K(J.join(" ")):U.some(se=>["plugin","native","sign_in"].includes(se.kind))?await de():await Z()},"start"),ke=o(async J=>{await Y("enable_provider_plugin",{sources:[J.id]},24e4);let se=await de();
if(E(null),!X())return;let V={...g},ne=!1,le=S.map(me=>{if(me.kind!=="plugin")return me;let qe=se.providers.find(ze=>ze.provider===me.provider)?.sources??[];if(me!==J&&qe.some(ze=>ze.id===me.id))return me;
let Re=qe.filter(ze=>me.plugin_source&&ze.plugin_source===me.plugin_source);return Re.length!==1||["plugin","unavailable"].includes(Re[0].kind)?(delete V[me.provider],ne=!0,me):(V[me.provider]=Re[0].id,
{...me,...Re[0]})});if(b(V),ve(e,u,V),ne)throw w("select"),new Error("Review the changed provider connections.");k(le)},"enable"),he=o(J=>{if(J.kind==="existing")return{label:"Check again",run:o(()=>Q(
()=>W(J)),"run")};if(J.kind==="plugin")return{label:"Enable plugin",run:o(()=>E(J),"run")};if(J.kind==="native"&&J.plugin!==hu)return{label:"Open Hermes",run:o(()=>fc(J),"run")};let se=["native","sign\
_in"].includes(J.kind);return{label:se?"Sign in":"Import",run:o(()=>Q(()=>W(J,se)),"run")}},"actionFor"),Oe=o(()=>{ve(e,u,{}),d("skip_providers")},"skip");return f("section",{className:"cs-fr-provider\
s","aria-label":"Model providers",onKeyDown:J=>{J.key!=="Escape"&&J.stopPropagation()},children:[a("fieldset",{disabled:O||t.busy||!X(),children:v?f(Ve,{children:[a("h2",{children:"Enable provider plu\
gin?"}),f("div",{className:"cs-fr-one",children:[a(dr,{id:v.provider,label:v.label}),f("div",{children:[a("strong",{children:v.plugin}),f("small",{children:[v.profile," → HermRetro"]})]})]}),f("div",
{className:"cs-fr-actions",children:[a("button",{onClick:()=>E(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>Q(()=>ke(v)),children:"Enable in HermRetro"})]})]}):A==="sele\
ct"?f(Ve,{children:[a(KC,{rows:q,sources:x,warnings:m.skipped_profiles??[],selected:g,change:ae}),f("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!q.length&&
!U.length,onClick:()=>Q(oe),children:Us(q,U)}),a("button",{onClick:()=>Q(de),children:"Refresh"}),a("button",{onClick:()=>fc({}),children:"Hermes Accounts"}),m.connections.length?a("button",{onClick:()=>w(
"accounts"),children:"Back"}):a("button",{onClick:Oe,children:r?"Close":"Skip for now"})]})]}):A==="connect"?f(Ve,{children:[a("h2",{children:"Connect providers"}),f("div",{className:"cs-fr-list",children:[
m.connections.filter(J=>!S.some(se=>se.provider===J.provider)).map(J=>a(gu,{row:J,status:"Imported"},J.provider)),S.map(J=>a(gu,{row:J,action:he(J),retry:J.kind==="native"?()=>Q(()=>W(J)):null,skip:()=>{
ae(J,null),k(S.filter(se=>se!==J))}},J.id))]}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!S.length,
onClick:()=>Q(Z),children:"Choose defaults"}),a("button",{onClick:()=>Q(()=>Ae()),children:"Finish later"}),P&&a("button",{onClick:()=>fc(S[0]??{}),children:"Hermes Accounts"})]})]}):A==="accounts"?f(
Ve,{children:[a("h2",{children:"Model providers"}),a("div",{className:"cs-fr-list",children:m.connections.map(J=>{let V=is(M,J.provider)?.authenticated?"Connected":"Check connection",ne=o(()=>J.plugin===
hu?Q(async()=>{await n(di,{},66e4),await re(!0)}):fc(J),"reconnect");return a(gu,{row:J,status:V,action:{label:jy(J)?"Manage key":J.method==="local"?"Manage endpoint":"Sign in again",run:ne}},J.provider)})}),
f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Import providers"}),a("button",{onClick:()=>Q(()=>re(!0)),children:"Refresh"}),a("button",{className:"cs-fr-p\
rimary",onClick:()=>Q(Z),children:"Choose defaults"}),a("button",{onClick:()=>Q(()=>Ae()),children:r?"Done":"Continue"})]})]}):a(Fy,{localOnly:R,connections:m.connections,models:M,save:J=>Q(()=>Ae(J)),
refresh:()=>Q(()=>re(!0)),back:()=>w(m.connections.length?"accounts":"select")})}),O&&a("small",{role:"status",children:"Checking providers…"}),(P||t.error)&&a("p",{role:"alert",children:P||t.error}),
P&&a("button",{disabled:O,onClick:t.reload,children:"Rescan providers"})]})}o(mc,"ProviderConnections");function hc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){fn(n);let[l,c]=B(""),d=uc({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(mc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:m,setModel:h,error:g,busy:b,login:x,sourceFor:y,selected:A,opts:w,choice:S,perform:k,toggle:v,pickSource:E,reload:M,opened:N}=d,R=(p??[]).filter(C=>C.label.
toLowerCase().includes(l.trim().toLowerCase()));return f("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(C=>c(C.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:R.map(C=>{let O=y(C),_=!!u[C.provider];return f("div",{className:"cs-fr-row","data-picked":_||void 0,children:[a(dr,{id:C.provider,label:C.
label}),f("div",{children:[a("strong",{children:C.label}),C.sources.length>1?a("select",{"aria-label":`Source for ${C.label}`,disabled:b,value:O.id,onChange:o(P=>E(C.provider,P.target.value),"onChange"),
children:C.sources.map(P=>a("option",{value:P.id,children:P.profile},P.id))}):a("small",{children:O.profile})]}),a("small",{title:O.reason||void 0,children:js[O.kind]}),a("button",{type:"button",disabled:b||
O.kind==="unavailable","aria-label":`${_?"Remove":"Add"} ${C.label}`,"aria-pressed":_,onClick:o(()=>v(C.provider),"onClick"),children:O.kind==="unavailable"?"–":_?"✓":"+"})]},C.provider)})}),p&&!R.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!g&&a("p",{role:"status",children:"Finding providers…"}),!!w.length&&f("label",{className:"cs-fr-model",
children:["Default model",f("select",{value:S?m:"",disabled:b,onChange:o(C=>h(C.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...w.map(C=>a("option",{value:JSON.
stringify(C),children:C.model},JSON.stringify(C)))]})]}),g&&a("p",{role:"alert",children:g}),f("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:b||!N,onClick:o(
()=>{k("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:b||!N||p.length>0&&!A.length,onClick:o(()=>{k("import_providers")},"onClick"),
children:Us(p,A)}),g&&a("button",{type:"button",disabled:b,onClick:M,children:"Refresh"}),a("button",{type:"button",disabled:b||!N,onClick:o(()=>{k("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(hc,"ProviderPicker");var To=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
max-height:30vh}}`;var NC=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Wy={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function BC({
manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...NC.map(([s,i])=>f("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),f("div",{className:"cs-\
fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${At(e.bytes,{approx:!0})} download · ${At(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-pri\
mary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(BC,"Welcome");function yu({flow:e,ctx:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){
i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=pu(p),m=p?.run?.staged?u?.percent??null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,h=p?.active?.length?p.active:p?.
current?[p.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scene":c,children:[a("style",{children:To}),a(Xe,{quiet:!0,children:Wy.checking})]}):f("main",{className:"\
cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:void 0,children:[a("style",{children:To}),a(Ar,{id:"platformer"}),f("div",{className:"cs-fr-manua\
l",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Py}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",
{src:My,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(BC,{manifest:d.manifest,blocker:d.blocker,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(Gy,{binding:e.binding,reload:e.
reload}):g&&d.provider_decision==="pending"?a(hc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"\
status",children:Wy[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Pr\
eparing your game tools…"}),Jr(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("butto\
n",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&
a("p",{role:"alert",children:s}),g&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?p.state==="cancelled"?"Paused":p.error||"Installation p\
aused":u?u.label:h.length?`Installing ${h.map(b=>_o[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.detail??(m===null?"":`${m}%`)}),a("progres\
s",{max:100,value:m??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):p.state===
"running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(yu,"FirstRunScreen");var RC=new Set(["failed","cancelled","interrupted"]),qy="Restart Hermes to finish.",Xi=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),MC={state:"checking"},Ws=null;function Zi(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Zi,"canDraft");function wu(e,t,n){let r=!!(Zi(
t)&&t.studio_route&&t.build_ready&&!Xi(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&hi(e,t.provider_ids),{buildReady:r,arrived:r}}o(wu,"buildAccess");function $y(e,t){return!!(e?.
operation&&e.operation===t.operation&&e.installation===t.installation&&e.session===t.session)}o($y,"sameOperation");function vu(e){let t=ce(G.state.gateway),n=ce(jt),r=ce(Oa),s=F(null),[i,l]=B(null),[
c,d]=B(0),p=De(()=>d(v=>v+1),[]),u=De(async(v,E={},M)=>{let N=s.current;if(!N||N.owner!==r)throw new Error("Reconnect to the current studio.");let{session:R,operation:C,snapshot:O}=N.data;if(v==="main\
tain"&&(!N.data.studio_route||!N.data.completed||(await yn(N)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return pt(N,Yn,{session:R,operation:C,snapshot:O,...E,
action:v},M)},[r]),m=De(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return sc(s.current)},[r]),h=F(null),g=F(null),b=F(null),x=F(null);T(()=>{let v=o(()=>{x.current=
s.current?.data},"online"),E=o(()=>{x.current=null},"offline");return window.addEventListener("online",v),window.addEventListener("offline",E),()=>{window.removeEventListener("online",v),window.removeEventListener(
"offline",E)}},[]),T(()=>{let v=!0,E,M,N=o(O=>{v&&l({owner:r,revision:n,...O})},"publish"),R=o(O=>{v&&(E=setTimeout(C,O))},"later");async function C(){let O=!1,_=!1;try{let P=M?{...M,data:await pt(M,Yn)}:
await Ji(r);if(!v)return;s.current=P;let K=P.data;if($y(x.current,K)||(x.current=null),Zr(e,K),M){let U=M.data;if(P.data.installation===U.installation&&P.data.state===U.state&&P.data.snapshot===U.snapshot&&
P.data.studio_route===U.studio_route&&P.data.session===U.session&&P.data.operation===U.operation){N({state:"error",data:K,...wu(r,K),error:M.problem||"Studio verification could not be confirmed."}),R(
4e3);return}M=null}let D=K.state;if((D!=="ready"||!K.studio_route)&&(Ws=null),D==="ready"&&K.studio_route){hi(r,K.provider_ids),Ws={owner:r,revision:n,data:K},N({data:K,state:D,arrived:!!(K.session&&h.
current===K.session)}),R(3e4);return}if(["welcome","conflict","legacy","repair_profile"].includes(D)){N({data:K,state:D,shown:P}),R(4e3);return}if(!K.completed&&K.session&&K.provider_decision!=="legac\
y"&&(h.current=K.session),D==="recover"||D==="installing"&&K.profile_state==="missing"){N({data:K,state:"profile"}),await u("profile"),R(0);return}if(D==="verify"||D==="connect"){if(P.stale){N({data:K,
state:"error",error:qy}),R(1800);return}N({data:K,state:"connect"}),K.studio_route&&(O=!0,await u("verify")),R(K.studio_route?0:1800);return}if(!["installing","repair"].includes(D))throw new Error("Re\
connect to the updated HermRetro plugin.");let I=(await pt(P,Qn,{action:"status"})).install;if(!v)return;if(!I||typeof I.state!="string")throw new Error("The installer could not be reached.");let z=I.
state==="running"||I.elsewhere||I.worker_left,H=I.state==="interrupted"&&I.resumable,X=I.state==="failed"&&I.code==="NETWORK"&&I.retry_network&&$y(x.current,K)&&window.navigator.onLine!==!1,Y=K.admitted&&
I.run_id===K.operation&&(H||X),Q=D==="repair"&&!["cancelled","interrupted"].includes(I.state);if(!z&&(Q||Y)&&!I.cancel_requested_at&&!K.repair_paused&&g.current!==K.operation){x.current=null,g.current=
K.operation;let U=await u("retry_install",{automatic:!0});g.current=U.operation??K.operation,R(0);return}if(!z&&D==="installing"&&(!K.admitted||I.run_id!==K.operation)&&(I=(await u("install")).install,
!v))return;let q=!z&&(RC.has(I.state)||D==="repair");if(P.stale&&I.state==="done"&&!z&&!q&&!Xi(K)){N({data:K,state:"error",error:qy}),R(1500);return}if(N({data:K,state:"installing",progress:I,retry:q,
...wu(r,K)}),Zi(K)&&K.image_decision==="pending"){_=!0,await u("skip_image"),R(0);return}if(Zi(K)&&K.studio_route&&K.build_ready===!1&&!Xi(K)&&I.state!=="done"&&I.run_id===K.operation&&!I.worker_left&&
b.current!==K.operation&&["gbdk","cli"].every(U=>I.run?.components?.[U]?.state==="done")){await u("verify_build"),b.current=K.operation,R(0);return}if(q){R(4e3);return}I.state==="done"&&K.studio_route&&
!Xi(K)&&!z?(O=!0,await u("verify"),R(0)):R(K.build_ready===!1&&!Xi(K)?500:1500)}catch(P){if(P.code==="SETUP_CHANGED"||P.code==="INSTALL_IN_PROGRESS")R(1500);else if(v){Ws=null;let K=s.current,D=K?.owner===
r&&K.revision===n?K.data:null,I=wu(r,D,P.code);l(z=>z?.owner===r&&z.revision===n&&!O&&!_&&z.state==="installing"&&z.data.session===D?.session&&z.data.operation===D?.operation&&z.data.installation===D?.
installation&&z.data.snapshot===D?.snapshot&&z.buildReady===I.buildReady?z:{owner:r,revision:n,state:"error",error:P.message,data:D,...I}),O&&(!P.answered||I.buildReady)&&(M={...K,problem:P.message}),
(!O||M)&&R(4e3)}}}return o(C,"tick"),t==="open"&&C(),()=>{v=!1,clearTimeout(E)}},[t,r,n,c,u]);let y=i?.owner===r&&i.revision===n,A=!i&&Ws?.owner===r&&Ws.revision===n,w=y?i:A?{data:Ws.data,state:"ready"}:
MC,S=!y&&i?.state==="ready",k=y?s.current:null;return{...w,reconciling:S,state:t==="open"||w.state==="ready"?w.state:"offline",request:u,reload:p,restartNeeded:m,binding:k,read:k?(v,E,M)=>pt(k,v,E,M):
null,adopt:o(()=>pt(w.shown,Yn,{action:"adopt",session:w.data.session,snapshot:w.data.snapshot,adoptable:w.data.adoptable}),"adopt"),cancel:o(async()=>{let v=s.current;if(!v||w.progress?.run_id!==v.data.
operation)throw new Error("This install changed.");await pt(v,Qn,{action:"cancel",run_id:v.data.operation}),p()},"cancel")}}o(vu,"useFirstRun");function ku(e,t,n){let[r,s]=B(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Id(e,t,n)}finally{s(!1)}}},"send")}}o(ku,"useSendPrompt");function PC({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=ku(e,t,n);return f("div",{className:"cs-actions",children:[f(j,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(L,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Qo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(PC,"PromptActions");function Hy({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(PC,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Hy,"PromptBlock");var Au="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Qy({step:e,update:t}){return e.state==="done"?a(j,{onClick:o(()=>t({[Gs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(j,{onClick:o(()=>t({[Gs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(L,{name:"check",size:14}),"I've done this"]})}o(
Qy,"Confirm");function Vy({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(St,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(mn,{ctx:e,href:Rs.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Qy,{step:t,update:n})]})]})}o(Vy,"FirmwareBody");function Yy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Yy,"Keys");function Jy({step:e,update:t}){return f("div",{className:"cs-content",children:[a(St,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Yy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Yy,{keys:["⌘","I"]})]}),a(qr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
L,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Qy,{step:e,update:t})})]})}
o(Jy,"DevModeBody");function Xy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(St,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(qr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(St,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Ob,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(mn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Hy,{ctx:e,chat:r,label:"Install in chat",prompt:Au})]}):a(qr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Xy,"DeviceSoftwareBody");var _C=["Detect the device","Stream","Flash a cartridge","Capture"];function Zy({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(St,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:_C.map(n=>a(Db,{tone:t?"good":"",children:n},n))}),a(qr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(j,{onClick:o(()=>G.navigate(Xo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(L,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Zy,"HardwareBody");var Su="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Eu({status:e,removeTools:t}){let n=Ue(),[r,s]=B("idle"),i=Xa(),l=o(async()=>{if(It()){
G.notify({kind:"error",message:cn}),s("idle");return}s("working");try{let c=t?await t():(await Ut(ci,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");G.notify({kind:"\
success",message:`Downloaded tools removed (${At(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=we(c);G.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:go})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Eu,"useRemoveTools");function e0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Eu({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Su}),a(j,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(e0,"RemoveTools");function gc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(gc,"ImageKeyForm");var rn=o(e=>e.status==="ready","readyImage"),bc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),t0=o(e=>e.default??e.models[0]?.id??"","defaultModel");function xc({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=B(null),[i,l]=B(null),[c,d]=B(null),[p,u]=B(""),[m,h]=B(null),[g,b]=B({}),[x,y]=B(""),[A,w]=B(!1),[S,k]=B(0),v=F(null);T(()=>{if(!t)return;let C=!0;return s(null),l(null),h(null),
b({}),y(""),e("image_options").then(O=>{C&&(v.current=O.selected,s(O.providers),l((O.providers.find(_=>_.id===O.selected.provider&&rn(_))??(n?O.providers.find(rn):null))?.id??null))},O=>{C&&y(O.message)}),
()=>{C=!1}},[e,S,t]),T(()=>{if(!i)return;let C=!0;return d(null),u(""),e("image_models",{provider:i}).then(O=>{if(!C)return;let _=v.current.provider===i&&O.models.some(P=>P.id===v.current.model);d(O.models),
u(_?v.current.model:t0(O))},O=>{C&&y(O.message)}),()=>{C=!1}},[e,i]);let E=o(async C=>{w(!0),y("");try{return await C()}catch(O){y(O.message)}finally{w(!1)}},"run"),M=o(async(C,O,_=e)=>{await _("image\
_select",{provider:C,model:O}),v.current={provider:C,model:O}},"select"),N=o((C,O=e)=>E(async()=>{let _;for(let K of C.keys)g[K]?.trim()&&(_=await O("image_key",{provider:C.id,name:K,value:g[K]}));if(!_)
return!1;s(_.providers),b({});let P=_.providers.some(K=>K.id===C.id&&rn(K));return P&&h(null),P}),"saveKeys"),R=r?.find(C=>C.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:m,
setAdding:h,keys:g,setKeys:b,error:x,busy:A,run:E,saveKeys:N,chosen:R,others:(r??[]).filter(C=>C!==R),reload:o(()=>k(C=>C+1),"reload"),choose:o(C=>E(async()=>{await M(i,C),u(C)}),"choose"),use:o((C,O=e)=>E(
async()=>(await M(C,t0(await O("image_models",{provider:C})),O),l(C),!0)),"use")}}o(xc,"useImagePicker");function n0({request:e,read:t,onDone:n,onCancel:r}){fn(t);let[s,i]=B(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:m,adding:h,setAdding:g,keys:b,setKeys:x,error:y,busy:A,run:w,saveKeys:S,
chosen:k,others:v,reload:E}=xc({request:e}),M=o(C=>rn(C)?a("button",{type:"button",disabled:A,onClick:o(()=>d(C.id),"onClick"),children:"Use"}):f("span",{children:[!!C.keys.length&&h!==C.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{x({}),g(C.id)},"onClick"),children:"Add key"}),C.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>G.navigate(Na),"onClick"),children:"Sign in"})]}),
"actions"),N=o(C=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(dr,{id:C.id,label:C.label}),a("strong",{children:C.label}),M(C)]},C.id),h===C.id&&a(gc,{row:C,keys:b,setKeys:x,busy:A,onSave:o(async()=>{
await S(C)&&d(C.id)},"onSave")},`${C.id}-key`)],"line"),R=o((C,O)=>O.length?[a("div",{className:"cs-fr-group",children:C},C),...O.flatMap(N)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(rn).length} ready`})]}),!l&&!y&&a(Xe,{quiet:!0,
children:"Finding image providers…"}),k&&f("div",{className:"cs-fr-one",children:[a(dr,{id:k.id,label:k.label}),f("div",{children:[a("strong",{children:k.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(C=>m(C.target.value),"onChange"),children:(p??[]).map(C=>a("option",{value:C.id,children:bc(C)},C.id))})]}),k&&!!v.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!k)&&a(
"div",{children:[...R("Ready",v.filter(rn)),...R("Needs setup",v.filter(C=>!rn(C)))]}),y&&a("p",{role:"alert",children:y}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!k||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:"Save"}),y&&a("button",{type:"button",disabled:A,onClick:E,children:"\
Refresh"}),a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"})]})]})}o(n0,"ImagePicker");function r0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return pt(e,Yn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(r0,"sender");function eo({ctx:e,checks:t=!0}={}){let[
n,r]=B(null),[s,i]=B(""),[l,c]=B(!1),d=ce(G.state.connectionId),p=ce(G.state.profile),u=F(null),m=F(0),h=De(async()=>{let S=++m.current;try{let k=await Ji(_e()),v,E;t&&k.data.completed&&k.data.studio_route&&
(v=await pt(k,Rt,{sync:!1}),E=await pt(k,si)),S===m.current&&(Zr(e,k.data),u.current=k,r({first:k.data,data:v,report:E}),i(""))}catch(k){S===m.current&&i(k.message)}},[t]);T(()=>(u.current=null,r(null),
h(),()=>{m.current++}),[h,d,p]);let g=De((...S)=>r0(u.current)(...S),[]),b=o(async S=>{c(!0);try{await S(),await h()}catch(k){i(k.message)}finally{c(!1)}},"act"),x=De(()=>sc(u.current),[]),y=De(()=>pt(
u.current,ci,{},12e4),[]),A=De((S,k,v)=>pt(u.current,S,k,v),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:h,request:g,read:A,act:b,removeTools:y,hold:o(()=>{let S=u.current;
return{request:r0(S),removeTools:o(()=>pt(S,ci,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(eo,"useStudioSetup");var o0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var yc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${o0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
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
text-align:center;text-transform:uppercase}`;var s0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${ee}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var TC={firmware:Vy,devmode:Jy,devicecli:Xy,hardware:Zy};function Cu({ctx:e}){let[t,n]=B(!1),[r,s]=B(!1),[i,l]=Qi(e),{state:c,error:d,busy:p,binding:u,connection:m,profile:h,refresh:g,request:b,read:x,
act:y,removeTools:A,restartNeeded:w}=eo({ctx:e});T(()=>{n(!1),s(!1)},[m,h]);let S=u.current,k=S?.data.studio_route?ja(S.route,()=>u.current===S&&Po(S)):void 0,v={data:c?.data,refetch:g},E={data:c?.report},
M=(c?.report?.components??[]).filter(R=>R.detected),N=Vi({backend:c?.data?"ok":"checking",status:v,doctor:E,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:yc+s0+
To}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(
R=>`${R.label??R.id} ${R.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(j,{disabled:p,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Jr(c?.first)&&a(j,{disabled:p,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(hc,{ctx:e,request:b,read:x,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):a(j,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(n0,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(j,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(e0,{status:v,removeTools:A}),f("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...N.filter(R=>R.hardware).map(R=>f("section",{children:[a("h4",{children:R.title}),a(TC[R.id],{ctx:e,step:R,status:v,update:l,chat:k})]},
R.id))]})]})]})}o(Cu,"SetupSettings");function i0({status:e}){let t=e.data?.profile,[n,r]=B(!1),[s,i]=B(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await su(t),G.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(St,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Xe,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Xe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(i0,"StudioNeeded");function a0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(a0,"blockRetainedControls");function IC(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Yd(e)||a0(e)}o(IC,"blockRetainedKeys");function l0({shell:e}){if(!e.preparing)return a(DC,{shell:e});let t=We(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return a("div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Ar,{id:"platformer"}),a(Ha,{draftFocus:e.draftFocus,picker:n&&a("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(l0,"Build");function DC({shell:e}){let t=pe(()=>e.gameList.filter(s=>!Mt(s)),[e.gameList]);if(!e.retainingBuild&&
!xt()&&!e.ambientStudio)return a(i0,{status:e.status},"studio-needed");let n=a(Cy,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
a0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?IC:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(DC,"ConnectedBuild");var ea=new Map,to=null,OC=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Ku(){to=null;let e=[...ea];ea.clear();
for(let[t,n]of e){Le(t,s=>n.reduce(dg,s));let r=Ge.get()[t];r&&!r.busy&&r.heldPick&&tr(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ms(t)}}o(Ku,"flushChat\
Events");function GC(e,t){let n=ea.get(e);if(n?n.push(t):ea.set(e,[t]),!OC.has(t.type)){to&&to.cancel(),Ku();return}if(!to)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Ku);to={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Ku,50);to={cancel:o(()=>clearTimeout(s),"cancel")}}}o(GC,"queueChatEvent");var LC=En();
function c0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof G.onEvent=="function"?G.onEvent:null;pg();let n=LC(e,()=>{ug(),to?.cancel(),to=null,ea.clear(),$h()});if(t)for(let r of Wh)n.add(t(r,
s=>{if(!n.active())return;let i=Vt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ni(i);return}GC(i,s)}}))}o(c0,"watchBuildChats");var d0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var p0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var u0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var f0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var m0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var h0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var g0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
)}`;var b0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var x0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var y0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var w0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var v0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var k0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var A0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",S0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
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
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${A0} / 6px 6px;box-shadow:inset 0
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
round:${A0}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var zC="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",E0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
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
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${zC};box-shadow:inset 0 0 0 1px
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
olumn}}`;var C0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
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
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function K0({game:e,prompt:t}){if(Mt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ds(n?e.session.storedId:"",t)}o(K0,"coverRequested");var N0={id:"build",label:"Build",
Page:l0,pad:"build",css:[Zm,g0,m0,k0,Vm,S0,x0,w0,d0,u0,y0,f0,p0,Jm,th,v0,h0,C0,E0,b0,Xm],register:o(e=>{c0(e),mh(e),Um(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":K0,"games.chatPromptRequested":K0,"emulator.presented":o(e=>Hm(e),"emulator.presented"),"games.removed":o(e=>Hh(e?.deleted),"g\
ames.removed")}};var B0="gameJobs",ta=be(null),Nu=new Set,Io=be({}),Do=be(0),jC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},oo=o(e=>jC[e?.
kind]??"Working…","jobLabel"),rt=o(e=>e?.state==="running","running");function R0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof G.onEvent=="function"?G.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&Bu(e,n.payload)}),t("plugin.hermretro.updates",()=>Do.set(Do.get()+1)))}o(R0,"watchJobs");function Bu(e,t){let n=Io.get()[t.id];Io.set({...Io.get(),[t.id]:t}),!rt(t)&&n?.state!==
t.state&&(Do.set(Do.get()+1),UC(t),WC(e,t))}o(Bu,"record");function UC(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Hn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Hn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(UC,"removed");function WC(e,t){no(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&G.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&G.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&ro(e,t.id))}o(WC,"settle");function no(e){return ta.get()===null&&
ta.set(e.storage.get(B0,{})??{}),ta.get()}o(no,"started");function Ru(e,t){e.storage.set(B0,t),ta.set(t)}o(Ru,"keep");function ro(e,t){let{[t]:n,...r}=no(e);Ru(e,r)}o(ro,"forget");function Oo(e){return no(
e),ce(ta)}o(Oo,"useStarted");async function jn(e,t,n){let r=$n();Ru(e,{...no(e),[r]:{method:t,params:n}}),Nu.add(r);let s;try{s=await Te(t,{...n,requestId:r})}catch(i){return i instanceof Cn||we(i).notLoaded?
(ro(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{qC(e,r)}return s?.ok===!0&&s.job?(Bu(e,s.job),{job:s.job}):(ro(e,r),{error:s?.error||"The change could not start."})}o(jn,"startJob");function qC(e,t){
Nu.delete(t);let n=no(e)[t];n&&Ru(e,{...no(e),[t]:{...n,sentAt:Date.now()}})}o(qC,"sent");function $C(e,t,n){return!Nu.has(t)&&(no(e)[t]?.sentAt??0)<n}o($C,"couldSee");function wc(e,t,n){let r=Ue(),s=ce(
Io),i=ce(Do),l=Oo(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(rt)||(n??[]).some(u=>rt(u.job)),p=Ne({queryKey:[$,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Te(
bm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return T(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),m=p.data.askedAt??0,h=o(b=>!u.has(b)&&$C(e,b,m),"gone");for(let b of p.data.jobs)Bu(e,b);for(let b of Object.keys(no(e)))h(b)&&ro(e,b);let g=Object.values(Io.get()).filter(b=>rt(b)&&
h(b.id));g.length&&(Io.set(Object.fromEntries(Object.entries(Io.get()).filter(([b])=>!g.some(x=>x.id===b)))),Do.set(Do.get()+1))},[p.data]),T(()=>{i&&(r.invalidateQueries({queryKey:[$,"games"]}),r.invalidateQueries(
{queryKey:[$,"gameBuildStatus"]}))},[i]),s}o(wc,"useJobs");function so(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&rt(r))??n}o(so,"jobFor");function M0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=B(null),[l,c]=B("");async function d(p){c("");try{let u=await Te(mo,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Je(u,"sign in"))}}return o(d,"signIn"),T(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),f("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?f(Ve,{children:[s.userCode?f(Ve,{children:[a("code",{children:s.userCode}),a(Qo,{label:"Copy code",text:s.userCode}),a(mn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(j,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(j,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):f(Ve,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),f(mn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):f(Ve,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(mn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(M0,"GithubSetup");function vc({ctx:e,game:t,busy:n}){let[r,s]=B(!1),i=F(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),f(Ve,{children:[f(j,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(L,{name:"link-external",size:13}),"Share"]}),a(ht,{open:r,onOpenChange:s,children:r?a(JC,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(vc,"S\
hareButton");function P0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(P0,"size");function Mu({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>f("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(L,{name:l,size:14}):null,i]},s))})}o(Mu,"Choices");
function pr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(pr,"Row");function HC({game:e,report:t,github:n}){let r=_r(e,!0),s=fn(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&P0(i.reduce((d,p)=>d+p.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Jt,{disabled:!0,image:r,title:l}):a(L,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(L,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(L,{name:"shield",size:14}),
"No GitHub access"]})]})}o(HC,"GameSummary");function Pu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Pu,"setupProblem");function YC({files:e,changed:t,warnings:n}){let[r,s]=B(null),i=F(
null),l=r==="files"&&t?new Set(t):null;T(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[
f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(L,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(L,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(pr,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",P0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(YC,"ReviewDetails");function QC({ctx:e,result:t,close:n}){let r=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.version]}),f("div",{className:"cs-share-actions",children:[r.url?a(mn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{In(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(j,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(j,{onClick:n,children:"Done"})]})]})}o(QC,"Result");var VC={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function JC({ctx:e,game:t,close:n,opener:r}){let s=wc(e,"share",[t]),i=Oo(e),[l,c]=B(()=>Object.keys(i||{}).find(V=>i[V].params.id===t.id&&[li,mo].includes(i[V].method))),
d=s[l],[p,u]=B(()=>i?.[l]?.params.kind||(i?.[l]?.method===mo?"publish":"export")),m=p==="publish",[h,g]=B({mode:"source",format:"folder"}),[b,x]=B(null),[y,A]=B(!1),[w,S]=B(null),[k,v]=B(!1),[E,M]=B(""),
[N,R]=B(!1),[C,O]=B(0),_=F(0),P=o(()=>O(V=>V+1),"refresh"),K=!!(l&&(!d||rt(d))),D=["installCli","installGit"].includes(d?.kind),I=d?.result&&!D?d.result:b?.settled?b:null;T(()=>{d?.state==="failed"?(M(
d.error?.error||"Try again."),c(null),A(!1),x(null)):D&&d?.state==="succeeded"?(c(null),P()):l&&!d&&!i?.[l]&&(c(null),M("Connection lost. Check the destination before retrying."))},[l,d,i,D]);async function z(V){
let ne=++_.current;R(!0),M("");try{if(m&&!V){let me=await Te(mo,{action:"status"});if(ne!==_.current)return;if(!me?.ok)throw new Error(me?.error||"Could not check GitHub setup.");if(S(me),!me.git||!me.
gh){x(null);return}}let le=await Te(li,{...h,id:t.id,kind:p,action:"review"});if(ne!==_.current)return;if(!le||le.error){M(le?.error||"Could not review the game."),x(me=>me&&{...me,review:null});return}
m&&le.blocking?.some(Pu)?v(!0):m&&le.github?.signedIn&&v(!1),x(le),A(!!(V&&le.review))}catch(le){ne===_.current&&M(Je(le,"review the game"))}finally{ne===_.current&&R(!1)}}o(z,"review"),T(()=>(l||z(!1),
()=>{_.current+=1}),[p,C]);function H(V,ne){_.current+=1,R(!1),M(""),A(!1),x(le=>le&&{...le,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(le=>({...le,[V]:ne,...V==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(V)&&P()}o(H,"change");function X(){v(!1),x(V=>V&&{...V,blocking:V.blocking?.filter(ne=>!Pu(ne))}),P()}o(X,"signedIn");function Y(V){
V!==p&&(x(null),S(null),v(!1),A(!1),u(V))}o(Y,"tab");async function Q(V){R(!0),M("");let ne=V!=="confirm",le=await jn(e,ne?mo:li,ne?{action:V,id:t.id}:{action:V,id:t.id,kind:p,review:b.review});R(!1),
le.error?(M(le.error),A(!1),x(null)):c(le.job?.id||le.requestId)}o(Q,"begin");async function q(){try{let V=await Te(li,{action:"cancel",id:t.id,requestId:l});V?.ok||M(V?.error)}catch(V){M(Je(V,"cancel\
 sharing"))}}o(q,"cancel");async function U(){let V=await e.os.pickOpenPath({directories:!0,title:"Export destination"});V&&H("destination",V)}o(U,"browse");function ae(V,ne,le,me){let qe=(y&&ne!=="bu\
mp"?le:h[ne])??le??"";return a(pr,{name:V,children:ne==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":V,value:qe,onChange:Re=>H(ne,Re.target.value)}),
f("button",{type:"button",onClick:()=>{U()},children:[a(L,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):me?a("select",{"aria-label":V,value:qe,onChange:Re=>H(ne,Re.target.value),
children:me.map(Re=>a("option",{value:Re,children:Re},Re))}):a("input",{"aria-label":V,value:qe,maxLength:ne==="changes"?300:void 0,onChange:Re=>H(ne,Re.target.value)})})}o(ae,"field");let de=b?.manifest,
re=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],Ae=b?.blocking||[],W=m&&w&&(!w.gh||!w.git||k),Z=W?Ae.filter(V=>!Pu(V)):Ae,oe=b?.warnings?.find(V=>V.code==="PUBLIC_HISTORY"),ke=(b?.
warnings||[]).filter(V=>V.code!=="PUBLIC_HISTORY"),he=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",Oe=h.format==="zip"?"Export ZIP":"Export folder",J=b?.review&&
(!m||y);function se(V){r.current?.isConnected&&(V.preventDefault(),r.current.focus({preventScroll:!0}))}return o(se,"restoreFocus"),f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:se,children:[f(at,{children:[a(lt,{children:"Share game"}),!I&&!K?f(Ve,{children:[a(Mu,{label:"Destination",value:p,change:Y,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
I?a(QC,{ctx:e,result:I,close:n}):K?f("div",{className:"cs-share-result",role:"status",children:[VC[d?.step]||"Connecting…",d&&!D&&["starting","checking"].includes(d.step)?a(j,{variant:"outline",onClick:()=>{
q()},children:"Cancel"}):null,E]}):f(Ve,{children:[f("div",{className:"cs-share-body",children:[a(HC,{game:t,report:b,github:m}),a(pr,{name:"Contents",children:y?a("strong",{children:h.mode==="source"?
"Source":"Game only"}):a(Mu,{label:"Contents",value:h.mode,change:V=>H("mode",V),choices:[["source","Source"],["game","Game only"]]})}),de?a(pr,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,m?W?f(Ve,{children:[w.git&&w.gh&&re.length?a(pr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:V=>H("account",V.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),re.map(V=>a("option",{value:V,children:V},V))]})}):null,a(M0,{ctx:e,setup:w,install:Q,refresh:X})]}):b?.github?.signedIn?f(Ve,{children:[re.length>1&&!y?ae("Acc\
ount","account",b.github.login,re):f(pr,{name:"Account",children:["@",b.github.login]}),b.published||y?a(pr,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.
name),ae("License","license",b.licence,b.licenses),ae("Copyright","copyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||
h.changes),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(V=>a(pr,{name:"v"+V.version,children:f("code",{children:[V.commit.slice(
0,8)," · ",V.source?"Source":"Game only"]})},V.commit))]}):null]}):null:f(Ve,{children:[a(pr,{name:"Format",children:a(Mu,{label:"Format",value:h.format,change:V=>H("format",V),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.destination),ae("Name","name",b?.name)]}),E?a("div",{role:"alert",children:E}):null,Z.map((V,ne)=>a("div",{role:"alert",children:V.message},
ne)),oe?a("div",{className:"cs-share-warn",children:oe.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(V=>a("div",{children:V},V))]}):null,de||ke.length?a(YC,{files:de,changed:m&&b.changed,warnings:ke}):null]},p),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(
!1):n,children:y?"Back":"Cancel"}),W?a("button",{type:"button",disabled:N,onClick:P,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:N||m&&b?.github?.signedIn&&
!h.changes?.trim()&&!E,onClick:()=>J?void Q("confirm"):void z(!0),children:[a(L,{name:m?"cloud-upload":"desktop-download",size:15}),N?"Checking…":J?m?he:Oe:m?"Review upload":"Review export"]})]})]})]})}
o(JC,"SharePanel");var _0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var T0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
white-space:nowrap}`;var I0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function ur(e,t={},n){try{return await Te(um,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(ur,"askDevice");var _u=be(0),Tu=be(0),na=new Map,XC=["scanning","dispatching","flashing"],ZC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},eK=o(
()=>_u.set(_u.get()+1),"followFlashes"),D0=o(()=>Tu.set(Tu.get()+1),"forgetDeviceStatus");function O0(e){e?.requestId&&na.set(e.requestId,wn(e)?"following":"told"),eK()}o(O0,"followFlash");var wn=o(e=>!!e&&
e.phase!=="settled","writing");function kc(e){return wn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":ZC[e?.outcome]??null}o(kc,"flashLabel");function G0(e){e.outcome===
"succeeded"?G.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&G.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(G0,"tell");function tK(e){for(let t of e){let n=na.get(t.requestId);wn(t)?n!=="told"&&na.set(t.requestId,"following"):n==="following"&&(na.set(t.requestId,"told"),G0(t))}}o(tK,
"observe");function Iu(e){let t=Ue(),n=ce(_u),r=ce(Tu),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ne({queryKey:[$,"deviceInstall",r],queryFn:o(()=>ur("status"),"queryFn"),enabled:n>
0||s.some(wn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(wn)||XC.includes(u?.session?.state)||s.some(wn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return T(()=>{n>0&&i.refetch?.()},[n]),T(()=>{tK(l),l.some(p=>p.phase==="\
settled"&&na.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await ur("check",{game:p.id});u.ok!==!0?G.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?G.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&G0(u.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}o(Iu,"useDeviceOps");function L0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(L0,"Art");function F0({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:o(()=>{In(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(F0,"GamesFolder");var Go=be(null),z0=o(()=>ce(Go),"useFlash"),nK={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Ac(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?nK[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Ac,"installBlocked");var Du=o(e=>Go.get()===e,"current");function qs(e,t){let n={...e,...t};return Go.set(n),n}o(qs,"show");async function ra(e,t){let n=qs({surface:t,game:e},{step:"finding"}),r=await ur(
"devices",{game:e.id},12e4);if(!Du(n)){r.session&&ur("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?qs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Go.set(null),G.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=qs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Ou(i,s[0].choice)}o(ra,"startFlash");async function Ou(e,t){let n=qs(e,{step:"reading"}),r=await ur("confirm",{session:e.session,choice:t});if(Du(n)){if(r.ok!==!0){
Sc(),G.notify({kind:"error",message:r.error||"The game could not be read."});return}qs(n,{step:"confirm",facts:r})}}o(Ou,"chooseDevice");async function j0(e){let t=qs(e,{step:"sending"}),n=await ur("f\
lash",{session:e.session,confirm:e.facts.confirm});Du(t)&&Go.set(null),O0(n.record),n.ok!==!0&&G.notify({kind:"error",message:n.error||"Install failed."})}o(j0,"confirmFlash");function Sc(){let e=Go.get();
!e||e.step==="sending"||(Go.set(null),e.session&&ur("cancel",{session:e.session}))}o(Sc,"closeFlash");var rK=36e5;function U0(e){let t=Ue(),n=Ne({queryKey:[$,"gameUpdates",e],queryFn:o(()=>Te(mm,{}),"queryFn"),refetchOnMount:"always",refetchInterval:rK,refetchOnWindowFocus:!1,retry:!1});T(()=>{n.data&&
t.invalidateQueries({queryKey:[$,"games"]})},[n.data])}o(U0,"useUpdateCheck");function W0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(W0,"updateLabel");var $0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",q0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function oK(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Mt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Ht(e,t,vg(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>Ht(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>Ht(e,t,Mi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se} shows it beside \
the chat when it is built.`,run:o(()=>Ht(e,t,Mi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(oK,"primaryAction");function sK(e,t,n,r){
let s=t.install;if(n&&t.imported&&!s&&t.source)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let i=s.previous,l=i?.mode&&i.mode!==s.mode?i.mode==="game"?"Game only":"Source":i?.playable===
!1?"Source only":null,c=[i?.version,l].filter(Boolean).join(" · "),d=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):null;return[s.mode==="game+source"?r("tools","Build ROM",
()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,d||s.local?r("cloud-download",s.local?"Import another version":s.mode==="game"?"Download source":"Review\
 download",()=>n.preview(t,!!(d&&s.mode==="game"))):null,d?r("github","View on GitHub",()=>e.os.openExternal(d)):null,d?r("history","Version history",()=>e.os.openExternal(d+"/commits/"+encodeURIComponent(
s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,i?r("history",c?`Go back to ${c}`:"Go back",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>d||
s.local?n.preview(t):n.reinstall(t)):null]}o(sK,"changeRows");function iK({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:m}){let[h,
g]=B(!1),[b,x]=B(!1),y=F(null),A=t.displayTitle||t.title,w=oK(e,t,u),S=!["failed","unbuilt","romChanged"].includes(t.state),k=t.card??null,v=n?.cover??t.cover,E=k?.complete&&(t.imageVersion?v:!0),M=!Mt(
t),N=Ac(t,{hardwareOn:l,busy:r});T(()=>{if(!h)return;let _=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),P=o(D=>{y.current&&!y.current.contains(D.target)&&g(
!1)},"onDown"),K=o(D=>{if(D.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(D.key==="ArrowDown"||D.key==="ArrowUp"){let I=_(),z=I.indexOf(document.activeElement);D.
preventDefault(),I[(z+(D.key==="ArrowDown"?1:I.length-1))%I.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),window.addEventListener("mousedown",P),window.addEventListener("keydown",K),()=>{window.
removeEventListener("mousedown",P),window.removeEventListener("keydown",K)}},[h]);let R=o(async _=>{g(!1),x(!0);try{await _()}finally{x(!1)}},"run"),C=o((_,P,K,{disabled:D=!1,why:I}={})=>f("button",{disabled:D,
onClick:o(()=>{R(K)},"onClick"),role:"menuitem",title:I,type:"button",children:[a(L,{name:_,size:13}),a("span",{children:P}),I&&D?a("em",{children:I}):null]},P),"item"),O=[...sK(e,t,s,C),t.state==="ch\
anged"&&t.webExport?C("play","Play last build",()=>u(t.id)):null,S?C("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!N,why:N??void 0}):null,i?.outcome==="unknown"&&d?C("question","Check",
()=>d(t)):null,M?C("comment-discussion","Open its chat",()=>Ht(e,t)):null,M&&!E&&m?C("sparkle",v?"Finish card":"Make cover art",()=>m(t)):null,t.projectRoot?C("folder-opened","Show in folder",()=>In(e,
t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?C("trash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Cr,{name:"games.cardMenu",props:{ctx:e,
game:t,hardwareOn:l,item:C}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,children:[a(Ct,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.
disabled===!0,onClick:o(()=>{R(w.run)},"onClick"),type:"button",children:[a(L,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expanded":h,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`\
caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!h),"onClick"),type:"button",children:a(L,{name:"chevron-down",size:12})}),h&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"me\
nu",children:O}):null]})}o(iK,"GameActions");function aK({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.
map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(aK,"LayoutTag");function lK({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(lK,"DuplicateTag");var cK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function dK({game:e,job:t,deviceOp:n}){if(rt(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),oo(t)]});let r=kc(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return wn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",W0(e.install.update)):r?s(cK[n.outcome]??"bad",r):null}o(dK,"ChangeTag");function H0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[m,h,g]=Tr(t),b=t.displayTitle||t.title,x=t.card??null,y=rt(n)||wn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!y,[S,k]=q0[t.state]??
(t.state==="unchecked"?[]:q0.unbuilt),v=k?wg(t,{kind:!1}):[],E=v[v.length-1];return f("article",{className:"cs-gcard",children:[a(Jt,{disabled:!w,image:h,imageRef:m,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:v.join(" · "),children:[k?f("span",{className:`cs-gst ${S}`,children:[a("i",
{}),k]}):null,a("span",{children:E}),a(dK,{deviceOp:s,game:t,job:n}),a(aK,{layout:t.layout}),a(lK,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(iK,{ctx:e,game:t,image:h,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(vc,{ctx:e,game:t,busy:y})]})]})}o(H0,"GameCard");var io=be(null),pK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Q0(e){let t={
game:e,plan:null};io.set(t);let n;try{n=await Te(ii,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(io.get()===t){if(n?.ok!==!0){io.set(null),G.notify({kind:"error",message:n?.
error||"The game could not be read."});return}io.set({game:e,plan:n})}}o(Q0,"askDelete");var Y0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function uK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:pK[e.code]??"Not now"}o(uK,"why");function V0({ctx:e}){let t=ce(io),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{io.
set(null);let c=await jn(e,ii,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&G.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=uK(l,n);return a(j,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Y0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Y0(l.part,
n.choices.length===1)},l.part)}):[];return a(ht,{open:!!t,onOpenChange:o(l=>{l||io.set(null)},"onOpenChange"),children:t?f(gt,{className:"cs-delete",children:[a(at,{children:a(lt,{children:`Delete ${r}\
?`})}),n?null:a(Xe,{quiet:!0,children:"Reading the game…"}),a(Ft,{children:[...i,a(j,{onClick:o(()=>io.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(V0,
"DeleteDialog");var J0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function fK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(fK,"lastFlashedLine");function Ec({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Ec,"Fact");function Cc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Cc,"Notes");function mK(e){if(e.step==="finding")return a(Xe,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Cc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:o(()=>{Ou(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:J0(t)},t.choice))}),a(Cc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Ec,{label:"Version",value:t.version??"—"}),a(Ec,{label:"Device",value:J0(t.device)}),
a(Ec,{label:"ROM size",value:At(t.sizeBytes,{unit:"KB"})}),a(Ec,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:fK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Cc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Xe,{children:"Re\
ading the game…"}),a(Cc,{diagnostics:e.diagnostics})]})}o(mK,"body");function hK(e){let t=a(j,{disabled:e.step==="sending",onClick:Sc,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:o(()=>{ra(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step==="sendin\
g",onClick:o(()=>{j0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(hK,"actions");function Gu({surface:e}){let t=z0(),n=!!(t&&t.surface===e);return a(ht,{open:n,onOpenChange:o(
r=>{r||Sc()},"onOpenChange"),children:n?f(gt,{className:"cs-flash",children:[a(at,{children:a(lt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),mK(t),a(Ft,{children:hK(t)})]}):null})}
o(Gu,"FlashDialog");function gK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(gK,"blocker");var bK=60,X0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function xK(e,t){return[...e].length>bK?"Too long":t.some(n=>X0(n)===X0(e))?"Taken":null}o(xK,"titleBlocker");var yK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Lu({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Lu,"List");function wK({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Lu,{items:[...e.deleted,...n?[yK(n,"chat")]:[]],title:"Deleted"}),a(Lu,{items:e.replaced,title:"Replaced"}),a(Lu,{items:e.added,title:"Added"})]})}
o(wK,"Changes");function Z0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=B(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,m]=B(()=>new Set);T(()=>m(new Set),[e]),T(()=>Vo("game\
s.removed",S=>{S?.left&&m(k=>new Set(k).add(S.id))}),[]);let h=o(()=>{i(null),r()},"close"),g=o(S=>{i(null),n(S)},"choose"),b=o(async()=>{let S={plan:null};i(S);let k;try{k=await Te(ii,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:Je(v,"overwrite games")}}if(k?.ok!==!0){h(),G.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===S?{plan:k}:v)},"overwrite"),x=o(()=>[
a(at,{children:a(lt,{children:`You already have ${l.title}`})},"head"),a(Ft,{children:[a(j,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let S=p?gK(
p):null;return[a(at,{children:a(lt,{children:`Overwrite ${l.title}?`})},"head"),p?a(wK,{changes:d,plan:p},"changes"):a(Xe,{quiet:!0,children:"Reading the game…"},"reading"),a(Ft,{children:[a(j,{disabled:!p||
!!S,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let S=s.title.trim(),k=xK(S,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!S&&!k,E=o(()=>{v&&g({choice:"rename",holder:l.id,title:S})},"submit");return[a(at,{children:a(lt,{children:"Rename"})},"head"),a(Ca,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),E())},"onKeyDown"),value:s.title},"\
title"),a(Ft,{children:[a(j,{disabled:!v,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ht,{open:!!(t&&d),onOpenChange:o(S=>{S||h()},"onOpenChange"),children:t&&d?a(gt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(Z0,"ConflictDialog");var fr="game+source",ew=o(e=>e.version&&"v"+e.version,"version"),zu=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),tw=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Fu=o(e=>e.filter(Boolean).join(" · "),"join"),Kc=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function nw({game:e,library:t}){let n=fn(),
r=_r(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Jt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(nw,"Cart");function Lo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(Lo,"Row");function rw({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(nw,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Fu([e.author,ew(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Fu([tw(e),zu(e),e.licence])})]})]})}o(rw,"Hero");function vK({report:e}){let[t,n]=B(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ve,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(L,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Kc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>f("div",{className:"dl-fs",children:[a(L,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:Kc(s.size)})]},s.path))}):
null]})}o(vK,"Files");function ow({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],m=["game",fr].filter(x=>c[x]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[fr]?.ok&&!d))],g=[...new Set(h.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return f(Ve,{children:[f("div",{className:"\
dl-origin",children:[a(L,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(rw,{game:e}),m.length?a(Lo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Lo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(L,{name:"check",size:15}),d.path," · ",Kc(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===fr&&e.project?a(Lo,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(Lo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"dl-yes",children:[a(L,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===fr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(vK,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(ow,"PackageDetails");function sw({answer:e,mode:t,
result:n}){let r=t===fr;return f("div",{className:"dl-hero",children:[a(nw,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Fu([ew(e),r?zu(e):tw(e),Kc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(L,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(sw,"Ready");function iw({game:e,approval:t}){return f(Ve,
{children:[a(rw,{game:{...e,...t},library:e}),a(Lo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Lo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Lo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:zu(t)})}),f("div",{className:"dl-warn",children:[a(L,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(iw,"BuildDetails");var kK=64*1024*1024,ju=192*1024;function aw(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(aw,"selected");async function AK(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return aw(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(AK,"dropped");async function SK(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(SK,"encode");async function lw(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((h,{file:g})=>h+g.size,0);if(l>kK||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function m(){if(!n())throw new Error("\
Cancelled");let h=await Te(fo,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(m,"flus\
h");try{for(let{file:h,path:g}of s)for(let b=0;b<h.size||b===0;b+=ju){if(!n())return null;let x=h.slice(b,b+ju);(p+x.size>ju||d.length>=64)&&await m(),d.push({path:g,offset:b,data:await SK(x)}),p+=x.size}
return d.length&&await m(),n()?await Te(fo,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Te(fo,{action:"discard",requestId:t}).catch(()=>{})}}o(lw,"transferF\
iles");function cw({select:e}){let t=F(null),n=F(null),r=o(s=>{s.target.files.length&&e(aw(s.target.files)),s.target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(AK(s.dataTransfer))},children:[a(L,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),f("div",{className:"dl-buttons",children:[f(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(L,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(L,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(cw,"Import");function EK(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(EK,"origin");var dw=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),pw=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function oa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(L,{name:e,size:16}),t]})}o(oa,"Primary");function uw({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=B(!!(t.game?.install?.local&&!t.build)),[p,u]=B(()=>EK(t.game)),[m,h]=B(null),[g,b]=B(null),[x,y]=B(null),[A,w]=B("game"),[S,k]=B(!1),[v,E]=B(null),[M,N]=B(
null),[R,C]=B(!1),[O,_]=B(!1),[P,K]=B(null),[D,I]=B(t.build?t.game:null),[z,H]=B(null),X=F(0),Y=Oo(e),Q=r[P],q=Q?.state==="succeeded"&&Q.result?.id?Q.result:null,U=dw(x),ae=s.find(ue=>ue.id===(U?.id??
x?.conflict?.holder.id)),de=Object.values(r).find(ue=>ue.kind==="install"&&ue.game===x?.id&&rt(ue)),re=O||rt(Q)||!!(P&&!Q&&Y[P]),Ae=re||!!de||ae&&rt(so(r,ae)),W=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
Q?.error?.code),Z=U&&U.commit===x.commit&&(x.local||U.ref===x.source.ref)&&U.mode===A,oe=Z&&(U.repair??ae?.install?.repair),ke=Z&&!oe,he=c?"Import":"Download",Oe=oe?"Restore ROM":ke?"Installed":U?.mode===
A?"Update":he+(A===fr?" source":" game"),J=q&&!D,se=q?.playable===!0,V=D?"Allow build?":J?(se?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function ne(){X.current++,k(!1),E(null),y(null),
h(null),b(null),N(null),K(null),l(null)}o(ne,"reset");async function le({selection:ue,access:Be=null,build:Fe,chooseAccount:An=!1}={}){ne();let $t=X.current,Qe=o(()=>$t===X.current,"active");k(!0),h(Be);
try{if(An){let st=await Te(fo,{action:"accounts"});if(!Qe())return;st?.accounts?.length?b(st.accounts):N({message:st?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let mt=Fe?
{action:"buildPreview",id:Fe.id}:{previewLink:p.trim(),...Be?{account:Be}:{}},Ee=ue?await lw(ue,$n(),Qe,E):await Te(fo,mt,66e4);if(!Qe())return;if(Ee?.ok)if(Fe)H(Ee.approval);else{let st=dw(Ee),Sn=t.source&&
st&&st.id===t.game.id&&!Ee.local?fr:st?.mode??"game";w(Ee.modes[Sn]?.ok?Sn:Ee.modes.game?.ok?"game":fr),y(Ee),l(Ee.id)}else{let st=mt.previewLink&&mt.previewLink.length<=2048&&Ee?.code==="BAD_PARAMS";
N({message:st?"Reload HermRetro to preview this game.":pw(Ee),code:Ee?.code})}}catch(mt){Qe()&&N({message:ue?mt.message:Je(mt,"read game links")})}finally{Qe()&&k(!1)}}o(le,"preview"),T(()=>(t.build?le(
{build:t.game}):p&&le(),()=>{X.current++}),[]),T(()=>{(Q?.state==="needsChoice"||Q?.state==="succeeded"&&(!q||D))&&n()},[Q?.state]);async function me(ue){if(re)return;if(!D&&x.conflict&&!ue){C(!0);return}
C(!1),_(!0),N(null);let Be=D?{action:"build",id:D.id,approval:z}:{reviewedSource:x.source,commit:x.commit,mode:A,title:x.title,identity:x.id,...U?{holder:U.id,reviewedMode:!0}:{},...ue?{conflict:ue}:{}},
Fe=await jn(e,ai,Be);_(!1),Fe.error?N({message:Fe.error}):K(Fe.job?.id??Fe.requestId)}o(me,"start");async function qe(){if(!re||D)return n();if(rt(Q))try{let ue=await Te(ai,{action:"cancel",requestId:Q.
id,game:Q.game});ue?.ok?n():N({message:pw(ue)})}catch(ue){N({message:Je(ue,"cancel download")})}}o(qe,"cancel");function Re(ue){ne(),d(ue)}o(Re,"tab");function ze(ue){ne(),u(ue)}o(ze,"change");function ie(){
n(),se?i(q.id):Ht(e,{id:q.id,source:!0})}o(ie,"finish");function ge(){let ue=s.find(Be=>Be.id===q.id)??{...x,id:q.id};I(ue),le({build:ue})}o(ge,"build");let Ie=M?.message||Q?.error?.error,Ce=/^(ssh:\/\/|[^/]+@)/.
test(p.trim()),$e=S&&v!==null&&v<100?"Importing "+v+"%":"Reading…";return a(ht,{open:!0,onOpenChange:ue=>{ue||n()},children:f(gt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:ue=>{ue.preventDefault(),t.opener?.focus?.()},children:[f(at,{children:[a(lt,{children:V}),!J&&!D?f("div",{className:"cs-share-options",children:[f("button",{disabled:re,
"aria-pressed":!c,onClick:()=>Re(!1),children:[a(L,{name:"github",size:16}),"GitHub"]}),f("button",{disabled:re,"aria-pressed":c,onClick:()=>Re(!0),children:[a(L,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),f("div",{className:"cs-share-body",children:[D?z?a(iw,{game:D,approval:z}):null:J?a(sw,{answer:x,mode:A,result:q}):x?a(ow,{answer:x,mode:A,setMode:w,edit:ne,account:m,busy:re}):c?S?null:
a(cw,{select:ue=>le({selection:ue})}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(L,{name:"link",size:15}),a("input",{"aria-l\
abel":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:ue=>ze(ue.target.value),onKeyDown:ue=>{ue.key==="Enter"&&p.trim()&&!S&&le()}}),p?a("button",{"aria-label":"\
Clear link",onClick:()=>ze(""),children:a(L,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(L,{name:"shield",size:15}),Ce?"SSH":m?"@"+m:"No GitHub account access"]}),
g?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(ue=>f("button",{className:"dl-browse",onClick:()=>le({access:ue}),children:[
"@",ue]},ue))})]}):null]}),S&&(c||D)?a("p",{role:"status",children:$e}):null,de&&!re?a("p",{role:"status",children:oo(de)}):null,Ie?a("p",{role:"alert",children:Ie}):null]}),f("div",{className:"cs-sha\
re-actions",children:[a("button",{disabled:re&&!rt(Q),onClick:qe,children:J?"Done":D?re?"Close":"Not now":"Cancel"}),re&&!D?a("button",{onClick:n,children:"Hide"}):null,D?a(oa,{icon:"tools",disabled:!z||
re,onClick:()=>me(),children:re?"Building…":"Allow build"}):J?f("div",{className:"dl-buttons",children:[se?null:f("button",{onClick:ge,children:[a(L,{name:"tools",size:15}),"Build ROM"]}),a(oa,{icon:se?
"play":"folder-opened",onClick:ie,children:se?"Play":"Open project"})]}):W?a(oa,{icon:"refresh",onClick:()=>c?ne():le(),children:c?"Choose again":"Preview again"}):x?a(oa,{icon:"cloud-download",disabled:Ae||
ke||!x.modes[A]?.ok,onClick:()=>me(),children:re?oo(Q):Oe}):c?null:f("div",{className:"dl-buttons",children:[M?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>le({chooseAccount:!0}),children:"Use GitH\
ub account"}):null,a(oa,{icon:"arrow-right",disabled:S||!p.trim(),onClick:()=>le(),children:S?$e:"Preview"})]})]}),x?.conflict?a(Z0,{conflict:x.conflict,mode:R?A:null,onChoose:me,onClose:()=>C(!1)}):null]})})}
o(uw,"DownloadDialog");var CK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function KK(e,t,n){let r=t.expect?.baseline??{},s=e?so(n,e):null;return!e||rt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(KK,"changedSince");function NK(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(NK,"choiceTitle");function fw({ctx:e,jobs:t,games:n}){let r=Oo(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?KK(i,s,t):!1;T(()=>{s&&l&&ro(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(ro(e,s.id),d==="keep_mine"||!p)return;let u=await jn(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&G.notify({kind:"error",message:u.error})},"choose");return a(ht,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&ro(e,s.id)},"onOpenChange"),children:f(gt,{className:"cs-d\
l-choice",children:[a(at,{children:a(lt,{children:NK(s?.expect)})}),a(Ft,{children:CK.map(([d,p])=>a(j,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(fw,"ChoiceDialog");async function Nc(e,t,n){let r=await jn(e,t,n);r.error&&G.notify({kind:"error",message:r.error})}o(Nc,"changeGame");var mw=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Nc(e,ai,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Nc(e,Ad,{updateId:n.id}),"update"),goBack:o(n=>Nc(e,hm,{id:n.id}),"goBack"),reinstall:o(
n=>Nc(e,Ad,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function BK({job:e}){return f("article",{className:"cs-gcard",children:[a(ys,{disabled:!0,game:null,label:e.title,title:e.title}),f(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),oo(e)]})})]})]})}o(BK,"Installin\
g");function RK({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>so(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(rt).map(s=>`${n[s.
game]??s.title}: ${oo(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(RK,"Announcer");function hw({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&rt(l)&&l.game!==s);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(BK,{job:l},l.id))]}):null,a(fw,{ctx:e,games:n,jobs:r}),a(RK,{games:n,jobs:r})]})}o(hw,"Downloaded");function MK({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(MK,"DeviceStrip");function gw({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Iu([e]),s=Ac(e,{hardwareOn:t,busy:rt(e.job)||wn(r[e.id]??e.deviceOp)});return[a(Ms,{disabled:!!s,
icon:"desktop-download",run:o(()=>ra(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Gu,{surface:"bar"},"dialog")]}o(gw,"InstallButton");function PK({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(PK,"DeviceChip");function _K({games:e,ops:t}){let n=e.map(r=>[r,kc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(_K,"FlashAnnouncer");function TK({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(L,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(TK,"NewGameCard");function IK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,m=a(F0,{ctx:e,path:t.data?.gamesDir},"folder"),[h,g]=B(null),[b,x]=B(null),y=mw(e,g),A=f(j,{onClick:o(M=>g({opener:M.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(L,{name:"\
cloud-download",size:14}),"Download"]},"download"),w=f(j,{onClick:c,size:"sm",variant:"default",children:[a(L,{name:"add",size:14}),"New game"]}),S=[h?a(uw,{ctx:e,initial:h,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Gu,{surface:"shelf"},"flash"),a(V0,{ctx:e},"delete"),a(_K,{games:u??[],ops:r.ops},"announce")],k=o(M=>a(H0,{ctx:e,game:M,job:so(n,
M),changes:y,deviceOp:r.ops[M.id]??M.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Q0,onInstall:o(N=>ra(N,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},M.id),"card"),v=a(hw,{ctx:e,reviewing:b,cards:(u??
[]).filter(M=>M.section==="downloaded").map(k),games:u??[],jobs:n},"downloaded"),E=s?a(St,{children:s}):null;return s&&!u?.length?[a(ql,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:E}),a("div",{children:w})]},"err")]:u?u.length?[a(ql,{title:"Your games",children:[a(PK,{hardwareOn:i,onSetUpDevice:d},"hw"),A,a("span",
{style:{display:"contents"},children:w},"new")]},"head"),E?a("div",{role:"alert",children:E},"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(M=>M.section!=="downloaded").map(k),a(TK,{onNewGame:c},"new")]})]},"mine"),v,m,...S]:[a(MK,{hardwareOn:i,onSetUpDevice:d},
"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(St,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[A,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),m]}),a(L0,{})]},"empty"),v,...S]:[a(ql,{title:"Your games"},"head"),a(Xe,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(IK,"GamesPage");function bw({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=wc(e.ctx,e.viaProfile,e.games.
data?.games),s=Iu(e.games.data?.games);return U0(e.viaProfile),a(IK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Hn("games.coverReq\
uested",{game:i,prompt:$0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(bw,"Games");var xw=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1e\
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
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var yw={id:"games",label:"Games",Page:bw,css:[T0,xw,I0,_0],register:R0,listens:{"games.removed":D0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[vc],"emulator.barActions":[gw]}};async function Bc(e,t){let n=await e(fm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Bc,"readGameBuildStatus");function DK({game:e,open:t}){let n=Ne({queryKey:[$,"captures",e?.id??null],queryFn:o(()=>yt(pm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(qr,{children:Je(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(qr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(DK,"Captures");function Rc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ct,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Cr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Mt(t)?null:a(Ms,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ct,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(L,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ct,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(L,{name:"screen-full",size:14})})})})]},"bar"),a(DK,{game:t,
open:p&&i},"caps")]}o(Rc,"EmulatorBar");function Mc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(L,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Mc,"OverPlayer");var ww=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Pc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Pc,"rngOf");var ut=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Ot=32;function vw(e){let t=Math.ceil(e.W/Ot)+1,n=Math.ceil((e.H+64)/Ot)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Ot)),d=Math.min(t-1,Math.floor((l.x+l.w)/Ot)),p=Math.max(0,Math.floor((l.y+64)/Ot)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Ot));for(let m=p;m<=u;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(vw,"indexColliders");function Fo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Ot)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Ot)),d=Math.max(0,Math.floor((n.y-8+64)/Ot)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Ot));for(let u=d;u<=p;u++)for(let m=l;m<=
c;m++)for(let h of t[u*e.gw+m])h._st!==i&&(h._st=i,s.push(h));if(r)for(let u of r)s.push(u);return s}o(Fo,"near");function Gt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Fo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Fo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)ut(t,h)&&(t.vx>0&&p+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&p>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)ut(t,h)&&(t.vy>0&&u<=h.y+.01?(t.y=h.y-t.h,t.vy=0,s=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&u<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=h)}return{ground:s,bumped:i,wall:l}}o(Gt,"physStep");function kw(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Fo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Fo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(kw,"solidAt");var zo=2,Aw=1e3/60,OK=150,GK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function LK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/zo),Math.ceil((i.right-n.left)/zo)])}return r}o(LK,"flatSpans");function Sw({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",w="",
S="",k=null,v=null,E=null,M=0,N=null,R=null,C=o(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*zo}px`);let O=o(()=>{k!==null&&l(k),k=null,E=null},"pause"),_=o(X=>{if(k=null,g()||
C()){O();return}M+=Math.min(100,X-(E??X)),E=X;let Y=0;for(;M>=Aw&&Y<4;)y.step(),M-=Aw,Y++;Y&&y.render(),k=i(_)},"frame"),P=o(()=>{if(v=null,g())return;let X={width:e.offsetWidth,height:e.offsetHeight};
if(X.width<40||X.height<40){O();return}let Y=Math.ceil(X.width/zo),Q=Math.ceil(X.height/zo),q=!!e.querySelector?.('[data-at-flat="arrival"]'),U=LK(e,t),ae=JSON.stringify(U),de=Ya(e,u),re=GK(de.rgb);if(de.
css!==S&&e.style.setProperty("--cs-at-bg",de.css),S=de.css,!y||y.W!==Y||y.H!==Q||A!==ae){let Ae=y;if(y=n(s),y.build(Y,Q,{flat:U}),A=ae,t.style.width=`${Y*zo}px`,t.style.height=`${Q*zo}px`,y.attach(t,re),
C())for(let W=0;W<90;W++)y.step();Ae&&Object.assign(y,{score:Ae.score,coinsGot:Ae.coinsGot}),(q||Ae?.arriving)&&(y.arrive(),y.arriving=q),y.render()}else w!==re&&(y.setPalette(re),y.render());!!y.arriving!==
q&&(q&&y.arrive(),y.arriving=q,y.render()),w=re,!C()&&k===null&&(k=i(_))},"sync"),K=o((X,Y=!y)=>{g()||v!==null||N||(Y?N=p(()=>{N=null,P()}):v=c(P,X))},"schedule"),D=o(()=>{N?.(),N=null,v!==null&&d(v),
v=null},"cancelSync"),I=o(()=>{(g()||C())&&O(),!N&&(D(),K(0))},"motionChanged"),z=o(()=>{if(g())O(),e.style.removeProperty("--cs-at-bg"),S="",R?.(),R=null;else if(!R){let X=m("data-at-flat",()=>K(OK)),
Y=x(()=>K(0));R=o(()=>{X(),Y()},"unwatchPage")}D(),K(0,!0)},"visibilityChanged"),H=b(z);return h?.addEventListener("change",I),z(),()=>{O(),D(),R?.(),H(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),h?.removeEventListener("change",I)}}o(Sw,"runAttract");function Cw(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of FK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Cw,"buildSurfaces");function FK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Fo(e,e.sGrid,d))if(ut(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(FK,"standRuns");function zK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Fo(e,e.sGrid,c))if(ut(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(zK,"trimSpan");function Uo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Uo,"surfaceAt");function mr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let m=i.x+10/2,h=Math.abs(s-m)>1.2?Math.sign(s-m):0;i.vx=h*1.4;let g=Gt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(u===0)continue;return{s:Uo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(mr,"simulate");function Kw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Gt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Kw,"trail");function Wu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Gt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Uo(e,r.x+10/2,r.y+28)}return null}o(Wu,"landsFrom");var Ew=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Nw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(u==="walk"?0:u==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:m})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Ew)r(mr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Ew)r(mr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(mr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(mr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Nw,"edgesFor");function Tc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Tc,"withoutMovers");function Bw(e){Tc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Nw(e,t))})}o(Bw,"buildEdges");function Rw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Wo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,E)=>E.y-v.y);if(!p.length)break;let u=p[0],
m=s(u.y),h=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((v,E)=>{if(v>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let M=E;M<E+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===E||e.at(M+1,v)!==0&&M===E+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let E of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(x(m+v,E)){b={r:m+v,c:E};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let v=A;v<A+3;v++)e.grid[y*e.cols+v]=5;let w={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let S=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Ot));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Ot));v++)for(let E=Math.max(0,Math.floor(w.x/Ot));E<=Math.min(S-1,Math.floor((w.x+w.w)/Ot));E++)e.oGrid[v*S+E].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!zK(e,k)){i.add(u.id);continue}e.surfaces.push(k),Tc(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,Nw(e,v))}),l++}return l}o(Rw,"connect");function Wo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Wo,"shortest");function Mw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Mw,"firstEdge");function Pw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ut({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ut({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Tc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let w=Kw(e,A.tx,x.y,A.lx);if(!w)continue;let S=[],k=null;for(let R of w)(!k||Math.hypot(R.x-k.x,R.y-k.y)>=30)&&(S.push({x:Math.round(R.x)-6,y:Math.round(R.y)-8}),k=R);let v=S.slice(1,-1).filter(R=>!i(
{x:R.x,y:R.y,w:12,h:16}));if(v.length<3)continue;let E=Math.floor((v.length-Math.min(4,v.length))/2),M={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},N=d(v.slice(E,E+Math.min(4,v.length)),M);if(N){M.coins=
N,e.arcs.push(M);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(x=>x.length);b++){let x=h[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<m;A++){let w=b.l+A*y,S=w+y,k=S-w>=90&&t()<.6?3:2,v=30,E=t()<.25?52:0,M=(k-1)*v,N=w+M/2+t()*Math.max(
0,S-w-M);d(Array.from({length:k},(R,C)=>({x:Math.round(N+(C-(k-1)/2)*v)-6,y:b.y-22-E})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let S of e.surfaces)
b.x+6>=S.l-1&&b.x+6<=S.r+1&&S.y>=b.y+16&&(!y||S.y<y.y)&&(y=S);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ut(A,x))return!0;let w={...A,vy:-6.6};for(let S=0;S<90;S++){if(Gt(e,w,
!1),ut(w,x))return!0;if(w.vy===0&&S>2)break}return!1})}o(Pw,"placeCoins");function _w(e,t,n,{flat:r=[]}={}){let s=Pc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((_,P)=>_<0||_>=i||P<0||P>=l?0:d[P*i+_],"at"),u=o((_,P,K)=>{_>=0&&_<i&&
P>=0&&P<l&&(d[P*i+_]=K)},"set"),m=o(_=>c+_*24,"cellY"),h=o((_,P)=>P>=1,"free"),g=l-2;for(let _=0;_<i;_++)u(_,g,1),u(_,g+1,2);let b=new Uint8Array(i),x=o((_,P)=>{for(let K=Math.max(0,_);K<=Math.min(i-1,
P);K++)b[K]=1},"claim"),y=o((_,P)=>{for(let K=_;K<=P;K++)if(K<2||K>i-3||b[K])return!1;return!0},"open"),A=[],w=o((_,P,K)=>{for(let D=1;D<=K;D++)u(_,g-D,6),u(_+1,g-D,6);A.push({c:_,dir:P,h:K,x:_*24,y:m(
g-K),timer:60+Math.floor(s()*300)}),x(_-1,_+2)},"pipe");for(let[_,P]of r)x(Math.floor(_/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let _=Math.floor(i/26);for(let P=0;P<_*3&&A.length<2+_;P++){let K=4+Math.floor(s()*(i-8));y(K-1,K+2)&&w(K,s()<.5?-1:1,2)}}let S=[];if(i>=14){let _=Math.max(1,Math.round(i/18));for(let P=0;P<_*6&&S.length<
_;P++){let D=3+Math.floor(s()*(i-6-2));if(y(D-2,D+2+1)){for(let I=D;I<D+2;I++)u(I,g,0),u(I,g+1,0);S.push({c0:D,c1:D+2-1}),x(D-2,D+2+1)}}}if(l>=9){let _=Math.floor(i/22);for(let P=0,K=0;P<_*6&&K<_;P++){
let D=2+Math.floor(s()*2),I=3+Math.floor(s()*(i-6-2*D));if(y(I-1,I+2*D)){for(let z=0;z<D;z++)for(let H=0;H<=z;H++)u(I+z,g-1-H,8),u(I+2*D-1-z,g-1-H,8);x(I-1,I+2*D),K++}}}if(l>=18){let _=Math.floor(i/30);
for(let P=0,K=0;P<_*8&&K<_;P++){let D=4+Math.floor(s()*Math.min(6,l/4)),I=4+Math.floor(s()*(i-9)),z=y(I-1,I+2);for(let H=1;H<=D+2&&z;H++)for(let X=I-1;X<=I+2;X++)(!h(X,g-H)||p(X,g-H)!==0)&&(z=!1);if(z){
for(let H=1;H<=D;H++)u(I,g-H,8),u(I+1,g-H,8);u(I-1,g-D,5),u(I+2,g-D,5),x(I-1,I+2),K++}}}let k=[],v=o((_,P,K=3)=>{for(let D=0;D<=K;D++)if(p(_,P+D)!==0&&D>0)return!1;return p(_,P)===0},"clear");{let _=[];
for(let P=g-3;P>=1;P-=3)_.push(P);_[_.length-1]>1&&_.push(1),_.forEach((P,K)=>{let D=K===_.length-1,I=(K%2?0:3)+Math.floor(s()*2),z="";for(;I<i;){let H=D?3+Math.floor(s()*3):3+Math.floor(s()*2),X=[];for(let re=I;re<
Math.min(i,I+H);re++)X.push(re);let Y=o(re=>p(re,P-1)===0&&(P<2||p(re,P-2)===0),"head"),Q=X.filter(re=>h(re,P)&&p(re,P)===0&&Y(re)&&v(re,P,2)),q=X.filter(re=>h(re,P)&&p(re,P)===0&&Y(re)&&v(re,P,2)),U=s();
(D||K===0)&&(U=0);let ae=U<.52?"ledge":U<.84?"brick":"qline";ae===z&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(P>g-4||q.length<3||q.some(re=>!h(re,P+1)||p(re,P+1)!==0))&&(ae="ledge"),(ae==="brick"||ae===
"qline")&&q.length<3&&(ae="ledge");let de=!1;if(ae==="ledge")for(let re of Q)u(re,P,5),de=!0;else if(ae==="brick"){for(let Ae of q)u(Ae,P,3);let re=q[1+Math.floor(s()*(q.length-2))];u(re,P,4),de=!0}else if(ae===
"island"){for(let re of q)u(re,P,1),u(re,P+1,2);de=!0}else{for(let re=0;re<q.length;re+=2)u(q[re],P,4);de=!0}de&&(z=ae),I+=H+(de?2+Math.floor(s()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let _ of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),K=[];for(let z=3;z<g-3;z++)for(let H=0;H<P;H++){let X=_>0?i-1-H:H;(p(X,z)===5||p(X,z)===3)&&p(X,z-1)===0&&p(X-_,z-1)===0&&h(X,z-1)&&K.push([X,z])}if(!K.length)continue;
let[D,I]=K[Math.floor(s()*K.length)];u(D,I-1,7),E.push({c:D,r:I-1,x:D*24,y:m(I-1),timer:100+Math.floor(s()*200),dir:-_})}let M=null;if(i>=18){for(let _=i-5;_>i-11;_--)if(p(_,g)===1&&p(_,g-1)===0&&p(_+
1,g-1)===0){M={x:_*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let _ of S){let P=g-3,K=_.c0*24-40,D=(_.c1+1)*24-8+48;for(let I=Math.floor(K/24)-1;I<=Math.ceil(D/24);I++)for(let z of[P,P-1])p(I,z)===
5&&u(I,z,0);for(let I=Math.floor(K/24)-2;I<=Math.ceil(D/24)+1;I++)for(let z of[P-2,P-3])(p(I,z)===3||p(I,z)===4)&&u(I,z,5)}let N=[],R=[];for(let _=0;_<l;_++){let P=0;for(;P<i;){let K=p(P,_);if(K===1||
K===2||K===3||K===6||K===7||K===8){let D=P;for(;D+1<i&&[1,2,3,6,7,8].includes(p(D+1,_));)D++;N.push({x:P*24,y:m(_),w:(D-P+1)*24,h:24,kind:"tile"}),P=D+1}else if(K===4){let D={c:P,r:_,x:P*24,y:m(_),active:!0,
bump:0,reset:0};k.push(D),N.push({x:D.x,y:D.y,w:24,h:24,kind:"block",ref:D}),P++}else if(K===5){let D=P;for(;D+1<i&&p(D+1,_)===5;)D++;R.push({x:P*24,y:m(_),w:(D-P+1)*24,h:8,kind:"ledge"}),P=D+1}else P++}}
let C=[];for(let _ of S){let P=m(g-3);if(P<48)continue;let K=_.c0*24-40,D=(_.c1+1)*24-8,I={x:K,y:P,w:48,h:8,x0:K,x1:D,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};C.push(I),R.push(I)}let O={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:N,oneways:R,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:S,movers:C,cannons:E,flag:M,rng:s,groundY:m(g)};vw(O),Cw(O),Bw(O),O.steps=Rw(O,h),Pw(O,s),O.decos=[];for(let _=0;_<
i;_++){if(p(_,g)!==1||p(_,g-1)!==0)continue;let P=s();P<.22?O.decos.push({type:"bush",x:_*24,y:O.groundY}):P<.36?O.decos.push({type:"flower",x:_*24+4,y:O.groundY,ph:Math.floor(s()*60)}):P<.42&&O.decos.
push({type:"tree",x:_*24,y:O.groundY})}return O}o(_w,"buildLevel");var Tw={pickGoal(e){let t=this.L,n=this.girl,r=Wo(t,e.id),s=[],i=o((m,h,g)=>{let b=null;for(let x of t.surfaces)m>=x.x0-2&&m<=x.x1+2&&x.y>=h&&x.y-h<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&s.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,x=(t.groundY-m.y)/t.groundY;s.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(m.id),
far:!0})}let p=null,u=-1;for(let m of s){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>u&&(u=h,p=m)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Gt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ut(l,p)){if(!(r.stompable&&l.vy>0&&h<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ut(l,x))&&!!Uo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Wu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Wu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Uo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Uo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=mr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Wo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Uo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of u)if(d.box?this.safeJump(r,s,m,d.box):(()=>{let h=mr(
t,r,s,"jump",m);return h&&h.s&&h.rise>=d.need})()){p=m;break}if(p===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let m=u.
x-r;Math.abs(m)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=Wo(t,c.id),e.pathsFrom=c.id);let m=Mw(
e.paths,c.id,u.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,m=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let x=mr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let x=mr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Gt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ut(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ut(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Iw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Gt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Gt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Gt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;kw(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ut(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!ut(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};ut(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,ut(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Dw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Ic={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Dw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Dw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var jK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],qu=jK.map(e=>[...e].reverse().join("")),UK=22,Dc=12,Oc=15,$u=o(([e,t])=>[UK-1-e,t],"ngM"),Hu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map($u),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map($u),hurtW:[[10,10],[9,11],[11,11],[10,12]].map($u)},Ow=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],WK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Fw(){return Array.from({length:40},()=>Array(30).fill("."))}o(Fw,"ngGrid");function hr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(hr,"ngPut");function ia(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&hr(e,n+l,r+i,s[l])})}o(ia,"ngStamp");function Yu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;hr(e,t,n,i),!(t===r&&n===s);){let m=2*u;m>=c&&(u+=c,t+=d),m<=l&&(u+=l,n+=p)}}o(Yu,"ngLine");function aa(e,t,n,r,s,i){
Yu(e,t,n,r,s,i),Yu(e,t+1,n,r+1,s,i)}o(aa,"ngThick");var Gc=o(e=>e*Math.PI/180,"ngRad");function Gw(e,t,n,r,s,i){let l=e+Math.sin(Gc(n))*s,c=t+Math.cos(Gc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Gc(
d))*i,ey:c+Math.cos(Gc(d))*i}}o(Gw,"ngLimb");function zw(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(zw,"ngOutline");function Lc(e,t,n=()=>!0){let r=Fw();t(r),zw(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Lc,"n\
gLayer");var qo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Lw(e){let t=Fw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(N=>{let[R,C]=e.legs[N];return{k:N,...Gw(n+(N==="f"?1:-2),i,R,-C,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(N=>N.ey)):-e.lift;i+=c;for(let N of l)N.ky+=c,N.ey+=c;let d=e.lean||0,p=i-2,u=p-Ow.length,m=u+1,h=n-Dc+d,g=u-qu.length+1+(e.lag||0),b=o(N=>{let R=n+d+(N==="\
f"?qo.dx:-qo.dx),[C,O]=e.arms[N];return{sx:R,...Gw(R,m+1,C,O,qo.upper,qo.fore)}},"arm"),x=o((N,R)=>{let C=qo.thick?aa:Yu,O=qo.ink||"W";C(N,R.sx,m+1,R.kx,R.ky,O),C(N,R.kx,R.ky,R.ex,R.ey,O),qo.hand&&hr(
N,R.ex,R.ey+1,"W")},"drawArm"),y=o((N,R,C)=>{let O=Math.round(R.ex),_=Math.round(R.ey)+1;for(let P=-1;P<=(C?2:1);P++)hr(N,O+P,_,"K");hr(N,O,_-1,"K"),hr(N,O+1,_-1,"K")},"shoe"),A=qu.slice(Oc),w=A.map(N=>N.
slice(0,Dc-1)),S=A.map(N=>".".repeat(Dc-1)+N.slice(Dc-1));ia(t,w,h,g+Oc);let k=b("b");Lc(t,N=>x(N,k));let v=l[0];Lc(t,N=>{aa(N,n-2,i,v.kx,v.ky,"W"),aa(N,v.kx,v.ky,v.ex,v.ey,"W")}),y(t,v,!1),ia(t,WK[e.
skirt||"still"],n-6,p),ia(t,Ow,n-5+d,u);let E=l[1];if(Lc(t,N=>{aa(N,n+1,i+1,E.kx,E.ky,"W"),aa(N,E.kx,E.ky,E.ex,E.ey,"W")},(N,R,C)=>!(C==="K"&&R<i+1)),y(t,E,!0),ia(t,qu.slice(0,Oc),h,g),ia(t,S,h,g+Oc),
e.blink)for(let[N,R]of Hu.open)hr(t,h+N,g+R,"W");if(e.eyes==="x"){for(let[N,R]of Hu.hurtW)hr(t,h+N,g+R,"W");for(let[N,R]of Hu.hurtK)hr(t,h+N,g+R,"K")}let M=b("f");return Lc(t,N=>x(N,M)),zw(t),t.map(N=>N.
join(""))}o(Lw,"ngDraw");var qK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function jw(){let e={};for(let[t,n]of Object.entries(qK))e[t]=Array.isArray(n)?n.
map(Lw):Lw(n);return e}o(jw,"ngFrames");var Uw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Ww=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],qw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Qu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],$w=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Hw=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Vu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Yw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Qw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Vw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Jw=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Xw=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Zw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],ev=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function xr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(xr,"canvas");function br(e,t){let n=xr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(br,"sprite");function $K(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o($K,"outlined");function gr(e,t){let n=br(e,t);return[n,tv(n)]}o(gr,"pair");function tv(e){let t=xr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(tv,"flipped");var HK=jw();function nv(e){let t=Ic[e],n=o((i,l)=>{let c=i[0].length+2,d=br([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
$K(d,t.girlLine),[d,tv(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(HK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Qw.map(i=>gr(i,t.bug)),bugFlat:gr(Vw,t.bug),spiny:Jw.map(i=>gr(i,t.spiny)),blob:Xw.map(i=>gr(i,t.blob)),blobFlat:gr(Zw,t.blob),bat:ev.map(i=>gr(i,t.bat)),bullet:gr(Ww,t.bullet),cannon:gr(
$w,t.cannon),coin:Uw.map(i=>br(i,t.coin)),coinHud:br(Hw,t.coin),wing:gr(qw,t.wing),heart:br(Vu,{K:t.hud[0],R:t.hud[2]}),heartOff:br(Vu,{K:t.hud[0],R:t.hud[4]}),spark:Yw.map(i=>br(i,{W:t.spark})),q:br(
Qu,{K:t.block[3]}),qHi:br(Qu,{K:t.block[2]})}}o(nv,"makeSprites");var YK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},QK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},la=new Map;function rv(e,t){return la.has(e)||(la.size>300&&la.clear(),la.set(e,t())),
la.get(e)}o(rv,"remember");function Fc(e,t){return rv(`t|${e}|${t}`,()=>{let n=xr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(YK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Fc,"pixelText");function ov(e,t){return rv(`s|${e}|${t}`,()=>{let n=xr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=QK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(ov,"smal\
lText");function sv(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Fc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Fc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Fc("DEMO PLAY",n.hud[3]),u=Fc("WORLD 1-1",n.hud[1]),m=r-6-p.width;e.frame%70<48&&t.drawImage(p,m,s+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,s+2),r>420&&
l+14+u.width<h-12&&t.drawImage(u,l+14,s+2)}o(sv,"drawHud");var VK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),iv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Ic[e],this.spr=nv(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=xr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=xr(n,r),i=s.getContext("2d");{let m=t.sky.length,h=i.createImageData(n,r),g=t.sky.map(VK);for(let b=0;b<
r;b++){let x=b/r*m,y=Math.min(m-1,Math.floor(x)),A=x-y;for(let w=0;w<n;w++){let S=y;y<m-1&&A>.78&&(S=(w+b)%2===0?y+1:y),y<m-1&&A>.9&&(S=y+1-((w+b*3)%4===0?1:0));let k=(b*n+w)*4,v=g[S];h.data[k]=v[0],h.
data[k+1]=v[1],h.data[k+2]=v[2],h.data[k+3]=255}}if(i.putImageData(h,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let x=b/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,b,1,1);if(t.moon){let b=Math.round(
n*.84),x=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let y=-9;y<=9;y++)for(let A=-9;A<=9;A++)A*A+y*y<=81&&(A+4)**2+(y-2)**2>40&&i.fillRect(b+A,x+y,1,1)}}if(this.stars=[],t.stars){let m=Math.
round(n*r/1500);for(let h=0;h<m;h++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((m,h,g,b,x,y)=>{i.fillStyle=y;for(let A=0;A<n;A++){let w=Math.round(h+m*(.5+.5*Math.sin(A*g+x))+m*.35*Math.sin(A*b+x*2));i.fillRect(A,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=xr(n,r),p=d.getContext("2d"),u=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||
m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(p,m.x,m.y);for(let m=0;m<e.rows;m++)for(let h=0;h<e.cols;h++){let g=e.at(h,m),b=h*24,x=e.oy+m*24;g===1?this.drawGround(p,b,x,!u(
e.at(h,m-1)),e.at(h-1,m)===0,e.at(h+1,m)===0):g===2?this.drawDirt(p,b,x,e.at(h-1,m)===0,e.at(h+1,m)===0,m<e.gTop&&e.at(h,m+1)===0):g===3?this.drawBrick(p,b,x):g===5?this.drawLedge(p,b,x,e.at(h-1,m)!==
5,e.at(h+1,m)!==5):g===8&&this.drawStone(p,b,x)}for(let m of e.pipes)this.drawPipe(p,m.x,m.y,m.h);for(let m of e.cannons)this.drawCannon(p,m.x,m.y,m.dir);e.flag&&this.drawPole(p,e.flag);for(let m of e.
decos)m.type==="bush"&&this.drawBush(p,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,s=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
stars){let c=l.tw?(s+l.ph)%l.per:999,d=c<48;e.fillStyle=d?c>16&&c<32?"#ffffff":n.cloud[0]:l.lvl?n.cloud[1]:n.sky[Math.min(n.sky.length-1,1)],e.fillRect(l.x,l.y,1,1),d&&l.glint&&c>20&&c<28&&(e.fillStyle=
n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),
Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),t.flag){let l=t.flag.x+2,c=t.flag.y-t.flag.h+2;for(let d=0;d<24;d++){
let p=Math.round(Math.sin(s*.12-d*.5)*1.5*(d/18));this.px(e,d<1?n.hud[0]:n.block[0],l+d,c+p,1,18-Math.floor(d/2)),this.px(e,n.hud[0],l+d,c+p+18-Math.floor(d/2),1,1),this.px(e,n.hud[0],l+d,c+p-1,1,1)}e.
drawImage(this.spr.q,l+5,c+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let c=l.x0;c<l.x1+l.w;c+=6)e.fillRect(Math.round(c),l.y+12,2,1)}for(let l of t.
blocks){let c=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,c,24,24),this.px(e,n.block[0],l.x+1,c+1,22,22),this.px(e,n.block[2],l.x+1,c+1,22,1),this.
px(e,n.block[2],l.x+1,c+1,1,22),this.px(e,n.block[1],l.x+1,c+24-2,22,1),this.px(e,n.block[1],l.x+24-2,c+1,1,22);for(let[p,u]of[[3,3],[20,3],[3,20],[20,20]])this.px(e,n.block[3],l.x+p,c+u,1,1);let d=(s>>
4)%6===0;e.drawImage(d?r.qHi:r.q,l.x+7,c+5)}else{this.px(e,n.used[1],l.x,c,24,24),this.px(e,n.used[0],l.x+1,c+1,22,22);for(let[d,p]of[[4,4],[19,4],[4,19],[19,19]])this.px(e,n.used[1],l.x+d,c+p,2,2)}}for(let l of t.
pits){let c=l.c0*24,d=(l.c1-l.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],c,p,d,this.H-p);for(let u=0;u<d;u++)(u+(s>>3))%6<2&&this.px(e,n.water[1],c+u,p,1,1);for(let u=0;u<d;u+=1)(u*3+(s>>4))%11===0&&
this.px(e,n.water[1],c+u,p+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let c=s+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.px(e,n.deco[2],l.x+2+c,l.y-
10,5,4),this.px(e,n.deco[2],l.x+3+c,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+c,l.y-9,1,2)}for(let l of this.items){let c=s>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(l.y)-c)}for(let l of this.
coins){if(!l.on||l.loose&&l.life<120&&s&4)continue;let c=[0,0,1,2,3][(s+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[c],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state==="emerge"||l.state===
"leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let c=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(c))}for(let l of this.bullets)
e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let i=this.girl;if(this.arriving){let l=i.x+10/2;for(let c=0;c<5;c++){let d=Math.PI*(.12+.76*c/4);e.drawImage(r.coin[((s>>3)+c)%r.coin.
length],Math.round(l+42*Math.cos(d)-6),Math.round(i.y-10-22*Math.sin(d)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(i.y+28+2),36,2)}if(!(i.inv>0&&s&4&&i.power<=0)){let c=i.stun>0||i.
power>0&&(s>>2)%2?r.girl.inv:r.girl,d;this.arriving?d=c.cheer[s>>4&1]:i.stun>0?d=c.hurt:i.ground?i.cheerT>0?d=c.cheer[i.cheerT>>3&1]:i.landT>0?d=c.land:i.skidT>0&&i.vx!==0?d=c.skid:i.vx!==0?d=c.run[Math.
floor((i.dist||0)/3)%8]:d=i.blinkT<8?c.blink:c.idle[(s>>4)%4]:d=i.vy<-1.6?c.jumpUp:i.vy<.9?c.jumpTop:c.fall[s>>3&1];let p=i.spin>0&&!i.ground&&(i.spin>>2)%2?-i.face:i.face;i.spin>0&&!i.stun&&!i.ground&&
(d=c.jumpTop);let u=d[p>0?0:1];e.drawImage(u,Math.round(i.x+10/2-u.width/2),Math.round(i.y+28-u.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.spark[Math.min(2,Math.
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(ov(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||sv(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],t+
c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let d=1;d<24;d+=3)this.px(e,l.dirt[2],t+d,n+24,1,1+d%2)}let c=[[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],
[20,21],[12,22]];for(let[d,p]of c)this.px(e,l.dirt[1],t+d,n+p,2,1),this.px(e,l.dirt[2],t+d,n+p+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),s&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.
p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,
1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+
18,n+12,5,1)},drawLedge(e,t,n,r,s){let i=this.p;this.px(e,i.ledge[0],t,n,24,1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)
this.px(e,i.ledge[2],t+l,n+4,2,2),this.px(e,i.ledge[0],t+l,n+4,1,1);r&&(this.px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),s&&(this.px(e,i.ledge[2],t+24-
1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+12,1,2))},drawPipe(e,t,n,r=2){let s=this.p,i=48,l=12,c=r*24-l;this.px(e,s.pipe[3],t,n,i,l),this.px(e,s.pipe[0],t+1,n+1,i-2,l-
2),this.px(e,s.pipe[2],t+5,n+1,4,l-2),this.px(e,s.pipe[1],t+i-9,n+1,7,l-2),this.px(e,s.pipe[3],t+3,n+l,i-6,c),this.px(e,s.pipe[0],t+4,n+l,i-8,c),this.px(e,s.pipe[2],t+8,n+l,4,c),this.px(e,s.pipe[1],t+
i-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],
t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){
let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-
t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLL\
DD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,l)=>{for(let c=0;c<24;c++){let d=i[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:
r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.px(e,r.dirt[2],t+6,n-22,4,22);for(let s=-40;s<-16;s++)for(let i=-6;i<22;i++){let l=i-8,c=s+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:
r.deco[0],t+i,n+s)}},drawEnemy(e,t){let n=this.spr,r=t.kind||"bug",s=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[s]:n.bug[t.
state==="flip"?0:(t.t>>3)%4][s]:r==="spiny"?c=n.spiny[t.state==="flip"?0:t.t>>3&1][s]:c=t.state==="squish"?n.blobFlat[s]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][s],t.state==="fl\
ip"){e.save(),e.translate(i,l),e.scale(1,-1),e.drawImage(c,0,0),e.restore();return}e.drawImage(c,i,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let s=this.p;this.px(e,s.ledge[0],
t,n,r,1),this.px(e,s.ledge[1],t,n+1,r,6),this.px(e,s.ledge[0],t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(
e,s.ledge[2],t+i,n+4,2,2)}};var ca=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Pc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=_w(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Wo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Gt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(ca.prototype,Tw,Iw,iv);var av={id:"platformer",css:[ww],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Sw({host:e,canvasEl:r,
makeWorld:o(i=>new ca(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var zc=[av];var lv=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var cv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var dv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ye};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${Ye};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${Ye};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ye};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${ee};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${Ye};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${ee};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${Ye};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var pv=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var uv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var jc="",Ju=new WeakMap,fv="hermretro-page-style";function JK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[yc,pv,uv,dv,cv,...zc.flatMap(n=>n.css??[]),...e.flatMap(
t),lv].join("")}o(JK,"composeStyles");function mv(e){jc=JK(e)}o(mv,"installPageStyles");function Uc(){return fe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Ju.get(e);if(!t){let n=e.
getElementById(fv);n||(n=e.createElement("style"),n.id=fv,e.head.appendChild(n)),t={count:0,node:n},Ju.set(e,t)}return t.node.textContent!==jc&&(t.node.textContent=jc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Ju.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:jc}):null}o(Uc,"PageStyle");var hv=be(!0),yr=be(0),da=be({}),Wc=be({}),$s=new Map,qc=new Set,Xu=o(e=>`side:${e}`,"sideSurface"),gv=o(e=>`${$}.emulator.${e}`,"sideKey");var $c=o((e,t)=>Wc.set({...Wc.get(),[e]:t}),"wait");function Hc(e,t){if(!t||typeof G.openWorkspace!="function")return!1;let n=gv(t.id),r=Xu(t.id),s=document.documentElement.dataset.shell==="portal";s?
$c(t.id,!0):Kt(r);try{let i=G.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(L,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(ZK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{$s.delete(t.id),$c(t.id,!1),Zt(r)},"onClose")});return $s.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return $c(t.id,!1),Zt(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Hc,"openSideEmulator");function XK(e){let[t,n]=B(typeof ResizeObserver!=
"function");return T(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(XK,"useOnScreen");function ZK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=Xu(r),l=ce(Pt),c=ce(yr),[d]=B(()=>typeof G.
paneVisibility=="function"?G.paneVisibility(n):hv),p=F(null),u=XK(p),m=ce(d)!==!1&&u,h=!!ce(Wc)[r],g=l===i,b=g&&m&&!s;T(()=>{m&&(h||l===null)&&($c(r,!1),Kt(i))},[l,m,h]),T(()=>()=>Zt(i),[]);let x=Ne({
queryKey:[$,"gameBuildStatus","side",r],queryFn:o(()=>Bc(yt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=F({checking:b,tick:c}),A=x.data?.code==="NO_GAME";T(()=>Vo("game\
s.removed",U=>U?.id===r&&void x.refetch?.()),[r]),T(()=>{A&&!x.isError&&!x.isFetching&&$s.get(r)?.()},[A,x.isError,x.isFetching]),T(()=>{let U=y.current;y.current={checking:b,tick:c},b&&(!U.checking||
c!==U.tick)&&x.refetch?.({cancelRefetch:U.checking})},[b,c]);let w=s?uo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,k]=B(0),[v,E]=B(null),[M,N]=B(!1),R=ce(da)[r]??null,C=F(R?.seq??
0),[O,_]=B(null);T(()=>{let U=R?.seq??0;U!==C.current&&(C.current=U,E(null),k(ae=>ae+1))},[R?.seq]);let P=R?.note&&O!==R.seq?R.note:null,{player:K,opened:D}=_s({scope:"side",id:r,reload:S,game:x.data?.
game,queryFn:o(async()=>(await Ut(sn,{id:r},3e4)).data,"queryFn"),enabled:g}),I=F(null),z=F(null),H=x.isError?null:Ps(x.data?.game,K.data),X=!!(g&&H&&v!==H),Y=g&&K.data?.url?`${D}:${K.data.url}`:null,
Q=Bn({ctx:e,frameKey:Y,frameRef:I,onAnnotate:o(U=>Hl(e,w,U),"onAnnotate"),scopeRef:p,visible:g&&m}),q=!!x.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Uc,{},"style"),...g?[a(Rc,{capturesOpen:M,ctx:e,focused:Q.focused,game:w,hardwareOn:q,onAsk:o(()=>Yl(e,w,Q.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>N(U=>!U),"onToggleCaptures"),player:K},"bar"),P?f("div",{className:"cs-side-note",role:"note",children:[a(L,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>_(R.seq),"onClick"),title:"Dismiss",type:"button",children:a(L,{name:"close",size:12})})]},"note"):
null,a(Dn,{game:w,onRefresh:o(()=>k(U=>U+1),"onRefresh"),player:K,refreshing:K.isFetching},"notice"),a(On,{ctx:e,frameKey:Y,frameRef:I,game:w,player:K,ready:Q.frame.ready,stageRef:z,visible:!0,over:a(
Mc,{game:w,onLater:o(()=>E(H),"onLater"),onReload:o(()=>k(U=>U+1),"onReload"),rebuilt:X},"over")},"player")]:[a($r,{onBring:o(()=>Kt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(ZK,"SideE\
mulator");function bv({ctx:e,game:t,canMovePlayer:n}){let r=typeof G.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:o(()=>{n()&&Hc(e,t)&&document.documentElement.dataset.shell==="portal"&&ns("page",()=>G.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(L,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(bv,"SideEmulatorRow");function eN(e){let t=e?.name==="tool_call"?pn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ki||e.error)return null;let n=Mn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(eN,"presentedGame");function xv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
qc.has(p))return!1;qc.add(p);let u=da.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let h={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return da.set(
{...u,[t]:h}),Hn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),yr.set(yr.get()+1),i||fp()===t?!1:Hc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(xv,"presentGame");
var tN=En();function yv(e){let t=tN(e,()=>{qc.clear();for(let l of[...$s.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof G.onEvent=="function"?G.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?pn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Th.has(p))yr.set(yr.get()+1);else if(p===ki){let u=eN(c);u&&xv(e,u,{fromBuild:u.buildConversation===!0||Ei(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;yr.set(yr.get()+1);let p,u=s;try{p=(await Ut(Ma,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let m=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ei(b.sessionId)||Ei(b.conversationId);xv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(yv,"watchBuilds");function wv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=He(Hr);return[a(Rc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Dn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(wv,"Emulator");function vv({shell:e}){let{player:t}=e;return a(Mc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(vv,"EmulatorOverPlayer");var kv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function nN({shell:e,canMovePlayer:t}){return a(bv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(nN,"BelowPlayer");function rN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(rN,"EmulatorBadge");var Av={id:"emulator",label:"Emulator",Page:wv,Badge:rN,pad:"flush",BelowPlayer:nN,OverPlayer:vv,css:[kv],register:yv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ua={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},lo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function $o(e){if(!lo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o($o,"d\
uration");var fa=o(e=>lo(e)?`$${e.toFixed(2)}`:"—","usd"),Et=o(e=>lo(e)?e.toLocaleString("en-US"):"—","count");function Yc(e){return lo(e)?e<1e4?Et(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Yc,"compact");function Lt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Lt,"batchTitle");var ef={gbdk:"GBDK",gbstudio:"GB Studio"},Un=o(e=>lo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:$o},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:fa},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:Et},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:Et},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:Et}],pa=o((e,t)=>lo(e.of(t))?e.of(t):null,"reported"),Zu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Qc=o(e=>Zu(e)===0,"isRanked");
function tf(e,t){let n=t.filter(r=>Qc(r)&&pa(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(tf,"best");function Sv(e,t,n){let r=Math.max(0,...n.map(i=>pa(e,i)??0)),s=pa(e,t);
return s===null||r===0?0:s/r}o(Sv,"share");function Ev(e,t,n){let r=o(s=>pa(t,s),"value");return[...e].sort((s,i)=>Zu(s)-Zu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(Ev,"boardOrder");
var Cv=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:lo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Kv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>pa(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(Kv,"totals");var oN=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],Nv=o(e=>oN.map(({label:t,metric:n})=>({label:t,run:tf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Bv(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(lo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Bv,"toolRows");function nf(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ua.stopped:
`${t} of ${e.runs.length} finished`}}o(nf,"batchState");function Vc({batch:e}){let{state:t,told:n}=nf(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Vc,"BatchState");function rf({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ne({enabled:s,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Hf,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(rf,"useCover");function Jc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>dt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Jc,"run\
Labels");function Hs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=rf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Jt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?ua[r.state]:"No game"})}o(Hs,"RunCart");function Ys({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(en,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ys,"RunName");var Xc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ua[e.state]??e.state}),"RunState");function Zc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=rf({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=dt(r.model);return a(
Jt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Zc,"StripCart");function Rv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=xs(),d=Lt(n),p=Un(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Zc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Vc,{batch:n})]})}o(Rv,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=B(!1),[i,l]=B(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function ed({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[i,l]=B(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(qf,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(ht,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(gt,{children:[a(at,{children:a(lt,{children:`Delete ${i.title}?`})}),a(Ft,{children:[a(j,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(ed,"useDeleteBatches");var sN=8;function Mv({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=B(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),m=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),h=ed({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;h.ask(u,x?Lt(x):`${u.length} batches`)},"askDelete"),b=d?[a(j,{disabled:h.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(j,{disabled:u.
length<2||u.length>sN,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(j,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(j,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(j,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(Rv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>m(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),h.dialog]})}o(
Mv,"AllBatches");var iN=5,Pv=212,aN=40,lN=6,cN=o(e=>Math.max(0,Math.min(lN,Math.floor((e+aN)/Pv)-1)),"stacksThatFit");function dN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=xs(),l=Lt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,iN).map(c=>a(Zc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Un(n)}, ${nf(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Vc,{batch:n})]})]})}o(dN,"BatchStack");function _v({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=B(5*Pv);return T(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Nt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,cN(l)).map(d=>a(dN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(_v,"BatchShelf");var of="benchmark",pN=2e4,uN=3e3,Tv=o(e=>Kt(of,e),"takePlayer"),ma=o(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(L,{name:"play",size:14}),"Play"]}),"PlayButton");function Iv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ce(Pt)===of,[d,p]=B(0),[u,m]=B(null),h=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};T(()=>()=>Zt(of),[]);
let b=F(c);T(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=B({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};T(()=>{let N=c;return N&&t.call(Xf,{store:n,batch:r.id,run:s.folder}).then(R=>({data:R?.
ok?R:{error:R?.error||"This game could not be played."}}),R=>({isError:!0,error:R})).then(R=>N&&y({attempt:d,...R})),()=>{N=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,k=Bn({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=o(()=>p(N=>N+1),"again"),E=F({heard:!1,wait:null});T(()=>{let N=E.current={heard:!1,wait:null},R=o(C=>{h.current&&C.source===h.current.contentWindow&&C.data?.cs===
_t.LISTENING&&(N.heard=!0)},"listen");return window.addEventListener("message",R),()=>{window.removeEventListener("message",R),clearTimeout(N.wait)}},[w]);let M=o(()=>{let N=E.current,R=o(()=>{N.heard||
m(w),N.heard=!1},"judge");clearTimeout(N.wait),N.heard?R():N.wait=setTimeout(R,uN)},"onLoad");return T(()=>{if(!w||k)return;let N=setTimeout(()=>m(w),pN);return()=>clearTimeout(N)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Dn,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ma,{onClick:v})]})}):a(On,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:M,player:A,ready:k,visible:!0})]})}o(Iv,"PlayView");var fN=[1,2,3,4,5];function td({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(tm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:fN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(td,"Stars");var Dv=o(e=>e.stopPropagation(),"keep"),mN={key:"time",down:!1};function hN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Sv(e,t,n)*100)}%`}})})]})}o(hN,"Measure");function gN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(L,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(gN,"Head");function bN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Dv,role:"cell",children:!i&&r.result?a(td,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Dv,role:"cell",children:r.game?.playable?a(ma,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(bN,"After");function Ov({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=mN,onSort:p,onRun:u,onPlay:m,refresh:h,reread:g}){let b=Wt.
find(w=>w.key===d.key),x=c?r:Ev(r,b,d.down),y=new Map(Wt.map(w=>[w.key,c?null:tf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(gN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,S)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Qc(w)?S+1:""}),a("span",{role:"cell",children:a(Hs,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ys,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Xc,{run:w})]}),...Wt.map(k=>a(hN,{metric:k,off:!c&&!Qc(w),run:w,runs:r,top:y.get(k.key)===w},k.key)),a(bN,{batch:n,label:s.get(w.folder),onPlay:m,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(Ov,"Board");var Gv="Other",Lv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],xN=o(e=>Lv.find(([,t])=>t.test(e))?.[0]??Gv,"kindOf"),yN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Fv(e){let t=Bv(e);return[...Lv.map(([n])=>n),Gv].map(n=>({name:n,tools:t.
filter(r=>xN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>yN(n.tools.map(i=>i.counts[s])))}))}o(Fv,"toolKinds");var wN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function vN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(L,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:wN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(vN,"kindRows");function zv({runs:e,labels:t,open:n=[],onOpen:r}){let s=Fv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>vN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(zv,"ToolTable");function kN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=Nv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Hs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(kN,"Verdicts");
function AN({batch:e,runs:t}){let n=Kv(t),r=e.effort?Or.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",$o(n.seconds)],["Cost",
fa(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(AN,"Asked");function jv({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:x,again:y}){let A=qt(
{call:t.call,store:n,reread:x}),w=ed({target:t,store:n,reread:x,onDeleted:m}),S=A.busy||w.busy,k=A.problem||w.problem,v=r.state==="running",E=un(v),{runs:M}=r,N=M.filter(P=>!["waiting","running"].includes(
P.state)).length,R=v?M.map(P=>Cv(P,E)):M,C=o(async()=>{await A.ask(rm,{batch:r.id}),b()},"stop"),O=o(async()=>{let P=await A.ask(Yf,{batch:r.id});P&&await In(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),_=o(async()=>{let P=await A.ask(Ra,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:K,model:D})=>({provider:K,model:D})),effort:r.effort,turns:r.turns});P?y.started(P.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Lt(
r)}),a("span",{className:"cs-bm-note",children:Un(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(N+1,M.length)}\
 of ${M.length}`:r.state}),v?a(j,{disabled:S,onClick:C,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:S,onClick:O,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:S,
onClick:o(()=>w.ask([r.id],Lt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:S||y.off,onClick:_,size:"sm",variant:"default",children:"Run again"})]})]}),a(AN,{batch:r,
runs:R})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(kN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Ov,{batch:r,catalog:i,labels:s,marks:l,onPlay:h,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:x,running:v,runs:R,sort:c.sort,store:n,target:t}),v?null:a(zv,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(jv,"BatchView");var SN="custom";function nd(e){let t=Ne({...Wa(Ue(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==SN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(nd,"useCatalog");var Wv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),qv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function EN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
Wv(l.map(c.of).filter(qv))])),rating:Wv(i.map(c=>c.rating).filter(qv))}})}o(EN,"modelRows");var CN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function $v({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ne({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call($f,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=pe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=pe(()=>EN(c??[]),[c]),p=pe(()=>Jc([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:Lt(h)}),a("span",{className:"cs-bm-note",children:Un(h)}),a("span",{className:"cs-bm-note",children:ef[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Wt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ys,{catalog:r,label:p.get(h.run.folder),marks:s,run:h.run},"name"),a("span",{className:"cs-bm-note",children:ef[h.kind]},"kind")]})}),a("td",{children:`${Et(h.finished)} of ${Et(
h.runs)}`}),...Wt.map(g=>a("td",{className:CN(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Xe,{quiet:!0,children:"Reading the batches…"},"wait")]}o($v,"CompareVie\
w");var Hv=o((e,t)=>e.map((n,r)=>a(tn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Yv({items:e,running:t}){let n=ir(e);return n.flatMap((r,s)=>{let i=Fi(r,null),l=t&&
s===n.length-1;return[...Hv(i.intro,`i${r.key}`),i.entries.length||l?a(qi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Hv(i.outro,`o${r.key}`)]})}o(Yv,"SimpleChat");var KN=6,NN=600,BN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,sf=o(e=>e<10?`${e.toFixed(1)} s`:$o(e),"stepSeconds");function RN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(RN,"sentCode");function MN(e){let t=Mn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(MN,"returnedCode");function PN(e){let t=e.split(BN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(PN,"colored");function Qv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=B(!1),c=e.split(`
`,KN).join(`
`).slice(0,NN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?PN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Qv,"Clamped");var Vv=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Jv=kr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=B(null),m=p??{args:t,returned:n},h=RN(e,m.args),g=pe(()=>typeof m.returned=="string"&&m.returned?MN(m.returned):null,
[m.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(bs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${sf(d)}`}):null,g?a("span",{children:`returned ${Yc(r??n.length)} characters`}):null]}),a(Vv,
{label:"Sent",children:h?a(Qv,{code:h,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Vv,{label:"Returned",children:a(Qv,{bad:l==="failed",code:g,more:b})}):null]})});var _N=[];function TN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Mo,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(No,{assets:_N,named:!0,tool:e}),a(Jv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(TN,"stepView");function IN(e){return a(Mo,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${sf(e.took)}`}):null]})},`call${e.number}`)}o(IN,"callView");function DN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>TN(s,n,r)):e.kind==="call"?IN(e):e.kind==="thought"||e.
kind==="assistant"?a(Mo,{at:e.at,since:n,children:a(tc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(DN,"itemView");function Xv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>DN(s,i,n,r))})})}o(Xv,"TechnicalChat");var ON=2e3,GN=200,LN=32e3,FN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function zN(e){let{message:t,notLoaded:n}=we(e);return n||e?.code===4007||FN.test(t.trim())}o(zN,"ref\
used");function jN(e,t,n){let[r,s]=B([]),[i,l]=B(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,T(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,m=null,h=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:GN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),h=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(zN(x)){l(!0);return}h+=1}!u&&(n||!b)&&(m=setTimeout(g,Math.min(ON*2**h,LN)))},"pull");return g(),()=>{u=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}o(jN,"useChatRows");var Zv=[["s\
imple","Simple"],["technical","Technical"]],UN=Zv.map(([e])=>e);function e1({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=jN(e,t,n),d=pe(()=>nr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,m]=B("simple"),h=F(null),g=F(!0);return fe(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Zv.map(([b,x],y)=>a("button",{...Di(UN,u,y,m,!1),"aria-checked":b===u,onClick:o(
()=>m(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Yv,{items:d,running:n}):a(Xv,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(e1,"LiveChat");async function WN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(kd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(WN,"readStored");function t1({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=pe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ne({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>WN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=pe(()=>c?nr(c.messages,!1,null,!0,!0):null,[c]),p=De(async u=>{let m=await s.current(kd,{...i,call:u.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:pn(u.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:h.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(t1,"useStoredChat");function qN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(qN,"clockAt");var $N=o(e=>Dt({name:e})[1],"words");function n1({target:e,store:t,batch:n,run:r}){let s=Ne({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(im,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(n1,"useTimeline");function r1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:qN(t.at)}),a("span",{children:$N(t.tool)}),t.calls>1?a("small",{children:`×${Et(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Et(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Et(e.more)} more`}):null]}):null}o(r1,"Timeline");var HN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],o1=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Et(n)]),"byUse"),Ho=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function af({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(af,"List");function YN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Ho,{label:"Time",value:$o(t)}),a(Ho,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:fa(e.cost?.usd)}),a(Ho,{label:"Model calls",value:Et(e.calls)}),a(Ho,{label:"Tool calls",value:Et(e.tool_calls)}),a(Ho,{bad:e.tool_errors>0,label:"Mistakes",value:Et(e.tool_errors)}),a(Ho,
{label:"Builds",value:Et(e.builds)}),e.kind?a(Ho,{label:"Made with",value:Sp[e.kind]}):null]})}o(YN,"Facts");function s1({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let m=Ue(),h=qt({call:e.call,store:t,reread:u}),g=n1({target:e,store:t,batch:n.id,run:r}),b=t1({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,w=un(y),S=o(
async()=>{await h.ask(Qf,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),p())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=o1(A?.tools),
E=o1(g?.errors),M=a(r1,{data:g}),N=[r.game?.playable?a(ma,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:o(()=>Pn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Lt(n)} · ${Un(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Hs,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Ys,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Xc,{run:r}),x?a(td,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),N.length?a("div",{className:"cs-bm-bar",children:N}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(YN,{numbers:A,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(e1,{
fallback:M,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):M,f("aside",{className:"cs-bm-side",children:[A?a(af,{label:"Tokens",rows:HN.map(([R,C])=>[R,Yc(A.tokens?.[C])])}):
null,v.length?a(af,{label:"Tools",rows:v}):null,E.length?a(af,{label:"Mistakes",rows:E}):null]})]})]})}o(s1,"RunView");var QN=600,VN=new Set(["STORE_CHANGED","FLAG_OFF"]),ha={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},i1=o(e=>Object.keys(ha).find(t=>ha[t].fields.includes(e)),"groupOf"),JN={prompt:null,text:"",models:[],
effort:"high"},lf=new Map;function XN(e,t){let n=new Set,r=new Set,s={...JN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,m=!1,h=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let E=JSON.stringify(s.models);for(let[M,{fields:N}]of Object.entries(ha))r.has(M)||(s={...s,...Object.fromEntries(N.filter(R=>R in v).
map(R=>[R,v[R]]))});g+=JSON.stringify(s.models)===E?0:1},"refresh");async function S(){if(u){m=!0;return}if(p||!c||!r.size)return;let v=[...r],E=Object.fromEntries(v.flatMap(R=>ha[R].fields.map(C=>[C,
s[C]]))),M=[];r.clear(),u=!0,m=!1;try{let R=await c(sm,{store:e,...E});if(R?.ok){i=null,M=v.filter(O=>!ha[O].kept(R.setup,E));let C=g;w(Object.fromEntries(Object.entries(R.setup).filter(([O])=>!v.includes(
i1(O))))),b=g===C?b:Date.now()}else M=v,VN.has(R?.code)?(p=!0,d()):i=R?.error||"The benchmark could not be saved.";A()}catch{M=v}finally{u=!1,x=Date.now()}let N=r.size>0||m;M.forEach(R=>r.add(R)),N&&S()}
o(S,"send");let k=o(()=>{clearTimeout(y),y=setTimeout(()=>{S()},QN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(E=>r.add(i1(E))),s={...s,...v},A(),k()},"change"),choices:o(()=>h,"choices"),flush:o(()=>{clearTimeout(y),S()},"flush"),reach:o((v,E)=>{c=v,d=E},"reach"),answered:o((v,E)=>{p=!1,!u&&E>x&&(w(v),
A()),r.size&&k()},"answered")}}o(XN,"makeDraft");function a1(e,t){let n=JSON.stringify([e,t.store]);return lf.has(n)||lf.set(n,XN(t.store,t.setup)),lf.get(n)}o(a1,"draftFor");function ga({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
L,{name:"check",size:13}):null},"tick"),r]})}o(ga,"MenuChoice");var cf="[role^=menuitem]";function rd(){let[e,t]=B(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return T(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(cf))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(rd,"usePop");var od=o(e=>e.target.matches(cf)?Ml(e,e.currentTarget,cf):null,"menuKeys");function l1({effort:e,onChange:t}){let n=rd(),r=Or.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(L,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:od,role:"menu",children:Or.map(([i,l])=>a(ga,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(l1,"EffortMenu");function c1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Nl(e),d=F(null),{providers:p}=t,u=pe(()=>Fr(p),[p]),m=pe(()=>new Set(n.map(g=>zr(g.provider,g.model))),[n]),h=Bl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Rl,{browse:h,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Ii(()=>{}):null,onStar:c,picked:o(g=>m.has(zr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(c1,"ModelPanel");var ZN=80;function sd({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:m}){let h=rd(),[g,b]=B(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;T(()=>{h.open||(b(null),m())},[h.open]);let w=o(async M=>{let N=h.opening(),R=await M;N()?R&&h.close():m()},"answered"),S=o((M,N)=>{w(p(M,N))},"save"),k=o(M=>{h.close(),d(M)},"\
choose"),v=o((M,N,R)=>f("button",{disabled:N,onClick:R,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),E=g===null?[n?v("Save changes",A||!r||!s,()=>S(
n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:ZN,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!A&&S(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(j,{disabled:A||!g.trim(),onClick:o(()=>S(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(L,{name:"chevron-down",size:12})]}),h.open?f("div",{className:"cs-bm-menu",onKeyDown:od,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(M=>a(ga,{disabled:A,on:M.id===n?.id,onClick:o(()=>k(M.id),"onClick"),children:M.name},M.id)),a(ga,{disabled:A,on:!n,onClick:o(()=>k(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(sd,"SavedMenu");var d1=24,eB=6,u1=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(L,{name:"warning",size:12})}),"NotAvailable"),p1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function tB({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=dt(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(u1,{}):a(en,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(L,{name:"close",size:11})})]})}o(tB,"ModelChip");function f1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,m=qt({call:l,store:n.store,reread:c}),[h,g]=B(!1),b=F(null),[x,y]=B(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(C=>x?C.id===x.id:p1(C.models,
u))??null:null;T(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let S=pe(()=>Fr(i.providers),[i.providers]),k=o(C=>{let O=u.filter(_=>_.provider!==C.provider||_.model!==C.model);(O.length<u.length||u.length<
d1)&&(y({id:w?.id??null}),r.change({models:O.length<u.length?O:[...u,C]}))},"toggle"),v=o(async(C,O)=>{let _=await m.ask(Jf,{id:O,name:C,models:u});return _&&(d({lineups:_.lineups}),y({id:_.lineup})),
!!_},"save"),E=o(async()=>{let C=await m.ask(Vf,{id:w.id});return C&&(d({lineups:C.lineups}),y({id:null})),!!C},"remove"),M=o(C=>{let O=p.find(_=>_.id===C);y({id:O?.id??null}),O&&r.change({models:O.models})},
"choose"),N=o(C=>S.get(C.provider)??C.provider.slice(0,1).toUpperCase(),"mark"),R=o(C=>`${C.provider}:${C.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,eB).map(C=>a("i",{children:a(en,{className:"cs-bm-chip-mark",letters:N(C),slug:C.
provider})},R(C)))},"marks"):null,u.every(i.available)?null:a(u1,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(L,{name:"chevron-down",
size:12},"more")]},"pill"),a(ht,{open:h,onOpenChange:g,children:h?f(gt,{className:"cs-bm-sheet",onCloseAutoFocus:o(C=>{C.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(at,{children:a(lt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(sd,{busy:m.busy,changed:w?!p1(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:M,onClosed:m.forget,onDelete:E,onSave:v,
problem:m.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(C=>a(tB,{mark:N(C),missing:!i.available(C),onRemove:o(()=>k(C),"onRemove"),pair:C,provider:i.providers.find(O=>O.slug===C.provider)},R(C)))}),a(
c1,{catalog:i,ctx:e,full:u.length>=d1,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(f1,"ModelsBox");var nB=8e3;function m1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(h=>h.id===n.prompt)??null,p=o(async(h,g)=>{let b=t.choices(),x=await c.
ask(em,{id:g,name:h,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:h}=d,g=await c.ask(Zf,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=o(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(sd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:nB,onChange:o(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(m1,"PromptBox");function h1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ra,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(L,{name:"play",size:13}),"Run"]})}o(h1,"RunBox");function g1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=a1(t.key,n),c=ce(l),d=nd(t),p=qt({call:t.call,reread:r,store:n.store});return T(()=>l.reach(t.call,r)),T(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),T(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(m1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
f1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(l1,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(h1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(g1,"Setup");function b1(){let e=_e(),t=xt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new Cn;if(_e()!==e)throw new Error(
"The connection changed.");return n?G.requestProfile(n,s,i):G.request(s,i)},"call")}}o(b1,"benchmarkTarget");var x1=2e3,id="plugin.hermretro.benchmark";function y1({target:e,store:t,open:n}){let r=Ne({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(om,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?x1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ne({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(nm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?x1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");T(()=>typeof G.
onEvent=="function"?G.onEvent(id,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return T(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(y1,"useWatch");var rB=o(()=>$n().replaceAll("-","").slice(0,16),"requestId");function oB({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=B(void 0),[d,p]=B(null),[u,m]=B(null),[h,g]=B(!1),[b,x]=B({}),y=F(
null),[A]=B(()=>Date.now()),w=nd(t),S=pe(()=>Fr(w.providers),[w.providers]),{history:k,batch:v,refresh:E}=y1({target:t,store:n.store,open:l?.batch??null}),M=k.data?.ok?k.data.batches:null,N=M?.find(q=>q.
state==="running")??null,R=!!M&&k.dataUpdatedAt>=A;T(()=>{l===void 0&&R&&c(N?{batch:N.id}:null)},[l,R,N]);let C=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,O=C&&l.run?C.runs.find(q=>q.folder===
l.run):null,_={catalog:w,marks:S,store:n.store,target:t},P=o(q=>(y.current?.asked!==q&&(y.current={asked:q,request:rB()}),y.current.request),"requestFor"),K=o(q=>{y.current=null,E(),c({batch:q.id})},"\
started"),D=o(q=>{c(null),m(q)},"compare"),I=o(q=>{c(U=>U&&q.includes(U.batch)?null:U),p(U=>U&&q.includes(U.batch)?null:U),m(U=>U?.some(ae=>q.includes(ae))?null:U)},"close"),z=o(q=>{E(),I(q)},"left");
T(()=>typeof G.onEvent=="function"?G.onEvent(id,q=>q?.payload?.deleted&&I(q.payload.batches??[q.payload.batch])):void 0,[]),T(()=>{M&&!M.length&&g(!1)},[M]);let H=pe(()=>Jc(C?.runs??[],w),[C,w]),X=h?"\
All batches":"Benchmark",Y=d&&C?.id===d.batch?C.runs.find(q=>q.folder===d.run):null,Q=o(q=>{Tv(()=>p(null)),p({batch:C.id,run:q})},"onPlay");if(Y)return a(Iv,{..._,back:O?H.get(O.folder):Lt(C),batch:C,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:Y},`play ${Y.folder}`);if(O)return a(s1,{..._,batch:C,label:H.get(O.folder),onBack:o(()=>c({batch:C.id}),"onBack"),onPlay:Q,refresh:E,reread:r,run:O},"run");
if(C)return a(jv,{..._,again:{off:!!N,requestFor:P,started:K},arranged:b.batch===C.id?b:{},back:X,batch:C,ctx:e.ctx,labels:H,onArrange:o(q=>x(U=>({...U.batch===C.id?U:{},...q,batch:C.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:Q,onRun:o(q=>c({batch:C.id,run:q}),"onRun"),refresh:E,reread:r},"batch");if(u&&!l)return a($v,{..._,ids:u,onBack:o(()=>m(null),"onBack")},"compare");if(l){
let q=v.data?.error||v.error?.message;return q?[a("div",{className:"cs-bm-top",children:a(j,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${X}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:q},"note")]:[i,a(Xe,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&M?.length?a(Mv,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:D,onDeleted:z,onOpen:o(
q=>c({batch:q}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Ar,{id:"platformer"},"level"),i,a(g1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:R,
running:!!N,requestFor:P,started:K,refresh:E}},"setup"),M?.length?a(_v,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o(q=>c({batch:q}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(oB,"Views");var df=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function w1({shell:e}){let t=Ue(),n=b1(),r=[$,"benchmark",n.key],s=Ne({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Wf),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(T(()=>typeof G.onEvent=="function"?G.onEvent(id,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return df(a(oB,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?df([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):df([i,a(Xe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(w1,"Benchmark");var v1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var k1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var A1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var sB="96px",iB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",aB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",S1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var E1={id:"benchmark",label:"Benchmark",Page:w1,pad:"flush",css:[v1,S1,k1,A1],flag:"benchmark"};var pf=[N0,yw,Av,E1];var C1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),K1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var lB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),cB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),N1=/^[a-z][a-z0-9-]*$/,dB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Qs=o(e=>typeof e=="function","isFunction");function pB(e,t=C1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!N1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Qs(l.Page)&&p.length>
0&&p.every(h=>h?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...B1(l,d,
lB,n,t,u).map(h=>({...h,owner:l.id}))),!Qs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of p){let g=`${d} (tab ${h?.id})`;(!N1.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Qs(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...B1(h??{},g,cB,n,t,u||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!dB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Qs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Qs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(pB,"pageProblems");function B1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Qs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(B1,"describe");function uB(e,{events:t,slots:n}){let r=pB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(uB,"wirePages");var uf=uB(pf,{events:oi,slots:Qd});mv(pf);var R1=uf.pages,ff=o(e=>R1.find(t=>t.id===e)??null,"pageById");function M1(e,t=R1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(M1,"visiblePages");var fB=En();function P1(e){let t=fB(e);for(let n of uf.
registers)n(e);for(let{name:n,fn:r}of uf.listeners)t.add(oi.on(n,s=>{t.active()&&r(s,e)}))}o(P1,"startPages");var ad=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Yo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],mB=["games","benchmark"],ld=Object.fromEntries(Yo.map(e=>[e.id,mB.includes(e.id)?"keep":"delete"])),bf=o(
e=>Yo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function xa(e){return e?.route?.connectionId||G.activeConnectionId?.()||"local"}o(xa,"connectionOf");function xf(){try{return G.
state.profile?.get?.()??null}catch{return null}}o(xf,"appProfile");var ba="resetDone",hf=["history","logs","games","benchmark","chats","settings","toolchain"],hB=6e5,gf=o(e=>Yo.find(t=>t.id===e)?.label??
e,"label");function _1(e,t={},n=Yo){let r={...e},s={};for(let{id:c}of Yo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(_1,"settleChoices");function yf(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...hf.filter(t).map(n=>({id:n,label:gf(n)})),...t("profile")?[{id:"profile",label:gf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(yf,"resetSteps");
async function gB(e,t){if(typeof G.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await G.deleteProfile(e.route??Me),Nm(
t,e.route)}o(gB,"deleteStudioProfile");async function mf(e,t,n={}){let r=await nn(e,Am,{part:t,...n},hB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${gf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(mf,"backendPart");function T1(e){let t=We(e,ba);return t&&typeof t=="object"?t:null}o(T1,"pendingReset");function wf(e){ve(
e,ba,null)}o(wf,"forgetReset");function bB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===xa(t)}o(bB,"sameInstall");async function I1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=_e(),m=yf(t),h=new Set,g=o(()=>bf(d).filter(y=>!h.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of m.entries()){p(y);try{if(A.id!=="update"&&!h.has("profile")){let w=await yn(i);if(w.length)throw new Error(zs(w,"reset hermretro"))}if(A.
id==="stop")await mf(s,"stop",{parts:m.map(w=>w.id).filter(w=>hf.includes(w))});else if(hf.includes(A.id))b.deleted+=await mf(s,A.id);else if(A.id==="profile")await gB(i,u),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Me&&(b.ambient="default"),l&&await mf(l,"links");else if(l){let w=We(e,xn);if(w&&!bB(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let S=o(k=>ve(e,xn,{at:Date.now(),error:k,connectionId:xa(l),profile:l.profile}),"mark");ve(e,ba,b),b.update=await cc({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>yn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>S(null),"installed"),refused:o(()=>ve(e,xn,null),"refused"),remember:o(k=>{ve(e,xn,null),ve(e,Xr,{...k,
from:c}),ve(e,ba,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&S(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(h.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(h.add(A.id),b.kept=g())}return b.update&&ve(e,ba,b),b}o(I1,"runReset");var vf=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],O1="reset",cd=o(e=>e.typed.trim().toLowerCase()===O1,"typedReset");function xB(e,t){let n=t[e]??{},r=n.bytes>0?At(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(xB,"detail");function yB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[xB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(If,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:vf,sizing:"equal",value:e.choices[n]})})]},n))})}o(yB,"Choose");function D1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Yo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?At(r[i].bytes):
"")})]},i))})]})}o(D1,"Column");function wB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(D1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(D1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:O1})]}),a(Ca,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(wB,"Confirm");function vB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(L,{name:"check",size:13}):n===e.step?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(vB,"Steps");function kB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(kB,"versionLine");function AB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",At(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",kB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(AB,"Done");function SB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(L,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(yB,{reset:e});case"confirm":return a(wB,{reset:e});case"running":return a(vB,{
reset:e});default:return a(AB,{reset:e})}}o(SB,"body");function EB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!cd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(EB,"footer");var CB={running:"Resetting hermretro",done:"hermretro is reset"};function dd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ht,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(gt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(at,{children:a(
lt,{children:n?"The reset stopped":CB[e.phase]??"Factory reset hermretro"})}),SB(e),a(Ft,{className:"cs-rst-foot",children:EB(e)})]})})}o(dd,"ResetDialog");var KB="No studio profile",NB="Not made by hermretro";async function kf(e,t){let r=(typeof G.profileRoutes=="function"?await G.profileRoutes()??[]:[]).find(s=>et(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(kf,"profileOn");async function G1(e,t,n=[]){let s=(typeof G.profileRoutes=="function"?await G.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(et),
i=[...new Set([Me,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await kf(l,e);if(c)try{let d=await nn(c,Rt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(G1,"\
statusOn");async function L1(e){let t;try{t=await nn(e,Sd,{},12e4)}catch(n){throw we(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(L1,"readPlan");async function BB(){let e=xa({route:null}),t=xf(),n=await G1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Me?s:await kf(Me,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await L1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await G1(e,t,[Me]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await L1(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await kf(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await nn(g,Sd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?NB:KB,y=!!m?.linked||m?.profile===
Me;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof G.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(BB,"readContext");
function pd(e){let t=Ue(),[n,r]=B(()=>{let A=T1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=B(ld),[l,c]=B(!1),[d,p]=B(""),u=n.context??null,m=bf(u?.parts),h=_1(s,u?.locked,m);T(()=>{
if(n.phase!=="loading")return;let A=!0;return BB().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";T(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&nn(A,Rt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(S=>({...S,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=yf(h.choices);r(S=>({...S,phase:"running",steps:A,step:0})),ln(!0);let w;try{w=await I1({ctx:e,choices:h.choices,...u,onStep:o(S=>r(k=>({...k,step:S})),"onStep")})}finally{ln(!1),h.choices.toolchain===
"delete"&&t.resetQueries({queryKey:go})}r(S=>({...S,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(wf(e),i(ld),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&xa({route:null})!==A||w&&xf()!==w)throw new Error("Hermes is on another connection now.");await G.restartGateway()!==!1&&(wf(e),await lc())}catch(A){
G.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:p,
choose:o((A,w)=>{p(""),i(S=>({...S,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(ld).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof G.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(pd,"useReset");function F1({ctx:e}){let t=pd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:ad}),a(Cu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Rf,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(dd,{reset:t})]})}o(F1,"SettingsPage");var z1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var j1={hermes:z1};var W1="background",ud=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],U1=be(null);function RB(e){let t=We(e,W1);return ud.some(n=>n.id===t)?t:ud[0].id}o(RB,"storedLook");function fd(e){
let t=ce(U1)??RB(e),n=De(r=>{e.storage.set(W1,r),U1.set(r)},[]);return[t,n]}o(fd,"useLook");var md=new Map(zc.map(e=>[e.id,e]));function MB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(h=>h.matches?.(l)||h.querySelector?.(l),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{m.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(MB,"browserEnv");function q1({background:e,shown:t}){let n=F(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:MB(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(q1,"BackgroundSlot");var PB=1230;function $1({id:e}){let t=F(null),[n,r]=B(0);return fe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/PB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(q1,{background:md.get(e),shown:!0})})})}o($1,"BackgroundPreview");function H1({ctx:e}){let[t]=fd(e),[n,r]=B(jd),s=t==="blank"?null:n,[i,l]=B([]);fe(()=>{
let d=o(()=>r(jd()),"update");return d(),rh(d)},[]),s&&!md.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&md.has(s)&&!i.includes(s)?[...i,s]:i;
return fe(()=>{c!==i&&l(c)}),c.map(d=>a(q1,{background:md.get(d),shown:d===s},d))}o(H1,"BackgroundLayer");function Y1({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(L,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(Y1,"SettingsButton");var Q1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function V1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Q1[n]??Q1.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(L,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(V1,"UpdateChip");function Af({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,p=F(null);return T(()=>{let u=p.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=p.current?.getBoundingClientRect();u&&u.left<m.left?p.current.scrollLeft-=m.left-u.left:u&&u.right>m.right&&(p.current.scrollLeft+=u.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:o(
u=>{s?.menu&&!u.target.closest(".cs-opt, .cs-opt-gear")&&(u.stopPropagation(),s.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ct,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(L,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:m,Badge:h})=>f("button",{"aria-current":d===u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},u))}),f("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f(
"span",{children:[a(L,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(V1,{update:c}):null,!i&&a(Y1,{onToggle:s.toggle,open:!!s.menu})]}),s?.menu]})}
o(Af,"StudioNav");function J1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(L,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Xe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Xe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(St,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:we(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=we(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(St,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:o(()=>G.navigate(Zo),"onClic\
k"),size:"sm",variant:"default",children:[a(L,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Tb,{command:Lf})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(J1,"NotRunning");var _B=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ya({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(ya,"row");function vt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ya({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(vt,"choiceR\
ow");function wa({on:e,set:t,...n}){return vt({...n,choices:_B,current:e,choose:t})}o(wa,"toggleRow");function ot({run:e,...t}){return{...ya(t),open:e??null}}o(ot,"actionRow");function co({screen:e,...t}){
return{...ya(t),screen:e}}o(co,"screenRow");function vn(e){return ya(e)}o(vn,"infoRow");function Vs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?vt(
{...c,choices:s,current:i,choose:l}):{};return{...ya(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Vs,"itemRow");function kn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Ue(),d=i?.[t],p=o(async u=>{let m=await Te(vm,{key:t,value:u}).catch(h=>({ok:!1,error:Je(h,"change this sett\
ing")}));if(!m?.ok){G.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:Nn})},"set");return r?
wa({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?vn({id:t,label:n,gap:s}):wa({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(kn,"useHermesSetting");function TB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(TB,"shown");function IB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Gs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(IB,"action");function DB({studio:e}){let t=kn({studio:e,setting:"hardware_enabled",label:Ls.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>ot({id:s.id,label:Ls[s.id],...TB(s),run:IB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(DB,"useSetupRows");var X1={
title:"Set up",useRows:DB};function OB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[kn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),co({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:X1})]}}o(OB,"useChromaticRows");var Z1={id:"chromatic",label:"Chromatic",useRows:OB};function GB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Kl(e),l=r.flatMap(c=>c.models.map(d=>Vs({id:`${c.slug}:${d}`,label:Ks(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(GB,"useModelRows");var ek={title:"Model",useRows:GB};var LB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function FB(e){let t=Gr(e)?[]:Lr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Cs("")},...t]}o(FB,"efforts");function zB({ctx:e,studio:t}){
let[n,r]=uh(),s=Kl(e),i=kn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[vt({id:"start",label:"Start with",choices:LB,current:n,choose:r}),co({id:"mod\
el",label:"Model",value:s.pick.model?Ks(s.pick.model):"",screen:ek}),s.effortOpen?vt({id:"effort",label:"Effort",choices:FB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):vn({id:"effor\
t",label:"Effort"}),s.fastOffered&&wa({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(zB,"useGameRows");var tk={id:"game",label:"Game",useRows:zB};function jB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[kn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),kn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(jB,"useLabsRows");var nk={id:"labs",label:"Labs",useRows:jB};function UB({ctx:e}){let[t,n]=fd(e);return{rows:[vt({id:"background",label:"Background",choices:ud,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a($1,{id:t},t)})}}o(UB,"useLookRows");var rk={id:"look",label:"Look",useRows:UB};var WB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],qB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],$B=Qr.map(e=>({id:e,label:Ql(e)}));async function HB(e){let t=await yt(Sm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){G.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await In(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(HB,"openSkinsFolder");function YB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(YB,"SkinArt");function QB({ctx:e,studio:t}){let[n,r]=Vl(e),s=Ne({queryKey:[$,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(sn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=_r(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[vt({id:"view",label:"View",choices:WB,current:n.view,choose:o(d=>r({view:d}),"choose")}),vt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),vt({id:"scale",label:"Scale",choices:$B,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),vt({id:"panel",label:"Playtest panel",choices:qB,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),ot({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{HB(e)},"run")})],beside:a(YB,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(QB,"usePlayerRows");var ok={id:"player",label:"Player",useRows:QB};function Sf(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}o(Sf,"containTab");function Js({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=F(null);T(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=o(d=>{d.key==="Escape"&&t(),Sf(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Js,"Opt\
ionsDialog");function sk({request:e,ready:t}){let[n,r]=B("");return T(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(sk,"useImageProvider");function Xs(e){T(()=>{e&&G.notify({kind:"error",message:e})},[e])}o(Xs,"useNotifyError");var hd=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function VB(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>G.navigate(Na),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(rn(t))return ot({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=hd.find(d=>d.id===n.routes[t.id])??hd[0];return Vs(
{...l,value:c.label,verb:c.label,choose:c===hd[0]?s:i,choices:hd,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?ot({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?ot({...l,value:"Sign in",run:i}):ot(l)}o(VB,"otherRow");function JB({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:bc(l)}));return[vn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),vt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(JB,"chosenRows");function XB({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Js,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(gc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(XB,"KeyDialog");function ZB(){let e=eo({checks:!1}),[t,n]=B({}),r=F(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=xc(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(u=>u.id===l.adding),d={routes:t,route:o((u,m)=>n(h=>({...h,[u]:m})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(Xs(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?ot({id:"refresh",label:"Refresh",run:l.busy?null:i?l.reload:e.refresh}):vn({id:"finding",label:"Finding image providers…"})]};let p=l.others.sort((u,m)=>Number(rn(m))-Number(
rn(u)));return{rows:[...JB(l),...p.map((u,m)=>VB(l,u,{...d,gap:m===0&&!!l.chosen}))],dialog:c&&r.current&&a(XB,{image:l,held:r.current,row:c})}}o(ZB,"useImagesRows");var ik={title:"Images",useRows:ZB};function e2(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Vs({id:t.provider,label:t.label,value:r?`Added · ${mu(n)}`:mu(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(e2,"providerRow");function t2(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return vt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(t2,"\
modelRow");function n2(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&ot({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),ot({id:"import",label:Us(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&ot({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(n2,"act\
ionRows");function r2({ctx:e,back:t}){let n=eo({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=uc({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return Xs(n.error||i.error),i.inventory?{rows:[],below:f("div",{children:[a("style",{children:To}),a(mc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>e2(i,l)),
i.opts.length>0&&t2(i),...n2(i)]}:{rows:[n.error||i.error?ot({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):vn({id:"finding",label:"Finding providers…"})]}}o(r2,"useProvidersRo\
ws");var ak={title:"Providers",useRows:r2};var o2=["loading","choose","confirm"];function s2({reset:e}){let t=o(()=>cd(e)&&e.run(),"go");return a(Js,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!cd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(s2,"TypeReset");
function i2({studio:e,back:t}){let{reset:n}=e,r=F(n),s=F(!1);return r.current=n,T(()=>(n.phase==="closed"&&n.open(),()=>o2.includes(r.current.phase)&&r.current.close()),[]),T(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>vt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:vf,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),ot({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),ot({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(s2,{reset:n})}}o(i2,"useResetRows");var lk={title:"Reset",useRows:i2};function a2({removal:e}){return a(Js,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Su})})}o(a2,"RemoveDialog");function l2({studio:e}){let t=eo({checks:!1}),n=F(null),r=Eu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=sk({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,m)=>()=>!t.busy&&void t.act(()=>t.request(u,{},m)),"run");return Xs(
t.error),{rows:[kn({studio:e,setting:"auto_update",label:"Auto update"}),vn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&co({id:"providers",label:"Model providers",gap:!0,screen:ak}),
l&&co({id:"images",label:"Image generation",value:c,screen:ik}),ot({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Jr(s)&&ot({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&ot({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),co({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:lk})],dialog:r.state==="confirm"&&a(a2,{removal:r})}}o(l2,"useStudioRows");var ck={id:"studio",label:"Studio",
useRows:l2};var dk=[tk,ok,rk,Z1,ck,nk];var c2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function uk(e,t=!1,n=!1){return c2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(uk,"footHints");function d2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(d2,"Value");var pk=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function fk({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=F(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:pk(["Enter"," "]),onKeyUp:c===
t?void 0:pk([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(d2,{row:l})]},l.id)])})}o(fk,"OptionRows");var gd=-1;function p2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(p2,"nextTab");function u2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:w,start:S=0}=e.useRows({ctx:t,studio:n,back:u}),k=x.filter(Boolean).map((C,O)=>{let _=C.screen?()=>m(C.screen):C.open,P=C.change&&
(K=>{M(O),C.change(K)});return{...C,change:P,open:_&&(()=>{M(O),_(),h()})}}),v=p?s:s==null?S:Math.max(0,k.findIndex(C=>C.id===s)),E=k[v],M=o(C=>{i(p?C:k[C]?.id),c(!0)},"point"),N=o(C=>Math.max(p?gd:0,
Math.min(k.length-1,v+C)),"next"),R=o(C=>N(C)!==v&&M(N(C)),"move");return d.current=(C,O)=>{if(C==="Escape")u();else if(l)if(C==="ArrowUp")R(-1);else if(C==="ArrowDown")R(1);else if(C==="ArrowLeft"||C===
"ArrowRight"){let _=C==="ArrowLeft"?-1:1;v===gd?p(_):E?.change?.(_)}else if(C==="Enter"&&O)(E?.pick??E?.open)?.();else return!1;else return C==="ArrowUp"||C==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(fk,{at:l?v:null,onHover:o((C,O)=>{M(C),g(O)},"onHover"),onLeave:o(
C=>{c(!1),b(C)},"onLeave"),onPoint:M,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:uk(k,!!p,!l).map(([C,O])=>f("span",{children:[a("kbd",{children:C}),
O]},O))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(C=>C.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(u2,"OptionsBody");function f2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(f2,"Title");function mk({ctx:e,studio:t,
onClose:n,tabs:r=dk}){let[s,i]=B(r[0].id),[l,c]=B(0),[{screens:d,lit:p},u]=B({screens:[],lit:!1}),m=F(null),h=F(null),g=F(!1),b=F(!1),x=F(null),y=r.find(N=>N.id===s),A=d.at(-1);T(()=>{let N=m.current,
R=N.ownerDocument,C=R.activeElement,O=new R.defaultView.MutationObserver(()=>{let _=R.activeElement;(_===R.body||N.contains(_)&&_.matches(":disabled"))&&(N.querySelector(".cs-opt-dlg-box")??N).focus({
preventScroll:!0})});return O.observe(N,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{O.disconnect(),C?.focus?.({preventScroll:!0})}},[]),T(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let w=o((N,R)=>{i(N),c(R),S(!1),m.current?.focus?.({preventScroll:!0})},"pick"),S=o(N=>u(R=>({...R,lit:N})),"setLit"),k=o(N=>u(R=>({...R,screens:N(R.screens)})),"setScreens"),v=o(N=>{let R=!g.
current;u(C=>{let O=N(C.screens);return O===C.screens?C:{screens:O,lit:R}})},"turn"),E=A?{at:A.at,onBack:o(()=>v(N=>N.at(-1)?.key===A.key?N.slice(0,-1):N),"onBack"),setAt:o(N=>k(R=>[...R.slice(0,-1),{
...R.at(-1),at:N}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(N=>w(p2(r,s,N),gd),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:o(N=>{N.target===N.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(N=>{g.current=N.detail>0},"onClickCapture"),onFocus:o(N=>{x.current=b.current?N.target:null},"onFocus"),onKeyDown:o(N=>{N.stopPropagation(),
g.current=!1,b.current=!1,!(N.metaKey||N.ctrlKey||N.altKey||N.shiftKey)&&h.current?.(N.key,N.target===N.currentTarget)&&(S(!0),N.preventDefault(),N.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:o(N=>{N.target.closest(".cs-opt-dlg-slot")||Sf(N,N.currentTarget)},"onKeyDownCapture"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(f2,{screens:d}),a(u2,{...E,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&l===gd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(N=>a("button",
{"aria-selected":N.id===s,onClick:o(()=>w(N.id,0),"onClick"),role:"tab",type:"button",children:N.label},N.id))}),ctx:e,keys:h,lit:p,onHover:o(N=>{let R=m.current?.querySelector("button:focus");R&&!N.contains(
R)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:o(N=>{let R=N.ownerDocument.activeElement;R===x.current&&N.contains(R)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:o(N=>v(R=>[...R,{...N,at:null,key:Symbol(N.title)}]),"onOpen"),setLit:S,studio:t},A?d.map(N=>N.title).join("/"):s)]})})}o(mk,"OptionsMenu");function m2(e,t){let n=We(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(m2,"storedTab");function h2({page:e,shell:t}){let[n,r]=B(()=>m2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),ve(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(h2,"TabbedPage");function Ef({page:e,shell:t}){return Array.isArray(e.tabs)?a(h2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Ef,"PageView");var g2=be(null),xd="emulatorGame";function hk(e){let t=We(e,xd);return typeof t=="string"&&t?t:null}o(hk,"pickedGame");function gk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=F(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(gk,"useMountedGame");function va(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(va,"playerBackend");var bd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function bk({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Ue(),l=F(null),c=F(!1),d=F(null),p=_e(),u=bt().selection,m=va(p,u),h=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&Kn(p,m.route,h),x=g||e==="checking",y=l.current,A=y&&Kn(y.owner,y.route,y.revision),
w=A&&y.key===m.key,S=w||A&&y.owner===p&&y.connection===m.connection&&!!y.route!=!!m.route,k=A&&(x&&y.owner===p||(u?.route?w:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
v=b?{...m,owner:p,revision:h,frameKey:S?y.frameKey:JSON.stringify([m.key,h]),token:w?y.token:{}}:(x||e==="failed")&&k?y:null,E=b;fe(()=>(l.current=v,c.current=E,()=>{c.current=!1}),[v,E]);let M=ce(Pt),
N=M==="page",R=F(null),C=ce(s?.mountedGame??g2),O=!E&&!!(v&&N&&R.current),_=!E&&!!(v&&r==="build"&&s&&(C||d.current===s));fe(()=>{d.current=_?s:null},[_,s]);let P=o(()=>!!(v&&p===_e()&&l.current?.token===
v.token&&Kn(v.owner,v.route,v.revision)),"stillCurrent"),K=o(()=>va(p,bt().selection).key===v.key,"onServingBackend"),D=o(()=>c.current&&P()&&t()&&K(),"canUseBackend"),I=o(()=>{if(!P()||!bd(v,l.current))
return!1;let X=G.state.focusedSessionId.get()??null,Y=i.getQueryData([...Nn,X,p.profile,p.connectionId]);return Y?.routeVisit!==p.stamp||bd(v,va(p,Y.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:N,frameRef:R,buildFrame:C,retainingEmulator:O,retainingBuild:_,canUseBackend:D,actionsReady:E,canMovePlayer:o(()=>I()&&bd(v,va(p,bt().selection)),"canMovePlayer"),readMetadata:o((X,Y)=>pi(X,I,
()=>Y((Q,q)=>{let U=va(p,bt().selection),ae=bd(v,U)?U.route:v.route;return ae?G.requestProfile(ae,Q,q):G.request(Q,q)})),"readMetadata"),canHandoff:!!(v&&m.key===v.key),playerTarget:v?.frameKey??"null",
gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(bk,"usePlayerContinuity");function xk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[$,"games",r,s],d=JSON.stringify(c),[p,u]=B(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let m=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),h=Ne({...m(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,v=>Pd(v,{catalog:!0})),"query\
Fn")}),g=Ne({...m(n&&!t),queryKey:c,queryFn:o(k=>i(k,Pd),"queryFn"),placeholderData:o(()=>h.data,"placeholderData")}),b=!h.data&&g.data?{...h,data:g.data}:h,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??h.data)?.demo,A={...uo,...y&&typeof y=="object"?y:{},id:kt},w=p?.scope===d&&p.id===l?h.data?.games.find(k=>k.id===l):null;return{games:g,demo:A,gameList:x,shelf:t?b:g,catalogPick:w,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(xk,"useGamesShelf");function yk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Ue();T(()=>Vo("games.removed",l=>{let c={queryKey:[$,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(yk,"useRemovedGames");function wk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(wk,"shrinkFrame");function vk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=B(null),p=F(null),u=F(new Set),m=Ue();return fe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let h=p.current,g=0,b,x=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let S=await i(),k=x(w)?await wk(S):"";if(x(w)){if(!k){h.attempts+=1,A();return}u.current.add(r);try{await yt(xm,{id:r,png:k}),m.invalidateQueries({queryKey:[$,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",we(v).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),x(w)&&h.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(w)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,m,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}o(
vk,"useTitleScreen");function kk({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:A,retainingEmulator:w,running:S}){let k=g==="emulator",[v,E]=B(()=>({id:hk(s),reload:0})),[M,N]=B(!1),[R,C]=B(null),[O,_]=B(!1),P=!!(v.id&&v.id!==kt),K=e&&P,D=Ne({queryKey:[
$,"gameBuildStatus",c,v.id,m],queryFn:o(Ce=>y(Ce,$e=>Bc($e,v.id)),"queryFn"),enabled:K,refetchInterval:K&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),I=D.data?.game,{games:z,shelf:H,demo:X,gameList:Y,
catalogPick:Q,seedPlay:q}=xk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:y,selectedId:v.id});yk({emulator:w?v.id:null,inline:A?
t:null,refetchBuild:D.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let U=H.isError?Je(H.error,"list your games"):null,ae=Y.find(Ce=>Ce.id===v.id),de=D.data?.code==="NO_GAME"&&!D.isFetching&&!D.
isError,re=P&&(S||w)&&de,Ae=re||v.id===kt||!v.id?X:I?{...Q??ae,...I}:Q??ae??null,W=gk({frameRef:b?i:null,target:x,profile:c,selection:v,game:Ae}),Z=W?null:D.isError?Je(D.error,"read the game build"):U;
T(()=>{re&&(E(Ce=>({id:null,reload:Ce.reload})),ve(s,xd,null))},[re,v.id]),T(()=>{k&&W&&N(!0)},[k,W?.id]),T(()=>{k&&S&&u===null&&Kt("page")},[k,S,u]),T(()=>()=>Zt("page"),[]);let{player:oe,opened:ke}=_s(
{id:W?.id??null,reload:v.reload,game:I,queryFn:za(W?.id,()=>!!Ae&&n()),enabled:(S||w)&&M&&!!W&&b,canRequest:e&&!!Ae,target:x}),he=F(null),Oe=Ps(D.isError?null:I,oe.data),J=!!(b&&Oe&&R!==Oe),se=S&&!l&&
(M||k),V=(se||w)&&b&&W&&oe.data?.url&&!oe.isError&&!oe.data.error?`${ke}:${oe.data.url}`:null,ne=!!(se||V)&&b&&k,le=Bn({ctx:s,frameKey:V,frameRef:i,onAnnotate:o(Ce=>Hl(s,W,Ce,r),"onAnnotate"),visible:ne&&
!h}),me=o(()=>Yl(s,W,le.snap,r),"ask"),qe=D.isError?null:I,Re=_r(qe,e&&k&&b),ze=e&&k&&b&&qe?.id===W?.id&&Re&&!Re.thumb?qe?.id:null,ie=ne&&le.frame.ready&&!le.frame.paused,ge=vk({ctx:s,frameKey:V,frameRef:i,
gameId:ze,playing:ie,snap:le.snap,canUseBackend:r});return{ask:me,bridge:le,capturesOpen:O,currentBuild:Oe,frameKey:V,game:W,gameError:Z,gameList:Y,games:z,libraryError:U,onEmulator:k,onFrameLoad:ge,play:o(
Ce=>{ns("page",()=>{q(Ce),E($e=>({id:Ce,reload:$e.reload+1})),ve(s,xd,Ce)}),d("emulator")},"play"),player:oe,playerVisible:ne,rebuilt:J,selected:Ae,setCapturesOpen:_,setDismissed:C,setEmu:E,shelf:H,showPlayerStage:se,
stageRef:he}}o(kk,"useStudioEmulator");var b2=["failed","running","done"];function Ak({reset:e}){return b2.includes(e.phase)&&[a("style",{children:ad},"style"),a(dd,{reset:e},"dialog")]}o(Ak,"ResetRun");function Sk({ctx:e,flow:t}){let n=ce(Pt),r=n==="setup",s=F(null);T(()=>{n===null&&Kt("setup")},[n]),T(()=>()=>Zt("setup"),[]);let i=Ne({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(sn,{id:kt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Bn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Dn,{game:uo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(On,{ctx:e,game:uo,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a($r,{onBring:o(()=>Kt("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(Sk,"SetupDemo");function Ek({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=F(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=F(null),m=F({fetching:!1,at:0,answerAt:0});T(()=>{let h=m.current;e.isFetching&&!h.fetching?h.at=Date.now():!e.isFetching&&h.fetching&&(h.answerAt=
h.at),h.fetching=!!e.isFetching},[e.isFetching]),T(()=>{let h=c.current;c.current=l,r&&h&&!l&&e.refetch?.()},[l,r]),T(()=>{if(!p||u.current===p)return;let h=Number(d)*1e3||0,g=m.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=h:!!(e.data||e.isError)&&b>=h;u.current=p,(!h||!x)&&e.refetch?.()},[p,e.isFetching]),T(()=>{let h=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!h,pollDoctor:!!h&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(Ek,"useInstallVerification");var Ck=o(e=>[Nn[1],go[1]].includes(e.queryKey[1]),"backendQuery");async function Kk(e,t,n){if(!n())return;let r=_e(),s=Km({rescan:!0}),i=o(()=>bt()===s,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:Ck,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Kn(r,c.route,
d)&&Rd(r,c),"routeCurrent");e.prefetchQuery(Md(l.data)),ox(e,c,p)}e.invalidateQueries({queryKey:[$],predicate:o(c=>!Ck(c)&&c.queryKey[1]!=="player","predicate")})}}o(Kk,"refreshStudio");var x2=[["new","New"],["fixed","Fixed"]];function y2({release:e,dated:t}){let n=x2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(y2,
"Release");function ka({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(y2,{dated:t.length>1,release:n},n.version))}):null}o(
ka,"ReleaseNotes");function Wn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(L,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(L,{name:"close",size:16})}):null]})}o(Wn,"UpdateHead");var qn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),wr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Aa({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(L,{name:"clock",size:13}),e]}):null}o(Aa,"WaitLine");function yd({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(yd,"UpdateButton");function Nk({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,T(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Wn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(ka,{releases:e.notes},"n"),a(Aa,{text:e.blocked},"w"),a(qn,{children:[a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(wr,{},"fill"),a(yd,{update:e},"go")]},"f")]})}):
null}o(Nk,"UpdateCard");function w2({step:e,waiting:t}){let n=t?.length?ic.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):ic;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(L,{name:"check",size:13}):s===e?a(L,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(w2,"Steps");function v2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(v2,"Findings");var wd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function k2(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Wn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/ic.length*100}%`}})},"bar"),a(w2,{step:e.step,waiting:e.waiting},"s"),a(qn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Wn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[wd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(v2,{review:e.review},"f"):null]},"b"),a(qn,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(wr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Wn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:wd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
qn,{children:[r,a(wr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Wn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:wd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Aa,{text:e.blocked},"w"),a(qn,{children:[r,a(wr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Wn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:wd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(qn,{children:[a(wr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Wn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ka,{releases:e.
installedNotes},"n"),a(qn,{children:[f("span",{className:"cs-upd-ok",children:[a(L,{name:"check",size:13}),"Ready to use"]},"ok"),a(wr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Wn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ka,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(L,{name:"link-external",size:12})]},"new"),a(Aa,{text:e.blocked},"w"),a(qn,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(wr,{},"fill"),a(yd,{update:e},"go")]},"f")]}}o(k2,"content");var A2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Bk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return T(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(A2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(m=>{if(m.key!=="Tab")return;let h=p();if(!h.length){m.preventDefault();return}let g=h.indexOf(document.activeElement),b=m.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;m.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),T(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:k2(e,s?i:null)})}):null}o(Bk,"UpdateDialog");function Rk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let m=F(null),[h,g]=B(0);return T(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,ln(!0),(async()=>{let b=null;try{if(await p()){m.current=null;return}b=[$,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[$]:null}catch{m.current=null}finally{l.current=!1,ln(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),h}o(Rk,"useMaintenance");function Mk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Mk,"parts");function Pk(e,t){let[n,r]=[Mk(e),Mk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Pk,"isNewer");function Cf(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Pk(r.version,t)&&(!n||!Pk(r.version,n)))}o(Cf,"releasesBetween");var vd=30*6e4,S2=15*6e4,E2=5e3,C2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),_k="updateLater";function Kf(e){let t=We(e,xn);return t&&typeof t=="\
object"?t:null}o(Kf,"pendingUpdate");function K2(e){let t=We(e,Xr);return t&&ve(e,Xr,null),t&&Date.now()-Number(t.at??0)<S2?t:null}o(K2,"takeMarker");function N2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(N2,"queuedSentence");var Nf={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Tk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Ue(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,m=Ne({queryKey:[$,"plugin-update",p],queryFn:o(async()=>{let W=await fu(
d);return W?{target:W,row:Dy(await nn(W,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:vd,staleTime:vd/2,refetchOnWindowFocus:!1,retry:!1}),h=Ne(
{queryKey:[$,"releases"],queryFn:o(async()=>(await Ut(km,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:vd,staleTime:vd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=B(()=>{let W=K2(e);if(W)return{
phase:W.restart?"restart":"done",step:0,announce:!!W.restart,restartFor:"hermes",from:W.from??null};let Z=Kf(e);return Z?{phase:"partial",step:0,error:Z.error??null}:{phase:"idle",step:0}}),[x,y]=B(()=>g.
phase==="done"),[A,w]=B(()=>We(e,_k)),S=!!t.data?.restart_needed,k=F(!1),v=F({tried:!1,after:-1}),E=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);T(()=>{g.announce&&G.notify({kind:"w\
arning",message:`hermretro was updated. ${Nf.hermes} to finish loading it.`})},[]);let M=m.data?.row??null,N=m.data?.target??null,R=h.data?.ok?h.data.releases:[],C=Cf(R,u),O=C[0]?.version??null,_=!!N&&
(M?.update_available===!0||C.length>0&&!!M&&!M.pinned_sha),P=M?.update_target??null,K=!!(A&&(O&&A.version===O||P&&A.target===P||!O&&!P&&A.version===null)),D=n&&S&&!!d&&!d.linked,I=Ne({queryKey:[$,"upd\
ate-busy"],queryFn:o(async()=>yn(await ac(E)),"queryFn"),enabled:n&&(_&&g.phase==="idle"||g.phase==="partial"||D),refetchInterval:E2,retry:!1}),z=g.raced&&(I.dataUpdatedAt??0)>g.racedAt,H=!z&&g.raced||
(Array.isArray(I.data)?I.data:[]);T(()=>{z&&b(W=>({...W,raced:void 0,racedAt:void 0}))},[z]);let X=o(W=>r?C2(W):s||(H.length?zs(H,W):null),"blockedFor"),Y=X("update"),Q=Rk({maintain:l,running:n,ready:_,
revision:P??O,blocked:Y,busy:k,phase:g.phase,enabled:!S&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(I.data),sampledAt:I.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),q=o(()=>{
let W={version:O,target:P};w(W),ve(e,_k,W)},"later"),U=o(async(W={})=>{if(k.current||!N)return;if(y(!0),Y){s||b(he=>({...he,queued:W}));return}k.current=!0,ln(!0),b({phase:"updating",step:0});let Z=!!Kf(
e),oe;try{let he=null;try{he=await ac(E)}catch(Oe){oe={kind:"failed",error:`Could not reach the hermretro profile (${String(Oe?.message??Oe)})`}}oe??=await cc({install:N,studio:he,options:W,resume:Z,busy:o(
()=>yn(he),"busy"),confirmInstallIdle:i,onStep:o(Oe=>b(J=>({...J,step:Oe})),"onStep"),onWaiting:o(Oe=>b(J=>({...J,waiting:Oe})),"onWaiting"),installed:o(()=>ve(e,xn,{at:Date.now(),error:null}),"instal\
led"),refused:o(()=>ve(e,xn,null),"refused"),remember:o(Oe=>{ve(e,xn,null),ve(e,Xr,{...Oe,from:u})},"remember")})}finally{k.current=!1,ln(!1)}c.invalidateQueries({queryKey:[$]}),oe.kind==="partial"||Kf(
e)&&["failed","blocked"].includes(oe.kind)?(ve(e,xn,{at:Date.now(),error:oe.error??null}),b({phase:"partial",step:0,error:oe.error??null})):oe.kind==="updated"?b({phase:oe.restart||!oe.pageRefreshed?"\
restart":"done",step:2,restartFor:oe.restart?"hermes":"app",from:u}):oe.kind==="current"?(b({phase:"idle",step:0}),y(!1),q(),G.notify({kind:"success",message:"hermretro is already up to date."})):oe.kind===
"busy"?b(he=>({phase:Z?"partial":"idle",step:0,error:Z?he.error??null:null,queued:Z?!1:W,raced:oe.chats,racedAt:I.dataUpdatedAt??0})):oe.kind==="review"?b({phase:"review",step:0,review:oe}):b({phase:"\
failed",step:0,error:oe.error})},"start"),ae=o(async()=>{if(k.current)return;k.current=!0,ln(!0),b({phase:"updating",step:1});let W;try{let Z=null;try{let ke=_e();Z=await ac(E)??{...ke.discovery.selection,
owner:ke}}catch(ke){W={kind:"failed",error:`Could not reach the hermretro profile (${String(ke?.message??ke)})`}}let oe=await fu(d);!W&&!oe&&p&&p!==Me&&(W={kind:"failed",error:`Could not reach the ${p}\
 profile, where hermretro is installed`}),W??=await dc({install:oe,studio:Z,busy:o(()=>yn(Z),"busy"),confirmInstallIdle:i,loadedNow:o(()=>ve(e,Xr,{result:"updated",restart:!1,at:Date.now(),from:u}),"l\
oadedNow")})}finally{k.current=!1,ln(!1)}(W.kind!=="reloaded"||!W.pageRefreshed)&&ve(e,Xr,null),W.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):W.kind==="failed"?b({phase:"\
partial",step:0,error:W.error,reloadOnly:!0}):b({phase:W.kind==="reloaded"&&W.pageRefreshed?"done":"restart",step:2,restartFor:W.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[
$]})},"reload"),de=D&&["idle","failed"].includes(g.phase)&&Array.isArray(I.data)&&(I.dataUpdatedAt??0)>v.current.after&&!X("reload");T(()=>{S||(v.current={tried:!1,after:-1})},[S]),T(()=>{de&&!v.current.
tried&&!k.current&&(v.current={...v.current,tried:!0},ae())},[de,Q]),T(()=>{g.queued&&g.phase==="idle"&&!Y&&!k.current&&U(g.queued)},[g.queued,g.phase,Y]);let re=g.phase,Ae=o(()=>b(W=>W.phase==="done"?
{phase:"idle",step:0}:W),"finished");return{visible:re!=="idle"||_,ready:_,card:_&&re==="idle"&&!g.queued&&!x&&!K,checked:!!M,linked:!!d?.linked,phase:re,step:g.step,blocked:g.queued&&Y&&!s?N2(H,r):Y,
queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:O,notes:C,installedNotes:g.from?Cf(R,g.from,u):R.filter(W=>W.version===u),restartAdvice:Nf[g.
restartFor]??Nf.hermes,open:x,setOpen:o(W=>{y(W),W||Ae()},"setOpen"),start:o(()=>{U()},"start"),finish:o(()=>{g.reloadOnly?ae():U()},"finish"),agree:o(()=>{U(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),y(!1)},"cancel"),later:q,whatsNew:o(()=>{e.os?.openExternal?.(Rs.releases)},"whatsNew"),openPlugins:o(()=>G.navigate(Zo),"openPlugins")}}o(Tk,"usePluginUpdate");function Bf(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Qm():null}}o(Bf,"pageVisit");function Ik({ctx:e}){let[t,n]=B({fast:!0,pollDoctor:!1}),
r=vu(e),s=Lm({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a(Ui.Provider,{value:s.backend==="ok",children:a(Fa.Provider,{value:s.canOpenPlayer,children:a(B2,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(Ik,"StudioPage");function B2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Ue(),[i,l]=Qi(e),[c,d]=B(()=>{let Ke=We(e,"page","build");return Bf(ff(Ke)?Ke:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:m,doctor:h,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,A=x.isFetching||h.isFetching,w=u==="ok",S=Vi({backend:u,doctor:h,memory:i,status:x}),k=bt(),
v=w?x.data.via_profile??null:null,E=w?!v&&!!x.data.profile?.is_studio:null;fe(()=>{E!==null&&Bm(k,E)},[k,E]);let M=F(null);(M.current===null||x.data&&!x.isFetching)&&(M.current=K1(x.data));let N=M1(M.
current),R=N.find(Ke=>Ke.id===p)??N[0],C=R.id,O=pe(()=>C===p?c:Bf(C,c.visit+1),[C,p,c]);fe(()=>{w&&O!==c&&d(Ke=>Ke===c?O:Ke)},[w,O,c]);let{buildSelection:_,buildPending:P,buildPlayer:K,visit:D}=O,I=De(
Ke=>{d(tt=>tt.page==="build"&&tt.visit===D?Ke(tt):tt)},[D]),z=De(Ke=>{I(tt=>tt.buildSelection===Ke?tt:{...tt,buildSelection:Ke})},[I]),H=o(Ke=>{I(tt=>({...tt,buildPending:Ke(tt.buildPending)}))},"chan\
geBuildPending"),X=!!x.data?.hardware_enabled,Y=w&&(!!h.data||h.isError),[Q,q]=B(null),U=F(null),ae=!!Q&&Q.session===r.data?.session&&Q.installation===r.data.installation&&Q.owner===r.binding?.owner&&
Q.revision===r.binding.revision,de=Zi(r.data)&&(!r.buildReady||ae)||ae&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";T(()=>{Q&&(!ae||!de)&&q(null)},[Q,ae,de]);let re=de||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,Ae=ae?"emulator":"build",W=S.find(Ke=>Ke.id==="toolchain"),Z=w&&W?.state==="todo",oe=r.state==="ready"&&w,ke=au({ctx:e,enabled:oe,polling:oe&&Z}),he=Tk({ctx:e,installing:ke.
starting||ke.busy,installError:ke.updateBlock,confirmInstallIdle:ke.confirmIdle,maintain:r.request,running:oe,status:x}),Oe=fn(w?yt:null);Ek({doctor:h,install:ke,setPolling:n,studioActive:oe,toolchainStep:W});
let J=o((Ke,tt=null)=>{if(!N.some(ye=>ye.id===Ke))return;let Ea=o(()=>{d(ye=>Ke===ye.page&&tt===null?ye:Bf(Ke,ye.visit+1,tt)),ve(e,"page",Ke)},"visitPage");K&&(Ke!==p||tt!==null)?K.leave(Ea):Ea()},"go"),
se=F(J);se.current=J,T(()=>Fm((Ke,tt)=>se.current(Ke,tt)),[]);let V=F(null);fe(()=>{if(!r.arrived)return;let Ke="buildHandoff:"+r.data.installation,tt=r.data.session;V.current===Ke+tt||We(e,Ke)===tt||
(V.current=Ke+tt,ve(e,"buildSelected","new"),ve(e,Ke,tt),se.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let ne=o(()=>Kk(s,x,b),"refresh"),le=o(()=>{l({hardwareWanted:!0}),
G.navigate(Xo)},"setUpDevice"),me=bk({backend:u,canOpenPlayer:m,status:x,page:C,buildPlayer:K}),{pageLive:qe,frameRef:Re,readMetadata:ze,retainingBuild:ie,actionsReady:ge,canUseBackend:Ie,canHandoff:Ce,
canMovePlayer:$e}=me,[ue,Be]=B(!1),Fe=String(ce(Oa).id),An=!re&&ue,$t=pd(e),Qe=lu({canUseBackend:Ie,ready:ge,scope:me.metadataScope,onSignedIn:ne}),mt=ku(e,Au,ja(x.data?.doctorTarget?.route??null,m)),
Ee=kk({...me,canOpenPlayer:m,ctx:e,gated:re,go:J,isCurrentGateway:b,optionsOpen:ue,page:C,running:w}),st=ie||!w&&Ee.playerVisible,Bt={ambientStudio:!!E,draftFocus:U,preparing:de?r.data:null,ctx:e,page:C,
go:J,refresh:ne,refreshing:A,backend:u,doctor:h,gateway:g,status:x,viaProfile:v,install:ke,pluginUpdate:he,hardwareOn:X,setUpDevice:le,buildSelection:_,buildPending:P,buildPlayer:K,retainingBuild:ie,changeBuildPending:H,
selectBuild:z,games:Ee.shelf,gameList:Ee.gameList,libraryError:Ee.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ee.play,player:{game:Ee.game,gameError:Ee.
gameError,query:Ee.player,focused:Ee.bridge.focused,rebuilt:Ee.rebuilt,capturesOpen:Ee.capturesOpen,ask:Ee.ask,fullScreen:o(()=>{Ee.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Ee.setDismissed(Ee.currentBuild),"later"),reload:o(()=>Ee.setEmu(Ke=>({id:Ee.game.id,reload:Ke.reload+1})),"reload"),refresh:o(()=>{ne(),Ee.setEmu(Ke=>({id:Ke.id,reload:Ke.reload+1}))},
"refresh"),toggleCaptures:o(()=>Ee.setCapturesOpen(Ke=>!Ke),"toggleCaptures")}},Sn=!re&&(w||st),Zs=w?null:a(J1,{backend:u,gateway:g,onRefresh:ne,refreshing:A,status:x},"off"),Sa=Sn?a(Hr.Provider,{value:{
key:me.playerTarget,actionsReady:ge,canUseBackend:Ie},children:a(Ef,{page:R,shell:Bt},C)},"page"):de?ae?a(Sk,{flow:r,ctx:e},r.data.session):a(Ef,{page:ff("build"),shell:Bt},"draft"):re?a(yu,{flow:r,ctx:e},
"first-run"):Zs,vr=de?ae?"flush":"build":re?"cs-fr-pad":Sn?R.pad??null:null,ei=oe&&Y&&!re?S.find(Ke=>!Ke.hardware&&!Ke.complete):null,po=Sn&&R.OverPlayer?a(R.OverPlayer,{shell:Bt},"over"):null,on=Ee.showPlayerStage||
Ee.frameKey?qe?a(On,{ctx:e,frameKey:Ee.frameKey,frameRef:Re,game:Ee.game,gameError:Ee.gameError,onLoad:Ee.onFrameLoad,player:Ee.player,ready:Ee.bridge.frame.ready,stageRef:Ee.stageRef,visible:Ee.playerVisible,
over:po},"player"):Ee.onEmulator?a($r,{onBring:o(()=>Kt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Tf,{className:An?"h-full cs-opt-lock":"h-full",style:{height:"1\
00%",containerType:"size"},children:f("div",{className:"cs-page","data-page":de?Ae:C,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${j1.hermes}")`,"--\
cs-cart":Oe?`url("${Oe.cart}")`:void 0},children:[a(Uc,{},"style"),!re&&a(Nk,{update:he},"update-card"),!re&&a(Bk,{update:he},"update-dialog"),a(Ak,{reset:$t},"reset-run"),de?a(Af,{pages:N.filter(Ke=>[
"build","games","emulator"].includes(Ke.id)),nav:{page:Ae},progress:a(uu,{flow:r,onBuild:ae?()=>q(null):null},r.data.operation),onGo:o(Ke=>q(Ke==="emulator"?{session:r.data.session,installation:r.data.
installation,owner:r.binding.owner,revision:r.binding.revision}:null),"onGo")},"early-nav"):re?null:a(Af,{nav:{page:C,playing:!!(on&&Ee.game&&Ee.player.data?.url)},onGo:o(Ke=>{Be(!1),J(Ke)},"onGo"),onRefresh:ne,
progress:r.buildReady?a(uu,{flow:r},r.data.operation):null,options:{toggle:o(()=>Be(Ke=>!Ke),"toggle"),menu:ue?a(mk,{ctx:e,onClose:o(()=>Be(!1),"onClose"),studio:{games:Ee.gameList,read:ze,ready:ge,scope:me.
metadataScope,status:x.data,statusKey:y,steps:S,updateSetup:l,deviceSoftware:mt,reset:$t}},Fe):null},pages:N,update:he,viaProfile:v},"nav"),f("div",{className:vr?`cs-pad ${vr}`:"cs-pad",inert:An||void 0,
children:[a(H1,{ctx:e},"background"),ei?a(cu,{step:ei,profile:x.data?.profile,signIn:Qe},"repair"):null,Sa,re?null:on,!re&&vr&&Ce&&Ee.selected&&R.BelowPlayer?a(R.BelowPlayer,{shell:Bt,canMovePlayer:$e},
"side"):null,!re&&st?Zs:null,vr?null:a(Ib,{ctx:e},"foot")]},"pad")]})})}o(B2,"StudioContents");var Rae={id:$,name:"hermretro",register(e){Gm(e),P1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(F1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Pf,data:{
path:Jo},render:o(()=>a(Ik,{ctx:e}),"render")},{id:"nav",area:Df,order:60,data:{codicon:"game",label:"HermRetro",path:Jo}},{id:"open",area:Mf,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>G.navigate(Jo),"run")}}])}};export{Rae as default};
